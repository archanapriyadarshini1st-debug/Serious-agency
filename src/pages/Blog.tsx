import { useMemo, useState } from "react";
import { motion } from "motion/react";
import { Reveal, SectionTag } from "../components/ui";
import SilhouetteScene from "../components/SilhouetteScene";
import { POSTS } from "../lib/data";

const CATEGORIES = ["All", "Operations", "AI", "Design", "Systems", "Strategy"];

export default function Blog() {
  const [cat, setCat] = useState("All");
  const [openId, setOpenId] = useState<string | null>(null);

  const featured = POSTS[0];
  const list = useMemo(() => (cat === "All" ? POSTS.slice(1) : POSTS.filter((p) => p.category === cat)), [cat]);

  return (
    <div className="pt-28 md:pt-36">
      <header className="mx-auto max-w-[1600px] px-5 md:px-10">
        <Reveal><SectionTag index="B" label="The Journal" /></Reveal>
        <Reveal delay={0.08}>
          <h1 className="font-display mt-8 text-[14vw] leading-[0.9] text-bone md:text-[8vw]">
            Field notes on<br /><span className="text-outline-red">automation.</span>
          </h1>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-bone-dim">
            Essays and operating notes from the studio — what we've learned building systems that
            carry real workload, written for the people who'll run them.
          </p>
        </Reveal>
      </header>

      {/* featured */}
      <section className="mx-auto mt-20 max-w-[1600px] px-5 md:px-10">
        <Reveal>
          <article className="group grid overflow-hidden border border-line lg:grid-cols-2">
            <SilhouetteScene variant={2} className="h-64 transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.06] lg:h-full" />
            <div className="relative flex flex-col justify-between bg-coal p-8 md:p-12">
              <div>
                <div className="flex items-center gap-4">
                  <span className="bg-red px-3 py-1 mono-label text-ink">{featured.category}</span>
                  <span className="mono-label text-bone-mute">{featured.date} · {featured.read} read</span>
                </div>
                <h2 className="font-display mt-6 text-4xl leading-tight text-bone transition-colors duration-300 group-hover:text-red md:text-5xl">
                  {featured.title}
                </h2>
                <p className="mt-5 max-w-lg text-lg leading-relaxed text-bone-dim">{featured.excerpt}</p>
              </div>
              <button
                onClick={() => setOpenId(openId === featured.id ? null : featured.id)}
                className="mono-label mt-10 self-start text-red underline decoration-red/50 underline-offset-4 transition-colors hover:text-ember"
                aria-expanded={openId === featured.id}
              >
                {openId === featured.id ? "Close article" : "Read the essay"}
              </button>
            </div>
          </article>
        </Reveal>
        <Reader open={openId === featured.id} body={featured.body} />
      </section>

      {/* filters */}
      <div className="mx-auto mt-20 max-w-[1600px] px-5 md:px-10">
        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Article categories">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              role="tab"
              aria-selected={cat === c}
              onClick={() => setCat(c)}
              className={`mono-label border px-4 py-2.5 transition-all duration-300 ${
                cat === c ? "border-red bg-red text-ink" : "border-line text-bone-dim hover:border-bone-dim hover:text-bone"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* list */}
      <section className="mx-auto mt-10 max-w-[1600px] px-5 pb-28 md:px-10">
        {list.length === 0 && (
          <p className="py-16 text-bone-mute">No essays in this category yet — more are on the way.</p>
        )}
        {list.map((p, i) => (
          <motion.article
            key={p.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="border-t border-line last:border-b"
          >
            <button
              onClick={() => setOpenId(openId === p.id ? null : p.id)}
              aria-expanded={openId === p.id}
              className="group grid w-full gap-4 py-8 text-left md:grid-cols-12 md:items-baseline md:gap-8"
              data-cursor="read"
            >
              <div className="mono-label text-bone-mute md:col-span-2">{p.date}</div>
              <h3 className="font-display text-2xl text-bone transition-all duration-400 group-hover:translate-x-2 group-hover:text-red md:col-span-6 md:text-4xl">
                {p.title}
              </h3>
              <div className="md:col-span-3">
                <span className="mono-label text-ember">{p.category}</span>
                <span className="mono-label ml-4 text-bone-mute">{p.read}</span>
              </div>
              <div className="hidden justify-end md:col-span-1 md:flex">
                <svg className={`h-5 w-5 text-bone-dim transition-transform duration-400 ${openId === p.id ? "rotate-45 text-red" : "group-hover:translate-x-1 group-hover:text-red"}`} viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
                  <path d="M4 10h12M10 4v12" />
                </svg>
              </div>
            </button>
            <Reader open={openId === p.id} body={p.body} excerpt={p.excerpt} />
          </motion.article>
        ))}
      </section>
    </div>
  );
}

function Reader({ open, body, excerpt }: { open: boolean; body: string[]; excerpt?: string }) {
  return (
    <div
      className="grid transition-[grid-template-rows] duration-600 ease-[cubic-bezier(0.16,1,0.3,1)]"
      style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
    >
      <div className="overflow-hidden">
        <div className="max-w-2xl border-l-2 border-red py-8 pl-6 md:pl-10">
          {excerpt && <p className="mb-6 text-lg font-medium text-bone">{excerpt}</p>}
          {body.map((para, i) => (
            <p key={i} className="mb-5 leading-relaxed text-bone-dim last:mb-0">
              {i === 0 && <span className="font-display float-left mr-3 mt-1 text-5xl leading-none text-red">{para.charAt(0)}</span>}
              {i === 0 ? para.slice(1) : para}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
