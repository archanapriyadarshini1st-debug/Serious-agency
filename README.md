# Serious® — A digital studio for serious brands

A clean, rebuilt agency site. One design system, one 3D scene, consistent
section rhythm — no overlapping layers, no competing animation systems.

Design language: **Anthropic-morphism** — warm cream canvas (`#faf9f5`),
terracotta coral (`#cc785c`), ink (`#141413`), claymorphic surfaces, serif
display voice (Source Serif 4), Inter body, JetBrains Mono.

DNA borrowed (structure/interaction only, content is ours — per the
web-clone skill methodology):

| Source | DNA | Applied as |
| --- | --- | --- |
| k95.it | Bold color-block hero, 3D centerpiece, giant outlined type index, bottom meta strip | Coral hero with ceramic Blip 3D in a clay frame + editorial type rows |
| beautiful-imperfections.com | Warm paper canvas, kinetic serif statements, scattered parallax shards | Belief statement section with drifting shards |

## Page architecture

```
Hero        — coral block, split-reveal type, Blip 3D, stats, services marquee
01 Belief   — wabi-sabi editorial statement + drifting shards
02 Work     — editorial type index with inline hover previews
03 Capabilities — clay bento grid with spotlight cards
04 Principles — pinned horizontal-scroll gallery (Clarity/Honesty/Space/Craft)
05 Process  — timeline with scroll-drawn line
06 Testimonials — rotating quotes + client marquee
07 FAQ      — accessible springy accordion
08 Contact  — big CTA, rotating badge, dark footer
```

## Stack (all current)

Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 (tokens via `@theme`)
· Motion 13 · GSAP + ScrollTrigger · Lenis · Three.js + R3F + drei
· Self-hosted Source Serif 4 / Inter / JetBrains Mono.

## Reliability decisions

- One lazy-loaded 3D canvas, client-only, wrapped in an error boundary with
  a CSS mascot fallback.
- Preloader driven by `setInterval` + CSS transitions — rAF-independent,
  watchdogs guarantee it can never get stuck.
- No absolute-positioned hero layers; hero is a clean two-column grid.
- Work previews are inline (transform/opacity only) — no fixed-position
  overlays that can collide.
- `prefers-reduced-motion` respected across every animation system.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
npm run start
```

## Structure

```
app/            # layout, page, fonts, globals.css
components/
  cursor.tsx  nav.tsx  preloader.tsx
  sections/       # hero, manifesto, work, capabilities, principles,
                  # process, testimonials, faq, contact
  three/          # HeroScene (Blip) + SceneCanvas (boundary)
  reactbits/      # SpotlightCard, Accordion
  ui/             # Reveal, SplitText, Magnetic, Marquee
hooks/          # use-media-query (SSR-safe)
lib/            # gsap + Lenis provider
public/work/    # project artwork
```

© 2026 Serious Studio.
