# Serious® — A digital studio for serious brands

An award-grade, heavily animated agency website. Built to feel like a
[getlayers.ai](https://getlayers.ai)-class experience: cinematic scroll,
real-time 3D, an anthropomorphic mascot, and pixel-level polish.

## Stack (all current, verified against npm)

| Layer | Library |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) + React 19 + TypeScript |
| Styling | Tailwind CSS v4 (CSS-first `@theme` design tokens) |
| Animation | Motion (Framer Motion successor), GSAP + ScrollTrigger, Lenis smooth scroll |
| 3D | Three.js + React Three Fiber + drei (lazy-loaded, client-only) |
| Fonts | Self-hosted Syne, Space Grotesk, JetBrains Mono (next/font/local) |

## What's inside

- **Anthropomorphic UI** — "Blip", a 3D mascot with cursor-tracking eyes,
  blinking, smile, distort-and-hover material; plus a CSS mascot cameo.
- **Preloader** with eased 000→100 counter and slide-up exit.
- **Custom cursor** (dot + trailing ring, contextual `view`/`hover` states,
  disabled on touch).
- **Lenis smooth scroll** wired into GSAP's ticker + ScrollTrigger.
- **Pinned scrubbed manifesto** with blur/fade paragraph choreography.
- **Scroll-scrubbed parallax** project artwork + GSAP hover timelines.
- **Marquees** that react to scroll velocity, bento capabilities grid,
  scroll-driven counters, process progress line, animated stats, magnetic
  buttons, grain overlay, and a full-screen mobile menu.
- Accessibility: `prefers-reduced-motion` respected in every system
  (Lenis, motion, GSAP, marquees, 3D, preloader).
- SEO metadata + custom `icon.svg` favicon.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production
npm run start
```

## Structure

```
app/            # layout, page, fonts, globals.css (design tokens)
components/
  cursor.tsx    # custom cursor
  nav.tsx       # fixed nav + mobile menu + scroll progress
  preloader.tsx # 000→100 intro
  sections/     # hero, work, studio, capabilities, stats, process, contact
  three/        # R3F hero scene (mascot)
  ui/           # motion primitives: Reveal, SplitText, Magnetic, Marquee
lib/            # gsap registration + Lenis provider
public/work/    # generated project artwork
```

© 2026 Serious Studio.
