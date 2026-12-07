import { Feather } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '../../theme/theme';
import { useTheme } from '../../theme/useTheme';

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
  const { colors } = useTheme();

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
            <View
              style={[
                styles.backCircle,
                { backgroundColor: colors.card, borderColor: colors.border },
              ]}
            >
              <Feather name="arrow-left" size={theme.sizes.icon.md} color={colors.text} />
            </View>
          </Pressable>
        ) : null}

        {titleOnly ? (
          <Text style={[styles.screenTitle, { color: colors.text }]}>{titleOnly}</Text>
        ) : (
          <View style={styles.wordmark}>
            <View style={[styles.brandMark, { backgroundColor: colors.primary }]}>
              <Feather name="book-open" size={theme.sizes.icon.sm} color={colors.onPrimary} />
            </View>
            <Text style={[styles.brandName, { color: colors.text }]}>ReadList</Text>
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
          <Text style={[styles.actionText, { color: colors.primaryDark }]}>
            {rightActionLabel}
          </Text>
        </Pressable>
      ) : rightLabel ? (
        <Text style={[styles.rightLabel, { color: colors.textMuted }]}>{rightLabel}</Text>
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
    borderWidth: 1,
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
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandName: {
    ...theme.typography.wordmark,
  },
  screenTitle: {
    ...theme.typography.subtitle,
  },
  rightLabel: {
    ...theme.typography.kicker,
  },
  actionTouch: {
    minHeight: theme.touchTarget,
    minWidth: theme.touchTarget,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  actionText: {
    ...theme.typography.label,
  },
  pressed: { opacity: 0.7 },
});
