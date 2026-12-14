// Single source of truth for "The reading room" design system (light and dark palettes).
export type ThemeMode = 'light' | 'dark';

export const lightColors = {
  primary: '#5D5FEF',
  primaryDark: '#3E3FA5',
  primarySoft: '#ECEBFD',
  onPrimary: '#FFFFFF',
  background: '#FAF8F4',
  card: '#FFFFFF',
  surface: '#ECEBFD',
  text: '#231D30',
  textMuted: '#625A6E',
  error: '#9F233D',
  errorBg: '#FBE8EC',
  blush: '#FCDDEC',
  favourite: '#9F233D',
  border: '#E8E0EB',
  heroDark: '#211737',
  heroKicker: '#D6CAF8',
  heroSubtext: '#D9D0E9',
  heroCoverBg: '#241642',
  heroCoverAccent: '#D6C5FF',
  disabledBg: '#EAE6EF',
  disabledText: '#625A6E',
  skeletonPrimary: '#E8E2F0',
  skeletonSecondary: '#EFEAF3',
  transparent: 'transparent',
};

export const darkColors: typeof lightColors = {
  primary: '#7375F5',
  primaryDark: '#B8B4FF',
  primarySoft: '#2A2342',
  onPrimary: '#FFFFFF',
  background: '#14101F',
  card: '#1E182D',
  surface: '#2A2342',
  text: '#F5F2EB',
  textMuted: '#ACA3BC',
  error: '#FF8CA1',
  errorBg: '#381926',
  blush: '#431E31',
  favourite: '#FF7A99',
  border: '#2E2740',
  heroDark: '#231A3D',
  heroKicker: '#D6CAF8',
  heroSubtext: '#D9D0E9',
  heroCoverBg: '#2C204A',
  heroCoverAccent: '#D6C5FF',
  disabledBg: '#2A2438',
  disabledText: '#847B96',
  skeletonPrimary: '#2A233D',
  skeletonSecondary: '#231D34',
  transparent: 'transparent',
};

const baseTheme = {
  fonts: {
    display: 'Fraunces_400Regular',
    displayItalic: 'Fraunces_400Regular_Italic',
    regular: 'Inter_400Regular',
    medium: 'Inter_500Medium',
    semiBold: 'Inter_600SemiBold',
  },
  spacing: { xs: 4, sm: 8, smMd: 12, md: 16, lg: 24, xl: 32 },
  radius: { xs: 6, sm: 9, md: 12, button: 13, lg: 17, xl: 24, pill: 999 },
  typography: {
    hero: {
      fontFamily: 'Fraunces_400Regular',
      fontSize: 38,
      lineHeight: 43,
    },
    display: {
      fontFamily: 'Fraunces_400Regular',
      fontSize: 34,
      lineHeight: 42,
    },
    sectionTitle: {
      fontFamily: 'Fraunces_400Regular',
      fontSize: 26,
      lineHeight: 33,
    },
    title: {
      fontFamily: 'Fraunces_400Regular',
      fontSize: 24,
      lineHeight: 31,
    },
    wordmark: {
      fontFamily: 'Fraunces_400Regular',
      fontSize: 23,
      lineHeight: 29,
    },
    editorialItalic: {
      fontFamily: 'Fraunces_400Regular_Italic',
      fontSize: 19,
      lineHeight: 24,
    },
    subtitle: {
      fontFamily: 'Inter_600SemiBold',
      fontSize: 15,
      lineHeight: 19,
    },
    cardTitle: {
      fontFamily: 'Inter_600SemiBold',
      fontSize: 14,
      lineHeight: 18,
    },
    body: {
      fontFamily: 'Inter_400Regular',
      fontSize: 15,
      lineHeight: 22,
    },
    bodySm: {
      fontFamily: 'Inter_400Regular',
      fontSize: 14,
      lineHeight: 20,
    },
    label: {
      fontFamily: 'Inter_600SemiBold',
      fontSize: 13,
      lineHeight: 17,
    },
    caption: {
      fontFamily: 'Inter_400Regular',
      fontSize: 12,
      lineHeight: 16,
    },
    tabLabel: {
      fontFamily: 'Inter_600SemiBold',
      fontSize: 11,
      lineHeight: 15,
    },
    kicker: {
      fontFamily: 'Inter_600SemiBold',
      fontSize: 10,
      lineHeight: 13,
      letterSpacing: 1.6,
      textTransform: 'uppercase' as const,
    },
  },
  // Minimum touch target (dp) for every tappable element.
  touchTarget: 48,
  sizes: {
    icon: { xs: 17, sm: 18, md: 20, lg: 44 },
    avatar: 80,
    buttonHeight: 52,
    inputHeight: 50,
    // Fixed card height lets the list skip layout measuring, which keeps scrolling smooth.
    bookCardHeight: 98,
    thumb: { width: 58, height: 83 },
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
      shadowColor: '#231D30',
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.04,
      shadowRadius: 4,
      elevation: 1,
    },
  },
};

export const lightTheme = { ...baseTheme, mode: 'light' as ThemeMode, colors: lightColors };
export const darkTheme = { ...baseTheme, mode: 'dark' as ThemeMode, colors: darkColors };

export type AppTheme = typeof lightTheme;

export const getTheme = (mode: ThemeMode): AppTheme => (mode === 'dark' ? darkTheme : lightTheme);

// Default export kept for static spacing/size references and backwards compatibility.
export const theme = lightTheme;
