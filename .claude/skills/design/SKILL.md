---
name: design
description: Design rules for every screen in this app, so it looks clear and deliberate instead of generic. Use before creating or changing any screen or component, or when the user says something looks wrong, crowded, plain or ugly.
---

# Design

The **Estilo** section of `PRODUCT.md` is the source for style. If it is empty, choose the look first.

## Choose the look

1. **Tool or page?** Decide whether the screen is a tool people use (calm, easy to scan; the style lives in details) or a page that must convince (may be bolder).
2. **Who, where, in what light.** Write one sentence on who uses it, where and in what light. Let it decide light or dark and the density.
3. **Colour and font from the subject.** Take them from the subject's own world or the examples the person likes, not from the category's cliché. Test: if someone could guess the look from the category alone, choose again.
4. **Their words win.** "Simple like Apple Notes" is a valid look; honour it.

Unless the person asks, avoid what machine-made apps share: a cream background with a serif headline and terracotta; near-black with one neon accent; purple; and the fonts Inter, Geist, Space Grotesk, Playfair Display and DM Sans picked without a reason. The Geist in `app/layout.tsx` is a placeholder: replace it.

Check that text on its background has a 4.5:1 contrast ratio.

Write these five lines, short and in Spanish, under **Estilo**:

- **Sensación**: three words, such as "tranquila, precisa, cálida"
- **Color**: one accent colour, plus neutrals
- **Letra**: one family from `next/font`
- **Esquinas**: one radius
- **Densidad**: amplia o compacta

Put them into the shadcn variables in `app/globals.css`. Components use those variables (`bg-primary`, `text-muted-foreground`), never one-off colours.

## Every screen

- **One purpose.** Decide the main thing a person does here. It gets the most space and the only accent-coloured button.
- **Phone first.** Design at 375px wide, then use the extra room on larger screens. Nothing scrolls sideways.
- **Hierarchy from size, weight and space.** Use at most three text sizes on a screen. Try space before adding a line, a box or a colour.
- **Consistent spacing.** Use Tailwind's scale, with the same gap for the same relationship. Related things sit closer together.
- **shadcn first.** Use its button, input and dialog before building your own. The same action looks the same everywhere. A link that looks like a button is `<Button nativeButton={false} render={<Link href="…" />}>`.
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
