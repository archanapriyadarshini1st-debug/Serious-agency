"use client";

import { motion, useMotionValue, useSpring, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { SceneCanvas } from "@/components/three/SceneCanvas";
import { CursorTrail } from "@/components/ui/trail";
import { Orbital } from "@/components/orbital";
import { useLenis } from "@/lib/lenis";

const META = ["Brand & Digital Studio", "6 / 20 selected works", "© 2026"];

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollTo } = useLenis();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // K95-style pointer tilt on the whole orbit
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(my, { stiffness: 60, damping: 20 });
  const ry = useSpring(mx, { stiffness: 60, damping: 20 });

  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const onPointerMove = (e: React.PointerEvent) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - r.left) / r.width - 0.5) * 10);
    my.set(((e.clientY - r.top) / r.height - 0.5) * 8);
  };

  return (
    <section
      id="hero"
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      className="relative flex min-h-screen flex-col overflow-hidden bg-coral"
    >
      <CursorTrail />

      {/* warm light */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -left-40 top-0 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(250,249,245,0.18),transparent_65%)]" />
        <div className="absolute -right-40 bottom-0 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(20,20,19,0.18),transparent_65%)]" />
      </div>

      {/* 3D ceramic centerpiece */}
      <motion.div
        style={{ opacity: fade, rotateX: rx, rotateY: ry, transformPerspective: 1200 }}
        className="absolute inset-0 z-[5]"
        aria-hidden
      >
        <SceneCanvas />
      </motion.div>

      {/* orbiting work cards */}
      <motion.div
        style={{ opacity: fade, rotateX: rx, rotateY: ry, transformPerspective: 1200 }}
        className="absolute inset-0 z-[6]"
        aria-hidden
      >
        <Orbital />
      </motion.div>

      {/* rotating circular badge */}
      <div className="absolute right-5 top-20 z-30 hidden md:block lg:right-10" aria-hidden>
        <svg viewBox="0 0 200 200" className="rotate-slow h-28 w-28 text-ink">
          <defs>
            <path id="hero-ring" d="M 100,100 m -78,0 a 78,78 0 1,1 156,0 a 78,78 0 1,1 -156,0" />
          </defs>
          <text className="fill-current font-mono text-[11px] uppercase tracking-[0.42em]">
            <textPath href="#hero-ring">
              we make serious work — est. 2019 —
            </textPath>
          </text>
        </svg>
      </div>

      {/* type */}
      <div className="relative z-20 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-5 pb-6 pt-32 md:px-10">
        <motion.h1
          style={{ opacity: fade }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="display-serif max-w-4xl text-[12vw] leading-[0.95] text-ink sm:text-[9vw] lg:text-[7rem]"
        >
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ delay: 0.5, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="block"
            >
              Serious<span className="text-canvas">®</span> studio
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ delay: 0.62, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="block italic text-canvas"
            >
              for serious brands
            </motion.span>
          </span>
        </motion.h1>

        {/* K95 bottom meta strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 flex items-end justify-between border-t border-ink/20 pt-4 font-mono text-[10px] uppercase tracking-[0.25em] text-ink/80 md:text-[11px]"
        >
          <span>{META[0]}</span>
          <button
            onClick={() => scrollTo("#work", -8)}
            className="hidden items-center gap-2 transition-colors duration-300 hover:text-canvas md:flex"
          >
            {META[1]}
            <span className="grid h-6 w-6 place-items-center rounded-full border border-ink/30">
              ↓
            </span>
          </button>
          <span>{META[2]}</span>
        </motion.div>
      </div>
    </section>
  );
}
