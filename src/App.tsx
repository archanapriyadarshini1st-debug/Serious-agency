import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { RouterProvider, useRouter, useIntercept } from "./lib/router";
import { Nav, Footer } from "./components/Chrome";
import Cursor from "./components/Cursor";
import { prefersReduced } from "./components/ui";
import Home from "./pages/Home";
import Services from "./pages/Services";
import Blog from "./pages/Blog";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Demo from "./pages/Demo";
import Privacy from "./pages/Privacy";

gsap.registerPlugin(ScrollTrigger);

const PAGES: Record<string, () => React.JSX.Element> = {
  "/": Home,
  "/services": Services,
  "/blogs": Blog,
  "/about": About,
  "/contact": Contact,
  "/demo": Demo,
  "/privacy": Privacy,
};

const PANEL_COLORS = ["#081c57", "#0a2e8f", "#1246e5", "#3e7bfa"];

function Shell() {
  const { path } = useRouter();
  const interceptRef = useIntercept();
  const [displayed, setDisplayed] = useState(path);
  const lenisRef = useRef<Lenis | null>(null);
  const panelsRef = useRef<(HTMLDivElement | null)[]>([]);
  const progressRef = useRef<HTMLDivElement>(null);
  const busy = useRef(false);

  /* global scroll progress signal */
  useEffect(() => {
    if (!progressRef.current) return;
    const tween = gsap.to(progressRef.current, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: { start: 0, end: "max", scrub: 0.4 },
    });
    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
    };
  }, [displayed]);

  /* smooth scrolling */
  useEffect(() => {
    if (prefersReduced()) return;
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    let raf = 0;
    const loop = (t: number) => {
      lenis.raf(t);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const finishSwap = useCallback((to: string) => {
    setDisplayed(to);
    window.scrollTo(0, 0);
    lenisRef.current?.scrollTo(0, { immediate: true });
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, []);

  /* page transition curtain — the four rectangles, again */
  useEffect(() => {
    interceptRef.current = (to, commit) => {
      if (busy.current) return;
      if (prefersReduced()) {
        commit();
        finishSwap(to);
        return;
      }
      busy.current = true;
      const panels = panelsRef.current.filter(Boolean) as HTMLDivElement[];
      const tl = gsap.timeline({
        onComplete: () => {
          busy.current = false;
          gsap.set(panels, { yPercent: 105 });
        },
      });
      tl.set(panels, { yPercent: 105 });
      tl.to(panels, { yPercent: 0, duration: 0.5, ease: "power4.inOut", stagger: 0.05 });
      tl.call(() => {
        commit();
        finishSwap(to);
      });
      tl.to(panels, { yPercent: -105, duration: 0.55, ease: "power4.inOut", stagger: 0.05 }, "+=0.06");
    };
    return () => {
      interceptRef.current = null;
    };
  }, [finishSwap, interceptRef]);

  /* handle back/forward instantly */
  useEffect(() => {
    if (path !== displayed) {
      setDisplayed(path);
      window.scrollTo(0, 0);
      lenisRef.current?.scrollTo(0, { immediate: true });
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }
  }, [path, displayed]);

  const Page = PAGES[displayed] ?? Home;

  return (
    <div className="grain relative min-h-screen bg-ink text-bone">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:bg-red focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <div ref={progressRef} className="fixed left-0 top-0 z-[106] h-[2px] w-full origin-left scale-x-0 bg-red" aria-hidden />
      <Cursor />
      <Nav />
      <motion.main
        id="main"
        key={displayed}
        initial={prefersReduced() ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      >
        <Page />
      </motion.main>
      <Footer />
      {/* transition curtain */}
      <div className="pointer-events-none fixed inset-0 z-[110] flex" aria-hidden>
        {PANEL_COLORS.map((c, i) => (
          <div
            key={i}
            ref={(el) => {
              panelsRef.current[i] = el;
            }}
            className="h-full flex-1 will-change-transform"
            style={{ backgroundColor: c, transform: "translateY(105%)" }}
          />
        ))}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <Shell />
    </RouterProvider>
  );
}
