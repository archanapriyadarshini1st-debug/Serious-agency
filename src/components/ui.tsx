import { useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, animate, useMotionValue, useSpring, type AnimationPlaybackControls } from "motion/react";

gsap.registerPlugin(ScrollTrigger);

export const prefersReduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- scroll reveal wrapper ---------- */
export function Reveal({
  children,
  delay = 0,
  y = 48,
  className = "",
  once = true,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  once?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReduced()) {
      gsap.set(el, { opacity: 1, y: 0 });
      return;
    }
    const tween = gsap.fromTo(
      el,
      { opacity: 0, y },
      {
        opacity: 1,
        y: 0,
        duration: 1.1,
        delay,
        ease: "power4.out",
        scrollTrigger: { trigger: el, start: "top 88%", once },
      }
    );
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [delay, y, once]);
  return (
    <div ref={ref} className={className} style={{ opacity: prefersReduced() ? 1 : 0 }}>
      {children}
    </div>
  );
}

/* ---------- magnetic CTA ---------- */
export function Magnetic({ children, strength = 0.35, className = "" }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 220, damping: 18, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 220, damping: 18, mass: 0.6 });

  const onMove = (e: React.MouseEvent) => {
    if (prefersReduced()) return;
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - (r.left + r.width / 2)) * strength);
    my.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div ref={ref} style={{ x: sx, y: sy }} onMouseMove={onMove} onMouseLeave={reset} className={`inline-block ${className}`}>
      {children}
    </motion.div>
  );
}

/* ---------- primary / ghost buttons ---------- */
export function PrimaryButton({ children, onClick, href }: { children: ReactNode; onClick?: () => void; href?: string }) {
  const inner = (
    <span className="group relative inline-flex items-center gap-3 overflow-hidden bg-red px-7 py-4 mono-label text-[0.72rem] text-ink transition-all duration-300 active:scale-[0.96]" data-cursor="click">
      <span className="absolute inset-0 translate-y-full bg-bone transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0" />
      <span className="relative transition-colors duration-300 group-hover:text-ink">{children}</span>
      <svg className="relative h-3 w-3 transition-all duration-300 group-hover:translate-x-1 group-hover:text-ink" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M1 6h10M7 2l4 4-4 4" />
      </svg>
    </span>
  );
  if (href) return <a href={href} onClick={(e) => { e.preventDefault(); onClick?.(); }} className="inline-block">{inner}</a>;
  return <button onClick={onClick} className="inline-block">{inner}</button>;
}

export function GhostButton({ children, onClick }: { children: ReactNode; onClick?: () => void }) {
  return (
    <button onClick={onClick} className="group mono-label text-[0.72rem] text-bone-dim transition-colors duration-300 hover:text-bone" data-cursor="click">
      <span className="border-b border-bone-dim/40 pb-1 transition-colors duration-300 group-hover:border-red">{children}</span>
    </button>
  );
}

