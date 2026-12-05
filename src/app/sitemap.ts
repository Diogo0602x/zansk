import type { MetadataRoute } from "next";
import { cases } from "@/constants/cases";
import { navigation, site } from "@/constants/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    ...navigation.map((item) => item.href),
    ...cases.map((item) => `/cases/${item.slug}`),
  ];
  return paths.map((path) => ({ url: new URL(path, site.url).toString() }));
}
