// app/website_design/layout.tsx
//
// Server wrapper whose only job is to give this page its own title and
// description. The page itself is a client component, which cannot export
// metadata. See lib/seo.ts for the details.

import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Website Design",
  description:
    "Beautiful, fast, SEO-optimized websites that strengthen your brand and turn visitors into customers. Professional website design by LO Platforms.",
  path: "/website_design",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
