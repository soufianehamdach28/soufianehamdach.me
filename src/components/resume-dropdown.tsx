"use client";

import { trackEvent } from "@/lib/analytics";
import { ChevronDown, Download, FileText } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";

interface ResumeDropdownProps {
  placement?: "bottom" | "top";
  label?: string;
}

const cvOptions = [
  {
    lang: "EN",
    label: "English CV",
    href: "/cv/Soufiane-Hamdach-CV-EN.pdf",
    filename: "Soufiane-Hamdach-CV-EN.pdf",
  },
  {
    lang: "FR",
    label: "French CV",
    href: "/cv/Soufiane-Hamdach-CV-FR.pdf",
    filename: "Soufiane-Hamdach-CV-FR.pdf",
  },
];

export default function ResumeDropdown({
  placement = "bottom",
  label = "Download CV",
}: ResumeDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearCloseTimeout = () => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    clearCloseTimeout();
    setIsOpen(true);
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    clearCloseTimeout();
    closeTimeoutRef.current = setTimeout(() => {
      setIsOpen(false);
    }, 120);
  };

  useEffect(() => {
    return () => clearCloseTimeout();
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const menuPositionClass =
    placement === "top" ? "bottom-full pb-2" : "top-full pt-2";

  return (
    <div
      ref={containerRef}
      className="relative inline-block"
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
    >
      <button
        type="button"
        onClick={() => {
          clearCloseTimeout();
          setIsOpen((prev) => !prev);
        }}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        className="inline-flex items-center gap-2 rounded-lg border border-foreground/10 bg-foreground/5 px-3 py-1.5 text-sm font-medium text-muted hover:text-foreground hover:bg-foreground/10 hover:border-foreground/20 active:scale-[0.97] transition-all duration-150 cursor-pointer"
      >
        <FileText className="h-3.5 w-3.5" />
        <span>{label}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="menu"
            initial={{
              opacity: 0,
              y: placement === "top" ? 6 : -6,
              scale: 0.96,
            }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{
              opacity: 0,
              y: placement === "top" ? 6 : -6,
              scale: 0.96,
            }}
            transition={{ duration: 0.16, ease: [0.23, 1, 0.32, 1] }}
            className={`absolute left-0 ${menuPositionClass} z-50 w-48`}
          >
            <div className="rounded-xl border border-foreground/10 bg-background/95 backdrop-blur-md p-1.5 shadow-lg">
              {cvOptions.map((option) => (
                <a
                  key={option.lang}
                  href={option.href}
                  download={option.filename}
                  role="menuitem"
                  onClick={() => {
                    trackEvent("cv_download", {
                      language: option.lang,
                      file_name: option.filename,
                    });
                    setIsOpen(false);
                  }}
                  className="group flex items-center justify-between rounded-lg px-2.5 py-2 text-sm text-muted hover:bg-foreground/5 hover:text-foreground transition-colors duration-150"
                >
                  <span className="flex items-center gap-2">
                    <span className="inline-flex items-center justify-center rounded bg-foreground/10 px-1.5 py-0.5 text-[10px] font-semibold tracking-wider text-foreground">
                      {option.lang}
                    </span>
                    <span>{option.label}</span>
                  </span>
                  <Download className="h-3.5 w-3.5 opacity-60 group-hover:opacity-100 transition-opacity duration-150" />
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
