---
name: database
description: Move the app from JSON files to Supabase so people can have accounts, share data, use several devices or publish with saved data. Use only when the person asks for those things or types /database.
---

# Database

Speak Spanish and plain words. Do the steps in order; don't skip the approvals. Read `example.md` (this folder) before step 5.

1. **Explain and get an OK.** What changes: people will log in, and the data moves from this computer to Supabase. They create a free Supabase account. Free projects pause after about a week without use.
2. **Who can do what.** Under a new heading `## Quién puede ver y cambiar qué` in `PRODUCT.md`, write one line per kind of data: who can see, add, change and delete it. Get an OK: this decides the security.
3. **Create the project.** Give numbered clicks: they create the project at supabase.com and keep the database password themselves, never in the chat. Then they copy the Project URL and the publishable key (`sb_publishable_...`). Both are public by design, so they may paste them in the chat. The secret key (`sb_secret_...` or `service_role`) and the database password never go in the chat or the project; this app doesn't need them. Dashboard menus move: if a name differs, ask for a screenshot instead of guessing.
4. **Install and copy.** Run `npm install @supabase/supabase-js @supabase/ssr`. Copy everything in this skill's `files/` folder to the project root, keeping the paths (`files/proxy.ts` -> `proxy.ts`). In `lib/supabase/config.ts` replace `PROJECT_URL` and `PUBLISHABLE_KEY` with their two values (no `.env` file: Claude can't read those). Style the login screen with the `design` skill, and add a sign-out button that uses `signOutAction` from `features/account/actions.ts`.
5. **Tables.** One SQL file per change: `supabase/migrations/0001_<name>.sql`, then `0002_...`. Never edit one that was already run; write a new one. Never change tables by hand in the dashboard. They paste the file in the dashboard's SQL Editor and press Run; ask what it answered before going on.
6. **Repositories.** Rewrite each `features/<name>/repository.ts` as in `example.md`, with the same function names so nothing else changes. Then delete `lib/json-store.ts` once nothing imports it.
7. **Existing data.** If `data/` holds real data, offer to copy it. They sign up first and copy their user id from Authentication > Users; you write `supabase/import.sql` (git ignores it) for them to paste once.
8. **Check.** Run lint and build. Then create two accounts and confirm the second sees nothing of the first (or exactly what step 2 says). Signed out, every screen must go to `/login`. The dashboard's Security Advisor must show no errors. It is not done until the two-account check passes. Then commit, update the notes in `PRODUCT.md`, and update the "Saving data" part of `CLAUDE.md` to say the app now uses Supabase.

## Table rules

- `id uuid`; `created_at timestamptz`; `owner_id` as in `example.md`.
- `not null` unless the value can truly be empty. `check` constraints for the same limits the form has.
- Foreign keys with an explicit `on delete`, and an index on each one.
- Money as integer cents, dates as `date`, moments as `timestamptz`.
- snake_case in the table, renamed in the select: `createdAt:created_at`.
- Row level security on every table, in the same file that creates it: enable it, `revoke` then `grant`, and one policy for each of read, add, change and delete that step 2 allows.
- Filter, sort and limit in the query when a list can grow.

## Other sharing

- Data every signed-in person may read: the read policy is `to authenticated using (true)`; the others stay owner only.
- Groups or teams: a members table, with policies that check membership. A policy on the members table must not query that same table.
- Test each case with two accounts.

"permission denied" or an empty list means a missing grant or policy: fix that. Never turn off row level security and never use the secret key to get round it.

## Login notes

- For testing, "Confirm email" is turned off in Authentication settings, Email provider.
- Before strangers use the app: turn it on, set up their own email sender (Supabase's built-in one is only for testing), and change `createAccount` and its message, because the template treats "no session yet" as a failure.
- Password reset is not included. Offer it as a feature before publishing.
- Publishing: the two values travel with the code, so Vercel needs nothing extra.
