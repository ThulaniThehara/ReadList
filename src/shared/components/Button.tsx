import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';

import { theme } from '../../theme/theme';

interface ButtonProps {
  title: string;
  onPress: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: 'primary' | 'secondary';
}

// Themed action button matching Figma "Action button" (52dp height, >= 48dp touch target).
export const Button: React.FC<ButtonProps> = ({
  title,
  onPress,
  loading = false,
  disabled = false,
  variant = 'primary',
}) => {
  const isPrimary = variant === 'primary';
  const inactive = disabled || loading;

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: inactive, busy: loading }}
      disabled={inactive}
      onPress={onPress}
      style={({ pressed }) => [
        styles.base,
        disabled ? styles.disabled : isPrimary ? styles.primary : styles.secondary,
        pressed && !inactive && styles.pressed,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          color={disabled ? theme.colors.disabledText : isPrimary ? theme.colors.onPrimary : theme.colors.primaryDark}
        />
      ) : (
        <Text
          style={[
            styles.label,
            disabled ? styles.disabledLabel : !isPrimary && styles.secondaryLabel,
          ]}
        >
          {title}
        </Text>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  base: {
    minHeight: theme.sizes.buttonHeight,
    borderRadius: theme.radius.button,
    paddingHorizontal: theme.spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primary: {
    backgroundColor: theme.colors.primary,
  },
  secondary: {
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  disabled: {
    backgroundColor: theme.colors.disabledBg,
  },
  pressed: { opacity: 0.85 },
  label: {
    ...theme.typography.subtitle,
    color: theme.colors.onPrimary,
  },
  secondaryLabel: {
    color: theme.colors.text,
  },
  disabledLabel: {
    color: theme.colors.disabledText,
  },
});
