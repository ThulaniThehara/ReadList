import { Feather } from '@expo/vector-icons';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Image } from 'expo-image';
import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import detailsOrbitIllustration from '../../../../assets/illustrations/details-orbit.svg';
import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import type { RootStackParamList } from '../../../navigation/types';
import { BrandBar } from '../../../shared/components/BrandBar';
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
// Matches Figma "07 · Book details" and "08 · Details saved".
export const BookDetailsScreen: React.FC<Props> = ({ route, navigation }) => {
  const { bookId } = route.params;
  const dispatch = useAppDispatch();
  const { data, error, isLoading, refetch } = useGetBookDetailsQuery(bookId);
  const snapshot = useAppSelector((state) => state.favourites.items[bookId]);
  const isFavourite = useAppSelector((state) => selectIsFavourite(state, bookId));

  if (isLoading) {
    return (
      <SafeAreaView style={styles.safe} edges={['top', 'left', 'right', 'bottom']}>
        <BrandBar onBack={() => navigation.goBack()} titleOnly="Book details" />
        <LoadingView message="Loading book details…" />
      </SafeAreaView>
    );
  }

  // The favourite toggle stores a BookSummary built from the details, or the existing snapshot.
  const summary = data ? detailsToSummary(data) : snapshot;
  if (!summary) {
    return (
      <SafeAreaView style={styles.safe} edges={['top', 'left', 'right', 'bottom']}>
        <BrandBar onBack={() => navigation.goBack()} titleOnly="Book details" />
        <ErrorView
          kicker="CONNECTION ISSUE"
          title="Book couldn’t load"
          message={getErrorMessage(error, 'Could not load this book')}
          retryLabel="Try again"
          onRetry={refetch}
        />
      </SafeAreaView>
    );
  }

  const coverUrl = getCoverUrl(summary.coverId, 'L');
  const kickerSubjects = data?.subjects.slice(0, 2).map((s) => s.toUpperCase()).join('  /  ');
  const kicker = kickerSubjects || 'OPEN LIBRARY  /  EDITION';
  const publishedValue = summary.firstPublishYear
    ? String(summary.firstPublishYear)
    : data?.firstPublishDate || '—';
  const subjectCount = data && data.subjects.length > 0 ? String(data.subjects.length) : '—';

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'left', 'right']}>
      <BrandBar onBack={() => navigation.goBack()} titleOnly="Book details" />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.column}>
          {!data ? (
            <View style={styles.notice}>
              <Text style={styles.noticeText}>Full details are unavailable right now.</Text>
              <Button title="Try again" variant="secondary" onPress={refetch} />
            </View>
          ) : null}

          <View style={styles.showcase}>
            <Image
              source={detailsOrbitIllustration}
              style={styles.orbit}
              contentFit="contain"
              accessible={false}
            />
            {coverUrl ? (
              <Image
                source={{ uri: coverUrl }}
                style={styles.cover}
                contentFit="cover"
                transition={150}
                cachePolicy="memory-disk"
              />
            ) : (
              <View style={[styles.cover, styles.coverPlaceholder]}>
                <View style={styles.coverSpine} />
                <Feather name="book" size={36} color={theme.colors.heroCoverAccent} />
              </View>
            )}
          </View>

          <Text style={styles.kicker} numberOfLines={1}>
            {kicker}
          </Text>
          <Text style={styles.title}>{summary.title}</Text>
          <Text style={styles.author}>{summary.authors.join(', ') || 'Unknown author'}</Text>

          <View style={styles.metaRow}>
            <View style={styles.metaCard}>
              <Text style={styles.metaValue} numberOfLines={1}>
                {publishedValue}
              </Text>
              <Text style={styles.metaLabel}>Published</Text>
            </View>
            <View style={styles.metaCard}>
              <Text style={styles.metaValue} numberOfLines={1}>
                {subjectCount}
              </Text>
              <Text style={styles.metaLabel}>Subjects</Text>
            </View>
            <View style={styles.metaCard}>
              <Text style={styles.metaValue} numberOfLines={1}>
                {isFavourite ? 'Saved' : 'Browse'}
              </Text>
              <Text style={styles.metaLabel}>Shelf</Text>
            </View>
          </View>

          <Text style={styles.heading}>About the book</Text>
          <Text style={styles.body}>{data?.description ?? 'No description available.'}</Text>

          {data && data.subjects.length > 0 ? (
            <View style={styles.subjectsBlock}>
              <Text style={styles.subjectsKicker}>SUBJECTS</Text>
              <View style={styles.subjects}>
                {data.subjects.slice(0, 10).map((subject) => (
                  <View key={subject} style={styles.chip}>
                    <Text style={styles.chipText}>{subject}</Text>
                  </View>
                ))}
              </View>
            </View>
          ) : null}

          {isFavourite ? (
            <View style={styles.savedBanner}>
              <Feather name="check" size={17} color={theme.colors.primaryDark} />
              <Text style={styles.savedBannerText}>Saved to your favourites</Text>
            </View>
          ) : null}
        </View>
      </ScrollView>

      <SafeAreaView style={styles.bottomBar} edges={['bottom']}>
        <View style={styles.bottomInner}>
          <Button
            title={isFavourite ? 'Remove from favourites' : 'Add to favourites'}
            variant={isFavourite ? 'secondary' : 'primary'}
            onPress={() => dispatch(toggleFavourite(summary))}
          />
        </View>
      </SafeAreaView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  scroll: { flex: 1 },
  content: {
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.sm,
    paddingBottom: theme.spacing.xl,
  },
  column: {
    width: '100%',
    maxWidth: theme.layout.formMaxWidth,
    alignSelf: 'center',
  },
  notice: {
    backgroundColor: theme.colors.errorBg,
    borderRadius: theme.radius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  noticeText: {
    ...theme.typography.bodySm,
    color: theme.colors.error,
    marginBottom: theme.spacing.smMd,
  },
  showcase: {
    height: 216,
    backgroundColor: theme.colors.heroDark,
    borderRadius: theme.radius.lg,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    marginBottom: 22,
  },
  orbit: {
    position: 'absolute',
    width: 342,
    height: 216,
  },
  cover: {
    width: 108,
    height: 154,
    borderRadius: theme.radius.sm,
    backgroundColor: theme.colors.heroCoverBg,
    overflow: 'hidden',
  },
  coverPlaceholder: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  coverSpine: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 5,
    backgroundColor: theme.colors.heroCoverAccent,
    opacity: 0.25,
  },
  kicker: {
    ...theme.typography.kicker,
    color: theme.colors.primaryDark,
    marginBottom: theme.spacing.sm,
  },
  title: {
    fontFamily: theme.fonts.display,
    fontSize: 33,
    lineHeight: 39,
    color: theme.colors.text,
  },
  author: {
    fontFamily: theme.fonts.medium,
    fontSize: 15,
    lineHeight: 20,
    color: theme.colors.textMuted,
    marginTop: theme.spacing.sm,
  },
  metaRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
    marginTop: 20,
  },
  metaCard: {
    flex: 1,
    minHeight: 59,
    backgroundColor: theme.colors.card,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius.sm,
    paddingHorizontal: 10,
    paddingVertical: 8,
    justifyContent: 'center',
  },
  metaValue: {
    ...theme.typography.subtitle,
    color: theme.colors.text,
  },
  metaLabel: {
    fontFamily: theme.fonts.regular,
    fontSize: 11,
    lineHeight: 14,
    color: theme.colors.textMuted,
    marginTop: 4,
  },
  heading: {
    ...theme.typography.title,
    color: theme.colors.text,
    marginTop: theme.spacing.lg,
    marginBottom: theme.spacing.sm,
  },
  body: {
    ...theme.typography.bodySm,
    lineHeight: 21,
    color: theme.colors.textMuted,
  },
  subjectsBlock: {
    marginTop: theme.spacing.lg,
  },
  subjectsKicker: {
    ...theme.typography.kicker,
    color: theme.colors.textMuted,
    marginBottom: theme.spacing.sm,
  },
  subjects: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
  chip: {
    backgroundColor: theme.colors.primarySoft,
    borderRadius: theme.radius.pill,
    paddingHorizontal: theme.spacing.smMd,
    paddingVertical: 5,
  },
  chipText: {
    fontFamily: theme.fonts.semiBold,
    fontSize: 12,
    color: theme.colors.primaryDark,
  },
  savedBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: theme.colors.primarySoft,
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 40,
    marginTop: theme.spacing.lg,
  },
  savedBannerText: {
    ...theme.typography.label,
    color: theme.colors.primaryDark,
  },
  bottomBar: {
    backgroundColor: theme.colors.card,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  bottomInner: {
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: 12,
    width: '100%',
    maxWidth: theme.layout.formMaxWidth + theme.spacing.lg * 2,
    alignSelf: 'center',
  },
});
