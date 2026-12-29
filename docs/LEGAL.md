# Legal publishing

Public routes are `/legal`, `/legal/terms-of-use`, `/legal/terms-of-service`,
`/legal/privacy` and `/legal/weekly-competition`. These are static HTML pages without
authentication or JavaScript requirements. Use an origin-root deployment (`BASE_PATH=/`)
for these exact URLs. A subdirectory deployment prefixes all routes and document links.

The shared footer has one Legal group and four direct document links. It appears on
the home page, legal index and individual documents. Old `/privacy/` and `/terms/`
URLs redirect to `/legal/privacy` and `/legal/terms-of-use`, respectively;
localized variants keep their interface locale prefix. Static hosts receive HTML redirects; configure
HTTP redirects at the host if required. There are no separate summary policies.

The legal sources are in `src/legal/editions/` as `<document>.<language>.md`: four
Russian originals (`ru`) and their English (`en`), Armenian (`hy`) and Belarusian
(`be`) translations. When a Russian original changes, update all three translations in
the same change; `legal.test.mjs` compares their structure, links, numbers and dates.
Edit and version them in this website repository. There is no import or synchronization step from
another project. The internal launch review is not included in this repository or
the website output.

`npm run dev` renders draft text with a development notice. Production builds never
render draft titles or bodies. The same URLs show an unpublished status instead;
they remain reachable so mobile links can be prepared before launch. There is no
query parameter or environment switch for exposing drafts in a production build.

The product owner explicitly confirmed publishing the current four texts with
visible `[УТОЧНИТЬ]` fields and an effective date displayed as “To be confirmed”.
Their frontmatter records `status: approved`, the approval reference, the internal
publication identifier `publication-1` and
`publicationApprovedWithUnresolvedFields: true`. This is publication approval;
missing company information and legal effective dates have not been invented.
The complete text is included in production HTML immediately, with no draft notice.

For a completed edition, fill in the actual company information and effective date,
remove `publicationApprovedWithUnresolvedFields` and set the edition frontmatter:

```yaml
status: approved
effectiveDate: '2027-01-01' # replace with the actual approved effective date
version: '1.0' # replace with the actual edition
approvedBy: 'Approver' # actual internal approval reference, never rendered
language: ru # must match the file suffix: ru, en, hy or be
```

Without the explicit per-edition exception, approved editions with missing metadata,
invalid dates, draft labels or `[УТОЧНИТЬ]`/TODO/TBD fields fail the build. The exception
permits unresolved fields and a null date; it still requires approval metadata and
rejects invalid dates. Drafts remain excluded from production regardless of that flag.
Validation does not provide legal approval.
Dates are explicit approved dates, never the build date. Preserve versioned copies
of past approved editions in source control when replacing the current text.

Relative links between the source documents become their permanent public
URLs at build time, including deployment prefixes and heading fragments. Links to
other Markdown files fail the build. Prize contents belong exclusively in CamPush;
the website rules state that prizes for places one through five appear in the app
before participation is confirmed.

Legal UI copy comes from the local typed catalogue in `src/i18n/legal-messages.ts`
through `useMessages()`. The selector appears on the index and every document.
English, Russian, Armenian and Belarusian interfaces show the document in their own
language. The Kazakh interface shows Kazakh editions. The Kyrgyz interface shows the Russian
original for these four documents. `/legal/...` URLs remain available; `/{locale}/legal/...` routes
select another interface language. Explicit locale routes also work without JavaScript.
The document heading and body carry the `lang` attribute of the edition shown.

On unprefixed legal URLs, JavaScript selects the saved preference or browser's primary
language, just as on the home page. `?lang=en` explicitly selects English. Switching
languages keeps the same document, query parameters and fragment. Back links, footer
links and inter-document links retain the selected interface language. The home link
returns to that language's home page. All routes and links respect `BASE_PATH`.

Verification: build, start `npm run preview`, then run `npm run test:legal`.
The browser checks require the four approved texts, their cross-links and the
effective date to be visible in the public build. `TEST_URL`
supports another port or deployment prefix, including the development server.
