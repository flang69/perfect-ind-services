import type { NextConfig } from "next";
// Keep remote placeholder images browser-loaded in restricted/local dev networks.
const nextConfig: NextConfig = { images: { unoptimized: true, remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }] } };
export default nextConfig;
