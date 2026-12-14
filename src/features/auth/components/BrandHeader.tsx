import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { theme } from '../../../theme/theme';
import { useTheme } from '../../../theme/useTheme';

interface BrandHeaderProps {
  kicker?: string;
  title: string;
  subtitle?: string;
}

// Editorial heading block shown at the top of Login, Create Account, and Reset Password screens.
export const BrandHeader: React.FC<BrandHeaderProps> = ({ kicker, title, subtitle }) => {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      {kicker ? <Text style={[styles.kicker, { color: colors.primaryDark }]}>{kicker}</Text> : null}
      <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
      {subtitle ? <Text style={[styles.subtitle, { color: colors.textMuted }]}>{subtitle}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginTop: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  kicker: {
    ...theme.typography.kicker,
    marginBottom: theme.spacing.smMd,
  },
  title: {
    ...theme.typography.hero,
  },
  subtitle: {
    ...theme.typography.body,
    marginTop: theme.spacing.smMd,
  },
});
