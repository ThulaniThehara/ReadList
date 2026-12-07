import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { theme } from '../../theme/theme';
import { useTheme } from '../../theme/useTheme';

interface LoadingViewProps {
  message?: string;
}

// Centred spinner using the active light/dark background for startup splash and full-screen loading states.
export const LoadingView: React.FC<LoadingViewProps> = ({ message }) => {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <ActivityIndicator size="large" color={colors.primary} />
      {message ? <Text style={[styles.message, { color: colors.textMuted }]}>{message}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  message: {
    ...theme.typography.bodySm,
    marginTop: theme.spacing.md,
  },
});
