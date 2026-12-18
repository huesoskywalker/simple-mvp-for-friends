import { LoginForm } from "@/features/account/components/login-form"

export default function LoginPage() {
  return (
    <main className="mx-auto flex max-w-md flex-col gap-6 p-6">
      <h1 className="text-xl font-semibold">Entrar</h1>
      <LoginForm />
    </main>
  )
}
