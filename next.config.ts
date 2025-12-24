import type { NextConfig } from "next";

export default (phase: string, { defaultConfig }) => {
  if (phase?.endsWith("-build")) {
    process.env.MCP_NO_INITIAL = "true";
  }
  
  const isDemoMode = process.env.NEXT_PUBLIC_DEMO_MODE === "true";
  
  const nextConfig: NextConfig = {
    serverExternalPackages: ["@libsql/client"],
    // Hide dev indicators in demo mode
    devIndicators: isDemoMode ? false : undefined,
    /* config options here */
  };
  return nextConfig;
};
