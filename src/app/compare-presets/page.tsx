"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { usePageTitle } from "@/lib/hooks/usePageTitle";
import { Globe, Zap, ArrowRight, Users, Crown, MapPin } from "lucide-react";
import { cn } from "@/lib/utils";

interface Preset {
  id: string;
  name: string;
  description: string;
  countries: string[];
  icon: React.ReactNode;
  color: string;
}

const presets: Preset[] = [
  {
    id: "brics-vs-g7",
    name: "BRICS vs G7",
    description: "Compare the two major economic blocs — emerging economies vs established powers",
    countries: ["IN", "BR", "RU", "CN", "ZA", "US", "GB", "DE", "FR", "JP", "CA", "IT"],
    icon: <Zap className="h-5 w-5" />,
    color: "saffron",
  },
  {
    id: "south-asian-neighbors",
    name: "South Asian Neighbors",
    description: "How does India compare to its immediate neighborhood?",
    countries: ["IN", "PK", "BD", "LK", "NP", "BT", "MV", "AF"],
    icon: <MapPin className="h-5 w-5" />,
    color: "emerald",
  },
  {
    id: "nordic-model",
    name: "Nordic Model",
    description: "The gold standard for human development and governance",
    countries: ["IN", "SE", "NO", "DK", "FI", "IS"],
    icon: <Crown className="h-5 w-5" />,
    color: "saffron",
  },
  {
    id: "asian-giants",
    name: "Asian Giants",
    description: "The world's most populous nations compete across indicators",
    countries: ["IN", "CN", "ID", "PK", "BD", "JP", "PH", "VN"],
    icon: <Globe className="h-5 w-5" />,
    color: "emerald",
  },
  {
    id: "india-vs-china",
    name: "India vs China",
    description: "The definitive comparison of Asia's two largest economies",
    countries: ["IN", "CN"],
    icon: <Zap className="h-5 w-5" />,
    color: "saffron",
  },
  {
    id: "democratic-peers",
    name: "Democratic Peers",
    description: "Large democracies around the world — India, US, Brazil, and more",
    countries: ["IN", "US", "BR", "ID", "MX", "DE", "ZA", "AU"],
    icon: <Users className="h-5 w-5" />,
    color: "emerald",
  },
  {
    id: "developing-brics",
    name: "Developing BRICS+",
    description: "All current BRICS members and invitees",
    countries: ["IN", "BR", "RU", "CN", "ZA", "EG", "ET", "IR", "SA", "AE"],
    icon: <Globe className="h-5 w-5" />,
    color: "saffron",
  },
  {
    id: "g20-asia",
    name: "G20 Asia-Pacific",
    description: "Asia-Pacific members of the G20",
    countries: ["IN", "CN", "JP", "KR", "AU", "ID", "SA", "TR"],
    icon: <Crown className="h-5 w-5" />,
    color: "emerald",
  },
];

const colorMap: Record<string, string> = {
  saffron: "from-saffron/10 to-saffron/5 border-saffron/20 hover:border-saffron/40",
  emerald: "from-emerald/10 to-emerald/5 border-emerald/20 hover:border-emerald/40",
};

const iconColorMap: Record<string, string> = {
  saffron: "text-saffron bg-saffron/15",
  emerald: "text-emerald bg-emerald/15",
};

export default function ComparePresetsPage() {
  usePageTitle("Comparison Presets");
  const router = useRouter();

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="relative z-10"
    >
      <div className="mx-auto max-w-5xl px-4 py-8 lg:px-8">
        <Link
          href="/compare"
          className="mb-6 inline-flex items-center gap-1.5 text-sm text-paper-muted transition hover:text-saffron"
        >
          ← Back to Compare
        </Link>

        <div className="mb-8">
          <h1 className="heading-bar font-heading text-3xl font-bold text-paper">
            Comparison Presets
          </h1>
          <p className="mt-3 text-sm text-paper-muted">
            One-click to load curated country groupings for quick comparisons
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {presets.map((preset, i) => (
            <motion.button
              key={preset.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => {
                router.push(`/compare?countries=${preset.countries.join(",")}`);
              }}
              className={cn(
                "group flex flex-col items-start gap-3 rounded-xl border bg-gradient-to-br p-5 text-left transition-all duration-300",
                colorMap[preset.color]
              )}
            >
              <div className="flex items-center gap-3">
                <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg", iconColorMap[preset.color])}>
                  {preset.icon}
                </div>
                <div>
                  <h3 className="font-heading text-sm font-bold text-paper">{preset.name}</h3>
                  <span className="text-[10px] text-paper-muted/50">{preset.countries.length} countries</span>
                </div>
              </div>
              <p className="text-xs text-paper-muted/70">{preset.description}</p>
              <div className="flex items-center gap-1 text-xs font-medium text-saffron opacity-0 transition-opacity group-hover:opacity-100">
                Compare now <ArrowRight className="h-3 w-3" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
