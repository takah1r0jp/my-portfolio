import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "dvs-cover.kodansha.co.jp", pathname: "/**" },
      { protocol: "https", hostname: "cdn.kdkw.jp", pathname: "/**" },
      { protocol: "https", hostname: "www.j-n.co.jp", pathname: "/**" },
      { protocol: "https", hostname: "www.oreilly.co.jp", pathname: "/**" },
      { protocol: "https", hostname: "www.ohmsha.co.jp", pathname: "/**" },
      { protocol: "https", hostname: "www.hayakawa-online.co.jp", pathname: "/**" },
      {
        protocol: "https",
        hostname: "cover.openbd.jp",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "www.diamond.co.jp",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "publications.asahi.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "kanki-pub.co.jp",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "www.shinchosha.co.jp",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "b-bunshun.ismcdn.jp",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "toranomondou.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "hondana-image.s3.amazonaws.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "eijipress.co.jp",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
