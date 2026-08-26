"use client";

import { motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { useIsClient, useMediaQuery } from "@/hooks/use-media-query";

export function Cursor() {
  const [variant, setVariant] = useState<"default" | "hover" | "view">("default");
  const reduced = useReducedMotion();
  const isClient = useIsClient();
  const finePointer = useMediaQuery("(pointer: fine)");
  const coarsePointer = useMediaQuery("(pointer: coarse)");

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 320, damping: 28, mass: 0.6 });
  const ringY = useSpring(y, { stiffness: 320, damping: 28, mass: 0.6 });

  useEffect(() => {
    const move = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest(
        "a, button, [role='button'], [data-cursor='hover'], input, textarea, [data-magnetic]",
      );
      const view = target?.closest("[data-cursor='view']");
      setVariant(view ? "view" : interactive ? "hover" : "default");
    };

    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [x, y]);

  const enabled =
    isClient && finePointer && !coarsePointer && !reduced;

  if (!enabled) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[120] hidden md:block" aria-hidden>
      {/* trailing ring */}
      <motion.div
        className="absolute rounded-full border border-ink/40"
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: variant === "view" ? 96 : variant === "hover" ? 56 : 34,
          height: variant === "view" ? 96 : variant === "hover" ? 56 : 34,
          opacity: variant === "view" ? 0.95 : 1,
          backgroundColor:
            variant === "view" ? "rgba(204,120,92,0.14)" : "rgba(204,120,92,0)",
        }}
        transition={{ type: "spring", stiffness: 260, damping: 22 }}
      />
      {/* dot */}
      <motion.div
        className="absolute h-1.5 w-1.5 rounded-full bg-coral"
        style={{ x, y, translateX: "-50%", translateY: "-50%" }}
      />
      {variant === "view" && (
        <motion.div
          className="absolute text-[10px] font-medium uppercase tracking-[0.2em] text-ink"
          style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        >
          view
        </motion.div>
      )}
    </div>
  );
}
