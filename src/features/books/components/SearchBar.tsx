import { Feather } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { theme } from '../../../theme/theme';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
}

// Quiet editorial search input matching Figma form-field styling. Debouncing is done by HomeScreen.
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
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
    paddingLeft: 14,
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.smMd,
  },
  input: {
    flex: 1,
    ...theme.typography.bodySm,
    color: theme.colors.text,
    marginLeft: 10,
    minHeight: theme.touchTarget,
  },
  clear: {
    width: theme.touchTarget,
    height: theme.touchTarget,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
