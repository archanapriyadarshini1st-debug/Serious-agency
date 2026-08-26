"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import { useLenis } from "@/lib/lenis";

type MarqueeProps = {
  children: React.ReactNode;
  className?: string;
  reverse?: boolean;
  duration?: number;
  pauseOnHover?: boolean;
};

/**
 * Infinite horizontal marquee.
 * The outer track runs the CSS loop; the inner layer gets a GSAP
 * scroll-velocity offset so the two never fight over `transform`.
 */
export function Marquee({
  children,
  className = "",
  reverse = false,
  duration = 30,
  pauseOnHover = false,
}: MarqueeProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const { lenis } = useLenis();
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track || !lenis) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const tick = () => {
      const extra = Math.max(-22, Math.min(22, lenis.velocity)) * 0.05;
      gsap.to(track, {
        xPercent: extra,
        duration: 0.4,
        ease: "power2.out",
        overwrite: "auto",
      });
    };
    gsap.ticker.add(tick);

    return () => {
      gsap.ticker.remove(tick);
    };
  }, [lenis]);

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      onMouseEnter={() => pauseOnHover && setPaused(true)}
      onMouseLeave={() => pauseOnHover && setPaused(false)}
    >
      <div
        className={`marquee-track ${reverse ? "reverse" : ""}`}
        data-paused={paused ? "true" : "false"}
        style={{ "--marquee-duration": `${duration}s` } as React.CSSProperties}
      >
        <div ref={trackRef} className="flex w-max">
          <div className="flex shrink-0 items-center">{children}</div>
          <div className="flex shrink-0 items-center" aria-hidden>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
