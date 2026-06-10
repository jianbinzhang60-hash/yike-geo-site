import type { MetadataRoute } from "next";

import { getAllPosts } from "@/lib/blog";
import { absoluteUrl } from "@/lib/seo";

const staticRoutes = ["/", "/how/", "/pricing/", "/cases/", "/blog/", "/about/"];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-06-09");
  const staticItems = staticRoutes.map((route) => ({
    url: absoluteUrl(route),
    lastModified,
    changeFrequency: "weekly" as const,
    priority: route === "/" ? 1 : 0.8,
  }));

  const blogItems = getAllPosts().map((post) => ({
    url: absoluteUrl(`/blog/${post.slug}/`),
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticItems, ...blogItems];
}
