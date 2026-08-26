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
      className={`clay group relative overflow-hidden rounded-[1.75rem] p-7 transition-transform duration-500 hover:translate-y-[-4px] md:p-9 ${
        large ? "md:col-span-4 md:row-span-2" : "md:col-span-2"
      }`}
    >
      {/* soft sheen sweep */}
      <div className="pointer-events-none absolute inset-0 translate-x-[-160%] bg-gradient-to-r from-transparent via-white/60 to-transparent transition-transform duration-1000 group-hover:translate-x-[160%]" />

      <div className="flex items-start justify-between">
        <span className="font-mono text-xs text-coral-deep">{cap.n}</span>
        <span className="grid h-10 w-10 place-items-center rounded-full border border-ink/10 bg-canvas text-ink transition-[transform,border-color,color] duration-500 group-hover:rotate-45 group-hover:border-coral group-hover:text-coral-deep">
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <path d="M1 11L11 1M11 1H3M11 1V9" stroke="currentColor" strokeWidth="1.2" />
          </svg>
        </span>
      </div>

      <h3
        className={`display-serif mt-8 font-bold tracking-tight text-ink transition-colors duration-300 group-hover:text-coral-deep ${
          large ? "text-4xl md:text-6xl" : "text-3xl md:text-4xl"
        }`}
      >
        {cap.title}
      </h3>
      <p className={`text-muted ${large ? "mt-4 max-w-md text-lg" : "mt-3 text-sm"}`}>
        {cap.blurb}
      </p>

      <div className={`flex flex-wrap gap-2 ${large ? "mt-8" : "mt-6"}`}>
        {cap.items.map((item) => (
          <span
            key={item}
            className="rounded-full border border-ink/8 bg-canvas/80 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.15em] text-body transition-colors duration-300 group-hover:border-coral/40"
          >
            {item}
          </span>
        ))}
      </div>

      {large && (
        <div className="pointer-events-none absolute -bottom-10 -right-10 h-48 w-48 rounded-full bg-coral/15 blur-3xl transition-colors duration-700 group-hover:bg-coral/25" />
      )}
    </div>
  );
}

export function Capabilities() {
  return (
    <section id="capabilities" className="relative border-t border-hairline bg-canvas">
      <div className="mx-auto max-w-7xl px-5 py-28 md:px-10 md:py-40">
        <div className="mb-14 flex flex-col gap-6 md:mb-20 md:flex-row md:items-end md:justify-between">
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
            <p className="max-w-xs text-sm leading-relaxed text-muted md:text-right">
              One team, end to end. No juggling five vendors, no lost context,
              no “that&apos;s a dev thing”.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-5 md:grid-cols-6">
          {CAPS.map((cap) => (
            <Capability key={cap.n} cap={cap} large={cap.size === "lg"} />
          ))}
        </div>

        {/* type marquee card */}
        <div className="clay mt-5 rounded-[1.75rem] py-6">
          <Marquee duration={22} pauseOnHover>
            {["Aa", "Aa", "Aa", "Aa"].map((a, i) => (
              <span
                key={i}
                className="mx-8 display-serif text-6xl font-bold text-stroke-muted md:text-7xl"
              >
                {a}
                <span className="ml-3 font-mono text-xs normal-case tracking-[0.2em] text-muted">
                  {["Source Serif 4", "Inter", "JetBrains Mono", "Tiempos"][i]}
                </span>
              </span>
            ))}
          </Marquee>
        </div>
      </div>
    </section>
  );
}
