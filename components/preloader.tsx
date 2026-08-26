"use client";

import { useEffect, useRef, useState } from "react";
import { useIsClient, useMediaQuery } from "@/hooks/use-media-query";

const COUNT_MS = 1600;
const HARD_CAP_MS = 5200;

/**
 * Preloader — critical path is requestAnimationFrame-independent:
 *   · setInterval drives bar + counter (DOM refs, no React state, no rAF)
 *   · word entrance + curtain lift are CSS transitions/animations
 *   · client-only render: if JS dies, no stuck screen can appear
 *   · watchdogs guarantee reveal at 100% and hard-unmount at 5.2s
 */
export function Preloader() {
  const isClient = useIsClient();
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [gone, setGone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!isClient || reduced) return;
    const root = rootRef.current;
    if (!root) return;

    let done = false;

    const unmount = () => setGone(true);

    const reveal = () => {
      if (done) return;
      done = true;
      root.dataset.done = "true";
      // curtain lifts via CSS transition; unmount on end or via fallback timer
      root.addEventListener("transitionend", unmount, { once: true });
      window.setTimeout(unmount, 1100);
    };

    const start = performance.now();
    const interval = window.setInterval(() => {
      const t = Math.min(1, (performance.now() - start) / COUNT_MS);
      const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
      if (countRef.current) {
        countRef.current.textContent = String(Math.round(eased * 100)).padStart(3, "0");
      }
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${eased})`;
      }
      if (t >= 1) {
        window.clearInterval(interval);
        reveal();
      }
    }, 30);

    // absolute watchdog — the loader can never outlive 5.2s
    const hardCap = window.setTimeout(() => {
      window.clearInterval(interval);
      reveal();
    }, HARD_CAP_MS);

    return () => {
      window.clearInterval(interval);
      window.clearTimeout(hardCap);
    };
  }, [isClient, reduced]);

  if (!isClient || reduced || gone) return null;

  return (
    <div
      ref={rootRef}
      data-preloader
      className="pre-root fixed inset-0 z-[200] flex flex-col justify-between overflow-hidden bg-canvas px-6 pb-8 pt-24 md:px-12 md:pb-12 md:pt-32"
      aria-label="Loading Serious Studio"
      role="status"
    >
      <div className="pre-body flex h-full flex-col justify-center">
        <p className="pre-sub mb-6 font-mono text-[11px] uppercase tracking-[0.35em] text-muted">
          Loading the studio
        </p>

        <h1 className="display-serif overflow-hidden text-[16vw] leading-[0.95] text-ink md:text-[10vw]">
          <span className="mask-line">
            <span className="pre-word">Serious</span>
          </span>
          <span className="mask-line">
            <span className="pre-word pre-word-2 text-coral">Studio®</span>
          </span>
        </h1>

        <div className="pre-body mt-12 flex items-center gap-5 md:mt-16">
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

        <div className="pre-body mt-10 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-muted-soft md:text-[11px]">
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
