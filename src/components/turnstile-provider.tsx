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
const TURNSTILE_VERIFY_URL =
  process.env.NEXT_PUBLIC_TURNSTILE_VERIFY_URL ||
  "https://soufiane-portfolio-gate.vetsho22.workers.dev";
const STORAGE_KEY = "cf_turnstile_session_v2";
const TURNSTILE_SCRIPT_ID = "cf-turnstile-script";
const GTM_SCRIPT_ID = "gtm-verified-script";

type VerificationStatus = "verifying" | "verified" | "error";

interface VerifiedPayload {
  email: string;
  gtmId: string;
}

interface TurnstileContextValue {
  isVerified: boolean;
  status: VerificationStatus;
  email: string;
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
  email: "",
  retry: () => {},
});

export function useTurnstile() {
  return useContext(TurnstileContext);
}

function loadGoogleTagManager(gtmId: string) {
  if (typeof window === "undefined" || !gtmId) return;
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
  script.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(gtmId)}`;
  document.head.appendChild(script);
}

export function TurnstileProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { resolvedTheme } = useTheme();
  const [status, setStatus] = useState<VerificationStatus>("verifying");
  const [email, setEmail] = useState("");
  const [attempt, setAttempt] = useState(0);
  const [shouldLoad, setShouldLoad] = useState(false);
  const widgetContainerRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);

  const applyVerified = useCallback((payload: VerifiedPayload) => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // sessionStorage unavailable
    }
    setEmail(payload.email);
    setStatus("verified");
    if (payload.gtmId) {
      loadGoogleTagManager(payload.gtmId);
    }
  }, []);

  const retry = useCallback(() => {
    setShouldLoad(true);
    setStatus("verifying");
    setAttempt((n) => n + 1);
  }, []);

  // Defer loading Cloudflare Turnstile until first user interaction or #CONTACT
  // nears the viewport so initial LCP/TBT stay fast while keeping full bot protection.
  useEffect(() => {
    try {
      const cached = sessionStorage.getItem(STORAGE_KEY);
      if (cached) {
        const parsed = JSON.parse(cached) as Partial<VerifiedPayload>;
        if (typeof parsed.email === "string") {
          // eslint-disable-next-line react-hooks/set-state-in-effect
          applyVerified({
            email: parsed.email,
            gtmId: typeof parsed.gtmId === "string" ? parsed.gtmId : "",
          });
          return;
        }
      }
    } catch {
      // ignore storage errors
    }

    if (shouldLoad) return;

    const triggerLoad = () => setShouldLoad(true);
    const events: (keyof WindowEventMap)[] = [
      "pointerdown",
      "keydown",
      "scroll",
      "touchstart",
    ];
    for (const evt of events) {
      window.addEventListener(evt, triggerLoad, { passive: true, once: true });
    }

    let observer: IntersectionObserver | null = null;
    const contactEl = document.getElementById("CONTACT");
    if (contactEl && "IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            triggerLoad();
            observer?.disconnect();
          }
        },
        { rootMargin: "400px" }
      );
      observer.observe(contactEl);
    }

    return () => {
      for (const evt of events) {
        window.removeEventListener(evt, triggerLoad);
      }
      observer?.disconnect();
    };
  }, [shouldLoad, applyVerified]);

  useEffect(() => {
    if (!shouldLoad || status === "verified") return;

    if (!TURNSTILE_VERIFY_URL) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setStatus("error");
      return;
    }

    let cancelled = false;

    const verifyTokenWithWorker = async (token: string) => {
      try {
        const endpoint = TURNSTILE_VERIFY_URL.replace(/\/$/, "") + "/verify";
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ token }),
        });

        if (!res.ok) {
          if (!cancelled) setStatus("error");
          return;
        }

        const data = (await res.json()) as {
          verified?: boolean;
          email?: string;
          gtmId?: string;
        };

        if (!cancelled && data.verified) {
          applyVerified({
            email: data.email || "",
            gtmId: data.gtmId || "",
          });
        } else if (!cancelled) {
          setStatus("error");
        }
      } catch {
        if (!cancelled) setStatus("error");
      }
    };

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
          callback: (token: string) => {
            if (!cancelled) {
              void verifyTokenWithWorker(token);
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
  }, [shouldLoad, status, attempt, applyVerified, resolvedTheme]);

  const isVerified = status === "verified";

  return (
    <TurnstileContext.Provider value={{ isVerified, status, email, retry }}>
      {children}
      {!isVerified && (
        <div
          ref={widgetContainerRef}
          role="region"
          className="fixed bottom-4 right-4 z-50"
          aria-label="Cloudflare human verification"
        />
      )}
    </TurnstileContext.Provider>
  );
}
