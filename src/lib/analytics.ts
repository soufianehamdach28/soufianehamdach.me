export type AnalyticsEventName =
  | "contact_email_click"
  | "contact_email_copy"
  | "cv_download"
  | "social_profile_click"
  | "services_nav_click"
  | "article_read";

export function trackEvent(
  eventName: AnalyticsEventName,
  params?: Record<string, string | number | boolean>
) {
  if (typeof window === "undefined") return;

  const payload = {
    page_path: window.location.pathname,
    ...params,
  };

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, payload);
  }

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: eventName,
      ...payload,
    });
  }
}
