"use client";

import { Share2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface TwitterShareButtonProps {
  text: string;
  url?: string;
  className?: string;
}

export function TwitterShareButton({ text, url, className }: TwitterShareButtonProps) {
  const share = () => {
    const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url || window.location.href)}`;
    window.open(tweetUrl, "_blank", "width=600,height=400");
  };

  return (
    <button onClick={share} className={cn("inline-flex items-center gap-1.5 rounded-lg border border-horizon/30 bg-panel px-3 py-1.5 text-xs text-paper-muted transition-all hover:border-saffron/30 hover:text-paper", className)}>
      <Share2 className="h-3 w-3" />
      Tweet
    </button>
  );
}
