import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/contact", "/florida-car-shipping"].map((path) => ({
    url: "https://www.arkautologistics.com" + path,
  }));
}
