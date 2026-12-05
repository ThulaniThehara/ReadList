import AsyncStorage from '@react-native-async-storage/async-storage';

import type { BookSummary } from '../books/types';

// Favourites are stored as one JSON object (id -> BookSummary snapshot).
// Tokens never go here: they live in SecureStore.
export const FAVOURITES_KEY = 'readlist:favourites';

export type FavouriteItems = Record<string, BookSummary>;

export async function loadFavourites(): Promise<FavouriteItems> {
  try {
    const raw = await AsyncStorage.getItem(FAVOURITES_KEY);
    return raw ? (JSON.parse(raw) as FavouriteItems) : {};
  } catch {
    // Corrupt or unreadable data: start with an empty list instead of crashing.
    return {};
  }
}

export async function saveFavourites(items: FavouriteItems): Promise<void> {
  try {
    await AsyncStorage.setItem(FAVOURITES_KEY, JSON.stringify(items));
  } catch {
    // Saving is best effort: the in-memory list keeps working.
  }
}
