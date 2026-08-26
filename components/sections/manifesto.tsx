"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "@/components/ui/motion";
import { Marquee } from "@/components/ui/marquee";

gsap.registerPlugin(useGSAP);

const SHARDS = [
  { img: "/work/aero.jpg", className: "left-[4%] top-[8%] h-28 w-20 rotate-[-8deg]" },
  { img: "/work/kinetiq.jpg", className: "right-[8%] top-[4%] h-32 w-24 rotate-[7deg]" },
  { img: "/work/loom.jpg", className: "left-[12%] bottom-[6%] h-24 w-32 rotate-[5deg]" },
  { img: "/work/vitalis.jpg", className: "right-[14%] bottom-[10%] h-28 w-20 rotate-[-6deg]" },
  { img: "/work/northwave.jpg", className: "left-[46%] top-[2%] h-20 w-28 rotate-[10deg]" },
  { img: "/work/mono.jpg", className: "left-[38%] bottom-[2%] h-24 w-28 rotate-[-4deg]" },
];

const SERVICES = ["Branding", "WebGL", "Motion", "E-Commerce", "3D", "Design Systems", "AI", "Strategy"];

/** Wabi-inspired kinetic manifesto with scattered parallax shards. */
export function Manifesto() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>("[data-shard]").forEach((el, i) => {
        gsap.fromTo(
          el,
          { yPercent: i % 2 ? -28 : 28 },
          {
            yPercent: i % 2 ? 28 : -28,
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
      <div className="mx-auto max-w-7xl px-5 py-28 md:px-10 md:py-44">
        <p className="mb-8 font-mono text-[11px] uppercase tracking-[0.3em] text-coral-deep">
          01 — Manifesto
        </p>

        <h2 className="display-serif max-w-5xl text-[11vw] leading-[1.02] text-ink sm:text-[8vw] lg:text-[6.5rem]">
          <SplitText as="span" stagger={0.05}>
            There is beauty
          </SplitText>
          <span className="block">
            <SplitText as="span" stagger={0.05} className="italic text-coral">
              in things built
            </SplitText>
          </span>
          <span className="block text-stroke">
            <SplitText as="span" stagger={0.05}>
              well. We obsess
            </SplitText>
          </span>
          <span className="block">
            <SplitText as="span" stagger={0.05}>
              so you don&apos;t have to.
            </SplitText>
          </span>
        </h2>

        <p className="mt-10 max-w-md text-base leading-relaxed text-muted md:ml-auto md:text-right">
          Design, engineering and motion under one roof. Built by hand, shaped
          by restraint, finished with obsessive detail — because imperfection
          is only beautiful when it&apos;s intentional.
        </p>
      </div>

      {/* scattered shards */}
      {SHARDS.map((s, i) => (
        <div
          key={i}
          data-shard
          className={`pointer-events-none absolute hidden opacity-70 shadow-[0_16px_36px_-16px_rgba(20,20,19,0.35)] blur-[1px] md:block ${s.className}`}
          aria-hidden
        >
          <Image src={s.img} alt="" fill sizes="160px" className="object-cover" />
        </div>
      ))}

      {/* services ticker */}
      <div className="border-t border-hairline bg-surface py-5">
        <Marquee duration={26}>
          {SERVICES.map((s) => (
            <span
              key={s}
              className="mx-6 flex items-center gap-6 display-serif text-2xl font-bold text-ink/70"
            >
              {s}
              <span className="text-coral">✦</span>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
