"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";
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

// Fired on `window` whenever setLocale writes a new cookie, so every
// subscriber re-reads the language straight away.
const LOCALE_CHANGE_EVENT = "lop-locale-change";

function readLocaleCookie(): Locale | null {
  if (typeof document === "undefined") return null;

  const match = document.cookie
    .split("; ")
    .find((entry) => entry.startsWith(`${localeCookieName}=`));

  return match ? toLocale(decodeURIComponent(match.split("=")[1])) : null;
}

function subscribe(onChange: () => void) {
  window.addEventListener(LOCALE_CHANGE_EVENT, onChange);
  return () => window.removeEventListener(LOCALE_CHANGE_EVENT, onChange);
}

export function LocaleProvider({
  initialLocale = defaultLocale,
  children,
}: {
  initialLocale?: Locale;
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  // Pages are rendered statically in the default language so the CDN can cache
  // them. The visitor's saved language (a cookie) is the "external store":
  //  - on the server, and during hydration, React uses getServerSnapshot
  //    (the default language), so the HTML always matches;
  //  - right after hydration React switches to the cookie value.
  // This replaces the old "setState inside useEffect" approach, which React's
  // lint rules flag because it forces an extra cascading render.
  const locale = useSyncExternalStore(
    subscribe,
    () => readLocaleCookie() ?? initialLocale,
    () => initialLocale
  );

  // Keep <html lang> in sync for screen readers and translation tools
  useEffect(() => {
    document.documentElement.lang = localeHtmlLang[locale];
  }, [locale]);

  const setLocale = useCallback(
    (next: Locale) => {
      // Save for a year, then tell every subscriber to re-read it
      document.cookie = `${localeCookieName}=${next}; path=/; max-age=31536000; SameSite=Lax`;
      window.dispatchEvent(new Event(LOCALE_CHANGE_EVENT));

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
