import { getContent } from "@/lib/data";
import { llmsTxt } from "@/lib/profile";

export const revalidate = 60;

export async function GET() {
  return new Response(llmsTxt(await getContent()), { headers: { "content-type": "text/plain; charset=utf-8" } });
}
