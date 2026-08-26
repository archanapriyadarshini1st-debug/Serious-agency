"use client";

import dynamic from "next/dynamic";
import { useIsClient, useMediaQuery } from "@/hooks/use-media-query";
import { SceneBoundary } from "@/components/three/SceneCanvas";

const LabScene = dynamic(() => import("@/components/three/LabScene"), {
  ssr: false,
  loading: () => null,
});

function LabFallback() {
  return (
    <div
      className="flex h-full w-full items-center justify-center"
      aria-hidden
    >
      <div className="clay-orb grid h-56 w-56 place-items-center rounded-full md:h-72 md:w-72">
        <span className="display-serif text-6xl font-bold text-coral md:text-8xl">
          3D
        </span>
      </div>
    </div>
  );
}

/** Client-only WebGL showcase with graceful fallback. */
export function LabCanvas() {
  const isClient = useIsClient();
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");

  if (!isClient || reduced) return null;

  return (
    <SceneBoundary fallback={<LabFallback />}>
      <LabScene />
    </SceneBoundary>
  );
}
