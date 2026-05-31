/**
 * Lingua Design System — Color Tokens
 *
 * These values mirror the CSS custom properties defined in global.css.
 * Use these when you need colors in JS/TS (StatusBar, dynamic styles, SVGs, etc.).
 * For NativeWind usage, prefer the Tailwind class names (e.g. `bg-lingua-purple`).
 */

// ─── Primary ────────────────────────────────────────────────────────────────

export const PRIMARY = {
  linguaPurple: "#6C4EF5",
  linguaDeepPurple: "#5B3BF6",
  linguaBlue: "#4D8BFF",
  linguaGreen: "#21C16B",
} as const;

// ─── Semantic ───────────────────────────────────────────────────────────────

export const SEMANTIC = {
  success: "#21C16B",
  warning: "#FFC800",
  streak: "#FF8A00",
  error: "#FF4D4F",
  info: "#4D8BFF",
} as const;

// ─── Neutrals ───────────────────────────────────────────────────────────────

export const NEUTRALS = {
  textPrimary: "#0D132B",
  textSecondary: "#6B7280",
  border: "#E5E7EB",
  surface: "#F6F7FB",
  background: "#FFFFFF",
} as const;

// ─── Flat export for convenience ────────────────────────────────────────────

export const Colors = {
  ...PRIMARY,
  ...SEMANTIC,
  ...NEUTRALS,
} as const;
