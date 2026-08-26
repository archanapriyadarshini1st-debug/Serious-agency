"use client";

import dynamic from "next/dynamic";
import { Component, type ReactNode } from "react";
import { useIsClient, useMediaQuery } from "@/hooks/use-media-query";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => null,
});

/** Error boundary so a WebGL failure never breaks the page. */
export class SceneBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

/** CSS clay blob — used as the graceful fallback mascot. */
export function CssMascot() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="mascot-blob relative grid h-52 w-52 place-items-center md:h-64 md:w-64">
        <span className="mascot-eye !h-5 !w-4" />
        <span className="mascot-eye !h-5 !w-4" />
        <span className="mascot-smile !h-4 !w-9 !border-[5px]" />
      </div>
    </div>
  );
}

/** Client-only, lazily loaded 3D canvas wrapper with WebGL fallback. */
export function SceneCanvas() {
  const isClient = useIsClient();
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");

  if (!isClient || reduced) return null;

  return (
    <SceneBoundary fallback={<CssMascot />}>
      <HeroScene />
    </SceneBoundary>
  );
}
