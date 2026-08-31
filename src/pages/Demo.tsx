import { useRef, useState } from "react";
import gsap from "gsap";
import { useRouter } from "../lib/router";
import { Reveal, SectionTag, Magnetic, PrimaryButton, Counter, prefersReduced } from "../components/ui";

const NODES = ["Input", "Parse", "Decide", "Act", "Result"];

type Scenario = {
  id: string;
  name: string;
  subs: string[];
  logs: string[];
  result: string;
};

const SCENARIOS: Scenario[] = [
  {
    id: "leads",
    name: "Lead Qualification",
    subs: ["Inbound email", "Extract intent & firmographics", "Score vs. ICP", "Route to rep or nurture", "CRM updated"],
    logs: [
      "▸ inbound: j.keller@northfab.com — 'We're drowning in manual quotes…'",
      "▸ extracted: intent=automation, industry=mfg, size=240, urgency=high",
      "▸ icp score: 86/100 — above threshold (75)",
      "▸ action: created opp, assigned to AE-04, drafted reply",
      "✓ CRM synced. Rep notified in Slack. 0 human touches.",
    ],
    result: "Qualified, routed and answered in 41 seconds. A rep would have taken 6 hours.",
  },
  {
    id: "docs",
    name: "Document Processing",
    subs: ["PDF received", "OCR + field extraction", "Validate vs. policy", "Write to system of record", "Exception queue"],
    logs: [
      "▸ received: insurance_cert_2291.pdf (14 pages)",
      "▸ extracted 38 fields — confidence 0.97 avg",
      "▸ validation: coverage dates ✓ · limits ✓ · clause 7 missing",
      "▸ action: record created; clause 7 flagged for review",
      "✓ 1 human touch, only where judgment was required.",
    ],
    result: "14 pages to structured data in 9 seconds — with the one real exception surfaced, not buried.",
  },
  {
    id: "invoice",
    name: "Invoice Triage",
    subs: ["Invoice arrives", "Line-item parsing", "Match PO + contract", "Approve or hold", "Payment scheduled"],
    logs: [
      "▸ invoice #8841 from vendor V-112 — €12,480",
      "▸ parsed 9 line items; matched 8 to PO-2291",
      "▸ decision: 1 line over contract rate (+4.2%) → hold",
      "▸ action: 8 lines approved; dispute draft sent to vendor",
      "✓ Payment scheduled for the clean portion. Dispute logged.",
    ],
    result: "Partial approval in under a minute — the overcharge caught before it became a cost line.",
  },
];

