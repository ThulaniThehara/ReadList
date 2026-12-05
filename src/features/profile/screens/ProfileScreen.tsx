import { Feather } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { Button } from '../../../shared/components/Button';
import { Screen } from '../../../shared/components/Screen';
import { theme } from '../../../theme/theme';
import { endSession } from '../../auth/authSlice';

interface InfoRowProps {
  icon: keyof typeof Feather.glyphMap;
  label: string;
  value: string;
}

const InfoRow: React.FC<InfoRowProps> = ({ icon, label, value }) => (
  <View style={styles.row}>
    <Feather name={icon} size={theme.sizes.icon.sm} color={theme.colors.primary} />
    <View style={styles.rowText}>
      <Text style={styles.rowLabel}>{label}</Text>
      <Text style={styles.rowValue}>{value}</Text>
    </View>
  </View>
);

// Shows the signed-in user and lets them log out.
export const ProfileScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);
  const fullName = [user?.firstName, user?.lastName].filter(Boolean).join(' ') || 'Reader';

  return (
    <Screen scroll>
      <View style={styles.avatar}>
        <Feather name="user" size={theme.sizes.icon.lg} color={theme.colors.primary} />
      </View>
      <Text style={styles.name}>{fullName}</Text>

      <View style={styles.card}>
        <InfoRow icon="at-sign" label="Username" value={user?.username ?? '-'} />
        {/* Accounts created in the app have no email, only DummyJSON users do. */}
        <InfoRow icon="mail" label="Email" value={user?.email ?? 'Not provided'} />
      </View>

      <Button title="Log out" variant="secondary" onPress={() => void dispatch(endSession())} />
    </Screen>
  );
};

const styles = StyleSheet.create({
  avatar: {
    alignSelf: 'center',
    width: theme.sizes.avatar,
    height: theme.sizes.avatar,
    borderRadius: theme.radius.pill,
    backgroundColor: theme.colors.primarySoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.md,
  },
  name: {
    ...theme.typography.display,
    color: theme.colors.text,
    textAlign: 'center',
    marginBottom: theme.spacing.lg,
  },
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.lg,
    ...theme.shadows.card,
  },
  row: { flexDirection: 'row', alignItems: 'center', minHeight: theme.touchTarget },
  rowText: { marginLeft: theme.spacing.md, flex: 1 },
  rowLabel: { ...theme.typography.caption, color: theme.colors.textMuted },
  rowValue: { ...theme.typography.body, color: theme.colors.text },
});
