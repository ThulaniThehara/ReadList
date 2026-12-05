// Single source of truth for the design: colours, spacing, typography, sizes and shadows.
export const theme = {
  colors: {
    primary: '#5B4B8A',
    primaryDark: '#443669',
    primarySoft: '#EAE5F5',
    onPrimary: '#FFFFFF',
    background: '#F8F6FC',
    card: '#FFFFFF',
    surface: '#F3F0F8',
    text: '#1F1B2D',
    textMuted: '#6B6580',
    error: '#C0392B',
    favourite: '#E0446A',
    border: '#E0DCEB',
    transparent: 'transparent',
  },
  spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
  radius: { sm: 6, md: 12, lg: 20, pill: 999 },
  typography: {
    display: { fontSize: 28, fontWeight: '800' as const },
    title: { fontSize: 22, fontWeight: '700' as const },
    subtitle: { fontSize: 18, fontWeight: '600' as const },
    body: { fontSize: 16 },
    label: { fontSize: 14, fontWeight: '600' as const },
    caption: { fontSize: 13 },
  },
  // Minimum touch target (dp) for every tappable element.
  touchTarget: 48,
  sizes: {
    icon: { sm: 20, md: 24, lg: 48 },
    avatar: 80,
    // Fixed card height lets the list skip layout measuring, which keeps scrolling smooth.
    bookCardHeight: 112,
    thumb: { width: 60, height: 88 },
    tabBarHeight: 64,
  },
  layout: {
    // Forms stop growing on tablets and stay centred.
    formMaxWidth: 480,
    // Width (dp) from which the book list switches to two columns.
    gridBreakpoint: 600,
    detailsCoverRatio: 0.6,
  },
  shadows: {
    card: {
      shadowColor: '#1F1B2D',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08,
      shadowRadius: 8,
      elevation: 2,
    },
  },
};

export type Theme = typeof theme;
