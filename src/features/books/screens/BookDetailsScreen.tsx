import { Feather } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

import type { RootStackParamList } from '../../../navigation/types';
import { ErrorView } from '../../../shared/components/ErrorView';
import { LoadingView } from '../../../shared/components/LoadingView';
import { getErrorMessage } from '../../../shared/utils/getErrorMessage';
import { theme } from '../../../theme/theme';
import { FavouriteButton } from '../../favourites/components/FavouriteButton';
import { useGetBookDetailsQuery } from '../api/booksApi';
import { detailsToSummary } from '../utils/bookMapper';
import { getCoverUrl } from '../utils/cover';

type Props = NativeStackScreenProps<RootStackParamList, 'BookDetails'>;

// Receives only the book id and loads its own data (work details plus author names).
export const BookDetailsScreen: React.FC<Props> = ({ route }) => {
  const { bookId } = route.params;
  const { data, error, isLoading, refetch } = useGetBookDetailsQuery(bookId);

  if (isLoading) return <LoadingView />;
  if (!data) {
    return <ErrorView message={getErrorMessage(error, 'Could not load this book')} onRetry={refetch} />;
  }

  const coverUrl = getCoverUrl(data.coverId, 'L');

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {coverUrl ? (
        <Image source={{ uri: coverUrl }} style={styles.cover} resizeMode="contain" />
      ) : (
        <View style={[styles.cover, styles.coverPlaceholder]}>
          <Feather name="book" size={64} color={theme.colors.textMuted} />
        </View>
      )}

      <View style={styles.titleRow}>
        <Text style={styles.title}>{data.title}</Text>
        <FavouriteButton book={detailsToSummary(data)} />
      </View>

      <Text style={styles.meta}>{data.authors.join(', ') || 'Unknown author'}</Text>
      {data.firstPublishDate ? (
        <Text style={styles.meta}>First published {data.firstPublishDate}</Text>
      ) : null}

      <Text style={styles.heading}>Description</Text>
      <Text style={styles.body}>{data.description ?? 'No description available.'}</Text>

      {data.subjects.length > 0 ? (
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
  titleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { ...theme.typography.title, color: theme.colors.text, flex: 1 },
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
