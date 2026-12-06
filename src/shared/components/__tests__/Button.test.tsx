import { render, screen, userEvent } from '@testing-library/react-native';
import React from 'react';

import { Button } from '../Button';

describe('Button', () => {
  it('shows its title and calls onPress', async () => {
    const user = userEvent.setup();
    const onPress = jest.fn();
    await render(<Button title="Sign in" onPress={onPress} />);

    await user.press(screen.getByRole('button', { name: 'Sign in' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('ignores presses while loading and hides the title', async () => {
    const user = userEvent.setup();
    const onPress = jest.fn();
    await render(<Button title="Sign in" onPress={onPress} loading />);

    expect(screen.queryByText('Sign in')).not.toBeOnTheScreen();
    await user.press(screen.getByRole('button'));
    expect(onPress).not.toHaveBeenCalled();
  });

  it('ignores presses when disabled', async () => {
    const user = userEvent.setup();
    const onPress = jest.fn();
    await render(<Button title="Save" onPress={onPress} disabled />);

    await user.press(screen.getByRole('button', { name: 'Save' }));
    expect(onPress).not.toHaveBeenCalled();
  });
});
