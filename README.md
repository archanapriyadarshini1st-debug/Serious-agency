# Serious® — A digital studio for serious brands

An award-grade, heavily animated agency website, designed in an
**Anthropic-morphism** language: warm cream canvas (`#faf9f5`), terracotta
clay surfaces (`#cc785c`), dark umber product panels (`#181715`) — the
Anthropic DESIGN.md token system fused with **claymorphism** (soft dual
shadows, pressed/raised states, puffy rounded orbs).

Design decisions were guided by:
- **ui-ux-pro-max** — 4.5:1 contrast, 44px touch targets, semantic tokens,
  no emoji icons, loading feedback.
- **awesome-design-md** — Anthropic's actual `DESIGN.md` (palette, type voice,
  component patterns: coral CTA band, dark footer, serif display).
- **Emil Kowalski's skills** — no `transition: all`, scale+opacity
  entrances, custom easing curves, `:active` press states, context-aware
  timing.
- **taste-skill** — read: *agency landing → founders/designers, warm
  humanist language, VARIANCE 8 · MOTION 8 · DENSITY 4, anti-slop*.

## Stack (all current, verified against npm)

| Layer | Library |
| --- | --- |
| Framework | Next.js 16 (App Router, Turbopack) + React 19 + TypeScript |
| Styling | Tailwind CSS v4 (CSS-first `@theme` design tokens) + claymorphism CSS |
| Animation | Motion (Framer Motion successor), GSAP + ScrollTrigger, Lenis smooth scroll |
| 3D | Three.js + React Three Fiber + drei (lazy-loaded, client-only) |
| Fonts | Self-hosted Source Serif 4 (display), Inter (body), JetBrains Mono |

## Design DNA sources (web-clone skill)

Applied with the **web-clone skill** methodology (real-source-first, design
DNA kept while content is ours):

| Source | DNA extracted | Applied as |
| --- | --- | --- |
| **k95.it** (Studio K95) | Bold color-block hero, chrome 3D centerpiece, work cards orbiting it, RINGS/SPIRAL mode toggle, rotating circular badge, bottom meta strip, giant type index with hover previews | Hero: coral block + ceramic Blip + orbiting work cards + Rings/Spiral toggle + badge + meta strip. Work: huge outlined serif index with cursor-following image preview |
| **beautiful-imperfections.com** (Wabi-Sabi) | Warm paper canvas, kinetic giant serif type, scattered floating shards with parallax, cursor "Trail Effect", narrative scroll, four principles | Manifesto with scattered shards, ink cursor trail, Principles horizontal-scroll gallery (Clarity/Honesty/Space/Craft, wabi-sabi names) |

## What's inside

- **Anthropomorphic UI** — "Blip", a ceramic 3D mascot with
  cursor-tracking eyes, blinking, a smile and distort-on-hover; plus a CSS
  mascot cameo in the Studio section.
- **GSAP-driven preloader** — word mask reveal → sub line → growing progress
  bar with 000→100 counter → fade → curtain lift. No per-frame React state.
- **Custom cursor** (dot + trailing ring, contextual `view`/`hover` states,
  disabled on touch).
- **Lenis smooth scroll** wired into GSAP's ticker + ScrollTrigger.
- **Pinned scrubbed manifesto** with blur/fade paragraph choreography.
- **Scroll-scrubbed parallax** project artwork + GSAP hover timelines.
- **Scroll-velocity marquees**, claymorphic bento grid, coral stats band,
  process timeline, magnetic buttons, grain overlay, mobile menu.
- Accessibility: `prefers-reduced-motion` respected everywhere (Lenis,
  motion, GSAP, marquees, 3D, preloader). Contrast-checked per WCAG AA.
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
app/            # layout, page, fonts, globals.css (design tokens + clay)
components/
  cursor.tsx    # custom cursor
  nav.tsx       # fixed nav + mobile menu + scroll progress
  preloader.tsx # GSAP intro (bar + counter + curtain)
  sections/     # hero, work, studio, capabilities, stats, process, contact
  three/        # R3F hero scene (Blip mascot)
  ui/           # motion primitives: Reveal, SplitText, Magnetic, Marquee
lib/            # gsap registration + Lenis provider
public/work/    # generated project artwork
```

© 2026 Serious Studio.
