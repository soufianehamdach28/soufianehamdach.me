"use client";

import { useTheme } from "next-themes";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";

const TURNSTILE_SITE_KEY =
  process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "0x4AAAAAAGzOrtzjYRboRYKz";
const GTM_ID = "GTM-P2GVBXWJ";
const STORAGE_KEY = "cf_turnstile_verified_v1";
const TURNSTILE_SCRIPT_ID = "cf-turnstile-script";
const GTM_SCRIPT_ID = "gtm-verified-script";

type VerificationStatus = "verifying" | "verified" | "error";

interface TurnstileContextValue {
  isVerified: boolean;
  status: VerificationStatus;
  retry: () => void;
}

interface TurnstileApi {
  render: (
    container: HTMLElement,
    options: {
      sitekey: string;
      theme?: "light" | "dark" | "auto";
      appearance?: "always" | "execute" | "interaction-only";
      callback?: (token: string) => void;
      "error-callback"?: () => void;
      "expired-callback"?: () => void;
    }
  ) => string;
  remove: (widgetId: string) => void;
  reset: (widgetId?: string) => void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

const TurnstileContext = createContext<TurnstileContextValue>({
  isVerified: false,
  status: "verifying",
  retry: () => {},
});

export function useTurnstile() {
  return useContext(TurnstileContext);
}

function loadGoogleTagManager() {
  if (typeof window === "undefined") return;
  if (document.getElementById(GTM_SCRIPT_ID)) return;

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag(...args: unknown[]) {
    window.dataLayer?.push(args);
  };
  window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  window.gtag("js", new Date());

  const script = document.createElement("script");
  script.id = GTM_SCRIPT_ID;
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
  document.head.appendChild(script);
}

export function TurnstileProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { resolvedTheme } = useTheme();
  const [status, setStatus] = useState<VerificationStatus>("verifying");
  const [attempt, setAttempt] = useState(0);
  const widgetContainerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);

  const markVerified = useCallback(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // sessionStorage unavailable
    }
    setStatus("verified");
    loadGoogleTagManager();
  }, []);

  const retry = useCallback(() => {
    setStatus("verifying");
    setAttempt((n) => n + 1);
  }, []);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(STORAGE_KEY) === "1") {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        markVerified();
        return;
      }
    } catch {
      // ignore storage errors
    }

    let cancelled = false;

    const mountWidget = () => {
      if (cancelled || !widgetContainerRef.current || !window.turnstile) return;

      if (widgetIdRef.current) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          // ignore cleanup errors
        }
        widgetIdRef.current = null;
      }

      widgetIdRef.current = window.turnstile.render(
        widgetContainerRef.current,
        {
          sitekey: TURNSTILE_SITE_KEY,
          theme: resolvedTheme === "light" ? "light" : "dark",
          appearance: "interaction-only",
          callback: () => {
            if (!cancelled) {
              markVerified();
            }
          },
          "error-callback": () => {
            if (!cancelled) {
              setStatus("error");
            }
          },
          "expired-callback": () => {
            if (!cancelled) {
              try {
                sessionStorage.removeItem(STORAGE_KEY);
              } catch {
                // ignore
              }
              setStatus("verifying");
              window.turnstile?.reset(widgetIdRef.current ?? undefined);
            }
          },
        }
      );
    };

    if (window.turnstile) {
      mountWidget();
    } else {
      let script = document.getElementById(
        TURNSTILE_SCRIPT_ID
      ) as HTMLScriptElement | null;

      if (!script) {
        script = document.createElement("script");
        script.id = TURNSTILE_SCRIPT_ID;
        script.src =
          "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        script.async = true;
        script.defer = true;
        document.head.appendChild(script);
      }

      const handleLoad = () => mountWidget();
      const handleError = () => {
        if (!cancelled) setStatus("error");
      };

      script.addEventListener("load", handleLoad);
      script.addEventListener("error", handleError);

      return () => {
        cancelled = true;
        script?.removeEventListener("load", handleLoad);
        script?.removeEventListener("error", handleError);
        if (widgetIdRef.current && window.turnstile) {
          try {
            window.turnstile.remove(widgetIdRef.current);
          } catch {
            // ignore
          }
          widgetIdRef.current = null;
        }
      };
    }

    return () => {
      cancelled = true;
      if (widgetIdRef.current && window.turnstile) {
        try {
          window.turnstile.remove(widgetIdRef.current);
        } catch {
          // ignore
        }
        widgetIdRef.current = null;
      }
    };
  }, [attempt, markVerified, resolvedTheme]);

  const isVerified = status === "verified";

  return (
    <TurnstileContext.Provider value={{ isVerified, status, retry }}>
      {children}
      {!isVerified && (
        <div
          ref={widgetContainerRef}
          className="fixed bottom-4 right-4 z-50"
          aria-label="Cloudflare human verification"
        />
      )}
    </TurnstileContext.Provider>
  );
}
