"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Keyboard } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

const shortcuts = [
  { keys: ["/"], action: "Focus search", href: "/search" },
  { keys: ["d"], action: "Go to Dashboard", href: "/dashboard" },
  { keys: ["e"], action: "Go to Explorer", href: "/explorer" },
  { keys: ["c"], action: "Go to Compare", href: "/compare" },
  { keys: ["m"], action: "Go to Map", href: "/map" },
  { keys: ["t"], action: "Go to Trends", href: "/trends" },
  { keys: ["?"], action: "Toggle shortcuts panel", href: "" },
  { keys: ["Esc"], action: "Close this panel", href: "" },
];

export function KeyboardShortcuts() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function handler(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement) return;
      if (e.key === "?" || (e.shiftKey && e.key === "/")) {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
      if (e.key === "Escape" && open) {
        e.preventDefault();
        setOpen(false);
      }
    }
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open]);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-20 left-4 z-50 flex h-10 w-10 items-center justify-center rounded-xl border border-horizon/40 bg-panel/80 text-paper-muted backdrop-blur-sm transition-all hover:border-saffron/30 hover:text-saffron"
        aria-label="Keyboard shortcuts"
      >
        <Keyboard className="h-4 w-4" />
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-[90] bg-ink/60 backdrop-blur-sm"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="fixed left-1/2 top-1/2 z-[95] w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-horizon/40 bg-panel p-6 shadow-2xl shadow-ink/60"
            >
              <div className="mb-5 flex items-center justify-between">
                <h2 className="type-label text-saffron">Keyboard Shortcuts</h2>
                <button onClick={() => setOpen(false)} className="text-paper-muted hover:text-paper">
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="space-y-2">
                {shortcuts.map((s) => (
                  <div key={s.action} className="flex items-center justify-between rounded-lg px-3 py-2 hover:bg-horizon/20">
                    <span className="text-sm text-paper-muted">{s.action}</span>
                    <div className="flex gap-1">
                      {s.keys.map((k) => (
                        <kbd
                          key={k}
                          className="inline-flex h-6 min-w-[1.5rem] items-center justify-center rounded-md border border-horizon/60 bg-horizon/30 px-1.5 font-data text-[11px] text-paper"
                        >
                          {k}
                        </kbd>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
