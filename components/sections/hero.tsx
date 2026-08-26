"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { SceneCanvas } from "@/components/three/SceneCanvas";
import { Magnetic } from "@/components/ui/magnetic";
import { SplitText } from "@/components/ui/motion";
import { useLenis } from "@/lib/lenis";
import { Marquee } from "@/components/ui/marquee";

const SERVICES = ["Branding", "WebGL", "Motion", "E-Commerce", "3D", "Design Systems", "AI", "Strategy"];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollTo } = useLenis();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "28%"]);
  const sceneY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const giantX = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

  return (
    <section id="hero" ref={ref} className="relative min-h-screen overflow-hidden bg-canvas">
      {/* warm ambient light */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -right-40 -top-40 h-[42rem] w-[42rem] rounded-full bg-[radial-gradient(circle,rgba(204,120,92,0.16),transparent_65%)]" />
        <div className="absolute -bottom-52 -left-40 h-[38rem] w-[38rem] rounded-full bg-[radial-gradient(circle,rgba(93,184,166,0.12),transparent_65%)]" />
        <div className="absolute left-1/3 top-1/2 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(232,165,90,0.12),transparent_65%)]" />
      </div>

      {/* giant backdrop word */}
      <motion.div
        style={{ x: giantX }}
        className="pointer-events-none absolute top-[14%] left-0 select-none whitespace-nowrap"
        aria-hidden
      >
        <span className="text-stroke display-serif text-[22vw] font-bold leading-none opacity-[0.35]">
          Serious — Serious — Serious
        </span>
      </motion.div>

      {/* 3D mascot */}
      <motion.div
        style={{ y: sceneY, opacity: fade }}
        className="absolute inset-x-0 top-0 z-[1] h-[48vh] md:inset-y-0 md:left-[36%] md:h-auto"
        aria-hidden
      >
        <SceneCanvas />
      </motion.div>

      <div className="relative z-[5] mx-auto flex min-h-screen max-w-7xl flex-col justify-between px-5 pb-10 pt-[50vh] md:px-10 md:pt-40">
        <motion.div style={{ y: titleY, opacity: fade }} className="relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mb-6 flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.28em] text-muted"
          >
            <span className="flex items-center gap-2 text-coral-deep">
              <span className="pulse-dot h-2 w-2 rounded-full bg-teal" />
              Available for Q3 – 2026
            </span>
            <span className="hidden h-px w-10 bg-ink/15 md:block" />
            <span>Est. 2019 — Remote / Worldwide</span>
          </motion.div>

          <h1 className="display-serif text-[16vw] text-ink sm:text-[13vw] lg:text-[8.5rem]">
            <SplitText as="span" delay={0.5}>
              A studio
            </SplitText>
            <span className="block">
              <SplitText as="span" delay={0.65} className="italic text-coral">
                that takes
              </SplitText>
            </span>
            <span className="block">
              <SplitText as="span" delay={0.8}>
                brands seriously
              </SplitText>
            </span>
          </h1>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between"
          >
            <p className="max-w-sm text-base leading-relaxed text-body md:text-lg">
              We design and engineer award-grade websites, products and brands —
              with motion, 3D and a little bit of personality. No templates. No
              boring. Just work that actually works.
            </p>
            <Magnetic strength={0.35}>
              <button
                onClick={() => scrollTo("#work", -8)}
                className="btn-clay group relative flex h-20 w-20 items-center justify-center rounded-full border border-coral/40 bg-canvas md:h-28 md:w-28"
                aria-label="Scroll to work"
              >
                <span className="absolute inset-1.5 rounded-full border border-dashed border-coral/40 transition-transform duration-700 group-hover:rotate-[120deg]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-coral-deep">
                  Scroll
                </span>
              </button>
            </Magnetic>
          </motion.div>
        </motion.div>

        {/* services ticker */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
          className="relative z-[6] mt-16 border-t border-ink/10 pt-6"
        >
          <Marquee duration={26}>
            {SERVICES.map((s) => (
              <span
                key={s}
                className="mx-5 flex items-center gap-5 display-serif text-xl font-bold text-ink/70 md:text-2xl"
              >
                {s}
                <span className="text-coral">✦</span>
              </span>
            ))}
          </Marquee>
        </motion.div>
      </div>
    </section>
  );
}
