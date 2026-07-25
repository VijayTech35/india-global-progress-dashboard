"use client";

import { FileDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface PdfExportButtonProps {
  onClick: () => void;
  label?: string;
  className?: string;
  size?: "sm" | "md";
}

export function PdfExportButton({
  onClick,
  label = "Export PDF",
  className,
  size = "md",
}: PdfExportButtonProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "btn-secondary",
        size === "sm" && "!px-3 !py-1.5 !text-xs",
        className
      )}
    >
      <FileDown className={cn(size === "sm" ? "h-3 w-3" : "h-4 w-4")} />
      {label}
    </button>
  );
}
