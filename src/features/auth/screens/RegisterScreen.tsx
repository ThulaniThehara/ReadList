import { zodResolver } from '@hookform/resolvers/zod';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Alert, StyleSheet, Text } from 'react-native';

import type { AuthStackParamList } from '../../../navigation/types';
import { Button } from '../../../shared/components/Button';
import { Screen } from '../../../shared/components/Screen';
import { getErrorMessage } from '../../../shared/utils/getErrorMessage';
import { theme } from '../../../theme/theme';
import { useRegisterMutation } from '../api/authApi';
import { registerLocalAccount } from '../localAccounts';
import { FormInput } from '../components/FormInput';
import { registerSchema, splitFullName, type RegisterFormValues } from '../schemas';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

export const RegisterScreen: React.FC<Props> = ({ navigation }) => {
  const [register, { isLoading }] = useRegisterMutation();
  const [error, setError] = useState<string | null>(null);

  const { control, handleSubmit } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { fullName: '', username: '', password: '', confirmPassword: '' },
  });

  // DummyJSON accepts /users/add but never stores the user, so the account is also saved
  // on the device and checked at login.
  const onSubmit = async ({ fullName, username, password }: RegisterFormValues) => {
    setError(null);
    const name = splitFullName(fullName);
    try {
      await register({ ...name, username, password }).unwrap();
      await registerLocalAccount({ ...name, username: username.trim(), password });
      Alert.alert('Account created', 'You can now sign in with your new account.', [
        { text: 'OK', onPress: () => navigation.navigate('Login') },
      ]);
    } catch (e) {
      setError(getErrorMessage(e, 'Registration failed'));
    }
  };

  return (
    <Screen scroll>
      <Text style={styles.title}>Create account</Text>

      <FormInput control={control} name="fullName" label="Full name" autoCapitalize="words" />
      <FormInput
        control={control}
        name="username"
        label="Username"
        autoCapitalize="none"
        autoCorrect={false}
      />
      <FormInput control={control} name="password" label="Password" secureTextEntry autoCapitalize="none" />
      <FormInput
        control={control}
        name="confirmPassword"
        label="Confirm password"
        secureTextEntry
        autoCapitalize="none"
      />

      {error ? <Text style={styles.apiError}>{error}</Text> : null}

      <Button title="Register" onPress={handleSubmit(onSubmit)} loading={isLoading} />
      <Button title="Back to sign in" variant="secondary" onPress={() => navigation.goBack()} />
    </Screen>
  );
};

const styles = StyleSheet.create({
  title: {
    ...theme.typography.title,
    color: theme.colors.text,
    textAlign: 'center',
    marginBottom: theme.spacing.lg,
  },
  apiError: {
    ...theme.typography.body,
    color: theme.colors.error,
    marginBottom: theme.spacing.md,
    textAlign: 'center',
  },
});
