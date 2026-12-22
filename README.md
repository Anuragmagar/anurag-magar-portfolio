# Anurag Magar — Civil Engineering & Design Portfolio

A light, editorial, crimson-accented portfolio for Anurag Magar, a civil engineering student at Tribhuvan University, Thapathali Campus, and a freelance designer on Upwork. Built with React, TypeScript, Vite, GSAP, Lenis and hand-written CSS.

> **Heads-up:** the identity, bio, services, projects and toolkit follow Anurag's civil portfolio. The six project cards are portfolio project sheets — final drawings, model files and result figures can be added as each project is completed. Social URLs still point to each platform's homepage as placeholders; replace them with real profile links before sharing.

## Run it

```bash
npm install
npm run dev       # local dev server at http://127.0.0.1:5173
npm run build     # type-check + production build into dist/
npm run preview   # preview the production build
npm run typecheck # TypeScript only
```

## What's inside

- **Preloader + hero** — monogram draw-on loader, layered curtain reveal, per-word 3D GSAP headline entrance, interactive particle canvas, a kinetic crimson asterisk mark with floating capability cards, scroll-exit parallax, magnetic primary CTA and live NPT clock.
- **Selected work** — a pinned horizontal scroll rail with six civil project sheets: residential building (2D → 3D/BIM), quantity takeoff, road/earthwork takeoff, site grading, stormwater drainage layout and a HEC-RAS hydraulic model. Each has a custom CSS/SVG engineering visual, pointer-driven 3D tilt and an accessible project-sheet dialog.
- **Kinetic sections** — section headings reveal word by word, the services preview tilts with your pointer, and the footer wordmark ripples letter by letter on hover.
- **About** — scroll-scrubbed word-by-word statement, flip ID badge, bio with a quick-facts list, the daily toolkit logo grid and the education & platform card.
- **Capabilities** — eight services from the civil portfolio with a dynamic preview panel and a four-step working process strip.
- **Contact + footer** — validated enquiry form with service chips that composes a pre-filled `mailto:` draft, copyable email, social links, and an oversized footer wordmark.

## Design system

- **Accent:** `#B91C1C` (crimson), `#DC2626` (bright red), `#991B1B` / `#7F1D1D` (deep crimson blocks)
- **Neutrals:** `#F7F3EC` paper, `#EFE9DF` warm paper, `#14110F` ink
- **Type:** Instrument Serif (editorial display), Bricolage Grotesque Variable (logo & utility sans), Manrope Variable (body), JetBrains Mono Variable (labels)
- Light paper surfaces throughout, a single deep-crimson contact spread, and dark artwork panels inside project cards and the service preview.
- All fonts are bundled locally through `@fontsource` packages — no external font requests at runtime.

## Editing content

Open [`src/data/portfolio.ts`](src/data/portfolio.ts). It holds the profile, navigation, marquee items, tool groups, projects, services, process steps and enquiry service options. Adding a project only requires a matching `ArtworkKey` and a visual in [`src/components/ProjectArtwork.tsx`](src/components/ProjectArtwork.tsx).

Social URLs currently point to each platform's homepage as safe placeholders. Replace them with real profile URLs when they are ready.

## Structure

```
src/
  App.tsx                  intro state, smooth scroll, global reveals, modal wiring
  main.tsx                 entry point + local font imports
  data/portfolio.ts        all editable copy and project data
  lib/scroll.ts            Lenis + ScrollTrigger setup, scroll locks, helpers
  components/              Header, Hero, Work, About, Services, Contact,
                           Footer, ProjectModal, Cursor, Preloader, Marquee,
                           ProjectArtwork, Magnetic, Icons, SplitHeading
  styles/                  base, hero, work, about-services, playground, closing
```

## Accessibility & performance notes

- `prefers-reduced-motion` skips the loader, parallax, scrub reveals, horizontal pinning and looping animations; the work rail becomes a native horizontal scroller.
- Custom cursor is only enabled for fine pointers; touch devices keep native behaviour.
- Decorative canvases pause when off-screen and cap device-pixel-ratio at 2.
- Mobile navigation, the project-sheet dialog and the form include keyboard and screen-reader affordances.

## Deploying

`npm run build` outputs a static site in `dist/` that can be hosted on any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages, etc.). The enquiry form intentionally uses `mailto:` so there is no backend or database to manage.
