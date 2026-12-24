import type { MetadataRoute } from "next";
import { prisma } from "@/lib/db";
import { safeDb } from "@/lib/db/safe";
import { env } from "@/lib/env";
import { getAllKabinet } from "@/server/data/kabinet";

export const revalidate = 3600;

const SITE_URL = (env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(
  /\/+$/,
  "",
);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [events, news] = await Promise.all([
    safeDb(
      () =>
        prisma.events.findMany({
          where: { environment: "production" },
          select: { slug: true, updatedAt: true },
          orderBy: { updatedAt: "desc" },
        }),
      [],
      "sitemap events",
    ),
    safeDb(
      () =>
        prisma.news.findMany({
          where: { environment: "production" },
          select: { slug: true, updatedAt: true },
          orderBy: { updatedAt: "desc" },
        }),
      [],
      "sitemap news",
    ),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/acara`,
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/berita`,
      changeFrequency: "daily",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/kabinet`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];

  const kabinetRoutes: MetadataRoute.Sitemap = getAllKabinet().flatMap(
    (division) =>
      division.members.map((member) => ({
        url: `${SITE_URL}/kabinet/${member.slug}`,
        changeFrequency: "monthly",
        priority: 0.6,
      })),
  );

  const eventRoutes: MetadataRoute.Sitemap = events.map((item) => ({
    url: `${SITE_URL}/acara/${item.slug}`,
    lastModified: item.updatedAt,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  const newsRoutes: MetadataRoute.Sitemap = news.map((item) => ({
    url: `${SITE_URL}/berita/${item.slug}`,
    lastModified: item.updatedAt,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...kabinetRoutes, ...eventRoutes, ...newsRoutes];
}
