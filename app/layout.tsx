import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Geist_Mono, Inter } from "next/font/google";
import ScrollReveal from "./components/scrollReveal";
import "./globals.css";
import NavBar from "./components/navBar";
import Footer from "./components/footer";
import { GoogleAnalytics } from "@next/third-parties/google";
import { LocaleProvider } from "@/lib/i18n/LocaleProvider";
import {
  localeCookieName,
  localeHtmlLang,
  toLocale,
} from "@/lib/i18n/config";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LOPlatforms - Professional Web Design & Development Services",
  description:
    "LO Platform is a strategic technology partner helping organizations and ministries thrive in the digital age. We provide professional website design, web app development, mobile app development, and technical infrastructure services.",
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
    title: "LOPlatforms - Professional Web Design & Development Services",
    description:
      "LO Platform is a strategic technology partner helping organizations thrive in the digital age.",
    url: "https://loplatforms.com",
    siteName: "LO Platforms",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "LOPlatforms - Professional Web Design & Development Services",
    description:
      "LO Platform is a strategic technology partner helping organizations thrive in the digital age.",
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
  verification: {
    google: "verification_token",
    yandex: "verification_token",
    yahoo: "verification_token",
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();
  const locale = toLocale(cookieStore.get(localeCookieName)?.value);

  return (
    <html
      lang={localeHtmlLang[locale]}
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col text-black">
        <LocaleProvider initialLocale={locale}>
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
