"use client";

import dynamic from "next/dynamic";
import { useIsClient, useMediaQuery } from "@/hooks/use-media-query";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
  loading: () => null,
});

/** Client-only, lazily loaded 3D canvas wrapper. */
export function SceneCanvas() {
  const isClient = useIsClient();
  const reduced = useMediaQuery("(prefers-reduced-motion: reduce)");

  if (!isClient || reduced) return null;

  return <HeroScene />;
}