function Pipeline() {
  const [scIdx, setScIdx] = useState(0);
  const [running, setRunning] = useState(false);
  const [active, setActive] = useState<number[]>([]);
  const [logs, setLogs] = useState<string[]>([]);
  const [result, setResult] = useState<string | null>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tokenRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);

  const sc = SCENARIOS[scIdx];

  const switchScenario = (i: number) => {
    tlRef.current?.kill();
    setScIdx(i);
    setActive([]);
    setLogs([]);
    setResult(null);
    setRunning(false);
    if (tokenRef.current) gsap.set(tokenRef.current, { opacity: 0 });
  };

  const run = () => {
    if (running) return;
    const track = trackRef.current;
    const token = tokenRef.current;
    if (!track || !token) return;

    setActive([]);
    setLogs([]);
    setResult(null);
    setRunning(true);

    if (prefersReduced()) {
      sc.logs.forEach((l, i) => setTimeout(() => {
        setLogs((p) => [...p, l]);
        setActive((p) => [...p, i]);
      }, i * 220));
      setTimeout(() => { setResult(sc.result); setRunning(false); }, sc.logs.length * 220 + 200);
      return;
    }

    const centers = nodeRefs.current.map((n) => (n ? n.offsetLeft + n.offsetWidth / 2 : 0));
    gsap.set(token, { left: centers[0], opacity: 1, scale: 1 });

    const tl = gsap.timeline({
      onComplete: () => {
        setResult(sc.result);
        setRunning(false);
      },
    });
    tlRef.current = tl;

    sc.logs.forEach((log, i) => {
      tl.call(() => setActive((p) => [...p, i]));
      tl.call(() => setLogs((p) => [...p, log]), undefined, "+=0.15");
      if (i < sc.logs.length - 1) {
        tl.to(token, { left: centers[i + 1], duration: 0.55, ease: "power2.inOut" }, "+=0.5");
      }
    });
  };

  return (
    <div className="border border-line bg-coal">
      {/* tabs */}
      <div className="flex flex-wrap gap-2 border-b border-line p-4" role="tablist" aria-label="Demo scenarios">
        {SCENARIOS.map((s, i) => (
          <button
            key={s.id}
            role="tab"
            aria-selected={scIdx === i}
            onClick={() => switchScenario(i)}
            className={`mono-label px-4 py-2.5 transition-all duration-300 ${
              scIdx === i ? "bg-red text-ink" : "text-bone-dim hover:bg-soot hover:text-bone"
            }`}
          >
            {s.name}
          </button>
        ))}
      </div>

      {/* nodes */}
      <div ref={trackRef} className="relative px-6 pb-4 pt-12 md:px-10">
        <div
          ref={tokenRef}
          className="absolute top-[34px] z-10 h-4 w-4 -translate-x-1/2 bg-red opacity-0 shadow-[0_0_18px_rgba(18,70,229,0.55)]"
          aria-hidden
        />
        <div className="flex items-start justify-between gap-1">
          {NODES.map((n, i) => (
            <div key={n} className="flex flex-1 flex-col items-center gap-3" ref={(el) => { nodeRefs.current[i] = el; }}>
              <div
                className={`flex h-10 w-10 items-center justify-center border transition-all duration-400 md:h-12 md:w-12 ${
                  active.includes(i) ? "border-red bg-red" : "border-line bg-ink"
                }`}
              >
                <span className={`font-display text-sm md:text-base ${active.includes(i) ? "text-ink" : "text-bone-mute"}`}>{i + 1}</span>
              </div>
              <p className={`mono-label transition-colors duration-300 ${active.includes(i) ? "text-red" : "text-bone-mute"}`}>{n}</p>
              <p className="hidden max-w-[9rem] text-center text-xs leading-snug text-bone-dim md:block">{sc.subs[i]}</p>
            </div>
          ))}
        </div>
        {/* connector */}
        <div className="absolute left-10 right-10 top-[52px] hidden h-px bg-line md:block md:left-14 md:right-14" aria-hidden />
      </div>

      {/* console */}
      <div className="border-t border-line">
        <div className="flex items-center justify-between px-6 py-3 md:px-10">
          <span className="mono-label text-bone-mute">agent.console — {sc.id}.pipeline</span>
          <button
            onClick={run}
            disabled={running}
            className={`mono-label px-5 py-2 transition-all duration-300 ${
              running ? "bg-soot text-bone-mute" : "bg-red text-ink hover:bg-red-hot"
            }`}
          >
            {running ? "Running…" : "▶ Run pipeline"}
          </button>
        </div>
        <div className="min-h-[10.5rem] bg-ink px-6 py-5 font-mono text-[0.8rem] leading-relaxed md:px-10" aria-live="polite">
          {logs.length === 0 && <p className="text-bone-mute">— idle. press run to watch the agent work —</p>}
          {logs.map((l, i) => (
            <p key={i} className={l.startsWith("✓") ? "text-ember" : "text-bone-dim"}>{l}</p>
          ))}
          {result && <p className="mt-3 border-l-2 border-red pl-3 text-bone">{result}</p>}
        </div>
      </div>
    </div>
  );
}

