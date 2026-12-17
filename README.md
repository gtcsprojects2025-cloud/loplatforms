# LO Platforms — loplatforms.com

Marketing website for **LO Platforms**: website design, web app development,
mobile app development and technical infrastructure.

Built with Next.js 16 (App Router), React 19, Tailwind CSS 4 and TypeScript.
Available in English and French.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

Before pushing to `main`, always run:

```bash
npm run lint
npm run build      # must succeed — Vercel runs the same build
```

## Environment variables

Create `.env.local` (never commit it) and add the same values in Vercel →
Project → Settings → Environment Variables.

| Variable | Required | Purpose |
| --- | --- | --- |
| `EMAIL_USER` | yes | Gmail address that sends contact-form emails |
| `EMAIL_PASS` | yes | A Gmail **App Password** for that account (Google Account → Security → App passwords) |
| `CONTACT_TO` | no | Inbox that receives messages. Defaults to `theloplatforms@gmail.com` |
| `NEXT_PUBLIC_GA_ID` | no | Google Analytics 4 ID (`G-XXXXXXX`) |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | no | Google Search Console verification code |

## Where things live

| What | File |
| --- | --- |
| Email, phone, office address | `lib/site.ts` (change them here only) |
| All page text (EN + FR) | `lib/i18n/copy/*.ts` |
| Blog article list | `data/blogs.ts` |
| Blog article bodies | `app/blog/[slug]/posts/*.tsx` |
| Page titles & descriptions | each route's `layout.tsx` → `lib/seo.ts` |
| Contact & newsletter email sending | `app/api/contact/route.ts` |
| Old-URL redirects | `next.config.ts` |

### Adding a blog post

1. Add an entry to `data/blogs.ts` (the sitemap picks it up automatically).
2. Add its English/French title and excerpt under `posts` in `lib/i18n/copy/blog.ts`.
3. Create the article component in `app/blog/[slug]/posts/` and register it in
   `PostComponents` in `app/blog/[slug]/page.tsx`.
