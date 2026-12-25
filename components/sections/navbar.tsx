"use client";

import { useState, useEffect, useRef, type FocusEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { PRIMARY_NAV_LINKS, TEACHING_LINKS } from "@/lib/constants";

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background";
const focusRingInset =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isTeachingOpen, setIsTeachingOpen] = useState(false);
  const teachingMenuRef = useRef<HTMLDivElement>(null);
  const openedTeachingByHoverRef = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // حذفنا الـ useEffect الخاص بـ handleKeyDown (⌘K) لأنه ملوش لازمة حالياً

  useEffect(() => {
    if (!isMobileMenuOpen && !isTeachingOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
        setIsTeachingOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen, isTeachingOpen]);

  const handleTeachingBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!teachingMenuRef.current?.contains(event.relatedTarget as Node | null)) {
      setIsTeachingOpen(false);
    }
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "glass py-3" : "py-5 bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="container mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Logo */}
        <Link href="/" className={`relative group rounded-md ${focusRing}`}>
          <motion.span
            className="text-xl font-bold tracking-tight"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          >
            <span className="text-foreground">Ayman</span>
            <span className="text-primary"> Mohamed</span>
          </motion.span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-6">
          {PRIMARY_NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`group relative rounded-sm text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground ${focusRing}`}
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-primary transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}

          <div
            ref={teachingMenuRef}
            className="relative"
            onMouseEnter={() => {
              openedTeachingByHoverRef.current = true;
              setIsTeachingOpen(true);
            }}
            onMouseLeave={() => {
              openedTeachingByHoverRef.current = false;
              setIsTeachingOpen(false);
            }}
            onBlur={handleTeachingBlur}
          >
            <button
              type="button"
              className={`flex items-center gap-1 rounded-md text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground ${focusRing}`}
              aria-expanded={isTeachingOpen}
              aria-controls="teaching-menu"
              onClick={() => {
                if (openedTeachingByHoverRef.current) {
                  openedTeachingByHoverRef.current = false;
                  return;
                }
                setIsTeachingOpen((prev) => !prev);
              }}
            >
              Teaching
              <ChevronDown
                aria-hidden="true"
                className={`h-4 w-4 transition-transform duration-200 ${
                  isTeachingOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {isTeachingOpen && (
                <motion.div
                  id="teaching-menu"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="glass absolute left-1/2 top-full z-50 mt-4 w-72 -translate-x-1/2 rounded-2xl border border-border/60 p-2 shadow-2xl"
                >
                  {TEACHING_LINKS.map((link) => (
                    link.comingSoon ? (
                      <div
                        key={link.href}
                        className="rounded-xl px-4 py-3 transition-colors duration-200 hover:bg-white/[0.03]"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-sm font-medium text-foreground">
                            {link.label}
                          </span>
                          <span className="rounded-full border border-primary/20 bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary">
                            Coming Soon
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {link.description}
                        </p>
                      </div>
                    ) : (
                      <Link
                        key={link.href}
                        href={link.href}
                        className={`block rounded-xl px-4 py-3 transition-colors duration-200 hover:bg-white/[0.03] ${focusRingInset}`}
                        onClick={() => setIsTeachingOpen(false)}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-sm font-medium text-foreground">
                            {link.label}
                          </span>
                        </div>
                        <p className="mt-1 text-xs text-muted-foreground">
                          {link.description}
                        </p>
                      </Link>
                    )
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-4">
          {/* تم حذف زر الـ Command Palette (⌘K) من هنا */}

          {/* CTA Button */}
          <Button
            asChild
            className="magnetic-btn h-11 bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-6 glow"
          >
            <Link href="/#contact">Start a Project</Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className={`-mr-2 flex h-11 w-11 items-center justify-center rounded-lg text-foreground md:hidden ${focusRing}`}
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
        >
          {isMobileMenuOpen ? (
            <X aria-hidden="true" className="w-6 h-6" />
          ) : (
            <Menu aria-hidden="true" className="w-6 h-6" />
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="md:hidden max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-border/50 bg-card/95 backdrop-blur-xl"
          >
            <div className="container mx-auto flex flex-col gap-4 px-4 py-6">
              {PRIMARY_NAV_LINKS.map((link, index) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Link
                    href={link.href}
                    className={`block rounded-xl px-2 py-3 text-lg text-muted-foreground transition-colors hover:text-foreground ${focusRing}`}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: PRIMARY_NAV_LINKS.length * 0.1 }}
                className="rounded-2xl border border-border/50 bg-white/[0.02] p-4"
              >
                <div className="mb-3 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                  Teaching
                </div>
                <div className="space-y-3">
                  {TEACHING_LINKS.map((link) => (
                    link.comingSoon ? (
                      <div key={link.href} className="rounded-xl border border-white/5 p-3">
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-sm font-medium text-foreground">
                            {link.label}
                          </span>
                          <span className="rounded-full border border-primary/20 bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary">
                            Soon
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {link.description}
                        </p>
                      </div>
                    ) : (
                      <Link
                        key={link.href}
                        href={link.href}
                        className={`block rounded-xl border border-white/5 p-3 transition-colors duration-200 hover:bg-white/[0.03] ${focusRingInset}`}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-sm font-medium text-foreground">
                            {link.label}
                          </span>
                        </div>
                        <p className="mt-1 text-sm text-muted-foreground">
                          {link.description}
                        </p>
                      </Link>
                    )
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 }}
                className="pt-4"
              >
                <Button
                  asChild
                  className="w-full h-11 bg-primary hover:bg-primary/90 text-primary-foreground font-medium glow"
                >
                  <Link href="/#contact" onClick={() => setIsMobileMenuOpen(false)}>
                    Start a Project
                  </Link>
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
