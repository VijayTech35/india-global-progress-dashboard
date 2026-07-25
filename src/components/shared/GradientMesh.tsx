"use client";

export function GradientMesh() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 rounded-full bg-saffron/[0.03] blur-[120px] animate-[float-orb_20s_ease-in-out_infinite]" />
      <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 rounded-full bg-emerald/[0.03] blur-[120px] animate-[float-orb_25s_ease-in-out_infinite_reverse]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-1/3 h-1/3 rounded-full bg-saffron/[0.02] blur-[100px] animate-[float-orb_30s_ease-in-out_infinite]" />
    </div>
  );
}
