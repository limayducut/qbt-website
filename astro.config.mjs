// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

/**
 * One @font-face per file in src/assets/fonts (WOFF2 builds of the TTFs in /assets).
 * @param {string} file
 * @param {number} weight
 * @param {'normal' | 'italic'} [style]
 */
const mirandaSans = (file, weight, style = 'normal') => ({
  src: /** @type {[string]} */ ([`./src/assets/fonts/MirandaSans-${file}.woff2`]),
  weight,
  style,
});

export default defineConfig({
  // Set this once the production domain is known: it enables canonical URLs.
  // site: 'https://www.quantbot.com',
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Miranda Sans',
      cssVariable: '--font-miranda-sans',
      // Astro derives a metric-matched fallback from this, so text doesn't jump when the font loads.
      fallbacks: ['sans-serif'],
      options: {
        variants: [
          mirandaSans('Regular', 400),
          mirandaSans('Italic', 400, 'italic'),
          mirandaSans('Medium', 500),
          mirandaSans('MediumItalic', 500, 'italic'),
          mirandaSans('SemiBold', 600),
          mirandaSans('SemiBoldItalic', 600, 'italic'),
          mirandaSans('Bold', 700),
          mirandaSans('BoldItalic', 700, 'italic'),
        ],
      },
    },
  ],
});
