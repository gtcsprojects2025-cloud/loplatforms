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
  w.dataLayer.push(toGtagArguments(args));
}

/**
 * gtag.js only acts on entries that are a real `arguments` object — exactly
 * what Google's snippet `function gtag(){dataLayer.push(arguments);}` pushes.
 * A plain array (what `...args` gives us) is not treated as a gtag command,
 * so every custom event pushed this way was being silently dropped.
 * This helper turns the array back into a genuine `arguments` object.
 */
export function toGtagArguments(args: unknown[]): IArguments {
  // A classic function (not an arrow) is required: only those have `arguments`
  const capture = function () {
    // eslint-disable-next-line prefer-rest-params
    return arguments;
  } as unknown as (...values: unknown[]) => IArguments;
  return capture(...args);
}
