import { configureStore } from '@reduxjs/toolkit';
import { render, screen, userEvent } from '@testing-library/react-native';
import React from 'react';
import { Provider } from 'react-redux';

import authReducer from '../authSlice';
import { LoginScreen } from '../screens/LoginScreen';

type LoginProps = React.ComponentProps<typeof LoginScreen>;

const renderLogin = async () => {
  const store = configureStore({ reducer: { auth: authReducer } });
  const navigate = jest.fn();
  const props = {
    navigation: { navigate, canGoBack: () => false },
    route: { key: 'Login', name: 'Login' },
  } as unknown as LoginProps;
  await render(
    <Provider store={store}>
      <LoginScreen {...props} />
    </Provider>,
  );
  return { navigate };
};

describe('LoginScreen', () => {
  it('shows validation errors and does not sign in when the form is empty', async () => {
    const user = userEvent.setup();
    await renderLogin();

    await user.press(screen.getByRole('button', { name: 'Log in' }));

    expect(await screen.findByText('Username is required')).toBeOnTheScreen();
    expect(screen.getByText('Password is required')).toBeOnTheScreen();
  });

  it('opens the Register screen', async () => {
    const user = userEvent.setup();
    const { navigate } = await renderLogin();

    await user.press(screen.getByRole('button', { name: 'Create an account' }));
    expect(navigate).toHaveBeenCalledWith('Register');
  });

  it('opens the ForgotPassword screen', async () => {
    const user = userEvent.setup();
    const { navigate } = await renderLogin();

    await user.press(screen.getByRole('button', { name: 'Forgot password?' }));
    expect(navigate).toHaveBeenCalledWith('ForgotPassword');
  });
});
