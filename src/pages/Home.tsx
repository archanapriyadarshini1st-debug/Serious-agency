import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRouter } from "../lib/router";
import { Reveal, Magnetic, PrimaryButton, GhostButton, Marquee, SectionTag, Counter, Typewriter, prefersReduced } from "../components/ui";
import SilhouetteScene from "../components/SilhouetteScene";
import { SERVICES, PROJECTS } from "../lib/data";

gsap.registerPlugin(ScrollTrigger);

const BARS = [
  { h: "58%", w: "16%", c: "#0a2e8f", d: 0.05, e: "power3.out", tag: "SYS.01" },
  { h: "88%", w: "18%", c: "#1246e5", d: 0.24, e: "expo.out", tag: "SYS.02" },
  { h: "46%", w: "14%", c: "#7aa5ff", d: 0.44, e: "power4.out", tag: "SYS.03" },
  { h: "72%", w: "17%", c: "#3e7bfa", d: 0.58, e: "expo.out", tag: "SYS.04" },
];

function LaptopIntro() {
  const root = useRef<HTMLElement>(null);
  const screenRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const rootEl = root.current;
    const screen = screenRef.current;
    const content = contentRef.current;
    const frame = frameRef.current;
    if (!rootEl || !screen || !content || !frame) return;
    const framePath = (index: number) => `${import.meta.env.BASE_URL}laptop-frames/frame-${String(index).padStart(2, "0")}.png`;

    if (prefersReduced()) {
      gsap.set(screen, { rotateX: 0 });
      gsap.set(content, { opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      const opening = gsap.timeline({ paused: true })
        .to(screen, { rotateX: 0, duration: 0.72, ease: "power2.out" }, 0)
        .to(content, { opacity: 1, y: 0, duration: 0.28, ease: "power2.out" }, 0.54);
      const previousOverflow = document.body.style.overflow;
      let unlocked = false;
      let started = false;

      // The opening is a deliberate, scroll-controlled moment. The first downward
      // gesture starts the complete 10-frame sequence and page movement stays locked
      // until the final frame has been shown.
      document.body.style.overflow = "hidden";
      const finishOpening = () => {
        unlocked = true;
        document.body.style.overflow = previousOverflow;
        window.removeEventListener("wheel", onWheel);
        window.removeEventListener("touchmove", onTouchMove);
      };
      opening.eventCallback("onUpdate", () => {
        const progress = opening.progress();
        frame.src = framePath(Math.min(10, Math.floor(progress * 10) + 1));
      });
      opening.eventCallback("onComplete", finishOpening);
      const startOpening = (delta: number) => {
        if (started || delta <= 0) return;
        started = true;
        opening.timeScale(0.58).play(0);
      };
      const onWheel = (event: WheelEvent) => {
        if (unlocked) return;
        event.preventDefault();
        startOpening(event.deltaY);
      };
      let lastTouch = 0;
      const onTouchStart = (event: TouchEvent) => { lastTouch = event.touches[0]?.clientY ?? 0; };
      const onTouchMove = (event: TouchEvent) => {
        if (unlocked) return;
        event.preventDefault();
        const y = event.touches[0]?.clientY ?? lastTouch;
        startOpening(lastTouch - y);
        lastTouch = y;
      };
      window.addEventListener("wheel", onWheel, { passive: false });
      window.addEventListener("touchstart", onTouchStart, { passive: true });
      window.addEventListener("touchmove", onTouchMove, { passive: false });

      return () => {
        document.body.style.overflow = previousOverflow;
        window.removeEventListener("wheel", onWheel);
        window.removeEventListener("touchstart", onTouchStart);
        window.removeEventListener("touchmove", onTouchMove);
        opening.kill();
      };
    }, rootEl);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} className="laptop-intro relative h-screen bg-ink" aria-label="AutomateX website preview">
      <div className="laptop-stage flex h-screen items-center justify-center overflow-hidden px-5 pt-16">
        <div className="laptop-assembly relative w-full max-w-5xl">
          <img ref={frameRef} src={`${import.meta.env.BASE_URL}laptop-frames/frame-01.png`} alt="MacBook opening to reveal the AutomateX website" className="laptop-frame-image pointer-events-none absolute inset-0 z-10 h-full w-full object-contain" />
          <div className="laptop-screen" ref={screenRef}>
            <div className="laptop-camera" />
            <div className="laptop-display">
              <div className="laptop-browserbar">
                <span className="browser-dot bg-red" /><span className="browser-dot bg-red-hot" /><span className="browser-dot bg-ember" />
                <span className="ml-4 truncate text-[9px] tracking-[0.16em] text-bone-mute">automatex.studio</span>
              </div>
              <div ref={contentRef} className="laptop-site-preview translate-y-3 opacity-0">
                <div className="flex items-center justify-between border-b border-line px-4 py-3 md:px-8 md:py-5">
                  <span className="font-display text-base text-bone md:text-2xl">AUTOMATEX<span className="text-red">.</span></span>
                  <span className="mono-label text-[7px] text-bone-mute">Intelligent automation studio</span>
                </div>
                <div className="grid min-h-[28rem] gap-5 px-5 py-8 md:grid-cols-[1.1fr_0.9fr] md:px-10 md:py-12">
                  <div>
                    <p className="mono-label mb-4 text-red">AutomateX — Intelligent Automation Studio</p>
                    <h2 className="font-display text-5xl leading-[0.9] text-bone md:text-8xl">Replace<br /><span className="text-red">Busywork</span><br />With Intelligence.</h2>
                    <p className="mt-6 max-w-md text-xs leading-relaxed text-bone-dim md:text-sm">AI agents and automation systems that run your repetitive operations end-to-end.</p>
                  </div>
                  <div className="flex items-end justify-end gap-2 pb-2 md:gap-3">
                    <span className="h-24 w-10 bg-blood md:h-48 md:w-16" /><span className="h-36 w-12 bg-red md:h-64 md:w-20" /><span className="h-20 w-9 bg-red-hot md:h-36 md:w-14" /><span className="h-28 w-11 bg-ember md:h-52 md:w-18" />
                  </div>
                </div>
                <div className="border-t border-line px-5 py-3 md:px-10"><span className="mono-label text-[7px] text-bone-mute">Scroll to explore the operation ↓</span></div>
              </div>
            </div>
          </div>
          <div className="laptop-base">
            <div className="laptop-notch" />
          </div>
        </div>
      </div>
      <div className="pointer-events-none absolute bottom-10 left-0 right-0 text-center"><span className="mono-label text-bone-mute">Scroll to open</span></div>
    </section>
  );
}

