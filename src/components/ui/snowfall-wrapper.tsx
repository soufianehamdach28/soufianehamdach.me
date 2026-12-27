"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

const SnowfallCanvas = dynamic(
  () => import("@/components/ui/snowfall/snowfall-canvas"),
  {
    ssr: false,
  },
);

export default function SnowfallWrapper() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (
        cb: () => void,
        opts?: { timeout: number },
      ) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === "function") {
      const id = win.requestIdleCallback(() => setReady(true), {
        timeout: 2000,
      });
      return () => win.cancelIdleCallback?.(id);
    }

    const timer = window.setTimeout(() => setReady(true), 1200);
    return () => window.clearTimeout(timer);
  }, []);

  if (!ready) return null;
  return <SnowfallCanvas />;
}
