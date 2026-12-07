import { DarkTheme, DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { useEffect, useMemo } from 'react';

import { useAppDispatch, useAppSelector } from '../app/hooks';
import { restoreSession } from '../features/auth/authSlice';
import { BookDetailsScreen } from '../features/books/screens/BookDetailsScreen';
import { LoadingView } from '../shared/components/LoadingView';
import { useTheme } from '../theme/useTheme';
import { AuthNavigator } from './AuthNavigator';
import { MainTabs } from './MainTabs';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

// Restores the saved session on launch, then switches between the auth flow and the main app.
export const RootNavigator: React.FC = () => {
  const dispatch = useAppDispatch();
  const status = useAppSelector((state) => state.auth.status);
  const token = useAppSelector((state) => state.auth.token);
  const activeTheme = useTheme();

  useEffect(() => {
    void dispatch(restoreSession());
  }, [dispatch]);

  const navigationTheme = useMemo(() => {
    const base = activeTheme.mode === 'dark' ? DarkTheme : DefaultTheme;
    return {
      ...base,
      colors: {
        ...base.colors,
        primary: activeTheme.colors.primary,
        background: activeTheme.colors.background,
        card: activeTheme.colors.card,
        text: activeTheme.colors.text,
        border: activeTheme.colors.border,
        notification: activeTheme.colors.primary,
      },
    };
  }, [activeTheme]);

  if (status === 'loading') {
    return <LoadingView message="Opening the reading room…" />;
  }

  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
          contentStyle: { backgroundColor: activeTheme.colors.background },
        }}
      >
        {token ? (
          <>
            <Stack.Screen name="Main" component={MainTabs} />
            <Stack.Screen name="BookDetails" component={BookDetailsScreen} />
          </>
        ) : (
          <Stack.Screen name="Auth" component={AuthNavigator} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
