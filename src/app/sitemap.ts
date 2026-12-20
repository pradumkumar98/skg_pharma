import type { MetadataRoute } from "next";
import { PRODUCTS } from "@/data/products";
import { absolute, pages } from "@/lib/seo";
export const dynamic = "force-static";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...Object.entries(pages).map(([path, [, , image]]) => ({
      url: absolute(path),
      images: [absolute("/images/" + image)],
    })),
    ...PRODUCTS.map((p) => ({
      url: absolute("/products/" + p.slug),
      images: [absolute(p.image)],
    })),
  ];
}
