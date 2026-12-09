import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Public values (safe to ship): project URL and publishable key. Env vars override them.
const url = process.env.NEXT_PUBLIC_SUPABASE_URL || "https://wabwirmejlvqorsjzokv.supabase.co";
const key =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "sb_publishable_22Rk7EVml531j6SPcZ6T1A_k8ijAoMz";

export const supabaseConfigured = Boolean(url && key);

let browserClient: SupabaseClient | null = null;

/** Client for the browser (admin panel); keeps the auth session. */
export function getBrowserClient(): SupabaseClient | null {
  if (!supabaseConfigured) return null;
  if (!browserClient) browserClient = createClient(url!, key!);
  return browserClient;
}

/** Stateless client for server components (public reads only). */
export function getServerClient(): SupabaseClient | null {
  if (!supabaseConfigured) return null;
  return createClient(url!, key!, { auth: { persistSession: false } });
}
