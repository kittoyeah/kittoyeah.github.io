# Design | Kittichod Portfolio

Brief for every route. Read this before touching CSS. Tokens live in `tokens.css`;
all CSS lives in the single `<style>` block of `index.html`, split into banner-delimited
sections. Put page-specific rules in your page's section only.

## Genre

Blue and black, light by default. A quiet, precise editorial feel: Inter for everything, big type,
generous whitespace, asymmetric grids, image-led blocks. Hierarchy comes from scale, weight and a
few deliberate rules, not from boxes. Cobalt blue is the only accent; gold appears only as the
award ("proof") colour. Radii are 6 to 10 px, borders are hairlines, and there is almost no shadow
(only a faint `--shadow-card` on the command palette).

Light (cool paper, cobalt blue) is the default theme for everyone, whatever the device setting. Dark stays available through the nav toggle.

## Brand workflow (config, generator, canvas)

`brand.config.mjs` is the single source of truth: brand blue (one hex), neutrals hue and chroma,
ink, gold proof colour, fonts, radius. `scripts/build-brand.mjs` reads it and writes:

- `tokens.css` (`:root` for light, `html[data-theme="dark"]` for dark). Never edit it by hand.
- `brand-canvas.html`, a local-only page that shows both themes side by side with the real tokens:
  swatches with hex and OKLCH, every contrast pair with its ratio and a pass or fail mark, type
  specimens, buttons, chip, link, input, card and the cobalt block. It is not copied into `_site`.
- the brand block in `index.html` (between `brand:start` and `brand:end`): favicon, `theme-color`
  and the Google Fonts link.

Run it with `npm run brand` (`npm run build` runs it first). Agree the colours on the canvas before
restyling any page.

### Contrast rule

Both themes are checked on every run. Targets: body ink 7:1; muted, accent text, accent button text,
block text, proof gold and status colours 4.5:1 on the page, surface and chip colours; functional
borders (input border, focus ring) 3:1. If a pair is below target the build stops and prints the
pair, both colours and the ratio. The dark brand blue is derived from the config hex and lifted
until it passes, with one printed line per adjustment; the light brand blue is never changed.

## Colour (`tokens.css`)

| Token | Light | Dark | Use |
|---|---|---|---|
| `--color-paper` | `#F4F7FB` | `#13161C` | page background |
| `--color-paper-2` | `#EDF0F6` | `#1A1E24` | surface: tinted bands, hover rows, cards |
| `--color-paper-3` | `#E2E7EE` | `#252930` | chips, image placeholders |
| `--color-ink` | `#0F141C` | `#EBEFF3` | headings, body, thick rules |
| `--color-ink-2` | `#282E38` | `#CDD1D7` | secondary body |
| `--color-muted` | `#4F565F` | `#A3A8AF` | secondary text |
| `--color-rule` | `#DADEE5` | `#2C3138` | hairline dividers |
| `--color-rule-2` | `#BFC5CD` | `#434850` | stronger hairline |
| `--color-input-border` | `#7A818A` | `#6F757D` | input borders (3:1) |
| `--color-accent` | `#2358C8` | `#5A8EF6` | links, primary button, em phrases, numerals |
| `--color-accent-ink` | `#F8FAFE` | `#13161C` | text on the accent fill |
| `--color-accent-soft` | `#DCE8FF` | `#162544` | soft accent tint |
| `--color-focus` | `#2358C8` | `#6E9FFF` | focus ring (3:1) |
| `--color-proof` | `#7A5900` | `#C39F57` | awards only (gold) |
| `--color-error` | `#B71824` | `#FF716B` | form errors |
| `--color-success` | `#0F6A31` | `#69BA7C` | success |
| `--color-block` | `#14357A` | `#102A5F` | the one deep-cobalt field |
| `--color-block-ink` | `#F8FAFE` | `#F8FAFE` | text on block |
| `--color-block-muted` | `#CAD8F3` | `#CAD8F3` | secondary text on block |
| `--color-block-proof` | `#F1CC83` | `#F1CC83` | gold on block |

