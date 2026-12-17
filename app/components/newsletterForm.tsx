"use client";

/**
 * Newsletter sign-up box used on the blog index and on every article.
 *
 * Before this component existed, both blog pages showed an email input and a
 * "Subscribe" button that were not wired to anything — clicking did nothing.
 * The address is now sent to /api/contact with type "newsletter", which emails
 * it to the site inbox (theloplatforms@gmail.com).
 */

import React, { useState } from "react";
import { useLocale } from "@/lib/i18n/LocaleProvider";
import { commonCopy } from "@/lib/i18n/copy/common";

type Status = "idle" | "sending" | "success" | "error";

export default function NewsletterForm({
  placeholder,
  buttonLabel,
  inputClassName,
  buttonClassName,
}: {
  placeholder: string;
  buttonLabel: string;
  inputClassName: string;
  buttonClassName: string;
}) {
  const { locale } = useLocale();
  const copy = commonCopy[locale].newsletter;

  const [email, setEmail] = useState("");
  // Honeypot — see the API route. Real visitors never see this field.
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "newsletter", email, website }),
      });

      if (response.ok) {
        setStatus("success");
        setEmail("");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  // Replace the form with a thank-you line once the visitor is signed up
  if (status === "success") {
    return (
      <p role="status" className="text-emerald-400 font-medium">
        {copy.success}
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="absolute -left-[9999px] w-px h-px overflow-hidden" aria-hidden="true">
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <input
        type="email"
        name="email"
        required
        maxLength={254}
        autoComplete="email"
        aria-label={copy.emailLabel}
        placeholder={placeholder}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className={inputClassName}
      />

      <button type="submit" disabled={status === "sending"} className={`${buttonClassName} disabled:opacity-70`}>
        {status === "sending" ? copy.sending : buttonLabel}
      </button>

      {status === "error" && (
        <p role="alert" className="text-red-400 text-sm mt-3">
          {copy.error}
        </p>
      )}
    </form>
  );
}
