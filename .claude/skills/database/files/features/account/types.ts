import { z } from "zod"

export const credentialsSchema = z.object({
  email: z.email("Escribe un correo válido."),
  password: z.string().min(8, "Usa 8 caracteres o más."),
})
export type Credentials = z.infer<typeof credentialsSchema>
