import { configureStore } from '@reduxjs/toolkit';
import { render, screen, userEvent } from '@testing-library/react-native';
import React from 'react';
import { Provider } from 'react-redux';

import favouritesReducer from '../../favourites/favouritesSlice';
import { BookCard } from '../components/BookCard';
import type { BookSummary } from '../types';

const book: BookSummary = {
  id: '/works/OL1W',
  title: 'Dune',
  authors: ['Frank Herbert'],
  firstPublishYear: 1965,
};

const renderCard = async (onPress = jest.fn()) => {
  const store = configureStore({ reducer: { favourites: favouritesReducer } });
  await render(
    <Provider store={store}>
      <BookCard book={book} onPress={onPress} />
    </Provider>,
  );
  return { store, onPress };
};

describe('BookCard', () => {
  it('renders the title, author and year', async () => {
    await renderCard();
    expect(screen.getByText('Dune')).toBeOnTheScreen();
    expect(screen.getByText('Frank Herbert')).toBeOnTheScreen();
    expect(screen.getByText('1965')).toBeOnTheScreen();
  });

  it('calls onPress with the book id only', async () => {
    const user = userEvent.setup();
    const { onPress } = await renderCard();
    await user.press(screen.getByRole('button', { name: 'Dune by Frank Herbert' }));
    expect(onPress).toHaveBeenCalledWith('/works/OL1W');
  });

  it('adds the book to favourites when the heart is pressed', async () => {
    const user = userEvent.setup();
    const { store } = await renderCard();
    await user.press(screen.getByRole('button', { name: 'Add to favourites' }));
    expect(store.getState().favourites.items['/works/OL1W']).toEqual(book);
    expect(screen.getByRole('button', { name: 'Remove from favourites' })).toBeOnTheScreen();
  });
});
