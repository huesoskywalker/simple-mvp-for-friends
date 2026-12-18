---
name: design
description: Design rules for every screen in this app, so it looks clear and deliberate instead of generic. Use before creating or changing any screen or component, or when the user says something looks wrong, crowded, plain or ugly.
---

# Design

The **Estilo** section of `PRODUCT.md` is the source for style. If it is empty, choose the look first.

## Choose the look

Base it on who the product is for and the examples the user likes. Write these five lines, in Spanish, under **Estilo**:

- **Feeling**: three words, such as "calm, precise, warm"
- **Colour**: one accent colour, plus neutrals
- **Font**: one family from `next/font`
- **Corners**: one radius
- **Density**: roomy or compact

Put them into the shadcn variables in `app/globals.css`. Components use those variables (`bg-primary`, `text-muted-foreground`), never one-off colours.

## Every screen

- **One purpose.** Decide the main thing a person does here. It gets the most space and the only accent-coloured button.
- **Phone first.** Design at 375px wide, then use the extra room on larger screens. Nothing scrolls sideways.
- **Hierarchy from size, weight and space.** Use at most three text sizes on a screen. Try space before adding a line, a box or a colour.
- **Consistent spacing.** Use Tailwind's scale, with the same gap for the same relationship. Related things sit closer together.
- **shadcn first.** Use its button, input and dialog before building your own. The same action looks the same everywhere.
- **All states.** Empty says what will be here and how to add the first one. Errors say what happened and what to do. Show loading only if there is a real wait.
- **Everyone can use it.** Readable contrast, a label on every field, visible keyboard focus, and touch targets at least 44px high.

## Words

Write what the thing does, in the app's language: "Guardar receta", not "Enviar". Headings name the content. Use sentence case. Leave out slogans and any sentence that could appear on any other website.

## Don't

These are what make an app look machine-made:

- purple or blue gradients, gradient text, glowing or glassy panels
- emoji used as icons, or an icon beside every heading
- cards inside cards, or everything in a card
- a row of three identical feature boxes
- a big marketing banner on a screen that is a tool
- badges, pills and small labels that carry no information
- animation that doesn't explain a change
- invented statistics, testimonials or logos

## Check

Look at the real screen in the browser at phone and desktop width, with no data and with a lot of it, including a very long name. Ask what could be removed, and remove it.
