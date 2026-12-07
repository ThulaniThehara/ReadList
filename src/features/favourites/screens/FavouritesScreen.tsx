import { Feather } from '@expo/vector-icons';
import React, { useCallback } from 'react';
import { FlatList, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { useAppSelector } from '../../../app/hooks';
import type { MainTabScreenProps } from '../../../navigation/types';
import { BrandBar } from '../../../shared/components/BrandBar';
import { EmptyState } from '../../../shared/components/EmptyState';
import { Screen } from '../../../shared/components/Screen';
import { theme } from '../../../theme/theme';
import { BookCard } from '../../books/components/BookCard';
import type { BookSummary } from '../../books/types';
import { selectFavouriteBooks } from '../favouritesSlice';

// Lists saved books from stored snapshots (works offline).
// Matches Figma "09 · Favourites" and "10 · Favourites empty".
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

  const savedLabel =
    favourites.length === 1 ? '1 saved book' : `${favourites.length} saved books`;

  return (
    <Screen>
      <BrandBar rightLabel="THE READING ROOM" />

      {favourites.length === 0 ? (
        <View style={styles.emptyWrapper}>
          <View style={styles.emptyHeader}>
            <Text style={styles.kicker}>YOUR SHELF  /  SAVED BOOKS</Text>
            <Text style={styles.title}>Favourites</Text>
            <Text style={styles.subtitle}>Keep your next reads close.</Text>
          </View>
          <EmptyState
            icon="heart"
            title="An empty shelf"
            message="Save a book while browsing and it’ll be waiting here when you come back."
            actionLabel="Explore books"
            onAction={() => navigation.navigate('Home')}
          />
        </View>
      ) : (
        <FlatList
          data={favourites}
          keyExtractor={(book) => book.id}
          renderItem={renderItem}
          key={numColumns}
          numColumns={numColumns}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={
            <View style={styles.listHeader}>
              <Text style={styles.kicker}>YOUR SHELF  /  SAVED BOOKS</Text>
              <Text style={styles.title}>Favourites</Text>
              <Text style={styles.subtitle}>Keep your next reads close.</Text>

              <View style={styles.summaryBanner}>
                <Feather name="heart" size={20} color={theme.colors.primaryDark} />
                <Text style={styles.summaryText}>{savedLabel}</Text>
              </View>
            </View>
          }
          ListFooterComponent={
            <View style={styles.footer}>
              <Text style={styles.footerTitle}>Make it your own</Text>
              <Text style={styles.footerBody}>
                Found something you’d like to read? Tap its heart to keep it here.
              </Text>
            </View>
          }
        />
      )}
    </Screen>
  );
};

const styles = StyleSheet.create({
  emptyWrapper: { flex: 1 },
  emptyHeader: {
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.md,
  },
  listHeader: {
    paddingHorizontal: theme.spacing.xs,
    paddingTop: theme.spacing.md,
    paddingBottom: theme.spacing.md,
  },
  kicker: {
    ...theme.typography.kicker,
    color: theme.colors.primaryDark,
    marginBottom: theme.spacing.sm,
  },
  title: {
    ...theme.typography.hero,
    fontSize: 40,
    lineHeight: 46,
    color: theme.colors.text,
  },
  subtitle: {
    ...theme.typography.body,
    color: theme.colors.textMuted,
    marginTop: 6,
  },
  summaryBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.smMd,
    backgroundColor: theme.colors.primarySoft,
    borderRadius: 11,
    height: 54,
    paddingHorizontal: 14,
    marginTop: theme.spacing.lg,
  },
  summaryText: {
    fontFamily: theme.fonts.semiBold,
    fontSize: 14,
    lineHeight: 18,
    color: theme.colors.primaryDark,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: theme.spacing.xl,
  },
  cell: {
    paddingHorizontal: theme.spacing.xs,
    paddingBottom: 10,
  },
  footer: {
    paddingHorizontal: theme.spacing.xs,
    paddingTop: theme.spacing.lg,
  },
  footerTitle: {
    ...theme.typography.editorialItalic,
    color: theme.colors.text,
  },
  footerBody: {
    fontFamily: theme.fonts.regular,
    fontSize: 13,
    lineHeight: 19,
    color: theme.colors.textMuted,
    marginTop: 4,
  },
});
