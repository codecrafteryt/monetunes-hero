# Monetunes homepage redesign

A new take on the [monetunes.com](https://www.monetunes.com) homepage, built for the front-end test task.
The task was the hero. I carried the idea through the rest of the page so you can see where it leads.
React 19, TypeScript, Tailwind CSS v4 and Motion, on Vite to match the production stack.

Live: https://monetunes-hero-umber.vercel.app

## The idea

Royalties are scattered around the world, and Monetunes brings them home. The page shows that instead
of only saying it.

- **Hero.** A globe of about 12,000 particles, with each collection society in its home country. Search
  for an artist and a ring scans the globe from pole to pole, then every particle flies in and forms
  the Monetunes mark. Drag it to turn it.
- **Lineup.** Artist names move and lean with the scroll. Certified records slide out of their sleeves.
- **Story.** Eight payments in eight places, in their own currencies, fly into one euro statement.
- **Black box.** The reasons royalties get stuck are hidden in the dark. The cursor is a torch.
- **Deal.** Drag the slider to see what you keep after the 15%.
- **Artists.** Twelve portraits on the inside of a cylinder. Drag to spin it.
- **Steps.** Three full screens that slide over each other.
- **Footer.** The particles come back as the mark, and move out of the cursor's way.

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
| `src/components/Globe.tsx` | The globe in the hero and the mark in the footer |
| `src/globe/` | Particles, shaders and the societies' coordinates |
| `src/content.ts` | Artist names and FAQ copy |
| `src/index.css` | Design tokens (`@theme`), buttons, carousel, discs, slider |

## Decisions

**One piece of state in the hero.** It is `idle`, `scanning` or `done`. The form sets it and the globe
animates between the three.

**Plain WebGL, no 3D library.** The scene is one draw call of points, so a vertex shader and a small
setup file are enough. Three.js would have roughly doubled the JavaScript for the same picture.

**Every particle knows two places.** Where it lives on the globe and where it lands in the mark. The
shader blends between them, so the whole flight costs the CPU nothing. The land comes from a 3 kB
bitmap of Natural Earth's public domain map.

**Society logos are HTML, not WebGL.** They stay sharp, and adding one is a logo file and a coordinate
in `societies.ts`.

**The story is tied to the scroll, not a timer.** It plays at the reader's pace and runs backwards too.
Scroll values go straight to the DOM as motion values, so React does not render on every frame.

**It only runs when you can see it.** The globe and the carousel stop when they leave the screen.

**Native controls.** The FAQ is `<details>` and the calculator is a range input, so the keyboard and
screen readers work without extra code.

**Fallbacks.** With reduced motion the globe and the carousel stand still and the story becomes a normal
section with both messages and the finished statement. Without WebGL the societies surround a plain mark.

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
