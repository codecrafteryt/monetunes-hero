# Monetunes hero rebuild

The hero from [monetunes.com](https://www.monetunes.com), rebuilt for the front-end test task.
React 19, TypeScript, Tailwind CSS v4 and Motion, on Vite to match the production stack.

Live: _add the Vercel URL here_

## Run it

```bash
npm install
npm run dev
```

`npm run build` type-checks and builds. `npm run lint` runs ESLint.

## Where things are

| File | What it holds |
| --- | --- |
| `src/components/Hero.tsx` | Layout, copy and the search form |
| `src/components/RoyaltyFlow.tsx` | The animated society diagram, one SVG |
| `src/components/SocietyMarquee.tsx` | The logo strip |
| `src/components/Header.tsx` | Nav and mobile menu, there for context |
| `src/index.css` | Design tokens (`@theme`), button classes, diagram keyframes |

## Decisions

**Motion for entrances, CSS for loops.** The staggered reveal, the rails drawing in and the
mobile menu use Motion, because they depend on React state and ordering. The marquee and the
pulses in the diagram never stop and need no state, so they are plain CSS keyframes.

**The diagram is data.** Each society is one row in an array (logo, side, row, timing) and the
rail geometry is computed from it. A society's pulse, the flash on its circle and the ring that
lands on the tile share two CSS variables, so they cannot drift out of step.

**Fewer moving parts than the live one.** Production stacks 16 paths per rail to get a comet
tail, which is 96 animated paths. Here each rail has a single pulse with a gradient stroke.

**Two responsive changes, both on purpose.**

- The headline is fluid (`--text-display`) and stays on two lines. On an iPad in portrait
  (820px) the live headline wraps to four.
- The diagram stays on phones, under the form. Live hides it below 768px. It explains the
  product faster than the copy does and it is now cheap to animate, so I think it earns the
  space. If you disagree it is one class (`hidden md:block`) to put back.

**Accessibility.** Reduced motion is respected in both Motion and CSS. The form has a real label,
an inline error and a status region. The mobile menu sets `aria-expanded` and closes on Escape.
Focus rings are visible everywhere.

**`noindex`.** This is a copy of your homepage on another domain, so it tells crawlers to stay
away.

## Not included

- The search has no API behind it. An empty submit is validated, a real query shows a note.
- The "Use Cases" dropdown. The other nav links and "Book a demo" go to the live site.

## With more time

- Prerender the page so the headline ships in the HTML instead of waiting for JS. It is the same
  step that fixes the shared meta tags on the main site.
- Motion is a large share of the JS here (about 114 kB gzipped in total). For a hero on its own,
  CSS would do. I used it because the live site already ships it.
- The 14px red "Free Royalty Calculator" link is about 3.9:1 against the black canvas. Fine for
  the large headline, short of AA for small text. A lighter tint for small red text would fix it.
