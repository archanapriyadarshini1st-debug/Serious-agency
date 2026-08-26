"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useMediaQuery } from "@/hooks/use-media-query";

function useCountUp(target: number, duration: number, active: boolean, onDone: () => void) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    const start = performance.now();
    let raf: number;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 4);
      setValue(Math.round(eased * target));
      if (p < 1) raf = requestAnimationFrame(tick);
      else onDone();
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active, duration, target]);

  return value;
}

export function Preloader() {
  const [visible, setVisible] = useState(true);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");

  const value = useCountUp(100, 1400, visible, () => {
    setTimeout(() => setVisible(false), 350);
  });

  if (reduced) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-ink"
          exit={{ y: "-100%", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
        >
          <div className="overflow-hidden">
            <motion.p
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-3xl font-extrabold uppercase tracking-tight text-cream md:text-5xl"
            >
              Serious<span className="text-lime">®</span>
            </motion.p>
          </div>
          <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.3em] text-fog">
            loading the studio
          </p>
          <div className="mt-10 flex items-end justify-between font-display text-sm font-bold text-fog md:text-base">
            <span className="uppercase tracking-[0.2em]">
              branding · webgl · motion
            </span>
            <span className="ml-12 font-mono text-4xl text-lime md:text-6xl">
              {String(value).padStart(3, "0")}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
