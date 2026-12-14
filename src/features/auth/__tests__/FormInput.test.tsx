import { render, screen, userEvent } from '@testing-library/react-native';
import React from 'react';
import { useForm } from 'react-hook-form';

import { FormInput } from '../components/FormInput';

interface Values {
  password: string;
}

const Harness: React.FC<{ error?: string }> = ({ error }) => {
  const { control, setError } = useForm<Values>({ defaultValues: { password: '' } });
  React.useEffect(() => {
    if (error) setError('password', { message: error });
  }, [error, setError]);
  return <FormInput control={control} name="password" label="Password" secureTextEntry />;
};

describe('FormInput', () => {
  it('hides a password by default and reveals it with the eye button', async () => {
    const user = userEvent.setup();
    await render(<Harness />);

    expect(screen.getByLabelText('Password')).toHaveProp('secureTextEntry', true);

    await user.press(screen.getByRole('button', { name: 'Show password' }));
    expect(screen.getByLabelText('Password')).toHaveProp('secureTextEntry', false);

    await user.press(screen.getByRole('button', { name: 'Hide password' }));
    expect(screen.getByLabelText('Password')).toHaveProp('secureTextEntry', true);
  });

  it('shows the validation error text', async () => {
    await render(<Harness error="Password must be at least 6 characters" />);
    expect(await screen.findByText('Password must be at least 6 characters')).toBeOnTheScreen();
  });
});
