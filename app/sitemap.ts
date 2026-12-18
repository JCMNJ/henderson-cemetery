import type { MetadataRoute } from "next";
import burialRecords from "./data/burial-records.json";

const origin = "https://www.hendersoncemetery.com";
const paths = [
  "/",
  "/history",
  "/burial-records",
  "/plot-maps",
  "/plot-maps/viewer",
  "/gallery",
  "/documents",
  "/documents/association-formation",
  "/documents/original-association-records",
  "/research",
  "/preservation",
  "/contact",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...paths.map((path) => ({ url: origin + path })),
    ...burialRecords.map(({ slug }) => ({
      url: `${origin}/burial-records/${encodeURIComponent(slug)}`,
    })),
  ];
}
