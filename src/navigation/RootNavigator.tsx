import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React, { useEffect } from 'react';

import { useAppDispatch, useAppSelector } from '../app/hooks';
import { restoreSession } from '../features/auth/authSlice';
import { BookDetailsScreen } from '../features/books/screens/BookDetailsScreen';
import { LoadingView } from '../shared/components/LoadingView';
import { AuthNavigator } from './AuthNavigator';
import { MainTabs } from './MainTabs';
import { theme } from '../theme/theme';
import type { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

// Restores the saved session on launch, then switches between the auth flow and the main app.
export const RootNavigator: React.FC = () => {
  const dispatch = useAppDispatch();
  const status = useAppSelector((state) => state.auth.status);
  const token = useAppSelector((state) => state.auth.token);

  useEffect(() => {
    void dispatch(restoreSession());
  }, [dispatch]);

  if (status === 'loading') {
    return <LoadingView message="Loading..." />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerTintColor: theme.colors.primary,
          headerTitleStyle: { color: theme.colors.text },
          headerStyle: { backgroundColor: theme.colors.background },
          headerShadowVisible: false,
          contentStyle: { backgroundColor: theme.colors.background },
        }}
      >
        {token ? (
          <>
            <Stack.Screen name="Main" component={MainTabs} options={{ headerShown: false }} />
            <Stack.Screen
              name="BookDetails"
              component={BookDetailsScreen}
              options={{ title: 'Book Details' }}
            />
          </>
        ) : (
          <Stack.Screen name="Auth" component={AuthNavigator} options={{ headerShown: false }} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
