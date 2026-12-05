import { zodResolver } from '@hookform/resolvers/zod';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { StyleSheet, Text, View } from 'react-native';

import { useAppDispatch } from '../../../app/hooks';
import type { AuthStackParamList } from '../../../navigation/types';
import { Button } from '../../../shared/components/Button';
import { Screen } from '../../../shared/components/Screen';
import { theme } from '../../../theme/theme';
import { signIn } from '../authSlice';
import { FormInput } from '../components/FormInput';
import { loginSchema, type LoginFormValues } from '../schemas';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const { control, handleSubmit } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '' },
  });

  // On success the token is saved and Redux flips the root navigator to Main.
  const onSubmit = async (values: LoginFormValues) => {
    setIsLoading(true);
    setError(null);
    try {
      await dispatch(signIn(values)).unwrap();
    } catch (message) {
      setError(typeof message === 'string' ? message : 'Login failed');
      setIsLoading(false);
    }
  };

  return (
    <Screen scroll>
      <Text style={styles.title}>Welcome to ReadList</Text>
      <Text style={styles.subtitle}>Sign in to discover books</Text>

      <FormInput
        control={control}
        name="username"
        label="Username"
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="next"
      />
      <FormInput
        control={control}
        name="password"
        label="Password"
        secureTextEntry
        autoCapitalize="none"
        returnKeyType="done"
        onSubmitEditing={() => void handleSubmit(onSubmit)()}
      />

      {error ? <Text style={styles.apiError}>{error}</Text> : null}

      <Button title="Sign in" onPress={handleSubmit(onSubmit)} loading={isLoading} />
      <View style={styles.spacer} />
      <Button title="Create an account" variant="secondary" onPress={() => navigation.navigate('Register')} />
      <Text style={styles.hint}>Demo account: emilys / emilyspass</Text>
    </Screen>
  );
};

const styles = StyleSheet.create({
  title: { ...theme.typography.title, color: theme.colors.text, textAlign: 'center' },
  subtitle: {
    ...theme.typography.body,
    color: theme.colors.textMuted,
    textAlign: 'center',
    marginBottom: theme.spacing.lg,
  },
  apiError: {
    ...theme.typography.body,
    color: theme.colors.error,
    marginBottom: theme.spacing.md,
    textAlign: 'center',
  },
  spacer: { height: theme.spacing.sm },
  hint: {
    ...theme.typography.caption,
    color: theme.colors.textMuted,
    textAlign: 'center',
    marginTop: theme.spacing.lg,
  },
});
