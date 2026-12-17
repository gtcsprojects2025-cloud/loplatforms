import type { Metadata } from "next";
import { Inter } from "next/font/google";
import ScrollReveal from "./components/scrollReveal";
import "./globals.css";
import NavBar from "./components/navBar";
import Footer from "./components/footer";
import GoogleAnalytics from "./components/googleAnalytics";
import { LocaleProvider } from "@/lib/i18n/LocaleProvider";

// Inter is the only custom face used (Geist Mono was unused) — one less font
// request in the critical path. next/font inlines the @font-face and preloads
// the woff2 automatically.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  // Absolute base for every relative URL in metadata (canonicals, OG images).
  // Without it Next emits <link rel="canonical" href="/blog"> which crawlers
  // and Lighthouse treat as invalid.
  metadataBase: new URL("https://loplatforms.com"),
  title: {
    // Used on the home page and any page that doesn't set its own title
    default: "LO Platforms | Professional Web Design & Development Services",
    // Each page sets a short title (e.g. "About Us"); this adds the brand to it.
    // Previously every page shared one title, which hurts SEO and makes
    // browser tabs indistinguishable.
    template: "%s | LO Platforms",
  },
  description:
    "LO Platforms is a strategic technology partner helping organizations and ministries thrive in the digital age. We provide professional website design, web app development, mobile app development, and technical infrastructure services.",
  keywords:
    "web design, web development, mobile app development, technical infrastructure, digital transformation, SEO optimized, responsive design",
  authors: [{ name: "LO Platforms" }],
  creator: "LO Platforms",
  publisher: "LO Platforms",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    title: "LO Platforms | Professional Web Design & Development Services",
    description:
      "LO Platforms is a strategic technology partner helping organizations thrive in the digital age.",
    url: "https://loplatforms.com",
    siteName: "LO Platforms",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "LO Platforms | Professional Web Design & Development Services",
    description:
      "LO Platforms is a strategic technology partner helping organizations thrive in the digital age.",
    creator: "@loplatforms",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  // The old placeholder tokens ("verification_token") were being published as
  // real <meta> tags for Google, Yandex and Yahoo. Paste the real code from
  // Google Search Console into NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION to enable it.
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION && {
    verification: { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION },
  }),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col text-black">
        {/* Scroll-reveal elements start hidden; without JS they must stay visible */}
        <noscript>
          <style>{`.reveal,.fade-up{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
        <LocaleProvider>
          <ScrollReveal />
          <NavBar />
          {children}
          <Footer />
        </LocaleProvider>
      </body>
      {/* Set NEXT_PUBLIC_GA_ID (e.g. G-XXXXXXX) in .env.local / your host to enable Google Analytics */}
      {process.env.NEXT_PUBLIC_GA_ID && <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />}
    </html>
  );
}
