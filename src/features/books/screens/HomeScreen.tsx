import React, { useCallback, useState } from 'react';
import { FlatList, StyleSheet, Text } from 'react-native';

import { useAppSelector } from '../../../app/hooks';
import type { MainTabScreenProps } from '../../../navigation/types';
import { DEFAULT_QUERY } from '../../../shared/constants/config';
import { LoadingView } from '../../../shared/components/LoadingView';
import { Screen } from '../../../shared/components/Screen';
import { useDebounce } from '../../../shared/hooks/useDebounce';
import { theme } from '../../../theme/theme';
import { useSearchBooksQuery } from '../api/booksApi';
import { BookCard } from '../components/BookCard';
import { SearchBar } from '../components/SearchBar';
import type { BookSummary } from '../types';

export const HomeScreen: React.FC<MainTabScreenProps<'Home'>> = ({ navigation }) => {
  const user = useAppSelector((state) => state.auth.user);

  // The search text is debounced (500 ms) so the API is not called on every keystroke.
  const [text, setText] = useState('');
  const query = useDebounce(text, 500).trim() || DEFAULT_QUERY;

  // The page belongs to the query it was set for. When the query changes, the page falls back
  // to 1 immediately, so a new search never requests "page 3" of a different query.
  const [pageState, setPageState] = useState({ query, page: 1 });
  const page = pageState.query === query ? pageState.page : 1;
  const setPage = (next: number) => setPageState({ query, page: next });

  const { data, isLoading, isFetching } = useSearchBooksQuery({ q: query, page });
  const hasMore = data ? data.books.length < data.numFound : false;

  // Guard: only ask for the next page when nothing is loading and there is more to load.
  const loadMore = () => {
    if (!isFetching && hasMore) setPage(page + 1);
  };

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
      <Text style={styles.greeting}>Hello, {user?.firstName ?? 'reader'}</Text>
      <SearchBar value={text} onChangeText={setText} />

      {isLoading ? (
        <LoadingView />
      ) : (
        <FlatList
          data={data?.books ?? []}
          keyExtractor={(book) => book.id}
          renderItem={renderItem}
          onEndReached={loadMore}
          onEndReachedThreshold={0.5}
          keyboardShouldPersistTaps="handled"
        />
      )}
    </Screen>
  );
};

const styles = StyleSheet.create({
  greeting: {
    ...theme.typography.title,
    color: theme.colors.text,
    padding: theme.spacing.md,
  },
});
