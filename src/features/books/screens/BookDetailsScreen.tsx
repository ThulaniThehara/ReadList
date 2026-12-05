import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

import type { RootStackParamList } from '../../../navigation/types';
import { theme } from '../../../theme/theme';

type Props = NativeStackScreenProps<RootStackParamList, 'BookDetails'>;

// Placeholder: shows the typed bookId param. Real data loading comes in the books phase.
export const BookDetailsScreen: React.FC<Props> = ({ route }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Book: {route.params.bookId}</Text>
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
