import React, { useCallback } from 'react';
import { FlatList, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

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
  const { width } = useWindowDimensions();
  const numColumns = width >= theme.layout.gridBreakpoint ? 2 : 1;

  const openDetails = useCallback(
    (bookId: string) => navigation.navigate('BookDetails', { bookId }),
    [navigation],
  );

  const renderItem = useCallback(
    ({ item }: { item: BookSummary }) => (
      <View style={[styles.cell, { width: `${100 / numColumns}%` }]}>
        <BookCard book={item} onPress={openDetails} />
      </View>
    ),
    [openDetails, numColumns],
  );

  return (
    <Screen>
      <Text style={styles.title}>Favourites</Text>
      <FlatList
        data={favourites}
        keyExtractor={(book) => book.id}
        renderItem={renderItem}
        key={numColumns}
        numColumns={numColumns}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[styles.listContent, favourites.length === 0 && styles.emptyContent]}
        ListEmptyComponent={
          <EmptyState
            title="No favourites yet"
            message="Tap the heart on any book."
            icon="heart"
          />
        }
      />
    </Screen>
  );
};

const styles = StyleSheet.create({
  title: { ...theme.typography.display, color: theme.colors.text, padding: theme.spacing.md },
  listContent: { paddingHorizontal: theme.spacing.sm, paddingBottom: theme.spacing.lg },
  cell: { paddingHorizontal: theme.spacing.xs, paddingBottom: theme.spacing.sm },
  emptyContent: { flexGrow: 1 },
});
