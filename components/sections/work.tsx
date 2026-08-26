"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring } from "motion/react";
import { useState } from "react";
import { Reveal, SplitText } from "@/components/ui/motion";
import { Marquee } from "@/components/ui/marquee";

type Project = {
  title: string;
  category: string;
  year: string;
  img: string;
  tags: string[];
};

const PROJECTS: Project[] = [
  {
    title: "Aero Dynamics",
    category: "Web Platform · SaaS",
    year: "2026",
    img: "/work/aero.jpg",
    tags: ["UI/UX", "WebGL"],
  },
  {
    title: "Kinetiq",
    category: "Brand Identity",
    year: "2026",
    img: "/work/kinetiq.jpg",
    tags: ["Branding", "3D"],
  },
  {
    title: "Loom",
    category: "E-Commerce",
    year: "2025",
    img: "/work/loom.jpg",
    tags: ["Product", "Motion"],
  },
  {
    title: "Vitalis",
    category: "Health Tech",
    year: "2025",
    img: "/work/vitalis.jpg",
    tags: ["Product", "AI"],
  },
  {
    title: "NORTHWAVE",
    category: "Campaign",
    year: "2025",
    img: "/work/northwave.jpg",
    tags: ["Campaign", "Film"],
  },
  {
    title: "Mono",
    category: "Developer Portfolio",
    year: "2024",
    img: "/work/mono.jpg",
    tags: ["Web Design", "Dev"],
  },
];

/** K95-style giant type index with cursor-following preview. */
export function Work() {
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 160, damping: 22, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 160, damping: 22, mass: 0.6 });

  const onMove = (e: React.PointerEvent) => {
    x.set(e.clientX);
    y.set(e.clientY);
  };

  return (
    <section id="work" className="relative bg-canvas" onPointerMove={onMove}>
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
              Hover a title to preview the case. Full archive available on
              request — every project shipped on time, on budget, measured.
            </p>
          </Reveal>
        </div>

        <div className="flex flex-col" onPointerLeave={() => setActive(null)}>
          {PROJECTS.map((p, i) => (
            <div
              key={p.title}
              onPointerEnter={() => setActive(i)}
              className="group relative border-b border-hairline"
            >
              <a
                href="#contact"
                onClick={(e) => e.preventDefault()}
                className="flex items-baseline justify-between gap-6 py-6 md:py-7"
                aria-label={`View ${p.title} case study`}
              >
                <span className="flex items-baseline gap-5 md:gap-8">
                  <span className="font-mono text-xs text-coral-deep">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="display-serif text-[9vw] font-bold leading-[1.05] tracking-tight text-stroke transition-[color,-webkit-text-stroke-color,transform] duration-300 group-hover:translate-x-3 group-hover:text-ink group-hover:[-webkit-text-stroke:0px] sm:text-[7vw] lg:text-[5.2rem]">
                    {p.title}
                  </span>
                </span>
                <span className="hidden shrink-0 text-right font-mono text-[10px] uppercase tracking-[0.2em] text-muted md:block">
                  {p.category}
                  <br />
                  {p.year}
                </span>
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* cursor-following preview */}
      <motion.div
        style={{ x: sx, y: sy }}
        className="pointer-events-none fixed z-[80] hidden h-52 w-64 md:block"
        aria-hidden
      >
        <motion.div
          animate={{
            opacity: active !== null ? 1 : 0,
            rotate: active !== null ? -5 : 0,
            scale: active !== null ? 1 : 0.8,
          }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="absolute -translate-x-1/2 -translate-y-[110%] overflow-hidden rounded-xl border border-ink/10 bg-dark shadow-[0_24px_48px_-16px_rgba(20,20,19,0.45)]"
        >
          {active !== null && (
            <Image
              src={PROJECTS[active].img}
              alt=""
              fill
              sizes="256px"
              className="object-cover"
            />
          )}
        </motion.div>
      </motion.div>

      {/* awards ticker */}
      <div className="border-y border-hairline bg-surface py-5">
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
