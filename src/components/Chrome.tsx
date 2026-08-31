import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link, useRouter } from "../lib/router";
import { Magnetic, prefersReduced } from "./ui";

const LINKS = [
  { label: "Home", to: "/" },
  { label: "Services", to: "/services" },
  { label: "Blogs", to: "/blogs" },
  { label: "About", to: "/about" },
  { label: "Contact", to: "/contact" },
  { label: "Demo", to: "/demo" },
];

function Logo() {
  return (
    <Link to="/" className="group flex items-center gap-3" ariaLabel="AutomateX home">
      <span className="relative flex h-7 w-7 items-end gap-[3px]" aria-hidden>
        <span className="h-4 w-[9px] bg-red transition-all duration-500 group-hover:h-6" />
        <span className="h-6 w-[9px] bg-ember transition-all duration-500 group-hover:h-4" />
      </span>
      <span className="font-display text-xl tracking-wide text-bone">
        AUTOMATE<span className="text-red">X</span>
      </span>
    </Link>
  );
}

export function Nav() {
  const { path } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 30);
      setHidden(y > 340 && y > lastY.current && !open);
      lastY.current = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.header
        initial={prefersReduced() ? false : { y: -72 }}
        animate={{ y: hidden ? -80 : 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed inset-x-0 top-0 z-[100] transition-[background-color,border-color,padding] duration-500 ${
          scrolled ? "border-b border-line bg-ink/90 backdrop-blur-sm" : "border-b border-transparent"
        }`}
      >
        <div className={`mx-auto flex max-w-[1600px] items-center justify-between px-5 transition-all duration-500 md:px-10 ${scrolled ? "py-3" : "py-5"}`}>
          <Logo />
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
            {LINKS.map((l) => {
              const active = path === l.to;
              return (
                <Link key={l.to} to={l.to} className="group relative py-1 text-[0.8rem] font-medium tracking-[0.08em] uppercase" >
                  <span className={`transition-colors duration-300 ${active ? "text-red" : "text-bone-dim group-hover:text-bone"}`}>
                    {l.label}
                  </span>
                  <span
                    className={`absolute -bottom-0.5 left-0 h-px w-full origin-left bg-red transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                    aria-hidden
                  />
                </Link>
              );
            })}
          </nav>
          <div className="hidden lg:block">
            <Magnetic strength={0.3}>
              <Link to="/contact" className="group relative inline-flex items-center gap-2 overflow-hidden border border-red px-5 py-2.5">
                <span className="absolute inset-0 bg-red transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 translate-y-full" aria-hidden />
                <span className="mono-label text-[0.62rem] text-red transition-colors duration-300 group-hover:text-ink relative">Book a Demo</span>
              </Link>
            </Magnetic>
          </div>
          <button
            className="relative z-[110] flex h-10 w-10 flex-col items-center justify-center gap-[6px] lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            <span className={`h-[2px] w-6 bg-bone transition-all duration-400 ${open ? "translate-y-[4px] rotate-45" : ""}`} />
            <span className={`h-[2px] w-6 bg-bone transition-all duration-400 ${open ? "-translate-y-[4px] -rotate-45" : ""}`} />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[105] flex flex-col justify-between bg-ink px-6 pb-8 pt-24 lg:hidden"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile">
              {LINKS.map((l, i) => (
                <motion.div
                  key={l.to}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.06, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link to={l.to} onClick={() => setOpen(false)} className="group flex items-baseline gap-4 py-2">
                    <span className="mono-label text-red">0{i + 1}</span>
                    <span className={`font-display text-5xl ${path === l.to ? "text-red" : "text-bone"}`}>{l.label}</span>
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex items-end justify-between border-t border-line pt-6"
            >
              <div>
                <p className="mono-label text-bone-mute mb-2">Start a project</p>
                <a href="mailto:hello@automatex.studio" className="text-bone underline decoration-red underline-offset-4">
                  hello@automatex.studio
                </a>
              </div>
              <Link to="/contact" onClick={() => setOpen(false)} className="bg-red px-5 py-3 mono-label text-[0.65rem] text-ink">
                Book a Demo
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function Footer() {
  const { navigate } = useRouter();
  return (
    <footer className="relative border-t border-line bg-ink">
      <div className="mx-auto max-w-[1600px] px-5 pt-16 md:px-10">
        <div className="grid gap-12 pb-16 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="mono-label text-bone-mute mb-4">Intelligent Automation Studio</p>
            <p className="max-w-sm text-bone-dim leading-relaxed">
              We turn repetitive operations into intelligent systems — precise, reliable, and quietly running in the background of ambitious companies.
            </p>
            <div className="mt-8 flex items-end gap-[4px]" aria-hidden>
              <span className="h-8 w-3 bg-red" />
              <span className="h-12 w-3 bg-red-hot" />
              <span className="h-6 w-3 bg-ember" />
              <span className="h-10 w-3 bg-blood" />
            </div>
          </div>
          <div className="md:col-span-3">
            <p className="mono-label text-bone-mute mb-5">Sitemap</p>
            <ul className="space-y-3">
              {LINKS.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-bone-dim transition-colors hover:text-red">
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/privacy" className="text-bone-dim transition-colors hover:text-red">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
          <div className="md:col-span-4">
            <p className="mono-label text-bone-mute mb-5">Contact</p>
            <a href="mailto:hello@automatex.studio" className="block text-lg text-bone underline decoration-red/60 underline-offset-4 transition-colors hover:decoration-red">
              hello@automatex.studio
            </a>
            <p className="mt-4 text-bone-dim">
              4th Floor, Signal House
              <br />
              12 Relay Street, London EC2A
            </p>
            <div className="mt-6 flex gap-5">
              {["LinkedIn", "X", "GitHub"].map((s) => (
                <a key={s} href="#" onClick={(e) => e.preventDefault()} className="mono-label text-bone-dim transition-colors hover:text-red">
                  {s}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="overflow-hidden border-t border-line" aria-hidden>
        <p className="font-display text-outline whitespace-nowrap px-2 py-6 text-[16vw] leading-none opacity-40 select-none">
          AUTOMATEX
        </p>
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-3 px-5 py-5 md:flex-row md:items-center md:justify-between md:px-10">
          <p className="mono-label text-bone-mute">© 2026 AutomateX Studio — All systems operational</p>
          <button onClick={() => navigate("/")} className="mono-label text-bone-dim transition-colors hover:text-red">
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  );
}
