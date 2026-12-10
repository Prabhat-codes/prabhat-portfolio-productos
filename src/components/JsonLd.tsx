import type { SiteContent } from "@/content/types";
import { personJsonLd } from "@/lib/profile";

// Structured data for search engines and AI tools. Rendered on the server.
export default function JsonLd({ content }: { content: SiteContent }) {
  const json = JSON.stringify(personJsonLd(content)).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
