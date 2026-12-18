---
name: feature
description: Build or change one feature from idea to working and saved. Use when the user asks to add, change or fix something the app does, or types /feature to continue.
---

# Feature

Build one feature at a time. If they ask for several, list them, agree on the first and add the rest to `PRODUCT.md`. If they don't say which, take the first unticked one in `PRODUCT.md`.

## Small fix or bug

A small fix or a wording change needs no plan, and no reviewer unless a screen's layout changed. For a bug, make it happen yourself first, then find the cause. Don't guess at fixes.

## 1. Plan

First look in `plans/` for a plan with unticked tasks. If there is one, continue from its first unticked task instead of starting over (a new chat can pick it up).

Otherwise read `PRODUCT.md` and the code this touches, then write `plans/<two-digit number>-<short-name>.md` in Spanish, one page, with these headings:

- Qué podrá hacer la persona
- Dónde aparece
- Si está vacío o algo falla
- Fuera de este plan
- Tareas: 3 to 7 checkboxes in building order, data first and screen last. Each is a working step that can be checked and names its folder or file.
- Cómo comprobarlo

Show them a summary of five lines or fewer, without technical words, and wait for their OK. Ask a question only if the answer changes what you build. Split anything over 7 tasks into two plans.

## 2. Build

Follow `CLAUDE.md`. Build one task at a time with the `architecture` skill, and the `design` skill if a screen changes. Tick the task and commit when it works. Build only what the plan says; mention anything else worth doing at the end.

Write an automated test only for logic where a wrong answer would hurt someone, such as prices, dates or calculations; that logic lives in `service.ts`.

## 3. Check

1. Run `npm run lint` and `npm run build`, and fix what they report.
2. Start the app and use the feature as a person would: nothing saved, a wrong or empty entry, after reloading, at phone width.
3. If a screen changed, run the `ui-reviewer` agent once, with the URL, the screens and the plan path. Fix every "must fix", and the "nice to have" only if quick. Don't run it a second time.
4. Remove the test rows you added.

If you can't open the app, say so, leave the feature unticked and give them the exact steps to check it.

## 4. Finish

1. Tick the feature in `PRODUCT.md` only if you saw it working, or add it there if it is new.
2. Commit.
3. Tell them in two or three sentences what they can do now and how to try it, plus anything that doesn't work yet.
4. Name the next feature on the list and suggest a new chat, where `/feature` continues.
