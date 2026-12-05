import { Feather } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { theme } from '../../theme/theme';
import { Button } from './Button';

interface ErrorViewProps {
  message: string;
  onRetry: () => void;
}

// Error message with a Retry button.
export const ErrorView: React.FC<ErrorViewProps> = ({ message, onRetry }) => {
  return (
    <View style={styles.container}>
      <Feather name="alert-circle" size={theme.sizes.icon.lg} color={theme.colors.error} />
      <Text style={styles.message}>{message}</Text>
      <View style={styles.button}>
        <Button title="Retry" onPress={onRetry} />
      </View>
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
  message: {
    ...theme.typography.body,
    color: theme.colors.text,
    marginTop: theme.spacing.md,
    textAlign: 'center',
  },
  button: { marginTop: theme.spacing.lg, alignSelf: 'stretch' },
});
