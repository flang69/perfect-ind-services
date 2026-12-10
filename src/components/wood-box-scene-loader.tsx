"use client";

import dynamic from "next/dynamic";

const WoodBoxScene = dynamic(() => import("@/components/wood-box-scene"), {
  ssr: false,
  loading: () => (
    <div className="h-[360px] animate-pulse rounded-[28px] bg-[#ead9c7]" />
  ),
});

export default function WoodBoxSceneLoader({ dimensionScale }: { dimensionScale?: [number, number, number] }) {
  return <WoodBoxScene dimensionScale={dimensionScale} />;
}
