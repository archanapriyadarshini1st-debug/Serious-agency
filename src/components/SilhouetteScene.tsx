import { useEffect, useMemo, useRef } from "react";
import { prefersReduced } from "./ui";

/* deterministic pseudo-random from a seed */
function mulberry(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function ridge(seed: number, base: number, amp: number, peakAt?: number) {
  const rnd = mulberry(seed);
  const pts: string[] = [`M -20 720 L -20 ${base}`];
  const steps = 14;
  for (let i = 0; i <= steps; i++) {
    const x = (1240 / steps) * i - 20;
    let h = base - rnd() * amp;
    if (peakAt !== undefined) {
      const d = Math.abs(x - peakAt) / 620;
      h = base - amp * Math.max(0, 1 - d * d) * (0.75 + rnd() * 0.35);
    }
    pts.push(`L ${x.toFixed(0)} ${h.toFixed(0)}`);
  }
  pts.push("L 1240 720 Z");
  return pts.join(" ");
}

function Pine({ x, h, fill }: { x: number; h: number; fill: string }) {
  const w = h * 0.34;
  const tiers = 4;
  const shapes = [];
  for (let i = 0; i < tiers; i++) {
    const ty = 700 - h + (h * 0.78 * i) / tiers;
    const tw = (w * (i + 1.4)) / tiers;
    const th = (h * 0.42) / 1;
    shapes.push(`M ${x} ${ty} L ${x - tw / 2} ${ty + th} L ${x + tw / 2} ${ty + th} Z`);
  }
  return <path d={shapes.join(" ")} fill={fill} />;
}

function treeLine(seed: number, count: number, minH: number, maxH: number, fill: string, offset = 0) {
  const rnd = mulberry(seed);
  const pines = [];
  for (let i = 0; i < count; i++) {
    const x = (1240 / count) * i + offset + rnd() * 30;
    const h = minH + rnd() * (maxH - minH);
    pines.push(<Pine key={i} x={x} h={h} fill={fill} />);
  }
  return pines;
}

const MAST_X = [600, 430, 760, 540];

export default function SilhouetteScene({
  variant = 0,
  parallax = true,
  className = "",
  light = true,
}: {
  variant?: number;
  parallax?: boolean;
  className?: string;
  light?: boolean;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const layersRef = useRef<(SVGGElement | null)[]>([]);

  const v = variant % 4;
  const far = useMemo(() => ridge(v * 7 + 1, 470, 250, MAST_X[v]), [v]);
  const mid = useMemo(() => ridge(v * 7 + 2, 540, 190, MAST_X[v] + 140), [v]);
  const near = useMemo(() => ridge(v * 7 + 3, 600, 120), [v]);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap || !parallax || prefersReduced()) return;
    let raf = 0;
    let tx = 0;
    let ty = 0;
    let cx = 0;
    let cy = 0;
    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    };
    const loop = () => {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      layersRef.current.forEach((g, i) => {
        if (g) g.style.transform = `translate(${cx * (i + 1) * 4}px, ${cy * (i + 1) * 2}px)`;
      });
      raf = requestAnimationFrame(loop);
    };
    wrap.addEventListener("pointermove", onMove);
    raf = requestAnimationFrame(loop);
    return () => {
      wrap.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(raf);
    };
  }, [parallax]);

  const sky = light ? "bg-[#eef4ff]" : "bg-[#0a1b3f]";
  const mx = MAST_X[v];

  return (
    <div ref={wrapRef} className={`relative overflow-hidden ${sky} ${className}`}>
      <svg viewBox="0 0 1200 700" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 h-full w-full" aria-hidden>
        {/* sun disc */}
        <circle cx={mx} cy={300} r={light ? 0 : 0} fill="none" />
        <g ref={(el) => { layersRef.current[0] = el; }}>
          <path d={far} fill={light ? "#b7cdff" : "#16357e"} opacity={light ? 0.85 : 0.55} />
        </g>
        <g ref={(el) => { layersRef.current[1] = el; }}>
          <path d={mid} fill={light ? "#5e8cff" : "#1e4ed8"} opacity={light ? 0.92 : 0.7} />
          {/* birds */}
          <g stroke={light ? "#0a2e8f" : "#f7faff"} strokeWidth="2.5" fill="none" opacity="0.7">
            <path d={`M ${mx + 150} 250 q 8 -8 16 0 M ${mx + 166} 250 q 8 -8 16 0`} />
            <path d={`M ${mx + 195} 275 q 6 -6 12 0 M ${mx + 207} 275 q 6 -6 12 0`} />
            <path d={`M ${mx + 120} 285 q 5 -5 10 0 M ${mx + 130} 285 q 5 -5 10 0`} />
          </g>
        </g>
        {/* signal mast */}
        <g ref={(el) => { layersRef.current[2] = el; }}>
          <g stroke={light ? "#0a1b3f" : "#050f33"} strokeWidth="5" fill="none">
            <path d={`M ${mx - 26} 700 L ${mx - 8} 420 M ${mx + 26} 700 L ${mx + 8} 420`} />
            <path d={`M ${mx - 22} 640 L ${mx + 22} 640 M ${mx - 19} 575 L ${mx + 19} 575 M ${mx - 15} 510 L ${mx + 15} 510 M ${mx - 11} 455 L ${mx + 11} 455`} />
            <path d={`M ${mx - 22} 640 L ${mx + 19} 575 M ${mx + 22} 640 L ${mx - 19} 575 M ${mx - 19} 575 L ${mx + 15} 510 M ${mx + 19} 575 L ${mx - 15} 510 M ${mx - 15} 510 L ${mx + 11} 455 M ${mx + 15} 510 L ${mx - 11} 455`} strokeWidth="3" />
          </g>
          <rect x={mx - 20} y={398} width={40} height={26} fill={light ? "#0a1b3f" : "#050f33"} />
          <path d={`M ${mx - 26} 398 L ${mx} 380 L ${mx + 26} 398 Z`} fill={light ? "#0a1b3f" : "#050f33"} />
          <line x1={mx} y1={380} x2={mx} y2={352} stroke={light ? "#0a1b3f" : "#050f33"} strokeWidth="3" />
          <circle cx={mx} cy={348} r={6} fill="#1246e5" className="beacon" />
        </g>
        <g ref={(el) => { layersRef.current[3] = el; }}>
          <path d={near} fill={light ? "#1246e5" : "#0a2e8f"} />
          {treeLine(v * 11 + 5, 26, 70, 150, light ? "#1246e5" : "#0a2e8f")}
          {treeLine(v * 11 + 9, 30, 110, 210, light ? "#0a2e8f" : "#050f33", 18)}
          <rect x={-20} y={668} width={1260} height={52} fill={light ? "#081c57" : "#050f33"} />
        </g>
      </svg>
    </div>
  );
}
