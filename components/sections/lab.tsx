"use client";

import { LabCanvas } from "@/components/three/LabCanvas";
import { Reveal, SplitText } from "@/components/ui/motion";
import { SpotlightCard } from "@/components/reactbits/spotlight";

const FEATURES = [
  {
    title: "60fps, always",
    text: "Real-time scenes tuned for mid-range phones. If it drops a frame, it doesn't ship.",
  },
  {
    title: "Scroll & mouse react",
    text: "The scene below responds to your cursor and scrolls with you. Try it on this page.",
  },
  {
    title: "Shaders, not shortcuts",
    text: "Custom GLSL, distortion materials and contact shadows — the hard way, because it looks better.",
  },
];

export function Lab() {
  return (
    <section id="lab" className="relative border-t border-hairline bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-28 md:px-10 md:py-40">
        <div className="mb-14 grid gap-8 md:mb-20 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <div>
            <Reveal>
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.3em] text-coral-deep">
                03 — The Lab
              </p>
            </Reveal>
            <h2 className="display-serif text-6xl text-ink sm:text-7xl md:text-8xl">
              <SplitText>We play,</SplitText>
              <span className="block italic text-coral">
                <SplitText as="span">so you win</SplitText>
              </span>
            </h2>
          </div>
          <Reveal delay={0.15}>
            <p className="max-w-md text-base leading-relaxed text-body md:text-lg">
              This is the part of the studio where prototypes get weird —
              WebGL experiments, motion studies and shader sketches that
              become the secret sauce on your site.
            </p>
          </Reveal>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {/* 3D showcase */}
          <Reveal className="lg:col-span-2" delay={0.05}>
            <div
              data-cursor="hover"
              className="clay relative h-[26rem] overflow-hidden rounded-[2rem] md:h-[32rem]"
            >
              <LabCanvas />
              <div className="pointer-events-none absolute bottom-5 left-5 rounded-full border border-ink/10 bg-canvas/85 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.25em] text-muted backdrop-blur">
                Move your cursor — it follows
              </div>
            </div>
          </Reveal>

          {/* feature stack */}
          <div className="flex flex-col gap-5">
            {FEATURES.map((f, i) => (
              <Reveal key={f.title} delay={0.15 + i * 0.1} className="flex-1">
                <SpotlightCard
                  data-cursor="hover"
                  className="clay h-full rounded-[2rem] p-7"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-coral-deep">
                    {String(i + 1).padStart(2, "0")}
                  </p>
                  <h3 className="display-serif mt-4 text-3xl font-bold text-ink">
                    {f.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {f.text}
                  </p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
