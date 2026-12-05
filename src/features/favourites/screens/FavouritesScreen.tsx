import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { theme } from '../../../theme/theme';

// Placeholder screen: replaced by the real FavouritesScreen UI in a later phase.
export const FavouritesScreen: React.FC = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Favourites</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.background,
  },
  text: { ...theme.typography.title, color: theme.colors.text },
});
