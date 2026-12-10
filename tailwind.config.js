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
  // Render-style light: white surfaces, neutral greys, violet accent.
  // ink-850/900 = card & glass (white), ink-800/700 = hover tints, ink-950 = near-black chips
  ink: { 700: '#efeaf8', 800: '#f6f4fa', 850: '#ffffff', 900: '#ffffff', 950: '#0b0a10' },
  // "gold" is the app's accent token name; it now holds the violet accent scale.
  gold: {
    50: '#f7f1ff', 100: '#efe2ff', 200: '#dcc3ff', 300: '#c096ff', 400: '#a35dff',
    500: '#8a05ff', 600: '#7400dc', 700: '#5f00b5', 800: '#4b008f', 900: '#3a006e', 950: '#230045',
  },
  stone: pick(base.zinc),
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
  ink: { 700: '#24222c', 800: '#1a1920', 850: '#131217', 900: '#0e0d12', 950: '#060609' },
  gold: {
    50: '#160e26', 100: '#1f1338', 200: '#32205c', 300: '#b88aff', 400: '#a066ff',
    500: '#8a05ff', 600: '#ad7aff', 700: '#c4a0ff', 800: '#dbc6ff', 900: '#efe6ff', 950: '#faf7ff',
  },
  stone: full({
    50: '#111114', 100: '#18181c', 200: '#26262c', 300: '#3a3a42', 400: '#71717a',
    500: '#a1a1aa', 600: '#babac3', 700: '#d4d4d8', 800: '#e4e4e7', 900: '#f4f4f5', 950: '#fafafa',
  }),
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
    extend: {
      colors,
      boxShadow: {
        gold: '0 10px 40px -12px rgba(138, 5, 255, 0.35)',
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
