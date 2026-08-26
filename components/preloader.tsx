"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { useMediaQuery } from "@/hooks/use-media-query";

/**
 * Preloader — GSAP-driven, no per-frame React state:
 * word mask reveal → sub line → progress bar (0→100) → fade → curtain lift.
 */
export function Preloader() {
  const [gone, setGone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    if (reduced) return;
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      const state = { p: 0 };
      const tl = gsap.timeline({
        onComplete: () => setGone(true),
      });

      tl.fromTo(
        "[data-pre-word]",
        { yPercent: 120, rotate: 4 },
        { yPercent: 0, rotate: 0, duration: 0.9, ease: "power4.out", stagger: 0.07 },
      )
        .fromTo(
          "[data-pre-sub]",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" },
          "-=0.35",
        )
        .to(
          state,
          {
            p: 100,
            duration: 1.6,
            ease: "power2.inOut",
            onUpdate: () => {
              const p = Math.round(state.p);
              if (barRef.current) barRef.current.style.transform = `scaleX(${p / 100})`;
              if (countRef.current) countRef.current.textContent = String(p).padStart(3, "0");
            },
          },
          "-=0.2",
        )
        .to("[data-pre-body]", { opacity: 0, y: -18, duration: 0.4, ease: "power2.in" }, "+=0.1")
        .to(root, { yPercent: -100, duration: 0.85, ease: "power4.inOut" });
    }, root);

    return () => ctx.revert();
  }, [reduced]);

  if (reduced || gone) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[200] flex flex-col justify-between overflow-hidden bg-canvas px-6 pb-8 pt-24 md:px-12 md:pb-12 md:pt-32"
    >
      <div data-pre-body className="flex h-full flex-col justify-center">
        <p
          data-pre-sub
          className="mb-6 font-mono text-[11px] uppercase tracking-[0.35em] text-muted"
        >
          Loading the studio
        </p>

        <h1 className="display-serif overflow-hidden text-[16vw] leading-[0.95] text-ink md:text-[10vw]">
          <span className="mask-line">
            <span data-pre-word className="inline-block will-change-transform">
              Serious
            </span>
          </span>
          <span className="mask-line">
            <span data-pre-word className="inline-block will-change-transform text-coral">
              Studio®
            </span>
          </span>
        </h1>

        <div data-pre-body className="mt-12 flex items-center gap-5 md:mt-16">
          <div className="relative h-[3px] flex-1 overflow-hidden rounded-full bg-surface-strong">
            <div
              ref={barRef}
              className="h-full w-full origin-left rounded-full bg-gradient-to-r from-coral to-amber"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
          <span
            ref={countRef}
            className="w-16 text-right font-mono text-2xl tabular-nums text-ink md:text-3xl"
          >
            000
          </span>
        </div>

        <div data-pre-body className="mt-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-muted-soft md:text-[11px]">
          <span>Branding · WebGL · Motion</span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-teal" />
            est. 2019
          </span>
        </div>
      </div>
    </div>
  );
}
