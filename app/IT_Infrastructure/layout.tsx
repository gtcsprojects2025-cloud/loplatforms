// app/IT_Infrastructure/layout.tsx
//
// Server wrapper whose only job is to give this page its own title and
// description. The page itself is a client component, which cannot export
// metadata. See lib/seo.ts for the details.

import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Technical Infrastructure",
  description:
    "Robust, secure and scalable technical infrastructure — cloud architecture, DevOps and backend systems for mission-critical operations.",
  path: "/IT_Infrastructure",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
