"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { Reveal } from "@/components/ui/motion";

gsap.registerPlugin(useGSAP);

const PARAGRAPHS = [
  {
    kicker: "The thesis",
    text: "Most agency sites feel like everyone else's. So we built the opposite — a studio that treats the browser like a canvas and the brand like a character.",
  },
  {
    kicker: "The craft",
    text: "We are designers who code and engineers who care about kerning. Prototype, test, obsess, repeat. Everything we ship is measured against outcomes, not applause.",
  },
  {
    kicker: "The speed",
    text: "Award-site quality without the agency bloat. Small senior team, weekly demos, zero handoffs. We move fast because boring is expensive.",
  },
  {
    kicker: "The promise",
    text: "If it doesn't make your brand more serious — more memorable, more ownable, more fruitful — we won't ship it. That's the whole bar.",
  },
];

export function Studio() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordsRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const blocks = gsap.utils.toArray<HTMLElement>("[data-para]");
      const counters = gsap.utils.toArray<HTMLElement>("[data-count]");
      if (!blocks.length || !counters.length) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wordsRef.current,
          start: "top 70%",
          end: "+=150%",
          scrub: 0.6,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const idx = Math.min(
              counters.length - 1,
              Math.floor(self.progress * counters.length),
            );
            counters.forEach((c, j) => {
              c.style.opacity = j === idx ? "1" : "0.25";
            });
          },
        },
      });

      blocks.forEach((block, i) => {
        if (i === 0) return;
        tl.fromTo(
          block,
          { autoAlpha: 0, y: 70, filter: "blur(8px)" },
          { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 1 },
          (i - 1) * 1.0,
        );
        if (i < blocks.length - 1) {
          tl.to(
            block,
            { autoAlpha: 0, y: -70, filter: "blur(8px)", duration: 0.8 },
            (i - 1) * 1.0 + 1.1,
          );
        }
      });
      tl.set(blocks[blocks.length - 1], { clearProps: "filter" });
    },
    { scope: sectionRef },
  );

  return (
    <section id="studio" ref={sectionRef} className="relative bg-coal">
      {/* ambient glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div className="absolute -left-40 top-1/3 h-[34rem] w-[34rem] rounded-full bg-lime/10 blur-[120px]" />
        <div className="absolute -right-40 bottom-0 h-[28rem] w-[28rem] rounded-full bg-blush/10 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl px-5 py-28 md:px-10 md:py-36">
        <Reveal>
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.3em] text-lime">
            02 — The Studio
          </p>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          {/* sticky rail */}
          <div className="lg:sticky lg:top-1/3 lg:self-start">
            <Reveal>
              <h2 className="display-tight text-5xl text-cream sm:text-6xl md:text-7xl">
                Half studio
                <br />
                <span className="text-lime">half lab</span>
              </h2>
              <p className="mt-6 max-w-sm text-base leading-relaxed text-fog">
                11 humans. 4 time zones. One rule: never ship something we
                wouldn&apos;t put on our own site.
              </p>
            </Reveal>

            <div className="mt-12 hidden grid-cols-3 gap-6 lg:grid">
              {["2019", "68", "9"].map((n, i) => (
                <div key={n} className="border-l border-white/10 pl-4">
                  <p
                    data-count
                    style={{ opacity: i === 0 ? 1 : 0.25 }}
                    className="font-display text-4xl font-extrabold text-cream transition-opacity duration-300"
                  >
                    {n}
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-fog">
                    {["Founded", "Projects shipped", "Design awards"][i]}
                  </p>
                </div>
              ))}
            </div>

            {/* mascot cameo */}
            <Reveal delay={0.2}>
              <div
                data-cursor="hover"
                className="group mt-14 flex max-w-sm items-center gap-5 rounded-3xl border border-white/10 bg-white/[0.03] p-5 transition-colors duration-500 hover:border-lime/40"
              >
                <div className="mascot-blob relative grid h-20 w-20 shrink-0 place-items-center">
                  <span className="mascot-eye" />
                  <span className="mascot-eye" />
                  <span className="mascot-smile" />
                </div>
                <div>
                  <p className="font-display text-sm font-extrabold uppercase tracking-tight text-cream">
                    Meet Blip<span className="text-lime">™</span>
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-fog">
                    Our studio mascot. He watches the cursor, blinks on a timer,
                    and judges every pixel we ship.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          {/* scrubbed manifesto */}
          <div className="relative">
            <div
              ref={wordsRef}
              className="flex min-h-[70vh] flex-col justify-center py-10 lg:min-h-[80vh]"
            >
              <div className="relative">
                {PARAGRAPHS.map((p, i) => (
                  <div
                    key={p.kicker}
                    data-para
                    className={i === 0 ? "relative" : "absolute inset-0"}
                  >
                    {i === 0 && (
                      <span className="pointer-events-none absolute -left-2 -top-8 select-none font-display text-[9rem] font-extrabold leading-none text-lime/10 md:text-[13rem]">
                        “
                      </span>
                    )}
                    <span
                      className={`mb-5 inline-block rounded-full border px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.25em] ${
                        i === 0
                          ? "border-lime/30 text-lime"
                          : "border-blush/30 text-blush"
                      }`}
                    >
                      {p.kicker}
                    </span>
                    <p className="display-tight max-w-2xl text-3xl text-cream sm:text-4xl md:text-5xl">
                      {p.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
