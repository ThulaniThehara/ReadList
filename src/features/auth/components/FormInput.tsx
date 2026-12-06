import { Feather } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form';
import { Pressable, StyleSheet, Text, TextInput, type TextInputProps, View } from 'react-native';

import { theme } from '../../../theme/theme';

interface FormInputProps<T extends FieldValues> extends Omit<TextInputProps, 'value'> {
  control: Control<T>;
  name: Path<T>;
  label: string;
  icon?: keyof typeof Feather.glyphMap;
  hasExternalError?: boolean;
}

// Labelled form field matching Figma "02 / FORM FIELD": leading Feather icon, 50dp white surface,
// optional password visibility toggle, and crimson error border + inline message.
export function FormInput<T extends FieldValues>({
  control,
  name,
  label,
  icon,
  hasExternalError = false,
  secureTextEntry,
  ...inputProps
}: FormInputProps<T>) {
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
            <Text style={styles.label}>{label}</Text>
            <View style={[styles.surface, isInvalid && styles.surfaceError]}>
              {icon ? (
                <Feather
                  name={icon}
                  size={theme.sizes.icon.sm}
                  color={isInvalid ? theme.colors.error : theme.colors.textMuted}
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
                placeholderTextColor={theme.colors.textMuted}
                style={[styles.input, isPassword && styles.inputWithEye]}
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
                    color={theme.colors.textMuted}
                  />
                </Pressable>
              ) : null}
            </View>
            {error ? <Text style={styles.error}>{error.message}</Text> : null}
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
    color: theme.colors.text,
    marginBottom: 6,
  },
  surface: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: theme.sizes.inputHeight,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.card,
    paddingLeft: 14,
  },
  surfaceError: {
    borderColor: theme.colors.error,
  },
  leadingIcon: {
    marginRight: 11,
  },
  input: {
    flex: 1,
    minHeight: theme.touchTarget,
    paddingRight: theme.spacing.md,
    ...theme.typography.bodySm,
    color: theme.colors.text,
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
    color: theme.colors.error,
    marginTop: 6,
  },
});
