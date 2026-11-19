/**
 * Lightweight GA4 helper.
 *
 * Google Analytics is loaded lazily (see app/components/googleAnalytics.tsx), so
 * events fired before gtag.js finishes downloading are queued on `dataLayer` and
 * replayed as soon as it loads. This keeps ~100 KB of third-party JavaScript out
 * of the critical path without losing any events.
 */
export function sendGAEvent(...args: unknown[]) {
  if (typeof window === "undefined") return;

  const w = window as Window & { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  w.dataLayer.push(args);
}
