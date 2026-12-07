import { Feather } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { theme } from '../../../theme/theme';
import type { BookSummary } from '../../books/types';
import { selectIsFavourite, toggleFavourite } from '../favouritesSlice';

interface FavouriteButtonProps {
  book: BookSummary;
}

// Save toggle matching Figma "03 / SAVE TOGGLE" (48dp touch target, 44dp circular pill).
export const FavouriteButton: React.FC<FavouriteButtonProps> = ({ book }) => {
  const dispatch = useAppDispatch();
  const isFavourite = useAppSelector((state) => selectIsFavourite(state, book.id));

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
      accessibilityState={{ selected: isFavourite }}
      onPress={() => dispatch(toggleFavourite(book))}
      style={({ pressed }) => [styles.touchTarget, pressed && styles.pressed]}
    >
      <View style={[styles.circle, isFavourite ? styles.circleSaved : styles.circleDefault]}>
        <Feather
          name="heart"
          size={theme.sizes.icon.md}
          color={isFavourite ? theme.colors.favourite : theme.colors.text}
        />
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  touchTarget: {
    width: theme.touchTarget,
    height: theme.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleDefault: {
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  circleSaved: {
    backgroundColor: theme.colors.blush,
  },
  pressed: { opacity: 0.75 },
});
