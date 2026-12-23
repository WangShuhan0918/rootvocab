export const colors = {
  ink: '#4A4438',
  primary: '#9A7A37',
  primaryStrong: '#695527',
  primarySoft: '#F4EBCB',
  lime: '#D9C15B',
  limeSoft: '#FBF3CE',
  coral: '#C19849',
  coralSoft: '#F7EDCF',
  green: '#6E8061',
  greenSoft: '#EDF3E7',
  yellow: '#D9C15B',
  yellowSoft: '#FBF3CE',
  background: '#F7F4EC',
  surface: '#FFFDF7',
  surfaceSubtle: '#FBF8F1',
  border: '#DED7C6',
  borderStrong: '#CCC4AF',
  text: '#4A4438',
  muted: '#747061',
  mutedLight: '#9B967F',
  destructive: '#A85D4C',
  destructiveSoft: '#F7ECE7',
} as const;

export const radii = {
  sm: 10,
  md: 14,
  lg: 20,
  xl: 26,
  pill: 999,
} as const;

export const shadows = {
  card: {
    shadowColor: '#5A4A3F',
    shadowOpacity: 0.07,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 3,
  },
  floating: {
    shadowColor: '#5A4A3F',
    shadowOpacity: 0.16,
    shadowRadius: 22,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },
} as const;
