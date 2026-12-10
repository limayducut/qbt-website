# Quantbot Technologies website

Built with [Astro](https://astro.build). Only the homepage exists so far.

## Commands

Requires Node 22.23.4 or later.

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm install`     | Install dependencies                          |
| `npm run dev`     | Start the dev server at http://localhost:4321 |
| `npm run build`   | Build the static site into `dist/`            |
| `npm run preview` | Serve `dist/` locally                         |
| `npm run check`   | Type-check `.astro` and `.ts` files           |

`npm run preview` keeps running in the background. Stop it with `npx astro preview stop`.

## Where things live

```text
public/                  Favicons
src/
  assets/brand/          Logo mark, cropped from Quantbot-Logo.png (as supplied) with a transparent margin
  assets/fonts/          Miranda Sans as WOFF2, registered in astro.config.mjs, and the supplied TTFs they came from
  assets/photos/         Photos as supplied: story/ for Our Story, offices/ for Our Offices
  data/site.ts           Site name, routes, header links (with their dropdowns), footer links
  data/home.ts           Homepage stats, images, platform cards, offices
  data/hero-nodes.ts     The node clusters behind the hero, and the offices that light up on them
  lib/nodes.ts           Geometry of the node shapes, drawn as SVG
  scripts/reveal.ts      Reveal on scroll, on every page
  scripts/count-up.ts    Figures that count up as they're revealed
  styles/global.css      Colours, type sizes, spacing, motion, base styles
  layouts/BaseLayout.astro   <head>, header, footer: wrap every page in it
  components/            Header and footer
  components/ui/         Shared pieces: Button, SectionHeading, MediaTile, NodeGlyph
  components/home/       One component per homepage section
  pages/index.astro      The homepage
```

## Adding a page

1. Create the page, for example `src/pages/about-us.astro`:

   ```astro
   ---
   import BaseLayout from '../layouts/BaseLayout.astro';
   ---

   <BaseLayout title="About Us" description="…">
     <!-- sections -->
   </BaseLayout>
   ```

2. Point its route at it in `src/data/site.ts` (`aboutUs: '/about-us'`). Every link to it updates: header, footer, buttons and cards. The header and footer mark the link to the current page.

Use the `.container` and `.panel` classes, the `t-*` text styles and the spacing tokens in `global.css`, so new pages keep the homepage's rhythm.

## Animation

Timings and easing curves are tokens in `global.css`. To make one kind of motion faster or slower, change its duration: `--duration-button` (the buttons' sweep), `--duration-hover` (underlines, photo fades, the office names' drop), `--duration-accordion` (menus) or `--duration-reveal`. For visitors whose system asks for reduced motion, nothing moves: content is there from the start, figures show their final value and hovers change at once.

- **Reveal on scroll.** Add `data-reveal` to an element and it fades in, rising 1rem, the first time it scrolls into view. Elements that arrive together follow one another 90ms apart. Put it on blocks of content (a heading, a paragraph, a card), not inside another revealed element, and not on an element whose own `opacity`, `translate` or `transition` you set. Without JavaScript nothing is hidden, and if the script fails everything appears after 3 seconds.
- **Counting figures.** Inside a revealed element, mark an element that holds just a figure (`2009`, `90+`) `data-count-up` and import `src/scripts/count-up.ts` in that component, as `FirmAtAGlance.astro` does. The figure counts up from zero as it's revealed. Screen readers only ever read the final figure.
- **Hovers.** Solid buttons reverse their colours: a green fill sweeps in from the left and the text turns dark blue. For an underline that draws in from the left, give inline text the `link-underline` class. If that element sets its own `transition`, list `background-size` in it too, as `SiteFooter.astro` does, or the line appears without drawing in. The Our Story and Our Offices photos give way to a solid tile on hover, with a milestone or "Get In Touch →"; the photo fades out as the tile fades in, so its edge can't show round the tile's rounded corners. Keyboard focus shows the same states as hover. Touch screens skip them.
- **Header.** It stays at the top of the window as the page scrolls, and casts a shadow once the page passes beneath it. Anything scrolled into view, such as a focused link or a link's target, stops 6rem below the top of the window so the header doesn't cover it. If the header gets taller, raise that `scroll-margin-top` in `SiteHeader.astro`.
- **Menus.** From 960px wide, the header's links light up in a dark pill on hover or keyboard focus, and the link to the current page keeps it. A header link with `children` in `mainNav` (`src/data/site.ts`) has a dropdown that unrolls below it like an accordion. It opens on hover, on keyboard focus, or on a first tap on a touch screen (a second tap follows the link), and Escape closes it. On narrower screens the menu button opens a panel of all the links, also like an accordion, with the dropdown's links indented under their parent. See `SiteHeader.astro`.

## Changing photos

The "Our Story" and "Our Offices" photos are imported from `src/assets/photos/` at the top of `src/data/home.ts`. To change one, replace the file there under the same name, or add a file and point the import at it. Offices are listed in `offices` in the same file: each has a code for the tile, a full name for screen readers, and a photo.

When the site is built, Astro crops each photo to its tile's shape, resizes it and converts it to WebP. To look sharp on high-density screens, a photo needs twice the width its tile reaches at any screen size: about 860px for Our Story and 520px for Our Offices. Larger files, such as a camera's originals, are fine: no version is made wider than three times the tile's width in the design.

Story photos need `alt` text that says what they show: screen readers announce it. Office photos are decorative (the office name is announced instead), so they have none.

## Canonical URLs

Set `site` in `astro.config.mjs` once the production domain is known. Pages then get a canonical link.
