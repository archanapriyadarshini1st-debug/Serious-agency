"use client";

import { Reveal, SplitText } from "@/components/ui/motion";
import { SpotlightCard } from "@/components/reactbits/spotlight";

const CAPS = [
  {
    n: "01",
    title: "Web Design & Development",
    text: "Fast, accessible, edge-deployed sites that feel hand-crafted — because they are.",
    tags: ["Next.js", "Design Systems", "SEO"],
  },
  {
    n: "02",
    title: "3D & WebGL",
    text: "Real-time 3D, shaders and product configurators that hold 60fps on a phone.",
    tags: ["Three.js", "GLSL", "Spark AR"],
  },
  {
    n: "03",
    title: "Motion & Interaction",
    text: "Scroll choreography and micro-interactions that mean something, not noise.",
    tags: ["GSAP", "Motion", "Lenis"],
  },
  {
    n: "04",
    title: "Brand Identity",
    text: "Naming, strategy and identity systems built to scale from favicon to billboard.",
    tags: ["Strategy", "Naming", "Guidelines"],
  },
  {
    n: "05",
    title: "AI & Data",
    text: "Products that use ML where it helps — not because it's trendy.",
    tags: ["LLM", "RAG", "Dashboards"],
  },
  {
    n: "06",
    title: "E-Commerce",
    text: "Storefronts that convert and load in under a second. The boring parts, done brilliantly.",
    tags: ["Shopify", "Headless", "CRO"],
  },
];

export function Capabilities() {
  return (
    <section id="capabilities" className="relative border-t border-ink/10 bg-canvas">
      <div className="mx-auto max-w-7xl px-5 py-28 md:px-10 md:py-36">
        <div className="mb-14 grid gap-8 md:mb-20 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <Reveal>
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.3em] text-coral-deep">
                03 — Capabilities
              </p>
            </Reveal>
            <h2 className="display-serif text-6xl text-ink sm:text-7xl md:text-8xl">
              <SplitText>Everything</SplitText>
              <span className="block italic text-coral">
                <SplitText as="span">in one studio</SplitText>
              </span>
            </h2>
          </div>
          <Reveal delay={0.15}>
            <p className="max-w-sm text-base leading-relaxed text-muted lg:ml-auto">
              One team, end to end. No juggling five vendors, no lost context,
              no &ldquo;that&apos;s a dev thing&rdquo;.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CAPS.map((c, i) => (
            <Reveal key={c.n} delay={Math.min(i * 0.06, 0.25)}>
              <SpotlightCard
                data-cursor="hover"
                className="clay group h-full rounded-[1.75rem] p-7 transition-[transform,box-shadow] duration-500 hover:-translate-y-1 md:p-8"
              >
                <div className="flex items-start justify-between">
                  <span className="font-mono text-xs text-coral-deep">{c.n}</span>
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-ink/10 bg-canvas text-ink transition-[transform,border-color,background-color,color] duration-500 group-hover:rotate-45 group-hover:border-coral group-hover:bg-coral group-hover:text-canvas">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                      <path d="M1 11L11 1M11 1H3M11 1V9" stroke="currentColor" strokeWidth="1.2" />
                    </svg>
                  </span>
                </div>

                <h3 className="display-serif mt-7 text-3xl font-bold text-ink transition-colors duration-300 group-hover:text-coral-deep md:text-4xl">
                  {c.title}
                </h3>
                <p className="mt-3 min-h-[3.5rem] text-sm leading-relaxed text-muted">
                  {c.text}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {c.tags.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-ink/10 bg-canvas/80 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-body transition-colors duration-300 group-hover:border-coral/40"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
