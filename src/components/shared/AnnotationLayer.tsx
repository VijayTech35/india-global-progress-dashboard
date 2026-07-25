"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { AnnotationTooltip } from "@/components/shared/AnnotationTooltip";

interface AnnotationLayerProps {
  annotations: Array<{ year: number; text: string }>;
  children: React.ReactNode;
}

export function AnnotationLayer({ annotations, children }: AnnotationLayerProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {children}

      {annotations.length > 0 && (
        <div className="absolute right-2 top-2 z-10 flex flex-col items-end gap-1">
          {annotations.map((ann, i) => (
            <AnnotationTooltip key={`${ann.year}-${i}`} text={ann.text}>
              <button
                className={cn(
                  "flex h-5 w-5 items-center justify-center rounded-full",
                  "bg-saffron/90 text-[10px] font-bold text-ink",
                  "shadow-sm transition-all duration-200",
                  "hover:scale-110 hover:bg-saffron focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-saffron",
                  hovered ? "opacity-100" : "opacity-0"
                )}
                aria-label={`Annotation for ${ann.year}: ${ann.text}`}
              >
                {i + 1}
              </button>
            </AnnotationTooltip>
          ))}
        </div>
      )}
    </div>
  );
}
