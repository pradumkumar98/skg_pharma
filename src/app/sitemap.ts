import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/data/products";
import { absolute, pages } from "@/lib/seo";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...Object.keys(pages),
    ...PRODUCTS.map((p) => "/products/" + p.slug),
  ].map((path) => ({ url: absolute(path) }));
}
