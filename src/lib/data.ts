export type Service = {
  id: string;
  index: string;
  title: string;
  tagline: string;
  description: string;
  capabilities: string[];
  applications: string[];
  impact: string;
  scene: number;
};

export const SERVICES: Service[] = [
  {
    id: "ai-automation",
    index: "01",
    title: "AI Automation",
    tagline: "Decision logic that runs itself.",
    description:
      "We encode your operational judgment into intelligent systems that evaluate, decide and act — continuously, and without fatigue. Not a copilot waiting for a prompt. An autopilot.",
    capabilities: [
      "Decision-model design & training",
      "Exception handling & escalation rules",
      "Human-in-the-loop review queues",
      "Continuous accuracy monitoring",
    ],
    applications: ["Order triage", "Risk screening", "Approval routing", "Quality control"],
    impact: "Teams typically reclaim 60–80% of time spent on repetitive judgment calls within the first quarter.",
    scene: 0,
  },
  {
    id: "workflow-automation",
    index: "02",
    title: "Workflow Automation",
    tagline: "Every handoff, eliminated.",
    description:
      "Work dies in the gaps between people and tools. We rebuild your workflows as continuous pipelines where data moves itself and nothing waits in an inbox.",
    capabilities: [
      "End-to-end process mapping",
      "Event-driven pipeline architecture",
      "Zero-touch handoff engineering",
      "Failure recovery & retry design",
    ],
    applications: ["Onboarding flows", "Fulfilment chains", "Reporting cycles", "Close processes"],
    impact: "Median cycle-time reduction across our deployments: 71%. Median error rate: near zero.",
    scene: 1,
  },
  {
    id: "ai-agents",
    index: "03",
    title: "AI Agents",
    tagline: "Software colleagues that finish the job.",
    description:
      "Purpose-built agents that read, reason, use tools and complete multi-step work — qualifying leads, processing documents, coordinating across your stack like a trained operator.",
    capabilities: [
      "Agent architecture & tool design",
      "Guardrails, evals & safety layers",
      "Memory & context engineering",
      "Autonomy-level calibration",
    ],
    applications: ["Lead qualification", "Document processing", "Research & summarisation", "Scheduling & coordination"],
    impact: "One agent, properly scoped, routinely absorbs the throughput of several full-time manual roles.",
    scene: 2,
  },
  {
    id: "process-automation",
    index: "04",
    title: "Business Process Automation",
    tagline: "Operations, rebuilt as systems.",
    description:
      "We take the processes that live in people's heads and tribal knowledge, and turn them into documented, automated, measurable systems that survive headcount changes.",
    capabilities: [
      "SOP extraction & formalisation",
      "System-of-record design",
      "KPI instrumentation",
      "Change-management support",
    ],
    applications: ["Finance ops", "HR operations", "Supply chain", "Client servicing"],
    impact: "Operations become an asset on the balance sheet instead of a dependency on individuals.",
    scene: 3,
  },
  {
    id: "custom-ai",
    index: "05",
    title: "Custom AI Systems",
    tagline: "Built for the problem only you have.",
    description:
      "When off-the-shelf ends, we begin. Bespoke models, pipelines and interfaces engineered around your data, your domain and the exact shape of your problem.",
    capabilities: [
      "Domain model fine-tuning",
      "Retrieval & knowledge systems",
      "Private, on-prem deployment",
      "Performance & cost engineering",
    ],
    applications: ["Domain copilots", "Knowledge retrieval", "Forecasting", "Classification at scale"],
    impact: "Proprietary capability your competitors cannot buy — only build, years after you did.",
    scene: 0,
  },
  {
    id: "integrations",
    index: "06",
    title: "Integrations",
    tagline: "Your stack, finally speaking one language.",
    description:
      "Forty tools that don't talk to each other is not a tech stack — it's forty silos. We wire your systems into a single coherent nervous system.",
    capabilities: [
      "API & webhook architecture",
      "Real-time data synchronisation",
      "Legacy system bridging",
      "Unified event bus design",
    ],
    applications: ["CRM ↔ ERP sync", "Data warehouses", "Legacy modernisation", "Multi-cloud bridges"],
    impact: "Data entry disappears. Every system agrees, in real time, forever.",
    scene: 1,
  },
];

export type Project = {
  id: string;
  client: string;
  sector: string;
  title: string;
  summary: string;
  metrics: { value: string; label: string }[];
  stack: string[];
  scene: number;
};

