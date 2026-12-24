import type { MetadataRoute } from "next";
import { env } from "@/lib/env";

const SITE_URL = (env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(
  /\/+$/,
  "",
);

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/acara", "/berita"],
        disallow: [
          "/api/",
          "/dashboard/",
          "/home/",
          "/login",
          "/register-profile",
          "/complete-profile",
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
