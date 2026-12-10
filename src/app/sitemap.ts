import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/profile";
import { getPosts } from "@/lib/data";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const url = siteUrl();
  const posts = await getPosts().catch(() => []);
  return [
    { url, changeFrequency: "weekly", priority: 1 },
    { url: `${url}/prabhat.md`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${url}/llms.txt`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${url}/blog`, changeFrequency: "weekly", priority: 0.6 },
    ...posts.map((p) => ({ url: `${url}/blog/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.5 })),
  ];
}
