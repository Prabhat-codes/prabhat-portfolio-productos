import { defaultContent } from "@/content/content";
import type { Post, SiteContent } from "@/content/types";
import { CONTENT_TABLE, POSTS_TABLE } from "./site";
import { getServerClient } from "./supabase";

/** Deep-merge saved content over the defaults so new fields never break the page. */
function merge<T>(base: T, over: unknown): T {
  if (over === null || over === undefined) return base;
  if (Array.isArray(base)) return (Array.isArray(over) ? over : base) as T;
  if (typeof base === "object" && base !== null && typeof over === "object") {
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    for (const [k, v] of Object.entries(over as Record<string, unknown>)) {
      out[k] = k in out ? merge(out[k], v) : v;
    }
    return out as T;
  }
  return over as T;
}

export async function getContent(): Promise<SiteContent> {
  const sb = getServerClient();
  if (!sb) return defaultContent;
  try {
    const { data, error } = await sb.from(CONTENT_TABLE).select("data").eq("id", "main").maybeSingle();
    if (error || !data) return defaultContent;
    return merge(defaultContent, data.data);
  } catch {
    return defaultContent;
  }
}

export async function getPosts(): Promise<Post[]> {
  const sb = getServerClient();
  if (!sb) return [];
  try {
    const { data, error } = await sb
      .from(POSTS_TABLE)
      .select("*")
      .eq("published", true)
      .order("published_at", { ascending: false });
    if (error || !data) return [];
    return data as Post[];
  } catch {
    return [];
  }
}

export async function getPost(slug: string): Promise<Post | null> {
  const sb = getServerClient();
  if (!sb) return null;
  try {
    const { data } = await sb.from(POSTS_TABLE).select("*").eq("slug", slug).eq("published", true).maybeSingle();
    return (data as Post) ?? null;
  } catch {
    return null;
  }
}
