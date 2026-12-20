import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
  reactCompiler: true,
  allowedDevOrigins: ["b959-85-109-93-100.ngrok-free.app"],
  // Font sudah pindah ke `next/font/local` (bukan `next/font/google`), sehingga
  // `optimizePackageImports` aman diaktifkan kembali untuk memangkas beban
  // barrel import ribuan icon/utilitas saat dev & build.
  experimental: {
    optimizePackageImports: ["@tabler/icons-react", "date-fns", "motion"],
  },
};

export default nextConfig;
