export const colors = {
  background: '#ffffff',
  surface: '#ffffff',
  surfaceMuted: '#fafafa',
  border: '#e4e4e7',
  textPrimary: '#18181b',
  textSecondary: '#71717a',
  textTertiary: '#a1a1aa',
  danger: '#ef4444',
  primary: '#18181b',
  primaryHover: '#27272a',
} as const;

export const typography = {
  fontSans: 'Inter, system-ui, -apple-system, Segoe UI, sans-serif',
  sizes: {
    xs: 11,
    sm: 12,
    md: 14,
    lg: 16,
    xl: 20,
    '2xl': 24,
  },
  weights: {
    regular: '400',
    medium: '500',
    semibold: '600',
  },
} as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
} as const;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
} as const;

export const shadow = {
  soft: '0 10px 30px rgba(24, 24, 27, 0.10)',
  button: '0 10px 20px rgba(24, 24, 27, 0.20)',
} as const;

export const designTokens = {
  colors,
  typography,
  spacing,
  radius,
  shadow,
} as const;

export type DesignTokens = typeof designTokens;
