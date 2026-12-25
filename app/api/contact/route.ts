import { NextResponse } from "next/server";
import { Resend } from "resend";
import { z } from "zod";
import { EMAIL } from "@/lib/constants";

const requiredString = (message: string) =>
  z.string({ required_error: message, invalid_type_error: message });

const contactSchema = z.object({
  name: requiredString("Please enter your name.")
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(100, "Name must be 100 characters or fewer."),
  email: requiredString("Email is required.")
    .trim()
    .min(1, "Email is required.")
    .max(254, "Email must be 254 characters or fewer.")
    .email("Please enter a valid email address."),
  projectType: requiredString("Please select a project type.")
    .trim()
    .min(1, "Please select a project type.")
    .max(120, "Project type must be 120 characters or fewer."),
  message: requiredString("Please tell me about your project.")
    .trim()
    .min(10, "Please share a few more details (at least 10 characters).")
    .max(5000, "Message must be 5,000 characters or fewer."),
  website: z.string().max(200).optional(),
});

const RATE_LIMIT_MAX_REQUESTS = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_ENTRIES = 5000;

type RateLimitEntry = { count: number; resetAt: number };

const rateLimitStore = new Map<string, RateLimitEntry>();

function getClientIp(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const firstForwarded = forwardedFor?.split(",")[0]?.trim();
  if (firstForwarded) return firstForwarded;

  const realIp = request.headers.get("x-real-ip")?.trim();
  return realIp || "unknown";
}

function pruneRateLimitStore(now: number) {
  for (const [key, entry] of rateLimitStore) {
    if (entry.resetAt <= now) rateLimitStore.delete(key);
  }
  while (rateLimitStore.size >= RATE_LIMIT_MAX_ENTRIES) {
    const oldestKey = rateLimitStore.keys().next().value;
    if (oldestKey === undefined) break;
    rateLimitStore.delete(oldestKey);
  }
}

function checkRateLimit(key: string) {
  const now = Date.now();
  const entry = rateLimitStore.get(key);

  if (!entry || entry.resetAt <= now) {
    if (rateLimitStore.size >= RATE_LIMIT_MAX_ENTRIES) pruneRateLimitStore(now);
    rateLimitStore.set(key, {
      count: 1,
      resetAt: now + RATE_LIMIT_WINDOW_MS,
    });
    return { allowed: true, retryAfterSeconds: 0 };
  }

  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
    };
  }

  entry.count += 1;
  return { allowed: true, retryAfterSeconds: 0 };
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function fieldErrorsFromZod(error: z.ZodError) {
  const fieldErrors: Record<string, string> = {};
  for (const issue of error.issues) {
    const field = issue.path[0];
    if (typeof field === "string" && !fieldErrors[field]) {
      fieldErrors[field] = issue.message;
    }
  }
  return fieldErrors;
}

function resendFailureResponse(error: { name?: string; message?: string }) {
  const name = error.name ?? "";
  const fallback = `The contact form couldn't deliver your message right now. Please try again in a moment or email me directly at ${EMAIL}.`;

  if (name === "rate_limit_exceeded" || name === "daily_quota_exceeded") {
    return NextResponse.json(
      {
        message:
          "The contact form is receiving a lot of messages right now. Please try again in a few minutes.",
      },
      { status: 429, headers: { "Retry-After": "300" } },
    );
  }

  if (
    name === "invalid_api_key" ||
    name === "missing_api_key" ||
    name === "restricted_api_key" ||
    name === "validation_error" ||
    name === "missing_required_field" ||
    name === "invalid_from_address"
  ) {
    return NextResponse.json(
      {
        message: `The contact form is temporarily unavailable. Please email me directly at ${EMAIL}.`,
      },
      { status: 500 },
    );
  }

  return NextResponse.json({ message: fallback }, { status: 502 });
}

export async function POST(request: Request) {
  const resendApiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.RESEND_FROM_EMAIL;
  const contactEmail = process.env.CONTACT_EMAIL;

  if (!resendApiKey || !fromEmail || !contactEmail) {
    console.error("[contact] Missing Resend environment configuration.");
    return NextResponse.json(
      {
        message: `The contact form is temporarily unavailable. Please email me directly at ${EMAIL}.`,
      },
      { status: 500 },
    );
  }

  const rateLimit = checkRateLimit(getClientIp(request));
  if (!rateLimit.allowed) {
    return NextResponse.json(
      {
        message: `Too many messages sent from your connection. Please try again in about ${Math.ceil(
          rateLimit.retryAfterSeconds / 60,
        )} minutes.`,
      },
      {
        status: 429,
        headers: { "Retry-After": String(rateLimit.retryAfterSeconds) },
      },
    );
  }

  let rawBody: unknown;

  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { message: "Invalid request payload. Please send the form again." },
      { status: 400 },
    );
  }

  // Honeypot: real users never fill this hidden field. Pretend success so bots
  // get no feedback while nothing is sent.
  if (
    rawBody &&
    typeof rawBody === "object" &&
    typeof (rawBody as Record<string, unknown>).website === "string" &&
    ((rawBody as Record<string, unknown>).website as string).trim() !== ""
  ) {
    return NextResponse.json({ message: "Message sent successfully." });
  }

  const parsed = contactSchema.safeParse(rawBody);

  if (!parsed.success) {
    const errors = fieldErrorsFromZod(parsed.error);
    return NextResponse.json(
      {
        message: "Please fix the highlighted fields and try again.",
        errors,
      },
      { status: 400 },
    );
  }

  const { name, email, projectType, message } = parsed.data;
  const safeName = escapeHtml(name);
  const safeEmail = escapeHtml(email);
  const safeProjectType = escapeHtml(projectType);
  const safeMessage = escapeHtml(message);

  const resend = new Resend(resendApiKey);

  try {
    const { error } = await resend.emails.send({
      from: fromEmail,
      to: [contactEmail],
      replyTo: email,
      subject: `New contact form submission: ${projectType}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Project Type: ${projectType}`,
        "",
        "Message:",
        message,
      ].join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111827;">
          <h2 style="margin-bottom: 16px;">New Contact Form Submission</h2>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Project Type:</strong> ${safeProjectType}</p>
          <p><strong>Message:</strong></p>
          <p style="white-space: pre-wrap;">${safeMessage}</p>
        </div>
      `,
    });

    if (error) {
      console.error("[contact] Resend rejected the message:", {
        name: error.name,
        message: error.message,
      });
      return resendFailureResponse(error);
    }

    return NextResponse.json({ message: "Message sent successfully." });
  } catch (error) {
    console.error("[contact] Unexpected error while sending email:", error);
    return NextResponse.json(
      {
        message: `The contact form couldn't deliver your message right now. Please try again in a moment or email me directly at ${EMAIL}.`,
      },
      { status: 502 },
    );
  }
}
