"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";

export function ScrollProgress() {
  const [mounted, setMounted] = useState(false);
  const [progress, setProgress] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!mounted) return;
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [mounted]);

  if (!mounted || prefersReducedMotion) return null;

  return (
    <div className="fixed inset-x-0 top-0 z-[60] h-[2px]">
      <div
        className="h-full meridian-gradient transition-[width] duration-150 ease-out"
        style={{ width: `${progress}%` }}
      />
      {progress > 0 && (
        <div
          className="absolute right-0 top-0 h-2 w-2 -translate-y-[3px] rounded-full bg-saffron shadow-[0_0_8px_rgba(232,151,59,0.6)]"
          style={{ left: `${progress}%`, opacity: progress > 1 ? 1 : 0 }}
        />
      )}
    </div>
  );
}
