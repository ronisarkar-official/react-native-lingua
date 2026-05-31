/**
 * Lingua Design System — Typography Tokens
 *
 * Font family: Poppins (Regular 400, Medium 500, SemiBold 600, Bold 700)
 *
 * These values mirror the CSS theme defined in global.css.
 * Use these when you need typography values in JS/TS (e.g., dynamic text styles).
 * For NativeWind usage, prefer the Tailwind class names (e.g. `text-h1`, `font-poppins-bold`).
 */

// ─── Font Families ──────────────────────────────────────────────────────────

export const FONT_FAMILY = {
  regular: "Poppins-Regular",
  medium: "Poppins-Medium",
  semiBold: "Poppins-SemiBold",
  bold: "Poppins-Bold",
} as const;

// ─── Typography Scale ───────────────────────────────────────────────────────

export const TYPOGRAPHY = {
  h1: {
    fontSize: 32,
    lineHeight: 32 * 1.2, // 38.4
    fontFamily: FONT_FAMILY.bold,
    label: "Page / Screen Title",
  },
  h2: {
    fontSize: 24,
    lineHeight: 24 * 1.3, // 31.2
    fontFamily: FONT_FAMILY.semiBold,
    label: "Section Title",
  },
  h3: {
    fontSize: 20,
    lineHeight: 20 * 1.3, // 26
    fontFamily: FONT_FAMILY.semiBold,
    label: "Card / Module Title",
  },
  h4: {
    fontSize: 16,
    lineHeight: 16 * 1.4, // 22.4
    fontFamily: FONT_FAMILY.medium,
    label: "Subheading",
  },
  bodyLarge: {
    fontSize: 16,
    lineHeight: 16 * 1.6, // 25.6
    fontFamily: FONT_FAMILY.regular,
    label: "Important content",
  },
  bodyMedium: {
    fontSize: 14,
    lineHeight: 14 * 1.6, // 22.4
    fontFamily: FONT_FAMILY.regular,
    label: "Body text",
  },
  bodySmall: {
    fontSize: 13,
    lineHeight: 13 * 1.6, // 20.8
    fontFamily: FONT_FAMILY.regular,
    label: "Supporting text",
  },
  caption: {
    fontSize: 11,
    lineHeight: 11 * 1.4, // 15.4
    fontFamily: FONT_FAMILY.regular,
    label: "Labels, meta text",
  },
} as const;
