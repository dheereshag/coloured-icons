import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { SITE } from "@/constants/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("max");

  const base = new URL(SITE.url).origin;

  const routes = ["", "/about"].map((path) => ({
    url: `${base}${path || "/"}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: path === "" ? 1 : 0.7,
  }));

  return routes;
}
