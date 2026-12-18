# Example: one complete feature

A tested feature, "students", in every layer. Copy its shape, not its names. The markup is bare on purpose: the `design` skill decides how it looks.

### `features/students/types.ts`

```ts
import { z } from "zod"

export const studentSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  paid: z.boolean(),
  createdAt: z.iso.datetime({ offset: true }),
})
export type Student = z.infer<typeof studentSchema>

// What the form sends. The messages are what the person reads.
export const newStudentSchema = z.object({
  name: z.string().trim().min(1, "Escribe el nombre.").max(80, "Usa 80 letras o menos."),
})
export type NewStudent = z.infer<typeof newStudentSchema>

export const setPaidSchema = z.object({ id: z.uuid(), paid: z.stringbool() })
export const removeStudentSchema = z.object({ id: z.uuid() })
export type StudentChanges = Partial<Pick<Student, "name" | "paid">>
```

### `features/students/repository.ts`

```ts
import "server-only"

import { randomUUID } from "node:crypto"
import { createJsonStore } from "@/lib/json-store"
import { studentSchema, type NewStudent, type Student, type StudentChanges } from "./types"

const store = createJsonStore("students", studentSchema)

export function listStudents(): Promise<Student[]> {
  return store.list()
}

export function insertStudent(student: NewStudent): Promise<Student> {
  return store.insert({
    ...student,
    id: randomUUID(),
    paid: false,
    createdAt: new Date().toISOString(),
  })
}

/** null: that student no longer exists. */
export function updateStudent(id: string, changes: StudentChanges): Promise<Student | null> {
  return store.update(id, changes)
}

/** false: that student no longer existed. */
export function deleteStudent(id: string): Promise<boolean> {
  return store.remove(id)
}
```

### `features/students/service.ts`

```ts
import "server-only"

import { deleteStudent, insertStudent, listStudents, updateStudent } from "./repository"
import type { NewStudent, Student } from "./types"

/** Whoever hasn't paid comes first, then by name. */
export async function getStudentsToReview(): Promise<Student[]> {
  const students = await listStudents()
  return students.sort((a, b) => Number(a.paid) - Number(b.paid) || a.name.localeCompare(b.name, "es"))
}

export function addStudent(student: NewStudent): Promise<Student> {
  return insertStudent(student)
}

export async function setPaid(id: string, paid: boolean): Promise<boolean> {
  return (await updateStudent(id, { paid })) !== null
}

export function removeStudent(id: string): Promise<boolean> {
  return deleteStudent(id)
}
```

### `features/students/actions.ts`

```ts
"use server"

import { refresh } from "next/cache"
import { z } from "zod"
import type { ActionResult } from "@/lib/action-result"
import { addStudent, removeStudent, setPaid } from "./service"
import { newStudentSchema, removeStudentSchema, setPaidSchema } from "./types"

export async function addStudentAction(
  _previous: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const input = newStudentSchema.safeParse(Object.fromEntries(formData))
  if (!input.success) {
    return {
      ok: false,
      message: "Revisa los datos.",
      fieldErrors: z.flattenError(input.error).fieldErrors,
    }
  }

  return save(async () => {
    await addStudent(input.data)
    return true
  })
}

export async function setPaidAction(
  _previous: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const { id, paid } = setPaidSchema.parse(Object.fromEntries(formData))
  return save(() => setPaid(id, paid))
}

export async function removeStudentAction(
  _previous: ActionResult | null,
  formData: FormData,
): Promise<ActionResult> {
  const { id } = removeStudentSchema.parse(Object.fromEntries(formData))
  return save(() => removeStudent(id))
}

/** `change` returns false when the student no longer exists. */
async function save(change: () => Promise<boolean>): Promise<ActionResult> {
  let found: boolean
  try {
    found = await change()
  } catch (error) {
    console.error(error)
    return { ok: false, message: "No pudimos guardar. Inténtalo de nuevo." }
  }

  refresh() // show the current data on the screen
  return found ? { ok: true } : { ok: false, message: "Ese alumno ya no existe." }
}
```

### `features/students/components/student-form.tsx`

```tsx
"use client"

import { useActionState } from "react"
import { Button } from "@/components/ui/button"
import { addStudentAction } from "../actions"

export function StudentForm() {
  const [result, submit, saving] = useActionState(addStudentAction, null)
  const error = result && !result.ok ? (result.fieldErrors?.name?.[0] ?? result.message) : null

  return (
    <form action={submit} className="flex flex-col gap-2">
      <label htmlFor="name">Nombre</label>
      <input
        id="name"
        name="name"
        className="h-11 rounded-md border px-3"
        aria-invalid={error !== null}
        aria-describedby={error ? "name-error" : undefined}
      />
      {error && (
        <p id="name-error" role="alert" className="text-destructive">
          {error}
        </p>
      )}
      <Button type="submit" className="h-11" disabled={saving}>
        {saving ? "Guardando…" : "Agregar alumno"}
      </Button>
    </form>
  )
}
```

### `features/students/components/student-controls.tsx`

```tsx
"use client"

import { useActionState } from "react"
import { Button } from "@/components/ui/button"
import { removeStudentAction, setPaidAction } from "../actions"
import type { Student } from "../types"

export function StudentControls({ student }: { student: Student }) {
  const [paidResult, setPaid, savingPaid] = useActionState(setPaidAction, null)
  const [removeResult, remove, removing] = useActionState(removeStudentAction, null)
  const failed = [paidResult, removeResult].find((result) => result && !result.ok)

  return (
    <div className="flex gap-2">
      <form action={setPaid}>
        <input type="hidden" name="id" value={student.id} />
        <input type="hidden" name="paid" value={String(!student.paid)} />
        <Button type="submit" className="h-11" disabled={savingPaid}>
          {student.paid ? "Marcar como pendiente" : "Marcar como pagado"}
        </Button>
      </form>
      <form action={remove}>
        <input type="hidden" name="id" value={student.id} />
        <Button type="submit" variant="outline" className="h-11" disabled={removing}>
          Quitar
        </Button>
      </form>
      {failed && !failed.ok && <p role="alert">{failed.message}</p>}
    </div>
  )
}
```

### `features/students/components/student-list.tsx`

```tsx
import { getStudentsToReview } from "../service"
import { StudentControls } from "./student-controls"

export async function StudentList() {
  const students = await getStudentsToReview()
  if (students.length === 0) return <p>Aquí verás a tus alumnos. Agrega el primero.</p>

  return (
    <ul>
      {students.map((student) => (
        <li key={student.id}>
          <span>{student.name}</span>
          <StudentControls student={student} />
        </li>
      ))}
    </ul>
  )
}

export function StudentListSkeleton() {
  return <div aria-hidden className="h-24 animate-pulse rounded-md bg-muted" />
}
```

### `app/page.tsx`

```tsx
import { Suspense } from "react"
import { StudentForm } from "@/features/students/components/student-form"
import { StudentList, StudentListSkeleton } from "@/features/students/components/student-list"

export default function StudentsPage() {
  return (
    <main className="mx-auto flex max-w-md flex-col gap-6 p-6">
      <h1 className="text-xl font-semibold">Alumnos</h1>
      <StudentForm />
      <Suspense fallback={<StudentListSkeleton />}>
        <StudentList />
      </Suspense>
    </main>
  )
}
```
