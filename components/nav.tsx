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
  { label: "Lab", href: "#lab" },
  { label: "Studio", href: "#studio" },
  { label: "Process", href: "#process" },
  { label: "FAQ", href: "#faq" },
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
        <div
          className={`mx-auto flex items-center justify-between px-5 transition-[background-color,border-color,box-shadow,padding,margin,max-width] duration-500 md:px-10 ${
            scrolled
              ? "mt-3 max-w-5xl rounded-full border border-hairline bg-canvas/80 py-3 shadow-[0_10px_30px_rgba(101,89,73,0.08)] backdrop-blur-xl"
              : "bg-transparent py-5"
          }`}
        >
          <button
            onClick={() => go("#hero")}
            className="display-serif text-2xl font-bold tracking-tight text-ink"
            aria-label="Serious — back to top"
          >
            Serious<span className="text-coral">®</span>
          </button>

          <nav className="hidden items-center gap-8 lg:flex">
            {LINKS.map((l) => (
              <button
                key={l.href}
                onClick={() => go(l.href)}
                className="group relative font-mono text-[11px] uppercase tracking-[0.22em] text-muted transition-colors duration-300 hover:text-ink"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-coral transition-[width,color] duration-300 group-hover:w-full" />
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Magnetic strength={0.3}>
              <button
                onClick={() => go("#contact")}
                className="btn-clay hidden rounded-full bg-ink px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-canvas hover:bg-coral-deep md:block"
              >
                Start a project
              </button>
            </Magnetic>
            <button
              onClick={toggle}
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 rounded-full border border-hairline bg-surface lg:hidden"
            >
              <span
                className={`h-px w-5 bg-ink transition-transform duration-300 ${
                  open ? "translate-y-[3.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`h-px w-5 bg-ink transition-transform duration-300 ${
                  open ? "-translate-y-[3.5px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>

        {/* scroll progress */}
        <motion.div
          style={{ scaleX: progress }}
          className="absolute inset-x-0 top-0 h-[3px] origin-left bg-gradient-to-r from-coral via-amber to-teal"
          aria-hidden
        />
      </motion.header>

      {/* mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[99] flex flex-col justify-between bg-canvas px-6 pb-10 pt-28 lg:hidden"
          >
            <nav className="flex flex-col gap-2">
              {[...LINKS, { label: "Contact", href: "#contact" }].map((l, i) => (
                <motion.button
                  key={l.href}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.15 + i * 0.07, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => go(l.href)}
                  className="flex items-baseline gap-4 border-b border-hairline py-4 text-left"
                >
                  <span className="font-mono text-xs text-coral">0{i + 1}</span>
                  <span className="display-serif text-4xl font-bold text-ink">
                    {l.label}
                  </span>
                </motion.button>
              ))}
            </nav>
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
              <span>hello@serious.studio</span>
              <span className="flex items-center gap-2 text-coral-deep">
                <span className="pulse-dot h-2 w-2 rounded-full bg-teal" />
                Available
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
