import React, { useCallback, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import { useAppSelector } from '../../../app/hooks';
import type { MainTabScreenProps } from '../../../navigation/types';
import { getErrorMessage } from '../../../shared/utils/getErrorMessage';
import { DEFAULT_QUERY, END_REACHED_THRESHOLD } from '../../../shared/constants/config';
import { Button } from '../../../shared/components/Button';
import { EmptyState } from '../../../shared/components/EmptyState';
import { ErrorView } from '../../../shared/components/ErrorView';
import { LoadingView } from '../../../shared/components/LoadingView';
import { Screen } from '../../../shared/components/Screen';
import { useDebounce } from '../../../shared/hooks/useDebounce';
import { theme } from '../../../theme/theme';
import { useSearchBooksQuery } from '../api/booksApi';
import { BOOK_CARD_ROW_HEIGHT, BookCard } from '../components/BookCard';
import { SearchBar } from '../components/SearchBar';
import type { BookSummary } from '../types';

export const HomeScreen: React.FC<MainTabScreenProps<'Home'>> = ({ navigation }) => {
  const user = useAppSelector((state) => state.auth.user);

  // Responsive grid: one column on phones, two on wide screens (tablets, landscape).
  const { width } = useWindowDimensions();
  const numColumns = width >= theme.layout.gridBreakpoint ? 2 : 1;

  // The search text is debounced (500 ms) so the API is not called on every keystroke.
  const [text, setText] = useState('');
  const query = useDebounce(text, 500).trim() || DEFAULT_QUERY;

  // The page belongs to the query it was set for. When the query changes, the page falls back
  // to 1 immediately, so a new search never requests "page 3" of a different query.
  const [pageState, setPageState] = useState({ query, page: 1 });
  const page = pageState.query === query ? pageState.page : 1;
  const setPage = (next: number) => setPageState({ query, page: next });

  const { data, error, isError, isLoading, isFetching, refetch } = useSearchBooksQuery({ q: query, page });
  const hasMore = data ? data.books.length < data.numFound : false;

  // Guard: only ask for the next page when nothing is loading and there is more to load.
  const loadMore = () => {
    if (isFetching || !hasMore) return;
    setIsRefreshing(false);
    setPage(page + 1);
  };

  // Pull-to-refresh: go back to page 1 (its result replaces the whole list in the cache merge).
  // If we are already on page 1 the args do not change, so refetch() is called instead.
  const [isRefreshing, setIsRefreshing] = useState(false);
  const refresh = () => {
    setIsRefreshing(true);
    if (page === 1) void refetch();
    else setPage(1);
  };
  // The pull spinner only shows while a fetch is running. The flag is cleared by the next
  // user action (scroll to load more, or typing a search), so it can never get stuck on.
  const showRefreshing = isRefreshing && isFetching;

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
      <View style={styles.header}>
        <Text style={styles.caption}>Discover your next read</Text>
        <Text style={styles.greeting}>Hello, {user?.firstName ?? 'reader'}</Text>
      </View>
      <SearchBar
        value={text}
        onChangeText={(value) => {
          setIsRefreshing(false);
          setText(value);
        }}
      />

      {isLoading ? (
        <LoadingView />
      ) : isError && !data ? (
        // The first page failed: nothing to show, so offer a retry.
        <ErrorView message={getErrorMessage(error, 'Could not load books')} onRetry={refetch} />
      ) : (
        <FlatList
          data={data?.books ?? []}
          keyExtractor={(book) => book.id}
          renderItem={renderItem}
          // Changing the column count needs a fresh list instance.
          key={numColumns}
          numColumns={numColumns}
          contentContainerStyle={[styles.listContent, !data?.books.length && styles.listEmpty]}
          // Smooth scrolling: load the next page early (2 screens before the end), skip
          // measuring rows (fixed height), and render only a small window of rows.
          onEndReached={loadMore}
          onEndReachedThreshold={END_REACHED_THRESHOLD}
          getItemLayout={
            numColumns === 1
              ? (_data, index) => ({
                  length: BOOK_CARD_ROW_HEIGHT,
                  offset: BOOK_CARD_ROW_HEIGHT * index,
                  index,
                })
              : undefined
          }
          initialNumToRender={8}
          maxToRenderPerBatch={8}
          windowSize={7}
          removeClippedSubviews
          showsVerticalScrollIndicator={false}
          refreshing={showRefreshing}
          onRefresh={refresh}
          ListEmptyComponent={
            <EmptyState
              title="No books found"
              message="Try a different title or author."
              icon="search"
            />
          }
          ListFooterComponent={
            isFetching && page > 1 ? (
              // "Loading more" spinner, shown only while fetching a page after the first.
              <ActivityIndicator style={styles.footer} color={theme.colors.primary} />
            ) : isError ? (
              // A later page failed: keep the books already loaded and let the user retry.
              <Button title="Couldn't load more. Tap to retry" variant="secondary" onPress={refetch} />
            ) : undefined
          }
          keyboardShouldPersistTaps="handled"
        />
      )}
    </Screen>
  );
};

const styles = StyleSheet.create({
  header: { paddingHorizontal: theme.spacing.md, paddingTop: theme.spacing.md, paddingBottom: theme.spacing.md },
  caption: { ...theme.typography.label, color: theme.colors.primary },
  greeting: { ...theme.typography.display, color: theme.colors.text },
  listContent: { paddingHorizontal: theme.spacing.sm, paddingBottom: theme.spacing.lg },
  listEmpty: { flexGrow: 1 },
  cell: { paddingHorizontal: theme.spacing.xs, paddingBottom: theme.spacing.sm },
  footer: { paddingVertical: theme.spacing.lg },
});
