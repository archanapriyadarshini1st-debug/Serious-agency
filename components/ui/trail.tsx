"use client";

import { useEffect, useRef } from "react";
import { useIsClient } from "@/hooks/use-media-query";

type P = { x: number; y: number; life: number };

/**
 * Wabi-sabi style cursor "Trail Effect":
 * a soft tapered ink trail that follows the pointer and fades out.
 */
export function CursorTrail() {
  const isClient = useIsClient();
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!isClient) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);
    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", onResize);

    const pts: P[] = [];
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      pts.push({ x: e.clientX, y: e.clientY, life: 1 });
      if (pts.length > 30) pts.shift();
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const tick = () => {
      ctx.clearRect(0, 0, w, h);

      // fade & drop dead points
      for (let i = pts.length - 1; i >= 0; i--) {
        pts[i].life -= 0.022;
        if (pts[i].life <= 0) pts.splice(i, 1);
      }

      if (pts.length > 2) {
        ctx.save();
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        for (let i = 1; i < pts.length; i++) {
          const p0 = pts[i - 1];
          const p1 = pts[i];
          const a = i / pts.length;
          ctx.strokeStyle = `rgba(20,20,19,${a * p1.life * 0.28})`;
          ctx.lineWidth = 1 + a * 3.2;
          ctx.beginPath();
          ctx.moveTo(p0.x, p0.y);
          ctx.lineTo(p1.x, p1.y);
          ctx.stroke();
        }
        // head dot
        const head = pts[pts.length - 1];
        ctx.fillStyle = `rgba(20,20,19,${0.5 * head.life})`;
        ctx.beginPath();
        ctx.arc(head.x, head.y, 2.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
    };
  }, [isClient]);

  if (!isClient) return null;

  return (
    <canvas
      ref={ref}
      className="pointer-events-none fixed inset-0 z-[110] hidden md:block"
      aria-hidden
    />
  );
}
