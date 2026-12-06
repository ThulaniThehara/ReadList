import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { theme } from '../../../theme/theme';

interface BrandHeaderProps {
  kicker?: string;
  title: string;
  subtitle?: string;
}

// Editorial heading block shown at the top of Login, Create Account, and Reset Password screens.
export const BrandHeader: React.FC<BrandHeaderProps> = ({ kicker, title, subtitle }) => (
  <View style={styles.container}>
    {kicker ? <Text style={styles.kicker}>{kicker}</Text> : null}
    <Text style={styles.title}>{title}</Text>
    {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
  </View>
);

const styles = StyleSheet.create({
  container: {
    marginTop: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  kicker: {
    ...theme.typography.kicker,
    color: theme.colors.primaryDark,
    marginBottom: theme.spacing.smMd,
  },
  title: {
    ...theme.typography.hero,
    color: theme.colors.text,
  },
  subtitle: {
    ...theme.typography.body,
    color: theme.colors.textMuted,
    marginTop: theme.spacing.smMd,
  },
});
