import { Feather } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, Switch, Text, View } from 'react-native';

import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { BrandBar } from '../../../shared/components/BrandBar';
import { Button } from '../../../shared/components/Button';
import { Screen } from '../../../shared/components/Screen';
import { theme, type ThemeMode } from '../../../theme/theme';
import { setThemeMode } from '../../../theme/themeSlice';
import { useTheme } from '../../../theme/useTheme';
import { endSession } from '../../auth/authSlice';
import { selectFavouriteBooks } from '../../favourites/favouritesSlice';

interface InfoRowProps {
  icon: keyof typeof Feather.glyphMap;
  label: string;
  value: string;
  showBorder?: boolean;
}

const InfoRow: React.FC<InfoRowProps> = ({ icon, label, value, showBorder = false }) => {
  const { colors } = useTheme();
  return (
    <View style={[styles.row, showBorder && { borderBottomWidth: 1, borderBottomColor: colors.border }]}>
      <View style={[styles.rowIconWrap, { backgroundColor: colors.primarySoft }]}>
        <Feather name={icon} size={theme.sizes.icon.sm} color={colors.primaryDark} />
      </View>
      <View style={styles.rowText}>
        <Text style={[styles.rowLabel, { color: colors.textMuted }]}>{label}</Text>
        <Text style={[styles.rowValue, { color: colors.text }]}>{value}</Text>
      </View>
    </View>
  );
};

interface ThemeOptionProps {
  mode: ThemeMode;
  label: string;
  icon: keyof typeof Feather.glyphMap;
  selected: boolean;
  onSelect: (mode: ThemeMode) => void;
}

const ThemeOption: React.FC<ThemeOptionProps> = ({ mode, label, icon, selected, onSelect }) => {
  const { colors } = useTheme();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${label} theme`}
      accessibilityState={{ selected }}
      onPress={() => onSelect(mode)}
      style={({ pressed }) => [
        styles.modePill,
        {
          backgroundColor: selected ? colors.primarySoft : colors.background,
          borderColor: selected ? colors.primary : colors.border,
        },
        pressed && styles.pressed,
      ]}
    >
      <Feather
        name={icon}
        size={theme.sizes.icon.sm}
        color={selected ? colors.primaryDark : colors.textMuted}
      />
      <Text
        style={[
          styles.modePillText,
          { color: selected ? colors.primaryDark : colors.textMuted },
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
};

// Shows the signed-in reader profile, Settings (dark mode preference), and logout action.
export const ProfileScreen: React.FC = () => {
  const { colors, mode } = useTheme();
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const favourites = useAppSelector(selectFavouriteBooks);
  const fullName = [user?.firstName, user?.lastName].filter(Boolean).join(' ') || 'Reader';
  const savedLabel =
    favourites.length === 1 ? '1 book on your shelf' : `${favourites.length} books on your shelf`;
  const isDark = mode === 'dark';

  const handleSelectMode = (nextMode: ThemeMode) => {
    dispatch(setThemeMode(nextMode));
  };

  return (
    <Screen scroll padded={false}>
      <BrandBar rightLabel="THE READING ROOM" />

      <View style={styles.body}>
        <Text style={[styles.kicker, { color: colors.primaryDark }]}>
          YOUR ACCOUNT  /  READER PROFILE
        </Text>
        <Text style={[styles.name, { color: colors.text }]}>{fullName}</Text>
        <Text style={[styles.subtitle, { color: colors.textMuted }]}>Signed in to ReadList.</Text>

        <View
          style={[
            styles.memberCard,
            { backgroundColor: colors.heroDark, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.memberKicker, { color: colors.heroKicker }]}>
            THE POCKET READING CLUB
          </Text>
          <Text style={[styles.memberStat, { color: colors.onPrimary }]}>{savedLabel}</Text>
          <Text style={[styles.memberSub, { color: colors.heroSubtext }]}>
            Your favourites stay saved on this device even after restarting the app.
          </Text>
        </View>

        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <InfoRow icon="at-sign" label="Username" value={user?.username ?? '-'} showBorder />
          {/* Accounts created in the app have no email, only DummyJSON users do. */}
          <InfoRow icon="mail" label="Email" value={user?.email ?? 'Not provided'} />
        </View>

        <View style={styles.settingsHeader}>
          <Text style={[styles.kicker, { color: colors.primaryDark }]}>
            SETTINGS  /  APPEARANCE
          </Text>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>Settings</Text>
        </View>

        <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={[styles.settingRow, { borderBottomColor: colors.border }]}>
            <View style={[styles.rowIconWrap, { backgroundColor: colors.primarySoft }]}>
              <Feather
                name={isDark ? 'moon' : 'sun'}
                size={theme.sizes.icon.sm}
                color={colors.primaryDark}
              />
            </View>
            <View style={styles.rowText}>
              <Text style={[styles.rowValue, { color: colors.text }]}>Dark mode</Text>
              <Text style={[styles.rowLabel, { color: colors.textMuted }]}>
                Remembered after restarting the app
              </Text>
            </View>
            <Switch
              accessibilityLabel="Dark mode"
              value={isDark}
              onValueChange={(enabled) => handleSelectMode(enabled ? 'dark' : 'light')}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={colors.onPrimary}
            />
          </View>

          <View style={styles.modePicker}>
            <ThemeOption
              mode="light"
              label="Light"
              icon="sun"
              selected={!isDark}
              onSelect={handleSelectMode}
            />
            <ThemeOption
              mode="dark"
              label="Dark"
              icon="moon"
              selected={isDark}
              onSelect={handleSelectMode}
            />
          </View>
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
    marginBottom: theme.spacing.sm,
  },
  name: {
    ...theme.typography.hero,
  },
  subtitle: {
    ...theme.typography.body,
    marginTop: 6,
    marginBottom: theme.spacing.lg,
  },
  memberCard: {
    borderRadius: theme.radius.lg,
    borderWidth: 1,
    padding: 20,
    marginBottom: theme.spacing.md,
  },
  memberKicker: {
    ...theme.typography.kicker,
    marginBottom: theme.spacing.sm,
  },
  memberStat: {
    ...theme.typography.title,
  },
  memberSub: {
    ...theme.typography.caption,
    lineHeight: 18,
    marginTop: 6,
  },
  settingsHeader: {
    marginTop: theme.spacing.sm,
    marginBottom: theme.spacing.smMd,
  },
  sectionTitle: {
    ...theme.typography.title,
  },
  card: {
    borderRadius: theme.radius.md,
    borderWidth: 1,
    paddingHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 60,
    paddingVertical: theme.spacing.smMd,
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 64,
    paddingVertical: theme.spacing.smMd,
    borderBottomWidth: 1,
  },
  rowIconWrap: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowText: { marginLeft: theme.spacing.smMd, flex: 1, paddingRight: theme.spacing.sm },
  rowLabel: { ...theme.typography.caption, marginTop: 2 },
  rowValue: { ...theme.typography.subtitle },
  modePicker: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
    paddingVertical: theme.spacing.smMd,
  },
  modePill: {
    flex: 1,
    minHeight: theme.touchTarget,
    borderRadius: theme.radius.sm,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.sm,
  },
  modePillText: {
    ...theme.typography.label,
  },
  pressed: { opacity: 0.75 },
});
