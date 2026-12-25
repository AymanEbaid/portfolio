"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import {
  Send,
  Mail,
  Linkedin,
  MessageCircle,
  Facebook,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Toaster } from "@/components/ui/sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  EMAIL,
  FACEBOOK_URL,
  LINKEDIN_URL,
  WHATSAPP_URL,
} from "@/lib/constants";

const channels = [
  {
    name: "WhatsApp",
    description: "Quick response within 2 hours",
    icon: MessageCircle,
    href: WHATSAPP_URL,
    color: "from-green-500 to-green-600",
  },
  {
    name: "LinkedIn",
    description: "Let&apos;s connect professionally",
    icon: Linkedin,
    href: LINKEDIN_URL,
    color: "from-blue-500 to-blue-600",
  },
  {
    name: "Email",
    description: EMAIL,
    icon: Mail,
    href: `mailto:${EMAIL}`,
    color: "from-primary to-primary/80",
  },
  {
    name: "Ayman Mohamed.Tech",
    description: "Follow my coding series",
    icon: Facebook,
    href: FACEBOOK_URL,
    color: "from-blue-600 to-blue-700",
  },
];

const projectTypes = [
  "Multi-Vendor & SaaS Systems",
  "E-Commerce Solutions",
  "Medical & Corporate Platforms",
  "Marketing Landing Pages",
  "Technical Consultation",
  "Private Full Stack Mentorship",
  "Baccalaureate Programming Course",
  "Other",
];

const requiredString = (message: string) =>
  z.string({ required_error: message, invalid_type_error: message });

