"use client";

import { useEffect, useState } from "react";
import { Reveal, SplitText } from "@/components/ui/motion";
import { Magnetic } from "@/components/ui/magnetic";
import { Marquee } from "@/components/ui/marquee";
import { useLenis } from "@/lib/lenis";

function LocalTime() {
  const [time, setTime] = useState("--:--:--");

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "America/Los_Angeles",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return <span className="tabular-nums">{time}</span>;
}

const FOOTER_LINKS = {
  Menu: [
    { label: "Work", href: "#work" },
    { label: "Capabilities", href: "#capabilities" },
    { label: "Principles", href: "#principles" },
    { label: "Process", href: "#process" },
    { label: "FAQ", href: "#faq" },
  ],
  Socials: [
    { label: "Instagram", href: "#" },
    { label: "Dribbble", href: "#" },
    { label: "Awwwards", href: "#" },
    { label: "LinkedIn", href: "#" },
  ],
  Contact: [
    { label: "hello@serious.studio", href: "mailto:hello@serious.studio" },
    { label: "+1 (415) 555-0199", href: "tel:+14155550199" },
    { label: "Los Angeles / Remote", href: "#" },
  ],
};

export function Contact() {
  const { scrollTo } = useLenis();

  return (
    <section id="contact" className="relative overflow-hidden bg-canvas">
      {/* coral CTA band */}
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0" aria-hidden>
          <div className="absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(250,249,245,0.2),transparent_65%)]" />
          <div className="absolute -bottom-40 -left-40 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(232,165,90,0.25),transparent_65%)]" />
        </div>

        <div className="relative mx-auto max-w-7xl px-5 pt-28 md:px-10 md:pt-40">
          <div className="grid gap-14 pb-24 lg:grid-cols-[1.6fr_1fr] lg:items-center lg:pb-36">
            <div>
              <Reveal>
                <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.3em] text-canvas/70">
                  08 — Contact
                </p>
              </Reveal>
              <h2 className="display-serif text-[13vw] text-ink sm:text-[10vw] lg:text-[7.5rem]">
                <SplitText>Let&apos;s make</SplitText>
                <span className="block italic text-canvas">
                  <SplitText as="span">something</SplitText>
                </span>
                <span className="block text-ink/60">
                  <SplitText as="span">serious</SplitText>
                </span>
              </h2>
              <Reveal delay={0.2}>
                <p className="mt-8 max-w-md text-base leading-relaxed text-body md:text-lg">
                  Tell us what you&apos;re building — or what needs rebuilding.
                  We reply within 24 hours, with a real human, probably named
                  Alex.
                </p>
              </Reveal>
            </div>

            <div className="flex flex-col items-start gap-8 lg:items-center">
              <Magnetic strength={0.4}>
                <a
                  href="mailto:hello@serious.studio"
                  className="group relative flex h-48 w-48 items-center justify-center md:h-56 md:w-56"
                  aria-label="Email Serious Studio"
                >
                  <svg
                    viewBox="0 0 200 200"
                    className="rotate-slow absolute inset-0 h-full w-full text-ink/70"
                    aria-hidden
                  >
                    <defs>
                      <path
                        id="ring"
                        d="M 100,100 m -74,0 a 74,74 0 1,1 148,0 a 74,74 0 1,1 -148,0"
                      />
                    </defs>
                    <text className="fill-current font-mono text-[13px] uppercase tracking-[0.4em]">
                      <textPath href="#ring">
                        start a project — start a project — start a project
                      </textPath>
                    </text>
                  </svg>
                  <span className="clay-orb absolute inset-4 rounded-full transition-transform duration-700 group-hover:rotate-45" />
                  <span className="relative grid h-24 w-24 place-items-center rounded-full bg-ink text-canvas transition-transform duration-500 group-hover:scale-110 md:h-28 md:w-28">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M5 12h14m0 0-6-6m6 6-6 6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </a>
              </Magnetic>
              <p className="text-center font-mono text-[11px] uppercase tracking-[0.25em] text-body/80">
                Average response time: <span className="text-coral-deep">3h 42m</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* dark umber footer — Anthropic surface-dark */}
      <footer className="relative border-t border-ink/10 bg-dark text-on-dark">
        <div className="mx-auto max-w-7xl px-5 md:px-10">
          <div className="flex flex-col gap-10 py-14 md:flex-row md:justify-between">
            <div className="flex flex-col gap-8 sm:flex-row sm:gap-20">
              {Object.entries(FOOTER_LINKS).map(([group, links]) => (
                <div key={group}>
                  <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.3em] text-on-dark-soft">
                    {group}
                  </p>
                  <ul className="space-y-2.5">
                    {links.map((l) => (
                      <li key={l.label}>
                        <a
                          href={l.href}
                          onClick={(e) => {
                            if (l.href.startsWith("#")) {
                              e.preventDefault();
                              scrollTo(l.href, -8);
                            }
                          }}
                          className="group inline-flex items-center gap-2 text-sm text-on-dark/85 transition-colors duration-300 hover:text-amber"
                        >
                          <span className="h-px w-0 bg-amber transition-[width,color] duration-300 group-hover:w-4" />
                          {l.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="flex flex-col justify-between gap-8 md:items-end">
              <div className="font-mono text-[11px] uppercase leading-loose tracking-[0.2em] text-on-dark-soft">
                <p>Serious Studio</p>
                <p>
                  LA time — <LocalTime />
                </p>
                <p className="text-teal">Open for Q3 2026</p>
              </div>
              <button
                onClick={() => scrollTo("#hero")}
                className="group flex items-center gap-3 self-start font-mono text-[11px] uppercase tracking-[0.25em] text-on-dark md:self-end"
              >
                Back to top
                <span className="grid h-10 w-10 place-items-center rounded-full border border-on-dark/20 transition-colors duration-300 group-hover:border-amber group-hover:bg-amber group-hover:text-dark">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="rotate-90">
                    <path d="M1 11L11 1M11 1H3M11 1V9" stroke="currentColor" strokeWidth="1.2" />
                  </svg>
                </span>
              </button>
            </div>
          </div>

          <div className="flex flex-col gap-3 border-t border-on-dark/10 pt-6 pb-4 font-mono text-[10px] uppercase tracking-[0.2em] text-on-dark-soft/70 md:flex-row md:items-center md:justify-between">
            <p>© 2026 Serious Studio. All rights reserved.</p>
            <p>
              Built with Next.js, Motion, GSAP, Three.js & Lenis — and too much
              coffee.
            </p>
          </div>
        </div>

        {/* giant word marquee */}
        <div className="relative border-t border-on-dark/10 py-2">
          <Marquee duration={38} pauseOnHover>
            {[0, 1].map((k) => (
              <span
                key={k}
                className="mx-8 display-serif text-[18vw] font-bold uppercase leading-none text-stroke-dark"
              >
                Serious®
              </span>
            ))}
          </Marquee>
        </div>
      </footer>
    </section>
  );
}
