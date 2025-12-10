import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "placehold.co",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "1337", // 👈 MUST match your Strapi URL
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "https://uneven-blaire-freelancerai-c3a824dc.koyeb.app/",
        port: "8000",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        pathname: "/**",
      }, 
      {
        protocol: "https",
        hostname: "https://uneven-blaire-freelancerai-c3a824dc.koyeb.app/",
        port: "8000",
        pathname: "/**",
      },
       {
        protocol: "https",
        hostname: "https://uneven-blaire-freelancerai-c3a824dc.koyeb.app/",
        port: "8000",
        pathname: "/uploads/**",
      },

    ],
  },
};

export default nextConfig;
