import React from 'react';
import { StyleSheet, Text } from 'react-native';

import { useAppDispatch, useAppSelector } from '../../../app/hooks';
import { endSession } from '../../auth/authSlice';
import { Button } from '../../../shared/components/Button';
import { Screen } from '../../../shared/components/Screen';
import { theme } from '../../../theme/theme';

// Shows the current user and lets them log out (clears the secure token).
export const ProfileScreen: React.FC = () => {
  const dispatch = useAppDispatch();
  const user = useAppSelector((state) => state.auth.user);

  return (
    <Screen scroll>
      <Text style={styles.name}>
        {user?.firstName} {user?.lastName}
      </Text>
      <Text style={styles.username}>@{user?.username}</Text>
      {user?.email ? <Text style={styles.email}>{user.email}</Text> : null}
      <Button title="Log out" variant="secondary" onPress={() => void dispatch(endSession())} />
    </Screen>
  );
};

const styles = StyleSheet.create({
  name: { ...theme.typography.title, color: theme.colors.text, textAlign: 'center' },
  username: { ...theme.typography.body, color: theme.colors.textMuted, textAlign: 'center' },
  email: {
    ...theme.typography.caption,
    color: theme.colors.textMuted,
    textAlign: 'center',
    marginBottom: theme.spacing.lg,
  },
});
