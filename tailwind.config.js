/** @type {import('tailwindcss').Config} */
// Light + dark Render-style theme (neutral surfaces, violet accent) driven by CSS variables.
// Every colour used by the UI (stone, gold, amber, green, red, ...) resolves to
// `rgb(var(--c-<name>-<shade>) / alpha)`; the variable sets live under :root (light) and
// [data-theme="dark"] (dark), so the whole app switches themes without touching class names.
const plugin = require('tailwindcss/plugin');
const base = require('tailwindcss/colors');

const SHADES = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 950];

const pick = (c) => Object.fromEntries(SHADES.map((s) => [s, c[s]]));
/** Fill missing shades (e.g. 950) from the nearest defined one. */
const full = (c) => {
  const out = {};
  let last;
  for (const s of SHADES) {
    if (c[s]) last = c[s];
    out[s] = c[s] ?? last;
  }
  return out;
};

const LIGHT = {
  // Render-style light: pure neutral greys (Render's gray scale), white surfaces, purple accent.
  // ink-850/900 = card & glass (white), ink-800/700 = hover tints, ink-950 = near-black chips
  ink: { 700: '#f0f0f0', 800: '#fafafa', 850: '#ffffff', 900: '#ffffff', 950: '#0d0d0d' },
  // "gold" is the app's accent token name; it holds Render's purple scale (500 = #8a05ff).
  gold: {
    50: '#f4f0ff', 100: '#e7dbff', 200: '#d1b8ff', 300: '#c29eff', 400: '#aa77fd',
    500: '#8a05ff', 600: '#7a04e2', 700: '#5c00b0', 800: '#48008c', 900: '#2a0052', 950: '#1c0037',
  },
  stone: {
    50: '#fafafa', 100: '#f0f0f0', 200: '#e3e3e3', 300: '#c7c7c7', 400: '#8f8f8f',
    500: '#6b6b6b', 600: '#4d4d4d', 700: '#272727', 800: '#141414', 900: '#0d0d0d', 950: '#000000',
  },
  amber: pick(base.amber),
  green: pick(base.green),
  red: pick(base.red),
  rose: pick(base.rose),
  blue: pick(base.blue),
  purple: pick(base.purple),
  sky: pick(base.sky),
  cyan: pick(base.cyan),
};

// Dark theme: the same scales inverted (50 = deepest surface, 900 = lightest text).
const DARK = {
  ink: { 700: '#272727', 800: '#1a1a1a', 850: '#141414', 900: '#0d0d0d', 950: '#000000' },
  gold: {
    50: '#1c0037', 100: '#2a0052', 200: '#48008c', 300: '#c29eff', 400: '#aa77fd',
    500: '#8a05ff', 600: '#aa77fd', 700: '#c29eff', 800: '#d1b8ff', 900: '#e7dbff', 950: '#f4f0ff',
  },
  stone: {
    50: '#141414', 100: '#1a1a1a', 200: '#272727', 300: '#3a3a3a', 400: '#6b6b6b',
    500: '#8f8f8f', 600: '#b3b3b3', 700: '#c7c7c7', 800: '#e3e3e3', 900: '#f0f0f0', 950: '#ffffff',
  },
  amber: full({
    50: '#2a1d05', 100: '#3a2808', 200: '#5c4210', 300: '#b8801a', 400: '#fbbf24',
    500: '#f59e0b', 600: '#fbbf24', 700: '#fcd34d', 800: '#fde68a', 900: '#fef3c7', 950: '#2a1c04',
  }),
  green: full({
    50: '#0c2415', 100: '#12351f', 200: '#1d5a35', 300: '#34d399', 400: '#4ade80',
    500: '#22c55e', 600: '#4ade80', 700: '#86efac', 800: '#bbf7d0', 900: '#dcfce7',
  }),
  red: full({
    50: '#2a0f10', 100: '#3b1416', 200: '#6b2226', 300: '#f87171', 400: '#f87171',
    500: '#ef4444', 600: '#ef4444', 700: '#f87171', 800: '#fecaca', 900: '#fee2e2',
  }),
  rose: full({
    50: '#2a0f16', 100: '#3b1420', 200: '#6b2238', 300: '#fb7185', 400: '#fb7185',
    500: '#f43f5e', 600: '#fb7185', 700: '#fda4af', 800: '#fecdd3', 900: '#ffe4e6',
  }),
  blue: full({
    50: '#0c1a2e', 100: '#112742', 200: '#1c4270', 300: '#60a5fa', 400: '#60a5fa',
    500: '#3b82f6', 600: '#60a5fa', 700: '#93c5fd', 800: '#bfdbfe', 900: '#dbeafe',
  }),
  purple: full({
    50: '#1d0f2e', 100: '#2a1642', 200: '#46257a', 300: '#c084fc', 400: '#c084fc',
    500: '#a855f7', 600: '#c084fc', 700: '#d8b4fe', 800: '#e9d5ff', 900: '#f3e8ff',
  }),
  sky: full({
    50: '#0a1c26', 100: '#0f2c3c', 200: '#1a4a63', 300: '#7dd3fc', 400: '#38bdf8',
    500: '#0ea5e9', 600: '#38bdf8', 700: '#7dd3fc', 800: '#bae6fd', 900: '#e0f2fe',
  }),
  cyan: full({
    50: '#0a2226', 100: '#0f3239', 200: '#1a5560', 300: '#67e8f9', 400: '#22d3ee',
    500: '#06b6d4', 600: '#22d3ee', 700: '#67e8f9', 800: '#a5f3fc', 900: '#cffafe',
  }),
};

const rgb = (hex) => {
  const h = hex.replace('#', '');
  const n = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  return `${parseInt(n.slice(0, 2), 16)} ${parseInt(n.slice(2, 4), 16)} ${parseInt(n.slice(4, 6), 16)}`;
};

const toVars = (theme) => {
  const vars = {};
  for (const [name, shades] of Object.entries(theme)) {
    for (const [shade, hex] of Object.entries(shades)) vars[`--c-${name}-${shade}`] = rgb(hex);
  }
  return vars;
};

const colors = {};
for (const [name, shades] of Object.entries(LIGHT)) {
  colors[name] = Object.fromEntries(
    Object.keys(shades).map((s) => [s, `rgb(var(--c-${name}-${s}) / <alpha-value>)`]),
  );
}

module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    // Render-style geometry: near-square corners, flat surfaces, medium-weight type.
    borderRadius: {
      none: '0', sm: '2px', DEFAULT: '2px', md: '3px', lg: '4px', xl: '4px', '2xl': '6px', '3xl': '8px', full: '9999px',
    },
    boxShadow: {
      sm: 'none', DEFAULT: 'none', md: 'none', lg: 'none',
      xl: '0 8px 24px -12px rgb(0 0 0 / 0.18)',
      '2xl': '0 16px 48px -16px rgb(0 0 0 / 0.28)',
      inner: 'none', none: 'none',
      gold: 'none',
    },
    extend: {
      colors,
      fontWeight: { extrabold: '600', black: '600' },
      fontFamily: {
        mono: ['var(--font-mono)', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
    },
  },
  plugins: [
    plugin(({ addBase }) => {
      addBase({
        ':root': toVars(LIGHT),
        '[data-theme="dark"]': toVars(DARK),
      });
    }),
  ],
};
