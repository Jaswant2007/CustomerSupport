/**
 * Future Supabase Integration Configuration (Week 2+)
 *
 * This module defines the environment contract and client placeholders for:
 * - Supabase PostgreSQL (tickets, ticket_messages, customers, profiles)
 * - Supabase Auth (email/password, role-based access control via RLS)
 *
 * Week 1 uses local React state + mock data in `src/lib/mock-data.ts`.
 */

export interface SupabaseEnvConfig {
  url: string | undefined;
  anonKey: string | undefined;
  isConfigured: boolean;
}

export function getSupabaseConfig(): SupabaseEnvConfig {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  return {
    url,
    anonKey,
    isConfigured: Boolean(url && anonKey),
  };
}

export const SUPABASE_TABLES = {
  tickets: "tickets",
  messages: "ticket_messages",
  profiles: "profiles",
  activities: "ticket_activities",
} as const;
