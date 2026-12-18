"use server"

import { redirect } from "next/navigation"
import { z } from "zod"
import type { ActionResult } from "@/lib/action-result"
import { createAccount, signIn, signOut } from "./service"
import { credentialsSchema } from "./types"

export async function enterAction(_previous: ActionResult | null, formData: FormData): Promise<ActionResult> {
  const input = credentialsSchema.safeParse(Object.fromEntries(formData))
  if (!input.success) {
    return { ok: false, message: "Revisa los datos.", fieldErrors: z.flattenError(input.error).fieldErrors }
  }

  const isNew = formData.get("intent") === "create"
  const entered = isNew ? await createAccount(input.data) : await signIn(input.data)
  if (!entered) {
    return {
      ok: false,
      message: isNew
        ? "No pudimos crear la cuenta. Si ya tienes una, inicia sesión."
        : "El correo o la contraseña no coinciden.",
    }
  }
  redirect("/")
}

export async function signOutAction() {
  await signOut()
  redirect("/login")
}
