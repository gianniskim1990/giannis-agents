import { createClient } from '@supabase/supabase-js'

/**
 * Server-only Supabase client for routes that run without a signed-in user
 * (the Vercel cron). Uses the secret service-role key, so these routes keep
 * working once Row Level Security is enabled on the agent tables.
 * Never import this file from a 'use client' component.
 */
export function createSupabaseAdmin() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL!
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!serviceKey) {
    // Transitional fallback: works only while the tables have no RLS.
    console.warn('[supabase-admin] SUPABASE_SERVICE_ROLE_KEY is not set; falling back to the public key')
    return createClient(url, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
      auth: { persistSession: false, autoRefreshToken: false },
    })
  }
  return createClient(url, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  })
}
