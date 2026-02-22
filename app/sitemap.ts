import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/site";
import { services } from "@/lib/data/services";
import { locations } from "@/lib/data/locations";
import { blogPosts } from "@/lib/data/blog";
import { concerns } from "@/lib/data/concerns";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    "",
    "/services",
    "/about",
    "/team",
    "/gallery",
    "/reviews",
    "/membership",
    "/financing",
    "/contact",
    "/locations",
    "/blog",
    "/concerns"
  ];

  const staticEntries = staticRoutes.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8
  }));

  const serviceEntries = services.map((service) => ({
    url: `${siteConfig.url}/services/${service.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.85
  }));

  const locationEntries = locations.map((location) => ({
    url: `${siteConfig.url}/locations/${location.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.84
  }));

  const blogEntries = blogPosts.map((post) => ({
    url: `${siteConfig.url}/blog/${post.slug}`,
    lastModified: new Date(post.publishDate),
    changeFrequency: "monthly" as const,
    priority: 0.72
  }));

  const concernEntries = concerns.map((concern) => ({
    url: `${siteConfig.url}/concerns/${concern.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.75
  }));

  return [...staticEntries, ...serviceEntries, ...locationEntries, ...blogEntries, ...concernEntries];
}
