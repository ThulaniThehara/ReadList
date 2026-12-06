import { Feather } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '../../theme/theme';

interface BrandBarProps {
  onBack?: () => void;
  rightLabel?: string;
  rightActionLabel?: string;
  onRightAction?: () => void;
  titleOnly?: string;
}

// Editorial top bar shared across Auth, Discover, Favourites, Profile, and Book Details.
export const BrandBar: React.FC<BrandBarProps> = ({
  onBack,
  rightLabel,
  rightActionLabel,
  onRightAction,
  titleOnly,
}) => {
  return (
    <View style={styles.bar}>
      <View style={styles.left}>
        {onBack ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            onPress={onBack}
            style={({ pressed }) => [styles.backTouch, pressed && styles.pressed]}
          >
            <View style={styles.backCircle}>
              <Feather name="arrow-left" size={theme.sizes.icon.md} color={theme.colors.text} />
            </View>
          </Pressable>
        ) : null}

        {titleOnly ? (
          <Text style={styles.screenTitle}>{titleOnly}</Text>
        ) : (
          <View style={styles.wordmark}>
            <View style={styles.brandMark}>
              <Feather name="book-open" size={theme.sizes.icon.sm} color={theme.colors.onPrimary} />
            </View>
            <Text style={styles.brandName}>ReadList</Text>
          </View>
        )}
      </View>

      {rightActionLabel && onRightAction ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={rightActionLabel}
          onPress={onRightAction}
          style={({ pressed }) => [styles.actionTouch, pressed && styles.pressed]}
        >
          <Text style={styles.actionText}>{rightActionLabel}</Text>
        </Pressable>
      ) : rightLabel ? (
        <Text style={styles.rightLabel}>{rightLabel}</Text>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.sm,
    minHeight: 52,
  },
  left: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.smMd,
  },
  backTouch: {
    width: theme.touchTarget,
    height: theme.touchTarget,
    marginLeft: -2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  backCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wordmark: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  brandMark: {
    width: 34,
    height: 34,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandName: {
    ...theme.typography.wordmark,
    color: theme.colors.text,
  },
  screenTitle: {
    ...theme.typography.subtitle,
    color: theme.colors.text,
  },
  rightLabel: {
    ...theme.typography.kicker,
    color: theme.colors.textMuted,
  },
  actionTouch: {
    minHeight: theme.touchTarget,
    minWidth: theme.touchTarget,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  actionText: {
    ...theme.typography.label,
    color: theme.colors.primaryDark,
  },
  pressed: { opacity: 0.7 },
});
