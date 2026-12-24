import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.1.201"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "utfs.io",
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "d9i7wgmc1q.ufs.sh",
      },
    ],
  },
  poweredByHeader: false,
  reactCompiler: true,
  // Font sudah pindah ke `next/font/local` (bukan `next/font/google`), sehingga
  // `optimizePackageImports` aman diaktifkan kembali untuk memangkas beban
  // barrel import ribuan icon/utilitas saat dev & build.
  experimental: {
    optimizePackageImports: ["@tabler/icons-react", "date-fns", "motion"],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
