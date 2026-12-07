import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import emptyOrbitIllustration from '../../../assets/illustrations/empty-orbit.svg';
import { theme } from '../../theme/theme';
import { useTheme } from '../../theme/useTheme';
import { Button } from './Button';

interface EmptyStateProps {
  title: string;
  message?: string;
  icon?: keyof typeof Feather.glyphMap;
  actionLabel?: string;
  onAction?: () => void;
}

// Editorial empty state matching Figma "10 · Favourites empty".
export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  message,
  icon = 'book-open',
  actionLabel,
  onAction,
}) => {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <View style={[styles.illustration, { backgroundColor: colors.primarySoft }]}>
        <Image
          source={emptyOrbitIllustration}
          style={styles.orbit}
          contentFit="contain"
          accessible={false}
        />
        <Feather name={icon} size={38} color={colors.primaryDark} />
      </View>
      <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
      {message ? <Text style={[styles.message, { color: colors.textMuted }]}>{message}</Text> : null}
      {actionLabel && onAction ? (
        <View style={styles.action}>
          <Button title={actionLabel} onPress={onAction} />
        </View>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.xl,
  },
  illustration: {
    width: 108,
    height: 108,
    borderRadius: 54,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  orbit: {
    position: 'absolute',
    width: 108,
    height: 108,
  },
  title: {
    ...theme.typography.display,
    fontSize: 32,
    lineHeight: 38,
    marginTop: theme.spacing.lg,
    textAlign: 'center',
  },
  message: {
    ...theme.typography.body,
    marginTop: theme.spacing.smMd,
    textAlign: 'center',
    maxWidth: 314,
  },
  action: {
    marginTop: theme.spacing.xl,
    alignSelf: 'stretch',
    maxWidth: theme.layout.formMaxWidth,
    width: '100%',
  },
});
