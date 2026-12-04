import { createBrowserClient } from "@supabase/ssr";
import type { Database } from "@/src/types/database.types";

/** Cliente para Client Components: roda no navegador e só enxerga variáveis NEXT_PUBLIC_. */
export function createClient() {
  return createBrowserClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!,
  );
}
