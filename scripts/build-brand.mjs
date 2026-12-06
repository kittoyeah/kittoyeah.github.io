// Reads brand.config.mjs and writes tokens.css and brand-canvas.html, and refreshes the
// brand block (favicon, theme-color, font link) in index.html. Plain Node, no dependencies.
// Contrast is checked in both themes; the build stops and names the pair and ratio if one fails.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import config from '../brand.config.mjs';

const root = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));

// ---- colour maths (OKLCH <-> sRGB, WCAG contrast) ----
const lin = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const unlin = (v) => (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055);

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}
function hexToOklch(hex) {
  const [r, g, b] = hexToRgb(hex).map((v) => lin(v / 255));
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  const C = Math.hypot(A, B);
  return { l: L, c: C, h: C < 1e-4 ? 0 : ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360 };
}
function oklchToLinear(L, C, H) {
  const a = C * Math.cos((H * Math.PI) / 180);
  const b = C * Math.sin((H * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}
const inGamut = (rgb) => rgb.every((v) => v >= -0.0005 && v <= 1.0005);
// Out-of-gamut colours keep their lightness and hue and lose chroma until they fit.
function oklchToHex(L, C, H) {
  let c = C;
  if (!inGamut(oklchToLinear(L, c, H))) {
    let lo = 0;
    let hi = c;
    for (let i = 0; i < 24; i++) {
      const mid = (lo + hi) / 2;
      if (inGamut(oklchToLinear(L, mid, H))) lo = mid;
      else hi = mid;
    }
    c = lo;
  }
  const rgb = oklchToLinear(L, c, H).map((v) => Math.round(Math.min(1, Math.max(0, unlin(Math.min(1, Math.max(0, v))))) * 255));
  return `#${rgb.map((v) => v.toString(16).padStart(2, '0')).join('').toUpperCase()}`;
}
const lum = (hex) => {
  const [r, g, b] = hexToRgb(hex).map((v) => lin(v / 255));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
function contrast(a, b) {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}
const fmtOklch = (hex) => {
  const { l, c, h } = hexToOklch(hex);
  return `oklch(${(l * 100).toFixed(1)}% ${c.toFixed(3)} ${Math.round(h)})`;
};
const rgba = (hex, a) => `rgb(${hexToRgb(hex).join(' ')} / ${a})`;

// ---- validate ----
const HEX = /^#[0-9a-fA-F]{6}$/;
const FAMILY = /^[A-Za-z0-9][A-Za-z0-9 ]*$/;
const fail = (msg) => {
  console.error(`brand.config.mjs: ${msg}`);
  process.exit(1);
};
if (!HEX.test(config.brand)) fail(`brand must be a six-digit hex like "#2358C8", got "${config.brand}"`);
if (!HEX.test(config.proof)) fail(`proof must be a six-digit hex like "#7A5900", got "${config.proof}"`);
const { hue: NH, chroma: NC } = config.neutrals ?? {};
if (!(NH >= 0 && NH <= 360)) fail('neutrals.hue must be a number from 0 to 360');
if (!(NC >= 0 && NC <= 0.05)) fail('neutrals.chroma must be a number from 0 to 0.05');
if (!(config.ink?.lightness > 0 && config.ink.lightness < 0.4)) fail('ink.lightness must be between 0 and 0.4 (a dark colour)');
for (const k of ['heading', 'body', 'mono']) {
  if (!FAMILY.test(config.fonts?.[k] ?? '')) fail(`fonts.${k} must be a Google Fonts family name`);
}
if (!(config.radius >= 6 && config.radius <= 10)) fail('radius must be a number of px between 6 and 10');

// ---- derive ----
const notes = [];
const brandL = hexToOklch(config.brand);
const proofL = hexToOklch(config.proof);
const N = (l, k) => oklchToHex(l, NC * k, NH); // a neutral at lightness l, chroma scaled by k
const BH = brandL.h;

// Move a colour's lightness one step at a time until `ok(hex)` is true. Dark colours lift, light colours deepen.
function fit(name, theme, start, dir, ok) {
  let { l } = start;
  const first = oklchToHex(l, start.c, start.h);
  let hex = first;
  while (!ok(hex) && l > 0.05 && l < 0.97) {
    l += dir * 0.005;
    hex = oklchToHex(l, start.c, start.h);
  }
  if (hex !== first) notes.push(`${theme} ${name}: ${first} -> ${hex} (${dir > 0 ? 'lifted' : 'deepened'} to pass contrast)`);
  return hex;
}

function theme(mode) {
  const dark = mode === 'dark';
  const t = {};
  // Neutrals: lightness is fixed per role; chroma is the config chroma times a role factor.
  if (dark) {
    Object.assign(t, {
      paper: N(0.2, 1), 'paper-2': N(0.235, 1.1), 'paper-3': N(0.28, 1.2),
      ink: N(0.95, 0.6), 'ink-2': N(0.86, 0.8), muted: N(0.73, 1),
      neutral: N(0.8, 0.9), rule: N(0.31, 1.2), 'rule-2': N(0.4, 1.2), 'input-border': N(0.56, 1.2),
    });
  } else {
    Object.assign(t, {
      paper: N(0.975, 0.5), 'paper-2': N(0.955, 0.7), 'paper-3': N(0.925, 0.9),
      ink: oklchToHex(config.ink.lightness, config.ink.chroma, NH), 'ink-2': N(0.3, 1.6),
      muted: N(0.45, 1.5), neutral: N(0.34, 1.5), rule: N(0.9, 0.9), 'rule-2': N(0.82, 1.1), 'input-border': N(0.6, 1.4),
    });
  }
  const surfaces = [t.paper, t['paper-2'], t['paper-3']];
  const onSurfaces = (hex, target) => surfaces.every((s) => contrast(hex, s) >= target);
  const white = oklchToHex(0.985, 0.006, BH);
  const inkOn = (accent) => (contrast(white, accent) >= contrast(t.paper, accent) ? white : t.paper);

  // Accent. Light mode uses the brand hex exactly. Dark mode starts a step lighter and lifts until it passes.
  t['accent-soft'] = dark ? oklchToHex(0.27, 0.06, BH) : oklchToHex(0.93, 0.04, BH);
  if (dark) {
    const start = { l: Math.max(brandL.l + 0.16, 0.65), c: brandL.c * 0.9, h: BH };
    t.accent = fit('accent', 'dark', start, +1, (h) => onSurfaces(h, 4.5) && contrast(h, t['accent-soft']) >= 4.5 && contrast(inkOn(h), h) >= 4.5);
  } else {
    t.accent = config.brand.toUpperCase();
  }
  t['accent-ink'] = inkOn(t.accent);
  const af = hexToOklch(t.accent);
  t.focus = dark ? fit('focus', 'dark', { l: Math.min(af.l + 0.05, 0.9), c: af.c, h: af.h }, +1, (h) => [t.paper, t['paper-2']].every((s) => contrast(h, s) >= 3)) : t.accent;

  // Proof gold: awards only.
  if (dark) {
    t.proof = fit('proof', 'dark', { l: Math.max(proofL.l + 0.14, 0.72), c: proofL.c, h: proofL.h }, +1, (h) => onSurfaces(h, 4.5));
  } else {
    t.proof = fit('proof', 'light', proofL, -1, (h) => onSurfaces(h, 4.5));
  }

  // Status colours.
  const status = (name, lL, lD, c, h) => {
    t[name] = dark ? fit(name, 'dark', { l: lD, c, h }, +1, (x) => onSurfaces(x, 4.5)) : fit(name, 'light', { l: lL, c, h }, -1, (x) => onSurfaces(x, 4.5));
  };
  status('error', 0.5, 0.72, 0.19, 25);
  status('success', 0.46, 0.72, 0.12, 150);

  // The deep cobalt block: one big colour field per page, cream ink on it.
  t.block = dark ? oklchToHex(0.3, 0.1, BH) : oklchToHex(0.35, 0.125, BH);
  t['block-ink'] = oklchToHex(0.985, 0.006, BH);
  t['block-muted'] = oklchToHex(0.88, 0.04, BH);
  t['block-proof'] = oklchToHex(0.86, Math.min(proofL.c, 0.1), proofL.h);

  // Form fields and logo plates stay light in both themes, because they sit on the block or hold logos.
  t.field = oklchToHex(0.985, 0.006, NH);
  t['field-ink'] = oklchToHex(0.21, config.ink.chroma, NH);
  t['field-muted'] = oklchToHex(0.48, 0.02, NH);
  t['error-bg'] = oklchToHex(0.95, 0.03, 25);
  t['error-line'] = oklchToHex(0.62, 0.2, 25);
  t.plate = t.field;
  t['plate-ink'] = oklchToHex(0.4, 0.02, NH);

  // Translucent tokens, built from the solids above.
  t._alpha = {
    backdrop: rgba(dark ? N(0.1, 1) : N(0.18, 1), dark ? 0.72 : 0.55),
    'nav-backdrop': rgba(t.paper, dark ? 0.9 : 0.92),
    'brand-85': rgba(t.paper, 0.85), 'brand-60': rgba(t.ink, 0.6), 'brand-90': rgba(t.paper, 0.9),
    'accent-30': rgba(t.accent, 0.3), 'accent-40': rgba(t.accent, 0.4), 'accent-50': rgba(t.accent, 0.5), 'accent-60': rgba(t.accent, 0.6),
    'gold-5': rgba(t.proof, 0.08), 'gold-30': rgba(t.proof, 0.3), 'gold-40': rgba(t.proof, 0.4),
    'block-line': rgba(t['block-ink'], 0.35), 'block-tint': rgba(t['block-ink'], 0.14),
    'shadow-card': dark ? `0 1px 2px ${rgba('#000000', 0.4)}` : `0 1px 2px ${rgba(t.ink, 0.06)}`,
  };
  return t;
}
const themes = { light: theme('light'), dark: theme('dark') };

// ---- contrast checks (both themes) ----
const TEXT = 'text';
const UI = 'non-text';
function pairs(t) {
  const P = (group, label, fg, bg, target, kind = TEXT) => ({ group, label, fg, bg, target, kind, fgHex: t[fg], bgHex: t[bg] });
  return [
    P('Body', 'Ink on page', 'ink', 'paper', 7),
    P('Body', 'Ink on surface', 'ink', 'paper-2', 7),
    P('Body', 'Ink 2 on tag chip', 'ink-2', 'paper-3', 4.5),
    P('Muted', 'Muted on page', 'muted', 'paper', 4.5),
    P('Muted', 'Muted on surface', 'muted', 'paper-2', 4.5),
    P('Muted', 'Muted on tag chip', 'muted', 'paper-3', 4.5),
    P('Accent', 'Accent text on page', 'accent', 'paper', 4.5),
    P('Accent', 'Accent text on surface', 'accent', 'paper-2', 4.5),
    P('Accent', 'Accent text on tag chip', 'accent', 'paper-3', 4.5),
    P('Accent', 'Accent on soft tint', 'accent', 'accent-soft', 4.5),
    P('Accent', 'Primary button text', 'accent-ink', 'accent', 4.5),
    P('Block', 'Block ink on block', 'block-ink', 'block', 7),
    P('Block', 'Block muted on block', 'block-muted', 'block', 4.5),
    P('Block', 'Block proof on block', 'block-proof', 'block', 4.5),
    P('Block', 'Field text on field', 'field-ink', 'field', 7),
    P('Block', 'Field placeholder on field', 'field-muted', 'field', 4.5),
    P('Proof', 'Proof gold on page', 'proof', 'paper', 4.5),
    P('Proof', 'Proof gold on surface', 'proof', 'paper-2', 4.5),
    P('Status', 'Error on page', 'error', 'paper', 4.5),
    P('Status', 'Success on page', 'success', 'paper', 4.5),
    P('Borders', 'Input border on page', 'input-border', 'paper', 3, UI),
    P('Borders', 'Input border on surface', 'input-border', 'paper-2', 3, UI),
    P('Borders', 'Focus ring on page', 'focus', 'paper', 3, UI),
    P('Borders', 'Focus ring on surface', 'focus', 'paper-2', 3, UI),
    P('Borders', 'Focus ring on block', 'block-proof', 'block', 3, UI),
  ].map((p) => ({ ...p, ratio: contrast(p.fgHex, p.bgHex), get pass() { return this.ratio >= p.target; } }));
}
const checks = { light: pairs(themes.light), dark: pairs(themes.dark) };
const failures = [];
for (const m of ['light', 'dark']) for (const p of checks[m]) if (!p.pass) failures.push({ m, ...p });
for (const n of notes) console.log(`brand: ${n}`);
if (failures.length) {
  for (const f of failures) {
    console.error(`brand: FAIL ${f.m} "${f.label}": ${f.fg} ${f.fgHex} on ${f.bg} ${f.bgHex} is ${f.ratio.toFixed(2)}:1, needs ${f.target}:1`);
  }
  console.error(`brand: ${failures.length} contrast pair(s) below target. Nothing written. Edit brand.config.mjs and run again.`);
  process.exit(1);
}

// ---- tokens.css ----
const r = config.radius;
const decl = (obj, keys) => keys.map((k) => `  --color-${k}: ${obj[k]};`).join('\n');
function colourBlock(t) {
  const a = t._alpha;
  return `${decl(t, ['paper', 'paper-2', 'paper-3', 'ink', 'ink-2', 'rule', 'rule-2', 'input-border', 'muted', 'neutral', 'accent', 'accent-ink', 'accent-soft', 'focus', 'proof', 'error', 'success', 'block', 'block-ink', 'block-muted', 'block-proof'])}
  --color-block-line: ${a['block-line']};
  --color-block-tint: ${a['block-tint']};
${decl(t, ['field', 'field-ink', 'field-muted', 'error-bg', 'error-line', 'plate', 'plate-ink'])}
  --color-backdrop: ${a.backdrop};
  --color-nav-backdrop: ${a['nav-backdrop']};

  --color-brand: var(--color-paper);
  --color-surface: var(--color-paper-2);
  --color-line: var(--color-rule);
  --color-label: var(--color-muted);
  --color-gold: var(--color-proof);
  --brand-85: ${a['brand-85']};
  --brand-60: ${a['brand-60']};
  --brand-90: ${a['brand-90']};
  --accent-30: ${a['accent-30']};
  --accent-40: ${a['accent-40']};
  --accent-50: ${a['accent-50']};
  --accent-60: ${a['accent-60']};
  --gold-5: ${a['gold-5']};
  --gold-30: ${a['gold-30']};
  --gold-40: ${a['gold-40']};
  --shadow-card: ${a['shadow-card']};`;
}
const stack = (f, fallback) => `"${f}", ${fallback}`;
const SANS = 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif';
const MONO = 'ui-monospace, SFMono-Regular, Menlo, monospace';
const tokensCss = `/* Generated by scripts/build-brand.mjs from brand.config.mjs. Do not edit; change the config and run \`npm run brand\`. */
/* ${config.name}: blue and black, light by default. ${config.fonts.heading} and ${config.fonts.body}, ${config.fonts.mono} for meta labels. See design.md. */
:root {
  /* Light theme */
${colourBlock(themes.light)}

  --font-display: ${stack(config.fonts.heading, SANS)};
  --font-body: ${stack(config.fonts.body, SANS)};
  --font-outlier: var(--font-body);
  --font-meta: ${stack(config.fonts.mono, MONO)};
  --font-mono: var(--font-meta);

  --text-xs: 0.8125rem;
  --text-sm: 0.9375rem;
  --text-base: 1.0625rem;
  --text-md: 1.375rem;
  --text-lg: 1.75rem;
  --text-xl: 2.375rem;
  --text-2xl: 3.25rem;
  --text-3xl: 4.25rem;
  --text-display-s: clamp(2.25rem, 6vw, 4.5rem);
  --text-display: clamp(3rem, 8.2vw, 7.25rem);
  --measure: 65ch;

  --space-3xs: 0.25rem;
  --space-2xs: 0.5rem;
  --space-xs: 0.75rem;
  --space-sm: 1rem;
  --space-md: 1.5rem;
  --space-lg: 2rem;
  --space-xl: 3.5rem;
  --space-2xl: 5.5rem;
  --space-3xl: 8rem;
  --space-4xl: 11rem;

  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in: cubic-bezier(0.7, 0, 0.84, 0);
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
  --dur-micro: 120ms;
  --dur-short: 220ms;
  --dur-long: 420ms;

  --rule-hair: 1px;
  --rule-fine: 2px;
  --rule-thick: 4px;
  --radius-card: ${r}px;
  --radius-pill: 999px;
  --radius-input: ${r - 2}px;

  --z-base: 1;
  --z-raised: 10;
  --z-dropdown: 100;
  --z-sticky: 200;
  --z-modal: 400;
  --z-toast: 500;
  --z-tooltip: 600;
}

html[data-theme="dark"] {
  /* Dark theme (optional, chosen with the nav toggle) */
${colourBlock(themes.dark)}
}
`;
writeFileSync(root('tokens.css'), tokensCss);

// ---- index.html brand block: fonts, favicon, theme-color ----
const AXES = {
  Inter: 'ital,opsz,wght@0,14..32,300..700;1,14..32,300..700',
  'JetBrains Mono': 'wght@400;500',
};
const families = [...new Set([config.fonts.heading, config.fonts.body, config.fonts.mono])];
const fontHref = `https://fonts.googleapis.com/css2?${families
  .map((f) => `family=${f.replace(/ /g, '+')}:${AXES[f] ?? 'wght@400;500;600;700'}`)
  .join('&')}&display=swap`;
const favicon = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%23${config.brand.slice(1).toLowerCase()}'/%3E%3Ctext x='50%25' y='54%25' text-anchor='middle' font-size='28' font-weight='600' font-family='Arial, sans-serif' fill='%23${themes.light['accent-ink'].slice(1).toLowerCase()}'%3ECK%3C/text%3E%3C/svg%3E`;
const headBlock = `<!-- brand:start (generated by scripts/build-brand.mjs; edit brand.config.mjs) -->
  <link rel="icon" href="${favicon}" />
  <meta name="theme-color" content="${themes.light.paper}" />
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
  <link href="${fontHref}" rel="stylesheet" />
  <!-- brand:end -->`;
const indexPath = root('index.html');
const indexHtml = readFileSync(indexPath, 'utf8');
if (!/<!-- brand:start[\s\S]*?<!-- brand:end -->/.test(indexHtml)) fail('index.html is missing the <!-- brand:start --> ... <!-- brand:end --> block');
const nextIndex = indexHtml.replace(/<!-- brand:start[\s\S]*?<!-- brand:end -->/, () => headBlock);
if (nextIndex !== indexHtml) writeFileSync(indexPath, nextIndex);

// ---- brand-canvas.html ----
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const scoped = tokensCss
  .replace(/^:root \{/m, ':root,\n.pane[data-theme="light"] {')
  .replace(/^html\[data-theme="dark"\] \{/m, 'html[data-theme="dark"],\n.pane[data-theme="dark"] {');

const SWATCHES = [
  ['Page', 'paper'], ['Surface', 'paper-2'], ['Ink', 'ink'], ['Muted', 'muted'],
  ['Rule', 'rule'], ['Accent', 'accent'], ['Block', 'block'], ['Proof', 'proof'],
];
const MORE = [
  ['Chip', 'paper-3'], ['Ink 2', 'ink-2'], ['Rule 2', 'rule-2'], ['Input border', 'input-border'],
  ['Accent soft', 'accent-soft'], ['Focus', 'focus'], ['Error', 'error'], ['Success', 'success'],
];
const swatch = (t, [label, key], small) => `<div class="sw${small ? ' sw--small' : ''}">
        <div class="sw-chip" style="background:${t[key]}"></div>
        <div class="sw-name">${label}<span>--color-${key}</span></div>
        <code>${t[key]}</code><code>${fmtOklch(t[key])}</code>
      </div>`;

const arrow = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';
const trophy = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 4h12v5a6 6 0 0 1-12 0V4Z"/><path d="M6 6H3v1a4 4 0 0 0 4 4M18 6h3v1a4 4 0 0 1-4 4M12 15v4M8 20h8"/></svg>';

const sections = [
  ['Palette', (m) => `<div class="sw-grid">${SWATCHES.map((s) => swatch(themes[m], s)).join('')}</div>
    <div class="sw-grid sw-grid--small">${MORE.map((s) => swatch(themes[m], s, true)).join('')}</div>`],
  ['Contrast', (m) => {
    const rows = checks[m];
    const groups = [...new Set(rows.map((p) => p.group))];
    const bad = rows.filter((p) => !p.pass).length;
    return `<p class="summary ${bad ? 'is-fail' : 'is-pass'}">${rows.length - bad} of ${rows.length} pairs pass. Text pairs: body 7:1, everything else 4.5:1. Non-text (borders, focus): 3:1.</p>
    <table class="ratios"><tbody>${groups.map((g) => `<tr class="grp"><th colspan="4">${g}</th></tr>${rows.filter((p) => p.group === g).map((p) => `<tr>
      <td><span class="aa" style="color:${p.fgHex};background:${p.bgHex}">Aa</span></td>
      <td>${p.label}<small>${p.fgHex} on ${p.bgHex}</small></td>
      <td class="num">${p.ratio.toFixed(2)}:1<small>needs ${p.target}:1</small></td>
      <td class="mark ${p.pass ? 'ok' : 'no'}">${p.pass ? 'PASS' : 'FAIL'}</td></tr>`).join('')}`).join('')}</tbody></table>`;
  }],
  ['Type', () => `<p class="meta-label">Heading, ${esc(config.fonts.heading)}</p>
    <h1>Software built <em>end to end</em></h1>
    <h2>Selected work and <em>case studies</em></h2>
    <h3>Amigos Translate, <em>award winner</em></h3>
    <p class="meta-label spec-gap">Body, ${esc(config.fonts.body)}</p>
    <p class="lede">A lede paragraph sits under a heading and sets the tone for the page.</p>
    <p>Body copy is set at 17 px with a 1.6 line height. It reads plainly: what was built, why it mattered and how it was delivered, without decoration. <a class="text-link" href="#">A text link looks like this</a>.</p>
    <p class="meta-label spec-gap">Meta label, ${esc(config.fonts.mono)}</p>
    <p class="meta-label">2026 · Case study · 12 min read</p>`],
  ['Components', () => `<div class="row-actions">
      <a class="button-link button-link--primary" href="#">View my projects ${arrow}</a>
      <a class="button-link" href="#">Open resume PDF ${arrow}</a>
    </div>
    <div class="tag-list"><span>Next.js</span><span>PostgreSQL</span><span>Multi-tenant</span></div>
    <p><a class="text-link" href="#">Read the case study</a></p>
    <div class="fields">
      <label class="lbl">Input</label>
      <input class="input" value="" placeholder="Your email address" />
      <label class="lbl">Input, focused</label>
      <input class="input is-focus" value="chris@example.com" />
    </div>
    <article class="card">
      <p class="meta-label">2026 · Operations platform</p>
      <h3>Dispatch and matching</h3>
      <p>Mini card on the surface colour with a hairline border and almost no shadow.</p>
      <div class="tag-list"><span>React</span><span>Prisma</span></div>
    </article>
    <p class="proof">${trophy} UTAS Outstanding ICT Individual Project</p>`],
  ['Deep cobalt block', () => `<div class="block">
      <p class="block-eyebrow">${trophy} Award</p>
      <h2>Outstanding <em>ICT project</em></h2>
      <p class="block-lede">The one big colour field on a page, with cream ink on deep blue.</p>
      <dl class="block-facts"><div><dt>Awarded by</dt><dd>University of Tasmania</dd></div><div><dt>Year</dt><dd>2026</dd></div></dl>
      <div class="block-row"><input class="input input--field" placeholder="Your email address" /><a class="button-link button-link--onblock" href="#">Send message ${arrow}</a></div>
    </div>`],
];

const canvasCss = `
html { color-scheme: light; -webkit-font-smoothing: antialiased; }
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
body { background: var(--color-paper); color: var(--color-ink); font-family: var(--font-body); font-size: var(--text-base); line-height: 1.6; }
.top { max-width: 90rem; margin-inline: auto; padding: 3rem 2rem 1.5rem; display: grid; gap: 0.75rem; }
.top h1 { font-size: 2.25rem; line-height: 1.1; letter-spacing: -0.03em; font-weight: 600; }
.top p { color: var(--color-muted); max-width: 70ch; }
.top .cfg { display: flex; flex-wrap: wrap; gap: 0.5rem 1.5rem; margin-top: 0.5rem; }
.top .cfg span { font-family: var(--font-meta); font-size: 0.75rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--color-muted); }
.top .cfg b { color: var(--color-ink); font-weight: 500; }
.notes { font-family: var(--font-meta); font-size: 0.8125rem; color: var(--color-muted); list-style: none; display: grid; gap: 0.25rem; }
.notes li::before { content: "~ "; color: var(--color-accent); }
.wrap { max-width: 90rem; margin-inline: auto; padding: 0 2rem 4rem; display: grid; gap: 2.5rem; }
.rowtitle { display: flex; align-items: baseline; gap: 1rem; padding-bottom: 0.75rem; margin-bottom: 1rem; border-bottom: 1px solid var(--color-rule-2); }
.rowtitle h2 { font-size: 1.5rem; font-weight: 600; letter-spacing: -0.02em; }
.pair { display: grid; grid-template-columns: 1fr 1fr; gap: 1.5rem; align-items: start; }
.pane { min-width: 0; padding: 1.75rem; border: 1px solid var(--color-rule-2); border-radius: 10px; background: var(--color-paper); color: var(--color-ink); display: grid; gap: 1.25rem; }
.pane[data-theme="light"] { color-scheme: light; }
.pane[data-theme="dark"] { color-scheme: dark; }
.pane-label { font-family: var(--font-meta); font-size: 0.75rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--color-muted); }
.pane h1 { font-size: clamp(2rem, 3.2vw, 2.9rem); line-height: 1.04; letter-spacing: -0.035em; font-weight: 600; }
.pane h2 { font-size: 1.9rem; line-height: 1.1; letter-spacing: -0.03em; font-weight: 600; }
.pane h3 { font-size: 1.375rem; line-height: 1.2; letter-spacing: -0.02em; font-weight: 600; }
.pane em { font-style: normal; color: var(--color-accent); }
.pane p { max-width: var(--measure); }
.lede { color: var(--color-ink-2); font-size: 1.375rem; line-height: 1.35; letter-spacing: -0.015em; }
.spec-gap { margin-top: 0.75rem; }
.meta-label { color: var(--color-muted); font-family: var(--font-meta); font-size: 0.75rem; letter-spacing: 0.08em; line-height: 1.4; text-transform: uppercase; }
.text-link { color: var(--color-accent); font-weight: 600; text-decoration: underline; text-decoration-thickness: 1px; text-underline-offset: 0.25em; }
.sw-grid { display: grid; grid-template-columns: repeat(4, minmax(0, 1fr)); gap: 0.75rem; }
.sw-grid--small { grid-template-columns: repeat(4, minmax(0, 1fr)); }
.sw { display: grid; gap: 0.2rem; align-content: start; min-width: 0; }
.sw-chip { height: 4.5rem; border-radius: var(--radius-card); border: 1px solid var(--color-rule-2); }
.sw--small .sw-chip { height: 2.25rem; }
.sw-name { font-weight: 600; font-size: 0.9375rem; margin-top: 0.25rem; display: grid; }
.sw-name span, .sw code { font-family: var(--font-meta); font-size: 0.6875rem; color: var(--color-muted); font-weight: 400; overflow-wrap: anywhere; }
.sw code { color: var(--color-ink-2); }
.summary { font-size: 0.9375rem; padding: 0.6rem 0.9rem; border-radius: var(--radius-input); border: 1px solid; }
.summary.is-pass { border-color: var(--color-success); color: var(--color-success); }
.summary.is-fail { border-color: var(--color-error); color: var(--color-error); }
.ratios { width: 100%; border-collapse: collapse; font-size: 0.875rem; }
.ratios td, .ratios th { padding: 0.4rem 0.5rem; border-bottom: 1px solid var(--color-rule); text-align: left; vertical-align: middle; }
.ratios small { display: block; color: var(--color-muted); font-family: var(--font-meta); font-size: 0.6875rem; }
.ratios .grp th { padding-top: 1rem; font-family: var(--font-meta); font-size: 0.6875rem; letter-spacing: 0.08em; text-transform: uppercase; color: var(--color-muted); font-weight: 500; }
.ratios .num { font-family: var(--font-meta); white-space: nowrap; }
.ratios .mark { font-family: var(--font-meta); font-size: 0.75rem; letter-spacing: 0.08em; font-weight: 500; text-align: right; }
.mark.ok { color: var(--color-success); } .mark.no { color: var(--color-error); }
.aa { display: grid; place-items: center; width: 2.75rem; height: 2rem; border-radius: 6px; border: 1px solid var(--color-rule-2); font-weight: 600; }
.button-link { display: inline-flex; align-items: center; justify-content: center; gap: 0.5rem; min-height: 48px; padding-inline: 1.25rem; border: 2px solid var(--color-ink); border-radius: var(--radius-input); background: transparent; color: var(--color-ink); font: 600 0.9375rem var(--font-body); text-decoration: none; white-space: nowrap; }
.button-link--primary { border-color: var(--color-accent); background: var(--color-accent); color: var(--color-accent-ink); }
.button-link--onblock { border-color: var(--color-paper); background: var(--color-paper); color: var(--color-ink); }
.row-actions { display: flex; flex-wrap: wrap; gap: 0.75rem; }
.tag-list { display: flex; flex-wrap: wrap; gap: 0.5rem; }
.tag-list span { padding: 0.25rem 0.625rem; border-radius: 4px; background: var(--color-paper-3); color: var(--color-ink-2); font-size: 0.8125rem; font-weight: 500; line-height: 1.4; }
.fields { display: grid; gap: 0.4rem; max-width: 24rem; }
.lbl { font-size: 0.875rem; font-weight: 600; }
.input { width: 100%; min-height: 46px; padding: 0.6rem 0.9rem; border: 1px solid var(--color-input-border); border-radius: var(--radius-input); background: var(--color-paper); color: var(--color-ink); font: inherit; }
.input::placeholder { color: var(--color-muted); opacity: 1; }
.input.is-focus { border-color: var(--color-focus); outline: 2px solid var(--color-focus); outline-offset: 3px; }
.input--field { background: var(--color-field); color: var(--color-field-ink); border-color: transparent; }
.input--field::placeholder { color: var(--color-field-muted); }
.card { display: grid; gap: 0.5rem; padding: 1.25rem; border: 1px solid var(--color-rule-2); border-radius: var(--radius-card); background: var(--color-paper-2); box-shadow: var(--shadow-card); }
.proof { display: inline-flex; align-items: center; gap: 0.5rem; color: var(--color-proof); font-weight: 600; font-size: 0.9375rem; }
.block { padding: 2.25rem 2rem; border-radius: var(--radius-card); background: var(--color-block); color: var(--color-block-ink); display: grid; gap: 1.25rem; }
.block h2 { color: var(--color-block-ink); font-size: clamp(2.25rem, 4vw, 3.5rem); line-height: 1; letter-spacing: -0.04em; font-weight: 500; }
.block h2 em { color: var(--color-block-proof); }
.block-eyebrow { display: flex; align-items: center; gap: 0.5rem; color: var(--color-block-proof); font-weight: 600; font-size: 0.9375rem; }
.block-lede { color: var(--color-block-muted); font-size: 1.25rem; line-height: 1.4; max-width: 38ch; }
.block-facts { display: grid; }
.block-facts > div { display: grid; gap: 0.2rem; padding-block: 0.75rem; border-top: 1px solid var(--color-block-line); }
.block-facts dt { color: var(--color-block-proof); font-family: var(--font-meta); font-size: 0.75rem; letter-spacing: 0.08em; text-transform: uppercase; }
.block-facts dd { margin: 0; }
.block-row { display: flex; flex-wrap: wrap; gap: 0.75rem; }
.block-row .input { flex: 1 1 12rem; }
@media (max-width: 62rem) { .pair { grid-template-columns: 1fr; } }
`;

const canvas = `<!DOCTYPE html>
<html lang="en-AU" data-theme="light">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="robots" content="noindex" />
<title>Brand canvas | ${esc(config.name)}</title>
<!-- Generated by scripts/build-brand.mjs. Local tool: it is not copied into _site. Fonts load from Google; the system stack is the fallback. -->
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="${fontHref}" rel="stylesheet" />
<style>
/* tokens.css, inlined, with the two theme selectors scoped so both themes show side by side */
${scoped}
${canvasCss}
</style>
</head>
<body>
<header class="top">
  <p class="meta-label">Brand canvas</p>
  <h1>${esc(config.name)}: blue and black</h1>
  <p>Both themes below use the real generated tokens. Agree the colours here before any page is restyled. Edit <b>brand.config.mjs</b>, run <b>npm run brand</b>, then reload this page.</p>
  <div class="cfg">
    <span>Brand <b>${config.brand.toUpperCase()}</b></span>
    <span>Dark accent <b>${themes.dark.accent}</b></span>
    <span>Proof <b>${themes.light.proof} / ${themes.dark.proof}</b></span>
    <span>Neutrals <b>hue ${NH}, chroma ${NC}</b></span>
    <span>Fonts <b>${esc(config.fonts.heading)}, ${esc(config.fonts.mono)}</b></span>
    <span>Radius <b>${r} px</b></span>
  </div>
  ${notes.length ? `<ul class="notes">${notes.map((n) => `<li>${esc(n)}</li>`).join('')}</ul>` : ''}
</header>
<main class="wrap">
${sections.map(([title, render]) => `<section>
  <div class="rowtitle"><h2>${title}</h2></div>
  <div class="pair">
    ${['light', 'dark'].map((m) => `<div class="pane" data-theme="${m}"><p class="pane-label">${m}${m === 'light' ? ' (default)' : ' (optional)'}</p>${render(m)}</div>`).join('\n    ')}
  </div>
</section>`).join('\n')}
</main>
</body>
</html>
`;
writeFileSync(root('brand-canvas.html'), canvas);

const passCount = checks.light.length + checks.dark.length;
console.log(`brand: ${passCount} contrast pairs pass in both themes`);
console.log(`brand: accent ${themes.light.accent} light, ${themes.dark.accent} dark; proof ${themes.light.proof} light, ${themes.dark.proof} dark`);
console.log('brand: wrote tokens.css, brand-canvas.html and the index.html brand block');
