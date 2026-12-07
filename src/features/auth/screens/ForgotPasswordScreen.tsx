import { zodResolver } from '@hookform/resolvers/zod';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { z } from 'zod';

import type { AuthStackParamList } from '../../../navigation/types';
import { BrandBar } from '../../../shared/components/BrandBar';
import { Button } from '../../../shared/components/Button';
import { Screen } from '../../../shared/components/Screen';
import { theme } from '../../../theme/theme';
import { useTheme } from '../../../theme/useTheme';
import { BrandHeader } from '../components/BrandHeader';
import { FormInput } from '../components/FormInput';

type Props = NativeStackScreenProps<AuthStackParamList, 'ForgotPassword'>;

const resetSchema = z.object({
  email: z.string().trim().email('Enter a valid email address'),
});

type ResetValues = z.infer<typeof resetSchema>;

// Password reset flow matching Figma "04 · Reset password" and "18 · Reset requested".
export const ForgotPasswordScreen: React.FC<Props> = ({ navigation }) => {
  const { colors } = useTheme();
  const [submitted, setSubmitted] = useState(false);

  const { control, handleSubmit } = useForm<ResetValues>({
    resolver: zodResolver(resetSchema),
    defaultValues: { email: '' },
  });

  const onSubmit = () => {
    setSubmitted(true);
  };

  return (
    <Screen scroll padded={false} edges={['top', 'left', 'right', 'bottom']}>
      <BrandBar onBack={() => navigation.goBack()} />

      <View style={styles.body}>
        {submitted ? (
          <>
            <BrandHeader
              kicker="ACCOUNT HELP"
              title="Check your inbox"
              subtitle="If there’s an account for that email address, you’ll receive a link to reset your password."
            />
            <View style={styles.submitWrap}>
              <Button title="Back to log in" onPress={() => navigation.navigate('Login')} />
            </View>
          </>
        ) : (
          <>
            <BrandHeader
              kicker="ACCOUNT HELP"
              title="Reset password"
              subtitle="Enter the email address you use for ReadList."
            />

            <FormInput
              control={control}
              name="email"
              label="Email address"
              placeholder="alex@example.com"
              icon="mail"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              returnKeyType="done"
              onSubmitEditing={() => void handleSubmit(onSubmit)()}
            />

            <View style={styles.submitWrap}>
              <Button title="Send reset link" onPress={handleSubmit(onSubmit)} />
            </View>

            <View style={styles.altRow}>
              <Text style={[styles.altPrompt, { color: colors.textMuted }]}>
                Remembered your password?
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
          </>
        )}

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
