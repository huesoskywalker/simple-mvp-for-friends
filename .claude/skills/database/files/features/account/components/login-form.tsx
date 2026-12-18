"use client"

import { useActionState } from "react"
import { Button } from "@/components/ui/button"
import { enterAction } from "../actions"

export function LoginForm() {
  const [result, enter, busy] = useActionState(enterAction, null)
  return (
    <form action={enter} className="flex flex-col gap-3">
      <label htmlFor="email">Correo</label>
      <input id="email" name="email" type="email" autoComplete="email" className="h-11 rounded-md border px-3" />
      <label htmlFor="password">Contraseña</label>
      <input id="password" name="password" type="password" className="h-11 rounded-md border px-3" />
      {result && !result.ok && (
        <p role="alert">{Object.values(result.fieldErrors ?? {}).flat()[0] ?? result.message}</p>
      )}
      <Button type="submit" className="h-11" name="intent" value="enter" disabled={busy}>Entrar</Button>
      <Button type="submit" className="h-11" name="intent" value="create" variant="outline" disabled={busy}>Crear cuenta</Button>
    </form>
  )
}
