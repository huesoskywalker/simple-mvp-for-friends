---
name: architecture
description: Where code goes and which layer may call which. Use before writing or moving any code in app/, features/ or lib/. For Claude only; the person never calls it.
user-invocable: false
---

# Architecture

Before writing the app's first feature, read `example.md` (this folder). After that, copy the shape of an existing feature.

## Where things go

One folder per feature, `features/<name>/`:

- `types.ts`: zod schemas, their types, and the messages the person reads.
- `repository.ts`: the only file that reads or writes data (through `lib/json-store.ts`, or Supabase once `/database` has run). Keep its function names stable: `/database` rewrites only this file.
- `service.ts`: the product's rules, such as sorting, totals and what is allowed. No React, no Next.
- `actions.ts`: `'use server'`. Check the input with zod, call the service, `refresh()`, return an `ActionResult` (`lib/action-result.ts`).
- `components/`: the feature's pieces.

Elsewhere: `app/<screen>/page.tsx` only puts a screen together. `components/` holds pieces shared by two features; `components/ui/` is shadcn. `lib/` holds helpers with no feature in them.

## Direction

- Reading: screen -> component -> service -> repository.
- Saving: form -> action -> service -> repository.

Never skip a layer and never import backwards. A feature uses another feature only through its `service.ts` (importing its types is fine).

## Reading and saving

- Read in async server components, each inside `<Suspense>` with a skeleton shaped like the content. The build fails without the Suspense.
- `'use client'` goes only on the smallest piece that needs interaction. It never imports a service or a repository.
- Every action validates again, even if the form already did.
- A form shows the `ActionResult` message. Anything unexpected reaches `app/error.tsx`. Never turn a failed read into an empty list.
- Changing or deleting something that no longer exists is handled, not ignored: tell the person. in the store, `update` returns `null` and `remove` returns `false` when the id is missing.

## Data

- ids: `randomUUID()`. Dates: ISO strings, schema `z.iso.datetime({ offset: true })`, because the database returns an offset.
- Changing a schema after data exists: give the new field a `.default()`. The store checks the whole file against the schema, so without a default one old row makes the whole list fail to load.
