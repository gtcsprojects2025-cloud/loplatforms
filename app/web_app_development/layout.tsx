// app/web_app_development/layout.tsx
//
// Server wrapper whose only job is to give this page its own title and
// description. The page itself is a client component, which cannot export
// metadata. See lib/seo.ts for the details.

import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Web App Development",
  description:
    "Secure, scalable custom web applications — dashboards, portals, internal tools and enterprise platforms built by LO Platforms.",
  path: "/web_app_development",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
