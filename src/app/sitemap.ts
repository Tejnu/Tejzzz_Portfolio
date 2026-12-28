import type { MetadataRoute } from "next";
import { projects } from "@/content/projects";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/work", "/gallery", "/films", "/about", "/contact", ...projects.map((p) => `/work/${p.slug}`)];
  return pages.map((p) => ({ url: site.url + p }));
}
