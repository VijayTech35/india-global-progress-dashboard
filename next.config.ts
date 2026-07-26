import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@prisma/client", "@anthropic-ai/sdk"],
  poweredByHeader: false,
  compress: true,
};

export default nextConfig;
