"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Facebook, Instagram } from "lucide-react";
import Link from "next/link";
import {
  FACEBOOK_URL,
  FOOTER_LINKS,
  GITHUB_URL,
  LINKEDIN_URL,
  TEACHING_LINKS,
  INSTAGRAM_URL
} from "@/lib/constants";

const socialLinks = [
  { name: "GitHub", href: GITHUB_URL, icon: Github },
  { name: "LinkedIn", href: LINKEDIN_URL, icon: Linkedin },
  { name: "Facebook", href: FACEBOOK_URL, icon: Facebook },
  { name: "Instagram", href: INSTAGRAM_URL, icon: Instagram },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-black/20">
      <div className="container mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-8 lg:flex-row lg:items-start">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center gap-4 lg:items-start"
          >
            <Link
              href="/"
              className="rounded-md text-xl font-bold tracking-tight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
            <span className="text-foreground">Ayman</span>
            <span className="text-primary"> Mohamed</span>
            </Link>
            <p className="max-w-sm text-center text-sm text-muted-foreground lg:text-left">
              Building scalable digital products with React & Laravel for
              businesses, while mentoring aspiring developers through practical,
              real-world learning.
            </p>
          </motion.div>

          {/* Navigation */}
          <motion.nav
            aria-label="Footer"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="grid gap-8 text-center sm:grid-cols-2 sm:text-left"
          >
            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Explore
              </h3>
              <div className="flex flex-col gap-2">
                {FOOTER_LINKS.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="inline-flex min-h-9 items-center justify-center rounded-md text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:justify-start"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Teaching
              </h3>
              <div className="flex flex-col gap-2">
                {TEACHING_LINKS.map((link) => (
                  <div key={link.href} className="text-sm text-muted-foreground">
                    <div className="flex items-center justify-center gap-2 sm:justify-start">
                      {link.comingSoon ? (
                        <span className="inline-flex min-h-9 items-center">{link.label}</span>
                      ) : (
                        <Link
                          href={link.href}
                          className="inline-flex min-h-9 items-center rounded-md px-1 -mx-1 transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                        >
                          {link.label}
                        </Link>
                      )}
                      {link.comingSoon && (
                        <span className="rounded-full border border-primary/20 bg-primary/10 px-2 py-0.5 text-[11px] font-medium text-primary">
                          Coming Soon
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {link.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.nav>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-3"
          >
            {socialLinks.map((social) => (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/5 bg-white/[0.02] text-muted-foreground transition-all hover:border-primary/30 hover:bg-primary/10 hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                aria-label={`${social.name} (opens in new tab)`}
              >
                <social.icon aria-hidden="true" className="h-4 w-4" />
              </a>
            ))}
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row"
        >
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Ayman Mohamed. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Designed{" "}
            <span className="text-primary">Developed by</span> &{" "}
            <span className="text-primary"> Ayman Mohamed</span>
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
