import { Feather } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import type { RootStackParamList } from '../../../navigation/types';
import { Button } from '../../../shared/components/Button';
import { ErrorView } from '../../../shared/components/ErrorView';
import { LoadingView } from '../../../shared/components/LoadingView';
import { getErrorMessage } from '../../../shared/utils/getErrorMessage';
import { theme } from '../../../theme/theme';
import { selectIsFavourite, toggleFavourite } from '../../favourites/favouritesSlice';
import { useGetBookDetailsQuery } from '../api/booksApi';
import { detailsToSummary } from '../utils/bookMapper';
import { getCoverUrl } from '../utils/cover';

type Props = NativeStackScreenProps<RootStackParamList, 'BookDetails'>;

// Receives only the book id and loads its own data (work details plus author names).
// If loading fails (e.g. offline) but the book is a favourite, its saved snapshot is shown instead.
export const BookDetailsScreen: React.FC<Props> = ({ route }) => {
  const { bookId } = route.params;
  const dispatch = useAppDispatch();
  const { data, error, isLoading, refetch } = useGetBookDetailsQuery(bookId);
  const snapshot = useAppSelector((state) => state.favourites.items[bookId]);
  const isFavourite = useAppSelector((state) => selectIsFavourite(state, bookId));

  if (isLoading) return <LoadingView />;

  // The favourite toggle stores a BookSummary built from the details, or the existing snapshot.
  const summary = data ? detailsToSummary(data) : snapshot;
  if (!summary) {
    return <ErrorView message={getErrorMessage(error, 'Could not load this book')} onRetry={refetch} />;
  }

  const coverUrl = getCoverUrl(summary.coverId, 'L');

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {!data ? (
        <View style={styles.notice}>
          <Text style={styles.noticeText}>Full details are unavailable right now.</Text>
          <Button title="Retry" variant="secondary" onPress={refetch} />
        </View>
      ) : null}

      {coverUrl ? (
        <Image source={{ uri: coverUrl }} style={styles.cover} resizeMode="contain" />
      ) : (
        <View style={[styles.cover, styles.coverPlaceholder]}>
          <Feather name="book" size={64} color={theme.colors.textMuted} />
        </View>
      )}

      <Text style={styles.title}>{summary.title}</Text>
      <Text style={styles.meta}>{summary.authors.join(', ') || 'Unknown author'}</Text>
      {summary.firstPublishYear ? (
        <Text style={styles.meta}>First published {summary.firstPublishYear}</Text>
      ) : null}

      <View style={styles.favouriteButton}>
        <Button
          title={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
          variant={isFavourite ? 'secondary' : 'primary'}
          onPress={() => dispatch(toggleFavourite(summary))}
        />
      </View>

      <Text style={styles.heading}>Description</Text>
      <Text style={styles.body}>{data?.description ?? 'No description available.'}</Text>

      {data && data.subjects.length > 0 ? (
        <>
          <Text style={styles.heading}>Subjects</Text>
          <View style={styles.subjects}>
            {data.subjects.slice(0, 12).map((subject) => (
              <View key={subject} style={styles.chip}>
                <Text style={styles.chipText}>{subject}</Text>
              </View>
            ))}
          </View>
        </>
      ) : null}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: theme.spacing.md, paddingBottom: theme.spacing.xl },
  cover: { width: '100%', height: 280, marginBottom: theme.spacing.md },
  coverPlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
  },
  title: { ...theme.typography.title, color: theme.colors.text },
  favouriteButton: { marginTop: theme.spacing.md },
  notice: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  noticeText: { ...theme.typography.body, color: theme.colors.text, marginBottom: theme.spacing.sm },
  meta: { ...theme.typography.body, color: theme.colors.textMuted, marginTop: theme.spacing.xs },
  heading: {
    ...theme.typography.body,
    fontWeight: '700',
    color: theme.colors.text,
    marginTop: theme.spacing.lg,
    marginBottom: theme.spacing.sm,
  },
  body: { ...theme.typography.body, color: theme.colors.text, lineHeight: 24 },
  subjects: { flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.sm },
  chip: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
  },
  chipText: { ...theme.typography.caption, color: theme.colors.primary },
});
