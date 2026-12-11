import "server-only";

import { createClient } from "@supabase/supabase-js";

import { publicEnv } from "@/lib/env";
import { serverEnv } from "@/lib/env.server";

import type { Database } from "./database.types";

/**
 * Service role: IGNORA a RLS. Só em código de servidor e só onde não houver
 * alternativa (convites via Admin API, páginas públicas por token, cron,
 * webhooks). Nunca expor o retorno bruto ao client.
 */
export function createAdminClient() {
  const { NEXT_PUBLIC_SUPABASE_URL } = publicEnv();
  const { SUPABASE_SERVICE_ROLE_KEY } = serverEnv();
  return createClient<Database>(NEXT_PUBLIC_SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
