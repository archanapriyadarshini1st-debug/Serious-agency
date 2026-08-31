import { useEffect, useRef, useState } from "react";
import { useRouter } from "../lib/router";
import { Reveal, PrimaryButton, Magnetic, SectionTag } from "../components/ui";
import SilhouetteScene from "../components/SilhouetteScene";
import { SERVICES } from "../lib/data";

export default function Services() {
  const { navigate } = useRouter();
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const idx = Number((e.target as HTMLElement).dataset.idx);
            setActive(idx);
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    refs.current.forEach((r) => r && obs.observe(r));
    return () => obs.disconnect();
  }, []);

  return (
    <div className="pt-28 md:pt-36">
      {/* header */}
      <header className="mx-auto max-w-[1600px] px-5 md:px-10">
        <Reveal><SectionTag index="S" label="Services" /></Reveal>
        <Reveal delay={0.08}>
          <h1 className="font-display mt-8 text-[14vw] leading-[0.9] text-bone md:text-[8vw]">
            Six ways we<br />remove <span className="text-red">busywork.</span>
          </h1>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-bone-dim">
            Each engagement is scoped around a measurable outcome — hours returned, errors removed,
            cycle time collapsed. These are the six disciplines we practice to get there.
          </p>
        </Reveal>
      </header>

      <div className="relative mt-20">
        {/* sticky rail */}
        <aside className="fixed left-10 top-1/2 z-30 hidden -translate-y-1/2 flex-col gap-3 xl:flex" aria-label="Services index">
          {SERVICES.map((s, i) => (
            <button
              key={s.id}
              onClick={() => refs.current[i]?.scrollIntoView({ behavior: "smooth", block: "center" })}
              className="group flex items-center gap-3"
            >
              <span className={`h-px transition-all duration-500 ${active === i ? "w-10 bg-red" : "w-4 bg-bone-mute group-hover:w-8 group-hover:bg-bone-dim"}`} />
              <span className={`mono-label transition-colors duration-300 ${active === i ? "text-red" : "text-bone-mute group-hover:text-bone-dim"}`}>
                {s.index}
              </span>
            </button>
          ))}
        </aside>

        {SERVICES.map((s, i) => {
          const flip = i % 2 === 1;
          return (
            <section
              key={s.id}
              data-idx={i}
              ref={(el) => { refs.current[i] = el; }}
              className="border-t border-line py-20 first:border-t-0 md:py-28"
            >
              <div className={`mx-auto grid max-w-[1600px] items-center gap-12 px-5 md:px-10 lg:grid-cols-2 lg:gap-20 ${flip ? "" : ""}`}>
                {/* text */}
                <div className={flip ? "lg:order-2" : ""}>
                  <Reveal>
                    <div className="flex items-baseline gap-5">
                      <span className="font-display text-6xl text-red md:text-8xl">{s.index}</span>
                      <h2 className="font-display text-4xl text-bone md:text-6xl">{s.title}</h2>
                    </div>
                    <p className="mono-label mt-4 text-ember">{s.tagline}</p>
                  </Reveal>
                  <Reveal delay={0.08}>
                    <p className="mt-7 max-w-xl text-lg leading-relaxed text-bone-dim">{s.description}</p>
                  </Reveal>
                  <Reveal delay={0.14}>
                    <ul className="mt-8 space-y-3">
                      {s.capabilities.map((c) => (
                        <li key={c} className="flex items-start gap-3 text-bone-dim">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-red" aria-hidden />
                          {c}
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                  <Reveal delay={0.2}>
                    <div className="mt-8 border-l-2 border-red pl-5">
                      <p className="mono-label mb-1 text-bone-mute">Expected impact</p>
                      <p className="text-bone">{s.impact}</p>
                    </div>
                  </Reveal>
                  <Reveal delay={0.26}>
                    <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2">
                      <span className="mono-label text-bone-mute">Arc</span>
                      {["Discover", "Design", "Automate", "Deploy", "Optimize"].map((step, k) => (
                        <span key={step} className="flex items-center gap-3">
                          <span className="mono-label text-bone-dim">{step}</span>
                          {k < 4 && <span className="text-red" aria-hidden>→</span>}
                        </span>
                      ))}
                      <span className="mono-label ml-2 text-ember">· 4–10 wks</span>
                    </div>
                  </Reveal>
                </div>

                {/* visual */}
                <div className={flip ? "lg:order-1" : ""}>
                  <Reveal delay={0.1} y={72}>
                    <div className="overflow-hidden">
                      <SilhouetteScene variant={s.scene} className="h-72 transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.06] md:h-96" />
                    </div>
                  </Reveal>
                  <Reveal delay={0.18}>
                    <div className="mt-5 flex flex-wrap gap-2">
                      {s.applications.map((a) => (
                        <span key={a} className="mono-label border border-line px-3 py-2 text-bone-dim transition-colors duration-300 hover:border-red hover:text-bone">
                          {a}
                        </span>
                      ))}
                    </div>
                    <div className="mt-8">
                      <Magnetic strength={0.25}>
                        <PrimaryButton onClick={() => navigate("/contact")}>Scope this service</PrimaryButton>
                      </Magnetic>
                    </div>
                  </Reveal>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* closing CTA */}
      <section className="border-t border-line bg-coal py-24 text-center md:py-32">
        <div className="mx-auto max-w-3xl px-5">
          <Reveal>
            <h2 className="font-display text-5xl text-bone md:text-6xl">
              Not sure which one <span className="text-red">you need?</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 text-bone-dim">
              That's what the discovery call is for. Thirty minutes, your most painful process on the table,
              and an honest read on whether automation earns its keep.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <div className="mt-10 flex justify-center">
              <Magnetic><PrimaryButton onClick={() => navigate("/contact")}>Book a Demo</PrimaryButton></Magnetic>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
