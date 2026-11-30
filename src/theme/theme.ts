export const theme = {
  colors: {
    primary: '#5B4B8A',
    background: '#FFFFFF',
    surface: '#F3F0F8',
    text: '#222222',
    textMuted: '#6B6B6B',
    error: '#C0392B',
    border: '#E0DCEB',
  },
  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
  },
  radius: {
    sm: 6,
    md: 12,
  },
  typography: {
    title: {
      fontSize: 22,
      fontWeight: '700' as const,
    },
    body: {
      fontSize: 16,
    },
    caption: {
      fontSize: 13,
    },
  },
  touchTarget: 48,
};

export type Theme = typeof theme;