function Hero() {
  const root = useRef<HTMLElement>(null);
  const barsRef = useRef<(HTMLDivElement | null)[]>([]);
  const { navigate } = useRouter();

  useEffect(() => {
    const cleanupFns: (() => void)[] = [];
    const ctx = gsap.context(() => {
      if (prefersReduced()) {
        gsap.set(".hero-anim", { opacity: 1, y: 0 });
        gsap.set(".mask-line > span", { y: 0 });
        return;
      }
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      // four red rectangles sweep in from the left with staggered velocity
      barsRef.current.forEach((bar, i) => {
        if (!bar) return;
        tl.fromTo(
          bar,
          { x: () => -window.innerWidth * 1.1, opacity: 0.4 },
          { x: 0, opacity: 1, duration: 1.5 + i * 0.14, ease: BARS[i].e },
          BARS[i].d
        );
      });

      // typography enters after the composition resolves
      tl.to(".mask-line > span", { y: 0, duration: 1.1, ease: "expo.out", stagger: 0.09 }, 1.05);
      tl.to(".hero-fade", { opacity: 1, y: 0, duration: 0.9, stagger: 0.1, ease: "power3.out" }, 1.5);

      // layered scroll depth on the whole composition
      gsap.to(".bars-wrap", {
        yPercent: -9,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });

      // idle breathing — the system stays alive at rest
      barsRef.current.forEach((bar, i) => {
        if (!bar) return;
        gsap.to(bar, {
          yPercent: i % 2 === 0 ? -2.4 : 2.4,
          duration: 2.8 + i * 0.6,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
          delay: 2.1 + i * 0.25,
        });
      });

      // pointer parallax — the composition leans away from the cursor
      const wrap = root.current?.querySelector(".bars-wrap") as HTMLElement | null;
      if (wrap) {
        const qx = gsap.quickTo(wrap, "x", { duration: 1, ease: "power3.out" });
        const onMove = (e: PointerEvent) => qx((e.clientX / window.innerWidth - 0.5) * -28);
        window.addEventListener("pointermove", onMove);
        cleanupFns.push(() => window.removeEventListener("pointermove", onMove));
      }
      gsap.to(".hero-copy", {
        yPercent: -14,
        opacity: 0.25,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, root);
    return () => {
      cleanupFns.forEach((fn) => fn());
      ctx.revert();
    };
  }, []);

  return (
    <section ref={root} className="blueprint relative flex min-h-[100svh] flex-col justify-end overflow-hidden bg-ink pt-28">
      {/* ambient glow, very restrained */}
      <div className="pulse-glow pointer-events-none absolute -right-40 top-1/4 h-[60vh] w-[60vh] rounded-full bg-red/10 blur-[140px]" aria-hidden />

      {/* the four rectangles */}
      <div className="bars-wrap pointer-events-none absolute inset-x-0 bottom-0 flex h-[30vh] items-end justify-center gap-2 px-3 opacity-90 sm:gap-3 md:inset-x-auto md:right-[4vw] md:h-[78vh] md:w-[56vw] md:justify-end md:gap-4 md:px-0 md:opacity-100" aria-hidden>
        {BARS.map((b, i) => (
          <div
            key={i}
            ref={(el) => { barsRef.current[i] = el; }}
            className="relative will-change-transform"
            style={{ height: b.h, width: b.w, backgroundColor: b.c, marginBottom: i % 2 ? "3%" : 0 }}
          >
            <span className="mono-label absolute left-2 top-3 hidden text-ink/60 md:block" style={{ writingMode: "vertical-rl" }}>
              {b.tag}
            </span>
            {i === 1 && <span className="absolute -top-3 left-1/2 h-2.5 w-2.5 -translate-x-1/2 bg-ink" />}
          </div>
        ))}
      </div>

      {/* copy */}
      <div className="hero-copy relative z-10 mx-auto w-full max-w-[1600px] px-5 pb-14 md:px-10 md:pb-20">
        <div className="hero-fade mb-6 flex translate-y-4 items-center gap-4 opacity-0">
          <span className="h-2 w-2 bg-red" />
          <span className="mono-label text-bone-dim">AutomateX — Intelligent Automation Studio</span>
        </div>
        <h1 className="font-display text-[15vw] leading-[0.92] text-bone sm:text-[13vw] lg:text-[8.2vw]">
          <span className="mask-line"><span>Replace</span></span>
          <span className="mask-line"><span className="text-red">Busywork</span></span>
          <span className="mask-line"><span>With Intelligence.</span></span>
        </h1>
        <div className="mt-8 flex max-w-xl flex-col gap-8 md:max-w-[40vw]">
          <p className="hero-fade translate-y-4 text-base leading-relaxed text-bone-dim opacity-0 md:text-lg">
            AutomateX designs AI agents and automation systems that run your repetitive operations end-to-end — precise, reliable, invisible. Your team ships; the busywork disappears.
          </p>
          <div className="hero-fade flex translate-y-4 flex-wrap items-center gap-6 opacity-0">
            <Magnetic>
              <PrimaryButton onClick={() => navigate("/contact")}>Book a Demo</PrimaryButton>
            </Magnetic>
            <GhostButton onClick={() => navigate("/services")}>Explore Services</GhostButton>
          </div>
        </div>
      </div>

      {/* bottom meta + scroll cue */}
      <div className="hero-fade relative z-10 mx-auto flex w-full max-w-[1600px] translate-y-4 items-center justify-between border-t border-line bg-ink/85 px-5 py-4 opacity-0 md:bg-transparent md:px-10">
        <span className="mono-label text-bone-mute">Est. 2019 — London / Remote</span>
        <span className="mono-label hidden text-bone-mute sm:block">140+ systems deployed</span>
        <span className="flex items-center gap-3">
          <span className="mono-label text-bone-mute">Scroll</span>
          <span className="relative block h-8 w-px overflow-hidden bg-line">
            <span className="cue-line absolute inset-0 bg-red" />
          </span>
        </span>
      </div>
    </section>
  );
}

function CapabilityBand() {
  const items = [
    "AI Automation",
    "Workflow Automation",
    "AI Agents",
    "Process Automation",
    "Custom AI",
    "Integrations",
    "AI Automation",
    "Workflow Automation",
    "AI Agents",
    "Process Automation",
    "Custom AI",
    "Integrations",
    "AI Automation",
    "Work",
  ];
  return (
    <section className="relative border-y border-line" aria-label="Capabilities">
      <Marquee big items={items} textClass="text-ink" dotClass="bg-ink" className="bg-red py-7 md:py-10" />
      <Marquee big reverse slow items={items} outlineAlt textClass="text-bone/85" dotClass="bg-red" className="border-t border-line bg-ink py-7 md:py-10" />
    </section>
  );
}

function Positioning() {
  return (
    <section className="mx-auto max-w-[1600px] px-5 py-28 md:px-10 md:py-40">
      <Reveal><SectionTag index="01" label="What we actually do" /></Reveal>
      <div className="mt-10 max-w-5xl">
        <Reveal delay={0.05}>
          <p className="text-2xl font-semibold leading-snug text-bone md:text-[2.6rem] md:leading-[1.2]">
            <Typewriter
              text="Most companies don't have a people problem. They have a process problem — thousands of small human keystrokes pretending to be work."
              highlight="process problem"
            />
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-bone-dim">
            We find that hidden workload, then design intelligent systems that carry it permanently.
            Not software that assists your team. Systems that <em className="not-italic text-bone">are</em> the
            operation — so the humans left in the loop do only what humans should.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function ServicesIndex() {
  const { navigate } = useRouter();
  const sectionRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const mouse = useRef({ x: 0, y: 0, px: 0, py: 0 });

  useEffect(() => {
    const el = sectionRef.current;
    const prev = previewRef.current;
    if (!el || !prev || prefersReduced()) return;
    let raf = 0;
    const loop = () => {
      mouse.current.px += (mouse.current.x - mouse.current.px) * 0.12;
      mouse.current.py += (mouse.current.y - mouse.current.py) * 0.12;
      prev.style.transform = `translate(${mouse.current.px + 28}px, ${mouse.current.py - 110}px)`;
      raf = requestAnimationFrame(loop);
    };
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      mouse.current.x = e.clientX - r.left;
      mouse.current.y = e.clientY - r.top;
    };
    el.addEventListener("mousemove", onMove);
    raf = requestAnimationFrame(loop);
    return () => {
      el.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative border-t border-line py-24 md:py-32">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <Reveal><SectionTag index="02" label="Capabilities" /></Reveal>
        <Reveal delay={0.08}>
          <h2 className="font-display mt-8 text-5xl text-bone md:text-7xl">
            The Automation <span className="text-outline-red">Index</span>
          </h2>
        </Reveal>
      </div>

      <div className="mx-auto mt-14 max-w-[1600px] px-5 md:px-10">
        {SERVICES.map((s, i) => (
          <Reveal key={s.id} delay={i * 0.04}>
            <button
              onClick={() => navigate("/services")}
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              className="group relative flex w-full items-baseline justify-between gap-4 border-t border-line py-7 text-left last:border-b md:py-9"
              data-cursor="view"
            >
              <span className="absolute inset-0 origin-bottom scale-y-0 bg-red transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100" aria-hidden />
              <span className="relative flex items-baseline gap-5 md:gap-10">
                <span className="mono-label text-bone-mute transition-colors duration-300 group-hover:text-ink/70">{s.index}</span>
                <span className="font-display text-3xl text-bone transition-all duration-500 group-hover:translate-x-3 group-hover:text-ink sm:text-4xl md:text-6xl">
                  {s.title}
                </span>
              </span>
              <span className="mono-label relative hidden max-w-[16rem] text-right text-bone-dim transition-colors duration-300 group-hover:text-ink/80 md:block">
                {s.tagline}
              </span>
            </button>
          </Reveal>
        ))}
      </div>

      {/* cursor-following preview */}
      <div
        ref={previewRef}
        className="pointer-events-none absolute left-0 top-0 z-20 hidden w-72 overflow-hidden border border-line opacity-0 transition-opacity duration-300 lg:block"
        style={{ opacity: active !== null ? 1 : 0 }}
        aria-hidden
      >
        {active !== null && (
          <>
            <SilhouetteScene variant={SERVICES[active].scene} parallax={false} className="h-40" />
            <div className="bg-coal px-4 py-3">
              <p className="mono-label text-red">{SERVICES[active].index} — {SERVICES[active].title}</p>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

function Process() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReduced()) return;
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track || window.innerWidth < 1024) return;
    const distance = () => track.scrollWidth - window.innerWidth + 80;
    const tween = gsap.to(track, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => "+=" + distance(),
        scrub: 1,
        pin: true,
        invalidateOnRefresh: true,
      },
    });
    const bar = gsap.to(barRef.current, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { trigger: section, start: "top top", end: () => "+=" + distance(), scrub: 1 },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      bar.scrollTrigger?.kill();
      bar.kill();
    };
  }, []);

  const stages = [
    { id: "discover", name: "Discover", copy: "We embed with your team and map the real process — every handoff, exception and hidden keystroke gets named.", detail: "Process mining · interviews · audit" },
    { id: "design", name: "Design", copy: "The future state drawn precisely: what runs itself, what routes to humans, where judgment stays.", detail: "Architecture · autonomy map · metrics" },
    { id: "automate", name: "Automate", copy: "Built in vertical slices — one real workflow running on real data, producing results every week.", detail: "Agents · pipelines · guardrails" },
    { id: "deploy", name: "Deploy", copy: "Shadow mode, then supervised, then full autonomy. The system earns its clearance before holding keys.", detail: "Shadow runs · training · rollout" },
    { id: "optimize", name: "Optimize", copy: "We instrument everything, monitor drift, and expand autonomy as confidence compounds.", detail: "Dashboards · drift alerts · expansion" },
  ];

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-coal">
      {/* desktop: pinned horizontal journey */}
      <div className="hidden h-screen flex-col justify-center lg:flex">
        <div className="mx-auto w-full max-w-[1600px] px-10">
          <div className="flex items-center justify-between">
            <SectionTag index="03" label="How we work" />
            <span className="mono-label text-bone-mute">Discover → Optimize</span>
          </div>
          <div className="mt-8 h-px w-full origin-left scale-x-0 bg-red" ref={barRef} />
        </div>
        <div ref={trackRef} className="mt-10 flex w-max gap-10 pl-10 pr-24 will-change-transform">
          {stages.map((s, i) => (
            <article key={s.id} className="flex w-[58vw] shrink-0 flex-col justify-between border border-line bg-ink p-10">
              <div className="flex items-start justify-between">
                <span className="font-display text-7xl text-red">{`0${i + 1}`}</span>
                <span className="mt-4 h-3 w-3 bg-red" aria-hidden />
              </div>
              <div>
                <h3 className="font-display text-5xl text-bone">{s.name}</h3>
                <p className="mt-5 max-w-md text-lg leading-relaxed text-bone-dim">{s.copy}</p>
                <p className="mono-label mt-8 text-bone-mute">{s.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* mobile / tablet: vertical journey with drawn rail */}
      <div className="px-5 py-24 lg:hidden md:px-10">
        <SectionTag index="03" label="How we work" />
        <h2 className="font-display mt-8 text-5xl text-bone">The Journey</h2>
        <div className="relative mt-12 border-l border-line pl-8">
          {stages.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.05} className="relative pb-12 last:pb-0">
              <span className="absolute -left-[37px] top-2 h-3 w-3 bg-red" aria-hidden />
              <p className="mono-label text-red">0{i + 1}</p>
              <h3 className="font-display mt-2 text-3xl text-bone">{s.name}</h3>
              <p className="mt-3 leading-relaxed text-bone-dim">{s.copy}</p>
              <p className="mono-label mt-4 text-bone-mute">{s.detail}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function SelectedWork() {
  useEffect(() => {
    if (prefersReduced()) return;
    const tweens = gsap.utils.toArray<HTMLElement>("[data-workscene]").map((el) =>
      gsap.fromTo(el, { yPercent: 7 }, {
        yPercent: -7,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
      })
    );
    return () => tweens.forEach((t) => { t.scrollTrigger?.kill(); t.kill(); });
  }, []);

  return (
    <section className="py-24 md:py-36">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <Reveal><SectionTag index="04" label="Selected work" /></Reveal>
        <Reveal delay={0.08}>
          <h2 className="font-display mt-8 max-w-3xl text-5xl leading-tight text-bone md:text-7xl">
            Systems in the wild.
          </h2>
        </Reveal>
      </div>
      <div className="mt-16 flex flex-col gap-24 md:gap-36">
        {PROJECTS.map((p, i) => (
          <article key={p.id} className="mx-auto w-full max-w-[1600px] px-5 md:px-10">
            <Reveal>
              <div className="mb-5 flex items-center justify-between">
                <span className="mono-label text-red">{p.sector}</span>
                <span className="mono-label text-bone-mute">Case {`0${i + 1}`}</span>
              </div>
            </Reveal>
            <Reveal delay={0.05} y={64}>
              <div className="group relative h-[52vh] overflow-hidden md:h-[68vh]" data-cursor="view">
                <div data-workscene className="h-full w-full will-change-transform">
                  <SilhouetteScene variant={p.scene} className="h-full w-full scale-[1.15] transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.24]" />
                </div>
                <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent p-6 pt-24 md:flex-row md:items-end md:justify-between md:p-10">
                  <div>
                    <p className="mono-label mb-2 text-bone/70">{p.client}</p>
                    <h3 className="font-display text-4xl text-bone md:text-6xl">{p.title}</h3>
                  </div>
                  <p className="max-w-sm text-sm leading-relaxed text-bone/80 md:text-base">{p.summary}</p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-6 grid grid-cols-3 divide-x divide-line border border-line">
                {p.metrics.map((m) => (
                  <div key={m.label} className="px-4 py-6 text-center md:px-8">
                    <p className="font-display text-3xl text-red md:text-5xl">{m.value}</p>
                    <p className="mono-label mt-2 text-bone-mute">{m.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </article>
        ))}
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="border-y border-line bg-coal">
      <div className="mx-auto grid max-w-[1600px] grid-cols-2 md:grid-cols-4">
        {[
          { v: 140, s: "+", l: "Systems deployed" },
          { v: 9, s: "", l: "Industries served" },
          { v: 312, s: "k", l: "Hours returned / yr" },
          { v: 99, s: ".9%", l: "Pipeline uptime" },
        ].map((st, i) => (
          <div key={st.l} className={`px-6 py-12 md:py-16 ${i > 0 ? "border-l border-line" : ""} ${i === 2 ? "max-md:border-l-0" : ""} ${i >= 2 ? "max-md:border-t max-md:border-line" : ""}`}>
            <p className="font-display text-5xl text-bone md:text-6xl">
              <Counter value={st.v} suffix={st.s} />
            </p>
            <p className="mono-label mt-3 text-bone-mute">{st.l}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Why() {
  const points = [
    { t: "Outcome-priced engagements", c: "We tie our fees to the hours and errors we remove. If the system doesn't pay for itself, we haven't finished." },
    { t: "Systems thinking, not tool-selling", c: "We're vendor-neutral. If n8n solves it, we won't build custom. If only custom works, we won't pretend a tool will." },
    { t: "Engineers who sit in your ops", c: "Our people shadow your team before writing a line. The automation fits the work, not the other way around." },
    { t: "Built to outlive us", c: "Documented, observable, and owned by you. Every system ships with the keys in your hand." },
  ];
  return (
    <section className="mx-auto max-w-[1600px] px-5 py-28 md:px-10 md:py-40">
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <Reveal><SectionTag index="05" label="Why AutomateX" /></Reveal>
            <Reveal delay={0.08}>
              <h2 className="font-display mt-8 text-5xl leading-tight text-bone md:text-7xl">
                Built like an<br /><span className="text-red">operator,</span><br />not a vendor.
              </h2>
            </Reveal>
          </div>
        </div>
        <div className="lg:col-span-7">
          {points.map((p, i) => (
            <Reveal key={p.t} delay={i * 0.06}>
              <div className="group flex gap-6 border-t border-line py-8 md:gap-10">
                <span className="mono-label pt-1 text-red">0{i + 1}</span>
                <div>
                  <h3 className="text-xl font-bold text-bone transition-transform duration-500 group-hover:translate-x-2 md:text-2xl">{p.t}</h3>
                  <p className="mt-3 max-w-xl leading-relaxed text-bone-dim">{p.c}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  const { navigate } = useRouter();
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (prefersReduced()) { gsap.set(".cta-line > span", { y: 0 }); return; }
      gsap.fromTo(".cta-line > span", { y: "110%" }, {
        y: 0, duration: 1.1, ease: "expo.out", stagger: 0.1,
        scrollTrigger: { trigger: ref.current, start: "top 70%" },
      });
    }, ref);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={ref} className="blueprint relative overflow-hidden border-t border-line bg-ink py-32 md:py-48">
      <div className="pointer-events-none absolute bottom-0 left-1/2 flex -translate-x-1/2 items-end gap-2 opacity-25" aria-hidden>
        <span className="float-slower h-24 w-10 bg-blood" />
        <span className="float-slow h-40 w-12 bg-red" />
        <span className="float-slower h-16 w-8 bg-ember" style={{ animationDelay: "1.2s" }} />
        <span className="float-slow h-32 w-11 bg-red-hot" style={{ animationDelay: "0.6s" }} />
      </div>
      <div className="relative mx-auto max-w-[1600px] px-5 text-center md:px-10">
        <p className="mono-label mb-8 text-red">The busywork ends here</p>
        <h2 className="font-display text-[12vw] leading-[0.95] text-bone md:text-[7vw]">
          <span className="cta-line block overflow-hidden"><span className="block">Let's build</span></span>
          <span className="cta-line block overflow-hidden"><span className="block">your <span className="text-red">autopilot.</span></span></span>
        </h2>
        <div className="mt-12 flex flex-col items-center justify-center gap-6 sm:flex-row">
          <Magnetic><PrimaryButton onClick={() => navigate("/contact")}>Book a Demo</PrimaryButton></Magnetic>
          <a href="mailto:hello@automatex.studio" className="mono-label text-bone-dim underline decoration-red/50 underline-offset-4 transition-colors hover:text-bone">
            hello@automatex.studio
          </a>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <LaptopIntro />
      <Hero />
      <Positioning />
      <CapabilityBand />
      <ServicesIndex />
      <Process />
      <SelectedWork />
      <Stats />
      <Marquee
        mono
        slow
        items={["Logistics", "Healthcare", "Finance", "Legal", "Manufacturing", "Retail", "Energy", "SaaS", "Insurance"]}
        textClass="text-bone-mute"
        className="border-b border-line bg-ink py-4"
      />
      <Why />
      <FinalCTA />
    </>
  );
}
