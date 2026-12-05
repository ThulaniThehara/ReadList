import React from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { theme } from '../../theme/theme';

interface ScreenProps {
  children: React.ReactNode;
  // Scrollable, keyboard-aware layout used by forms and profile-style screens.
  scroll?: boolean;
}

// Common screen container: safe-area insets, and for scroll screens a keyboard-avoiding,
// centred column that stops growing on tablets (formMaxWidth).
export const Screen: React.FC<ScreenProps> = ({ children, scroll = false }) => {
  if (scroll) {
    return (
      <SafeAreaView style={styles.safe}>
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
          <ScrollView
            contentContainerStyle={styles.scrollContent}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View style={styles.column}>{children}</View>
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
  column: { width: '100%', maxWidth: theme.layout.formMaxWidth, alignSelf: 'center' },
});
