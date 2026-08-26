"use client";

import Image from "next/image";
import { Reveal, SplitText } from "@/components/ui/motion";
import { Marquee } from "@/components/ui/marquee";

type Project = {
  title: string;
  category: string;
  year: string;
  img: string;
};

const PROJECTS: Project[] = [
  { title: "Aero Dynamics", category: "Web Platform · SaaS", year: "2026", img: "/work/aero.jpg" },
  { title: "Kinetiq", category: "Brand Identity", year: "2026", img: "/work/kinetiq.jpg" },
  { title: "Loom", category: "E-Commerce", year: "2025", img: "/work/loom.jpg" },
  { title: "Vitalis", category: "Health Tech", year: "2025", img: "/work/vitalis.jpg" },
  { title: "NORTHWAVE", category: "Campaign", year: "2025", img: "/work/northwave.jpg" },
  { title: "Mono", category: "Developer Portfolio", year: "2024", img: "/work/mono.jpg" },
];

/**
 * Editorial project index — K95 giant type DNA.
 * Inline preview (no fixed positioning) so nothing ever collides.
 */
export function Work() {
  return (
    <section id="work" className="relative bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-28 md:px-10 md:py-36">
        <div className="mb-14 flex flex-col gap-6 md:mb-20 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal>
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.3em] text-coral-deep">
                02 — Selected Work · 6 / 20
              </p>
            </Reveal>
            <h2 className="display-serif text-6xl text-ink sm:text-7xl md:text-8xl">
              <SplitText>Work that</SplitText>
              <span className="block italic text-coral">
                <SplitText as="span">works</SplitText>
              </span>
            </h2>
          </div>
          <Reveal delay={0.15}>
            <p className="max-w-xs text-sm leading-relaxed text-muted md:text-right">
              Every project shipped on time, on budget and measured. Full
              archive available on request.
            </p>
          </Reveal>
        </div>

        <div className="flex flex-col">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.title} delay={Math.min(i * 0.05, 0.2)}>
              <div className="group border-t border-ink/10 last:border-b">
                <a
                  href="#contact"
                  onClick={(e) => e.preventDefault()}
                  className="grid grid-cols-[auto_1fr_auto] items-center gap-5 py-6 md:grid-cols-[auto_1fr_auto_auto] md:gap-8 md:py-8"
                  aria-label={`View ${p.title} case study`}
                >
                  <span className="font-mono text-xs text-coral-deep">
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  <span className="display-serif text-[8vw] leading-[1.05] tracking-tight transition-[transform,color] duration-300 group-hover:translate-x-2 group-hover:text-coral-deep sm:text-[5.5vw] lg:text-[3.6rem]">
                    {p.title}
                  </span>

                  {/* inline preview — transform/opacity only */}
                  <span className="relative hidden h-24 w-36 shrink-0 overflow-hidden rounded-xl border border-ink/10 shadow-[0_14px_30px_-14px_rgba(20,20,19,0.4)] md:block">
                    <Image
                      src={p.img}
                      alt=""
                      fill
                      sizes="144px"
                      className="object-cover transition-[transform,opacity] duration-500 opacity-0 scale-90 rotate-3 group-hover:scale-100 group-hover:rotate-0 group-hover:opacity-100"
                    />
                  </span>

                  <span className="hidden text-right font-mono text-[10px] uppercase tracking-[0.2em] text-muted md:block">
                    {p.category}
                    <br />
                    {p.year}
                  </span>

                  <span className="grid h-10 w-10 place-items-center justify-self-end rounded-full border border-ink/15 text-ink transition-[transform,background-color,color] duration-300 group-hover:rotate-45 group-hover:border-coral group-hover:bg-coral group-hover:text-canvas">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path d="M1 13L13 1M13 1H4M13 1V10" stroke="currentColor" strokeWidth="1.4" />
                    </svg>
                  </span>
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* awards ticker */}
      <div className="border-y border-ink/10 bg-canvas py-5">
        <Marquee duration={24} pauseOnHover>
          {["Awwwards SOTD ×3", "FWA of the Day ×2", "CSSDA Best UI", "Webby Nominee", "Dribbble Team of the Year"].map(
            (a) => (
              <span
                key={a}
                className="mx-6 flex items-center gap-6 font-mono text-xs uppercase tracking-[0.25em] text-muted"
              >
                <span className="text-coral">★</span> {a}
              </span>
            ),
          )}
        </Marquee>
      </div>
    </section>
  );
}
