"use client";

import { useState } from "react";
import { Share2, Link2, Copy, Check, Code, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

interface ShareEmbedProps {
  url: string;
  title: string;
  className?: string;
}

export function ShareEmbed({ url, title, className }: ShareEmbedProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copiedEmbed, setCopiedEmbed] = useState(false);

  const embedCode = `<iframe src="${url}" width="100%" height="600" frameborder="0" title="${title} — Bharat Meridian"></iframe>`;

  const handleCopy = async (text: string, type: "link" | "embed") => {
    try {
      await navigator.clipboard.writeText(text);
      if (type === "link") {
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } else {
        setCopiedEmbed(true);
        setTimeout(() => setCopiedEmbed(false), 2000);
      }
    } catch {}
  };

  return (
    <div className={cn("relative", className)}>
      <button
        onClick={() => setOpen(!open)}
        className="btn-secondary !px-3 !py-1.5 !text-xs"
      >
        <Share2 className="h-3.5 w-3.5" />
        Share
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute right-0 top-full z-50 mt-2 w-80 glass-card rounded-xl p-4 shadow-xl animate-scale-in">
            <h4 className="mb-3 text-xs font-semibold text-paper">Share this page</h4>

            {/* Copy link */}
            <button
              onClick={() => handleCopy(url, "link")}
              className="mb-2 flex w-full items-center gap-2 rounded-lg border border-horizon/40 bg-horizon/20 px-3 py-2 text-left text-xs transition hover:border-saffron/30"
            >
              <Link2 className="h-3.5 w-3.5 shrink-0 text-paper-muted" />
              <span className="min-w-0 flex-1 truncate text-paper-muted">{url}</span>
              {copied ? (
                <Check className="h-3.5 w-3.5 shrink-0 text-emerald" />
              ) : (
                <Copy className="h-3.5 w-3.5 shrink-0 text-paper-muted/50" />
              )}
            </button>

            {/* Embed code */}
            <div>
              <h5 className="mb-1.5 flex items-center gap-1.5 text-[10px] font-medium text-paper-muted/50">
                <Code className="h-3 w-3" /> Embed
              </h5>
              <div className="relative">
                <pre className="overflow-auto rounded-lg border border-horizon/40 bg-horizon/20 p-2.5 text-[10px] text-paper-muted/70">
                  {embedCode}
                </pre>
                <button
                  onClick={() => handleCopy(embedCode, "embed")}
                  className="absolute right-1.5 top-1.5 rounded-md bg-horizon/60 p-1.5 text-paper-muted/50 transition hover:bg-horizon hover:text-paper"
                >
                  {copiedEmbed ? (
                    <Check className="h-3 w-3 text-emerald" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                </button>
              </div>
            </div>

            {/* Open in new tab */}
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex items-center gap-1.5 text-xs text-saffron hover:underline"
            >
              <ExternalLink className="h-3 w-3" /> Open in new tab
            </a>
          </div>
        </>
      )}
    </div>
  );
}
