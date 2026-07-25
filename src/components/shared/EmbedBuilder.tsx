"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Code, Copy, Check } from "lucide-react";
import { useToast } from "@/components/shared/Toast";

interface EmbedBuilderProps {
  url: string;
  title: string;
}

export function EmbedBuilder({ url, title }: EmbedBuilderProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const { toast } = useToast();

  const embedCode = `<iframe src="${url}" width="100%" height="600" frameborder="0" title="${title} — Bharat Meridian"></iframe>`;

  const copyEmbed = () => {
    navigator.clipboard.writeText(embedCode).then(() => {
      setCopied(true);
      toast("Embed code copied", "success");
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="inline-flex items-center gap-1.5 rounded-lg border border-horizon/30 bg-panel px-3 py-1.5 text-xs text-paper-muted transition-all hover:border-saffron/30 hover:text-paper"
      >
        <Code className="h-3.5 w-3.5" />
        Embed
      </button>
      {open && (
        <div className="absolute left-0 top-full z-50 mt-2 w-96 rounded-xl border border-horizon/40 bg-panel p-4 shadow-2xl shadow-ink/60">
          <div className="mb-3 flex items-center justify-between">
            <span className="type-label text-saffron">Embed Code</span>
            <button onClick={() => setOpen(false)} className="text-paper-muted hover:text-paper text-xs">Close</button>
          </div>
          <pre className="overflow-x-auto rounded-lg bg-ink p-3 text-xs text-paper-muted/80 font-mono">{embedCode}</pre>
          <button
            onClick={copyEmbed}
            className="mt-3 flex items-center gap-1.5 rounded-lg bg-saffron/10 px-3 py-1.5 text-xs font-medium text-saffron transition-all hover:bg-saffron/20"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? "Copied!" : "Copy embed code"}
          </button>
        </div>
      )}
    </div>
  );
}
