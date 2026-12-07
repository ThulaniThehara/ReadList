import { Feather } from '@expo/vector-icons';
import React, { useCallback, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';

import { useAppSelector } from '../../../app/hooks';
import type { MainTabScreenProps } from '../../../navigation/types';
import { BrandBar } from '../../../shared/components/BrandBar';
import { EmptyState } from '../../../shared/components/EmptyState';
import { ErrorView } from '../../../shared/components/ErrorView';
import { Screen } from '../../../shared/components/Screen';
import { DEFAULT_QUERY, END_REACHED_THRESHOLD } from '../../../shared/constants/config';
import { useDebounce } from '../../../shared/hooks/useDebounce';
import { getErrorMessage } from '../../../shared/utils/getErrorMessage';
import { theme } from '../../../theme/theme';
import { useSearchBooksQuery } from '../api/booksApi';
import { BookCard } from '../components/BookCard';
import { BookRowSkeleton } from '../components/BookRowSkeleton';
import { EditorsPickCard } from '../components/EditorsPickCard';
import { SearchBar } from '../components/SearchBar';
import type { BookSummary } from '../types';

export const HomeScreen: React.FC<MainTabScreenProps<'Home'>> = ({ navigation }) => {
  const user = useAppSelector((state) => state.auth.user);

  // Responsive grid: one column on phones, two on wide screens (tablets, landscape).
  const { width } = useWindowDimensions();
  const numColumns = width >= theme.layout.gridBreakpoint ? 2 : 1;

  // The search text is debounced (500 ms) so the API is not called on every keystroke.
  const [text, setText] = useState('');
  const trimmedSearch = text.trim();
  const query = useDebounce(text, 500).trim() || DEFAULT_QUERY;

  // The page belongs to the query it was set for. When the query changes, the page falls back
  // to 1 immediately, so a new search never requests "page 3" of a different query.
  const [pageState, setPageState] = useState({ query, page: 1 });
  const page = pageState.query === query ? pageState.page : 1;
  const setPage = useCallback((next: number) => setPageState({ query, page: next }), [query]);

  const { data, error, isError, isLoading, isFetching, refetch } = useSearchBooksQuery({ q: query, page });
  const books = useMemo(() => data?.books ?? [], [data?.books]);
  const hasMore = data ? books.length < data.numFound : false;

  // Guard: only ask for the next page when nothing is loading and there is more to load.
  const loadMore = () => {
    if (isFetching || !hasMore) return;
    setIsRefreshing(false);
    setPage(page + 1);
  };

  // Pull-to-refresh: go back to page 1 (its result replaces the whole list in the cache merge).
  // If we are already on page 1 the args do not change, so refetch() is called instead.
  const [isRefreshing, setIsRefreshing] = useState(false);
  const refresh = useCallback(() => {
    setIsRefreshing(true);
    if (page === 1) void refetch();
    else setPage(1);
  }, [page, refetch, setPage]);

  // The pull spinner only shows while a fetch is running.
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

  const firstName = user?.firstName?.trim();
  const kickerText = firstName
    ? `DISCOVER  /  HELLO, ${firstName.toUpperCase()}`
    : 'DISCOVER  /  THE STACK';
  const featuredBook = !trimmedSearch && books.length > 0 ? books[0] : undefined;

  const editorialIntro = (
    <View style={styles.intro}>
      <Text style={styles.kicker}>{kickerText}</Text>
      <Text style={styles.heroTitle}>A good book awaits.</Text>
      <Text style={styles.heroSubtitle}>Find your next favourite, one page at a time.</Text>
    </View>
  );

  return (
    <Screen>
      <BrandBar
        rightLabel={isLoading || (isError && !data) ? 'THE READING ROOM' : undefined}
        rightActionLabel={!isLoading && !(isError && !data) ? 'Refresh' : undefined}
        onRightAction={!isLoading && !(isError && !data) ? refresh : undefined}
      />

      <SearchBar
        value={text}
        onChangeText={(value) => {
          setIsRefreshing(false);
          setText(value);
        }}
      />

      {isLoading ? (
        <View style={styles.flex}>
          {editorialIntro}
          <BookRowSkeleton />
        </View>
      ) : isError && !data ? (
        // Figma "19 · First-load error": keep the editorial header and offer a clear retry button.
        <View style={styles.flex}>
          {editorialIntro}
          <ErrorView
            kicker="CONNECTION ISSUE"
            title="Books couldn’t load"
            message={getErrorMessage(error, 'Check your connection and try again.')}
            retryLabel="Try again"
            onRetry={refetch}
          />
        </View>
      ) : (
        <FlatList
          data={books}
          keyExtractor={(book) => book.id}
          renderItem={renderItem}
          // Changing the column count needs a fresh list instance.
          key={numColumns}
          numColumns={numColumns}
          contentContainerStyle={[styles.listContent, books.length === 0 && styles.listEmpty]}
          onEndReached={loadMore}
          onEndReachedThreshold={END_REACHED_THRESHOLD}
          initialNumToRender={8}
          maxToRenderPerBatch={8}
          windowSize={7}
          removeClippedSubviews
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={showRefreshing}
              onRefresh={refresh}
              tintColor={theme.colors.primary}
              colors={[theme.colors.primary]}
            />
          }
          ListHeaderComponent={
            <View style={styles.listHeader}>
              {showRefreshing ? (
                // Figma "12 · Refreshing" banner while keeping existing rows visible.
                <View style={styles.statusBanner}>
                  <Feather name="refresh-cw" size={16} color={theme.colors.primaryDark} />
                  <Text style={styles.statusBannerText}>Refreshing your books…</Text>
                </View>
              ) : null}

              <Text style={styles.kicker}>{kickerText}</Text>
              <Text style={styles.heroTitle}>A good book awaits.</Text>
              <Text style={styles.heroSubtitle}>Find your next favourite, one page at a time.</Text>

              {featuredBook ? (
                <EditorsPickCard book={featuredBook} onPress={openDetails} />
              ) : (
                <View style={styles.headerSpacer} />
              )}

              <Text style={styles.sectionTitle}>
                {trimmedSearch ? 'Search results' : 'Browse all books'}
              </Text>
              <Text style={styles.sectionSubtitle}>Scroll to discover more</Text>
            </View>
          }
          ListEmptyComponent={
            <EmptyState
              title="No books found"
              message="Try a different title or author."
              icon="search"
            />
          }
          ListFooterComponent={
            isFetching && page > 1 ? (
              // Figma "13 · Loading more" infinite scroll indicator.
              <View style={styles.footerBlock}>
                <View style={styles.statusBanner}>
                  <ActivityIndicator size="small" color={theme.colors.primaryDark} />
                  <Text style={styles.statusBannerText}>Loading more books…</Text>
                </View>
                <Text style={styles.footerCaption}>
                  You can keep browsing the books already loaded.
                </Text>
              </View>
            ) : isError ? (
              // Figma "14 · Page error": keep loaded books visible and let the user retry.
              <View style={styles.pageErrorCard} accessibilityRole="alert">
                <View style={styles.pageErrorRow}>
                  <Feather
                    name="alert-circle"
                    size={18}
                    color={theme.colors.error}
                    style={styles.pageErrorIcon}
                  />
                  <View style={styles.pageErrorText}>
                    <Text style={styles.pageErrorTitle}>Couldn’t load more books</Text>
                    <Text style={styles.pageErrorSub}>The books above are still available.</Text>
                    <Pressable
                      accessibilityRole="button"
                      accessibilityLabel="Try again"
                      onPress={refetch}
                      style={({ pressed }) => [styles.pageErrorAction, pressed && styles.pressed]}
                    >
                      <Text style={styles.pageErrorActionText}>Try again</Text>
                    </Pressable>
                  </View>
                </View>
              </View>
            ) : !hasMore && books.length > 0 ? (
              // Figma "15 · End of list".
              <View style={styles.footerBlock}>
                <View style={styles.statusBanner}>
                  <Feather name="check" size={17} color={theme.colors.primaryDark} />
                  <Text style={styles.statusBannerText}>You’re all caught up</Text>
                </View>
                <Text style={styles.footerCaption}>
                  You’ve reached the end of this collection.
                </Text>
              </View>
            ) : undefined
          }
          keyboardShouldPersistTaps="handled"
        />
      )}
    </Screen>
  );
};

