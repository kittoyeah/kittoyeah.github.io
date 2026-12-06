# Design — Kittichod Portfolio

Brief for every route. Read this before touching CSS. Tokens live in `tokens.css`;
all CSS lives in the single `<style>` block of `index.html`, split into banner-delimited
sections. Put page-specific rules in your page's section only.

## Genre

Editorial and warm. A printed-magazine feel on warm paper: a characterful serif for
display, a clean humanist sans for reading, big type, generous whitespace, asymmetric
grids, image-led blocks. Hierarchy comes from scale, weight and a few deliberate rules,
not from boxes. No blue anywhere. No drop shadows (only a faint `--shadow-card` on the
command palette).

## Colour (`tokens.css`, light + `html[data-theme="dark"]`)

| Token | Light | Dark | Use |
|---|---|---|---|
| `--color-paper` | `oklch(97% 0.012 85)` | `oklch(17% 0.01 60)` | page background |
| `--color-paper-2` | warm surface | | tinted bands (`.content-section--surface`), hover rows |
| `--color-paper-3` | deeper surface | | image placeholders, tag chips |
| `--color-ink` / `--color-ink-2` | `oklch(21% 0.015 60)` | cream | headings, body, thick rules |
| `--color-muted` | warm grey | lighter warm grey | secondary text (AA on paper in both themes) |
| `--color-rule` / `--color-rule-2` | hairline / stronger hairline | | thin dividers |
| `--color-accent` | terracotta `oklch(52% 0.15 40)` | `oklch(72% 0.14 45)` | links, primary button, italic emphasis, numerals, active states |
| `--color-accent-ink` | text on accent | | primary button text |
| `--color-proof` | gold | | awards only (trophy icons) |
| `--color-block`, `-ink`, `-muted`, `-proof` | deep terracotta block + cream text | deep brown block | the one large block (award feature); reuse sparingly, at most one per page |

Compatibility aliases (do not delete): `--color-brand`, `--color-surface`, `--color-line`,
`--color-label`, `--color-gold`, `--brand-*`, `--accent-30/40/50/60`, `--gold-5/30/40`,
`--font-outlier`. Use the primary names in new code.

Accent is confident but sparing: one or two uses per screen plus the occasional big block.

## Typography

- Display: **Fraunces** (variable, optical sizing on). Weights 380–500, `letter-spacing` -0.025 to -0.045em.
  Italic (`<em>` inside `h1/h2/h3`) is automatically accent-coloured: use it once per heading for the emphasised phrase.
- Body: **Instrument Sans**, 17 px (`--text-base: 1.0625rem`), line-height 1.6, measure `--measure` (65ch).
- Meta: **JetBrains Mono**, tiny only (years, step labels, dt keys). Never for sentences, never for buttons or nav.
- Scale: `--text-xs .8125` · `sm .9375` · `base 1.0625` · `md 1.375` · `lg 1.75` · `xl 2.375` · `2xl 3.25` · `3xl 4.25` rem.
  Defaults: `h1` clamp 2.75rem to 4.25rem, `h2` clamp 2.125rem to 3.25rem, `h3` 1.375rem. Home hero and the
  award title go far larger (up to ~7rem). Prefer bigger headings and larger body over small grey labels.
- Heading order never skips levels.

## Layout rules

- Container: `.page-shell` (max 76rem) inside a section with `padding-inline: clamp(1rem, 4vw, 1.5rem)`.
  Nav, footer and sections all share the same left edge.
- Section rhythm: `.content-section` (`--space-2xl` block padding), `--roomy` for `--space-3xl`.
  Alternate paper and `.content-section--surface` bands, and use at most one terracotta block per page.
- Rules: a **thick** 4 px ink rule (`.rule-thick`, `.section-head--split`, `.index-list`, `.work-steps`) opens a section or list;
  **thin** 1 px `--color-rule-2` rules separate rows. Avoid bordered boxes; use surface tone instead.
