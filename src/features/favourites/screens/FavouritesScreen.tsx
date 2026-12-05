import React, { useCallback } from 'react';
import { FlatList, StyleSheet, Text } from 'react-native';

import { useAppSelector } from '../../../app/hooks';
import type { MainTabScreenProps } from '../../../navigation/types';
import { EmptyState } from '../../../shared/components/EmptyState';
import { Screen } from '../../../shared/components/Screen';
import { theme } from '../../../theme/theme';
import { BookCard } from '../../books/components/BookCard';
import type { BookSummary } from '../../books/types';
import { selectFavouriteBooks } from '../favouritesSlice';

// Lists saved books from the stored snapshots, so it works offline and needs no network call.
export const FavouritesScreen: React.FC<MainTabScreenProps<'Favourites'>> = ({ navigation }) => {
  const favourites = useAppSelector(selectFavouriteBooks);

  const openDetails = useCallback(
    (bookId: string) => navigation.navigate('BookDetails', { bookId }),
    [navigation],
  );

  const renderItem = useCallback(
    ({ item }: { item: BookSummary }) => <BookCard book={item} onPress={openDetails} />,
    [openDetails],
  );

  return (
    <Screen>
      <Text style={styles.title}>Favourites</Text>
      <FlatList
        data={favourites}
        keyExtractor={(book) => book.id}
        renderItem={renderItem}
        contentContainerStyle={favourites.length === 0 ? styles.emptyContent : undefined}
        ListEmptyComponent={
          <EmptyState
            title="No favourites yet"
            message="Tap the heart on a book to save it here."
            icon="heart"
          />
        }
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  title: { ...theme.typography.title, color: theme.colors.text, padding: theme.spacing.md },
  emptyContent: { flexGrow: 1 },
});
