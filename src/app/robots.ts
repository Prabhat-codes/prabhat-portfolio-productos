import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/profile";

// Search engines and AI assistants are welcome everywhere except the editor.
const AI_BOTS = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-User", "Claude-SearchBot", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "CCBot"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: "/admin" },
      { userAgent: AI_BOTS, allow: "/", disallow: "/admin" },
    ],
    sitemap: `${siteUrl()}/sitemap.xml`,
  };
}
