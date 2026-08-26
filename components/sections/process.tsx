"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { Reveal } from "@/components/ui/motion";

gsap.registerPlugin(useGSAP);

const STEPS = [
  {
    n: "01",
    title: "Listen",
    time: "Weeks 0–1",
    text: "Workshops, teardowns and honest conversations. We learn your business, your users and the thing you can't admit in the brief.",
    tags: ["Discovery", "Audit", "Positioning"],
  },
  {
    n: "02",
    title: "Prototype",
    time: "Weeks 1–4",
    text: "Moodboards become motion. We wireframe in the browser, not the slide deck, so you feel the product from day one.",
    tags: ["Moodboards", "UX", "Motion tests"],
  },
  {
    n: "03",
    title: "Build",
    time: "Weeks 4–10",
    text: "Design and engineering in the same room. Weekly demos, staging links, zero surprise invoices. You see everything.",
    tags: ["Design", "WebGL", "Development"],
  },
  {
    n: "04",
    title: "Launch & Grow",
    time: "Ongoing",
    text: "We ship, measure and iterate. Analytics, A/B tests and a real partnership — not a handoff and a handshake.",
    tags: ["QA", "Analytics", "Support"],
  },
];

export function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!lineRef.current) return;
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 60%",
            end: "bottom 80%",
            scrub: 0.5,
          },
        },
      );
    },
    { scope: sectionRef },
  );

  return (
    <section id="process" ref={sectionRef} className="relative bg-canvas">
      <div className="mx-auto max-w-7xl px-5 py-28 md:px-10 md:py-40">
        <div className="mb-16 md:mb-24">
          <Reveal>
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.3em] text-coral-deep">
              04 — Process
            </p>
          </Reveal>
          <h2 className="display-serif max-w-4xl text-6xl text-ink sm:text-7xl md:text-8xl">
            Boring process.
            <br />
            <span className="italic text-coral">Ridiculous output.</span>
          </h2>
        </div>

        <div className="relative">
          {/* progress line */}
          <div className="absolute bottom-6 left-[23.5px] top-6 w-px bg-ink/10 md:left-[31.5px]" aria-hidden>
            <div
              ref={lineRef}
              className="h-full w-full origin-top bg-gradient-to-b from-coral via-amber to-teal"
              style={{ transform: "scaleY(0)" }}
            />
          </div>

          <ol className="flex flex-col">
            {STEPS.map((s, i) => (
              <li key={s.n}>
                <div className="group relative grid gap-6 py-10 pl-16 md:grid-cols-[120px_1fr_1.2fr] md:gap-10 md:py-14 md:pl-24">
                  {/* node */}
                  <span
                    className={`absolute left-2 top-14 h-8 w-8 rounded-full md:left-4 ${
                      i === 0
                        ? "clay-orb border-coral/40"
                        : "clay-press border-ink/10 bg-surface"
                    }`}
                    aria-hidden
                  />

                  <div>
                    <p className="display-serif text-7xl font-bold text-stroke transition-[color,-webkit-text-stroke-color] duration-500 group-hover:text-coral group-hover:[-webkit-text-stroke:0px] md:text-8xl">
                      {s.n}
                    </p>
                    <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                      {s.time}
                    </p>
                  </div>

                  <div>
                    <h3 className="display-serif text-4xl font-bold tracking-tight text-ink transition-colors duration-300 group-hover:text-coral-deep md:text-5xl">
                      {s.title}
                    </h3>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {s.tags.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-hairline bg-surface px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-muted"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <p className="max-w-lg text-base leading-relaxed text-body md:text-lg">
                    {s.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
