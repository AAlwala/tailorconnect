export const colors = {
  primary: "#D97706",
  primaryDeep: "#B45309",
  primarySoft: "#FDE9C9",
  accent: "#9F1239",
  accentSoft: "#FCE7F0",
  gold: "#C9A961",
  goldSoft: "#F5E6BE",
  bg: "#FFF8E7",
  surface: "#FFFFFF",
  surfaceAlt: "#FFF0DC",
  text: "#2D1B14",
  textMuted: "#8B6E55",
  textSoft: "#B49B82",
  border: "#F3E0BE",
  success: "#16A34A",
  warning: "#EAB308",
  error: "#DC2626",
  shadow: "#7C2D12",
};

export const fonts = {
  heading: "PlayfairDisplay_700Bold",
  headingRegular: "PlayfairDisplay_400Regular",
  body: "Inter_400Regular",
  bodyMedium: "Inter_500Medium",
  bodyBold: "Inter_700Bold",
};

export const radii = {
  sm: 8,
  md: 14,
  lg: 20,
  xl: 28,
  pill: 999,
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 14,
  lg: 20,
  xl: 28,
  xxl: 40,
};

export const shadow = {
  card: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  raised: {
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 18,
    elevation: 6,
  },
};

export function formatINR(value: number | undefined | null): string {
  if (value == null || isNaN(value as number)) return "—";
  return "₹" + (value as number).toLocaleString("en-IN");
}
