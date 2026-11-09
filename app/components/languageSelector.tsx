"use client";

import React from "react";
import { Globe } from "lucide-react";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { Locale, localeLabels, locales } from "@/lib/i18n/config";
import { commonCopy } from "@/lib/i18n/copy/common";

export default function LanguageSelector({
  variant = "desktop",
}: {
  variant?: "desktop" | "mobile";
}) {
  const { locale, setLocale } = useLocale();
  const copy = commonCopy[locale].nav;

  return (
    <label
      className={
        variant === "desktop"
          ? "flex items-center gap-2 text-sm font-semibold text-slate-700"
          : "flex items-center justify-between w-full text-lg font-medium"
      }
    >
      <span className="flex items-center gap-2">
        <Globe size={18} className="text-blue-600" aria-hidden="true" />
        {variant === "mobile" && <span>{copy.language}</span>}
      </span>
      <span className="sr-only">{copy.language}</span>
      <select
        value={locale}
        onChange={(event) => setLocale(event.target.value as Locale)}
        aria-label={copy.language}
        className={
          variant === "desktop"
            ? "bg-white border border-slate-200 rounded-full px-3 py-1.5 text-sm font-semibold text-slate-700 hover:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500/40 cursor-pointer"
            : "bg-slate-50 border border-slate-200 rounded-xl px-4 py-2 text-base font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/40 cursor-pointer"
        }
      >
        {locales.map((item) => (
          <option key={item} value={item}>
            {localeLabels[item]}
          </option>
        ))}
      </select>
    </label>
  );
}
