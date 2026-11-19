"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  Locale,
  defaultLocale,
  localeCookieName,
  localeHtmlLang,
  toLocale,
} from "./config";

type LocaleContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
};

const LocaleContext = createContext<LocaleContextValue | null>(null);

function readLocaleCookie(): Locale | null {
  if (typeof document === "undefined") return null;

  const match = document.cookie
    .split("; ")
    .find((entry) => entry.startsWith(`${localeCookieName}=`));

  return match ? toLocale(decodeURIComponent(match.split("=")[1])) : null;
}

export function LocaleProvider({
  initialLocale = defaultLocale,
  children,
}: {
  initialLocale?: Locale;
  children: React.ReactNode;
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const router = useRouter();
  const pathname = usePathname();

  // Pages are rendered statically in the default language so the CDN can cache
  // them (cookies() in the layout used to make every route dynamic). The visitor's
  // saved language is restored here, right after hydration.
  useEffect(() => {
    const stored = readLocaleCookie();
    if (!stored) return;

    setLocaleState(stored);
    document.documentElement.lang = localeHtmlLang[stored];
  }, []);

  const setLocale = useCallback(
    (next: Locale) => {
      setLocaleState(next);

      if (typeof document !== "undefined") {
        document.cookie = `${localeCookieName}=${next}; path=/; max-age=31536000; SameSite=Lax`;
        document.documentElement.lang = localeHtmlLang[next];
      }

      // Blog article pages are still rendered on the server from the cookie,
      // so only they need a refresh to pick the new language up.
      if (pathname?.startsWith("/blog/")) router.refresh();
    },
    [pathname, router]
  );

  const value = useMemo(() => ({ locale, setLocale }), [locale, setLocale]);

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextValue {
  const context = useContext(LocaleContext);

  if (!context) {
    throw new Error("useLocale must be used within a LocaleProvider");
  }

  return context;
}
