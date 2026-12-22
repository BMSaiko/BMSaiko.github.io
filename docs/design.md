# Design

Status: awaiting the author's choice between three variants. Open `docs/mockups/index.html`.

Views per variant: home, project list, case study, each at desktop and mobile width, light and dark. All text/background pairs pass WCAG AA.

| | A · Index | B · Margin | C · Poster |
|---|---|---|---|
| Type | Schibsted Grotesk 400/800 | Literata 400/600 | Bricolage Grotesque 800, Source Sans 3 |
| Composition | Full-width typographic index | Text column with margin notes | Centred colour field and tile grid |
| Light (bg, ink, accent) | #ffffff, #101114, #1f36c7 | #f2f5f2, #16211b, #17603f | #ffffff, #15130c, field #ffd21f |
| Dark (bg, ink, accent) | #101114, #f2f3f5, #93a4ff | #121915, #e6ede8, #7fd1a5 | #15130c, #f5f2e8, #ffd21f |

Motion: one short fade on view change, disabled with `prefers-reduced-motion`. Fonts are self-hosted, under the SIL Open Font License.

References and the final scale, grid and spacing tokens are recorded once a variant is chosen.
