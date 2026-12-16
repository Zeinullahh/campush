# Graph Report - campush-site  (2026-12-16)

## Corpus Check
- 46 files · ~1,562,559 words
- Verdict: corpus is large enough that graph structure adds value.

## Summary
- 191 nodes · 249 edges · 26 communities (19 shown, 7 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `10975978`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- [[_COMMUNITY_Community 0|Community 0]]
- [[_COMMUNITY_Community 1|Community 1]]
- [[_COMMUNITY_Community 2|Community 2]]
- [[_COMMUNITY_Community 3|Community 3]]
- [[_COMMUNITY_Community 4|Community 4]]
- [[_COMMUNITY_Community 5|Community 5]]
- [[_COMMUNITY_Community 6|Community 6]]
- [[_COMMUNITY_Community 8|Community 8]]
- [[_COMMUNITY_Community 9|Community 9]]
- [[_COMMUNITY_Community 10|Community 10]]
- [[_COMMUNITY_Community 11|Community 11]]
- [[_COMMUNITY_Community 12|Community 12]]
- [[_COMMUNITY_Community 13|Community 13]]
- [[_COMMUNITY_Community 16|Community 16]]
- [[_COMMUNITY_Community 20|Community 20]]
- [[_COMMUNITY_Community 23|Community 23]]
- [[_COMMUNITY_Community 25|Community 25]]

## God Nodes (most connected - your core abstractions)
1. `../../LegalDocument.astro` - 14 edges
2. `../Layout.astro` - 13 edges
3. `../../LegalIndex.astro` - 13 edges
4. `../Home.astro` - 11 edges
5. `useMessages()` - 9 edges
6. `scripts` - 8 edges
7. `./GameImage.astro` - 8 edges
8. `Locale` - 8 edges
9. `localizedPath()` - 7 edges
10. `./Footer.astro` - 6 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (26 total, 7 thin omitted)

### Community 0 - "Community 0"
Cohesion: 0.10
Nodes (19): author, description, devDependencies, playwright, prettier, prettier-plugin-astro, keywords, name (+11 more)

### Community 1 - "Community 1"
Cohesion: 0.10
Nodes (18): 1. Кто обрабатывает данные, 2. Какие данные используются и для чего, 3. Камера, игровые данные и видеозвонки, 4. Видимость и получатели, 5. Права и безопасность, 1. Исполнитель и принятие условий, 2. Что входит в сервис, 3. Еженедельные соревнования (+10 more)

### Community 2 - "Community 2"
Cohesion: 0.17
Nodes (9): closeMenu(), closingDialogs, dialogMotion, dialogs, el(), gallery, reduced, steps (+1 more)

### Community 3 - "Community 3"
Cohesion: 0.13
Nodes (22): ../../../i18n/messages, ./Footer.astro, ../Home.astro, LegalMessages, base, en, languageNames, languageOptions (+14 more)

### Community 4 - "Community 4"
Cohesion: 0.25
Nodes (8): dependencies, astro, @astrojs/sitemap, @fontsource/barlow-condensed, @fontsource-variable/space-grotesk, gsap, @lucide/astro, sharp

### Community 5 - "Community 5"
Cohesion: 0.29
Nodes (4): headerMotion, picker, preference, siteHeader

### Community 8 - "Community 8"
Cohesion: 0.11
Nodes (14): Game artwork, plank_flight, Prompts, pushup_competition, pushup_duel, rush_roof, snow_tundra, Legal publishing (+6 more)

### Community 9 - "Community 9"
Cohesion: 0.31
Nodes (6): ../../legal/editions, editions, Metadata, modules, ../../LegalDocument.astro, m

### Community 11 - "Community 11"
Cohesion: 0.22
Nodes (8): { SITE_URL, BASE_PATH }, base, checkedLinks, russianBodies, approved, documents, isApproved(), remarkLegalLinks()

### Community 20 - "Community 20"
Cohesion: 0.14
Nodes (12): ./assets/games/plank_flight.png, ./assets/games/pushup_competition.png, ./assets/games/pushup_duel.png, ./assets/games/rush_roof.png, ./assets/games/snow_tundra.png, ./assets/prizes/champion-box.png, ./assets/prizes/power-box.png, ./assets/prizes/starter-box.png (+4 more)

## Knowledge Gaps
- **99 isolated node(s):** `{ SITE_URL, BASE_PATH }`, `base`, `base`, `base`, `checkedLinks` (+94 more)
  These have ≤1 connection - possible missing edges or undocumented components.
- **7 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `../Home.astro` connect `Community 3` to `Community 20`?**
  _High betweenness centrality (0.036) - this node is a cross-community bridge._
- **Why does `./Footer.astro` connect `Community 3` to `Community 9`, `Community 11`?**
  _High betweenness centrality (0.029) - this node is a cross-community bridge._
- **Why does `./GameImage.astro` connect `Community 20` to `Community 3`?**
  _High betweenness centrality (0.024) - this node is a cross-community bridge._
- **What connects `{ SITE_URL, BASE_PATH }`, `base`, `base` to the rest of the system?**
  _99 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `Community 0` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Should `Community 1` be split into smaller, more focused modules?**
  _Cohesion score 0.1038961038961039 - nodes in this community are weakly interconnected._
- **Should `Community 3` be split into smaller, more focused modules?**
  _Cohesion score 0.12834224598930483 - nodes in this community are weakly interconnected._