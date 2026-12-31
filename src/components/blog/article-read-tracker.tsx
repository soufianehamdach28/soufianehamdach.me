"use client";

import { trackEvent } from "@/lib/analytics";
import { Eye } from "lucide-react";
import { useEffect, useRef, useState } from "react";

const WORKER_BASE_URL = (
  process.env.NEXT_PUBLIC_TURNSTILE_VERIFY_URL ||
  "https://soufiane-portfolio-gate.vetsho22.workers.dev"
).replace(/\/$/, "");

interface ArticleReadTrackerProps {
  slug: string;
  title: string;
}

/**
 * Combines:
 * - Option A (GA4): Fires a single `article_read` event once the visitor spends >=15s AND scrolls >=75%.
 * - Option B (Public Counter): Increments once per session via Cloudflare Worker + KV and displays live reads.
 */
export default function ArticleReadTracker({
  slug,
  title,
}: ArticleReadTrackerProps) {
  const [views, setViews] = useState<number | null>(null);
  const firedRef = useRef(false);

  // Option B: Public view counter via Cloudflare Worker + KV
  useEffect(() => {
    let cancelled = false;
    const storageKey = `article_viewed_v1_${slug}`;

    const syncViews = async () => {
      let alreadyCounted = false;
      try {
        alreadyCounted = sessionStorage.getItem(storageKey) === "1";
      } catch {
        // sessionStorage unavailable
      }

      try {
        const res = await fetch(
          `${WORKER_BASE_URL}/views/${encodeURIComponent(slug)}`,
          { method: alreadyCounted ? "GET" : "POST" }
        );
        if (!res.ok) return;
        const data = (await res.json()) as { views?: number };
        if (!cancelled && typeof data.views === "number") {
          setViews(data.views);
          if (!alreadyCounted) {
            try {
              sessionStorage.setItem(storageKey, "1");
            } catch {
              // ignore
            }
          }
        }
      } catch {
        // Fail silently if Worker is unreachable
      }
    };

    void syncViews();
    return () => {
      cancelled = true;
    };
  }, [slug]);

  // Option A: GA4 / GTM `article_read` event (>=15s + >=75% scroll)
  useEffect(() => {
    firedRef.current = false;
    let timeMet = false;
    let scrollMet = false;

    const maybeTrack = () => {
      if (firedRef.current || !timeMet || !scrollMet) return;
      firedRef.current = true;
      trackEvent("article_read", {
        article_slug: slug,
        article_title: title,
      });
    };

    const checkScroll = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      if (scrollable <= 0 || window.scrollY / scrollable >= 0.75) {
        scrollMet = true;
        maybeTrack();
      }
    };

    const timer = window.setTimeout(() => {
      timeMet = true;
      checkScroll();
      maybeTrack();
    }, 15_000);

    window.addEventListener("scroll", checkScroll, { passive: true });
    checkScroll();

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", checkScroll);
    };
  }, [slug, title]);

  if (views === null) return null;

  return (
    <>
      <span>·</span>
      <span className="inline-flex items-center gap-1 tabular-nums">
        <Eye className="h-3.5 w-3.5" aria-hidden="true" />
        <span>
          {views.toLocaleString()} {views === 1 ? "read" : "reads"}
        </span>
      </span>
    </>
  );
}
