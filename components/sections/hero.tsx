"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { SceneCanvas } from "@/components/three/SceneCanvas";
import { SplitText } from "@/components/ui/motion";
import { Marquee } from "@/components/ui/marquee";
import { useLenis } from "@/lib/lenis";

const SERVICES = ["Branding", "WebGL", "Motion", "E-Commerce", "3D", "Design Systems", "AI", "Strategy"];

const STATS = [
  { value: "68+", label: "Projects shipped" },
  { value: "9", label: "Design awards" },
  { value: "98%", label: "Client retention" },
];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollTo } = useLenis();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const cardY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const introY = useTransform(scrollYProgress, [0, 1], ["0%", "-8%"]);
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0]);

  return (
    <section id="hero" ref={ref} className="relative flex min-h-screen flex-col overflow-hidden bg-coral">
      {/* warm ambience */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -left-48 -top-24 h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,rgba(250,249,245,0.2),transparent_65%)]" />
        <div className="absolute -right-40 bottom-0 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(20,20,19,0.16),transparent_65%)]" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 items-center gap-12 px-5 pb-10 pt-28 md:px-10 md:pt-32 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        {/* left — copy */}
        <motion.div style={{ y: introY, opacity: fade }}>
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-ink/25 bg-canvas/10 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.28em] text-ink backdrop-blur-sm"
          >
            <span className="pulse-dot h-2 w-2 rounded-full bg-teal" />
            Available for Q4 2026
          </motion.div>

          <h1 className="display-serif text-[13vw] leading-[0.98] text-ink sm:text-[10vw] lg:text-[5.6rem]">
            <SplitText as="span" delay={0.45}>
              We build
            </SplitText>
            <span className="block italic text-canvas">
              <SplitText as="span" delay={0.58}>
                serious digital
              </SplitText>
            </span>
            <span className="block">
              <SplitText as="span" delay={0.71}>
                brands
              </SplitText>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 max-w-md text-base leading-relaxed text-ink/80 md:text-lg"
          >
            A digital studio crafting brands, websites and products with
            motion, 3D and serious taste. No templates. No boring. Ever.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              onClick={() => scrollTo("#contact", -8)}
              className="btn-clay rounded-full bg-ink px-7 py-4 font-mono text-[11px] uppercase tracking-[0.22em] text-canvas"
            >
              Start a project
            </button>
            <button
              onClick={() => scrollTo("#work", -8)}
              className="btn-clay rounded-full border border-ink/40 bg-canvas/20 px-7 py-4 font-mono text-[11px] uppercase tracking-[0.22em] text-ink backdrop-blur-sm"
            >
              See the work ↓
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3, duration: 1 }}
            className="mt-12 flex gap-10 border-t border-ink/15 pt-6"
          >
            {STATS.map((s) => (
              <div key={s.label}>
                <p className="display-serif text-3xl font-bold text-ink md:text-4xl">
                  {s.value}
                </p>
                <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.22em] text-ink/60 md:text-[10px]">
                  {s.label}
                </p>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* right — 3D mascot in a clay frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          style={{ y: cardY, opacity: fade }}
          className="relative"
        >
          <div className="clay relative aspect-square overflow-hidden rounded-[2.5rem]">
            <SceneCanvas />

            {/* floating chips */}
            <div className="pointer-events-none absolute left-5 top-5 rounded-full bg-canvas/90 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.22em] text-ink shadow-sm backdrop-blur">
              Blip™ — live 3D
            </div>
            <div className="pointer-events-none absolute bottom-5 right-5">
              <svg viewBox="0 0 200 200" className="rotate-slow h-24 w-24 text-ink/70">
                <defs>
                  <path id="hero-ring" d="M 100,100 m -80,0 a 80,80 0 1,1 160,0 a 80,80 0 1,1 -160,0" />
                </defs>
                <text className="fill-current font-mono text-[11px] uppercase tracking-[0.4em]">
                  <textPath href="#hero-ring">
                    serious studio — est. 2019 — serious studio
                  </textPath>
                </text>
              </svg>
            </div>

            {/* inner highlight */}
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_22%,rgba(255,255,255,0.35),transparent_45%)]" />
          </div>
        </motion.div>
      </div>

      {/* services ticker */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="relative z-10 border-t border-ink/20 py-4"
      >
        <Marquee duration={26}>
          {SERVICES.map((s) => (
            <span
              key={s}
              className="mx-6 flex items-center gap-6 display-serif text-xl font-bold text-ink/75 md:text-2xl"
            >
              {s}
              <span className="text-canvas">✦</span>
            </span>
          ))}
        </Marquee>
      </motion.div>
    </section>
  );
}
