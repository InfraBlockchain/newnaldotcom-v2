import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // the live site serves /ko/ and /zh/; keep the same URLs
  trailingSlash: true,
  // files the live static page exposed, still cached by social cards and
  // search engines: point them at their replacements
  async redirects() {
    return [
      { source: "/favicon.png", destination: "/apple-icon.png", permanent: true },
      { source: "/images/og-thumbnail.png", destination: "/n/images/og-en.png", permanent: true },
    ];
  },
};

export default nextConfig;