- Asymmetric grids at 60 rem: 7/5 hero, 4/8 label+copy, 5/7 award, staggered second card (`margin-top`).
- Radii: 3 to 6 px (`--radius-input` 4, `--radius-card` 6). No pills.
- Imagery is large and borderless; wrap in `.card-media` for the rounded crop.
- Touch targets 44 px minimum; buttons are 52 px.

## Primitives (class names)

Buttons and links
- `.button-link` outlined button (ink border); `.button-link--primary` terracotta fill. Put an `<IconArrowUpRight size={14}/>` last. Group in `.hero-actions`.
- `.text-link` inline accent underlined link.
- Focus: global 2 px `--color-focus` outline with 3 px offset (do not override).

Type and labels
- `.eyebrow` sans accent kicker above a heading.
- `.lede` serif intro paragraph (about 1.4 to 1.75rem).
- `.display-numeral` large light serif accent numeral (step numbers).
- `.meta-label` / `.mono-label` tiny mono uppercase metadata (use for years and keys only).
- `h1 em`, `h2 em`, `h3 em` italic accent phrase.

Sections and structure
- `.content-section`, `--roomy`, `--surface`; `.page-shell`.
- `.section-head` heading + supporting paragraph; `.section-head--split` adds the thick rule and a two-column heading/intro layout at 60 rem.
- `.rule-thick`, `.rule-thin` utility rules.
- `.index-list` thick-ruled list of rows (`li` thin bottom rule). Home build notes use `.build-notes-list.index-list` with `.build-note-link` (serif title, description, arrow).
- `.fact-list` (`dl > div > dt + dd`) tidy key/value facts on paper; `.award-details` is the cream-on-terracotta version.
- `.tag-list > span` flat chips (paper-3 fill, no border).
- `.card-media` rounded image crop; `.project-card-compact` is the home image-led project card (image, serif title, year, description).

Chrome
- Nav: `.site-nav`, `.nav-brand` (serif wordmark plus accent dot), `.desktop-nav` (active link gets an accent underline via `aria-current="page"`), `.nav-icon-button`, `.mobile-menu`.
- Footer: `.site-footer` with thick top rule, `.footer-brand`, `.footer-links`.
- Command palette: `.command-overlay`, `.command-panel`, `.cp-head`, `.cp-input`, `.cp-kbd`, `.cp-list`, `.cp-group`, `.cp-item(.is-active)`, `.cp-title`, `.cp-sub`.

Home-only blocks (reference for rhythm): `.home-hero` / `.hero-intro` / `.hero-proof` (portrait with terracotta offset block),
`.award-feature` (+ `.award-title`, `.award-body`, `.award-photos`), `.who-grid`, `.work-steps`, `.projects-compact`, `.build-notes-list`.

## CSS organisation (`index.html`)

Banner comments, in order: `GLOBAL`, `CHROME (nav, footer, palette)`, `PRIMITIVES`, `HOME`,
`WORKS + CASE STUDIES`, `ABOUT`, `WRITING`, then `INTERACTION + RESPONSIVE`
(hover queries, breakpoints at 40 rem and 60 rem, reduced motion). Keep new rules inside your
section; add a breakpoint rule next to the others if needed. Avoid `!important` and inline styles in new markup.
Works/About rules still carry some legacy `!important` and hairline-box styling that should be restyled to this system.

## Motion and interaction

- One page-load entrance (`.page-enter`, via `FadeIn`). Body sections are static.
- Hover only inside `(hover: hover) and (pointer: fine)`: buttons invert to ink, titles turn accent, card images scale 1.03, arrows nudge.
- Reduced motion removes animation and transitions.
- Dark mode via `data-theme` on `<html>`; both themes meet WCAG AA for text.

## Copy and voice

British English. Primary CTA labels are destination-specific ("View my projects", "Read the case study").
Resume: "Open resume PDF"; secondary "Plain-text resume".

## Per-page notes

- Home: portrait, award feature, process steps and project cards use real photography and thumbnails only; no invented metrics.
- Works/case studies, About, Writing: restyle within their sections to the primitives above (serif display headings, image-led, fewer boxes).
