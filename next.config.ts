import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Posts removed in the 2027 redesign.
  redirects: async () =>
    ["hello-world", "shadcn-mcp"].map((slug) => ({
      source: `/blog/local/${slug}`,
      destination: "/blog",
      permanent: false,
    })),
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "medium.com",
      },
      {
        protocol: "https",
        hostname: "cdn-images-1.medium.com",
      },
      {
        protocol: "https",
        hostname: "i.ytimg.com",
        pathname: "/vi/**",
      },
    ],
  },
};

export default nextConfig;
