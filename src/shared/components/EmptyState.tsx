import { Feather } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { theme } from '../../theme/theme';

interface EmptyStateProps {
  title: string;
  message?: string;
  icon?: keyof typeof Feather.glyphMap;
}

// Friendly message shown when a list has nothing to display.
export const EmptyState: React.FC<EmptyStateProps> = ({ title, message, icon = 'book-open' }) => {
  return (
    <View style={styles.container}>
      <Feather name={icon} size={theme.sizes.icon.lg} color={theme.colors.textMuted} />
      <Text style={styles.title}>{title}</Text>
      {message ? <Text style={styles.message}>{message}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.xl,
  },
  title: {
    ...theme.typography.title,
    color: theme.colors.text,
    marginTop: theme.spacing.md,
    textAlign: 'center',
  },
  message: {
    ...theme.typography.body,
    color: theme.colors.textMuted,
    marginTop: theme.spacing.sm,
    textAlign: 'center',
  },
});
