import { zodResolver } from '@hookform/resolvers/zod';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useAppDispatch } from '../../../app/hooks';
import type { AuthStackParamList } from '../../../navigation/types';
import { BrandBar } from '../../../shared/components/BrandBar';
import { Button } from '../../../shared/components/Button';
import { Screen } from '../../../shared/components/Screen';
import { theme } from '../../../theme/theme';
import { useTheme } from '../../../theme/useTheme';
import { signIn } from '../authSlice';
import { BrandHeader } from '../components/BrandHeader';
import { FormInput } from '../components/FormInput';
import { loginSchema, type LoginFormValues } from '../schemas';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

// Login screen matching Figma "02 · Log in" and "05 · Login error".
export const LoginScreen: React.FC<Props> = ({ navigation }) => {
  const { colors } = useTheme();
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

  const canGoBack = typeof navigation.canGoBack === 'function' && navigation.canGoBack();

  return (
    <Screen scroll padded={false} edges={['top', 'left', 'right', 'bottom']}>
      <BrandBar onBack={canGoBack ? () => navigation.goBack() : undefined} />

      <View style={styles.body}>
        <BrandHeader
          kicker="BACK TO THE SHELF"
          title="Welcome back"
          subtitle="Log in to pick up where you left off."
        />

        <FormInput
          control={control}
          name="username"
          label="Username"
          placeholder="emilys"
          icon="user"
          hasExternalError={Boolean(error)}
          autoCapitalize="none"
          autoCorrect={false}
          returnKeyType="next"
        />
        <FormInput
          control={control}
          name="password"
          label="Password"
          placeholder="Enter your password"
          icon="lock"
          secureTextEntry
          autoCapitalize="none"
          returnKeyType="done"
          onSubmitEditing={() => void handleSubmit(onSubmit)()}
        />

        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Forgot password?"
          onPress={() => navigation.navigate('ForgotPassword')}
          style={({ pressed }) => [styles.forgotWrap, pressed && styles.pressed]}
        >
          <Text style={[styles.forgotText, { color: colors.primaryDark }]}>Forgot password?</Text>
        </Pressable>

        {error ? (
          <View
            style={[styles.errorNotice, { backgroundColor: colors.errorBg }]}
            accessibilityRole="alert"
          >
            <Text style={[styles.errorNoticeText, { color: colors.error }]}>{error}</Text>
          </View>
        ) : null}

        <Button title="Log in" onPress={handleSubmit(onSubmit)} loading={isLoading} />

        <View style={styles.altRow}>
          <Text style={[styles.altPrompt, { color: colors.textMuted }]}>New to ReadList?</Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Create an account"
            onPress={() => navigation.navigate('Register')}
            style={({ pressed }) => [styles.altLinkTouch, pressed && styles.pressed]}
          >
            <Text style={[styles.altLink, { color: colors.primaryDark }]}>Create an account</Text>
          </Pressable>
        </View>

        <Text style={[styles.hint, { color: colors.textMuted }]}>
          Demo account: emilys / emilyspass
        </Text>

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
  forgotWrap: {
    alignSelf: 'flex-end',
    minHeight: theme.touchTarget,
    justifyContent: 'center',
    marginTop: -theme.spacing.sm,
    marginBottom: theme.spacing.sm,
  },
  forgotText: {
    ...theme.typography.label,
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
  hint: {
    ...theme.typography.caption,
    textAlign: 'center',
    marginTop: theme.spacing.xs,
  },
  footer: {
    marginTop: 'auto',
    paddingTop: theme.spacing.xl,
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
