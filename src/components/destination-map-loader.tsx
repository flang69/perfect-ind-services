"use client";

import dynamic from "next/dynamic";

const DestinationMap = dynamic(() => import("@/components/destination-map"), {
  ssr: false,
  loading: () => (
    <div className="h-[390px] animate-pulse rounded-[24px] bg-[#e8eef2]" />
  ),
});

export default function DestinationMapLoader() {
  return <DestinationMap />;
}
