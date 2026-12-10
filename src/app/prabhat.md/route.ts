import { getContent } from "@/lib/data";
import { profileMarkdown } from "@/lib/profile";

export const revalidate = 60;

export async function GET() {
  return new Response(profileMarkdown(await getContent()), { headers: { "content-type": "text/markdown; charset=utf-8" } });
}
