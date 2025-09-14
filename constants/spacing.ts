// Spacing scale (based on 4px grid)
export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  '3xl': 32,
  '4xl': 40,
  '5xl': 48,
  '6xl': 64,
  '7xl': 80,
  '8xl': 96,
};

// Border radius scale
export const BorderRadius = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  '2xl': 20,
  '3xl': 24,
  full: 9999,
};

// Component-specific spacing
export const ComponentSpacing = {
  // Card padding
  cardPadding: Spacing['2xl'],
  cardPaddingSmall: Spacing.lg,
  
  // Button padding
  buttonPaddingVertical: Spacing.md,
  buttonPaddingHorizontal: Spacing['2xl'],
  buttonPaddingSmall: {
    vertical: Spacing.sm,
    horizontal: Spacing.lg,
  },
  
  // Input padding
  inputPaddingVertical: Spacing.md,
  inputPaddingHorizontal: Spacing.lg,
  
  // Screen padding
  screenPadding: Spacing['2xl'],
  screenPaddingSmall: Spacing.lg,
  
  // Section spacing
  sectionSpacing: Spacing['4xl'],
  sectionSpacingSmall: Spacing['2xl'],
  
  // Grid gaps
  gridGap: Spacing.lg,
  gridGapSmall: Spacing.md,
  gridGapLarge: Spacing['2xl'],
};
