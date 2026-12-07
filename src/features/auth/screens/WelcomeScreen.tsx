import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Image } from 'expo-image';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import welcomeBooksIllustration from '../../../../assets/illustrations/welcome-books.svg';
import type { AuthStackParamList } from '../../../navigation/types';
import { BrandBar } from '../../../shared/components/BrandBar';
import { Button } from '../../../shared/components/Button';
import { Screen } from '../../../shared/components/Screen';
import { theme } from '../../../theme/theme';
import { useTheme } from '../../../theme/useTheme';

type Props = NativeStackScreenProps<AuthStackParamList, 'Welcome'>;

// Entry screen matching Figma "01 · Welcome".
export const WelcomeScreen: React.FC<Props> = ({ navigation }) => {
  const { colors } = useTheme();

  return (
    <Screen scroll padded={false} edges={['top', 'left', 'right', 'bottom']}>
      <BrandBar />
      <View style={styles.body}>
        <View style={[styles.heroCard, { backgroundColor: colors.heroDark }]}>
          <Text style={[styles.heroKicker, { color: colors.heroKicker }]}>
            THE POCKET READING CLUB
          </Text>
          <View style={styles.artworkWrap}>
            <Image
              source={welcomeBooksIllustration}
              style={styles.artwork}
              contentFit="contain"
              accessible={false}
            />
          </View>
          <Text style={[styles.heroTitle, { color: colors.onPrimary }]}>
            {'Find your next\nfavourite book.'}
          </Text>
        </View>

        <Text style={[styles.lead, { color: colors.textMuted }]}>
          Discover books worth your time and keep the ones you love in one place.
        </Text>

        <View style={styles.actions}>
          <Button
            title="Create an account"
            onPress={() => navigation.navigate('Register')}
          />
          <Button
            title="Log in"
            variant="secondary"
            onPress={() => navigation.navigate('Login')}
          />
        </View>

        <Text style={[styles.tagline, { color: colors.textMuted }]}>
          A LITTLE MORE READING, A LOT LESS SCROLLING.
        </Text>
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  body: {
    flex: 1,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.sm,
    paddingBottom: theme.spacing.md,
  },
  heroCard: {
    borderRadius: theme.radius.xl,
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 24,
    overflow: 'hidden',
  },
  heroKicker: {
    ...theme.typography.kicker,
  },
  artworkWrap: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: theme.spacing.sm,
    marginBottom: -12,
  },
  artwork: {
    width: 302,
    height: 226,
    maxWidth: '100%',
  },
  heroTitle: {
    fontFamily: theme.fonts.display,
    fontSize: 38,
    lineHeight: 43,
  },
  lead: {
    ...theme.typography.body,
    fontSize: 16,
    lineHeight: 24,
    marginTop: theme.spacing.lg,
    marginBottom: theme.spacing.xl,
  },
  actions: {
    gap: theme.spacing.smMd,
  },
  tagline: {
    fontFamily: theme.fonts.semiBold,
    fontSize: 9,
    lineHeight: 14,
    letterSpacing: 1.2,
    textAlign: 'center',
    marginTop: theme.spacing.xl,
  },
});
