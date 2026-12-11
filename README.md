# ReadList

ReadList is a book-discovery app built with React Native (Expo). Users sign in, browse books from the
Open Library API with infinite scroll, open a book's details, save favourites, and switch between light
and dark reading themes that survive an app restart.

- **Index number ending:** 26
- **Domain (last digit 6):** Books & Reading, using the [Open Library API](https://openlibrary.org/developers/api)
- **Twist (second-last digit 2):** Infinite scroll, with pagination, a "loading more" indicator, pull-to-refresh, and no duplicate items (both across pages and within a page)
- **Bonus features:**
  - **Dark mode toggle remembered after restart** (`themeSlice` + `AsyncStorage`, configurable in Profile → Settings)
  - **Component tests with React Native Testing Library** (6 component test suites in addition to 8 unit test suites)

## Features

- **Authentication** with [DummyJSON](https://dummyjson.com/docs/auth): Welcome, Log in, Create account, and Reset password screens. Forms are validated with React Hook Form + Zod. The auth token is stored in the OS Keychain/Keystore (`expo-secure-store`) and cleared on logout. The signed-in user's name is shown in the Discover header and on the Profile screen.
- **Discover (Home)** shows an Editor's Pick spotlight and book cards (cover, title, authors, publication year, circular favourite toggle) with a debounced search bar, skeleton first-load state, first-load error card (with Retry), pagination error card (with Try again), end-of-list state, and empty state.
- **Infinite scroll** loads 20 books per page 1.5 screens before the end (`END_REACHED_THRESHOLD = 1.5`), prefetches cover thumbnails with `expo-image`, shows a `Loading more books…` indicator while fetching, supports pull-to-refresh (and a header Refresh action), and never shows duplicate books.
- **Book Details** receives only `{ bookId }` via navigation params, loads its own work details and author names from Open Library, displays cover, metadata cards, synopsis, subjects, and a sticky Add/Remove favourites button (falling back to the saved snapshot offline).
- **Favourites** tab lists saved books from local snapshots (works offline), displays a shelf summary count, persists across restarts in `AsyncStorage`, and shows an illustrated empty shelf state with an Explore books action.
- **Profile & Settings** displays the reader's name, username, email, saved book count, a **Settings → Appearance** card with a **Dark mode** switch and Light/Dark selector pills, and a Log out button.
- **UI & Design System:** "The reading room" editorial design implemented from Figma using Fraunces display typography + Inter UI typography, centralised light/dark tokens in `src/theme/theme.ts`, Feather icons for every UI icon, touch targets of at least 48 dp, and a responsive two-column grid on wide screens.

## Test accounts

DummyJSON login works with its existing users, for example **`emilys` / `emilyspass`**.
You can also register in the app and then log in with the new account (see "Registration limitation" below).

## Setup

Requirements: Node.js 18+ and the Expo Go app (or an Android/iOS emulator).

```bash
git clone https://github.com/ThulaniThehara/ReadList.git
cd ReadList
npm install
npx expo start          # then press a (Android), i (iOS) or scan the QR code with Expo Go
```

Quality checks:

```bash
npx expo lint           # ESLint (0 errors, 0 warnings)
npx tsc --noEmit        # TypeScript (strict mode)
npm test                # Jest: 52 tests in 14 suites
```

## Screenshots

Screenshots live in [docs/screenshots](docs/screenshots).

| Login | Discover (Home) | Infinite scroll (loading more) |
| :---: | :---: | :---: |
| ![Login](docs/screenshots/login.png) | ![Home](docs/screenshots/home.png) | ![Infinite scroll](docs/screenshots/infinite-scroll.png) |

| Book Details | Favourites |
| :---: | :---: |
| ![Details](docs/screenshots/details.png) | ![Favourites](docs/screenshots/favourites.png) |

## Architecture overview

Feature-based folders. Each feature owns its screens, components, API layer, state and tests. Only truly generic code lives in `shared/`.

```
App.tsx                     Font loader (Fraunces + Inter), Redux <Provider>, dynamic <StatusBar>, <RootNavigator>
src/
  app/                      store, typed hooks, root reducer, listener middleware (favourites & theme persistence)
  navigation/               RootNavigator (auth vs main + theme), AuthNavigator, MainTabs, typed param lists
  features/
    auth/                   authApi (RTK Query), authSlice + session thunks, Zod schemas,
                            secureTokenStorage, localAccounts, Welcome/Login/Register/ForgotPassword screens,
                            BrandHeader, FormInput
    books/                  booksApi (RTK Query), types, mappers, mergeUniqueBooks, cover url,
                            Home + BookDetails screens, BookCard, EditorsPickCard, BookRowSkeleton, SearchBar
    favourites/             favouritesSlice, favouritesStorage (AsyncStorage), FavouriteButton, FavouritesScreen
    profile/                ProfileScreen (reader info, Settings / Dark mode toggle, Log out)
  shared/                   BrandBar, Button, Screen, LoadingView, ErrorView, EmptyState, useDebounce, config, utils
  theme/                    theme.ts (light + dark palettes), themeSlice, themeStorage (AsyncStorage), useTheme hook
```

Data flow: **UI (screens/components)** -> **hooks/thunks** -> **API layer (RTK Query) and storage** -> **Redux store**. Screens never call `fetch` directly.

Navigation: a root native stack shows the **Auth** stack (`Welcome`, `Login`, `Register`, `ForgotPassword`) when there is no token, otherwise **Main** (bottom tabs: `Discover`, `Favourites`, `Profile`) plus `BookDetails`. All param lists are typed in `src/navigation/types.ts`, and `BookDetails` only takes `{ bookId: string }`.

## State management: Redux Toolkit + RTK Query

I use **RTK Query** for everything that comes from a server (Open Library search and details, DummyJSON login/register/me) and plain **Redux slices** for client state (the session in `authSlice`, saved books in `favouritesSlice`, and appearance mode in `themeSlice`). Session handling (`signIn`, `restoreSession`, `endSession`) uses small **thunks** because those steps coordinate SecureStore and API calls. Persistence of favourites and the dark mode preference uses a **listener middleware**.

## Key decisions

**1. RTK Query for the API layer, slices for local state.**
RTK Query gives loading, error, caching and request de-duplication for free, so I did not have to write that by hand for each endpoint. Favourites, the login session, and the light/dark theme choice are device/client state rather than server data, so they belong in normal slices. Keeping the two apart made every part straightforward to unit test.

**2. One cache entry for the whole list (`serializeQueryArgs` + `merge` + `forceRefetch`).**
For infinite scroll I want a single growing list, not one cached list per page. `serializeQueryArgs` keys the cache only by the search text, so all pages share one entry. `merge` replaces the list on page 1 (first load, new search, pull-to-refresh) and appends later pages through `mergeUniqueBooks`, which tracks a `Set` of seen IDs to drop duplicates both across pages and within the same page. `forceRefetch` triggers a fetch whenever the page number changes, and the screen pairs `page` with the `query` it belongs to so a new search never requests "page 3" of a previous query.

**3. SecureStore for credentials, AsyncStorage for non-sensitive data.**
Auth tokens are sensitive credentials, so they are stored in the OS Keychain/Keystore via `expo-secure-store` (never AsyncStorage or MMKV). Favourites and the dark mode preference are non-sensitive UI/user data, so they live in `AsyncStorage` and are persisted automatically by `listenerMiddleware` after startup hydration.

**4. Smooth infinite scroll.**
Pages fetch 20 books at a time (`PAGE_SIZE = 20`) starting 1.5 screens before the end (`END_REACHED_THRESHOLD = 1.5`). Single-column rows use a fixed height with `getItemLayout` so `FlatList` computes scroll metrics without measuring rows on the fly; `BookCard` is memoised; `ListHeaderComponent` / `ListFooterComponent` / `loadMore` are memoised; `Image.prefetch` pre-warms upcoming cover thumbnails in `expo-image`; and ref-based pagination guards (`lastRequestedPageRef` + `pendingLoadMoreRef`) prevent dropped or duplicate page loads when scrolling quickly.

**5. Favourites store a small snapshot, not just an id.**
Each favourite keeps `id`, `title`, `authors`, `firstPublishYear`, and `coverId`, so the Favourites tab renders immediately and offline, and `BookDetailsScreen` can fall back to the saved snapshot if the network is unavailable.

**6. Runtime light/dark theming via `useTheme()` + `themeSlice`.**
Light ("Paper") and dark ("Midnight Reading Room") palettes live side-by-side in `src/theme/theme.ts`. Components read the active palette through `useTheme()` (backed by `useSyncExternalStore` on the Redux store, with a safe light-mode fallback for isolated component tests), so toggling dark mode in Profile → Settings immediately updates every screen, tab bar, navigation container, and the OS status bar, and persists across restarts in `AsyncStorage`.

## Registration limitation (DummyJSON)

DummyJSON's `POST /users/add` answers with success but **does not save the user**, so a newly registered
username can never log in through DummyJSON. To keep the flow usable:

- Registration calls `/users/add` (as the assignment allows) and also saves the account on the device in SecureStore (`src/features/auth/localAccounts.ts`).
- `signIn` checks these local accounts first and then falls back to DummyJSON, so both `emilys` and your own new account work.
- A local session uses a token like `local-<id>`, and `restoreSession` recognises it at startup.
- This is a demo workaround: the local password is stored unhashed (inside SecureStore). A real app would let the server own accounts.

## Testing

52 tests in 14 suites (`npm test`):

- **Unit (8 suites):** Zod login/register rules including password mismatch (`schemas.test.ts`), favourites reducer and selectors (`favouritesSlice.test.ts`), favourites persistence (`favouritesStorage.test.ts`), local accounts (`localAccounts.test.ts`), Open Library mappers (`bookMapper.test.ts`), `mergeUniqueBooks` cross-page and intra-page deduplication (`mergeBooks.test.ts`), theme reducer/hydration (`themeSlice.test.ts`), and theme persistence (`themeStorage.test.ts`).
- **Component (6 suites, React Native Testing Library):** `BookCard`, `Button`, `ErrorView`, `FormInput` (eye toggle and inline errors), `LoginScreen` (validation and navigation), and `ProfileScreen` (reader info, Settings dark mode switch, AsyncStorage persistence, and Light/Dark selector pills).

## Git history

Commits are small and feature-based (`feat(...)`, `fix(...)`, `perf(...)`, `test(...)`, `docs(...)`), one commit per file change.

## Documentation

- [AI_USAGE.md](AI_USAGE.md): how AI tools were used and concrete cases where AI output was corrected
- [docs/DEMO_SCRIPT.md](docs/DEMO_SCRIPT.md): script for the 3-minute demo video