function scoreLead(text: string) {
  const t = text.toLowerCase();
  let score = 32;
  const hits: string[] = [];
  const add = (pts: number, tag: string) => { score += pts; hits.push(tag); };
  if (/\$\s?\d+(\.\d+)?\s?(k|m)?\b|\d+\s?(k|m)\b/.test(t)) add(16, "budget signal");
  if (/(urgent|asap|this week|immediately)/.test(t)) add(12, "high urgency");
  if (/(automat|workflow|integrat|agent|pipeline|manual)/.test(t)) add(18, "automation intent");
  if (/(hundreds|thousands|per day|per week|every day|hours)/.test(t)) add(10, "volume indicator");
  const company = text.match(/\bat\s+([A-Z][\w&'-]+)/);
  if (company) add(8, "firmographics");
  if (/(demo|call|meeting|talk)/.test(t)) add(10, "meeting request");
  score = Math.min(98, score);
  const decision =
    score >= 75
      ? { label: "Route to senior engineer", detail: "Book discovery call within 24h. Draft a reply referencing their stated pain." }
      : score >= 55
      ? { label: "Nurture sequence", detail: "Send the closest case study. Re-score on next engagement." }
      : { label: "Add to digest", detail: "Low signal. Keep warm with the monthly journal." };
  return { score, hits, decision, company: company ? company[1] : null };
}

function LeadLab() {
  const [text, setText] = useState("");
  const [out, setOut] = useState<ReturnType<typeof scoreLead> | null>(null);
  const [working, setWorking] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  const run = () => {
    if (!text.trim() || working) return;
    setWorking(true);
    setOut(null);
    setTimeout(() => {
      const r = scoreLead(text);
      setOut(r);
      setWorking(false);
      if (!prefersReduced() && barRef.current) {
        gsap.fromTo(barRef.current, { width: "0%" }, { width: `${r.score}%`, duration: 1.1, ease: "power3.out", delay: 0.1 });
      }
    }, prefersReduced() ? 50 : 900);
  };

  return (
    <div className="grid gap-10 lg:grid-cols-2">
      <div>
        <p className="mono-label mb-4 text-bone-mute">Paste a lead email — the agent does the rest</p>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={8}
          className="field resize-none font-mono text-sm"
          placeholder={"Hi — I'm Jordan at NorthFab. We spend hundreds of hours a week on manual quote prep and it's killing us. Budget is roughly $60k. Can we talk this week?"}
          aria-label="Lead email text"
        />
        <div className="mt-5">
          <Magnetic strength={0.25}>
            <button onClick={run} className={`mono-label px-6 py-3.5 transition-colors duration-300 ${working ? "bg-soot text-bone-mute" : "bg-red text-ink hover:bg-red-hot"}`}>
              {working ? "Agent reading…" : "Run the agent"}
            </button>
          </Magnetic>
        </div>
        <p className="mono-label mt-4 text-bone-mute">Tip: include a budget, a volume, and some urgency.</p>
      </div>
      <div className="border border-line bg-coal p-6 md:p-8">
        {!out && !working && <p className="mono-label text-bone-mute">— agent output appears here —</p>}
        {working && <p className="mono-label animate-pulse text-red">parsing · extracting · scoring…</p>}
        {out && (
          <>
            <div className="flex items-end justify-between">
              <p className="mono-label text-bone-mute">ICP score</p>
              <p className="font-display text-5xl text-red"><Counter value={out.score} /></p>
            </div>
            <div className="mt-3 h-2 w-full bg-soot">
              <div ref={barRef} className="h-full bg-red" style={{ width: prefersReduced() ? `${out.score}%` : 0 }} />
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              {out.hits.map((h) => (
                <span key={h} className="mono-label border border-red/40 px-3 py-1.5 text-ember">{h}</span>
              ))}
              {out.company && <span className="mono-label border border-line px-3 py-1.5 text-bone-dim">co: {out.company}</span>}
            </div>
            <div className="mt-6 border-l-2 border-red pl-4">
              <p className="mono-label text-red">Decision — {out.decision.label}</p>
              <p className="mt-2 text-sm leading-relaxed text-bone-dim">{out.decision.detail}</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function Demo() {
  const { navigate } = useRouter();
  return (
    <div className="pt-28 md:pt-36">
      <header className="mx-auto max-w-[1600px] px-5 md:px-10">
        <Reveal><SectionTag index="D" label="Live demo" /></Reveal>
        <Reveal delay={0.08}>
          <h1 className="font-display mt-8 max-w-4xl text-[12vw] leading-[0.92] text-bone md:text-[7vw]">
            Watch the system <span className="text-red">think.</span>
          </h1>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-bone-dim">
            Three real pipeline patterns from our deployments, running the same sequence every
            AutomateX system follows: input → processing → intelligent decision → action → result.
          </p>
        </Reveal>
      </header>

      <section className="mx-auto mt-16 max-w-[1600px] px-5 md:px-10">
        <Reveal><Pipeline /></Reveal>
      </section>

      <section className="mx-auto mt-28 max-w-[1600px] px-5 md:px-10">
        <Reveal><SectionTag index="02" label="Try it yourself" /></Reveal>
        <Reveal delay={0.08}>
          <h2 className="font-display mt-8 text-4xl text-bone md:text-6xl">The qualification agent, live.</h2>
        </Reveal>
        <Reveal delay={0.14}>
          <div className="mt-12 border border-line bg-ink p-6 md:p-10">
            <LeadLab />
          </div>
        </Reveal>
      </section>

      {/* manual vs automated */}
      <section className="mx-auto mt-28 max-w-[1600px] px-5 pb-16 md:px-10">
        <Reveal><SectionTag index="03" label="The difference" /></Reveal>
        <div className="mt-10 grid overflow-hidden border border-line md:grid-cols-2">
          <div className="border-b border-line bg-soot p-8 md:border-b-0 md:border-r md:p-12">
            <p className="mono-label mb-8 text-bone-mute">Before — manual</p>
            {[["6.2 hrs", "per lead, avg."], ["11", "tool-switches per task"], ["8.4%", "data-entry error rate"]].map(([v, l]) => (
              <div key={l} className="flex items-baseline justify-between border-t border-line py-4 first:border-t-0">
                <span className="font-display text-4xl text-bone-dim">{v}</span>
                <span className="mono-label text-bone-mute">{l}</span>
              </div>
            ))}
          </div>
          <div className="bg-ink p-8 md:p-12">
            <p className="mono-label mb-8 text-red">After — automated</p>
            {[["41 sec", "per lead, avg."], ["0", "tool-switches per task"], ["0.3%", "data-entry error rate"]].map(([v, l]) => (
              <div key={l} className="flex items-baseline justify-between border-t border-line py-4 first:border-t-0">
                <span className="font-display text-4xl text-red">{v}</span>
                <span className="mono-label text-bone-mute">{l}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-coal py-24 text-center md:py-28">
        <div className="mx-auto max-w-2xl px-5">
          <Reveal>
            <h2 className="font-display text-4xl text-bone md:text-5xl">This was the demo version.</h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p className="mt-5 text-bone-dim">The live call runs on your actual process, your actual data. That's when it gets interesting.</p>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="mt-9 flex justify-center">
              <Magnetic><PrimaryButton onClick={() => navigate("/contact")}>Book a live demo</PrimaryButton></Magnetic>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
