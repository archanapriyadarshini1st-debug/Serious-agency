"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { useMediaQuery } from "@/hooks/use-media-query";
import { Reveal, SplitText } from "@/components/ui/motion";
import { Marquee } from "@/components/ui/marquee";

const QUOTES = [
  {
    quote:
      "Serious rebuilt our platform in eight weeks. Conversion is up 61% and the site finally feels like the product. Worth every cent — twice over.",
    name: "Maya Chen",
    role: "VP Design, Aero Dynamics",
  },
  {
    quote:
      "They're the first agency that treated our brand like their own. The 3D configurator alone paid for the project in a quarter.",
    name: "Daniel Okafor",
    role: "Founder, Loom",
  },
  {
    quote:
      "Weekly demos, zero surprises, and a launch that trended on Dribbble for three days. We've already booked them for round two.",
    name: "Sofia Reyes",
    role: "CMO, Northwave",
  },
  {
    quote:
      "I've worked with studios on three continents. Nobody moves this fast without cutting corners. Serious is the exception.",
    name: "Tomás Lindqvist",
    role: "Head of Product, Vitalis",
  },
];

const CLIENTS = [
  "Aero Dynamics",
  "Kinetiq",
  "Loom",
  "Vitalis",
  "Northwave",
  "Mono",
  "Orbital",
  "Paperplane",
];

export function Testimonials() {
  const [idx, setIdx] = useState(0);
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");

  useEffect(() => {
    if (reduced) return;
    const id = window.setInterval(
      () => setIdx((i) => (i + 1) % QUOTES.length),
      5200,
    );
    return () => window.clearInterval(id);
  }, [reduced]);

  const current = QUOTES[idx];

  // client roster
  return (
    <section id="testimonials" className="relative border-t border-hairline bg-canvas">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
        <div className="mb-14 text-center">
          <Reveal>
            <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.3em] text-coral-deep">
              06 — Kind words
            </p>
          </Reveal>
          <h2 className="display-serif text-6xl text-ink sm:text-7xl md:text-8xl">
            <SplitText>Don&apos;t take</SplitText>
            <span className="block italic text-coral">
              <SplitText as="span">our word for it</SplitText>
            </span>
          </h2>
        </div>

        {/* rotating quote */}
        <div className="mx-auto max-w-3xl" data-cursor="hover">
          <div className="clay relative overflow-hidden rounded-[2.5rem] px-6 py-12 text-center md:px-16 md:py-16">
            <span
              className="pointer-events-none absolute -top-10 left-6 select-none display-serif text-[12rem] font-bold leading-none text-coral/15"
              aria-hidden
            >
              “
            </span>
            <div className="relative min-h-[13rem] md:min-h-[11rem]">
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={idx}
                  initial={{ opacity: 0, y: 26, filter: "blur(8px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -26, filter: "blur(8px)" }}
                  transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                >
                  <p className="display-serif text-2xl leading-snug text-ink md:text-[2rem]">
                    {current.quote}
                  </p>
                  <footer className="mt-8 flex items-center justify-center gap-4">
                    <span className="clay-orb grid h-12 w-12 place-items-center rounded-full font-mono text-sm font-bold text-ink">
                      {current.name.split(" ").map((w) => w[0]).join("")}
                    </span>
                    <span className="text-left">
                      <span className="block font-semibold text-ink">
                        {current.name}
                      </span>
                      <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                        {current.role}
                      </span>
                    </span>
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>

            {/* dots */}
            <div className="relative mt-8 flex items-center justify-center gap-2.5">
              {QUOTES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIdx(i)}
                  aria-label={`Show testimonial ${i + 1}`}
                  className={`h-2.5 rounded-full transition-[width,background-color] duration-300 ${
                    i === idx ? "w-8 bg-coral" : "w-2.5 bg-ink/15 hover:bg-ink/30"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* client roster */}
      <div className="border-y border-hairline bg-surface py-6">
        <Marquee duration={28} pauseOnHover>
          {CLIENTS.map((c) => (
            <span
              key={c}
              className="mx-7 flex items-center gap-7 display-serif text-xl font-bold text-ink/50"
            >
              {c}
              <span className="text-coral/60">✦</span>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
