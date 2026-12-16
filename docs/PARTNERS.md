# General partners

The homepage lists the four general partners supplied by the project owner. Names and section headings live in the typed message catalogues for all six site languages.

| Partner             | Archived source asset                              | Prepared website asset                    |
| ------------------- | -------------------------------------------------- | ----------------------------------------- |
| Red Bull Kazakhstan | `src/assets/partners/red-bull-original.png`        | `public/partners/red-bull-kazakhstan.png` |
| Silence AI          | `src/assets/partners/silence-ai-original.jpg`      | `public/partners/silence-ai.png`          |
| Fitness Formula     | `src/assets/partners/fitness-formula-original.png` | `public/partners/fitness-formula.png`     |
| HOOD Training       | `src/assets/partners/hood-training-original.png`   | `public/partners/hood-training.png`       |

The supplied originals remain unchanged. Website copies remove excess outer whitespace and retain their aspect ratios. The logo strip has no card backgrounds or borders, with generous spacing and muted partner names. An inline SVG filter uses a color-matrix alpha mask to remove white image canvases while compositing the original brand colors unchanged. Fitness Formula and Red Bull retain their colors in both themes. The supplied black-only Silence AI and HOOD Training marks invert to white in dark mode for legibility. It preserves the original image files and works inside the animated track without blending artifacts. The section sits immediately above “Move. Track. Play.” and scrolls horizontally in a seamless loop, with generous gaps between logos. The sequence is Fitness Formula, Red Bull Kazakhstan, Silence AI, then HOOD Training. Duplicate cards are hidden from screen readers. Motion pauses on hover, keyboard focus, while off-screen, or with the pause button. Reduced-motion mode uses one static, horizontally scrollable list. No partner links are invented.
