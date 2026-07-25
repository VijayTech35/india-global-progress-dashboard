"use client";

import Link from "next/link";
import { ChevronRight, Home } from "lucide-react";
import { cn } from "@/lib/utils";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumb({ items, className }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={cn("mb-6", className)}>
      <ol className="flex flex-wrap items-center gap-1.5 text-xs">
        <li>
          <Link
            href="/"
            className="flex items-center gap-1 text-paper-muted/50 transition-colors hover:text-saffron"
          >
            <Home className="h-3 w-3" />
            <span>Home</span>
          </Link>
        </li>
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-1.5">
            <ChevronRight className="h-3 w-3 text-paper-muted/30" />
            {item.href ? (
              <Link
                href={item.href}
                className="text-paper-muted/50 transition-colors hover:text-saffron"
              >
                {item.label}
              </Link>
            ) : (
              <span className="text-paper">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