const contactFormSchema = z.object({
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
    .min(1, "Please select a project type."),
  message: requiredString("Please tell me about your project.")
    .trim()
    .min(10, "Please share a few more details (at least 10 characters).")
    .max(5000, "Message must be 5,000 characters or fewer."),
  website: z.string().max(200).optional(),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;
type ContactFieldName = "name" | "email" | "projectType" | "message";

type ContactApiResponse = {
  message?: string;
  errors?: Partial<Record<ContactFieldName, string>>;
};

const CONTACT_FIELDS: ContactFieldName[] = [
  "name",
  "email",
  "projectType",
  "message",
];

export function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const {
    register,
    handleSubmit,
    control,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      projectType: "",
      message: "",
      website: "",
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    setSubmitError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      const result = (await response.json().catch(() => null)) as
        | ContactApiResponse
        | null;

      if (!response.ok) {
        if (result?.errors) {
          for (const field of CONTACT_FIELDS) {
            const message = result.errors[field];
            if (message) {
              setError(field, { type: "server", message });
            }
          }
        }

        const errorMessage =
          result?.message ?? "We couldn't send your message. Please try again.";
        setSubmitError(errorMessage);
        toast.error(errorMessage);
        return;
      }

      reset();
      setIsSubmitted(true);
      toast.success("Message sent! I'll get back to you within 24 hours.");
    } catch {
      const errorMessage =
        "Couldn't reach the server. Please check your connection and try again.";
      setSubmitError(errorMessage);
      toast.error(errorMessage);
    }
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32">
      <Toaster position="top-center" richColors />
      {/* Background Effects */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Have a project{" "}
            <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              in mind?
            </span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
            Let&apos;s discuss how we can bring your vision to life with scalable,
            high-performance solutions.
          </p>
        </motion.div>

        <div className="mx-auto max-w-6xl">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              {/* Glow effect behind form */}
              <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-r from-primary/20 via-primary/10 to-primary/20 opacity-50 blur-2xl" />

              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-black/40 p-6 backdrop-blur-xl sm:p-8">
                {/* Form gradient accent */}
                <div className="absolute right-0 top-0 h-32 w-32 bg-primary/10 blur-3xl" />

                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-12 text-center"
                  >
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-500/20">
                      <CheckCircle2 className="h-8 w-8 text-green-500" />
                    </div>
                    <h3 className="mb-2 text-xl font-semibold">
                      Message Sent Successfully!
                    </h3>
                    <p className="text-muted-foreground">
                      I&apos;ll get back to you within 24 hours.
                    </p>
                  </motion.div>
                ) : (
                  <form
                    onSubmit={handleSubmit(onSubmit)}
                    noValidate
                    className="relative space-y-6"
                  >
                    <div className="grid gap-6 sm:grid-cols-2">
                      <div className="space-y-2">
                        <label
                          htmlFor="name"
                          className="text-sm font-medium text-foreground/80"
                        >
                          Name
                        </label>
                        <Input
                          id="name"
                          placeholder="John Doe"
                          aria-required="true"
                          aria-invalid={errors.name ? true : undefined}
                          aria-describedby={
                            errors.name ? "name-error" : undefined
                          }
                          className="border-white/10 bg-white/5 placeholder:text-muted-foreground/50 focus:border-primary/50 focus:ring-primary/20"
                          {...register("name")}
                        />
                        {errors.name ? (
                          <p
                            id="name-error"
                            className="text-sm text-destructive"
                          >
                            {errors.name.message}
                          </p>
                        ) : null}
                      </div>
                      <div className="space-y-2">
                        <label
                          htmlFor="email"
                          className="text-sm font-medium text-foreground/80"
                        >
                          Email
                        </label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="john@example.com"
                          aria-required="true"
                          aria-invalid={errors.email ? true : undefined}
                          aria-describedby={
                            errors.email ? "email-error" : undefined
                          }
                          className="border-white/10 bg-white/5 placeholder:text-muted-foreground/50 focus:border-primary/50 focus:ring-primary/20"
                          {...register("email")}
                        />
                        {errors.email ? (
                          <p
                            id="email-error"
                            className="text-sm text-destructive"
                          >
                            {errors.email.message}
                          </p>
                        ) : null}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="project-type"
                        className="text-sm font-medium text-foreground/80"
                      >
                        Project Type
                      </label>
                      <Controller
                        control={control}
                        name="projectType"
                        render={({ field }) => (
                          <Select
                            value={field.value}
                            onValueChange={field.onChange}
                          >
                            <SelectTrigger
                              id="project-type"
                              aria-required="true"
                              aria-invalid={
                                errors.projectType ? true : undefined
                              }
                              aria-describedby={
                                errors.projectType
                                  ? "project-type-error"
                                  : undefined
                              }
                              className="w-full border-white/10 bg-white/5 focus:border-primary/50 focus:ring-primary/20"
                            >
                              <SelectValue placeholder="Select a project type" />
                            </SelectTrigger>
                            <SelectContent className="border-white/10 bg-background/95 backdrop-blur-xl">
                              {projectTypes.map((type) => (
                                <SelectItem key={type} value={type}>
                                  {type}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        )}
                      />
                      {errors.projectType ? (
                        <p
                          id="project-type-error"
                          className="text-sm text-destructive"
                        >
                          {errors.projectType.message}
                        </p>
                      ) : null}
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="message"
                        className="text-sm font-medium text-foreground/80"
                      >
                        Project Details
                      </label>
                      <Textarea
                        id="message"
                        placeholder="Tell me about your project, goals, and timeline..."
                        rows={5}
                        aria-required="true"
                        aria-invalid={errors.message ? true : undefined}
                        aria-describedby={
                          errors.message ? "message-error" : undefined
                        }
                        className="resize-none border-white/10 bg-white/5 placeholder:text-muted-foreground/50 focus:border-primary/50 focus:ring-primary/20"
                        {...register("message")}
                      />
                      {errors.message ? (
                        <p
                          id="message-error"
                          className="text-sm text-destructive"
                        >
                          {errors.message.message}
                        </p>
                      ) : null}
                    </div>

                    {/* Honeypot field for bots; hidden from users and assistive tech */}
                    <div
                      aria-hidden="true"
                      className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
                    >
                      <label htmlFor="website">Leave this field empty</label>
                      <input
                        id="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        {...register("website")}
                      />
                    </div>

                    <Button
                      type="submit"
                      size="lg"
                      disabled={isSubmitting}
                      aria-busy={isSubmitting}
                      className="w-full bg-primary text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:shadow-primary/40"
                    >
                      {isSubmitting ? (
                        <span className="flex items-center gap-2">
                          <svg
                            className="h-4 w-4 animate-spin"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                          >
                            <circle
                              className="opacity-25"
                              cx="12"
                              cy="12"
                              r="10"
                              stroke="currentColor"
                              strokeWidth="4"
                              fill="none"
                            />
                            <path
                              className="opacity-75"
                              fill="currentColor"
                              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                            />
                          </svg>
                          Sending...
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          Send Message
                          <Send className="h-4 w-4" />
                        </span>
                      )}
                    </Button>

                    {submitError ? (
                      <p
                        role="alert"
                        className="text-sm text-destructive"
                      >
                        {submitError}
                      </p>
                    ) : null}
                  </form>
                )}
              </div>
            </motion.div>

            {/* Direct Channels */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex flex-col justify-center"
            >
              <h3 className="mb-2 text-xl font-semibold">
                Prefer a direct channel?
              </h3>
              <p className="mb-8 text-muted-foreground">
                Reach out through any of these platforms for a faster response.
              </p>

              <div className="space-y-4">
                {channels.map((channel, index) => (
                  <motion.a
                    key={channel.name}
                    href={channel.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className="group flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.02] p-4 transition-all duration-300 hover:border-white/10 hover:bg-white/[0.04]"
                  >
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${channel.color} text-white shadow-lg`}
                    >
                      <channel.icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium">{channel.name}</div>
                      <div className="text-sm text-muted-foreground">
                        {channel.description}
                      </div>
                    </div>
                    <ArrowRight className="h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-foreground" />
                  </motion.a>
                ))}
              </div>

              {/* Availability Badge */}
              <motion.a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6 }}
                className="mt-8 flex items-center gap-3 rounded-xl border border-green-500/20 bg-green-500/5 p-4 transition-all hover:border-green-500/40 hover:bg-green-500/10"
              >
                <div className="relative flex h-3 w-3">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75" />
                  <span className="relative inline-flex h-3 w-3 rounded-full bg-green-500" />
                </div>
                <div>
                  <div className="text-sm font-medium text-green-500">
                    Currently Available
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Taking on new projects - Message me on WhatsApp
                  </div>
                </div>
              </motion.a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
