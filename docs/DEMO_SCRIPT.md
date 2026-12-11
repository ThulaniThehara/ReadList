# Demo video script (3 minutes maximum)

Record the phone screen with your voice. Rehearse the flow once first so nothing is a surprise.
Before recording: clear the app data so you start logged out on the Welcome screen, and make sure you have internet.

## Part 1: app flow (about 1 minute)

1. **Welcome & Login** (0:00): Start on the **Welcome** screen, tap **Log in**, and enter `emilys` / `emilyspass`. Tap the eye icon to reveal the password, then tap **Log in**. Mention: *"Validation uses React Hook Form + Zod, and the token is stored securely in expo-secure-store."*
2. **Discover list** (0:10): Show the personalized header (`DISCOVER / HELLO, EMILY`), the **Editor's Pick** card, and the book list from Open Library.
3. **Book Details** (0:16): Tap a book card. Mention: *"Only the book ID is passed through navigation; BookDetails fetches its own work and author data from Open Library."*
4. **Add Favourite** (0:22): Tap **Add to favourites** (show the `Saved to your favourites` banner), navigate back, and tap the heart on a second book.
5. **Dark Mode Bonus (Settings)** (0:28): Open the **Profile** tab → scroll to **Settings** → toggle **Dark mode** on. Show the whole UI switch to the dark reading-room palette.
6. **Restart & Persistence** (0:35): Force-close the app completely and reopen it. You stay signed in, dark mode is still active, and opening the **Favourites** tab shows both saved books still there.
7. **Infinite Scroll Twist** (0:45): Go back to **Discover** and scroll down smoothly to trigger pagination — show the `Loading more books…` indicator and newly appended books with no duplicates, then pull down to refresh.

## Part 2: code walkthrough & technical explanation (about 2 minutes, narrate over editor)

1. **Navigation** (`src/navigation/`): `RootNavigator` switches between `AuthNavigator` (`Welcome`, `Login`, `Register`, `ForgotPassword`) and `MainTabs` (`Discover`, `Favourites`, `Profile`) + `BookDetails` based on the auth token. All route params are typed in `src/navigation/types.ts`, and `BookDetails` accepts only `{ bookId: string }`.
2. **State management** (`src/app/store.ts`, `rootReducer.ts`, `listenerMiddleware.ts`): Redux Toolkit with RTK Query for server data (`authApi`, `booksApi`), Redux slices for client state (`authSlice`, `favouritesSlice`, `themeSlice`), thunks for session/hydration flows, and `listenerMiddleware` for persistence.
3. **API layer** (`src/features/books/api/booksApi.ts`, `src/features/auth/api/authApi.ts`): RTK Query endpoints for DummyJSON auth and Open Library search/work/author lookups, with typed mappers in `bookMapper.ts`.
4. **Storage separation** (`secureTokenStorage.ts` vs `favouritesStorage.ts` & `themeStorage.ts`): auth tokens live strictly in `expo-secure-store` (Keychain/Keystore), while non-sensitive favourites and dark mode preference persist in `AsyncStorage`.
5. **Tests** (`npm test`): run it on screen — **52 tests in 14 suites** (Zod schemas, favourites reducer & storage, theme slice & storage, Open Library mappers, `mergeUniqueBooks`, plus 6 React Native Testing Library component suites).
6. **Infinite scroll twist** (`booksApi.ts`, `mergeBooks.ts`, `HomeScreen.tsx`):
   - `serializeQueryArgs` keys cache by query text only, so all pages share one growing cache entry.
   - `merge` replaces on page 1 and appends later pages via `mergeUniqueBooks`, deduplicating both across pages and within a page.
   - `forceRefetch` triggers when the page number changes; `hasMore` stops cleanly at the end of results.
   - `HomeScreen` uses `onEndReached` (`END_REACHED_THRESHOLD = 1.5`), `getItemLayout`, `Image.prefetch`, ref-guarded `loadMore` (`pendingLoadMoreRef`), pull-to-refresh, loading footer, and page-error retry card.

Tip: keep each walkthrough item to ~15–20 seconds and rehearse once with a timer so you stay comfortably under 3 minutes.
