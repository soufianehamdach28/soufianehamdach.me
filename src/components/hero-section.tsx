"use client";

import ThemeToggle from "@/components/theme-toggle";
import {
  GitHubIcon,
  LinkedInIcon,
  MailIcon,
  // XIcon,
  // InstagramIcon,
} from "@/components/ui/svg-icons";
import { trackEvent } from "@/lib/analytics";
import { Calendar, Clock, MapPin } from "lucide-react";
import { useEffect, useState } from "react";

function getMoroccoTime(): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Casablanca",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  }).format(new Date());
}

export default function HeroSection() {
  const [localTime, setLocalTime] = useState<string>("");

  useEffect(() => {
    const update = () => setLocalTime(getMoroccoTime());
    update();
    const interval = window.setInterval(update, 30_000);
    return () => window.clearInterval(interval);
  }, []);

  return (
    <div>
      <div className="flex flex-row justify-between gap-3 mb-3">
        <h1
          className="text-4xl font-black"
          style={{ fontFamily: "Exposure-50" }}
        >
          hey, I<span className="font-sans">&apos;</span>m Soufiane
          <span className="sr-only">
            {" "}
            Hamdach — Full Stack Developer &amp; Mobile Engineer
          </span>
        </h1>
        <ThemeToggle />
      </div>

      <p className="text-lg font-sans text-muted mb-3">
        full stack developer &amp; mobile engineer
      </p>

      {/* Social icons on the left, Morocco · local time · Coding since 2021 on the same line */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div className="flex flex-row items-center gap-3">
          {/* LinkedIn Profile */}
          <a
            href="https://www.linkedin.com/in/soufianehamdach/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            onClick={() =>
              trackEvent("social_profile_click", {
                platform: "linkedin",
                location: "hero",
              })
            }
            className="hover:scale-105 active:scale-[0.96] transition-transform duration-[160ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
          >
            <LinkedInIcon className="text-muted hover:text-foreground transition-colors duration-200" />
          </a>

          {/* GitHub Profile */}
          <a
            href="https://github.com/soufianehamdach28"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            onClick={() =>
              trackEvent("social_profile_click", {
                platform: "github",
                location: "hero",
              })
            }
            className="hover:scale-105 active:scale-[0.96] transition-transform duration-[160ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
          >
            <GitHubIcon className="text-muted hover:text-foreground transition-colors duration-200" />
          </a>

          {/* Email Contact (scrolls to Turnstile-protected contact section) */}
          <a
            href="#CONTACT"
            aria-label="Contact"
            className="hover:scale-105 active:scale-[0.96] transition-transform duration-[160ms] ease-[cubic-bezier(0.23,1,0.32,1)]"
          >
            <MailIcon className="text-muted hover:text-foreground transition-colors duration-200" />
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-sm font-bold text-muted">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Morocco</span>
          </span>
          <span className="inline-flex items-center gap-1.5 tabular-nums">
            <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{localTime || "--:--"} local time</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Coding since 2021</span>
          </span>
        </div>
      </div>

      <p className="text-lg text-muted mb-8">
        I build high-performance full-stack web applications, cross-platform mobile apps, and AI tools from Morocco.
        I care deeply about the details —{" "}
        <span
          className="italic font-exposure text-foreground"
          style={{ fontFamily: "Exposure-30" }}
        >
          responsive
        </span>{" "}
        interfaces,{" "}
        <span
          className="italic font-exposure text-foreground"
          style={{ fontFamily: "Exposure-30" }}
        >
          scalable
        </span>{" "}
        architecture, and clean maintainable code.
        <br />
        <br />
        My core stack centers on TypeScript, Next.js, and React Native on the frontend, with NestJS, Laravel, Node.js, PostgreSQL, and Docker powering real-time and MCP-ready backends.
      </p>
    </div>
  );
}