/* ---------- marquee strip ---------- */
export function Marquee({
  items,
  slow = false,
  fast = false,
  reverse = false,
  big = false,
  mono = false,
  outlineAlt = false,
  textClass = "text-bone/90",
  dotClass = "bg-red",
  className = "",
}: {
  items: string[];
  slow?: boolean;
  fast?: boolean;
  reverse?: boolean;
  big?: boolean;
  mono?: boolean;
  outlineAlt?: boolean;
  textClass?: string;
  dotClass?: string;
  className?: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const halfRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<AnimationPlaybackControls | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    const half = halfRef.current;
    if (!track || !half || prefersReduced()) return;

    const speed = slow ? 42 : fast ? 110 : 78; // px per second
    let controls: AnimationPlaybackControls | null = null;

    const start = () => {
      controls?.stop();
      const distance = half.getBoundingClientRect().width;
      if (distance <= 0) return;
      controls = animate(
        track,
        { x: reverse ? [-distance, 0] : [0, -distance] },
        { duration: distance / speed, ease: "linear", repeat: Infinity }
      );
      controlsRef.current = controls;
    };

    start();
    const ro = new ResizeObserver(start);
    ro.observe(half);
    return () => {
      ro.disconnect();
      controls?.stop();
    };
  }, [items.join("|"), slow, fast, reverse]);

  const row = items.map((t, i) => (
    <span key={i} className="flex items-center">
      <span
        className={`whitespace-nowrap ${
          mono
            ? `mono-label ${textClass}`
            : big
            ? `font-display text-5xl md:text-8xl ${outlineAlt && i % 2 === 1 ? "text-outline" : textClass}`
            : `font-display text-2xl md:text-4xl ${textClass}`
        }`}
      >
        {t}
      </span>
      <span className={`${big ? "mx-8 h-4 w-4 md:mx-12" : mono ? "mx-6 h-1.5 w-1.5" : "mx-6 h-2.5 w-2.5"} ${dotClass} shrink-0`} aria-hidden />
    </span>
  ));
  return (
    <div
      className={`overflow-hidden ${className}`}
      aria-hidden
      onPointerEnter={() => controlsRef.current?.pause()}
      onPointerLeave={() => controlsRef.current?.play()}
    >
      <div ref={trackRef} className="flex w-max will-change-transform">
        <div ref={halfRef} className="flex shrink-0 items-center">{row}</div>
        <div className="flex shrink-0 items-center" aria-hidden>{row}</div>
      </div>
    </div>
  );
}

/* ---------- count-up stat ---------- */
export function Counter({ value, suffix = "", className = "" }: { value: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReduced()) {
      setDisplay(value);
      return;
    }
    const obj = { v: 0 };
    const tween = gsap.to(obj, {
      v: value,
      duration: 1.8,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
      onUpdate: () => setDisplay(Math.round(obj.v)),
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [value]);
  return (
    <span ref={ref} className={className}>
      {display}
      {suffix}
    </span>
  );
}

/* ---------- decode-on-view scramble ---------- */
const GLYPHS = "▓▒░<>/#\\01X";
export function useScramble(text: string) {
  const [out, setOut] = useState(text);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced()) return;
    let raf = 0;
    let started = false;
    const run = () => {
      const startT = performance.now();
      const dur = 750;
      const tick = (now: number) => {
        const p = Math.min(1, (now - startT) / dur);
        const revealed = Math.floor(p * text.length);
        let s = text.slice(0, revealed);
        for (let i = revealed; i < text.length; i++) {
          s += text[i] === " " ? " " : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
        setOut(s);
        if (p < 1) raf = requestAnimationFrame(tick);
        else setOut(text);
      };
      raf = requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !started) {
          started = true;
          run();
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [text]);
  return { ref, out };
}

/* ---------- typewriter copy ---------- */
export function Typewriter({
  text,
  highlight,
  className = "",
}: {
  text: string;
  highlight?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(prefersReduced() ? text.length : 0);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced()) {
      setVisible(text.length);
      return;
    }

    let raf = 0;
    let started = false;
    const run = () => {
      const start = performance.now();
      const duration = Math.max(1800, text.length * 34);
      const tick = (now: number) => {
        const progress = Math.min(1, (now - start) / duration);
        setVisible(Math.floor(progress * text.length));
        if (progress < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started) {
        started = true;
        run();
        observer.disconnect();
      }
    }, { threshold: 0.45 });
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [text]);

  const current = text.slice(0, visible);
  const highlightStart = highlight ? current.indexOf(highlight) : -1;
  const content = highlightStart >= 0 ? (
    <>{current.slice(0, highlightStart)}<span className="text-red">{current.slice(highlightStart, highlightStart + highlight.length)}</span>{current.slice(highlightStart + highlight.length)}</>
  ) : current;

  return <span ref={ref} className={`${className} typewriter-copy`} aria-label={text}>{content}</span>;
}

/* ---------- section index label ---------- */
export function SectionTag({ index, label }: { index: string; label: string }) {
  const { ref, out } = useScramble(label);
  return (
    <div className="flex items-center gap-4">
      <span className="h-2 w-2 bg-red" aria-hidden />
      <span className="mono-label text-bone-dim">
        {index} — <span ref={ref}>{out}</span>
      </span>
    </div>
  );
}
