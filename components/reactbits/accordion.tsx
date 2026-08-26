"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

export type AccordionItem = { q: string; a: string };

/** Springy FAQ accordion with accessible expand/collapse. */
export function Accordion({ items }: { items: AccordionItem[] }) {
  const [open, setOpen] = useState<number>(0);

  return (
    <div className="flex flex-col gap-4">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div
            key={i}
            className={`clay overflow-hidden rounded-3xl transition-shadow duration-300 ${
              isOpen ? "shadow-[0_18px_44px_-14px_rgba(204,120,92,0.35)]" : ""
            }`}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`faq-panel-${i}`}
              onClick={() => setOpen(isOpen ? -1 : i)}
              className="flex w-full items-center justify-between gap-5 p-6 text-left md:p-7"
            >
              <span className="display-serif text-2xl font-bold text-ink md:text-3xl">
                {item.q}
              </span>
              <span
                className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border text-xl transition-[transform,border-color,color,background-color] duration-300 ${
                  isOpen
                    ? "rotate-45 border-coral text-canvas"
                    : "border-ink/15 text-ink"
                } ${isOpen ? "bg-coral" : "bg-canvas"}`}
                aria-hidden
              >
                +
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`faq-panel-${i}`}
                  key="panel"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="px-6 pb-7 text-base leading-relaxed text-body md:px-7">
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
