import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { theme } from '../../theme/theme';

interface LoadingViewProps {
  message?: string;
}

// Centred spinner on Paper background for startup splash and full-screen loading states.
export const LoadingView: React.FC<LoadingViewProps> = ({ message }) => {
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={theme.colors.primary} />
      {message ? <Text style={styles.message}>{message}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.background,
  },
  message: {
    ...theme.typography.bodySm,
    color: theme.colors.textMuted,
    marginTop: theme.spacing.md,
  },
});
