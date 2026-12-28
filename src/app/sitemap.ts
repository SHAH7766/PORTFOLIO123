import type { MetadataRoute } from "next";
import { site } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/salons", "/clinics"].map((path) => ({ url: site.url + path }));
}
