import { Feather } from '@expo/vector-icons';
import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '../../../theme/theme';
import { FavouriteButton } from '../../favourites/components/FavouriteButton';
import type { BookSummary } from '../types';
import { getCoverUrl } from '../utils/cover';

interface BookCardProps {
  book: BookSummary;
  onPress: (bookId: string) => void;
}

// One row in the book list: cover (or icon), title, authors, year and a favourite button.
// The favourite button is a sibling of the tappable area so the two presses never nest.
function BookCardComponent({ book, onPress }: BookCardProps) {
  const coverUrl = getCoverUrl(book.coverId, 'M');
  const authors = book.authors.join(', ') || 'Unknown author';

  return (
    <View style={styles.card}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`${book.title} by ${authors}`}
        onPress={() => onPress(book.id)}
        style={styles.content}
      >
        {coverUrl ? (
          <Image source={{ uri: coverUrl }} style={styles.cover} resizeMode="cover" />
        ) : (
          <View style={[styles.cover, styles.coverPlaceholder]}>
            <Feather name="book" size={24} color={theme.colors.textMuted} />
          </View>
        )}
        <View style={styles.text}>
          <Text style={styles.title} numberOfLines={2}>
            {book.title}
          </Text>
          <Text style={styles.authors} numberOfLines={1}>
            {authors}
          </Text>
          {book.firstPublishYear ? (
            <Text style={styles.year}>First published {book.firstPublishYear}</Text>
          ) : null}
        </View>
      </Pressable>
      <FavouriteButton book={book} />
    </View>
  );
}

// Memoised so scrolling and loading more pages does not re-render every card.
export const BookCard = React.memo(BookCardComponent);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: theme.touchTarget,
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    marginHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    paddingRight: theme.spacing.xs,
  },
  content: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.sm,
  },
  cover: {
    width: 56,
    height: 84,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.border,
  },
  coverPlaceholder: { alignItems: 'center', justifyContent: 'center' },
  text: { flex: 1, marginLeft: theme.spacing.md },
  title: { ...theme.typography.body, fontWeight: '600', color: theme.colors.text },
  authors: { ...theme.typography.caption, color: theme.colors.textMuted, marginTop: theme.spacing.xs },
  year: { ...theme.typography.caption, color: theme.colors.textMuted, marginTop: theme.spacing.xs },
});