Derived from the config: the dark accent is the brand blue lifted (`#2358C8` becomes `#5A8EF6`),
neutrals are OKLCH greys tinted to hue 258 (page `oklch(97.5% .006 258)` light, about `oklch(20% .012 258)` dark),
ink is `oklch(19% .018 258)`.

Also generated: `--color-field*` (light form fields on the block), `--color-plate*` (light plate behind logos),
`--color-error-bg`, `--color-error-line`, `--color-block-line`, `--color-block-tint`, `--color-input-border`,
`--color-backdrop`, `--color-nav-backdrop`, `--shadow-card`.

Compatibility aliases (do not delete): `--color-brand`, `--color-surface`, `--color-line`,
`--color-label`, `--color-gold`, `--brand-*`, `--accent-30/40/50/60`, `--gold-5/30/40`,
`--font-outlier`. Use the primary names in new code. Never hard-code a colour in `index.html` or the JSX; add a token.

Accent is confident but sparing: one or two uses per screen plus the occasional big block.

## Typography

- Headings and body: **Inter** (variable, optical sizing on). Headings weight 560 to 600 with
  `letter-spacing` -0.03em; `<em>` inside `h1/h2/h3` is upright and accent-coloured: use it once per heading for the emphasised phrase.
- Body: 17 px (`--text-base: 1.0625rem`), line-height 1.6. There is no global paragraph width: see "Width rule" below.
- Meta: **JetBrains Mono**, small uppercase with tracking, for meta labels only (years, step labels, dt keys). Never for sentences, buttons or nav.
- Scale: `--text-xs .8125` · `sm .9375` · `base 1.0625` · `md 1.375` · `lg 1.75` · `xl 2.375` · `2xl 3.25` · `3xl 4.25` rem.
  Defaults: `h1` clamp 2.75rem to 4.25rem, `h2` clamp 2.125rem to 3.25rem, `h3` 1.375rem. Home hero and the
  award title go far larger (up to ~7rem). Prefer bigger headings and larger body over small grey labels.
- Heading order never skips levels.

## Layout rules

### Width rule

Text fills its column. There is no global `p { max-width }`; the section's container decides the width.
A single text column should not run past about 85 characters per line (the check used in review is 90).
When a column would be wider than that, split the content into two columns (or text beside a list, or a row of
equal columns) instead of leaving empty space. `--measure` (72ch) stays as a token for blocks that opt in,
for example a standalone intro or a case-study prose block. Ledes and pull quotes may set their own narrower width.
Home examples: Who I am is a two-column text block above a three-column recognition row; How I work is a five-column
row (3 + 2 at medium widths, a compact list on phones); build notes are title beside description.

- Container: `.page-shell` (max 76rem) inside a section with `padding-inline: clamp(1rem, 4vw, 1.5rem)`.
  Nav, footer and sections all share the same left edge. The footer uses `.footer-inner` (same `width: min(100%, container)` and `--gutter` padding as a section), so it cannot drift.
- Section rhythm: `.content-section` pads with `--section-y` (`clamp(3.5rem, 7vw, 6rem)`), `--roomy` is 1.4 times that.
  Alternate paper and `.content-section--surface` bands (never two bands of the same tone in a row), and use at most one cobalt block per page.
- Rules: a **thick** 4 px rule in `var(--rule-strong)` (ink in light; ink mixed 50% into paper in dark, so it is not glaring) (`.rule-thick`, `.section-head--split`, `.index-list`, `.work-steps`) opens a section or list;
  **thin** 1 px `--color-rule-2` rules separate rows. Avoid bordered boxes; use surface tone instead.
- Asymmetric grids at 60 rem: 7/5 hero, 4/8 label+copy, 5/7 award, staggered second card (`margin-top`).
- Radii: 6 to 10 px (`--radius-card` 8, `--radius-input` 6, from `radius` in the config). No pills.
- Imagery is large and borderless; wrap in `.card-media` for the rounded crop.
- Touch targets 44 px minimum; buttons are 52 px.

## Primitives (class names)

Buttons and links
- `.button-link` outlined button (ink border); `.button-link--primary` accent fill. Put an `<IconArrowUpRight size={14}/>` last. Group in `.hero-actions`.
- `.text-link` inline accent underlined link.
- Focus: global 2 px `--color-focus` outline with 3 px offset (do not override).

