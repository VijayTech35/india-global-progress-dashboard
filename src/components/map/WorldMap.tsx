"use client";

import { useRef, useEffect, useMemo, useState, useCallback } from "react";
import * as d3 from "d3";
import * as topojson from "topojson-client";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface CountryData {
  code: string;
  name: string;
  rank: number | null;
  score: number | null;
}

interface WorldMapProps {
  data: CountryData[];
  selectedIndicator: string;
  onSelect?: (code: string) => void;
  compareCountry?: string;
}

const WIDTH = 960;
const HEIGHT = 500;

export default function WorldMap({
  data,
  selectedIndicator,
  onSelect,
  compareCountry,
}: WorldMapProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const [topo, setTopo] = useState<any>(null);
  const [hovered, setHovered] = useState<{
    name: string;
    rank: number | null;
    score: number | null;
    x: number;
    y: number;
  } | null>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    fetch("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json")
      .then((r) => r.json())
      .then(setTopo);
  }, []);

  const dataMap = useMemo(() => {
    const m = new Map<string, CountryData>();
    data.forEach((d) => m.set(d.code, d));
    return m;
  }, [data]);

  const projection = useMemo(
    () => d3.geoNaturalEarth1().fitSize([WIDTH, HEIGHT], { type: "Sphere" }),
    []
  );

  const pathGen = useMemo(
    () => d3.geoPath(projection),
    [projection]
  );

  const colorScale = useMemo(() => {
    const validScores = data.filter((d) => d.score != null).map((d) => d.score!);
    if (validScores.length === 0)
      return d3.scaleSequential<string>().domain([0, 100]).interpolator(() => "#1C2B45");
    return d3
      .scaleSequential<string>()
      .domain([d3.min(validScores)!, d3.max(validScores)!])
      .interpolator(d3.interpolateRgb("#1C2B45", "#E8973B"));
  }, [data]);

  const countries = useMemo(() => {
    if (!topo) return [];
    return (topojson.feature(topo, topo.objects.countries) as any).features;
  }, [topo]);

  const indiaFeature = useMemo(
    () => countries.find((f: any) => f.id === "356"),
    [countries]
  );

  const compareFeature = useMemo(() => {
    if (!compareCountry) return null;
    return countries.find((f: any) => f.id === compareCountry);
  }, [countries, compareCountry]);

  const meridianLine = useMemo(() => {
    if (!indiaFeature || !compareFeature) return null;
    const indiaCentroid = pathGen.centroid(indiaFeature);
    const compareCentroid = pathGen.centroid(compareFeature);
    if (
      !indiaCentroid ||
      isNaN(indiaCentroid[0]) ||
      !compareCentroid ||
      isNaN(compareCentroid[0])
    )
      return null;
    const midX = (indiaCentroid[0] + compareCentroid[0]) / 2;
    const midY = Math.min(indiaCentroid[1], compareCentroid[1]) - 60;
    return {
      d: `M ${indiaCentroid[0]} ${indiaCentroid[1]} Q ${midX} ${midY} ${compareCentroid[0]} ${compareCentroid[1]}`,
      from: indiaCentroid,
      to: compareCentroid,
    };
  }, [indiaFeature, compareFeature, pathGen]);

  const isoToNum = useCallback(
    (numId: string): string | undefined => {
      for (const [iso, num] of Object.entries({
        AFG: "004",
        ALB: "008",
        DZA: "012",
        AND: "020",
        AGO: "024",
        ATG: "028",
        ARG: "032",
        ARM: "051",
        AUS: "036",
        AUT: "040",
        AZE: "031",
        BHS: "044",
        BHR: "048",
        BGD: "050",
        BRB: "052",
        BLR: "112",
        BEL: "056",
        BLZ: "084",
        BEN: "204",
        BWA: "072",
        BRA: "076",
        BRN: "096",
        BGR: "100",
        BFA: "854",
        BDI: "108",
        KHM: "116",
        CMR: "120",
        CAN: "124",
        CPV: "132",
        CAF: "140",
        TCD: "148",
        CHL: "152",
        CHN: "156",
        COL: "170",
        COM: "174",
        COG: "178",
        COD: "180",
        CRI: "188",
        CIV: "384",
        HRV: "191",
        CUB: "192",
        CZE: "203",
        DNK: "208",
        DJI: "262",
        DMA: "212",
        DOM: "214",
        ECU: "218",
        EGY: "818",
        SLV: "222",
        GNQ: "226",
        ERI: "232",
        EST: "233",
        ETH: "231",
        FJI: "242",
        FIN: "246",
        FRA: "250",
        GAB: "266",
        GMB: "270",
        GEO: "268",
        DEU: "276",
        GHA: "288",
        GRC: "300",
        GRD: "308",
        GTM: "320",
        GIN: "324",
        GNB: "624",
        GUY: "328",
        HTI: "332",
        HND: "340",
        HUN: "348",
        ISL: "352",
        IND: "356",
        IDN: "360",
        IRN: "364",
        IRQ: "368",
        IRL: "372",
        ISR: "376",
        ITA: "380",
        JAM: "388",
        JPN: "392",
        JOR: "400",
        KAZ: "398",
        KEN: "404",
        KIR: "296",
        PRK: "408",
        KOR: "410",
        KWT: "414",
        KGZ: "417",
        LAO: "418",
        LVA: "428",
        LBN: "422",
        LSO: "426",
        LBR: "430",
        LBY: "434",
        LIE: "438",
        LTU: "440",
        LUX: "442",
        MKD: "807",
        MDG: "450",
        MWI: "454",
        MYS: "458",
        MDV: "462",
        MLI: "466",
        MLT: "470",
        MRT: "478",
        MUS: "480",
        MEX: "484",
        MDA: "498",
        MCO: "492",
        MNG: "496",
        MNE: "499",
        MAR: "504",
        MOZ: "508",
        MMR: "104",
        NAM: "516",
        NPL: "524",
        NLD: "528",
        NZL: "554",
        NIC: "558",
        NER: "562",
        NGA: "566",
        NOR: "578",
        OMN: "512",
        PAK: "586",
        PAN: "591",
        PNG: "598",
        PRY: "600",
        PER: "604",
        PHL: "608",
        POL: "616",
        PRT: "620",
        QAT: "634",
        ROU: "642",
        RUS: "643",
        RWA: "646",
        KNA: "659",
        LCA: "662",
        VCT: "670",
        WSM: "882",
        SMR: "674",
        STP: "678",
        SAU: "682",
        SEN: "686",
        SRB: "688",
        SYC: "690",
        SLE: "694",
        SGP: "702",
        SVK: "703",
        SVN: "705",
        SLB: "090",
        SOM: "706",
        ZAF: "710",
        SSD: "728",
        ESP: "724",
        LKA: "144",
        SDN: "729",
        SUR: "740",
        SWZ: "748",
        SWE: "752",
        CHE: "756",
        SYR: "760",
        TWN: "158",
        TJK: "762",
        TZA: "834",
        THA: "764",
        TLS: "626",
        TGO: "768",
        TON: "776",
        TTO: "780",
        TUN: "788",
        TUR: "792",
        TKM: "795",
        UGA: "800",
        UKR: "804",
        ARE: "784",
        GBR: "826",
        USA: "840",
        URY: "858",
        UZB: "860",
        VUT: "548",
        VEN: "862",
        VNM: "704",
        YEM: "887",
        ZMB: "894",
        ZWE: "716",
      })) {
        if (num === numId) return iso;
      }
      return undefined;
    },
    []
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent, feature: any) => {
      const iso = isoToNum(feature.id);
      const entry = iso ? dataMap.get(iso) : undefined;
      setHovered({
        name: entry?.name ?? feature.properties?.name ?? "Unknown",
        rank: entry?.rank ?? null,
        score: entry?.score ?? null,
        x: e.clientX,
        y: e.clientY,
      });
    },
    [dataMap, isoToNum]
  );

  const handleClick = useCallback(
    (feature: any) => {
      const iso = isoToNum(feature.id);
      if (iso && onSelect) onSelect(iso);
    },
    [onSelect, isoToNum]
  );

  return (
    <div className="relative w-full">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        className="w-full h-auto"
        role="img"
        aria-label={`World map showing ${selectedIndicator}`}
      >
        <defs>
          <linearGradient id="meridian-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E8973B" />
            <stop offset="100%" stopColor="#2FA88A" />
          </linearGradient>
          <radialGradient id="sphere-gradient" cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#121B2E" />
            <stop offset="100%" stopColor="#0B1120" />
          </radialGradient>
        </defs>

        <rect width={WIDTH} height={HEIGHT} fill="#0B1120" />

        <path
          d={d3.geoGraticule10() as any}
          stroke="#1C2B45"
          strokeWidth={0.3}
          fill="none"
          opacity={0.5}
        />

        {countries.map((feature: any) => {
          const iso = isoToNum(feature.id);
          const entry = iso ? dataMap.get(iso) : undefined;
          const isIndia = feature.id === "356";
          const isCompare = compareCountry && iso === compareCountry;
          const isSelected = iso === compareCountry;

          let fill = "#1C2B45";
          if (isIndia) {
            fill = "#E8973B";
          } else if (isCompare) {
            fill = "#2FA88A";
          } else if (entry?.score != null) {
            fill = colorScale(entry.score);
          }

          return (
            <path
              key={feature.id}
              d={pathGen(feature) as string}
              fill={fill}
              stroke={isSelected ? "#2FA88A" : isIndia ? "#E8973B" : "#0B1120"}
              strokeWidth={isSelected || isIndia ? 1.5 : 0.5}
              className={cn(
                "transition-all duration-200 cursor-pointer",
                !prefersReducedMotion && "hover:brightness-150"
              )}
              onMouseMove={(e) => handleMouseMove(e, feature)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => handleClick(feature)}
            />
          );
        })}

        {meridianLine && (
          <g>
            <path
              d={meridianLine.d}
              fill="none"
              stroke="url(#meridian-gradient)"
              strokeWidth={3}
              strokeDasharray="8 4"
              strokeLinecap="round"
              opacity={0.85}
              className={cn(!prefersReducedMotion && "animate-dash")}
              style={
                !prefersReducedMotion
                  ? {
                      animation: "dash-move 2s linear infinite",
                    }
                  : undefined
              }
            />
            <circle cx={meridianLine.from[0]} cy={meridianLine.from[1]} r={5} fill="#E8973B" opacity={0.9} />
            <circle cx={meridianLine.to[0]} cy={meridianLine.to[1]} r={5} fill="#2FA88A" opacity={0.9} />
          </g>
        )}
      </svg>

      <AnimatePresence>
        {hovered && (
          <motion.div
            ref={tooltipRef}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.15 }}
            className="fixed z-50 pointer-events-none rounded-lg border border-horizon bg-panel px-3 py-2 shadow-xl"
            style={{ left: hovered.x + 12, top: hovered.y - 40 }}
          >
            <p className="text-sm font-semibold text-paper">{hovered.name}</p>
            {hovered.rank != null && (
              <p className="text-xs text-saffron">Rank: {hovered.rank}</p>
            )}
            {hovered.score != null && (
              <p className="text-xs text-emerald">
                Score: {hovered.score.toFixed(1)}
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-3 flex items-center gap-3 text-xs text-paper/60">
        <span>Low</span>
        <div
          className="h-3 flex-1 max-w-[200px] rounded-full"
          style={{
            background:
              "linear-gradient(to right, #1C2B45, #E8973B)",
          }}
        />
        <span>High</span>
      </div>

      <style jsx global>{`
        @keyframes dash-move {
          to {
            stroke-dashoffset: -24;
          }
        }
      `}</style>
    </div>
  );
}
