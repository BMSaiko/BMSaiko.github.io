# Design

Chosen on 2026-12-22: variant **A · Index**, a full-width typographic index. Each project entry also carries one sentence (the first-person contribution used in variant B, or a summary of the project when the contribution is not documented), then the stack and the topics.

Mockups: `docs/mockups/a.html` (the two other variants are kept for reference). Tokens: `sass/_tokens.scss`, applied in `sass/site.scss`.

## Typography

Schibsted Grotesk 400 and 800, self-hosted in `static/fonts/` under the SIL Open Font License (`static/fonts/OFL.txt`). Fallback: `system-ui, sans-serif`.

| Token | Size | Weight | Line height | Tracking | Use |
|---|---|---|---|---|---|
| `text-display` | clamp(3rem, 11vw, 10rem) | 800 | 0.92 | -0.04em | Page title |
| `text-entry` | clamp(1.75rem, 5vw, 4.5rem) | 800 | 1 | -0.03em | Project name in the index |
| `text-lead` | clamp(1.25rem, 2vw, 1.75rem) | 400 | 1.5 | 0 | Introduction, 32ch at most |
| `text-h2` | 1.5rem | 800 | 1.5 | 0 | Section heading |
| `text-h3` | 1.1rem | 800 | 1.5 | 0 | Case study heading |
| `text-base` | 1rem | 400 | 1.5 | 0 | Body, 58ch at most |

## Colour

| Role | Light | Dark |
|---|---|---|
| Background | #ffffff | #101114 |
| Ink and rules | #101114 | #f2f3f5 |
| Muted | #55585f | #a9adb6 |
| Accent | #1f36c7 | #93a4ff |

The theme follows `prefers-color-scheme`; `data-theme` on the root element overrides it. Text and background pairs pass WCAG AA.

## Grid

- Full width, side gutter of 4vw.
- Index entry: `7fr 4fr 1fr` (name, sentence with stack and topics, year), 24px gap; under 700px the name takes the whole row.
- Project filters: one group for technologies and one for topics, showing tags used by at least two projects; under 700px each group is a single row that scrolls sideways.
- Home services, about and contact: three equal columns, 48px gap; one column under 700px.
- Case study: `3fr 8fr` (heading, text), 24px gap; one column under 700px.
- Rules: 3px above the index, 1px between entries.

## Spacing

Steps of 4, 8, 16, 24, 32, 48, 96 and 112px. The page title sits 12vh below the header. Sections are separated by 112px.

## Movement

One 0.35s ease-out fade when a page appears, plus the accent colour on the hovered or focused project name. The fade is disabled with `prefers-reduced-motion`.

## References

Looked at on 2026-12-22.

| Site | Taken | Left out |
|---|---|---|
| https://rsms.me | Large open space, projects as name plus one line | Grey navigation on white |
| https://practicaltypography.com | Heavy rule opening an index, hierarchy from type alone | Serif text face |
| https://paco.me | Short first-person sentences about what was built | Small type, narrow centred column |
| https://frankchimero.com | Quiet header with the name on the left and links on the right | Large colour block |
