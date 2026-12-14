import { Feather } from '@expo/vector-icons';
import { Image } from 'expo-image';
import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { theme } from '../../../theme/theme';
import { useTheme } from '../../../theme/useTheme';
import { FavouriteButton } from '../../favourites/components/FavouriteButton';
import type { BookSummary } from '../types';
import { getCoverUrl } from '../utils/cover';

export const BOOK_CARD_HEIGHT = theme.sizes.bookCardHeight;
export const BOOK_CARD_ROW_HEIGHT = BOOK_CARD_HEIGHT + 10;

interface BookCardProps {
  book: BookSummary;
  onPress: (bookId: string) => void;
}

// Book row matching Figma "REUSABLE / BOOK ROW": 58x83 cover, title, author, year tag, and circular save toggle.
// The favourite button is a sibling of the tappable area so the two presses never nest.
function BookCardComponent({ book, onPress }: BookCardProps) {
  const { colors } = useTheme();
  const coverUrl = getCoverUrl(book.coverId, 'M');
  const authors = book.authors.join(', ') || 'Unknown author';

  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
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
            style={[styles.cover, { backgroundColor: colors.heroCoverBg }]}
            contentFit="cover"
            transition={150}
            cachePolicy="memory-disk"
            recyclingKey={book.id}
          />
        ) : (
          <View
            style={[styles.cover, styles.coverPlaceholder, { backgroundColor: colors.heroCoverBg }]}
          >
            <View style={[styles.coverSpine, { backgroundColor: colors.heroCoverAccent }]} />
            <Feather name="book" size={theme.sizes.icon.md} color={colors.heroCoverAccent} />
          </View>
        )}
        <View style={styles.text}>
          <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>
            {book.title}
          </Text>
          <Text style={[styles.authors, { color: colors.textMuted }]} numberOfLines={1}>
            {authors}
          </Text>
          {book.firstPublishYear ? (
            <Text style={[styles.yearText, { color: colors.primaryDark }]}>
              {book.firstPublishYear}
            </Text>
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
    borderRadius: theme.radius.md,
    borderWidth: 1,
    paddingRight: theme.spacing.sm,
    overflow: 'hidden',
  },
  content: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    height: '100%',
    paddingVertical: 7,
    paddingLeft: theme.spacing.sm,
    paddingRight: theme.spacing.xs,
  },
  pressed: { opacity: 0.75 },
  cover: {
    width: theme.sizes.thumb.width,
    height: theme.sizes.thumb.height,
    borderRadius: theme.radius.xs,
    overflow: 'hidden',
  },
  coverPlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  coverSpine: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 3,
    opacity: 0.25,
  },
  text: {
    flex: 1,
    marginLeft: theme.spacing.smMd,
    justifyContent: 'center',
  },
  title: {
    ...theme.typography.cardTitle,
  },
  authors: {
    ...theme.typography.caption,
    marginTop: 5,
  },
  yearText: {
    fontFamily: theme.fonts.semiBold,
    fontSize: 11,
    lineHeight: 14,
    marginTop: 4,
  },
});
