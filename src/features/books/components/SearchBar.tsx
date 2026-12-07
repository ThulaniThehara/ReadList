import { Feather } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { theme } from '../../../theme/theme';
import { useTheme } from '../../../theme/useTheme';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
}

// Quiet editorial search input matching Figma form-field styling. Debouncing is done by HomeScreen.
export const SearchBar: React.FC<SearchBarProps> = ({ value, onChangeText }) => {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Feather name="search" size={theme.sizes.icon.sm} color={colors.textMuted} />
      <TextInput
        accessibilityLabel="Search books"
        value={value}
        onChangeText={onChangeText}
        placeholder="Search books or authors"
        placeholderTextColor={colors.textMuted}
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="search"
        style={[styles.input, { color: colors.text }]}
      />
      {value.length > 0 ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Clear search"
          onPress={() => onChangeText('')}
          style={styles.clear}
        >
          <Feather name="x" size={theme.sizes.icon.sm} color={colors.textMuted} />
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
    borderRadius: theme.radius.md,
    borderWidth: 1,
    paddingLeft: 14,
    marginHorizontal: theme.spacing.lg,
    marginBottom: theme.spacing.smMd,
  },
  input: {
    flex: 1,
    ...theme.typography.bodySm,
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
