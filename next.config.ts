import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

export default function config(phase: string): NextConfig {
  const dev = phase === PHASE_DEVELOPMENT_SERVER;
  return {
    devIndicators: false,
    // Only next dev uses the JS contact adapter. Pages serves the POST in production.
    ...(!dev && { output: "export", pageExtensions: ["ts", "tsx"] }),
    images: { unoptimized: true },
    turbopack: {
      rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
    },
  };
}
