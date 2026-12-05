import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '../../../theme/theme';
import { FavouriteButton } from '../../favourites/components/FavouriteButton';
import type { BookSummary } from '../types';
import { getCoverUrl } from '../utils/cover';

// Fixed height + bottom gap = the exact row height the list uses for getItemLayout.
export const BOOK_CARD_HEIGHT = theme.sizes.bookCardHeight;
export const BOOK_CARD_ROW_HEIGHT = BOOK_CARD_HEIGHT + theme.spacing.sm;

interface BookCardProps {
  book: BookSummary;
  onPress: (bookId: string) => void;
}

// One book in the list: cover (or icon), title, authors, year and a favourite button.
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
        style={({ pressed }) => [styles.content, pressed && styles.pressed]}
      >
        {coverUrl ? (
          // expo-image caches covers in memory and on disk, so scrolling back is instant.
          <Image
            source={{ uri: coverUrl }}
            style={styles.cover}
            contentFit="cover"
            transition={150}
            cachePolicy="memory-disk"
            recyclingKey={book.id}
          />
        ) : (
          <View style={[styles.cover, styles.coverPlaceholder]}>
            <Feather name="book" size={theme.sizes.icon.md} color={theme.colors.primary} />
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
            <View style={styles.yearChip}>
              <Text style={styles.yearText}>{book.firstPublishYear}</Text>
            </View>
          ) : null}
        </View>
      </Pressable>
      <FavouriteButton book={book} />
    </View>
  );
}

// Memoised so loading more pages does not re-render every card.
export const BookCard = React.memo(BookCardComponent);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    height: BOOK_CARD_HEIGHT,
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.lg,
    paddingRight: theme.spacing.xs,
    overflow: 'hidden',
    ...theme.shadows.card,
  },
  content: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    height: '100%',
    padding: theme.spacing.sm,
  },
  pressed: { opacity: 0.7 },
  cover: {
    width: theme.sizes.thumb.width,
    height: theme.sizes.thumb.height,
    borderRadius: theme.radius.md,
    backgroundColor: theme.colors.primarySoft,
  },
  coverPlaceholder: { alignItems: 'center', justifyContent: 'center' },
  text: { flex: 1, marginLeft: theme.spacing.md },
  title: { ...theme.typography.subtitle, color: theme.colors.text },
  authors: { ...theme.typography.caption, color: theme.colors.textMuted, marginTop: theme.spacing.xs },
  yearChip: {
    alignSelf: 'flex-start',
    backgroundColor: theme.colors.primarySoft,
    borderRadius: theme.radius.pill,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 2,
    marginTop: theme.spacing.xs,
  },
  yearText: { ...theme.typography.caption, color: theme.colors.primary, fontWeight: '600' },
});
