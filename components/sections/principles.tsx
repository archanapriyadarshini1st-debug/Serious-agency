"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAP } from "@gsap/react";
import { Reveal } from "@/components/ui/motion";

gsap.registerPlugin(useGSAP);

const PRINCIPLES = [
  {
    n: "Ⅰ",
    title: "Clarity",
    wabi: "Hakanasa — transience",
    text: "We let go of what doesn't serve the work. Features, decoration, meetings — if it doesn't move the outcome, it goes. What remains is a thing you can hold.",
    img: "/work/aero.jpg",
    tag: "Kill the noise",
  },
  {
    n: "Ⅱ",
    title: "Honesty",
    wabi: "Fukanseisa — incompleteness",
    text: "We show the cracks. Weekly demos, open staging links, honest timelines. Clients tell us it's the first time an agency showed them the mess behind the magic.",
    img: "/work/mono.jpg",
    tag: "No smoke, no mirrors",
  },
  {
    n: "Ⅲ",
    title: "Space",
    wabi: "Yutori — humble emptiness",
    text: "Whitespace is a feature, not a gap. Restraint is what makes the important thing feel important. Our layouts breathe; your message lands.",
    img: "/work/vitalis.jpg",
    tag: "Let it breathe",
  },
  {
    n: "Ⅳ",
    title: "Craft",
    wabi: "Junbokusa — rustic simplicity",
    text: "Nothing added, nothing hidden. Hand-tuned easing curves, real 3D, honest type. Beauty emerges from raw materials shaped softly by time and care.",
    img: "/work/kinetiq.jpg",
    tag: "Built by hand",
  },
];

/** Wabi-style horizontal-scroll principles gallery (pinned & scrubbed). */
export function Principles() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!trackRef.current) return;
      const track = trackRef.current;
      const getX = () => -(track.scrollWidth - window.innerWidth);

      gsap.to(track, {
        x: getX,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: () => `+=${track.scrollWidth - window.innerWidth}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    },
    { scope: sectionRef },
  );

  return (
    <section id="principles" ref={sectionRef} className="relative overflow-hidden bg-surface">
      <div className="flex h-screen flex-col justify-center">
        <div className="mx-auto flex w-full max-w-7xl items-end justify-between px-5 pb-8 md:px-10">
          <Reveal>
            <div>
              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.3em] text-coral-deep">
                07 — Principles
              </p>
              <h2 className="display-serif text-5xl text-ink sm:text-6xl md:text-7xl">
                Four principles,
                <br />
                <span className="italic text-coral">one obsession</span>
              </h2>
            </div>
          </Reveal>
          <p className="hidden max-w-xs text-right text-sm leading-relaxed text-muted md:block">
            Borrowed from the philosophy of wabi-sabi — imperfection,
            impermanence and quiet beauty — applied to the unglamorous craft
            of shipping great digital work.
          </p>
        </div>

        <div
          ref={trackRef}
          className="flex w-max items-stretch gap-6 pl-5 pr-10 md:pl-10 md:pr-24"
        >
          {PRINCIPLES.map((p, i) => (
            <article
              key={p.title}
              className={`clay relative flex h-[58vh] w-[82vw] shrink-0 flex-col justify-between overflow-hidden rounded-[2rem] p-7 md:h-[62vh] md:w-[44vw] md:p-9 ${
                i === PRINCIPLES.length - 1 ? "md:w-[36vw]" : ""
              }`}
            >
              <div className="flex items-start justify-between">
                <span className="display-serif text-5xl font-bold text-coral md:text-6xl">
                  {p.n}
                </span>
                <span className="rounded-full border border-ink/10 bg-canvas px-4 py-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
                  {p.wabi}
                </span>
              </div>

              <div>
                <h3 className="display-serif text-5xl font-bold text-ink md:text-6xl">
                  {p.title}
                </h3>
                <p className="mt-4 max-w-md text-base leading-relaxed text-body md:text-lg">
                  {p.text}
                </p>
                <p className="mt-6 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] text-coral-deep">
                  <span className="h-px w-6 bg-coral" /> {p.tag}
                </p>
              </div>

              <div className="absolute -bottom-8 -right-8 h-40 w-52 rotate-[-6deg] overflow-hidden rounded-xl border border-ink/10 opacity-80 shadow-[0_20px_44px_-18px_rgba(20,20,19,0.4)]">
                <Image src={p.img} alt="" fill sizes="208px" className="object-cover" />
              </div>
            </article>
          ))}

          {/* end card */}
          <div className="flex h-[58vh] w-[60vw] shrink-0 items-center justify-center rounded-[2rem] bg-ink md:h-[62vh] md:w-[30vw]">
            <p className="display-serif px-8 text-center text-3xl font-bold text-canvas md:text-4xl">
              The fifth principle?
              <br />
              <span className="italic text-coral">Shipping.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
