import "server-only"

import { createServerClient } from "@supabase/ssr"
import { cookies } from "next/headers"
import { connection } from "next/server"
import { supabaseKey, supabaseUrl } from "./config"

/** Acts as the signed-in person. Call it inside each function, never once for the whole file. */
export async function createSupabase() {
  await connection() // always answer for this request, never from a copy saved at build time
  const cookieStore = await cookies()
  return createServerClient(supabaseUrl, supabaseKey, {
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => cookieStore.set(name, value, options))
        } catch {
          // Screens can't set cookies. `proxy.ts` already refreshed the session.
        }
      },
    },
  })
}