export const PROJECTS: Project[] = [
  {
    id: "meridian",
    client: "Meridian Freight",
    sector: "Logistics",
    title: "Dispatch Autopilot",
    summary:
      "A 24/7 dispatch agent that reads incoming loads, checks driver availability and compliance, and books the optimal route — escalating only the genuinely ambiguous cases to humans.",
    metrics: [
      { value: "38k", label: "hours returned / year" },
      { value: "99.2%", label: "on-time dispatch" },
      { value: "6 wks", label: "to full deployment" },
    ],
    stack: ["AI Agents", "Workflow Automation", "Integrations"],
    scene: 0,
  },
  {
    id: "halcyon",
    client: "Halcyon Clinical",
    sector: "Healthcare",
    title: "Intake, Without the Waiting Room",
    summary:
      "Patient intake rebuilt as an intelligent pipeline: documents parsed, insurance verified, records updated and appointments scheduled before the patient sits down.",
    metrics: [
      { value: "12→2", label: "minutes per intake" },
      { value: "−71%", label: "data-entry errors" },
      { value: "4.9★", label: "patient experience" },
    ],
    stack: ["Document AI", "Process Automation", "Custom AI"],
    scene: 1,
  },
  {
    id: "northwind",
    client: "Northwind Capital",
    sector: "Finance",
    title: "The Deal-Flow Agent",
    summary:
      "An agent that screens every inbound deal against the fund's thesis, extracts the numbers that matter, and hands analysts a scored shortlist instead of a flooded inbox.",
    metrics: [
      { value: "4.1×", label: "pipeline reviewed" },
      { value: "−63%", label: "analyst screening time" },
      { value: "0", label: "thesis misses" },
    ],
    stack: ["AI Agents", "Custom AI Systems", "Integrations"],
    scene: 2,
  },
];

export type Post = {
  id: string;
  title: string;
  category: string;
  date: string;
  read: string;
  excerpt: string;
  body: string[];
};

export const POSTS: Post[] = [
  {
    id: "hidden-payroll",
    title: "The Hidden Payroll of Manual Work",
    category: "Operations",
    date: "Feb 2026",
    read: "8 min",
    excerpt:
      "Every company is quietly employing a shadow workforce of humans doing machine work. Here's how to find it on your own P&L.",
    body: [
      "Open any operations team's calendar and you'll find it: hours of copy-paste, status chasing, formatting, re-keying. Nobody hired for this work. It accumulated — one 'quick fix' between real tools at a time.",
      "We call it the hidden payroll. It never appears as a line item, but it's real: senior people spending 40% of their week on tasks a well-designed system would finish in seconds.",
      "The audit is simple. For two weeks, tag every task as either judgment or transfer. Judgment requires a human. Transfer — moving data from one place to another — is a machine's job. Most teams find the split is closer to 50/50 than anyone expected.",
      "The uncomfortable truth: that transfer work isn't free because nobody's billing for it. It's the most expensive work in the building, because it's done by your highest-paid people.",
    ],
  },
  {
    id: "agents-arent-chatbots",
    title: "Agents Aren't Chatbots",
    category: "AI",
    date: "Jan 2026",
    read: "6 min",
    excerpt:
      "The industry confused a conversation interface with an autonomous system. The difference is the entire ballgame.",
    body: [
      "A chatbot waits for you. An agent goes and does the thing. Somewhere in the hype cycle these became the same word, and a lot of budgets got spent on very polite text boxes.",
      "The architectural difference is tool use and initiative. An agent has hands: it reads your systems, calls your APIs, writes back results, and only comes to you when it hits a judgment call it wasn't authorised to make.",
      "This is also why agent projects fail differently. Chatbots fail by saying something dumb. Agents fail by doing something dumb — which is why guardrails, evals and autonomy-level calibration are the actual engineering work.",
      "Our rule: an agent ships when we can name every action it can take, every action it can't, and exactly who gets paged in between.",
    ],
  },
  {
    id: "automations-people-trust",
    title: "Designing Automations People Trust",
    category: "Design",
    date: "Dec 2025",
    read: "7 min",
    excerpt:
      "The best automation is the one the team actually lets run. Trust is a design problem, and it's earned in the first two weeks.",
    body: [
      "We've watched technically perfect automations get quietly bypassed by the teams they were built for. Never out of sabotage — out of distrust. The system was a black box, and people don't hand black boxes the keys.",
      "Trust has three visible components: transparency (you can see what it did and why), reversibility (undo is always one click away), and graduated autonomy (it starts supervised and earns independence).",
      "The worst thing you can do is automate quietly and announce the results. The best thing is to run the system in shadow mode beside the team for a week, let them watch it be right, and let them find the one case where it's wrong.",
      "That one caught error, handled well, buys more trust than a hundred silent successes.",
    ],
  },
  {
    id: "integration-debt",
    title: "The Integration Debt You're Already Paying",
    category: "Systems",
    date: "Nov 2025",
    read: "9 min",
    excerpt:
      "Every tool your team bridges by hand is a loan against future velocity. Most companies are three years behind on payments.",
    body: [
      "Integration debt compounds invisibly. Each 'just export the CSV' adds a manual step someone now owns forever. Each Zap-of-the-week adds a silent point of failure nobody documents.",
      "The interest shows up as latency: the CRM disagrees with the ERP, the forecast uses last week's numbers, the leadership meeting starts with fifteen minutes of reconciling whose data is right.",
      "Paying it down isn't a big-bang rewrite. It's an event bus: one place where every system publishes what happened, and every other system reacts. Data stops being copied and starts being shared.",
      "Teams that make this shift report the same thing first: not speed, but silence. The reconciliation meetings just... stop.",
    ],
  },
  {
    id: "when-not-to-automate",
    title: "When Not to Automate",
    category: "Strategy",
    date: "Oct 2025",
    read: "5 min",
    excerpt:
      "A studio that sells automation arguing against it — because the processes worth keeping human are the ones that define you.",
    body: [
      "We decline roughly one in five automation requests. Not because they're impossible — because they're wrong.",
      "The test we use: is this process a cost, or is it craft? Cost processes should be identical every time — automate ruthlessly. Craft processes are where your difference lives — the bespoke client call, the editorial judgment, the exception that becomes a relationship.",
      "Automating craft doesn't save it; it flattens it. You get consistency and lose the thing people pay you for.",
      "The highest-maturity teams we work with automate aggressively so that their humans have more time for the work that actually requires them. That's the whole point. It was always the whole point.",
    ],
  },
  {
    id: "sop-to-system",
    title: "From SOP to System: A Field Guide",
    category: "Operations",
    date: "Sep 2025",
    read: "11 min",
    excerpt:
      "The distance between a written procedure and a running system is shorter than you think — if you know the five moves.",
    body: [
      "Every automation we've ever shipped started as a sentence a human said out loud: 'I just check X, then if Y, I do Z.' That sentence is the spec.",
      "Move one: record, don't describe. Screen-record the process being done, because the documented SOP and the real SOP diverged years ago. Move two: isolate the decisions from the transfers.",
      "Move three: encode the transfers first — they're 80% of the time and 10% of the risk. Move four: instrument the decisions before automating them; log what a human would choose for two weeks.",
      "Move five: automate the decisions only where the logged agreement rate justifies it. Everything else becomes a routed, queued, one-click review. Follow those moves and most processes are live in weeks, not quarters.",
    ],
  },
];

