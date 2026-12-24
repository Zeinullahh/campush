# CamPush site

Standalone static Astro site. All source files, UI messages, legal documents and
assets required to build and run it are inside this folder. No main-project files,
backend or secrets are needed.

Copy the contents of this folder into the root of your new Git repository. Exclude
`node_modules/`, `dist/`, `.astro/` and `.env`; keep `package-lock.json`, `src/`,
`public/`, configuration files and documentation. See [legal publishing](docs/LEGAL.md)
for the four permanent document URLs and publication metadata.

Use Node 22.12+ or Node 24 with npm. In PowerShell use npm.cmd if script execution is disabled.

```sh
npm ci
npm run dev
```

## Publish

Run `npm run build` and publish the contents of `dist/` to a static host. On Vercel, Netlify or Cloudflare Pages choose this directory as the project root. For GitHub Pages use an Actions workflow to build and upload dist as the Pages artifact.

For the separate repository, use framework preset **Astro**, root directory `.`
(repository root), install command `npm ci`, build command `npm run build`, output
directory `dist`, and Node 24. If you retain a containing `campush-site/` directory
in the new repository, set that as the root directory instead. No access to source
files outside the root directory is needed. Set `SITE_URL` to the final public origin
and keep `BASE_PATH=/` for a domain-root deployment. No server adapter is required.

Copy .env.example to .env locally or set these build variables on the host. Rebuild after changes.

- SITE_URL is the public origin, e.g. https://account.github.io. Enables a sitemap and absolute social image.
- BASE_PATH defaults to /. For project Pages use /repository-name/ with a trailing slash.
- The download popup shows disabled App Store and Google Play buttons marked Coming soon. PUBLIC_IOS and PUBLIC_ANDROID are not used until public downloads are enabled.
- The shared footer displays support@campush.online as a mailto link; the address lives in the typed message catalogue.

The footer contains one Legal group with direct links to the four app documents. Legacy `/privacy/` and `/terms/` URLs redirect to the corresponding `/legal` document, including localized variants. Follow the publishing instructions above. The flight illustration is a motion preview. No camera or account access is requested.

Copy lives in the typed catalogue at src/i18n/messages.ts and src/i18n/translations.ts, with legal-interface copy in src/i18n/legal-messages.ts. English is served at `/`; Kazakh, Russian, Armenian, Belarusian and Kyrgyz are served at `/kk/`, `/ru/`, `/hy/`, `/be/` and `/ky/`. The flag selector appears on the home page, legal index and every legal document. It searches Latin names, transliterations, native language names and countries. Without JavaScript it remains a list of language links. Legal interfaces support the same six languages at `/legal/...` and `/{locale}/legal/...`; the documents are published in Russian, English, Armenian and Belarusian, and the Kazakh and Kyrgyz interfaces show the Russian text. All routes and assets respect BASE_PATH. Set SITE_URL to include canonical and language-alternate metadata.

On unprefixed home and legal pages, a frontend script reads the browser's primary language (`navigator.languages[0]`, falling back to `navigator.language`). Regional tags such as `kk-KZ` use their base language. Unsupported primary languages, including Estonian, default to English even when a secondary browser language is supported. Manual selections are saved locally and take priority on later visits. Explicit locale URLs stay in their requested language; query strings and section anchors survive detection. An explicit `?lang=en` selects English when browser storage is unavailable. With JavaScript disabled, unprefixed pages use the English interface. No backend, geolocation or language service is involved.

The sun/moon button switches between dark and light themes. The first visit follows the system color preference; an explicit choice is saved locally across routes and visits. Storage restrictions do not prevent switching themes. The source brand asset is `src/assets/brand/campush-original.png`; optimized transparent copies, icons, the updated hoodie and share image are in `public/`. See docs/BRANDING.md for asset provenance and the hoodie edit prompt.

Assets in public are local copies or derivatives of project artwork. Retain permission to distribute them when moving the site.

The game illustrations use high-resolution sources in `src/assets/games/`. Astro builds responsive WebP variants through `src/GameImage.astro`, so large sections and high-density screens receive suitable image sizes. See [game artwork notes](docs/GAME_ARTWORK.md) for sources and generation prompts.

The general partners section uses original logos archived in `src/assets/partners/`, with prepared copies in `public/partners/`. Logo backgrounds remain light in both themes. See [partner asset notes](docs/PARTNERS.md) for the source mapping.

## Verify

After building, run `npm run preview` then `npm test` in a second terminal. The smoke test uses installed Chrome. Override TEST_URL if using a different port or base path. SHOTS=1 writes viewport screenshots into the working directory.

Run `npm run test:language` against the same preview to check browser locales, unsupported-language fallback, regional tags, saved manual choices, explicit URLs and restricted browser storage.

Run `npm run test:hero` to verify stable desktop character positioning across all six languages and complete ring visibility from 801 to 2560 pixels, including pointer movement at both screen edges.

The weekly prize showcase sits directly below the hero. Original prize posters are in `src/assets/prizes/`; the build generates responsive WebP copies. See [prize asset notes](docs/PRIZES.md).
# campush
