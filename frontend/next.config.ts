import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin('./src/lib/i18n/request.ts');

const apiUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000"
const url = new URL(apiUrl)

const protocol = url.protocol.replace(":", "") as "http" | "https"

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: "10mb",
    },
  },

  images: {
    dangerouslyAllowLocalIP: true,
    remotePatterns: [
      {
        protocol,
        hostname: url.hostname,
        port: url.port || undefined,
        pathname: "/uploads/**",
      }
    ],
  },
};

export default withNextIntl(nextConfig);