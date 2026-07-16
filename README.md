# Digitek Hub — Website (revamped)

Rebuilt to match the Digitek Network site's architecture and design system, so
the two properties read as one company. Same brand red (`#A30005`), same
Rubik type family, same `Section`/`Container`/`ScrollReveal`/`Button`
primitives, same lead-capture pattern (`/api/leads` → n8n webhook).

## What changed vs. the old app/ codebase

- **Design tokens**: colors/spacing/shadows centralized in `src/app/globals.css`
  instead of scattered across a `.css` file per page.
- **One motion system**: Framer Motion + `ScrollReveal` everywhere, replacing
  the old mix of AOS + GSAP + Framer + a custom disintegration-text effect.
- **Solutions are data-driven**: the six near-duplicate
  `featured-solutions/*/page.tsx` + `.css` pairs are now one
  `src/app/(marketing)/solutions/[slug]/page.tsx` template driven by
  `SOLUTIONS` in `src/lib/constants.ts`. Adding a 7th solution is now a data
  edit, not a new page + CSS file.
- **Real lead capture**: the contact form used to just `alert()` the payload
  and go nowhere. It now posts to `/api/leads`, which forwards to an n8n
  webhook (same pattern as Network). Added an exit-intent popup, an
  on-arrival popup, and a newsletter field in the footer — all wired to the
  same endpoint.
- **SEO**: per-page `metadata` exports (title/description/canonical/OG), a
  dynamic `sitemap.ts` that includes every solution slug automatically, a
  `robots.ts`, and Organization structured data in the root layout.
- **Removed**: `next-themes` (replaced with a small local `useTheme`
  matching Network's), FontAwesome + AOS + GSAP (replaced by
  `react-icons` + Framer Motion).

## Setup

```bash
npm install
cp .env.example .env.local   # add N8N_WEBHOOK_URL
npm run dev
```

## Still to port from the old site

These weren't rebuilt yet — the old `app/` versions are still valid
reference copy, they just need to be moved onto this component system:

- Image assets (logos, team photos, project screenshots) — copy from the old
  `app/public/images/` into this project's `/public`.
- The "Why Choose Us" accordion and project showcase grid from the old
  homepage/solutions page.
- Digital-strategy-specific project case studies, if you want them.

## Env vars

- `N8N_WEBHOOK_URL` — required for leads (contact form, popups, newsletter)
  to actually be delivered anywhere. Without it, submissions succeed for the
  user but are only logged server-side.
