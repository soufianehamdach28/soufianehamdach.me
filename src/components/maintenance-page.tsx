"use client";

import ResumeDropdown from "@/components/resume-dropdown";
import ThemeToggle from "@/components/theme-toggle";
import Reveal from "@/components/ui/reveal";
import {
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
} from "@/components/ui/svg-icons";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const EMAIL = "soufiane.hamdach28@gmail.com";

export default function MaintenancePage() {
  const [isMailHovered, setIsMailHovered] = useState(false);

  return (
    <main className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-4 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-3xl py-16 sm:py-24">
        <Reveal delay={0}>
          <div className="mb-6 flex items-center justify-between gap-4">
            <div className="inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-foreground/5 px-3 py-1 text-xs font-medium text-muted">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              <span>Under Maintenance</span>
            </div>
            <ThemeToggle />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <h1
            className="mb-4 text-4xl font-black sm:text-5xl"
            style={{ fontFamily: "Exposure-50" }}
          >
            crafting something new
          </h1>
        </Reveal>

        <Reveal delay={0.2}>
          <p className="mb-8 text-lg leading-relaxed text-muted">
            Hey, I<span className="font-sans">&apos;</span>m{" "}
            <span className="text-foreground">Soufiane Hamdach</span> — Full
            Stack Developer &amp; Mobile Engineer. My portfolio is currently
            under construction while I put the finishing touches on{" "}
            <span
              className="italic font-exposure text-foreground"
              style={{ fontFamily: "Exposure-30" }}
            >
              fresh
            </span>{" "}
            projects and updates.
            <br />
            <br />
            Check back soon, or reach out directly in the meantime.
          </p>
        </Reveal>

        <Reveal delay={0.3} className="relative z-20">
          <div className="mb-10 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${EMAIL}`}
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

            <ResumeDropdown placement="bottom" label="Resume / CV" />
          </div>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-foreground/10 pt-6 text-sm text-muted">
            <div className="flex items-center gap-4">
              <a
                href="https://www.linkedin.com/in/soufianehamdach/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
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
                className="inline-flex items-center gap-1.5 hover:text-foreground transition-colors duration-200"
              >
                <GitHubIcon size={18} />
                <span>GitHub</span>
              </a>
            </div>
            <p className="text-muted/80">soufianehamdach.me</p>
          </div>
        </Reveal>
      </div>
    </main>
  );
}
