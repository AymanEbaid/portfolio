"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { PRIMARY_NAV_LINKS, TEACHING_LINKS } from "@/lib/constants";
import { AiCourseNavLink } from "@/components/ai-course/ai-course-nav-link";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isTeachingOpen, setIsTeachingOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // حذفنا الـ useEffect الخاص بـ handleKeyDown (⌘K) لأنه ملوش لازمة حالياً

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "glass py-3" : "py-5 bg-transparent"
      }`}
    >
      <nav className="container mx-auto flex items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link href="/" className="relative group">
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
              className="group relative text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
            >
              {link.label}
              <span className="absolute -bottom-1 left-0 h-[2px] w-0 bg-primary transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}

          <AiCourseNavLink />

          <div
            className="relative"
            onMouseEnter={() => setIsTeachingOpen(true)}
            onMouseLeave={() => setIsTeachingOpen(false)}
          >
            <button
              type="button"
              className="flex items-center gap-1 text-sm text-muted-foreground transition-colors duration-200 hover:text-foreground"
              aria-expanded={isTeachingOpen}
              onClick={() => setIsTeachingOpen((prev) => !prev)}
            >
              Teaching
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  isTeachingOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {isTeachingOpen && (
                <motion.div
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
                        className="block rounded-xl px-4 py-3 transition-colors duration-200 hover:bg-white/[0.03]"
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
            className="magnetic-btn bg-primary hover:bg-primary/90 text-primary-foreground font-medium px-6 glow"
          >
            <Link href="/#contact">Start a Project</Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="md:hidden glass border-t border-border/50"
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
                    className="block py-2 text-lg text-muted-foreground transition-colors hover:text-foreground"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <AiCourseNavLink variant="mobile" onClick={() => setIsMobileMenuOpen(false)} />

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
                        className="block rounded-xl border border-white/5 p-3 transition-colors duration-200 hover:bg-white/[0.03]"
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
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium glow"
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
