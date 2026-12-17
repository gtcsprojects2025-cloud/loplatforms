// app/contact/layout.tsx
//
// Server wrapper whose only job is to give this page its own title and
// description. The page itself is a client component, which cannot export
// metadata. See lib/seo.ts for the details.

import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact Us",
  description:
    "Talk to LO Platforms about your website, web app or mobile app project. Email theloplatforms@gmail.com or call +234 701 187 1220.",
  path: "/contact",
});

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
