import { Feather } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { theme } from '../../../theme/theme';

interface BrandHeaderProps {
  title: string;
  subtitle?: string;
}

// App mark + heading shown at the top of the Login and Register screens.
export const BrandHeader: React.FC<BrandHeaderProps> = ({ title, subtitle }) => (
  <View style={styles.container}>
    <View style={styles.mark}>
      <Feather name="book-open" size={theme.sizes.icon.lg} color={theme.colors.onPrimary} />
    </View>
    <Text style={styles.title}>{title}</Text>
    {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
  </View>
);

const styles = StyleSheet.create({
  container: { alignItems: 'center', marginBottom: theme.spacing.lg },
  mark: {
    width: theme.sizes.avatar,
    height: theme.sizes.avatar,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.md,
    ...theme.shadows.card,
  },
  title: { ...theme.typography.display, color: theme.colors.text, textAlign: 'center' },
  subtitle: {
    ...theme.typography.body,
    color: theme.colors.textMuted,
    textAlign: 'center',
    marginTop: theme.spacing.xs,
  },
});
