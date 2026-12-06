# Demo video script (3 minutes maximum)

Record the phone screen with your voice. Do the flow once first, so nothing is a surprise.
Before recording: clear the app data so you start logged out, and make sure you have internet.

## Part 1: app flow (about 1 minute)

1. **Login** (0:00): type `emilys` / `emilyspass`. Tap the eye icon to show the password, then Sign in. Say "validation is Zod, the token goes to SecureStore".
2. **List** (0:10): Home shows the greeting with the user's name and the book list.
3. **Details** (0:15): tap a book. Say "details gets only the book id and loads its own data".
4. **Favourite** (0:22): tap Add to favourites, go back, heart a second book.
5. **Restart** (0:30): close the app completely and reopen it. You stay signed in.
6. **Persisted** (0:38): open the Favourites tab and show both books are still there.
7. **Twist** (0:45): back on Home, scroll fast. Show the "loading more" spinner, then pull down to refresh.

## Part 2: code walkthrough (about 2 minutes, narrate over the editor)

1. **Navigation** (`src/navigation/`): root stack switches Auth and Main by token. Typed params in `types.ts`, `BookDetails` takes only `bookId`.
2. **State management** (`src/app/store.ts`, `features/*/Slice.ts`): Redux Toolkit. RTK Query for server data, slices for the session and favourites.
3. **API layer** (`features/books/api/booksApi.ts`, `features/auth/api/authApi.ts`): RTK Query endpoints, mappers turn raw Open Library data into app types.
4. **Storage** (`secureTokenStorage.ts` vs `favouritesStorage.ts`): token in SecureStore (Keychain/Keystore), favourites in AsyncStorage, saved by the listener middleware.
5. **Tests** (`npm test`): run it on screen. 40 tests: Zod rules, favourites reducer, pagination merge, plus component tests.
6. **Infinite scroll, the twist** (`booksApi.ts` and `HomeScreen.tsx`):
   - `serializeQueryArgs` ignores the page, so all pages share one cache entry.
   - `merge` replaces on page 1 and appends later pages with `mergeUniqueBooks`, so no duplicates.
   - `forceRefetch` fetches when the page changes.
   - `onEndReached` with a threshold of 2 screens loads early, guarded by `!isFetching && hasMore`.
   - Pull-to-refresh goes back to page 1.

Tip: keep each section to about 20 seconds and rehearse once with a timer.
