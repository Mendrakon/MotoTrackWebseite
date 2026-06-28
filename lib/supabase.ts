import {
  createClient as createSupabaseClient,
  type SupabaseClient,
} from "@supabase/supabase-js";

/**
 * Returns a Supabase client, or `null` if credentials are not configured.
 *
 * This lets the site run (and the order form succeed) in a graceful-fallback
 * mode during Phase 1: when no env vars are present, orders are logged
 * server-side instead of persisted. Add the two NEXT_PUBLIC_SUPABASE_* values
 * to `.env.local` to switch persistence on — no code change needed.
 */
export function createClient(): SupabaseClient | null {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) return null;

  return createSupabaseClient(url, anonKey);
}
