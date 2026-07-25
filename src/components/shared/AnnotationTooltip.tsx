"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnnotationTooltipProps {
  text: string;
  children: React.ReactNode;
  className?: string;
}

export function AnnotationTooltip({ text, children, className }: AnnotationTooltipProps) {
  const [open, setOpen] = useState(false);

  return (
    <span
      className={cn("relative inline-block", className)}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {children}
      <AnimatePresence>
        {open && (
          <motion.span
            initial={{ opacity: 0, y: 4, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.96 }}
            transition={{ duration: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
            className={cn(
              "glass-card absolute bottom-full left-1/2 -translate-x-1/2 mb-2",
              "z-50 max-w-xs px-3 py-2",
              "text-xs font-body text-paper-muted",
              "whitespace-normal leading-relaxed",
              "pointer-events-none"
            )}
            role="tooltip"
          >
            {text}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
