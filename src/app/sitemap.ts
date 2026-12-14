import type { MetadataRoute } from "next";
import { origin, paths } from "@/seo";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return origin ? paths.map((path) => ({ url: origin + path })) : [];
}
