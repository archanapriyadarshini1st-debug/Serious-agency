"use client";

import { Reveal, SplitText } from "@/components/ui/motion";
import { Marquee } from "@/components/ui/marquee";

const CAPS = [
  {
    n: "01",
    title: "Web Design & Development",
    blurb: "Fast, accessible, edge-deployed sites that feel hand-crafted — because they are.",
    items: ["Next.js / React", "Headless CMS", "Design Systems", "SEO & Vitals"],
    size: "lg",
  },
  {
    n: "02",
    title: "3D & WebGL",
    blurb: "Real-time 3D, shaders and product configurators that run at 60fps on a phone.",
    items: ["Three.js / R3F", "GLSL Shaders", "Product 3D", "Spline"],
    size: "md",
  },
  {
    n: "03",
    title: "Motion & Interaction",
    blurb: "Scroll choreography, micro-interactions and UI animation that means something.",
    items: ["GSAP / ScrollTrigger", "Motion", "Lenis", "Lottie / Rive"],
    size: "md",
  },
  {
    n: "04",
    title: "Brand Identity",
    blurb: "Naming, strategy and identity systems built to scale from favicon to billboard.",
    items: ["Strategy", "Naming", "Identity Systems", "Guidelines"],
    size: "md",
  },
  {
    n: "05",
    title: "AI & Data",
    blurb: "Products that use ML where it helps — not because it's trendy.",
    items: ["LLM Integrations", "RAG", "Dashboards", "Automation"],
    size: "md",
  },
  {
    n: "06",
    title: "Strategy & Growth",
    blurb: "We interrogate the brief before we design the pixels. Outcomes first, always.",
    items: ["Audits", "Positioning", "Content", "Analytics"],
    size: "md",
  },
];

function Capability({
  cap,
  large,
}: {
  cap: (typeof CAPS)[number];
  large?: boolean;
}) {
  return (
    <div
      data-cursor="hover"
      className={`shell group relative overflow-hidden p-7 transition-colors duration-500 hover:border-lime/40 md:p-9 ${
        large ? "md:col-span-4 md:row-span-2" : "md:col-span-2"
      }`}
    >
      {/* sheen sweep */}
      <div className="pointer-events-none absolute inset-0 translate-x-[-150%] bg-gradient-to-r from-transparent via-white/5 to-transparent transition-transform duration-1000 group-hover:translate-x-[150%]" />

      <div className="flex items-start justify-between">
        <span className="font-mono text-xs text-lime">{cap.n}</span>
        <span className="grid h-9 w-9 place-items-center rounded-full border border-white/15 text-cream transition-all duration-500 group-hover:rotate-45 group-hover:border-lime group-hover:text-lime">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M1 11L11 1M11 1H3M11 1V9" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </span>
      </div>

      <h3
        className={`mt-8 font-display font-extrabold uppercase tracking-tight text-cream transition-colors duration-300 group-hover:text-lime ${
          large ? "text-4xl md:text-6xl" : "text-2xl md:text-3xl"
        }`}
      >
        {cap.title}
      </h3>
      <p className={`text-fog ${large ? "mt-4 max-w-md text-lg" : "mt-3 text-sm"}`}>
        {cap.blurb}
      </p>

      <div className={`flex flex-wrap gap-2 ${large ? "mt-8" : "mt-6"}`}>
        {cap.items.map((item) => (
          <span
            key={item}
            className="rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-cream/70 transition-colors duration-300 group-hover:border-lime/30"
          >
            {item}
          </span>
        ))}
      </div>

      {large && (
        <div className="pointer-events-none absolute -bottom-10 -right-10 h-48 w-48 rounded-full bg-lime/10 blur-3xl transition-all duration-700 group-hover:bg-lime/20" />
      )}
    </div>
  );
}

export function Capabilities() {
  return (
    <section id="capabilities" className="relative border-t border-white/10 bg-ink">
      <div className="mx-auto max-w-7xl px-5 py-28 md:px-10 md:py-40">
        <div className="mb-14 flex flex-col gap-6 md:mb-20 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal>
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.3em] text-lime">
                03 — Capabilities
              </p>
            </Reveal>
            <h2 className="display-tight text-5xl text-cream sm:text-7xl md:text-8xl">
              <SplitText>Everything</SplitText>
              <span className="block">
                <SplitText as="span">in one studio</SplitText>
              </span>
            </h2>
          </div>
          <Reveal delay={0.15}>
            <p className="max-w-xs text-sm leading-relaxed text-fog md:text-right">
              One team, end to end. No juggling five vendors, no lost context,
              no “that&apos;s a dev thing”.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-4 md:grid-cols-6">
          {CAPS.map((cap) => (
            <Capability key={cap.n} cap={cap} large={cap.size === "lg"} />
          ))}
        </div>

        {/* identity marquee card */}
        <div className="mt-4 overflow-hidden rounded-3xl border border-white/10 bg-coal py-6">
          <Marquee duration={22} pauseOnHover>
            {["Aa", "Aa", "Aa", "Aa"].map((a, i) => (
              <span
                key={i}
                className="mx-8 font-display text-5xl font-extrabold text-stroke-fog md:text-6xl"
              >
                {a}
                <span className="ml-3 font-mono text-xs normal-case tracking-[0.2em] text-fog">
                  {["Space Grotesk", "Syne", "JetBrains Mono", "Inter"][i]}
                </span>
              </span>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
