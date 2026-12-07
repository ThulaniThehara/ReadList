import AsyncStorage from '@react-native-async-storage/async-storage';
import { configureStore } from '@reduxjs/toolkit';
import { fireEvent, render, screen, userEvent, waitFor } from '@testing-library/react-native';
import React from 'react';
import { Provider } from 'react-redux';

import { listenerMiddleware } from '../../../app/listenerMiddleware';
import themeReducer from '../../../theme/themeSlice';
import { THEME_MODE_KEY } from '../../../theme/themeStorage';
import authReducer from '../../auth/authSlice';
import favouritesReducer from '../../favourites/favouritesSlice';
import { ProfileScreen } from '../screens/ProfileScreen';

const renderProfile = async () => {
  const store = configureStore({
    reducer: {
      auth: authReducer,
      favourites: favouritesReducer,
      theme: themeReducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().prepend(listenerMiddleware.middleware),
    preloadedState: {
      auth: {
        user: {
          id: 1,
          username: 'emilys',
          firstName: 'Emily',
          lastName: 'Johnson',
          email: 'emily@example.com',
        },
        token: 'token-123',
        status: 'authenticated' as const,
      },
      favourites: { items: {}, hydrated: true },
      theme: { mode: 'light' as const, hydrated: true },
    },
  });

  await render(
    <Provider store={store}>
      <ProfileScreen />
    </Provider>,
  );

  return { store };
};

describe('ProfileScreen Settings & Dark Mode', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  it('renders reader info and the Settings dark mode controls', async () => {
    await renderProfile();

    expect(screen.getByText('Emily Johnson')).toBeOnTheScreen();
    expect(screen.getByText('emilys')).toBeOnTheScreen();
    expect(screen.getByText('Settings')).toBeOnTheScreen();
    expect(screen.getByRole('switch', { name: 'Dark mode' })).toHaveProp('value', false);
  });

  it('switches to dark mode via the toggle and persists the choice', async () => {
    const { store } = await renderProfile();

    await fireEvent(screen.getByRole('switch', { name: 'Dark mode' }), 'valueChange', true);

    expect(store.getState().theme.mode).toBe('dark');
    expect(screen.getByRole('switch', { name: 'Dark mode' })).toHaveProp('value', true);
    await waitFor(async () => {
      expect(await AsyncStorage.getItem(THEME_MODE_KEY)).toBe('dark');
    });
  });

  it('switches between Dark and Light using the theme selector buttons', async () => {
    const user = userEvent.setup();
    const { store } = await renderProfile();

    await user.press(screen.getByRole('button', { name: 'Dark theme' }));
    expect(store.getState().theme.mode).toBe('dark');

    await user.press(screen.getByRole('button', { name: 'Light theme' }));
    expect(store.getState().theme.mode).toBe('light');
  });
});
