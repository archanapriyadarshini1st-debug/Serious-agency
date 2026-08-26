"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { useMemo, useState } from "react";

export type Mode = "rings" | "spiral";

const CARDS = [
  { title: "Aero Dynamics", img: "/work/aero.jpg", w: 176, big: true },
  { title: "Kinetiq", img: "/work/kinetiq.jpg", w: 132 },
  { title: "Loom", img: "/work/loom.jpg", w: 148 },
  { title: "Vitalis", img: "/work/vitalis.jpg", w: 120 },
  { title: "NORTHWAVE", img: "/work/northwave.jpg", w: 160, big: true },
  { title: "Mono", img: "/work/mono.jpg", w: 128 },
  { title: "Orbital", img: "/work/aero.jpg", w: 112 },
  { title: "Paperplane", img: "/work/kinetiq.jpg", w: 120 },
];

function slot(i: number, total: number, mode: Mode) {
  const angle = (i / total) * Math.PI * 2 - Math.PI / 2;
  if (mode === "rings") {
    const r = 36;
    return {
      x: 50 + Math.cos(angle) * r,
      y: 50 + Math.sin(angle) * r,
      scale: 1,
      rot: (i % 2 ? -1 : 1) * 6,
      z: 20 - i,
    };
  }
  // spiral: descends toward center, smaller & further back
  const t = i / total;
  const r = 30 * (1 - t * 0.75);
  return {
    x: 50 + Math.cos(angle) * r,
    y: 50 + Math.sin(angle) * r + t * 26 + 4,
    scale: 1 - t * 0.5,
    rot: (i % 2 ? -1 : 1) * 10,
    z: 40 - Math.round(t * 30),
  };
}

/** K95-style orbital work cards around the hero 3D centerpiece. */
export function Orbital() {
  const [mode, setMode] = useState<Mode>("rings");

  const positions = useMemo(
    () => CARDS.map((_, i) => slot(i, CARDS.length, mode)),
    [mode],
  );

  return (
    <div className="absolute inset-0 hidden md:block" aria-hidden>
      {/* toggle */}
      <div className="absolute left-1/2 top-24 z-30 -translate-x-1/2">
        <div className="flex items-center gap-1 rounded-full border border-ink/20 bg-canvas/10 p-1 backdrop-blur-sm">
          {(["rings", "spiral"] as Mode[]).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`relative rounded-full px-5 py-2 font-mono text-[10px] uppercase tracking-[0.25em] transition-colors duration-300 ${
                mode === m ? "text-canvas" : "text-ink/70 hover:text-ink"
              }`}
              aria-pressed={mode === m}
            >
              {mode === m && (
                <motion.span
                  layoutId="orbit-mode"
                  className="absolute inset-0 rounded-full bg-ink"
                  transition={{ type: "spring", stiffness: 300, damping: 28 }}
                />
              )}
              <span className="relative">{m}</span>
            </button>
          ))}
        </div>
      </div>

      {/* cards — container slowly revolves; cards counter-rotate to stay upright */}
      <div
        className={`absolute inset-0 ${mode === "rings" ? "orbit-ring" : ""}`}
      >
        {CARDS.map((c, i) => {
          const p = positions[i];
          return (
            <motion.div
              key={`${c.title}-${mode}`}
              className={`absolute ${c.big ? "h-40 w-40" : "h-28 w-28"} ${
                i % 3 === 0 ? "hidden xl:block" : ""
              }`}
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
              initial={false}
              animate={{
                x: "-50%",
                y: "-50%",
                rotate: p.rot,
                scale: p.scale,
                zIndex: p.z,
              }}
              transition={{ type: "spring", stiffness: 120, damping: 18, mass: 0.7 }}
            >
              <div
                className={`orbit-spin h-full w-full overflow-hidden rounded-xl border border-ink/20 shadow-[0_18px_40px_-16px_rgba(20,20,19,0.45)] ${
                  mode === "rings" ? "orbit-reverse" : ""
                }`}
              >
                <Image
                  src={c.img}
                  alt={c.title}
                  fill
                  sizes="180px"
                  className="object-cover"
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
