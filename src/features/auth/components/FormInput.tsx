import { Feather } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form';
import { Pressable, StyleSheet, Text, TextInput, type TextInputProps, View } from 'react-native';

import { theme } from '../../../theme/theme';
import { useTheme } from '../../../theme/useTheme';

interface FormInputProps<T extends FieldValues> extends Omit<TextInputProps, 'value'> {
  control: Control<T>;
  name: Path<T>;
  label: string;
  icon?: keyof typeof Feather.glyphMap;
  hasExternalError?: boolean;
}

// Labelled form field matching Figma "02 / FORM FIELD": leading Feather icon, 50dp input surface,
// optional password visibility toggle, and error border + inline message.
export function FormInput<T extends FieldValues>({
  control,
  name,
  label,
  icon,
  hasExternalError = false,
  secureTextEntry,
  ...inputProps
}: FormInputProps<T>) {
  const { colors } = useTheme();
  const [hidden, setHidden] = useState(true);
  const isPassword = Boolean(secureTextEntry);

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange, onBlur }, fieldState: { error } }) => {
        const isInvalid = Boolean(error) || hasExternalError;
        return (
          <View style={styles.wrapper}>
            <Text style={[styles.label, { color: colors.text }]}>{label}</Text>
            <View
              style={[
                styles.surface,
                {
                  backgroundColor: colors.card,
                  borderColor: isInvalid ? colors.error : colors.border,
                },
              ]}
            >
              {icon ? (
                <Feather
                  name={icon}
                  size={theme.sizes.icon.sm}
                  color={isInvalid ? colors.error : colors.textMuted}
                  style={styles.leadingIcon}
                />
              ) : null}
              <TextInput
                {...inputProps}
                accessibilityLabel={label}
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                secureTextEntry={isPassword && hidden}
                placeholderTextColor={colors.textMuted}
                style={[styles.input, { color: colors.text }, isPassword && styles.inputWithEye]}
              />
              {isPassword ? (
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={hidden ? 'Show password' : 'Hide password'}
                  onPress={() => setHidden((current) => !current)}
                  style={styles.eye}
                >
                  <Feather
                    name={hidden ? 'eye' : 'eye-off'}
                    size={theme.sizes.icon.sm}
                    color={colors.textMuted}
                  />
                </Pressable>
              ) : null}
            </View>
            {error ? <Text style={[styles.error, { color: colors.error }]}>{error.message}</Text> : null}
          </View>
        );
      }}
    />
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: theme.spacing.md },
  label: {
    ...theme.typography.label,
    marginBottom: 6,
  },
  surface: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: theme.sizes.inputHeight,
    borderWidth: 1,
    borderRadius: theme.radius.md,
    paddingLeft: 14,
  },
  leadingIcon: {
    marginRight: 11,
  },
  input: {
    flex: 1,
    minHeight: theme.touchTarget,
    paddingRight: theme.spacing.md,
    ...theme.typography.bodySm,
  },
  inputWithEye: {
    paddingRight: 0,
  },
  eye: {
    width: theme.touchTarget,
    height: theme.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
  },
  error: {
    ...theme.typography.caption,
    marginTop: 6,
  },
});
