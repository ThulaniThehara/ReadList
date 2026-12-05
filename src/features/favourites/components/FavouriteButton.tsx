import { Feather } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet } from 'react-native';

import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { theme } from '../../../theme/theme';
import type { BookSummary } from '../../books/types';
import { selectIsFavourite, toggleFavourite } from '../favouritesSlice';

interface FavouriteButtonProps {
  book: BookSummary;
}

// Heart button that adds or removes a book from favourites (48dp touch target).
export const FavouriteButton: React.FC<FavouriteButtonProps> = ({ book }) => {
  const dispatch = useAppDispatch();
  const isFavourite = useAppSelector((state) => selectIsFavourite(state, book.id));

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
      accessibilityState={{ selected: isFavourite }}
      onPress={() => dispatch(toggleFavourite(book))}
      style={styles.button}
    >
      <Feather
        name="heart"
        size={theme.sizes.icon.md}
        color={isFavourite ? theme.colors.favourite : theme.colors.textMuted}
      />
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    width: theme.touchTarget,
    height: theme.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
