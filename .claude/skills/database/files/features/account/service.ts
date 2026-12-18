import "server-only"

import { createSupabase } from "@/lib/supabase/server"
import type { Credentials } from "./types"

/** Each returns whether the person is now signed in. */
export async function signIn(credentials: Credentials): Promise<boolean> {
  const supabase = await createSupabase()
  const { data } = await supabase.auth.signInWithPassword(credentials)
  return data.session !== null
}

export async function createAccount(credentials: Credentials): Promise<boolean> {
  const supabase = await createSupabase()
  const { data } = await supabase.auth.signUp(credentials)
  return data.session !== null
}

export async function signOut(): Promise<void> {
  const supabase = await createSupabase()
  await supabase.auth.signOut({ scope: "local" })
}
