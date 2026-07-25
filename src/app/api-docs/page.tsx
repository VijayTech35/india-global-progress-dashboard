"use client";

import { motion } from "framer-motion";
import { usePageTitle } from "@/lib/hooks/usePageTitle";
import { Breadcrumb } from "@/components/shared/Breadcrumb";
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/shared/ScrollReveal";
import { Code, Database, Globe, BarChart3, Search, TrendingUp, Copy, Check } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

const endpoints = [
  {
    method: "GET",
    path: "/api/indicators",
    description: "List all indicators grouped by category with latest values for India",
    icon: <Database className="h-4 w-4" />,
  },
  {
    method: "GET",
    path: "/api/indicators/[slug]",
    description: "Get detailed data for a single indicator, including rankings and historical data",
    icon: <BarChart3 className="h-4 w-4" />,
    params: ["slug — indicator slug (e.g., hdi, gdp-per-capita)", "year — optional year filter"],
  },
  {
    method: "GET",
    path: "/api/compare?codes=IN,US",
    description: "Compare indicators across multiple countries",
    icon: <Globe className="h-4 w-4" />,
    params: ["codes — comma-separated ISO 3166-1 alpha-2 codes (max 4)"],
  },
  {
    method: "GET",
    path: "/api/countries/[code]",
    description: "Get all indicator data for a specific country",
    icon: <Globe className="h-4 w-4" />,
    params: ["code — ISO 3166-1 alpha-2 code (e.g., IN, US)"],
  },
  {
    method: "GET",
    path: "/api/trends",
    description: "Get year-over-year rank changes — biggest improvers and decliners",
    icon: <TrendingUp className="h-4 w-4" />,
  },
  {
    method: "GET",
    path: "/api/search?q=hdi",
    description: "Full-text search across indicator names, sources, and categories",
    icon: <Search className="h-4 w-4" />,
    params: ["q — search query", "category — optional category filter"],
  },
  {
    method: "GET",
    path: "/api/indicators/compare-scatter?x=hdi&y=gdp",
    description: "Get scatter plot data comparing two indicators across all countries",
    icon: <BarChart3 className="h-4 w-4" />,
    params: ["x — slug of X-axis indicator", "y — slug of Y-axis indicator"],
  },
  {
    method: "POST",
    path: "/api/ai/chat",
    description: "Chat with AI about India's rankings using Claude",
    icon: <Code className="h-4 w-4" />,
    params: ["message — your question (JSON body)"],
  },
];

export default function ApiDocsPage() {
  usePageTitle("API Documentation");
  const [copiedPath, setCopiedPath] = useState<string | null>(null);

  const copyPath = (path: string) => {
    navigator.clipboard.writeText(`http://localhost:3000${path}`);
    setCopiedPath(path);
    setTimeout(() => setCopiedPath(null), 2000);
  };

  return (
    <div className="relative z-10">
      <div className="mx-auto max-w-5xl px-6 py-10 md:py-14">
        <Breadcrumb items={[{ label: "API Docs" }]} />
        <ScrollReveal>
          <div className="flex items-center gap-3 mb-2">
            <div className="h-1 w-8 rounded-full meridian-gradient" />
            <span className="type-label text-saffron">REST API</span>
          </div>
          <h1 className="type-section text-paper">API Documentation</h1>
          <p className="mt-2 max-w-xl text-sm text-paper-muted">
            Access all indicator data programmatically. All endpoints return JSON.
          </p>
        </ScrollReveal>

        <StaggerContainer className="mt-8 space-y-4">
          {endpoints.map((ep) => (
            <StaggerItem key={ep.path}>
              <div className="glass-card rounded-xl p-5">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-saffron/10 text-saffron">
                      {ep.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-emerald/15 px-1.5 py-0.5 text-[10px] font-bold text-emerald">{ep.method}</span>
                        <code className="font-mono text-sm text-paper">{ep.path}</code>
                      </div>
                      <p className="mt-1 text-xs text-paper-muted/60">{ep.description}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => copyPath(ep.path)}
                    className="shrink-0 text-paper-muted/40 hover:text-saffron transition-colors"
                  >
                    {copiedPath === ep.path ? <Check className="h-4 w-4 text-emerald" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>
                {ep.params && (
                  <div className="mt-3 ml-11 space-y-1">
                    {ep.params.map((p) => (
                      <div key={p} className="flex items-center gap-2 text-xs text-paper-muted/50">
                        <span className="h-1 w-1 rounded-full bg-saffron/40" />
                        <code className="font-mono">{p}</code>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </div>
  );
}
