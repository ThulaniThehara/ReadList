import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { theme } from '../../../theme/theme';
import { useTheme } from '../../../theme/useTheme';

const SKELETON_ROWS = [0, 1, 2, 3];

// First-load skeleton state matching Figma "11 · First load".
export const BookRowSkeleton: React.FC = () => {
  const { colors } = useTheme();

  return (
    <View style={styles.container} accessibilityLabel="Finding books">
      <View style={[styles.statusBanner, { backgroundColor: colors.primarySoft }]}>
        <ActivityIndicator size="small" color={colors.primaryDark} />
        <Text style={[styles.statusText, { color: colors.primaryDark }]}>Finding books…</Text>
      </View>

      <View style={styles.list}>
        {SKELETON_ROWS.map((index) => (
          <View
            key={index}
            style={[styles.row, { backgroundColor: colors.card, borderColor: colors.border }]}
          >
            <View style={[styles.cover, { backgroundColor: colors.skeletonPrimary }]} />
            <View style={styles.lines}>
              <View style={[styles.titleBar, { backgroundColor: colors.skeletonPrimary }]} />
              <View style={[styles.authorBar, { backgroundColor: colors.skeletonSecondary }]} />
              <View style={[styles.tagBar, { backgroundColor: colors.skeletonSecondary }]} />
            </View>
            <View style={[styles.circle, { backgroundColor: colors.skeletonSecondary }]} />
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.smMd,
  },
  statusBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 40,
    marginBottom: theme.spacing.md,
  },
  statusText: {
    ...theme.typography.label,
  },
  list: {
    gap: theme.spacing.smMd,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 94,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    paddingHorizontal: theme.spacing.sm,
  },
  cover: {
    width: 55,
    height: 78,
    borderRadius: theme.radius.xs,
  },
  lines: {
    flex: 1,
    marginLeft: 14,
    gap: 9,
  },
  titleBar: {
    width: '68%',
    height: 11,
    borderRadius: 5,
  },
  authorBar: {
    width: '45%',
    height: 8,
    borderRadius: 4,
  },
  tagBar: {
    width: '32%',
    height: 8,
    borderRadius: 4,
  },
  circle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: theme.spacing.xs,
  },
});
