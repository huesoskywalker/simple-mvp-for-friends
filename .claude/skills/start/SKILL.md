---
name: start
description: Begin the project. Interview the user about their product idea, write PRODUCT.md and set up the app. Use when PRODUCT.md is not filled in, or when the user wants to begin or rethink the product.
---

# Start

If `PRODUCT.md` is already filled in, don't start over. Ask what they want to rethink, update that part, and skip any step below that is already done.

## 1. Understand the idea

Ask these one at a time, in Spanish and in plain words. Skip any they have already answered.

1. What is the product, in one sentence?
2. Who is it for? Ask for one specific kind of person.
3. What do those people do today instead, and what is annoying about it?
4. What is the one thing someone must be able to do in the first version?
5. Will people need to log in, or see things other people added? (It doesn't block anything.)
6. Is there an app or website whose look they like? What do they like about it?

If an answer is vague, ask for an example. If the answer to 5 is yes, recommend building first with the data saved on this computer, because it is faster, and adding accounts later with `/database`. Say plainly that until then other people can't use the app from their own devices. Note it in `PRODUCT.md` under **Fuera de esta versión**.

## 2. Cut it down

Propose the smallest version that does the one thing in question 4 well: 3 to 5 screens at most. Everything else goes under **Fuera de esta versión**. Say what you cut and why.

## 3. Write PRODUCT.md

Fill in every section in Spanish, keeping its headings, one page in total. Write **Funciones** as a checklist in building order, each one something a person can do ("Agregar una receta"), most important first. Under **Estilo**, write the direction that the `design` skill's "Choose the look" section asks for.

Show them a short summary and get their OK before going on.

## 4. Check the computer

Run `node -v` and `git --version`. Node must be version 22 or newer. If either is missing or too old, give numbered steps to install it (Node: the LTS version from https://nodejs.org; Git: from https://git-scm.com, or accept the pop-up on a Mac). Then have them restart the Claude app and type `/start` again.

## 5. Set up the app

The blank app is already in this folder: Next.js, Tailwind and shadcn/ui, with versions that work together. Don't recreate it. Data is saved in JSON files in `data/` through `lib/json-store.ts`; code goes where the `architecture` skill says.

1. Run `npm install`. Peer dependency warnings are harmless.
2. Apply the look to `app/globals.css` and `app/layout.tsx`, following the `design` skill (replace the placeholder font). Set the page title and description, and set `lang` on the `<html>` tag to the app's language (`es` for Spanish).
3. Make `app/page.tsx` a simple first page: the product's name and one true sentence about it. Build no features yet.
4. Run `npm run lint` and `npm run build`, and fix what they report.
5. Run `git init` if this isn't a git repository yet, then commit. If git asks for a name and email, ask them what to use and set it for this project only.

## 6. Hand over

Open the app in the browser and check that it loads. Tell them what they are looking at, name the first feature on the list, and suggest they start a new chat and type `/feature` to build it. Mention that `/database` is there for when they want accounts or shared data.
