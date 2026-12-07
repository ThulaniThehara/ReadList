import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '../../../theme/theme';
import type { BookSummary } from '../types';
import { getCoverUrl } from '../utils/cover';

interface EditorsPickCardProps {
  book: BookSummary;
  onPress: (bookId: string) => void;
}

// Featured spotlight card matching Figma "06 · Discover" Editor's Pick block.
// Passes only the book ID on press to follow assignment navigation requirements.
export const EditorsPickCard: React.FC<EditorsPickCardProps> = ({ book, onPress }) => {
  const coverUrl = getCoverUrl(book.coverId, 'M');
  const author = book.authors.join(', ') || 'Unknown author';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Editor's pick: ${book.title} by ${author}`}
      onPress={() => onPress(book.id)}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View style={styles.textCol}>
        <Text style={styles.kicker}>EDITOR’S PICK  /  01</Text>
        <Text style={styles.title} numberOfLines={2}>
          {book.title}
        </Text>
        <Text style={styles.author} numberOfLines={1}>
          {author}
        </Text>
        <View style={styles.ctaRow}>
          <Text style={styles.ctaText}>View book</Text>
          <Feather name="arrow-right" size={14} color={theme.colors.onPrimary} />
        </View>
      </View>

      {coverUrl ? (
        <Image
          source={{ uri: coverUrl }}
          style={styles.cover}
          contentFit="cover"
          transition={150}
          cachePolicy="memory-disk"
        />
      ) : (
        <View style={[styles.cover, styles.coverFallback]}>
          <View style={styles.spine} />
          <Feather name="book-open" size={24} color={theme.colors.heroCoverAccent} />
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
    backgroundColor: theme.colors.heroDark,
    borderRadius: theme.radius.lg,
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
    color: theme.colors.heroKicker,
  },
  title: {
    fontFamily: theme.fonts.display,
    fontSize: 24,
    lineHeight: 28,
    color: theme.colors.onPrimary,
    marginTop: 6,
  },
  author: {
    fontFamily: theme.fonts.medium,
    fontSize: 12,
    lineHeight: 16,
    color: theme.colors.heroSubtext,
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
    color: theme.colors.onPrimary,
  },
  cover: {
    width: 88,
    height: 126,
    borderRadius: 8,
    backgroundColor: theme.colors.heroCoverBg,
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
    backgroundColor: theme.colors.heroCoverAccent,
    opacity: 0.25,
  },
});
