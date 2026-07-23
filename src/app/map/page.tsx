"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import WorldMap from "@/components/map/WorldMap";
import { cn } from "@/lib/utils";

interface IndicatorEntry {
  code: string;
  name: string;
  rank: number | null;
  score: number | null;
}

interface IndicatorMeta {
  slug: string;
  name: string;
}

interface CountryDetail {
  code: string;
  name: string;
  indicators: Array<{
    slug: string;
    name: string;
    rank: number | null;
    score: number | null;
  }>;
}

const INDICATORS: IndicatorMeta[] = [
  { slug: "hdi", name: "Human Development Index" },
  { slug: "gdp-per-capita", name: "GDP per Capita" },
  { slug: "literacy-rate", name: "Literacy Rate" },
  { slug: "life-expectancy", name: "Life Expectancy" },
  { slug: "internet-penetration", name: "Internet Penetration" },
];

export default function MapPage() {
  const [selectedIndicator, setSelectedIndicator] = useState(INDICATORS[0].slug);
  const [indicatorData, setIndicatorData] = useState<IndicatorEntry[]>([]);
  const [selectedCountry, setSelectedCountry] = useState<string | undefined>();
  const [countryDetail, setCountryDetail] = useState<CountryDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetch(`/api/indicators?slug=${selectedIndicator}`)
      .then((r) => r.json())
      .then((data: IndicatorEntry[]) => {
        setIndicatorData(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [selectedIndicator]);

  useEffect(() => {
    if (!selectedCountry) {
      setCountryDetail(null);
      return;
    }
    fetch(`/api/indicators/${selectedCountry}`)
      .then((r) => r.json())
      .then(setCountryDetail)
      .catch(() => setCountryDetail(null));
  }, [selectedCountry]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen bg-ink"
    >
      <div className="mx-auto max-w-screen-2xl px-4 py-6 lg:px-8">
        <header className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold text-paper">Meridian Map</h1>
            <p className="text-sm text-paper/50">
              Explore global indicators interactively
            </p>
          </div>
          <div className="flex items-center gap-3">
            <label
              htmlFor="indicator-select"
              className="text-sm text-paper/60"
            >
              Indicator
            </label>
            <select
              id="indicator-select"
              value={selectedIndicator}
              onChange={(e) => setSelectedIndicator(e.target.value)}
              className="rounded-lg border border-horizon bg-panel px-3 py-2 text-sm text-paper focus:border-saffron focus:outline-none focus:ring-1 focus:ring-saffron"
            >
              {INDICATORS.map((ind) => (
                <option key={ind.slug} value={ind.slug}>
                  {ind.name}
                </option>
              ))}
            </select>
          </div>
        </header>

        <div className="flex flex-col gap-6 lg:flex-row">
          <div className="flex-1 rounded-xl border border-horizon bg-panel p-4">
            {loading ? (
              <div className="flex h-[500px] items-center justify-center">
                <div className="h-8 w-8 animate-spin rounded-full border-2 border-saffron border-t-transparent" />
              </div>
            ) : (
              <WorldMap
                data={indicatorData}
                selectedIndicator={selectedIndicator}
                onSelect={setSelectedCountry}
                compareCountry={selectedCountry}
              />
            )}
          </div>

          <aside className="w-full shrink-0 lg:w-80">
            {selectedCountry && countryDetail ? (
              <motion.div
                key={selectedCountry}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3 }}
                className="rounded-xl border border-horizon bg-panel p-5"
              >
                <h2 className="mb-1 text-lg font-bold text-paper">
                  {countryDetail.name}
                </h2>
                <p className="mb-4 text-xs text-paper/40">
                  {selectedCountry}
                </p>
                <div className="space-y-3">
                  {countryDetail.indicators.map((ind) => (
                    <div
                      key={ind.slug}
                      className="rounded-lg border border-horizon/50 bg-ink/50 p-3"
                    >
                      <p className="text-xs text-paper/50">{ind.name}</p>
                      <div className="mt-1 flex items-baseline gap-3">
                        {ind.rank != null && (
                          <span className="text-sm font-semibold text-saffron">
                            #{ind.rank}
                          </span>
                        )}
                        {ind.score != null && (
                          <span className="text-sm text-emerald">
                            {ind.score.toFixed(1)}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <button
                  onClick={() => setSelectedCountry(undefined)}
                  className="mt-4 w-full rounded-lg border border-horizon py-2 text-xs text-paper/50 transition hover:border-saffron hover:text-paper"
                >
                  Clear Selection
                </button>
              </motion.div>
            ) : (
              <div className="flex h-48 items-center justify-center rounded-xl border border-dashed border-horizon bg-panel/50">
                <p className="text-sm text-paper/30">
                  Click a country on the map
                </p>
              </div>
            )}
          </aside>
        </div>
      </div>
    </motion.div>
  );
}
