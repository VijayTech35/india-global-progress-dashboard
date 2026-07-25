"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { usePageTitle } from "@/lib/hooks/usePageTitle";
import { ArrowLeft, Globe, Users, ChevronRight } from "lucide-react";
import { CountryFlag } from "@/components/shared/CountryFlag";
import { cn } from "@/lib/utils";

interface Region {
  name: string;
  countryCount: number;
  countries: Array<{ name: string; code: string }>;
}

export default function RegionsPage() {
  usePageTitle("Regional Insights");

  const [regions, setRegions] = useState<Region[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/regions")
      .then((r) => r.json())
      .then((d) => { setRegions(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="relative z-10">
      <div className="mx-auto max-w-5xl px-4 py-8 lg:px-8">
        <Link href="/map" className="mb-6 inline-flex items-center gap-1.5 text-sm text-paper-muted transition hover:text-saffron">
          <ArrowLeft className="h-4 w-4" /> Back to Map
        </Link>

        <div className="mb-8">
          <h1 className="heading-bar font-heading text-3xl font-bold text-paper">Regional Insights</h1>
          <p className="mt-3 text-sm text-paper-muted">
            Explore countries grouped by world region
          </p>
        </div>

        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="glass-card animate-pulse rounded-xl p-6">
                <div className="h-5 w-32 rounded bg-horizon/40" />
                <div className="mt-3 h-3 w-20 rounded bg-horizon/30" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {regions.map((region, i) => (
              <motion.div
                key={region.name}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <div className="glass-card glass-card-hover rounded-xl p-5">
                  <div className="mb-3 flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald/15 text-emerald">
                      <Globe className="h-4 w-4" />
                    </div>
                    <div>
                      <h3 className="font-heading text-sm font-bold text-paper">{region.name}</h3>
                      <span className="text-[10px] text-paper-muted/50">{region.countryCount} countries</span>
                    </div>
                  </div>

                  <div className="mb-3 flex flex-wrap gap-1.5">
                    {region.countries.slice(0, 8).map((c) => (
                      <Link
                        key={c.code}
                        href={`/countries/${c.code}`}
                        className="flex items-center gap-1 rounded-md border border-horizon/30 bg-horizon/20 px-2 py-1 text-[10px] text-paper-muted transition hover:border-saffron/30 hover:text-saffron"
                      >
                        <CountryFlag code={c.code} size="sm" />
                        {c.name}
                      </Link>
                    ))}
                    {region.countryCount > 8 && (
                      <span className="flex items-center px-2 py-1 text-[10px] text-paper-muted/40">
                        +{region.countryCount - 8} more
                      </span>
                    )}
                  </div>

                  <Link
                    href={`/map?region=${encodeURIComponent(region.name)}`}
                    className="flex items-center gap-1 text-xs text-saffron hover:underline"
                  >
                    View on map <ChevronRight className="h-3 w-3" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}
