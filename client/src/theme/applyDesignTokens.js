import designConfig from "../config/designConfig";

/**
 * Reads the design config and writes matching CSS variables onto :root.
 * Called once in main.jsx BEFORE React renders, so there is no flash.
 *
 * These variables are consumed by index.css (Tailwind @theme + base styles).
 */
export default function applyDesignTokens() {
  const root = document.documentElement;
  const set = (name, value) => root.style.setProperty(name, value);
  const c = designConfig;

  // Fonts
  set("--font-base", c.font.family);
  set("--font-heading", c.font.heading);

  // Colours
  Object.entries(c.colors).forEach(([key, value]) => set(`--c-${kebab(key)}`, value));

  // Gradients
  set("--gradient-brand", c.gradients.brand);
  set("--gradient-brand-soft", c.gradients.brandSoft);
  set("--gradient-surface", c.gradients.surface);

  // Radius
  Object.entries(c.radius).forEach(([key, value]) => set(`--radius-${key}`, value));

  // Shadows
  Object.entries(c.shadow).forEach(([key, value]) => set(`--shadow-${key}`, value));

  // Motion
  Object.entries(c.transition).forEach(([key, value]) => set(`--transition-${key}`, value));
}

// camelCase -> kebab-case (primaryDark -> primary-dark)
function kebab(str) {
  return str.replace(/[A-Z]/g, (m) => `-${m.toLowerCase()}`);
}
