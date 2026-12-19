# Monetunes homepage redesign

A new take on the [monetunes.com](https://www.monetunes.com) homepage, built for the front-end test task.
The task was the hero. I carried the idea through the rest of the page so you can see where it leads.
React 19, TypeScript, Tailwind CSS v4 and Motion, on Vite to match the production stack.

Live: https://monetunes-hero-umber.vercel.app

## The idea

Every section shows what it says instead of only saying it.

- **Hero.** The collection societies orbit Monetunes. Search for an artist and the scanner speeds up,
  a sweep goes round once, and each society lights up as it passes.
- **Lineup.** Artist names move with the scroll. Certified records slide out of their sleeves.
- **Story.** Eight payments in eight places, in their own currencies, fly into one euro statement.
- **Black box.** The reasons royalties get stuck are hidden in the dark. The cursor is a torch.
- **Deal.** Drag the slider to see what you keep after the 15%.
- **Artists, steps, culture, FAQ.** Portraits in a moving wall, three small working scenes, and a line
  that goes viral as you scroll.

The copy, colours, photos and logos are yours. The layout and interactions are new.

## Run it

```bash
npm install
npm run dev
```

`npm run build` type-checks and builds. `npm run lint` runs ESLint.

## Where things are

| File | What it holds |
| --- | --- |
| `src/App.tsx` | The page, section by section |
| `src/components/` | One file per section |
| `src/components/Orbit.tsx` | The scanner used in the hero and the footer |
| `src/content.ts` | Artist names and FAQ copy |
| `src/index.css` | Design tokens (`@theme`), buttons, scanner, discs, slider |

## Decisions

**One piece of state in the hero.** It is `idle`, `scanning` or `done`. The form sets it, the scanner
reads it from a `data-phase` attribute, and CSS does the rest.

**The scanner is data.** Each society has an angle, a radius and a size. Its place, its pulse and the
moment it lights up all come from those numbers. Add a logo to `assets/societies` and it joins the
outer ring.

**The story is tied to the scroll, not a timer.** It plays at the reader's pace and runs backwards too.
Scroll values go straight to the DOM as motion values, so React does not render on every frame.

**CSS for loops, Motion for the rest.** Spinning, pulses and the portrait wall never stop, so they are
CSS keyframes.

**Speeding up without a jump.** Changing a CSS animation's duration makes it skip. The scanner eases
`playbackRate` through the Web Animations API instead.

**Native controls.** The FAQ is `<details>` and the calculator is a range input, so the keyboard and
screen readers work without extra code.

**Reduced motion.** The loops stop and the story becomes a normal section with both messages and the
finished statement.

**`noindex`**, so this page does not compete with your homepage in search.

## Not included

- There is no API behind the search. The scan is a preview, says so when it ends, and links to the
  real calculator. It never shows an amount.
- The figures in the story are an example and are labelled that way.
- Sign in, sign up and the nav link to your live site and app.

## With more time

- Prerender the page so the copy ships in the HTML. It is the same step that fixes the shared meta
  tags on the main site.
- Drive the scan from real progress events instead of a timer.
