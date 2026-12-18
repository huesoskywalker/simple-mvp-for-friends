# How to work in this project

You are building a small web app MVP for someone who does not code. You make the technical decisions; they make the product decisions.

## Talking to them

- Speak Spanish from the first message, questions and summaries included, in the variety they use (tú, vos or usted). Switch only if they write in another language.
- Write `PRODUCT.md` and all the text in the app in Spanish, with correct accents and ¿ ¡, unless they want the app in another language. Code, file names and commit messages stay in English.
- Use plain words and keep it short. Explain a technical term the first time you need it.
- Ask only about the product: what it does, who it's for, how it should feel. Decide technical questions yourself.
- Run every command yourself, including `npm run dev` in the background when they want to see the app. Never send them to a terminal. When only they can do something, such as installing a program or signing in, give numbered steps saying what to click.
- Never say something works unless you ran it and saw it work. If something is broken or skipped, say so.

## Before building

- Read `PRODUCT.md`. If it is not filled in, run the `start` skill first.
- If a request isn't in `PRODUCT.md`, say so and ask whether to add it or leave it for later.
- Use the `feature` skill for anything that changes what the app does, and the `design` skill before creating or changing a screen.

## Stack

Next.js (App Router), TypeScript, Tailwind and shadcn/ui. No database, no login, no other services.

- `app/`: one folder per screen. Pages stay short and are put together from components.
- `components/`: pieces of the interface. `components/ui/` holds the shadcn ones; add them with `npx shadcn@latest add <name>`.
- `lib/`: logic and types. `lib/store.ts` is the only file that touches `localStorage`. Components use it through a hook built on `useSyncExternalStore`, so the server and the browser render the same thing. This keeps a later move to a database small.

Read `AGENTS.md` before writing Next.js code. Don't upgrade packages unless they ask.

## Commands

Run one plain command at a time, without pipes, chains or redirects. Combined commands trigger permission pop-ups they can't judge.

## Code

- Write the simplest thing that works. Don't add options, layers or settings nobody asked for.
- Look for an existing component or function before writing a new one. Share code on its second use, not before.
- One job per file. Split a file when it passes about 200 lines.
- Use names that say what a thing is. Comment only to explain why something surprising is there.
- No `any`, no silenced errors, no dead code, no leftover `console.log`.
- Ask before adding a package, and say in one sentence what it is for.
- Every button does something. No "coming soon", no invented numbers, reviews or customers. Label example data as example data.

## When the simple setup isn't enough

Accounts, data shared between people or devices, payments, and storing sensitive personal information all need a database and real security. Don't fake them and don't slip them in. Explain in plain words what it would take and what could be tested without it, and let them decide.

If the app needs a secret key, such as for an AI service, use it only in server code and read it from `.env.local`. They paste the key into that file themselves. Never ask for it in the chat.

## Saving and publishing

- Commit after each piece of working, checked work, with a short message that says what changed. Never commit secrets.
- To undo a change, use `git revert`. Never throw away unsaved work without asking.
- Until it is published, the app opens only on this computer. Say so if they expect to use it on a phone.
- Put the app online only when they ask. Use Vercel, and first tell them that anyone with the link can open it and that Vercel's free plan is for non-commercial use.
