import { render, screen, userEvent } from '@testing-library/react-native';
import React from 'react';

import { ErrorView } from '../ErrorView';

describe('ErrorView', () => {
  it('shows the message and retries when Retry is pressed', async () => {
    const user = userEvent.setup();
    const onRetry = jest.fn();
    await render(<ErrorView message="Network error" onRetry={onRetry} />);

    expect(screen.getByText('Network error')).toBeOnTheScreen();
    await user.press(screen.getByRole('button', { name: 'Retry' }));
    expect(onRetry).toHaveBeenCalledTimes(1);
  });
});
