"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { Reveal } from "@/components/ui/motion";

gsap.registerPlugin(useGSAP);

const STATS = [
  { value: 68, suffix: "+", label: "Projects shipped", note: "across 14 industries" },
  { value: 9, suffix: "", label: "Design awards", note: "SOTD, FWA, Webby" },
  { value: 98, suffix: "%", label: "Client retention", note: "clients come back" },
  { value: 14, suffix: "", label: "Countries served", note: "from 4 time zones" },
];

export function Stats() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const nums = gsap.utils.toArray<HTMLElement>("[data-num]");
      nums.forEach((el) => {
        const target = Number(el.dataset.num || 0);
        const obj = { v: 0 };
        gsap.to(obj, {
          v: target,
          duration: 1.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = String(Math.round(obj.v));
          },
        });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-coral-deep"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute left-1/2 top-1/2 h-[30rem] w-[60rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(250,249,245,0.18),transparent_70%)]" />
      </div>

      <div className="relative mx-auto grid max-w-7xl grid-cols-2 px-5 py-16 md:px-10 md:py-20 lg:grid-cols-4">
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <div
              className={`px-6 py-6 md:py-2 ${
                i % 2 === 1 || i > 0 ? "border-canvas/20 lg:border-l" : ""
              } ${i % 2 === 1 ? "border-l" : ""}`}
            >
              <p className="display-serif text-6xl font-bold tracking-tight text-canvas md:text-7xl">
                <span data-num={s.value}>0</span>
                <span className="text-amber">{s.suffix}</span>
              </p>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.22em] text-canvas/90">
                {s.label}
              </p>
              <p className="mt-1 text-sm text-canvas/70">{s.note}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
