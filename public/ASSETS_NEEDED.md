# Assets needed in `/public`

Copy these from the old `digitek-web` repo's `app/public/images/` (renaming
as needed) so `next/image` stops 404ing. Nothing will break the build without
them — Next just serves a broken image — but these are the real photos that
should replace the placeholders before launch.

| File expected here | Used on | Source in old repo (closest match) |
|---|---|---|
| `/DigitekLogo.png` | Navbar, Footer | `app/public/images/DigitekLogo.png` (dark) — also copy `LightLogo.png` if you want to restore theme-swapped logos |
| `/BrandedOfficeImg.png` | About page hero image | `app/public/images/BrandedOfficeImg.png` |
| `/update2.png` | Homepage About section | `app/public/images/update2.png` |
| `/update4.png` | Why Choose Us section | `app/public/images/update4.png` |
| `/yomi.jpg` | Team grid — Oluwayomi Kolawole | `app/public/images/yomi.jpg` |
| `/franklin.jpg` | Team grid — Franklin Nkwocha | `app/public/images/franklin.jpg` |
| `/siddarth.jpg` | Team grid — Siddhartha Babu | `app/public/images/siddarth.jpeg` (rename to `.jpg` or update the extension in `src/lib/constants.ts` → `TEAM_MEMBERS`) |
| `/favour.jpg` | Team grid — Favour Uyonwu | `app/public/images/favour.png` (rename or update extension) |

## Project screenshots (optional, improves the Projects section)

`ProjectsShowcase.tsx` currently renders solid brand-tinted cards instead of
screenshots — nothing to fix, it's a deliberate fallback. To upgrade it:

1. Add real screenshots to `/public` (e.g. `/projects/iq-hub-website.png`).
2. Add an `imageKey` to the matching entry in `PROJECTS` (`src/lib/constants.ts`).
3. In `ProjectsShowcase.tsx`, swap the `<div style={{ backgroundColor }}>` for
   a `next/image` `fill` when `project.imageKey` is present, falling back to
   the tint otherwise.

## Favicon / OG image

- `/favicon.ico` — not yet added to `src/app/`. Next.js will use a default
  unless you drop one in.
- Consider an `/og-image.png` (1200×630) and adding it to the `openGraph` /
  `twitter` metadata blocks in `src/app/layout.tsx` — right now social shares
  will have no preview image.
