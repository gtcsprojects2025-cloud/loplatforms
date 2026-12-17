"use client";

import { useEffect } from "react";
import { toGtagArguments } from "@/lib/analytics";

// Milliseconds of idle time to wait before downloading gtag.js. Anything the
// visitor clicks or types loads it immediately, so no event is lost — the delay
// only applies to passive visits, which is exactly when the main thread should
// stay free (this is what keeps Total Blocking Time low).
const IDLE_DELAY = 6000;
const INTERACTION_EVENTS = ["pointerdown", "keydown", "touchstart", "wheel"] as const;

type GtagWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

/**
 * GA4 loader tuned for performance:
 * gtag.js (~180 KB) is the single biggest third-party script on the site, so it
 * is only fetched once the page is interactive — either after the first user
 * interaction or after a short idle period. The measurement ID is configured at
 * that point and any events queued earlier by `sendGAEvent` are replayed by
 * gtag.js in order.
 */
export default function GoogleAnalytics({ gaId }: { gaId: string }) {
  useEffect(() => {
    const w = window as GtagWindow;
    let started = false;
    // Assigned below, once `start` exists (start clears it)
    // eslint-disable-next-line prefer-const
    let timer: ReturnType<typeof setTimeout> | undefined;

    const start = () => {
      if (started) return;
      started = true;

      for (const event of INTERACTION_EVENTS) {
        window.removeEventListener(event, start);
      }
      if (timer !== undefined) clearTimeout(timer);

      w.dataLayer = w.dataLayer || [];
      // Must push an `arguments` object, not an array — see lib/analytics.ts
      const gtag = (...args: unknown[]) => {
        w.dataLayer!.push(toGtagArguments(args));
      };
      w.gtag = gtag;

      gtag("js", new Date());
      gtag("config", gaId);

      const script = document.createElement("script");
      script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
      script.async = true;
      document.head.appendChild(script);
    };

    for (const event of INTERACTION_EVENTS) {
      window.addEventListener(event, start, { passive: true, once: true });
    }
    timer = setTimeout(start, IDLE_DELAY);

    return () => {
      for (const event of INTERACTION_EVENTS) {
        window.removeEventListener(event, start);
      }
      if (timer !== undefined) clearTimeout(timer);
    };
  }, [gaId]);

  return null;
}
