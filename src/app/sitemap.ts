import type { MetadataRoute } from "next";
import { areas, shippingBase } from "@/lib/florida-shipping-areas";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.arkautologistics.com";
  return ["", "/contact", shippingBase, ...areas.map(({ slug }) => shippingBase + "/" + slug)]
    .map((path) => ({ url: base + path }));
}
