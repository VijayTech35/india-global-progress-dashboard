"use client";

import { useTheme } from "./useTheme";

export function useChartColors() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return {
    grid: isDark ? "#1C2B45" : "#D5CEBD",
    tooltipBg: isDark ? "#121B2E" : "#FFFFFF",
    tooltipBorder: isDark ? "#1C2B45" : "#D5CEBD",
    tooltipText: isDark ? "#F5F1E8" : "#0B1120",
    axisStroke: isDark ? "#1C2B45" : "#D5CEBD",
    axisText: isDark ? "#F5F1E8cc" : "#0B1120cc",
    saffron: "#E8973B",
    emerald: "#2FA88A",
    signalRed: "#D65A5A",
    paper: isDark ? "#F5F1E8" : "#0B1120",
  };
}
