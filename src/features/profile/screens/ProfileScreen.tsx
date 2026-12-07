import { Feather } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { BrandBar } from '../../../shared/components/BrandBar';
import { Button } from '../../../shared/components/Button';
import { Screen } from '../../../shared/components/Screen';
import { theme } from '../../../theme/theme';
import { endSession } from '../../auth/authSlice';
import { selectFavouriteBooks } from '../../favourites/favouritesSlice';

interface InfoRowProps {
  icon: keyof typeof Feather.glyphMap;
  label: string;
  value: string;
  showBorder?: boolean;
}

const InfoRow: React.FC<InfoRowProps> = ({ icon, label, value, showBorder = false }) => (
  <View style={[styles.row, showBorder && styles.rowBorder]}>
    <View style={styles.rowIconWrap}>
      <Feather name={icon} size={theme.sizes.icon.sm} color={theme.colors.primaryDark} />
    </View>
    <View style={styles.rowText}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  </View>
);

// Shows the signed-in reader profile, saved shelf count, and logout action.
export const ProfileScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const favourites = useAppSelector(selectFavouriteBooks);
  const fullName = [user?.firstName, user?.lastName].filter(Boolean).join(' ') || 'Reader';
  const savedLabel =
    favourites.length === 1 ? '1 book on your shelf' : `${favourites.length} books on your shelf`;

  return (
    <Screen scroll padded={false}>
      <BrandBar rightLabel="THE READING ROOM" />

      <View style={styles.body}>
        <Text style={styles.kicker}>YOUR ACCOUNT  /  READER PROFILE</Text>
        <Text style={styles.name}>{fullName}</Text>
        <Text style={styles.subtitle}>Signed in to ReadList.</Text>

        <View style={styles.memberCard}>
          <Text style={styles.memberKicker}>THE POCKET READING CLUB</Text>
          <Text style={styles.memberStat}>{savedLabel}</Text>
          <Text style={styles.memberSub}>
            Your favourites stay saved on this device even after restarting the app.
          </Text>
        </View>

        <View style={styles.card}>
          <InfoRow icon="at-sign" label="Username" value={user?.username ?? '-'} showBorder />
          {/* Accounts created in the app have no email, only DummyJSON users do. */}
          <InfoRow icon="mail" label="Email" value={user?.email ?? 'Not provided'} />
        </View>

        <Button title="Log out" variant="secondary" onPress={() => void dispatch(endSession())} />
      </View>
    </Screen>
  );
};

const styles = StyleSheet.create({
  body: {
    flex: 1,
    paddingHorizontal: theme.spacing.lg,
    paddingTop: theme.spacing.md,
  },
  kicker: {
    ...theme.typography.kicker,
    color: theme.colors.primaryDark,
    marginBottom: theme.spacing.sm,
  },
  name: {
    ...theme.typography.hero,
    color: theme.colors.text,
  },
  subtitle: {
    ...theme.typography.body,
    color: theme.colors.textMuted,
    marginTop: 6,
    marginBottom: theme.spacing.lg,
  },
  memberCard: {
    backgroundColor: theme.colors.heroDark,
    borderRadius: theme.radius.lg,
    padding: 20,
    marginBottom: theme.spacing.md,
  },
  memberKicker: {
    ...theme.typography.kicker,
    color: theme.colors.heroKicker,
    marginBottom: theme.spacing.sm,
  },
  memberStat: {
    ...theme.typography.title,
    color: theme.colors.onPrimary,
  },
  memberSub: {
    ...theme.typography.caption,
    lineHeight: 18,
    color: theme.colors.heroSubtext,
    marginTop: 6,
  },
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 60,
    paddingVertical: theme.spacing.smMd,
  },
  rowBorder: {
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.border,
  },
  rowIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: theme.colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowText: { marginLeft: theme.spacing.smMd, flex: 1 },
  rowLabel: { ...theme.typography.caption, color: theme.colors.textMuted },
  rowValue: { ...theme.typography.subtitle, color: theme.colors.text, marginTop: 2 },
});
