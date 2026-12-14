import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '../../../theme/theme';
import { useTheme } from '../../../theme/useTheme';
import type { BookSummary } from '../types';
import { getCoverUrl } from '../utils/cover';

interface EditorsPickCardProps {
  book: BookSummary;
  onPress: (bookId: string) => void;
}

// Featured spotlight card matching Figma "06 · Discover" Editor's Pick block.
// Passes only the book ID on press to follow assignment navigation requirements.
export const EditorsPickCard: React.FC<EditorsPickCardProps> = ({ book, onPress }) => {
  const { colors } = useTheme();
  const coverUrl = getCoverUrl(book.coverId, 'M');
  const author = book.authors.join(', ') || 'Unknown author';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Editor's pick: ${book.title} by ${author}`}
      onPress={() => onPress(book.id)}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.heroDark, borderColor: colors.border },
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.textCol}>
        <Text style={[styles.kicker, { color: colors.heroKicker }]}>EDITOR’S PICK  /  01</Text>
        <Text style={[styles.title, { color: colors.onPrimary }]} numberOfLines={2}>
          {book.title}
        </Text>
        <Text style={[styles.author, { color: colors.heroSubtext }]} numberOfLines={1}>
          {author}
        </Text>
        <View style={styles.ctaRow}>
          <Text style={[styles.ctaText, { color: colors.onPrimary }]}>View book</Text>
          <Feather name="arrow-right" size={14} color={colors.onPrimary} />
        </View>
      </View>

      {coverUrl ? (
        <Image
          source={{ uri: coverUrl }}
          style={[styles.cover, { backgroundColor: colors.heroCoverBg }]}
          contentFit="cover"
          transition={150}
          cachePolicy="memory-disk"
        />
      ) : (
        <View
          style={[styles.cover, styles.coverFallback, { backgroundColor: colors.heroCoverBg }]}
        >
          <View style={[styles.spine, { backgroundColor: colors.heroCoverAccent }]} />
          <Feather name="book-open" size={24} color={colors.heroCoverAccent} />
        </View>
      )}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    padding: theme.spacing.md,
    minHeight: 156,
    marginTop: theme.spacing.md,
    marginBottom: theme.spacing.lg,
    gap: theme.spacing.md,
  },
  pressed: { opacity: 0.9 },
  textCol: {
    flex: 1,
    justifyContent: 'space-between',
    minHeight: 124,
  },
  kicker: {
    ...theme.typography.kicker,
  },
  title: {
    fontFamily: theme.fonts.display,
    fontSize: 24,
    lineHeight: 28,
    marginTop: 6,
  },
  author: {
    fontFamily: theme.fonts.medium,
    fontSize: 12,
    lineHeight: 16,
    marginTop: 6,
  },
  ctaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 10,
  },
  ctaText: {
    fontFamily: theme.fonts.semiBold,
    fontSize: 12,
    lineHeight: 16,
  },
  cover: {
    width: 88,
    height: 126,
    borderRadius: 8,
    overflow: 'hidden',
  },
  coverFallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  spine: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    opacity: 0.25,
  },
});
