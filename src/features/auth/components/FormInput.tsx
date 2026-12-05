import { Feather } from '@expo/vector-icons';
import React, { useState } from 'react';
import { Controller, type Control, type FieldValues, type Path } from 'react-hook-form';
import { Pressable, StyleSheet, Text, TextInput, type TextInputProps, View } from 'react-native';

import { theme } from '../../../theme/theme';

interface FormInputProps<T extends FieldValues> extends Omit<TextInputProps, 'value'> {
  control: Control<T>;
  name: Path<T>;
  label: string;
}

// Reusable labelled input wired to React Hook Form via Controller, with inline error text.
// Password fields (secureTextEntry) get an eye button to show or hide the text.
export function FormInput<T extends FieldValues>({
  control,
  name,
  label,
  secureTextEntry,
  ...inputProps
}: FormInputProps<T>) {
  const [hidden, setHidden] = useState(true);
  const isPassword = Boolean(secureTextEntry);

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { value, onChange, onBlur }, fieldState: { error } }) => (
        <View style={styles.wrapper}>
          <Text style={styles.label}>{label}</Text>
          <View>
            <TextInput
              {...inputProps}
              accessibilityLabel={label}
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              secureTextEntry={isPassword && hidden}
              placeholderTextColor={theme.colors.textMuted}
              style={[styles.input, isPassword && styles.inputWithIcon, error && styles.inputError]}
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
      )}
    />
  );
}

const styles = StyleSheet.create({
  wrapper: { marginBottom: theme.spacing.md },
  label: {
    ...theme.typography.label,
    color: theme.colors.text,
    marginBottom: theme.spacing.xs,
  },
  input: {
    minHeight: theme.touchTarget,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.md,
    paddingHorizontal: theme.spacing.md,
    ...theme.typography.body,
    color: theme.colors.text,
    backgroundColor: theme.colors.card,
  },
  inputWithIcon: { paddingRight: theme.touchTarget },
  inputError: { borderColor: theme.colors.error },
  eye: {
    position: 'absolute',
    right: 0,
    top: 0,
    bottom: 0,
    width: theme.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
  },
  error: {
    ...theme.typography.caption,
    color: theme.colors.error,
    marginTop: theme.spacing.xs,
  },
});
