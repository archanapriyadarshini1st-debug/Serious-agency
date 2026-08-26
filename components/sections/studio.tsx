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
    <section id="studio" ref={sectionRef} className="relative bg-surface">
      {/* warm ambient glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
        <div className="absolute -left-40 top-1/3 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,rgba(204,120,92,0.14),transparent_65%)]" />
        <div className="absolute -right-40 bottom-0 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(93,184,166,0.14),transparent_65%)]" />
      </div>

      <div className="mx-auto max-w-7xl px-5 py-28 md:px-10 md:py-36">
        <Reveal>
          <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.3em] text-coral-deep">
            04 — The Studio
          </p>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
          {/* sticky rail */}
          <div className="lg:sticky lg:top-1/3 lg:self-start">
            <Reveal>
              <h2 className="display-serif text-6xl text-ink sm:text-6xl md:text-7xl">
                Half studio,
                <br />
                <span className="italic text-coral-deep">half lab</span>
              </h2>
              <p className="mt-6 max-w-sm text-base leading-relaxed text-body">
                11 humans. 4 time zones. One rule: never ship something we
                wouldn&apos;t put on our own site.
              </p>
            </Reveal>

            <div className="mt-12 hidden grid-cols-3 gap-6 lg:grid">
              {["2019", "68", "9"].map((n, i) => (
                <div key={n} className="border-l border-ink/10 pl-4">
                  <p
                    data-count
                    style={{ opacity: i === 0 ? 1 : 0.25 }}
                    className="display-serif text-4xl font-bold text-ink transition-opacity duration-300"
                  >
                    {n}
                  </p>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                    {["Founded", "Projects shipped", "Design awards"][i]}
                  </p>
                </div>
              ))}
            </div>

            {/* mascot cameo */}
            <Reveal delay={0.2}>
              <div
                data-cursor="hover"
                className="group mt-14 flex max-w-sm items-center gap-5 rounded-3xl border border-ink/5 bg-canvas p-5 shadow-[0_16px_40px_-16px_rgba(101,89,73,0.25)] transition-shadow duration-500 hover:shadow-[0_20px_48px_-16px_rgba(101,89,73,0.4)]"
              >
                <div className="mascot-blob relative grid h-20 w-20 shrink-0 place-items-center">
                  <span className="mascot-eye" />
                  <span className="mascot-eye" />
                  <span className="mascot-smile" />
                </div>
                <div>
                  <p className="display-serif text-lg font-bold text-ink">
                    Meet Blip<span className="text-coral-deep">™</span>
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-muted">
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
                      <span className="pointer-events-none absolute -left-2 -top-14 select-none display-serif text-[10rem] font-bold leading-none text-coral/15 md:text-[14rem]">
                        “
                      </span>
                    )}
                    <span
                      className={`mb-5 inline-block rounded-full border px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.25em] ${
                        i === 0
                          ? "border-coral/30 bg-canvas text-coral-deep"
                          : "border-teal/30 bg-canvas text-teal"
                      }`}
                    >
                      {p.kicker}
                    </span>
                    <p className="display-serif max-w-2xl text-4xl text-ink sm:text-5xl md:text-[3.4rem] md:leading-[1.05]">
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
