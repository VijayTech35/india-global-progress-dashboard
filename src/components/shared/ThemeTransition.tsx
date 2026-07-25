"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

export function ThemeTransition() {
  const [visible, setVisible] = useState(false);
  const prevClass = useRef<string>(typeof document !== "undefined" ? document.documentElement.className : "");

  useEffect(() => {
    const html = document.documentElement;
    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (mutation.attributeName === "class") {
          const current = html.className;
          if (current !== prevClass.current) {
            const hadLight = prevClass.current.includes("light");
            const hasLight = current.includes("light");
            if (hadLight !== hasLight) {
              setVisible(true);
            }
            prevClass.current = current;
          }
        }
      }
    });

    observer.observe(html, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => setVisible(false), 400);
    return () => clearTimeout(timer);
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      className={cn(
        "fixed inset-0 z-[9999] pointer-events-none",
        "animate-[theme-flash_400ms_ease-out_forwards]"
      )}
      style={{
        background: "radial-gradient(circle at center, rgba(232,151,59,0.20), transparent 70%)",
      }}
    />
  );
}