const styles = StyleSheet.create({
  flex: { flex: 1 },
  intro: {
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.sm,
    paddingBottom: theme.spacing.xs,
  },
  listHeader: {
    paddingHorizontal: theme.spacing.xs,
    paddingTop: theme.spacing.sm,
    paddingBottom: theme.spacing.md,
  },
  headerSpacer: {
    height: theme.spacing.md,
  },
  kicker: {
    ...theme.typography.kicker,
    color: theme.colors.primaryDark,
    marginBottom: theme.spacing.sm,
  },
  heroTitle: {
    ...theme.typography.display,
    color: theme.colors.text,
  },
  heroSubtitle: {
    ...theme.typography.bodySm,
    color: theme.colors.textMuted,
    marginTop: 6,
  },
  sectionTitle: {
    ...theme.typography.sectionTitle,
    color: theme.colors.text,
  },
  sectionSubtitle: {
    fontFamily: theme.fonts.regular,
    fontSize: 13,
    lineHeight: 17,
    color: theme.colors.textMuted,
    marginTop: 4,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: theme.spacing.xl,
  },
  listEmpty: { flexGrow: 1 },
  cell: {
    paddingHorizontal: theme.spacing.xs,
    paddingBottom: 10,
  },
  footerBlock: {
    paddingHorizontal: theme.spacing.xs,
    paddingTop: theme.spacing.smMd,
    paddingBottom: theme.spacing.md,
  },
  statusBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: theme.colors.primarySoft,
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 40,
    marginBottom: theme.spacing.smMd,
  },
  statusBannerText: {
    ...theme.typography.label,
    color: theme.colors.primaryDark,
  },
  footerCaption: {
    ...theme.typography.caption,
    color: theme.colors.textMuted,
  },
  pageErrorCard: {
    marginHorizontal: theme.spacing.xs,
    marginTop: theme.spacing.smMd,
    backgroundColor: theme.colors.errorBg,
    borderRadius: theme.radius.md,
    padding: 14,
  },
  pageErrorRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
  },
  pageErrorIcon: {
    marginTop: 2,
  },
  pageErrorText: {
    flex: 1,
  },
  pageErrorTitle: {
    fontFamily: theme.fonts.semiBold,
    fontSize: 14,
    lineHeight: 18,
    color: theme.colors.error,
  },
  pageErrorSub: {
    fontFamily: theme.fonts.regular,
    fontSize: 13,
    lineHeight: 18,
    color: theme.colors.error,
    marginTop: 3,
  },
  pageErrorAction: {
    alignSelf: 'flex-start',
    minHeight: theme.touchTarget,
    justifyContent: 'center',
    marginTop: 2,
    marginBottom: -10,
  },
  pageErrorActionText: {
    fontFamily: theme.fonts.semiBold,
    fontSize: 14,
    lineHeight: 18,
    color: theme.colors.error,
  },
  pressed: { opacity: 0.7 },
});
