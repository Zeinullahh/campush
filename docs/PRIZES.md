# Weekly competition prizes

The homepage showcases the five supplied Fitness Formula prize posters immediately below the hero, in placement order. Original PNGs are in `src/assets/prizes/`; Astro generates responsive WebP images at build time. Posters retain their full aspect ratio and embedded artwork. The supplied artwork includes Russian lettering; website labels are translated for all supported site languages and come from `src/i18n/messages.ts` through `useMessages()`.

The section links to the existing weekly competition rules. Each locale provides every prize label, including accessible image descriptions. The rules link retains the selected locale. Translation catalogues must satisfy the complete `Messages` type; English fallback no longer conceals missing sections. Each locale lists the products included at each placement.

Each caption shows the placement, prize name, and list of included products.

Original brand and partner logos are archived under `src/assets/brand/` and `src/assets/partners/`. Prepared runtime logos remain in `public/` and `public/partners/`.
