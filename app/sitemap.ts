// app/sitemap.ts
import type { MetadataRoute } from "next";
import { prisma } from "@/lib/prisma";
import { SITE_URL } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: [string, number][] = [
    ["", 1.0],
    ["/about", 0.8],
    ["/mass-booking", 0.8],
    ["/homilies", 0.7],
    ["/catechism", 0.7],
    ["/ministries", 0.7],
    ["/give", 0.6],
    ["/contact", 0.6],
  ];

  const entries: MetadataRoute.Sitemap = pages.map(([path, priority]) => ({
    url: `${SITE_URL}${path}`,
    priority,
  }));

  try {
    const news = await prisma.parishNews.findMany({ select: { id: true, date: true } });
    for (const n of news) {
      entries.push({ url: `${SITE_URL}/news/${n.id}`, lastModified: n.date, priority: 0.5 });
    }
  } catch {
    // database unreachable at build time: sitemap still works with the static pages
  }

  return entries;
}