"use client";

import { Sparkles, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useTheme } from "next-themes";
import { useCallback, useEffect, useRef, useState } from "react";

interface Spark {
  x: number;
  y: number;
  px: number;
  py: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
}

const DARK_COLORS = ["#EDEDED", "#D4D4D4", "#A3A3A3", "#FFFFFF", "#737373"];
const LIGHT_COLORS = ["#0A0A0A", "#262626", "#525252", "#404040", "#737373"];

export default function NewYearOverlay() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [lastDigit, setLastDigit] = useState<"6" | "7">("6");
  const [pulseKey, setPulseKey] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sparksRef = useRef<Spark[]>([]);
  const rafRef = useRef<number | null>(null);

  const spawnBurst = useCallback(
    (cx: number, cy: number, count = 44) => {
      const palette = resolvedTheme === "light" ? LIGHT_COLORS : DARK_COLORS;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.22;
        const speed = 1.8 + Math.random() * 4.5;
        sparksRef.current.push({
          x: cx,
          y: cy,
          px: cx,
          py: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.75,
          alpha: 0.9,
          decay: 0.011 + Math.random() * 0.01,
          size: 1.4 + Math.random() * 1.6,
          color: palette[Math.floor(Math.random() * palette.length)],
        });
      }
    },
    [resolvedTheme]
  );

  const triggerCelebration = useCallback(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const w = window.innerWidth;
    const h = window.innerHeight;
    spawnBurst(w * 0.22, h * 0.24, 40);
    window.setTimeout(() => spawnBurst(w * 0.76, h * 0.2, 44), 240);
    window.setTimeout(() => spawnBurst(w * 0.48, h * 0.16, 48), 500);
  }, [spawnBurst]);

  const replayTransition = useCallback(() => {
    setLastDigit("6");
    setPulseKey((k) => k + 1);
    window.setTimeout(() => {
      setLastDigit("7");
      triggerCelebration();
    }, 260);
  }, [triggerCelebration]);

  // Defer mounting until after initial paint so LCP/TBT stay untouched
  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === "function") {
      const id = win.requestIdleCallback(() => setMounted(true), { timeout: 1800 });
      return () => win.cancelIdleCallback?.(id);
    }

    const t = window.setTimeout(() => setMounted(true), 1200);
    return () => window.clearTimeout(t);
  }, []);

  // Initial smooth 2026 -> 2027 roll & fireworks once mounted
  useEffect(() => {
    if (!mounted) return;
    const flipTimer = window.setTimeout(() => {
      setLastDigit("7");
      triggerCelebration();
    }, 850);
    return () => window.clearTimeout(flipTimer);
  }, [mounted, triggerCelebration]);

  // Canvas animation loop with silky fading spark trails
  useEffect(() => {
    if (!mounted) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const tick = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      const sparks = sparksRef.current;

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.px = s.x;
        s.py = s.y;
        s.x += s.vx;
        s.y += s.vy;
        s.vy += 0.05;
        s.vx *= 0.982;
        s.alpha -= s.decay;

        if (s.alpha <= 0.01) {
          sparks.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = s.alpha * 0.65;
        ctx.strokeStyle = s.color;
        ctx.lineWidth = s.size;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(s.px, s.py);
        ctx.lineTo(s.x, s.y);
        ctx.stroke();

        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = s.color;
        ctx.shadowColor = s.color;
        ctx.shadowBlur = 5;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size * 0.65, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", resize);
      if (rafRef.current) window.cancelAnimationFrame(rafRef.current);
    };
  }, [mounted]);

  if (!mounted) return null;

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40"
      />

      <AnimatePresence>
        {!dismissed && (
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.92, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: 12, scale: 0.94, filter: "blur(4px)" }}
            transition={{ type: "spring", stiffness: 260, damping: 22 }}
            whileHover={{ y: -2, scale: 1.02 }}
            className="new-year-pill-border fixed bottom-4 left-4 z-40 rounded-full p-[1px] shadow-[0_8px_24px_-10px_rgba(0,0,0,0.35)]"
          >
            <div className="relative flex items-center gap-2 rounded-full bg-background/88 backdrop-blur-md px-3.5 py-1.5 text-xs text-muted overflow-hidden">
              {/* Subtle monochrome moving sheen */}
              <motion.span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-foreground/10 to-transparent"
                animate={{ x: ["-100%", "220%"] }}
                transition={{
                  duration: 3.4,
                  repeat: Infinity,
                  repeatDelay: 2.2,
                  ease: "easeInOut",
                }}
              />

              <button
                type="button"
                onClick={replayTransition}
                aria-label="Celebrate New Year 2026 to 2027"
                className="relative z-10 inline-flex items-center gap-2 hover:text-foreground transition-colors cursor-pointer"
              >
                <motion.span
                  key={pulseKey}
                  animate={{
                    rotate: [0, 18, -14, 8, 0],
                    scale: [1, 1.2, 0.95, 1.08, 1],
                  }}
                  transition={{
                    duration: 1.8,
                    repeat: Infinity,
                    repeatDelay: 2.5,
                    ease: "easeInOut",
                  }}
                  className="inline-flex text-foreground"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                </motion.span>

                {/* Rolling odometer-style 2026 -> 2027 */}
                <span className="inline-flex items-center font-semibold tracking-tight text-foreground tabular-nums">
                  <span>202</span>
                  <span className="relative inline-flex h-4 w-[0.65em] items-center justify-center overflow-hidden">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.span
                        key={lastDigit}
                        initial={{ y: 14, opacity: 0, filter: "blur(3px)" }}
                        animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                        exit={{ y: -14, opacity: 0, filter: "blur(3px)" }}
                        transition={{
                          type: "spring",
                          stiffness: 220,
                          damping: 18,
                        }}
                        className={
                          lastDigit === "7"
                            ? "text-foreground font-bold"
                            : "text-muted"
                        }
                      >
                        {lastDigit}
                      </motion.span>
                    </AnimatePresence>
                  </span>
                </span>

                <span className="hidden sm:inline text-muted/90">
                  · Happy New Year
                </span>
              </button>

              <button
                type="button"
                onClick={() => setDismissed(true)}
                aria-label="Dismiss New Year banner"
                className="relative z-10 ml-0.5 rounded-full p-0.5 text-muted/70 hover:text-foreground hover:bg-foreground/10 transition-colors cursor-pointer"
              >
                <X className="h-3 w-3" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
