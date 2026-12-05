import type { BookSummary } from '../../books/types';
import reducer, {
  hydrateFavourites,
  removeFavourite,
  selectFavouriteBooks,
  selectIsFavourite,
  toggleFavourite,
  type FavouritesState,
} from '../favouritesSlice';

const book = (id: string): BookSummary => ({ id, title: `Title ${id}`, authors: ['Author'] });
const empty: FavouritesState = { items: {}, hydrated: false };

describe('favouritesSlice', () => {
  it('adds a book to favourites', () => {
    const state = reducer(empty, toggleFavourite(book('/works/OL1W')));
    expect(selectIsFavourite({ favourites: state }, '/works/OL1W')).toBe(true);
  });

  it('removes a book when toggled a second time', () => {
    const added = reducer(empty, toggleFavourite(book('/works/OL1W')));
    const removed = reducer(added, toggleFavourite(book('/works/OL1W')));
    expect(removed.items).toEqual({});
  });

  it('removes a book by id', () => {
    const added = reducer(empty, toggleFavourite(book('/works/OL1W')));
    expect(reducer(added, removeFavourite('/works/OL1W')).items).toEqual({});
  });

  it('loads persisted favourites and marks the state hydrated', () => {
    const saved = { '/works/OL2W': book('/works/OL2W') };
    const state = reducer(empty, hydrateFavourites(saved));
    expect(state.hydrated).toBe(true);
    expect(selectFavouriteBooks({ favourites: state })).toEqual([book('/works/OL2W')]);
  });

  it('keeps a favourite added before hydration finished', () => {
    const early = reducer(empty, toggleFavourite(book('/works/OL1W')));
    const state = reducer(early, hydrateFavourites({ '/works/OL2W': book('/works/OL2W') }));
    expect(Object.keys(state.items).sort()).toEqual(['/works/OL1W', '/works/OL2W']);
  });
});
