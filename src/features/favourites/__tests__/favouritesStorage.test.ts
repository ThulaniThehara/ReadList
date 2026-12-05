import AsyncStorage from '@react-native-async-storage/async-storage';

import { FAVOURITES_KEY, loadFavourites, saveFavourites } from '../favouritesStorage';

jest.mock('@react-native-async-storage/async-storage', () =>
  jest.requireActual('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

const items = { '/works/OL1W': { id: '/works/OL1W', title: 'Dune', authors: ['Frank Herbert'] } };

describe('favouritesStorage', () => {
  beforeEach(() => AsyncStorage.clear());

  it('returns an empty object when nothing is saved', async () => {
    expect(await loadFavourites()).toEqual({});
  });

  it('round-trips saved favourites', async () => {
    await saveFavourites(items);
    expect(await loadFavourites()).toEqual(items);
  });

  it('falls back to an empty object when the stored data is corrupt', async () => {
    await AsyncStorage.setItem(FAVOURITES_KEY, '{not json');
    expect(await loadFavourites()).toEqual({});
  });
});
