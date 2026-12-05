import { zodResolver } from '@hookform/resolvers/zod';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { useForm } from 'react-hook-form';
import { StyleSheet, Text, View } from 'react-native';

import { useAppDispatch } from '../../../app/hooks';
import type { AuthStackParamList } from '../../../navigation/types';
import { Button } from '../../../shared/components/Button';
import { Screen } from '../../../shared/components/Screen';
import { getErrorMessage } from '../../../shared/utils/getErrorMessage';
import { theme } from '../../../theme/theme';
import { useLoginMutation } from '../api/authApi';
import { startSession } from '../authSlice';
import { FormInput } from '../components/FormInput';
import { loginSchema, type LoginFormValues } from '../schemas';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const dispatch = useAppDispatch();
  const [login, { isLoading, error }] = useLoginMutation();

  const { control, handleSubmit } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { username: '', password: '' },
  });

  // On success the token is saved and Redux flips the root navigator to Main.
  const onSubmit = async (values: LoginFormValues) => {
    try {
      const { accessToken, id, username, firstName, lastName, email, image } =
        await login(values).unwrap();
      const user = { id, username, firstName, lastName, email, image };
      await dispatch(startSession({ user, token: accessToken })).unwrap();
    } catch {
      // The error is shown from the mutation state below.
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

      {error ? <Text style={styles.apiError}>{getErrorMessage(error, 'Login failed')}</Text> : null}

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
