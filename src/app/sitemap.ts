import type { MetadataRoute } from "next";
import { BRAND } from "@/data/brand";
import { BLOG_POSTS } from "@/data/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/lahore",
    "/dubai",
    "/houston",
    "/menu",
    "/catering",
    "/blog",
    "/locations",
  ].map((route) => ({
    url: `${BRAND.siteUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" || route === "/lahore" ? 1 : 0.85,
  }));

  const blogRoutes = BLOG_POSTS.map((post) => ({
    url: `${BRAND.siteUrl}/blog/${post.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.75,
  }));

  return [...staticRoutes, ...blogRoutes];
}
