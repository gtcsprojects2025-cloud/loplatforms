# Internationalisation (EN / FR)

The site ships in English and French. The selected language is stored in a cookie
(`lop_locale`, 1 year, `path=/`, `SameSite=Lax`) and applied in place — the URL never
changes.

## How it works

1. `lib/i18n/config.ts` — supported locales, cookie name, labels, helpers.
2. `lib/i18n/LocaleProvider.tsx` — client context (`useLocale()` → `{ locale, setLocale }`).
   `setLocale` writes the cookie, updates `<html lang>` and calls `router.refresh()` so
   server components re-render with the new cookie.
3. `app/layout.tsx` — reads the cookie with `cookies()` and renders `<html lang={...}>`
   plus `LocaleProvider` with `initialLocale`, so the first paint is already correct.
4. `app/components/languageSelector.tsx` — the navbar `<select>` (desktop + mobile).
5. `lib/i18n/copy/*` — one module per screen/namespace.

## Copy module pattern

Every module exports a twin object, so `tsc` fails if a French key is missing or extra:

```ts
const en = { title: "Hello" };
export type XCopy = typeof en;

const fr: XCopy = { title: "Bonjour" };

export const xCopy = { en, fr };
```

Usage:

```tsx
const { locale } = useLocale();
const copy = xCopy[locale];
return <h1>{copy.title}</h1>;
```

Server components read the cookie directly:

```ts
const cookieStore = await cookies();
const locale = toLocale(cookieStore.get(localeCookieName)?.value);
```

## What is translated

- Navbar, mobile menu, language selector, footer
- Home, about, services index and the four service detail pages
- Contact (labels, options, validation/confirmation messages) and FAQ
- Blog index (posts, categories, sidebar) and the blog post shell
- The long-form "Web Application Development Company in Nigeria" guide
  (`PillarClient`, table of contents, all five sections)

## What is intentionally not translated

- Brand names, people names, emails, phone numbers, the postal address
- Route paths, slugs, image URLs, stat values (numbers)
- Contact form **option values** (only the visible labels change, so the API payload
  stays stable)
- `metadata` / JSON-LD, which stay English
- `app/blog/[slug]/posts/*.tsx` — the six article bodies are still authored in English
  (see below)

## Adding the six article bodies

`app/blog/[slug]/posts/*.tsx` are client components, so they can use `useLocale()`
directly. The recommended migration for each article:

1. Create `lib/i18n/copy/posts/<postName>.ts` with `const en = {...}` (move the current
   English strings into it), `export type XCopy = typeof en;`, then `const fr: XCopy = {...}`.
2. In the component, replace `const copy = ...` literals with
   `const { locale } = useLocale(); const t = postCopy[locale];` and read `t.*`.
3. Keep headings and lists as arrays (`h2`, paragraphs, list items, callouts) so the
   French copy mirrors the English structure.

Because the article layout lives in JSX, translating the strings does not change any
styles or anchors.

## Known trade-offs of the cookie approach

- Crawlers and link previews see English only; there is no `hreflang` and no shareable
  French URL.
- Routes are rendered dynamically because the root layout reads a cookie.
- Moving to `/fr/...` routes later only requires replacing the cookie lookup with the
  route segment — the copy modules stay valid.
