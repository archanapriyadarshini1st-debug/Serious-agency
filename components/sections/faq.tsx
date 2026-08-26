"use client";

import { Reveal, SplitText } from "@/components/ui/motion";
import { Accordion, type AccordionItem } from "@/components/reactbits/accordion";

const ITEMS: AccordionItem[] = [
  {
    q: "How much does a project cost?",
    a: "Brand sites typically start at $25k, full products at $60k+. Every project gets a fixed quote after the discovery sprint — no hourly billing, no surprise invoices, ever.",
  },
  {
    q: "How long does it take?",
    a: "A brand or marketing site ships in 6–10 weeks. Larger platforms run 10–16. We demo every Friday so you always know exactly where things stand.",
  },
  {
    q: "Do you work with existing teams?",
    a: "Constantly. We embed with in-house designers and engineers, augment agencies, or run fully standalone. The process adapts — the quality bar doesn't.",
  },
  {
    q: "Who owns the work?",
    a: "You do — code, design files, fonts, everything. We deliver documented repositories and design systems so you're never held hostage.",
  },
  {
    q: "What's your availability?",
    a: "We take on 4–6 projects per quarter to keep quality high. Q3 2026 has two slots left. Retainers get priority, always.",
  },
];

export function Faq() {
  return (
    <section id="faq" className="relative border-t border-hairline bg-canvas">
      <div className="mx-auto max-w-7xl px-5 py-24 md:px-10 md:py-36">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <Reveal>
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.3em] text-coral-deep">
                07 — FAQ
              </p>
            </Reveal>
            <h2 className="display-serif text-6xl text-ink sm:text-7xl">
              <SplitText>Questions,</SplitText>
              <span className="block italic text-coral">
                <SplitText as="span">answered</SplitText>
              </span>
            </h2>
            <Reveal delay={0.2}>
              <p className="mt-6 max-w-sm text-base leading-relaxed text-muted">
                The things founders ask us most. Anything else — just email.
                A real human replies within 24 hours.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.1}>
            <Accordion items={ITEMS} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
