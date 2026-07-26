import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://bharatmeridian.in";
  const routes = [
    { path: "", priority: 1 },
    { path: "/dashboard", priority: 0.9 },
    { path: "/explorer", priority: 0.8 },
    { path: "/compare", priority: 0.8 },
    { path: "/simulator", priority: 0.8 },
    { path: "/report-generator", priority: 0.8 },
    { path: "/compare-presets", priority: 0.7 },
    { path: "/search", priority: 0.7 },
    { path: "/map", priority: 0.7 },
    { path: "/trends", priority: 0.7 },
    { path: "/regions", priority: 0.7 },
    { path: "/matrix", priority: 0.6 },
    { path: "/watchlist", priority: 0.6 },
    { path: "/data-status", priority: 0.5 },
    { path: "/methodology", priority: 0.5 },
    { path: "/api-docs", priority: 0.3 },
  ];

  return routes.map((route) => ({
    url: `${base}${route.path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route.priority,
  }));
}
