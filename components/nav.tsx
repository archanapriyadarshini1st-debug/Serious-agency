"use client";

import {
  AnimatePresence,
  motion,
  useScroll,
  useMotionValueEvent,
  useSpring,
} from "motion/react";
import { useState } from "react";
import { useLenis } from "@/lib/lenis";
import { Magnetic } from "@/components/ui/magnetic";

const LINKS = [
  { label: "Work", href: "#work" },
  { label: "Studio", href: "#studio" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Process", href: "#process" },
];

export function Nav() {
  const { scrollTo } = useLenis();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  useMotionValueEvent(scrollY, "change", (v) => setScrolled(v > 40));

  const go = (href: string) => {
    setOpen(false);
    setTimeout(() => scrollTo(href, -8), open ? 500 : 0);
  };

  const toggle = () => setOpen((o) => !o);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-[100]"
      >
        {/* scroll progress */}
        <motion.div
          style={{ scaleX: progress }}
          className="absolute inset-x-0 top-0 h-px origin-left bg-lime"
          aria-hidden
        />

        <div
          className={`mx-auto flex items-center justify-between px-5 transition-all duration-500 md:px-10 ${
            scrolled
              ? "mt-3 max-w-5xl rounded-full border border-white/10 bg-ink/70 py-3 backdrop-blur-xl"
              : "bg-transparent py-5"
          }`}
        >
          <button
            onClick={() => go("#hero")}
            className="font-display text-lg font-extrabold uppercase tracking-tight text-cream"
            aria-label="Serious — back to top"
          >
            Serious<span className="text-lime">®</span>
          </button>

          <nav className="hidden items-center gap-8 lg:flex">
            {LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className="group relative font-mono text-[11px] uppercase tracking-[0.22em] text-fog transition-colors hover:text-cream"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-lime transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Magnetic strength={0.3}>
              <button
                onClick={() => go("#contact")}
                className="hidden rounded-full border border-lime/40 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-lime transition-colors duration-300 hover:bg-lime hover:text-ink md:block"
              >
                Start a project
              </button>
            </Magnetic>
            <button
              onClick={toggle}
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-white/10 bg-white/5 lg:hidden"
            >
              <span
                className={`h-px w-5 bg-cream transition-transform duration-300 ${
                  open ? "translate-y-[3.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-px w-5 bg-cream transition-transform duration-300 ${
                  open ? "-translate-y-[3.5px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </motion.header>

      {/* mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[99] flex flex-col justify-between bg-coal px-6 pb-10 pt-28 lg:hidden"
          >
            <nav className="flex flex-col gap-2">
              {[...LINKS, { label: "Contact", href: "#contact" }].map((l, i) => (
                <motion.button
                  key={l.href}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.15 + i * 0.07, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => go(l.href)}
                  className="flex items-baseline gap-4 border-b border-white/10 py-4 text-left"
                >
                  <span className="font-mono text-xs text-lime">0{i + 1}</span>
                  <span className="font-display text-4xl font-extrabold uppercase text-cream">
                    {l.label}
                  </span>
                </motion.button>
              ))}
            </nav>
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-fog">
              <span>hello@serious.studio</span>
              <span className="flex items-center gap-2 text-lime">
                <span className="pulse-dot h-2 w-2 rounded-full bg-lime" />
                Available
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
