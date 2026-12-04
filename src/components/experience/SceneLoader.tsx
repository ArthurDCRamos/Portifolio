
"use client";

import dynamic from "next/dynamic";

const Scene = dynamic(() => import("./Scene"), {
  ssr: false,
  loading: () => (
    <div className="grid h-full w-full place-items-center bg-[#08090B]">
      <span className="font-mono text-xs tracking-[0.25em] text-[#C88A3D]">
        INITIALIZING 3D ENVIRONMENT...
      </span>
    </div>
  ),
});

export default function SceneLoader() {
  return (
    <div className="h-full w-full">
      <Scene />
    </div>
  );
}
