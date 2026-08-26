"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { Reveal, SplitText } from "@/components/ui/motion";
import { Marquee } from "@/components/ui/marquee";

gsap.registerPlugin(useGSAP);

type Project = {
  title: string;
  category: string;
  year: string;
  img: string;
  tags: string[];
  featured?: boolean;
};

const PROJECTS: Project[] = [
  {
    title: "Aero Dynamics",
    category: "Web Platform · SaaS",
    year: "2026",
    img: "/work/aero.jpg",
    tags: ["UI/UX", "WebGL", "Development"],
    featured: true,
  },
  {
    title: "Kinetiq",
    category: "Brand Identity",
    year: "2026",
    img: "/work/kinetiq.jpg",
    tags: ["Branding", "Art Direction", "3D"],
  },
  {
    title: "Loom",
    category: "E-Commerce",
    year: "2025",
    img: "/work/loom.jpg",
    tags: ["Product", "Interaction", "Development"],
  },
  {
    title: "Vitalis",
    category: "Health Tech",
    year: "2025",
    img: "/work/vitalis.jpg",
    tags: ["Product", "Motion", "AI"],
  },
  {
    title: "NORTHWAVE",
    category: "Campaign",
    year: "2025",
    img: "/work/northwave.jpg",
    tags: ["Campaign", "3D", "Film"],
  },
];

function ProjectCard({ p, index }: { p: Project; index: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!ref.current) return;
      const img = ref.current.querySelector("[data-img]");
      const meta = ref.current.querySelector("[data-meta]");
      const label = ref.current.querySelector("[data-label]");
      const tl = gsap.timeline({ paused: true });
      tl.to(img, { scale: 1.08, duration: 1, ease: "power3.out" }, 0)
        .to(meta, { y: -8, opacity: 1, duration: 0.5, ease: "power2.out" }, 0)
        .fromTo(label, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 0.1);

      const enter = () => tl.play();
      const leave = () => tl.reverse();
      ref.current.addEventListener("mouseenter", enter);
      ref.current.addEventListener("mouseleave", leave);

      // scroll parallax on the artwork
      gsap.fromTo(
        img,
        { yPercent: -7, scale: 1.12 },
        {
          yPercent: 7,
          scale: 1.12,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        },
      );

      return () => {
        ref.current?.removeEventListener("mouseenter", enter);
        ref.current?.removeEventListener("mouseleave", leave);
      };
    },
    { scope: ref },
  );

  return (
    <Reveal delay={(index % 2) * 0.08}>
      <div
        ref={ref}
        data-cursor="view"
        className={`group relative ${p.featured ? "md:col-span-2" : ""}`}
      >
        <a href="#contact" onClick={(e) => e.preventDefault()} className="block" aria-label={`View ${p.title} case study`}>
          <div
            className={`relative overflow-hidden rounded-3xl border border-white/10 bg-coal ${
              p.featured ? "aspect-[16/9] md:aspect-[21/9]" : "aspect-[4/3]"
            }`}
          >
            <Image
              data-img
              src={p.img}
              alt={`${p.title} — ${p.category}`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 will-change-transform"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
            {/* hover label */}
            <div
              data-label
              className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-lime text-ink opacity-0"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M2 14L14 2M14 2H5M14 2V11" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </div>
          </div>

          <div className="mt-4 flex items-start justify-between gap-4">
            <div>
              <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-cream transition-colors duration-300 group-hover:text-lime md:text-3xl">
                {p.title}
              </h3>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.2em] text-fog">
                {p.category} — {p.year}
              </p>
            </div>
            <span className="font-display text-lg font-bold text-white/25">
              {String(index + 1).padStart(2, "0")}
            </span>
          </div>
          <div data-meta className="mt-3 flex flex-wrap gap-2 opacity-70">
            {p.tags.map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-fog"
              >
                {t}
              </span>
            ))}
          </div>
        </a>
      </div>
    </Reveal>
  );
}

export function Work() {
  return (
    <section id="work" className="relative z-[6] bg-ink">
      <div className="mx-auto max-w-7xl px-5 py-28 md:px-10 md:py-40">
        <div className="mb-16 flex flex-col gap-6 md:mb-24 md:flex-row md:items-end md:justify-between">
          <div>
            <Reveal>
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.3em] text-lime">
                01 — Selected Work
              </p>
            </Reveal>
            <h2 className="display-tight text-5xl text-cream sm:text-7xl md:text-8xl">
              <SplitText>Work that</SplitText>
              <span className="block text-stroke">
                <SplitText as="span">works</SplitText>
              </span>
            </h2>
          </div>
          <Reveal delay={0.15}>
            <p className="max-w-xs text-sm leading-relaxed text-fog md:text-right">
              A few projects we&apos;re proud of. Every one shipped on time,
              on budget, and measured. Explore the full archive on request.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-x-8 gap-y-16 md:grid-cols-2">
          {PROJECTS.map((p, i) => (
            <ProjectCard key={p.title} p={p} index={i} />
          ))}
        </div>
      </div>

      {/* awards ticker */}
      <div className="border-y border-white/10 py-5">
        <Marquee duration={24} pauseOnHover>
          {["Awwwards SOTD ×3", "FWA of the Day ×2", "CSSDA Best UI", "Webby Nominee", "Dribbble Team of the Year"].map(
            (a) => (
              <span
                key={a}
                className="mx-6 flex items-center gap-6 font-mono text-xs uppercase tracking-[0.25em] text-fog"
              >
                <span className="text-lime">★</span> {a}
              </span>
            ),
          )}
        </Marquee>
      </div>
    </section>
  );
}
