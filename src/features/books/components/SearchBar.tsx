import { Feather } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { theme } from '../../../theme/theme';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
}

// Search field with a clear button. Debouncing is done by the screen with useDebounce.
export const SearchBar: React.FC<SearchBarProps> = ({ value, onChangeText }) => {
  return (
    <View style={styles.container}>
      <Feather name="search" size={theme.sizes.icon.sm} color={theme.colors.textMuted} />
      <TextInput
        accessibilityLabel="Search books"
        value={value}
        onChangeText={onChangeText}
        placeholder="Search books or authors"
        placeholderTextColor={theme.colors.textMuted}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        style={styles.input}
      />
      {value.length > 0 ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Clear search"
          onPress={() => onChangeText('')}
          style={styles.clear}
        >
          <Feather name="x" size={theme.sizes.icon.sm} color={theme.colors.textMuted} />
        </Pressable>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: theme.touchTarget,
    backgroundColor: theme.colors.card,
    borderRadius: theme.radius.lg,
    ...theme.shadows.card,
    paddingLeft: theme.spacing.md,
    marginHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  input: {
    flex: 1,
    ...theme.typography.body,
    color: theme.colors.text,
    marginLeft: theme.spacing.sm,
    minHeight: theme.touchTarget,
  },
  clear: {
    width: theme.touchTarget,
    height: theme.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
