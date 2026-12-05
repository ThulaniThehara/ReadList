import React from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { theme } from '../../theme/theme';

interface ScreenProps {
  children: React.ReactNode;
  // Scrollable, keyboard-aware layout used by the forms.
  scroll?: boolean;
}

// Common screen container with safe-area handling.
export const Screen: React.FC<ScreenProps> = ({ children, scroll = false }) => {
  if (scroll) {
    return (
      <SafeAreaView style={styles.safe}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
          >
            {children}
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    );
  }
  return <SafeAreaView style={styles.safe}>{children}</SafeAreaView>;
};

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: theme.colors.background },
  flex: { flex: 1 },
  scrollContent: { flexGrow: 1, padding: theme.spacing.lg, justifyContent: 'center' },
});
