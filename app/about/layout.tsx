// app/about/layout.tsx
//
// Server wrapper whose only job is to give this page its own title and
// description. The page itself is a client component, which cannot export
// metadata. See lib/seo.ts for the details.

import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Meet LO Platforms: a strategic technology partner helping organizations and ministries thrive in the digital age, led by an experienced leadership team.",
  path: "/about",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
