---
name: feature
description: Build or change one feature from idea to working and saved. Use when the user asks to add, change or fix something the app does.
---

# Feature

Build one feature at a time. If they ask for several, list them, agree on the first and add the rest to `PRODUCT.md`. If they don't say which, take the first unchecked one in `PRODUCT.md`.

## 1. Agree

Read `PRODUCT.md` and the code this touches. Then tell them, in five lines or fewer and without technical words:

- what a person will be able to do
- where it appears
- what happens when there is nothing to show yet, or something goes wrong
- what you are leaving out

Ask a question only if the answer changes what you build. Wait for their OK. For a small fix or a wording change, skip this step and do it.

For a bug, make it happen yourself first, then find the cause. Don't guess at fixes.

## 2. Build

Follow `CLAUDE.md`. Load the `design` skill if a screen changes. Build only what you agreed on. If you notice something else worth doing, mention it at the end.

Write an automated test only for logic where a wrong answer would hurt someone, such as prices, dates or calculations.

## 3. Check

1. Run `npm run lint` and `npm run build`, and fix what they report.
2. Open the app in the browser and use the feature as a person would. Try it with nothing saved, with a wrong or empty entry, after reloading the page, and at phone width.
3. Reread your changes. Remove anything unused, repeated or more complicated than it needs to be.

If you can't open a browser, say so and give them the exact steps to check it themselves.

## 4. Finish

1. Tick the feature in `PRODUCT.md`, or add it there if it is new.
2. Commit.
3. Tell them in two or three sentences what they can do now and how to try it, plus anything that doesn't work yet.
4. Name the next feature on the list and suggest a new chat for it.
