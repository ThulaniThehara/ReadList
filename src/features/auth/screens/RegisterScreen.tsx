import { zodResolver } from '@hookform/resolvers/zod';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';

import type { AuthStackParamList } from '../../../navigation/types';
import { BrandBar } from '../../../shared/components/BrandBar';
import { Button } from '../../../shared/components/Button';
import { Screen } from '../../../shared/components/Screen';
import { getErrorMessage } from '../../../shared/utils/getErrorMessage';
import { theme } from '../../../theme/theme';
import { useTheme } from '../../../theme/useTheme';
import { useRegisterMutation } from '../api/authApi';
import { BrandHeader } from '../components/BrandHeader';
import { FormInput } from '../components/FormInput';
import { registerLocalAccount } from '../localAccounts';
import { registerSchema, splitFullName, type RegisterFormValues } from '../schemas';

type Props = NativeStackScreenProps<AuthStackParamList, 'Register'>;

// Registration screen matching Figma "03 · Create account".
export const RegisterScreen: React.FC<Props> = ({ navigation }) => {
  const { colors } = useTheme();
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
      Alert.alert('Account created', 'You can now log in with your new account.', [
        { text: 'OK', onPress: () => navigation.navigate('Login') },
      ]);
    } catch (e) {
      setError(getErrorMessage(e, 'Registration failed'));
    }
  };

  const canGoBack = typeof navigation.canGoBack === 'function' && navigation.canGoBack();

  return (
    <Screen scroll padded={false} edges={['top', 'left', 'right', 'bottom']}>
      <BrandBar onBack={canGoBack ? () => navigation.goBack() : undefined} />

      <View style={styles.body}>
        <BrandHeader
          kicker="CHAPTER ONE"
          title={'Create your\naccount'}
          subtitle="Start a reading list that’s all yours."
        />

        <FormInput
          control={control}
          name="fullName"
          label="Full name"
          placeholder="Alex Morgan"
          icon="user"
          autoCapitalize="words"
        />
        <FormInput
          control={control}
          name="username"
          label="Username"
          placeholder="alexmorgan"
          icon="at-sign"
          autoCapitalize="none"
          autoCorrect={false}
        />
        <FormInput
          control={control}
          name="password"
          label="Password"
          placeholder="At least 6 characters"
          icon="lock"
          secureTextEntry
          autoCapitalize="none"
        />
        <FormInput
          control={control}
          name="confirmPassword"
          label="Confirm password"
          placeholder="Repeat your password"
          icon="lock"
          secureTextEntry
          autoCapitalize="none"
        />

        {error ? (
          <View
            style={[styles.errorNotice, { backgroundColor: colors.errorBg }]}
            accessibilityRole="alert"
          >
            <Text style={[styles.errorNoticeText, { color: colors.error }]}>{error}</Text>
          </View>
        ) : null}

        <View style={styles.submitWrap}>
          <Button title="Create account" onPress={handleSubmit(onSubmit)} loading={isLoading} />
        </View>

        <View style={styles.altRow}>
          <Text style={[styles.altPrompt, { color: colors.textMuted }]}>
            Already have an account?
          </Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Log in"
            onPress={() => navigation.navigate('Login')}
            style={({ pressed }) => [styles.altLinkTouch, pressed && styles.pressed]}
          >
            <Text style={[styles.altLink, { color: colors.primaryDark }]}>Log in</Text>
          </Pressable>
        </View>

        <View style={styles.footer}>
          <View style={[styles.footerRule, { backgroundColor: colors.border }]} />
          <Text style={[styles.footerCaption, { color: colors.textMuted }]}>
            READLIST   /   YOUR NEXT GOOD READ
          </Text>
        </View>
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  body: {
    flex: 1,
    paddingHorizontal: theme.spacing.lg,
  },
  errorNotice: {
    borderRadius: theme.radius.sm,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: theme.spacing.md,
  },
  errorNoticeText: {
    fontFamily: theme.fonts.medium,
    fontSize: 13,
    lineHeight: 19,
  },
  submitWrap: {
    marginTop: theme.spacing.sm,
  },
  altRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: theme.spacing.md,
  },
  altPrompt: {
    ...theme.typography.bodySm,
  },
  altLinkTouch: {
    minHeight: theme.touchTarget,
    justifyContent: 'center',
    paddingHorizontal: 6,
  },
  altLink: {
    fontFamily: theme.fonts.semiBold,
    fontSize: 14,
    lineHeight: 18,
  },
  footer: {
    marginTop: 'auto',
    paddingTop: theme.spacing.lg,
  },
  footerRule: {
    height: 1,
    marginBottom: theme.spacing.md,
  },
  footerCaption: {
    ...theme.typography.kicker,
  },
  pressed: { opacity: 0.7 },
});
