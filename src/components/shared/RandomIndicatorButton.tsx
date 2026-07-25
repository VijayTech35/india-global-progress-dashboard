"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Shuffle } from "lucide-react";
import { cn } from "@/lib/utils";

interface RandomIndicatorButtonProps {
  className?: string;
}

export function RandomIndicatorButton({ className }: RandomIndicatorButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const navigateRandom = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/indicators");
      const data = await res.json();
      const slugs = (data.indicators ?? data ?? []).map((i: { slug: string }) => i.slug);
      if (slugs.length === 0) return;
      const slug = slugs[Math.floor(Math.random() * slugs.length)];
      router.push(`/indicators/${slug}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={navigateRandom}
      disabled={loading}
      className={cn("btn-secondary", loading && "opacity-50", className)}
    >
      <Shuffle className={cn("h-3 w-3", loading && "animate-spin")} />
      Random
    </button>
  );
}
