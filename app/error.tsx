"use client"

import { Button } from "@/components/ui/button"

export default function ErrorScreen({ retry }: { error: Error; retry: () => void }) {
  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col justify-center gap-4 p-6">
      <h1 className="text-xl font-semibold">No pudimos cargar esta pantalla</h1>
      <p className="text-muted-foreground">Tus datos no se borraron. Vuelve a intentarlo.</p>
      <Button className="h-11 self-start px-4" onClick={retry}>
        Intentar de nuevo
      </Button>
    </main>
  )
}