export const PROCESS = [
  {
    id: "discover",
    name: "Discover",
    copy: "We embed with your team and map the real process — not the org chart version. Every handoff, every exception, every hidden keystroke gets named.",
    detail: "Process mining · stakeholder interviews · automation audit",
  },
  {
    id: "design",
    name: "Design",
    copy: "The future state, drawn precisely: what runs itself, what gets routed to humans, and where judgment still lives. Signed off before a line is built.",
    detail: "System architecture · autonomy map · success metrics",
  },
  {
    id: "automate",
    name: "Automate",
    copy: "We build in vertical slices — one real workflow, running on real data, producing real results every single week. No big-bang reveals.",
    detail: "Agent & pipeline build · integrations · guardrails",
  },
  {
    id: "deploy",
    name: "Deploy",
    copy: "Shadow mode first, then supervised, then full autonomy. Your team watches the system earn its clearance before it holds the keys.",
    detail: "Shadow runs · team training · staged rollout",
  },
  {
    id: "optimize",
    name: "Optimize",
    copy: "Systems decay without stewardship. We instrument everything, monitor drift, and expand autonomy as confidence compounds.",
    detail: "Live dashboards · drift alerts · quarterly expansion",
  },
];

export const PRINCIPLES = [
  { n: "01", t: "Systems over heroics", c: "We build operations that don't depend on anyone being brilliant at 6pm on a Friday." },
  { n: "02", t: "Judgment stays human", c: "We automate transfer, not craft. The work that makes you different stays with your people." },
  { n: "03", t: "Ship in slices", c: "Working automation in week three beats a perfect blueprint in month six." },
  { n: "04", t: "Earned autonomy", c: "Every system starts supervised and gains independence the way people do — by being right." },
  { n: "05", t: "Boring reliability", c: "The best automation is invisible. We optimise for the absence of drama." },
];

export const TEAM = [
  { name: "Mara Okafor", role: "Founder / Systems Design", init: "MO" },
  { name: "Dmitri Volkov", role: "Head of Agent Engineering", init: "DV" },
  { name: "June Park", role: "Automation Architecture", init: "JP" },
  { name: "Theo Brandt", role: "Integrations & Platform", init: "TB" },
  { name: "Anaya Rao", role: "AI Safety & Evals", init: "AR" },
  { name: "Felix Marsh", role: "Operations Strategy", init: "FM" },
];

export const TECH = [
  "Python", "TypeScript", "LangGraph", "Temporal", "Postgres", "Redis",
  "AWS Lambda", "OpenAI", "Anthropic", "Vector Search", "Kafka", "n8n",
  "Make", "Zapier", "FastAPI", "Docker",
];
