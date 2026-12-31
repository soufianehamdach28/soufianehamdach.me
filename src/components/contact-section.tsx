"use client";

import ResumeDropdown from "@/components/resume-dropdown";
import { useTurnstile } from "@/components/turnstile-provider";
import {
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from "@/components/ui/svg-icons";
import { trackEvent } from "@/lib/analytics";
import { ArrowUpRight, BookOpen, Briefcase, Check, Copy, HelpCircle, Loader2, RefreshCw, ShieldCheck } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function ContactSection() {
  const { isVerified, status, email, retry } = useTurnstile();
  const [copied, setCopied] = useState(false);
  const [isMailHovered, setIsMailHovered] = useState(false);
  const [yearDigit, setYearDigit] = useState<"6" | "7">("6");

  useEffect(() => {
    const interval = window.setInterval(() => {
      setYearDigit((prev) => (prev === "6" ? "7" : "6"));
    }, 3200);
    return () => window.clearInterval(interval);
  }, []);

  const handleCopyEmail = async () => {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      trackEvent("contact_email_copy", { location: "contact_section" });
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section id="CONTACT" className="scroll-mt-16 lg:scroll-mt-24">
      <p className="text-foreground mb-4 font-bold text-xl">Get in Touch</p>

      <p className="text-lg text-muted mb-8 leading-relaxed">
        Have an exciting project, freelance inquiry, or full-time opportunity?
        I&apos;m always open to discussing new ideas and building something{" "}
        <span
          className="italic font-exposure text-foreground"
          style={{ fontFamily: "Exposure-30" }}
        >
          meaningful
        </span>{" "}
        together.
      </p>

      <div className="flex flex-wrap items-center gap-3 mb-12">
        {isVerified ? (
          <>
            <a
              href={`mailto:${email}`}
              onClick={() =>
                trackEvent("contact_email_click", { location: "contact_section" })
              }
              onMouseEnter={() => setIsMailHovered(true)}
              onMouseLeave={() => setIsMailHovered(false)}
              className="group inline-flex items-center gap-2 rounded-lg bg-foreground px-4 py-2 text-sm font-medium text-background hover:opacity-90 active:scale-[0.97] transition-all duration-150"
            >
              <MailIcon size={16} />
              <span>Say Hello</span>
              <motion.span
                className="inline-flex items-center"
                animate={{
                  x: isMailHovered ? 2 : 0,
                  y: isMailHovered ? -2 : 0,
                }}
                transition={{ duration: 0.2, ease: "easeOut" }}
              >
                <ArrowUpRight className="h-4 w-4" />
              </motion.span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              aria-label="Copy email address"
              className="inline-flex items-center gap-2 rounded-lg border border-foreground/10 bg-foreground/5 px-3.5 py-2 text-sm text-muted hover:text-foreground hover:bg-foreground/10 hover:border-foreground/20 active:scale-[0.97] transition-all duration-150 cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-primary" />
                  <span className="text-foreground">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>{email}</span>
                </>
              )}
            </button>

            <ResumeDropdown placement="top" label="Resume / CV" />
          </>
        ) : status === "error" ? (
          <button
            type="button"
            onClick={retry}
            className="inline-flex items-center gap-2 rounded-lg border border-foreground/15 bg-foreground/5 px-4 py-2 text-sm text-foreground hover:bg-foreground/10 active:scale-[0.97] transition-all duration-150 cursor-pointer"
          >
            <RefreshCw className="h-4 w-4" />
            <span>Verify to unlock contact &amp; CV</span>
          </button>
        ) : (
          <div className="inline-flex items-center gap-2.5 rounded-lg border border-foreground/10 bg-foreground/5 px-4 py-2 text-sm text-muted">
            <Loader2 className="h-4 w-4 animate-spin text-foreground/70" />
            <span>Verifying human visitor to unlock contact &amp; CV…</span>
            <ShieldCheck className="h-4 w-4 text-muted/70" />
          </div>
        )}
      </div>

      <footer className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-foreground/10 pt-6 text-sm text-muted">
        <p className="inline-flex items-center tabular-nums">
          <span>Soufiane Hamdach · © 202</span>
          <span className="relative inline-flex h-5 w-[0.62em] items-center justify-center overflow-hidden">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={yearDigit}
                initial={{ y: 12, opacity: 0, filter: "blur(2px)" }}
                animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                exit={{ y: -12, opacity: 0, filter: "blur(2px)" }}
                transition={{ type: "spring", stiffness: 220, damping: 20 }}
                className="text-foreground font-medium"
              >
                {yearDigit}
              </motion.span>
            </AnimatePresence>
          </span>
        </p>
        <div className="flex items-center gap-4">
          <Link
            href="/services"
            aria-label="Services"
            onClick={() => trackEvent("services_nav_click", { location: "footer" })}
            className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors duration-200"
          >
            <Briefcase className="h-4 w-4" />
            <span>Services</span>
          </Link>
          <Link
            href="/blog"
            aria-label="Articles"
            className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors duration-200"
          >
            <BookOpen className="h-4 w-4" />
            <span>Articles</span>
          </Link>
          <Link
            href="/faq"
            aria-label="FAQ"
            className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors duration-200"
          >
            <HelpCircle className="h-4 w-4" />
            <span>FAQ</span>
          </Link>
          <a
            href="https://www.linkedin.com/in/soufianehamdach/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            onClick={() =>
              trackEvent("social_profile_click", {
                platform: "linkedin",
                location: "footer",
              })
            }
            className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors duration-200"
          >
            <LinkedInIcon size={18} />
            <span>LinkedIn</span>
          </a>
          <a
            href="https://github.com/soufianehamdach28"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            onClick={() =>
              trackEvent("social_profile_click", {
                platform: "github",
                location: "footer",
              })
            }
            className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors duration-200"
          >
            <GitHubIcon size={18} />
            <span>GitHub</span>
          </a>
        </div>
      </footer>
    </section>
  );
}
