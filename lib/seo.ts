import type { Metadata } from "next";

/**
 * Builds the <head> metadata for a normal page in one call.
 *
 * Why this exists: most pages are client components ("use client"), and a
 * client component is not allowed to export `metadata`. So each route folder
 * gets a tiny server `layout.tsx` that calls this helper instead. Without it,
 * every page showed the home page's title and description in Google and in the
 * browser tab.
 *
 * @param title       Short page title — the root layout appends "| LO Platforms"
 * @param description 150–160 characters is the sweet spot for search results
 * @param path        The page's own URL path, e.g. "/about" (used as canonical)
 */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | LO Platforms`,
      description,
      url: path,
      siteName: "LO Platforms",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | LO Platforms`,
      description,
    },
  };
}
