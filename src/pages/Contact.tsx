import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Reveal, SectionTag, Magnetic, PrimaryButton } from "../components/ui";

const PROJECT_TYPES = ["AI Automation", "Workflow Automation", "AI Agents", "Process Automation", "Custom AI System", "Integrations", "Not sure yet"];
const BUDGETS = ["< $15k", "$15–50k", "$50–150k", "$150k+"];

type Errors = Partial<Record<"name" | "email" | "type" | "message", string>>;

export default function Contact() {
  const [values, setValues] = useState({ name: "", email: "", company: "", type: "", budget: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [sent, setSent] = useState(false);

  const validate = (v = values): Errors => {
    const e: Errors = {};
    if (!v.name.trim()) e.name = "Tell us who to reply to.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = "That email doesn't look right.";
    if (!v.type) e.type = "Pick the closest match — 'not sure' counts.";
    if (v.message.trim().length < 10) e.message = "A sentence or two about the process you want gone.";
    return e;
  };

  const onBlur = (k: keyof typeof values) => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors(validate());
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    setTouched({ name: true, email: true, type: true, message: true });
    if (Object.keys(errs).length === 0) setSent(true);
  };

  const err = (k: keyof Errors) => (touched[k] ? errors[k] : undefined);

  return (
    <div className="pt-28 md:pt-36">
      <header className="mx-auto max-w-[1600px] px-5 md:px-10">
        <Reveal><SectionTag index="C" label="Contact" /></Reveal>
        <Reveal delay={0.08}>
          <h1 className="font-display mt-8 text-[13vw] leading-[0.9] text-bone md:text-[7.5vw]">
            Start the<br /><span className="text-red">conversation.</span>
          </h1>
        </Reveal>
      </header>

      <div className="mx-auto mt-16 grid max-w-[1600px] gap-16 px-5 pb-28 md:px-10 lg:grid-cols-12">
        {/* sidebar */}
        <aside className="lg:col-span-4">
          <Reveal>
            <div className="space-y-10 lg:sticky lg:top-32">
              <div>
                <p className="mono-label mb-3 text-bone-mute">Direct</p>
                <a href="mailto:hello@automatex.studio" className="text-2xl text-bone underline decoration-red/60 underline-offset-4 transition-colors hover:decoration-red">
                  hello@automatex.studio
                </a>
              </div>
              <div>
                <p className="mono-label mb-3 text-bone-mute">Studio</p>
                <p className="leading-relaxed text-bone-dim">
                  Signal House, 12 Relay Street
                  <br /> London EC2A — and remote, worldwide.
                </p>
              </div>
              <div>
                <p className="mono-label mb-3 text-bone-mute">Response time</p>
                <p className="leading-relaxed text-bone-dim">
                  One business day. If it's urgent, say so in the subject line — we actually read them.
                </p>
              </div>
              <div className="border-l-2 border-red pl-5">
                <p className="text-bone-dim">
                  Prefer to see before you talk?{" "}
                  <span className="text-bone">Walk the live demo first</span> — it's the fastest way to know if we're your studio.
                </p>
              </div>
            </div>
          </Reveal>
        </aside>

        {/* form */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="border border-line bg-coal p-10 md:p-16"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-10 w-10 items-center justify-center bg-red">
                    <svg className="h-5 w-5 text-ink" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 10.5l4 4 8-9" /></svg>
                  </span>
                  <p className="mono-label text-red">Inquiry received</p>
                </div>
                <h2 className="font-display mt-8 text-4xl text-bone md:text-5xl">
                  Thanks, {values.name.split(" ")[0]}. We're on it.
                </h2>
                <p className="mt-5 max-w-lg leading-relaxed text-bone-dim">
                  Your inquiry is in the queue. Expect a reply from a human — not a sequence — within one
                  business day. Meanwhile, the live demo is a good way to prime the conversation.
                </p>
                <button
                  onClick={() => { setSent(false); setValues({ name: "", email: "", company: "", type: "", budget: "", message: "" }); setTouched({}); }}
                  className="mono-label mt-10 text-bone-dim underline decoration-red/50 underline-offset-4 transition-colors hover:text-bone"
                >
                  Send another inquiry
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.4 }}
                onSubmit={submit}
                noValidate
                className="grid gap-x-10 gap-y-10 md:grid-cols-2"
              >
                <Field label="Your name" error={err("name")} htmlFor="name">
                  <input
                    id="name"
                    className="field"
                    placeholder="Ada Lovelace"
                    value={values.name}
                    onChange={(e) => setValues({ ...values, name: e.target.value })}
                    onBlur={() => onBlur("name")}
                    aria-invalid={!!err("name")}
                    aria-describedby="name-err"
                  />
                </Field>
                <Field label="Work email" error={err("email")} htmlFor="email">
                  <input
                    id="email"
                    type="email"
                    className="field"
                    placeholder="ada@company.com"
                    value={values.email}
                    onChange={(e) => setValues({ ...values, email: e.target.value })}
                    onBlur={() => onBlur("email")}
                    aria-invalid={!!err("email")}
                    aria-describedby="email-err"
                  />
                </Field>
                <Field label="Company" htmlFor="company">
                  <input
                    id="company"
                    className="field"
                    placeholder="Optional"
                    value={values.company}
                    onChange={(e) => setValues({ ...values, company: e.target.value })}
                  />
                </Field>
                <Field label="Project type" error={err("type")} htmlFor="type">
                  <select
                    id="type"
                    className="field appearance-none bg-ink"
                    value={values.type}
                    onChange={(e) => setValues({ ...values, type: e.target.value })}
                    onBlur={() => onBlur("type")}
                    aria-invalid={!!err("type")}
                    aria-describedby="type-err"
                  >
                    <option value="" disabled>Select the closest match</option>
                    {PROJECT_TYPES.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </Field>

                <div className="md:col-span-2">
                  <p className="mono-label mb-4 text-bone-mute">Budget / scope</p>
                  <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Budget range">
                    {BUDGETS.map((b) => (
                      <button
                        type="button"
                        key={b}
                        role="radio"
                        aria-checked={values.budget === b}
                        onClick={() => setValues({ ...values, budget: values.budget === b ? "" : b })}
                        className={`mono-label border px-4 py-2.5 transition-all duration-300 ${
                          values.budget === b ? "border-red bg-red text-ink" : "border-line text-bone-dim hover:border-bone-dim hover:text-bone"
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-2">
                  <Field label="What should we automate?" error={err("message")} htmlFor="message">
                    <textarea
                      id="message"
                      rows={5}
                      className="field resize-none"
                      placeholder="The process, the pain, the hours it eats…"
                      value={values.message}
                      onChange={(e) => setValues({ ...values, message: e.target.value })}
                      onBlur={() => onBlur("message")}
                      aria-invalid={!!err("message")}
                      aria-describedby="message-err"
                    />
                  </Field>
                </div>

                <div className="md:col-span-2">
                  <Magnetic><PrimaryButton>Send inquiry</PrimaryButton></Magnetic>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function Field({ label, error, htmlFor, children }: { label: string; error?: string; htmlFor: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mono-label mb-1 block text-bone-dim">{label}</label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${htmlFor}-err`}
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-2 overflow-hidden text-sm text-ember"
            role="alert"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
