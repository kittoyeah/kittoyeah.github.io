// The ONE file the brand lives in. After editing, run `npm run brand`, then open brand-canvas.html.
// Plain values only, so Node can import it without a build step.

export default {
  // Name shown on the canvas page.
  name: 'Chris Kittichod',

  // Brand blue as a six-digit hex. Used as is in light mode (the default theme); the optional dark mode derives a lifted tint from it.
  brand: '#2358C8',

  // Tint of every grey: hue in degrees (258 leans cool blue) and the base chroma (0 is pure grey).
  neutrals: { hue: 258, chroma: 0.012 },

  // Text colour in light mode, as OKLCH lightness and chroma (hue comes from the neutrals).
  ink: { lightness: 0.19, chroma: 0.018 },

  // Gold, used only for awards and proof. Six-digit hex for light mode; dark mode lifts it.
  proof: '#7A5900',

  // Google Fonts family names: headings, body text, and small uppercase meta labels.
  fonts: { heading: 'Inter', body: 'Inter', mono: 'JetBrains Mono' },

  // Corner radius in px for cards (inputs get 2 px less). Keep it between 6 and 10.
  radius: 8,
};
