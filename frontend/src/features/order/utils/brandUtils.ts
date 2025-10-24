import { useBrandColors } from "../context/BrandContext";

/**
 * Utility functions for dynamic brand styling
 */
export function useBrandStyles() {
  const brandColors = useBrandColors();

  return {
    // Primary color utilities
    primaryButton: {
      backgroundColor: brandColors.primary,
      borderColor: brandColors.primary,
      "&:hover": {
        backgroundColor: `${brandColors.primary}dd`,
      },
    },

    primaryText: brandColors.primaryText,
    primaryBg: brandColors.primaryBg,
    primaryBorder: brandColors.primaryBorder,
    primaryBgLight: brandColors.primaryBgLight,

    // Accent color utilities
    accentButton: {
      backgroundColor: brandColors.accent,
      borderColor: brandColors.accent,
      "&:hover": {
        backgroundColor: `${brandColors.accent}dd`,
      },
    },

    accentText: brandColors.accentText,
    accentBg: brandColors.accentBg,
    accentBorder: brandColors.accentBorder,
    accentBgLight: brandColors.accentBgLight,

    // Utility functions
    getSelectedStyle: (isSelected: boolean, useAccent = false) => {
      if (!isSelected) return {};

      const color = useAccent ? brandColors.accent : brandColors.primary;
      return {
        borderColor: color,
        backgroundColor: `${color}20`,
        boxShadow: `0 0 0 2px ${color}33`,
      };
    },

    getTextStyle: (isSelected: boolean, useAccent = false) => {
      if (!isSelected) return { color: "#1f2937" };

      return useAccent ? brandColors.accentText : brandColors.primaryText;
    },

    getCheckIconBg: (useAccent = false) => {
      return useAccent ? brandColors.accentBg : brandColors.primaryBg;
    },

    // Gradient backgrounds
    primaryGradient: {
      backgroundImage: `linear-gradient(to right, ${brandColors.primary}15, ${brandColors.accent}15)`,
    },

    accentGradient: {
      backgroundImage: `linear-gradient(to right, ${brandColors.accent}15, ${brandColors.primary}15)`,
    },
  };
}

/**
 * Common color combinations for different UI states
 */
export const BRAND_VARIANTS = {
  PRIMARY: "primary",
  ACCENT: "accent",
  SUCCESS: "success", // Will use accent color
  WARNING: "warning", // Will use a warning color
  DANGER: "danger", // Will use a danger color
} as const;

export type BrandVariant = (typeof BRAND_VARIANTS)[keyof typeof BRAND_VARIANTS];
