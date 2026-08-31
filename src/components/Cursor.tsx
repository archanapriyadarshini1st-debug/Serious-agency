import { useEffect, useRef, useState } from "react";
import { prefersReduced } from "./ui";

export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState("");
  const [hovering, setHovering] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine || prefersReduced()) return;
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let rx = x;
    let ry = y;
    let raf = 0;
    let visible = false;

    const move = (e: MouseEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!visible) {
        visible = true;
        if (dotRef.current) dotRef.current.style.opacity = "1";
        if (ringRef.current) ringRef.current.style.opacity = "1";
      }
      const target = (e.target as HTMLElement).closest("[data-cursor]") as HTMLElement | null;
      setLabel(target?.dataset.cursor === "click" ? "" : target?.dataset.cursor || "");
      setHovering(!!target);
    };
    const loop = () => {
      rx += (x - rx) * 0.16;
      ry += (y - ry) * 0.16;
      if (dotRef.current) dotRef.current.style.transform = `translate(${x}px, ${y}px) translate(-50%,-50%)`;
      if (ringRef.current) ringRef.current.style.transform = `translate(${rx}px, ${ry}px) translate(-50%,-50%)`;
      raf = requestAnimationFrame(loop);
    };
    const leave = () => {
      visible = false;
      if (dotRef.current) dotRef.current.style.opacity = "0";
      if (ringRef.current) ringRef.current.style.opacity = "0";
    };

    window.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseleave", leave);
    raf = requestAnimationFrame(loop);
    return () => {
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", leave);
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);

  if (!enabled) return null;

  return (
    <>
      <div
        ref={ringRef}
        className="cursor-ring pointer-events-none fixed left-0 top-0 z-[120] flex h-16 w-16 items-center justify-center rounded-full border border-bone/40 opacity-0 transition-[width,height,background-color,border-color] duration-300"
        style={{
          width: hovering ? 72 : 40,
          height: hovering ? 72 : 40,
          backgroundColor: hovering ? "rgba(18,70,229,0.92)" : "transparent",
          borderColor: hovering ? "rgba(18,70,229,0.92)" : "rgba(10,27,63,0.4)",
        }}
        aria-hidden
      >
        <span ref={labelRef} className="mono-label text-[0.55rem] text-ink" style={{ opacity: label ? 1 : 0 }}>
          {label}
        </span>
      </div>
      <div
        ref={dotRef}
        className="cursor-dot pointer-events-none fixed left-0 top-0 z-[121] h-1.5 w-1.5 rounded-full bg-red opacity-0"
        aria-hidden
        style={{ opacity: 0 }}
      />
    </>
  );
}
