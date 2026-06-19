export const Colors = {
  primary: '#1E3EF0',
  primaryDark: '#1129B8',
  primaryLight: '#E8EBFD',
  secondary: '#FF6B6B',
  success: '#2ECC71',
  warning: '#F39C12',
  danger: '#E74C3C',
  info: '#3498DB',

  background: '#F5F6FA',
  surface: '#FFFFFF',
  surfaceLight: '#F0F1F6',
  card: '#FFFFFF',
  cardBorder: '#E8EAEF',

  text: '#1E2229',
  textSecondary: '#656A75',
  textMuted: '#8E94A3',

  white: '#FFFFFF',
  black: '#000000',

  gradientStart: '#1E3EF0',
  gradientEnd: '#3F62FF',

  // App-specific
  driver: {
    primary: '#1E3EF0',
    accent: '#00D4AA',
    gradient: ['#1E3EF0', '#3F62FF'],
  },

  shipper: {
    primary: '#1E3EF0',
    accent: '#3498DB',
    gradient: ['#1E3EF0', '#3F62FF'],
  },
};

export const Fonts = {
  sizes: {
    xs: 10,
    sm: 12,
    base: 14,
    md: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 28,
    '4xl': 32,
  },
  weights: {
    regular: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
    extrabold: '800' as const,
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  base: 16,
  lg: 20,
  xl: 24,
  '2xl': 32,
  '3xl': 40,
  '4xl': 48,
};

export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  '2xl': 24,
  full: 999,
};

export const Shadow = {
  sm: {
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 3,
  },
  md: {
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },
  lg: {
    shadowColor: '#6C63FF',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
};
