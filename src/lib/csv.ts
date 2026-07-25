"use client";

interface CsvIndicator {
  name: string;
  category: string;
  unit: string;
  sourceOrg: string;
  higherIsBetter: boolean;
  india?: {
    rank: number | null;
    score: number | null;
  };
  rankings?: Array<{
    country: string;
    iso: string;
    rank: number;
    score: number;
  }>;
}

function escapeCsv(value: string): string {
  if (value.includes(",") || value.includes('"') || value.includes("\n")) {
    return `"${value.replace(/"/g, '""')}"`;
  }
  return value;
}

function downloadCsv(filename: string, csvContent: string) {
  const BOM = "\uFEFF";
  const blob = new Blob([BOM + csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function exportIndicatorCsv(indicator: CsvIndicator) {
  const headers = ["Rank", "Country", "ISO", "Score"];
  const rows = indicator.rankings?.map((r) => [
    String(r.rank),
    r.country,
    r.iso,
    r.score != null ? String(r.score) : "N/A",
  ]) ?? [];

  const csv = [
    `# ${indicator.name}`,
    `Category,${indicator.category}`,
    `Source,${indicator.sourceOrg}`,
    `Unit,${indicator.unit}`,
    `India Rank,${indicator.india?.rank != null ? `#${indicator.india.rank}` : "N/A"}`,
    `India Score,${indicator.india?.score != null ? String(indicator.india.score) : "N/A"}`,
    "",
    headers.map(escapeCsv).join(","),
    ...rows.map((row) => row.map(escapeCsv).join(",")),
  ].join("\n");

  downloadCsv(`${indicator.name.toLowerCase().replace(/\s+/g, "-")}-bharat-meridian.csv`, csv);
}

export function exportDashboardCsv(indicators: CsvIndicator[]) {
  const headers = ["Indicator", "Category", "Rank", "Score", "Source", "Unit"];
  const rows = indicators.map((ind) => [
    ind.name,
    ind.category,
    ind.india?.rank != null ? `#${ind.india.rank}` : "N/A",
    ind.india?.score != null ? String(ind.india.score) : "N/A",
    ind.sourceOrg,
    ind.unit,
  ]);

  const csv = [
    headers.map(escapeCsv).join(","),
    ...rows.map((row) => row.map(escapeCsv).join(",")),
  ].join("\n");

  downloadCsv("bharat-meridian-dashboard.csv", csv);
}
