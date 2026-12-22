import { createClient as createSupabaseClient } from '@supabase/supabase-js';

/**
 * Create a Supabase client with admin/service role privileges.
 * This bypasses Row Level Security and should only be used server-side.
 *
 * Note: We use 'any' for the database type due to Supabase's TypeScript inference issues.
 * Type safety is maintained at the call sites using explicit type assertions.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function createAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url) {
    throw new Error('Missing NEXT_PUBLIC_SUPABASE_URL environment variable.');
  }

  if (!serviceKey) {
    throw new Error(
      'Missing SUPABASE_SERVICE_ROLE_KEY environment variable. This is required for admin operations.'
    );
  }

  // Using any to bypass Supabase type inference issues
  // Type safety is maintained via explicit types at call sites
  return createSupabaseClient(url, serviceKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false,
    },
  });
}
