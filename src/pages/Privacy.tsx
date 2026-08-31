import { Reveal, SectionTag } from "../components/ui";

const SECTIONS = [
  {
    h: "What we collect",
    p: [
      "When you inquire about a project, we collect the details you volunteer: your name, work email, company, and the description of your project. When you browse this site, we collect minimal, anonymous usage metrics — page views and referrers — with no cross-site tracking.",
      "We do not buy contact lists. We do not enrich your data from third-party brokers. We do not track you across other websites.",
    ],
  },
  {
    h: "How we use it",
    p: [
      "Inquiry data is used for exactly one purpose: responding to your inquiry and, if we begin working together, delivering the engagement. Usage metrics are used in aggregate to understand which of our writing is worth writing.",
      "We will never sell, rent, or trade your personal data. It is not a product line for us — it is a liability we hold carefully.",
    ],
  },
  {
    h: "Project data & confidentiality",
    p: [
      "During engagements, we process operational data under a signed mutual NDA and data-processing agreement. Access is scoped to the engineers on your project, logged, and revoked at close.",
      "Where possible we work on synthetic or anonymised data. Production access, when required, is read-scoped, time-boxed, and revoked automatically on delivery.",
    ],
  },
  {
    h: "Retention",
    p: [
      "Inquiry records are kept for 24 months after our last exchange, then deleted. Project data is returned to you or destroyed within 30 days of engagement close, with written confirmation on request.",
    ],
  },
  {
    h: "Your rights",
    p: [
      "You may request a copy, correction, or deletion of your personal data at any time by emailing privacy@automatex.studio. We respond within 30 days, and usually much faster.",
      "If you are in the UK or EU, you retain all rights granted under UK GDPR and GDPR, including the right to lodge a complaint with your supervisory authority.",
    ],
  },
  {
    h: "Changes to this policy",
    p: [
      "We review this policy annually and whenever our practices materially change. Material changes are noted here with a revised date. Last reviewed: January 2026.",
    ],
  },
];

export default function Privacy() {
  return (
    <div className="pt-28 md:pt-36">
      <header className="mx-auto max-w-[1600px] px-5 md:px-10">
        <Reveal><SectionTag index="§" label="Legal" /></Reveal>
        <Reveal delay={0.08}>
          <h1 className="font-display mt-8 text-6xl text-bone md:text-8xl">Privacy Policy</h1>
        </Reveal>
        <Reveal delay={0.14}>
          <p className="mono-label mt-6 text-bone-mute">AutomateX Studio Ltd · Effective January 2026</p>
        </Reveal>
      </header>

      <div className="mx-auto mt-16 grid max-w-[1600px] gap-14 px-5 pb-28 md:px-10 lg:grid-cols-12">
        <nav className="lg:col-span-3" aria-label="Policy sections">
          <div className="lg:sticky lg:top-32">
            <p className="mono-label mb-4 text-bone-mute">Contents</p>
            <ol className="space-y-2">
              {SECTIONS.map((s, i) => (
                <li key={s.h}>
                  <a href={`#pp-${i}`} className="group flex gap-3 text-sm text-bone-dim transition-colors hover:text-red">
                    <span className="mono-label text-red">0{i + 1}</span>
                    <span className="group-hover:underline group-hover:underline-offset-4">{s.h}</span>
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>
        <div className="max-w-2xl lg:col-span-9">
          {SECTIONS.map((s, i) => (
            <Reveal key={s.h} delay={0.03}>
              <section id={`pp-${i}`} className="scroll-mt-32 border-t border-line py-10 first:border-t-0 first:pt-0">
                <h2 className="flex items-baseline gap-4 text-2xl font-bold text-bone">
                  <span className="font-display text-xl text-red">0{i + 1}</span>
                  {s.h}
                </h2>
                {s.p.map((para, j) => (
                  <p key={j} className="mt-4 leading-relaxed text-bone-dim">{para}</p>
                ))}
              </section>
            </Reveal>
          ))}
          <Reveal>
            <p className="mt-10 border-l-2 border-red pl-5 text-bone-dim">
              Questions? Write to <a href="mailto:privacy@automatex.studio" className="text-bone underline decoration-red/60 underline-offset-4">privacy@automatex.studio</a> — a human reads it.
            </p>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
