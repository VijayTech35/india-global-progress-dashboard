"use client";

import { Printer } from "lucide-react";
import { cn } from "@/lib/utils";

interface ComparisonPrintButtonProps {
  codes: string[];
  className?: string;
}

export function ComparisonPrintButton({ codes, className }: ComparisonPrintButtonProps) {
  const print = () => {
    const url = `/api/compare/print?codes=${codes.join(",")}`;
    window.open(url, "_blank");
  };

  return (
    <button onClick={print} className={cn("btn-secondary", className)}>
      <Printer className="h-3 w-3" />
      Print
    </button>
  );
}
