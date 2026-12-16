# Weekly competition prizes

The homepage showcases the five supplied Fitness Formula prize posters immediately below the hero, in placement order. Original PNGs are in `src/assets/prizes/`; Astro generates responsive WebP images at build time. Posters retain their full aspect ratio and embedded artwork. The supplied artwork includes Russian lettering; website labels are translated for all six site languages and come from `src/i18n/messages.ts` through `useMessages()`.

The section links to the existing weekly competition rules. Each locale provides every prize label, including accessible image descriptions. The rules link retains the selected locale. Translation catalogues must satisfy the complete `Messages` type; English fallback no longer conceals missing sections. No product contents, monetary values, or delivery promises are added.

Visible captions show only the placement, in larger bold accent text for contrast in both themes. Box names remain in the image descriptions for accessibility.

Original brand and partner logos are archived under `src/assets/brand/` and `src/assets/partners/`. Prepared runtime logos remain in `public/` and `public/partners/`.
