import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { theme } from '../../theme/theme';
import { useTheme } from '../../theme/useTheme';
import { Button } from './Button';

interface ErrorViewProps {
  message: string;
  onRetry: () => void;
  kicker?: string;
  title?: string;
  retryLabel?: string;
}

// Editorial first-load error notice with a primary retry button matching Figma "19 · First-load error".
export const ErrorView: React.FC<ErrorViewProps> = ({
  message,
  onRetry,
  kicker = 'CONNECTION ISSUE',
  title = 'Books couldn’t load',
  retryLabel = 'Retry',
}) => {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <View style={[styles.card, { backgroundColor: colors.errorBg }]}>
        <Text style={[styles.kicker, { color: colors.error }]}>{kicker}</Text>
        <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
        <Text style={[styles.message, { color: colors.textMuted }]}>{message}</Text>
      </View>
      <View style={styles.button}>
        <Button title={retryLabel} onPress={onRetry} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.lg,
  },
  card: {
    borderRadius: theme.radius.lg,
    padding: 20,
    minHeight: 168,
  },
  kicker: {
    ...theme.typography.kicker,
    marginBottom: theme.spacing.smMd,
  },
  title: {
    ...theme.typography.sectionTitle,
    fontSize: 28,
    lineHeight: 36,
    marginBottom: theme.spacing.smMd,
  },
  message: {
    ...theme.typography.bodySm,
  },
  button: {
    marginTop: theme.spacing.lg,
  },
});
