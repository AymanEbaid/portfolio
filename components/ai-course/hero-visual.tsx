"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import {
  Check,
  Globe,
  LayoutTemplate,
  Loader2,
  Lock,
  Rocket,
  Sparkles,
} from "lucide-react";

const BASE_ROTATE_X = 4;
const BASE_ROTATE_Y = -7;

const promptBlocks = ["Hero", "Projects", "About", "Contact"];

const projectThumbnails = [
  "from-primary/70 to-primary/10",
  "from-primary/45 to-secondary",
  "from-primary/25 to-background",
];

export function HeroVisual() {
  const reduceMotion = useReducedMotion();
  const tiltRef = useRef<HTMLDivElement>(null);

  const rawRotateX = useMotionValue(BASE_ROTATE_X);
  const rawRotateY = useMotionValue(BASE_ROTATE_Y);
  const rotateX = useSpring(rawRotateX, { stiffness: 120, damping: 18, mass: 0.4 });
  const rotateY = useSpring(rawRotateY, { stiffness: 120, damping: 18, mass: 0.4 });

  function handlePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (reduceMotion || event.pointerType !== "mouse" || !tiltRef.current) return;
    const rect = tiltRef.current.getBoundingClientRect();
    const offsetX = (event.clientX - rect.left) / rect.width - 0.5;
    const offsetY = (event.clientY - rect.top) / rect.height - 0.5;
    rawRotateY.set(BASE_ROTATE_Y + offsetX * 16);
    rawRotateX.set(BASE_ROTATE_X - offsetY * 12);
  }

  function handlePointerLeave() {
    rawRotateX.set(BASE_ROTATE_X);
    rawRotateY.set(BASE_ROTATE_Y);
  }

  return (
    <figure className="relative isolate mx-auto w-full max-w-[540px]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-16 -z-10 h-72 rounded-full bg-primary/15 blur-3xl"
      />

      <div
        ref={tiltRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative px-4 pb-14 pt-8 [perspective:1400px] sm:px-7 sm:pb-16"
      >
        <motion.div
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="relative will-change-transform"
        >
          {/* Back window plate for depth */}
          <div
            aria-hidden="true"
            style={{ transform: "translate3d(14px, 18px, -45px)" }}
            className="absolute inset-0 rounded-2xl border border-border/40 bg-card/40"
          />

          {/* Browser mockup: portfolio website */}
          <div
            dir="ltr"
            aria-hidden="true"
            className="relative overflow-hidden rounded-2xl border border-border/60 bg-card/90 shadow-[0_30px_90px_-25px_rgba(0,0,0,0.95)] backdrop-blur-xl"
          >
            <div className="flex items-center gap-2 border-b border-border/50 bg-muted/40 px-3.5 py-2.5">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
                <span className="h-2.5 w-2.5 rounded-full bg-primary/60" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/60" />
              </div>
              <div className="mx-auto flex items-center gap-1.5 rounded-md border border-border/50 bg-background/70 px-2.5 py-1 font-mono text-[10px] text-muted-foreground">
                <Lock className="h-2.5 w-2.5" />
                ayman-portfolio.vercel.app
              </div>
              <Globe className="h-3 w-3 text-muted-foreground/70" />
            </div>

            <div className="flex flex-col gap-4 p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="h-4 w-4 rounded-md bg-primary" />
                  <span className="font-mono text-[11px] font-semibold text-foreground">
                    Ayman<span className="text-primary">.dev</span>
                  </span>
                </div>
                <div className="flex items-center gap-2.5 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                  <span className="text-foreground">Home</span>
                  <span>Work</span>
                  <span>About</span>
                  <span>Contact</span>
                </div>
              </div>

              <div className="flex items-center gap-4 rounded-xl border border-border/40 bg-background/60 p-3.5 sm:p-4">
                <div className="flex flex-1 flex-col gap-2">
                  <span className="inline-flex w-fit items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-2 py-0.5 font-mono text-[9px] text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Open to work
                  </span>
                  <p className="text-base font-bold leading-tight text-foreground sm:text-lg">
                    Hi, I&apos;m Ayman
                  </p>
                  <p className="font-mono text-[10px] text-primary">Full Stack Developer</p>
                  <div className="flex flex-col gap-1.5 pt-1">
                    <div className="h-1.5 w-11/12 rounded-full bg-muted" />
                    <div className="h-1.5 w-2/3 rounded-full bg-muted" />
                  </div>
                  <div className="flex gap-2 pt-1.5">
                    <span className="rounded-md bg-primary px-2.5 py-1 font-mono text-[9px] font-medium text-primary-foreground">
                      View Projects
                    </span>
                    <span className="rounded-md border border-border px-2.5 py-1 font-mono text-[9px] text-muted-foreground">
                      Contact Me
                    </span>
                  </div>
                </div>

                <div className="relative h-20 w-20 shrink-0 sm:h-24 sm:w-24">
                  <div className="absolute -inset-1 rounded-full bg-primary/25 blur-lg" />
                  <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-primary/50 bg-secondary">
                    <Image
                      src="/me.jpeg"
                      alt=""
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {projectThumbnails.map((gradient) => (
                  <div
                    key={gradient}
                    className="flex flex-col gap-1.5 rounded-lg border border-border/40 bg-background/60 p-2"
                  >
                    <div className={`h-10 rounded-md bg-linear-to-br ${gradient}`} />
                    <div className="h-1.5 w-3/4 rounded-full bg-muted" />
                    <div className="h-1.5 w-1/2 rounded-full bg-muted/70" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Floating AI prompt card on a higher Z layer */}
          <motion.div
            dir="rtl"
            style={{ z: 70 }}
            className="absolute -bottom-8 -right-2 w-[66%] max-w-[272px] rounded-2xl border border-primary/30 bg-background/90 p-3.5 shadow-[0_24px_70px_-12px_rgba(0,0,0,0.9)] backdrop-blur-xl sm:-right-6 sm:p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 font-mono text-[11px] text-primary">
                <Sparkles className="size-3.5" aria-hidden="true" />
                v0 Prompt
              </span>
              <span className="flex items-center gap-1 font-mono text-[10px] text-emerald-300">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                generating...
              </span>
            </div>

            <p className="mt-2 text-xs leading-relaxed text-foreground/90">
              اعمل لي بورتفوليو شخصي: Hero + Projects + About + Contact — تصميم داكن وسريع.
              {!reduceMotion && (
                <motion.span
                  aria-hidden="true"
                  className="ms-0.5 inline-block h-3.5 w-0.5 translate-y-0.5 rounded-full bg-primary"
                  animate={{ opacity: [1, 0.15, 1] }}
                  transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
                />
              )}
            </p>

            <div className="mt-3 grid grid-cols-4 gap-1.5" aria-hidden="true">
              {promptBlocks.map((label, index) => (
                <motion.div
                  key={label}
                  className="rounded-md border border-primary/30 bg-primary/15 px-1 py-1.5 text-center"
                  animate={
                    reduceMotion
                      ? undefined
                      : { opacity: [0.35, 1, 1, 0.35], scale: [0.94, 1, 1, 0.94] }
                  }
                  transition={{
                    duration: 4.8,
                    times: [0, 0.18, 0.82, 1],
                    repeat: Infinity,
                    delay: 0.4 + index * 0.28,
                    ease: "easeInOut",
                  }}
                >
                  <span className="mx-auto mb-1 block h-1.5 w-full rounded-full bg-primary/50" />
                  <span className="block font-mono text-[9px] leading-none text-primary">
                    {label}
                  </span>
                </motion.div>
              ))}
            </div>

            <div className="mt-3 flex items-center gap-1.5 text-[11px] leading-none text-muted-foreground">
              {reduceMotion ? (
                <Check className="size-3.5 text-emerald-400" aria-hidden="true" />
              ) : (
                <Loader2 className="size-3.5 animate-spin text-primary" aria-hidden="true" />
              )}
              <span>بيحوّل الـ Prompt لأقسام جاهزة</span>
            </div>
          </motion.div>

          {/* Floating badges */}
          <motion.div
            style={{ z: 95 }}
            animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
            transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-1 top-1 flex items-center gap-1.5 rounded-xl border border-border/70 bg-popover/95 px-2.5 py-1.5 font-mono text-[10px] font-medium text-foreground shadow-xl backdrop-blur-md"
          >
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            LIVE Sessions
          </motion.div>

          <motion.div
            style={{ z: 95 }}
            animate={reduceMotion ? undefined : { y: [0, 5, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
            className="absolute -left-1 top-1/2 flex items-center gap-1.5 rounded-xl border border-border/70 bg-popover/95 px-2.5 py-1.5 font-mono text-[10px] font-medium text-foreground shadow-xl backdrop-blur-md sm:-left-4"
          >
            <LayoutTemplate className="size-3.5 text-primary" aria-hidden="true" />
            Portfolio
          </motion.div>

          <motion.div
            style={{ z: 95 }}
            animate={reduceMotion ? undefined : { y: [0, -5, 0] }}
            transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut", delay: 1.1 }}
            className="absolute -left-1 bottom-0 flex items-center gap-1.5 rounded-xl border border-emerald-400/30 bg-popover/95 px-2.5 py-1.5 font-mono text-[10px] font-medium text-foreground shadow-xl backdrop-blur-md sm:-left-3"
          >
            <Rocket className="size-3.5 text-emerald-400" aria-hidden="true" />
            Vercel Deploy
          </motion.div>
        </motion.div>
      </div>

      <figcaption className="mt-2 text-center text-sm leading-relaxed text-muted-foreground">
        نموذج توضيحي لمشروع البورتفوليو اللي هتبنيه معانا لايف
      </figcaption>
    </figure>
  );
}
