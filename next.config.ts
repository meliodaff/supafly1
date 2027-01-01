import type { NextConfig } from "next";

const remotePatterns: NonNullable<NextConfig["images"]>["remotePatterns"] = [
  {
    protocol: "https",
    hostname: "**.cloudfront.net",
  },
];

// Also automatically allow any custom CDN domain set in NEXT_PUBLIC_ASSET_BASE_URL
const rawAssetBase = process.env.NEXT_PUBLIC_ASSET_BASE_URL?.trim();
if (rawAssetBase) {
  const normalizedBase = /^https?:\/\//i.test(rawAssetBase)
    ? rawAssetBase
    : `https://${rawAssetBase}`;
  try {
    const parsed = new URL(normalizedBase);
    if (
      (parsed.protocol === "https:" || parsed.protocol === "http:") &&
      !parsed.hostname.endsWith(".cloudfront.net")
    ) {
      remotePatterns.push({
        protocol: parsed.protocol.replace(":", "") as "https" | "http",
        hostname: parsed.hostname,
      });
    }
  } catch {
    // Ignore malformed env value during config parsing
  }
}

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    // Serve directly from CloudFront in the browser so Referer headers are preserved
    unoptimized: true,
    remotePatterns,
  },
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
