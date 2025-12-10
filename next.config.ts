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
        hostname: "https://ai-job-backend-fghs.onrender.com/",
        pathname: "/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        pathname: "/**",
      }, 
      {
        protocol: "https",
        hostname: "https://ai-job-backend-fghs.onrender.com/",
        pathname: "/**",
      },
       {
        protocol: "https",
        hostname: "https://ai-job-backend-fghs.onrender.com/",
        pathname: "/uploads/**",
      },

    ],
  },
};

export default nextConfig;
