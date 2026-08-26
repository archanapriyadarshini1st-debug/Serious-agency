"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { Reveal, SplitText } from "@/components/ui/motion";

gsap.registerPlugin(useGSAP);

const SHARDS = [
  { img: "/work/aero.jpg", cls: "left-[6%] top-[14%] h-28 w-20 rotate-[-8deg]" },
  { img: "/work/kinetiq.jpg", cls: "right-[7%] top-[10%] h-32 w-24 rotate-[7deg]" },
  { img: "/work/loom.jpg", cls: "left-[10%] bottom-[10%] h-24 w-32 rotate-[5deg]" },
  { img: "/work/vitalis.jpg", cls: "right-[11%] bottom-[16%] h-28 w-20 rotate-[-6deg]" },
];

/** Wabi-sabi manifesto — big editorial statement with drifting shards. */
export function Manifesto() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>("[data-shard]").forEach((el, i) => {
        gsap.fromTo(
          el,
          { yPercent: i % 2 ? -22 : 22 },
          {
            yPercent: i % 2 ? 22 : -22,
            ease: "none",
            scrollTrigger: {
              trigger: ref.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.8,
            },
          },
        );
      });
    },
    { scope: ref },
  );

  return (
    <section ref={ref} className="relative overflow-hidden bg-canvas">
      {/* scattered shards — desktop only, never overlap the text column */}
      {SHARDS.map((s, i) => (
        <div
          key={i}
          data-shard
          className={`pointer-events-none absolute hidden h-28 w-20 rounded-lg opacity-60 shadow-[0_16px_36px_-16px_rgba(20,20,19,0.35)] lg:block ${s.cls}`}
          aria-hidden
        >
          <Image src={s.img} alt="" fill sizes="160px" className="rounded-lg object-cover" />
        </div>
      ))}

      <div className="relative mx-auto max-w-6xl px-5 py-28 md:px-10 md:py-44">
        <Reveal>
          <p className="mb-8 font-mono text-[11px] uppercase tracking-[0.3em] text-coral-deep">
            01 — The Belief
          </p>
        </Reveal>

        <h2 className="display-serif text-[9vw] leading-[1.05] text-ink sm:text-[7vw] lg:text-[4.4rem]">
          <SplitText as="span" stagger={0.045}>
            A website should feel as
          </SplitText>
          <span className="block italic text-coral">
            <SplitText as="span" stagger={0.045}>
              considered as the brand
            </SplitText>
          </span>
          <span className="block">
            <SplitText as="span" stagger={0.045}>
              it carries.
            </SplitText>
          </span>
        </h2>

        <Reveal delay={0.2}>
          <p className="mt-12 max-w-md text-base leading-relaxed text-muted md:ml-auto md:text-right">
            We&apos;re the design-and-code studio you call when average isn&apos;t
            acceptable. Small senior team, obsessive craft, and a process
            designed around outcomes — not applause.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
