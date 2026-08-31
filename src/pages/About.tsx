import { useRouter } from "../lib/router";
import { Reveal, SectionTag, Marquee, Magnetic, PrimaryButton } from "../components/ui";
import { PRINCIPLES, TEAM, TECH, SERVICES } from "../lib/data";

function Bust({ tone }: { tone: string }) {
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden>
      <rect width="200" height="200" fill="#eef4ff" />
      <circle cx="100" cy="170" r="90" fill="#b7cdff" opacity="0.4" />
      <circle cx="100" cy="78" r="34" fill={tone} />
      <path d="M 40 200 Q 45 128 100 128 Q 155 128 160 200 Z" fill={tone} />
      <rect x="0" y="186" width="200" height="14" fill="#081c57" />
    </svg>
  );
}

const TONES = ["#0a2e8f", "#1246e5", "#081c57", "#3e7bfa", "#0a3aa8", "#5e8cff"];

export default function About() {
  const { navigate } = useRouter();
  return (
    <div className="pt-28 md:pt-36">
      <header className="mx-auto max-w-[1600px] px-5 md:px-10">
        <Reveal><SectionTag index="A" label="About the studio" /></Reveal>
        <Reveal delay={0.08}>
          <h1 className="font-display mt-8 max-w-5xl text-[12vw] leading-[0.92] text-bone md:text-[7vw]">
            We treat your operations like a <span className="text-red">product.</span>
          </h1>
        </Reveal>
      </header>

      {/* story */}
      <section className="mx-auto mt-20 grid max-w-[1600px] gap-14 px-5 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Reveal>
            <p className="text-xl leading-relaxed text-bone-dim md:text-2xl">
              <span className="font-display float-left mr-4 mt-1 text-7xl leading-none text-red">A</span>
              utomateX started in 2019 with a frustrating observation: brilliant people, doing
              brilliant work, buried under keystrokes. Founders forwarding invoices. Analysts
              copy-pasting between tabs. Surgeons' teams re-typing what a machine could read.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 text-lg leading-relaxed text-bone-dim">
              We're a compact studio of systems designers, agent engineers and former operators.
              Small on purpose — every engagement is staffed by people who've built these systems
              before, never handed down a chain. We've deployed over 140 automations across nine
              industries, and we still measure ourselves the same way we did on project one:
              hours returned, errors removed, and whether the team actually trusts what we shipped.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <blockquote className="mt-12 border-l-2 border-red pl-6 md:pl-8">
              <p className="font-display text-3xl leading-snug text-bone md:text-4xl">
                "The best automation is the one nobody notices — until the day it isn't there."
              </p>
              <cite className="mono-label mt-4 block not-italic text-bone-mute">— Mara Okafor, Founder</cite>
            </blockquote>
          </Reveal>
        </div>
        <div className="lg:col-span-5">
          <Reveal delay={0.12}>
            <div className="border border-line bg-coal p-8">
              <p className="mono-label mb-6 text-red">The studio, in numbers</p>
              {[
                ["2019", "Founded in London"],
                ["23", "Engineers & designers"],
                ["140+", "Systems in production"],
                ["9", "Industries served"],
                ["0", "Clients left mid-build"],
              ].map(([v, l]) => (
                <div key={l} className="flex items-baseline justify-between border-t border-line py-4 first:border-t-0">
                  <span className="font-display text-3xl text-bone">{v}</span>
                  <span className="mono-label text-bone-mute">{l}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* principles */}
      <section className="mt-28 border-t border-line bg-coal py-24 md:py-32">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <Reveal><SectionTag index="P" label="Principles" /></Reveal>
          <div className="mt-12 grid gap-x-16 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {PRINCIPLES.map((p, i) => (
              <Reveal key={p.n} delay={i * 0.06}>
                <div className="group border-t border-line pt-6">
                  <div className="flex items-baseline justify-between">
                    <h3 className="text-xl font-bold text-bone transition-transform duration-400 group-hover:translate-x-2">{p.t}</h3>
                    <span className="font-display text-2xl text-red">{p.n}</span>
                  </div>
                  <p className="mt-3 leading-relaxed text-bone-dim">{p.c}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* capabilities recap */}
      <section className="mx-auto max-w-[1600px] px-5 py-24 md:px-10 md:py-32">
        <Reveal><SectionTag index="C" label="Capabilities" /></Reveal>
        <div className="mt-10 grid gap-x-16 md:grid-cols-2">
          {SERVICES.map((s) => (
            <Reveal key={s.id} delay={0.04}>
              <button onClick={() => navigate("/services")} className="group flex w-full items-baseline gap-5 border-t border-line py-5 text-left">
                <span className="mono-label text-red">{s.index}</span>
                <span className="font-display text-2xl text-bone transition-colors group-hover:text-red md:text-3xl">{s.title}</span>
                <svg className="ml-auto h-4 w-4 text-bone-mute transition-all group-hover:translate-x-1 group-hover:text-red" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M2 8h12M9 3l5 5-5 5" />
                </svg>
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* team */}
      <section className="border-t border-line py-24 md:py-32">
        <div className="mx-auto max-w-[1600px] px-5 md:px-10">
          <Reveal><SectionTag index="T" label="The people" /></Reveal>
          <Reveal delay={0.08}>
            <h2 className="font-display mt-8 text-5xl text-bone md:text-6xl">Operators, not observers.</h2>
          </Reveal>
          <div className="mt-14 grid grid-cols-2 gap-px bg-line md:grid-cols-3">
            {TEAM.map((t, i) => (
              <Reveal key={t.name} delay={i * 0.05}>
                <figure className="group bg-ink">
                  <div className="overflow-hidden">
                    <div className="transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105">
                      <Bust tone={TONES[i % TONES.length]} />
                    </div>
                  </div>
                  <figcaption className="p-5">
                    <p className="font-bold text-bone">{t.name}</p>
                    <p className="mono-label mt-1 text-bone-mute">{t.role}</p>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* technology */}
      <Marquee items={TECH} slow className="bg-ink" />
      <section className="mx-auto max-w-[1600px] px-5 py-24 md:px-10">
        <Reveal>
          <p className="max-w-2xl text-lg leading-relaxed text-bone-dim">
            We're deliberately polyglot. The right tool is the one your team can own after we leave —
            from managed platforms like n8n and Make to fully custom Temporal pipelines and fine-tuned
            models running in your own cloud.
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <div className="mt-12">
            <Magnetic><PrimaryButton onClick={() => navigate("/contact")}>Work with us</PrimaryButton></Magnetic>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
