"use client";

import { motion, useReducedMotion } from "motion/react";
import type { CSSProperties, ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  blur?: boolean;
  once?: boolean;
  style?: CSSProperties;
};

/** Soft blur-up reveal on scroll — React Bits style. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 40,
  blur = true,
  once = true,
  style,
}: RevealProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={className}
      style={style}
      initial={reduced ? false : { opacity: 0, y, filter: blur ? "blur(12px)" : "blur(0px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once, margin: "-10% 0px" }}
      transition={{ duration: 0.9, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

type SplitTextProps = {
  children: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
  delay?: number;
  stagger?: number;
  once?: boolean;
};

/** Word-by-word masked reveal with configurable stagger. */
export function SplitText({
  children,
  className,
  as = "div",
  delay = 0,
  stagger = 0.035,
  once = true,
}: SplitTextProps) {
  const reduced = useReducedMotion();
  const Tag = motion[as];
  const words = children.split(" ");

  return (
    <Tag
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, margin: "-15% 0px" }}
      variants={{ hidden: {}, visible: {} }}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
      aria-label={children}
    >
      {words.map((word, i) => (
        <span key={i} className="mask-line" aria-hidden>
          <motion.span
            className="inline-block will-change-transform"
            variants={{
              hidden: reduced ? { opacity: 0 } : { y: "120%", rotate: 4 },
              visible: {
                opacity: 1,
                y: "0%",
                rotate: 0,
                transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] },
              },
            }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
