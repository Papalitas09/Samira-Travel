/**
 * Helper terpusat untuk tracking event ke Google Analytics 4 (GA4).
 * Menggunakan gtag.js yang dimuat global di nuxt.config.ts.
 */
export function useAnalytics() {
  function trackEvent(eventName: string, params: Record<string, string | number | boolean | undefined> = {}) {
    if (typeof window === "undefined") return;
    const gtag = (window as any).gtag;
    if (typeof gtag === "function") {
      gtag("event", eventName, { ...params, page_path: window.location.pathname });
    } else if ((window as any).dataLayer) {
      (window as any).dataLayer.push({
        event: eventName,
        ...params,
        page_path: window.location.pathname,
      });
    }
  }

  return { trackEvent };
}
