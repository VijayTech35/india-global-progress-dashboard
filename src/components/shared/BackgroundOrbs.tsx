"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export function BackgroundOrbs() {
  const [mounted, setMounted] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => setMounted(true), []);

  if (!mounted || prefersReducedMotion) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        className="absolute -top-40 -right-40 h-[500px] w-[500px] rounded-full opacity-[0.07]"
        style={{
          background: "radial-gradient(circle, #E8973B 0%, transparent 70%)",
          animation: "float-orb 20s ease-in-out infinite",
        }}
      />
      <div
        className="absolute top-1/2 -left-60 h-[600px] w-[600px] rounded-full opacity-[0.05]"
        style={{
          background: "radial-gradient(circle, #2FA88A 0%, transparent 70%)",
          animation: "float-orb 25s ease-in-out infinite reverse",
        }}
      />
      <div
        className="absolute -bottom-40 right-1/3 h-[400px] w-[400px] rounded-full opacity-[0.04]"
        style={{
          background: "radial-gradient(circle, #E8973B 0%, transparent 70%)",
          animation: "float-orb 18s ease-in-out infinite 3s",
        }}
      />
      <div className="noise-bg absolute inset-0" />
    </div>
  );
}
