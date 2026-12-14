import type { MetadataRoute } from "next";
import { areas, shippingBase } from "@/lib/florida-shipping-areas";
import { stateHub, statePath, stateShipping } from "@/lib/state-shipping";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.arkautologistics.com";
  const urls = new Set(["", "/contact", shippingBase, ...areas.map(({ slug }) => shippingBase + "/" + slug), stateHub, ...stateShipping.map(statePath)]);
  return [...urls].map((path) => ({ url: base + path }));
}
