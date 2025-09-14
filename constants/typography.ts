import { Platform } from 'react-native';

// Font families
export const Fonts = {
  inter: Platform.select({
    ios: 'Inter',
    android: 'Inter-Regular',
    default: 'System',
  }),
  poppins: Platform.select({
    ios: 'Poppins',
    android: 'Poppins-Regular',
    default: 'System',
  }),
};

// Typography scale
export const Typography = {
  // Headings
  h1: {
    fontFamily: Fonts.poppins,
    fontSize: 32,
    fontWeight: '700' as const,
    lineHeight: 40,
    letterSpacing: -0.5,
  },
  h2: {
    fontFamily: Fonts.poppins,
    fontSize: 28,
    fontWeight: '600' as const,
    lineHeight: 36,
    letterSpacing: -0.3,
  },
  h3: {
    fontFamily: Fonts.poppins,
    fontSize: 24,
    fontWeight: '600' as const,
    lineHeight: 32,
    letterSpacing: -0.2,
  },
  h4: {
    fontFamily: Fonts.poppins,
    fontSize: 20,
    fontWeight: '600' as const,
    lineHeight: 28,
  },
  h5: {
    fontFamily: Fonts.poppins,
    fontSize: 18,
    fontWeight: '600' as const,
    lineHeight: 24,
  },
  h6: {
    fontFamily: Fonts.poppins,
    fontSize: 16,
    fontWeight: '600' as const,
    lineHeight: 22,
  },
  
  // Body text
  body1: {
    fontFamily: Fonts.inter,
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
  },
  body2: {
    fontFamily: Fonts.inter,
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 20,
  },
  
  // Small text
  caption: {
    fontFamily: Fonts.inter,
    fontSize: 12,
    fontWeight: '400' as const,
    lineHeight: 16,
  },
  overline: {
    fontFamily: Fonts.inter,
    fontSize: 10,
    fontWeight: '500' as const,
    lineHeight: 14,
    letterSpacing: 1.5,
    textTransform: 'uppercase' as const,
  },
  
  // Button text
  button: {
    fontFamily: Fonts.inter,
    fontSize: 16,
    fontWeight: '600' as const,
    lineHeight: 20,
    letterSpacing: 0.5,
  },
  buttonSmall: {
    fontFamily: Fonts.inter,
    fontSize: 14,
    fontWeight: '600' as const,
    lineHeight: 18,
    letterSpacing: 0.3,
  },
  
  // Label text
  label: {
    fontFamily: Fonts.inter,
    fontSize: 14,
    fontWeight: '500' as const,
    lineHeight: 18,
  },
  
  // Input text
  input: {
    fontFamily: Fonts.inter,
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 20,
  },
};
