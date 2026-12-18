// All app colors. Change a color here and it changes everywhere.
export const colors = {
  // Greens
  primary: "#3E7556",
  primaryDark: "#30504F",
  primaryLight: "#4A976B",
  accent: "#7ECAA3",
  highlight: "#D4E157",

  // Backgrounds
  backgroundLight: "#FFFFFF",
  backgroundDark: "#10282A",
  surfaceLight: "#F3F8F5",
  surfaceDark: "#1C3A36",
  muted: "#657376",
  overlay: "rgba(0, 0, 0, 0.5)",
  glass: "rgba(255, 255, 255, 0.12)", // A lighter box on a green card

  // Text
  textOnPrimary: "#FFFFFF",
  textLight: "#CDE2D9",
  textDark: "#1F2D2A",
  textMutedDark: "#9DB8AE",

  // Lines and errors
  borderLight: "#DCE7E1",
  borderDark: "#2C4D48",
  errorLight: "#B3372B",
  errorDark: "#F2A097",
} as const;

// Colors that differ between light and dark mode
export const themes = {
  light: {
    background: colors.backgroundLight,
    surface: colors.surfaceLight,
    border: colors.borderLight,
    text: colors.textDark,
    textMuted: colors.muted,
    title: colors.primary,
    error: colors.errorLight,
  },
  dark: {
    background: colors.backgroundDark,
    surface: colors.surfaceDark,
    border: colors.borderDark,
    text: colors.textLight,
    textMuted: colors.textMutedDark,
    title: colors.accent,
    error: colors.errorDark,
  },
} as const;
