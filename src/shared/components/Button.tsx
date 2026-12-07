import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';

import { theme } from '../../theme/theme';
import { useTheme } from '../../theme/useTheme';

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
  const { colors } = useTheme();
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
        disabled
          ? { backgroundColor: colors.disabledBg }
          : isPrimary
            ? { backgroundColor: colors.primary }
            : { backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border },
        pressed && !inactive && styles.pressed,
      ]}
    >
      {loading ? (
        <ActivityIndicator
          color={disabled ? colors.disabledText : isPrimary ? colors.onPrimary : colors.primaryDark}
        />
      ) : (
        <Text
          style={[
            styles.label,
            {
              color: disabled
                ? colors.disabledText
                : isPrimary
                  ? colors.onPrimary
                  : colors.text,
            },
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
  pressed: { opacity: 0.85 },
  label: {
    ...theme.typography.subtitle,
  },
});
