import { cn } from "@/lib/utils";

interface CountryFlagProps {
  code: string;
  emoji?: string;
  name?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const sizeMap = {
  sm: "h-4 w-6 text-xs",
  md: "h-5 w-8 text-sm",
  lg: "h-7 w-10 text-base",
};

const emojiMap: Record<string, string> = {
  IN: "\uD83C\uDDEE\uD83C\uDDF3", US: "\uD83C\uDDFA\uD83C\uDDF8", CN: "\uD83C\uDDE8\uD83C\uDDF3",
  JP: "\uD83C\uDDEF\uD83C\uDDF5", DE: "\uD83C\uDDE9\uD83C\uDDEA", GB: "\uD83C\uDDEC\uD83C\uDDE7",
  FR: "\uD83C\uDDEB\uD83C\uDDF7", BR: "\uD83C\uDDE7\uD83C\uDDF7", KR: "\uD83C\uDDF0\uD83C\uDDF7",
  AU: "\uD83C\uDDE6\uD83C\uDDFA", CA: "\uD83C\uDDE8\uD83C\uDDE6", SG: "\uD83C\uDDF8\uD83C\uDDEC",
  AE: "\uD83C\uDDE6\uD83C\uDDEA", ID: "\uD83C\uDDEE\uD83C\uDDE9", NG: "\uD83C\uDDF3\uD83C\uDDEC",
  ZA: "\uD83C\uDDFF\uD83C\uDDE6", BD: "\uD83C\uDDE7\uD83C\uDDE9", MX: "\uD83C\uDDF2\uD83C\uDDFD",
  SA: "\uD83C\uDDF8\uD83C\uDDE6", NP: "\uD83C\uDDF3\uD83C\uDDF5", LK: "\uD83C\uDDF1\uD83C\uDDF0",
  NO: "\uD83C\uDDF3\uD83C\uDDF4", CH: "\uD83C\uDDE8\uD83C\uDDED", DK: "\uD83C\uDDE9\uD83C\uDDF0",
  SE: "\uD83C\uDDF8\uD83C\uDDEA", FI: "\uD83C\uDDEB\uD83C\uDDEE", IL: "\uD83C\uDDEE\uD83C\uDDF1",
  RU: "\uD83C\uDDF7\uD83C\uDDFA", TR: "\uD83C\uDDF9\uD83C\uDDF7", IT: "\uD83C\uDDEE\uD83C\uDDF9",
};

const alpha3ToAlpha2: Record<string, string> = {
  IND: "IN", USA: "US", CHN: "CN", JPN: "JP", DEU: "DE", GBR: "GB",
  FRA: "FR", BRA: "BR", KOR: "KR", AUS: "AU", CAN: "CA", SGP: "SG",
  ARE: "AE", IDN: "ID", NGA: "NG", ZAF: "ZA", BGD: "BD", MEX: "MX",
  SAU: "SA", NPL: "NP", LKA: "LK", NOR: "NO", CHE: "CH", DNK: "DK",
  SWE: "SE", FIN: "FI", ISR: "IL", RUS: "RU", TUR: "TR", ITA: "IT",
  PAK: "PK", EGY: "EG", THA: "TH", VNM: "VN", PHL: "PH",
  MYS: "MY", COL: "CO", PER: "PE", ARG: "AR", POL: "PL", NLD: "NL",
  BEL: "BE", AUT: "AT", IRL: "IE", NZL: "NZ", PRT: "PT", CZE: "CZ",
  ROU: "RO", HUN: "HU", HRV: "HR", BGR: "BG", SVK: "SK", SVN: "SI",
  LTU: "LT", LVA: "LV", EST: "EE", CYP: "CY", MLT: "MT", LUX: "LU",
  ISL: "IS", QAT: "QA", KWT: "KW", BHR: "BH", OMN: "OM", JOR: "JO",
  MAR: "MA", TUN: "TN", GHA: "GH", KEN: "KE", ETH: "ET", TZA: "TZ",
  UGA: "UG", CMR: "CM", CIV: "CI", SEN: "SN", MLI: "ML", BFA: "BF",
  NER: "NE", TCD: "TD", GAB: "GA", MOZ: "MZ", MWI: "MW", ZMB: "ZM",
  ZWE: "ZW", BWA: "BW", NAM: "NA", MDG: "MG", MUS: "MU", RWA: "RW",
  BDI: "BI", LSO: "LS", SWZ: "SZ", DJI: "DJ", COM: "KM", SYC: "SC",
};

function normalizeCode(code: string): string {
  const upper = code.toUpperCase();
  if (alpha3ToAlpha2[upper]) return alpha3ToAlpha2[upper];
  if (upper.length === 2) return upper;
  return upper.slice(0, 2);
}

export function CountryFlag({ code, emoji, name, size = "md", className }: CountryFlagProps) {
  const alpha2 = normalizeCode(code);
  const flagEmoji = emoji || emojiMap[alpha2] || "";
  const svgSrc = `https://flagcdn.com/${alpha2.toLowerCase()}.svg`;

  return (
    <span
      className={cn("inline-flex items-center gap-1.5", className)}
      title={name}
    >
      <span className={cn("inline-flex items-center justify-center overflow-hidden rounded-sm", sizeMap[size])}>
        {flagEmoji ? (
          <span className="leading-none">{flagEmoji}</span>
        ) : (
          <img
            src={svgSrc}
            alt={`${name || code} flag`}
            className="h-full w-full object-cover"
            loading="lazy"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
        )}
      </span>
      {name && (
        <span className="text-current">{name}</span>
      )}
    </span>
  );
}
