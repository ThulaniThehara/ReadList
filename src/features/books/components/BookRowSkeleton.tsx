import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { theme } from '../../../theme/theme';

const SKELETON_ROWS = [0, 1, 2, 3];

// First-load skeleton state matching Figma "11 · First load".
export const BookRowSkeleton: React.FC = () => {
  return (
    <View style={styles.container} accessibilityLabel="Finding books">
      <View style={styles.statusBanner}>
        <ActivityIndicator size="small" color={theme.colors.primaryDark} />
        <Text style={styles.statusText}>Finding books…</Text>
      </View>

      <View style={styles.list}>
        {SKELETON_ROWS.map((index) => (
          <View key={index} style={styles.row}>
            <View style={styles.cover} />
            <View style={styles.lines}>
              <View style={styles.titleBar} />
              <View style={styles.authorBar} />
              <View style={styles.tagBar} />
            </View>
            <View style={styles.circle} />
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
    backgroundColor: theme.colors.primarySoft,
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 40,
    marginBottom: theme.spacing.md,
  },
  statusText: {
    ...theme.typography.label,
    color: theme.colors.primaryDark,
  },
  list: {
    gap: theme.spacing.smMd,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 94,
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingHorizontal: theme.spacing.sm,
  },
  cover: {
    width: 55,
    height: 78,
    borderRadius: theme.radius.xs,
    backgroundColor: theme.colors.skeletonPrimary,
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
    backgroundColor: theme.colors.skeletonPrimary,
  },
  authorBar: {
    width: '45%',
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.skeletonSecondary,
  },
  tagBar: {
    width: '32%',
    height: 8,
    borderRadius: 4,
    backgroundColor: theme.colors.skeletonSecondary,
  },
  circle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: theme.spacing.xs,
    backgroundColor: theme.colors.skeletonSecondary,
  },
});