Type and labels
- `.eyebrow` sans accent kicker above a heading.
- `.lede` intro paragraph (about 1.4 to 1.75rem).
- `.display-numeral` large light accent numeral (step numbers).
- `.meta-label` / `.mono-label` tiny mono uppercase metadata (use for years and keys only).
- `h1 em`, `h2 em`, `h3 em` upright accent phrase.

Sections and structure
- `.content-section`, `--roomy`, `--surface`; `.page-shell`.
- `.section-head` heading + supporting paragraph; `.section-head--split` adds the thick rule and a two-column heading/intro layout at 60 rem.
- `.rule-thick`, `.rule-thin` utility rules.
- `.index-list` thick-ruled list of rows (`li` thin bottom rule). Home build notes use `.build-notes-list.index-list` with `.build-note-link` (title, description, arrow).
- `.fact-list` (`dl > div > dt + dd`) tidy key/value facts on paper; `.award-details` is the cream-on-cobalt version.
- `.tag-list > span` flat chips (paper-3 fill, no border).
- `.card-media` rounded image crop; `.project-card-compact` is the home image-led project card (image, title, year, description).

Chrome
- Nav: `.site-nav`, `.nav-brand` (wordmark plus accent dot), `.desktop-nav` (active link gets an accent underline via `aria-current="page"`), `.nav-icon-button`, `.mobile-menu`.
- Footer: `.site-footer` (thick top rule) > `.footer-inner` > `.footer-line` (`.footer-brand`) + `.footer-links`.
- Mobile menu: opens under the nav bar with a hairline `--color-rule-2` bottom edge, `--shadow-card`, and a `--color-backdrop` dim over the page behind it.
- Command palette: `.command-overlay`, `.command-panel`, `.cp-head`, `.cp-input`, `.cp-kbd`, `.cp-list`, `.cp-group`, `.cp-item(.is-active)`, `.cp-title`, `.cp-sub`.

Home-only blocks (reference for rhythm): `.home-hero` / `.hero-intro` / `.hero-proof` (portrait with accent offset block),
`.award-feature` (+ `.award-title`, `.award-body`, `.award-photos`; its primary button is block-ink on cobalt in both themes),
`.who-grid` (`.who-copy` two columns, `.who-side` recognition `.proof-list` three columns), `.work-steps` (five columns from 72 rem,
3 + 2 from 40 rem), `.toolkit-line` (chips), `.projects-compact` (equal-height cards, no stagger), `.build-notes-list`.
Home section order alternates paper, surface: Who I am (paper), How I work (surface), More projects (paper), Build notes (surface).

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
- Dark theme notes: the page is `#13161C`, bands `#1A1E24`, chips and image mats `#252930`. Thick rules use `--rule-strong` (muted, not ink). The cobalt block stays `#102A5F` and keeps its cream text; its button is cream on cobalt. The portrait offset block uses the lifted dark accent. Focus rings use `--color-focus`.
- Dark mode via `data-theme` on `<html>`. An inline script in `<head>` sets it before first paint: light unless `localStorage.theme` is `dark` (written by the nav toggle). The device setting is ignored.

## Copy and voice

British English, first person, calm. Say what it does, not how it feels: short sentences, concrete nouns, no em dashes, no filler or stacked abstract nouns (the owner's unslop checklist). Primary CTA labels are destination-specific ("View my projects", "Read the case study").
Resume: "Open resume PDF"; secondary "Plain-text resume".

## Per-page notes

- Home: portrait, award feature, process steps and project cards use real photography and thumbnails only; no invented metrics.
- Works/case studies, About, Writing: restyle within their sections to the primitives above (Inter headings, image-led, fewer boxes).

## Changing the brand

1. Edit `brand.config.mjs` (brand blue, neutrals, ink, gold, fonts, radius).
2. Run `npm run brand`. It rewrites `tokens.css` and `brand-canvas.html`, and stops with the pair and ratio if contrast fails.
3. Open `brand-canvas.html` in a browser and agree the colours by eye in both themes (light is the default), then restyle pages.
