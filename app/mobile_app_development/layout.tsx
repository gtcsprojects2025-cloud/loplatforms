// app/mobile_app_development/layout.tsx
//
// Server wrapper whose only job is to give this page its own title and
// description. The page itself is a client component, which cannot export
// metadata. See lib/seo.ts for the details.

import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Mobile App Development",
  description:
    "High-performance iOS and Android apps with intuitive design, from concept to launch. Mobile app development by LO Platforms.",
  path: "/mobile_app_development",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
