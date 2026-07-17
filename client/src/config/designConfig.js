/**
 * ============================================================
 *  DESIGN CONFIGURATION - single source of truth for the UI
 * ============================================================
 *
 * Change a value here and it updates everywhere:
 *   - Tailwind utility colours   (via CSS variables, see index.css)
 *   - Material UI components      (via theme/muiTheme.js)
 *   - Plain CSS / inline styles    (via var(--...) )
 *
 * This is the file to edit to re-brand the whole application.
 */

const designConfig = {
  // ---- Typography ----------------------------------------------------
  font: {
    family: "'Inter', system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
    heading: "'Inter', system-ui, -apple-system, Segoe UI, Roboto, sans-serif",
    size: {
      xs: "0.75rem",   // 12px
      sm: "0.875rem",  // 14px
      base: "1rem",    // 16px
      lg: "1.125rem",  // 18px
      xl: "1.375rem",  // 22px
      "2xl": "1.75rem",// 28px
      "3xl": "2.25rem",// 36px
      "4xl": "3rem",   // 48px
    },
    weight: { normal: 400, medium: 500, semibold: 600, bold: 700 },
  },

  // ---- Colours -------------------------------------------------------
  colors: {
    primary: "#4F46E5",       // indigo - main brand colour
    primaryDark: "#4338CA",
    secondary: "#14B8A6",     // teal - accent
    secondaryDark: "#0F9488",

    background: "#F6F7FB",     // page background
    surface: "#FFFFFF",        // cards / panels
    surfaceMuted: "#F1F3F9",

    text: "#0F172A",           // headings / body
    textMuted: "#64748B",      // secondary text
    border: "#E5E8F0",

    success: "#22C55E",
    danger: "#EF4444",
    warning: "#F59E0B",
    info: "#3B82F6",

    riskHigh: "#EF4444",       // High Risk result
    riskLow: "#22C55E",        // Low Risk result
  },

  // ---- Gradients (premium accents) ----------------------------------
  gradients: {
    brand: "linear-gradient(135deg, #4F46E5 0%, #14B8A6 100%)",
    brandSoft: "linear-gradient(135deg, rgba(79,70,229,0.12) 0%, rgba(20,184,166,0.12) 100%)",
    surface: "linear-gradient(180deg, #FFFFFF 0%, #F6F7FB 100%)",
  },

  // ---- Shape ---------------------------------------------------------
  radius: {
    sm: "0.5rem",
    md: "0.875rem",
    lg: "1.25rem",
    xl: "1.75rem",
    full: "9999px",
  },

  // ---- Elevation -----------------------------------------------------
  shadow: {
    sm: "0 1px 2px rgba(15,23,42,0.06)",
    md: "0 8px 24px rgba(15,23,42,0.08)",
    lg: "0 20px 45px rgba(15,23,42,0.12)",
    glow: "0 10px 30px rgba(79,70,229,0.35)",
  },

  // ---- Motion --------------------------------------------------------
  transition: {
    fast: "150ms ease",
    base: "250ms cubic-bezier(0.4, 0, 0.2, 1)",
    slow: "400ms cubic-bezier(0.4, 0, 0.2, 1)",
  },
};

export default designConfig;
