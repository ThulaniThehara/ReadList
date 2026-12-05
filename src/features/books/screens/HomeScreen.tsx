import React from 'react';
import { StyleSheet, Text } from 'react-native';

import { useAppSelector } from '../../../app/hooks';
import { Screen } from '../../../shared/components/Screen';
import { theme } from '../../../theme/theme';

// Placeholder list area: the infinite-scroll book list is built in the books phase.
export const HomeScreen: React.FC = () => {
  const user = useAppSelector((state) => state.auth.user);

  return (
    <Screen>
      <Text style={styles.greeting}>Hello, {user?.firstName ?? 'reader'}</Text>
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
