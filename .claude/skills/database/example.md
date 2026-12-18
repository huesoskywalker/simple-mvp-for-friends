# Example: moving "students" to the database

Tested. Only the table and `repository.ts` are new; the rest of the feature stays as it was.

### `supabase/migrations/0001_students.sql`

```sql
create table public.students (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name text not null check (char_length(name) between 1 and 80),
  paid boolean not null default false,
  created_at timestamptz not null default now()
);

create index students_owner_id_idx on public.students (owner_id);

-- Nobody gets in by default. Then signed-in people get their own rows only.
alter table public.students enable row level security;
revoke all on public.students from anon, authenticated;
grant select, insert, update, delete on public.students to authenticated;

create policy "read own students" on public.students
  for select to authenticated using (owner_id = (select auth.uid()));
create policy "add own students" on public.students
  for insert to authenticated with check (owner_id = (select auth.uid()));
create policy "change own students" on public.students
  for update to authenticated
  using (owner_id = (select auth.uid())) with check (owner_id = (select auth.uid()));
create policy "delete own students" on public.students
  for delete to authenticated using (owner_id = (select auth.uid()));
```

### `features/students/repository.ts`

```ts
import "server-only"

import { z } from "zod"
import { createSupabase } from "@/lib/supabase/server"
import { studentSchema, type NewStudent, type Student, type StudentChanges } from "./types"

const COLUMNS = "id, name, paid, createdAt:created_at"

export async function listStudents(): Promise<Student[]> {
  const supabase = await createSupabase()
  const { data, error } = await supabase.from("students").select(COLUMNS)
  if (error) throw error
  return z.array(studentSchema).parse(data)
}

export async function insertStudent(student: NewStudent): Promise<Student> {
  const supabase = await createSupabase()
  const { data, error } = await supabase.from("students").insert(student).select(COLUMNS).single()
  if (error) throw error
  return studentSchema.parse(data)
}

/** null: that student no longer exists. */
export async function updateStudent(id: string, changes: StudentChanges): Promise<Student | null> {
  const supabase = await createSupabase()
  const { data, error } = await supabase
    .from("students")
    .update(changes)
    .eq("id", id)
    .select(COLUMNS)
    .maybeSingle()
  if (error) throw error
  return data && studentSchema.parse(data)
}

/** false: that student no longer existed. */
export async function deleteStudent(id: string): Promise<boolean> {
  const supabase = await createSupabase()
  const { data, error } = await supabase.from("students").delete().eq("id", id).select("id")
  if (error) throw error
  return data.length > 0
}
```
