# ReadList

ReadList is a book-discovery app built with React Native (Expo). Users sign in, browse books from the
Open Library API with infinite scroll, open a book's details and save favourites that survive an app restart.

- **Index number ending:** 26
- **Domain (last digit 6):** Books & Reading, using the [Open Library API](https://openlibrary.org/developers/api)
- **Twist (second-last digit 2):** Infinite scroll, with pagination, a "loading more" indicator, pull-to-refresh and no duplicate items
- **Bonus:** component tests with React Native Testing Library

## Features

- **Authentication** with [DummyJSON](https://dummyjson.com/docs/auth). Login and register forms are validated with React Hook Form + Zod. The token is stored in the Keychain/Keystore (`expo-secure-store`). Logout clears it. The user's name is shown on Home and Profile.
- **Home** shows books as cards (cover, title, authors, year) with loading, error (with Retry) and empty states, plus a debounced search box.
- **Infinite scroll** loads the next page before you reach the end, shows a spinner while loading more, supports pull-to-refresh and never shows a book twice.
- **Details** receives only a book id, loads its own data (work details and author names) and has an Add/Remove favourite button.
- **Favourites** tab works offline and persists in AsyncStorage.
- **Profile** shows name, username and email, and logs out.
- **UI:** one theme file for colours, spacing, typography, sizes and shadows. Feather icons only. Touch targets of at least 48 dp. Two-column layout on wide screens.

## Test accounts

DummyJSON login works with its existing users, for example **`emilys` / `emilyspass`**.
You can also register in the app and then sign in with the new account (see "Registration limitation" below).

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
npx expo lint           # ESLint
npx tsc --noEmit        # TypeScript (strict mode)
npm test                # Jest: 40 tests in 11 suites
```

## Screenshots

Screenshots live in [docs/screenshots](docs/screenshots).

| Login | Home | Infinite scroll (loading more) |
| :---: | :---: | :---: |
| ![Login](docs/screenshots/login.png) | ![Home](docs/screenshots/home.png) | ![Infinite scroll](docs/screenshots/infinite-scroll.png) |

| Details | Favourites |
| :---: | :---: |
| ![Details](docs/screenshots/details.png) | ![Favourites](docs/screenshots/favourites.png) |

## Architecture overview

Feature-based folders. Each feature owns its screens, components, API layer, state and tests. Only truly generic code lives in `shared/`.

```
App.tsx                     Redux <Provider> + <RootNavigator>
src/
  app/                      store, typed hooks, root reducer, listener middleware (persistence)
  navigation/               RootNavigator (auth vs main), AuthNavigator, MainTabs, typed param lists
  features/
    auth/                   authApi (RTK Query), authSlice + session thunks, Zod schemas,
                            secureTokenStorage, localAccounts, Login/Register screens, FormInput
    books/                  booksApi (RTK Query), types, mappers, mergeUniqueBooks, cover url,
                            Home + Details screens, BookCard, SearchBar
    favourites/             favouritesSlice, favouritesStorage (AsyncStorage), FavouriteButton, screen
    profile/                Profile screen
  shared/                   Button, Screen, LoadingView, ErrorView, EmptyState, useDebounce, config, utils
  theme/theme.ts            all design tokens
```

Data flow: **UI (screens/components)** -> **hooks/thunks** -> **API layer (RTK Query) and storage** -> **Redux store**. Screens never call `fetch` directly.

Navigation: a root native stack shows the **Auth** stack (Login, Register) when there is no token, otherwise **Main** (bottom tabs: Home, Favourites, Profile) plus **BookDetails**. All param lists are typed in `navigation/types.ts`, and `BookDetails` only takes `{ bookId: string }`.

## State management: Redux Toolkit + RTK Query

I use **RTK Query** for everything that comes from a server (Open Library search and details, DummyJSON login/register/me) and plain **Redux slices** for client state (the session in `authSlice`, saved books in `favouritesSlice`). Session handling (`signIn`, `restoreSession`, `endSession`) uses small **thunks** because those steps mix storage and API calls. Persistence of favourites uses a **listener middleware**.

## Key decisions

**1. RTK Query for the API layer, slices for local state.**
RTK Query gives loading, error, caching and request de-duplication for free, so I did not have to write that by hand for each endpoint. But favourites and the login session are not server data, they are choices the user makes on the device, so they belong in normal slices. Keeping the two apart made each part easy to test.

**2. One cache entry for the whole list (`serializeQueryArgs` + `merge` + `forceRefetch`).**
For infinite scroll I want a single growing list, not one cached list per page. `serializeQueryArgs` returns only the search text, so every page shares one cache entry. `merge` replaces the list on page 1 (first load, new search, pull-to-refresh) and appends later pages through `mergeUniqueBooks`, which drops books that are already there. Because the page is no longer part of the cache key, `forceRefetch` tells RTK Query to fetch whenever the page changes. The screen keeps the page together with the query it belongs to, so a new search can never ask for "page 3" of a different search.

**3. SecureStore for the token, AsyncStorage for favourites.**
The token is a credential, so it goes in the Keychain/Keystore through `expo-secure-store`. The assignment also forbids AsyncStorage/MMKV for tokens. Favourites are not sensitive and can be larger, so they use AsyncStorage. A listener middleware saves them whenever they change, and only after they were loaded at startup, so an early tap can't overwrite the saved list.

**4. Smooth infinite scroll.**
The next page starts loading when the user is two screens from the end (`END_REACHED_THRESHOLD = 2`), pages are 20 books (`PAGE_SIZE`), cards have a fixed height so the list can use `getItemLayout`, the cards are memoised and covers are cached by `expo-image`. The spinner footer is still there as a fallback.

**5. Favourites store a small snapshot, not just an id.**
Each favourite keeps title, authors, year and cover id, so the Favourites tab renders instantly and offline. The Details screen can also fall back to this snapshot when the network is down.

## Registration limitation (DummyJSON)

DummyJSON's `POST /users/add` answers with success but **does not save the user**, so a newly registered
username can never log in through DummyJSON. To keep the flow usable:

- Registration calls `/users/add` (as the assignment allows) and also saves the account on the device in SecureStore (`features/auth/localAccounts.ts`).
- `signIn` checks these local accounts first and then falls back to DummyJSON, so both `emilys` and your own new account work.
- A local session uses a token like `local-<id>`, and `restoreSession` recognises it at startup.
- This is a demo workaround: the local password is stored unhashed (inside SecureStore). A real app would let the server own accounts.

## Testing

40 tests in 11 suites (`npm test`):

- **Unit:** Zod login/register rules including password mismatch, the favourites reducer and selectors, favourites storage, local accounts, the Open Library mappers, and `mergeUniqueBooks` (no duplicates on a second page).
- **Component (bonus, React Native Testing Library):** `BookCard`, `Button`, `ErrorView`, `FormInput` (eye toggle and errors) and `LoginScreen` (validation and navigation).

## Git history

Commits are small and feature-based (`feat(auth): ...`, `feat(books): ...`, `test(...)`, `style(...)`), one per file change.

## Documentation

- [AI_USAGE.md](AI_USAGE.md): how AI tools were used and what I corrected
- [docs/DEMO_SCRIPT.md](docs/DEMO_SCRIPT.md): script for the 3-minute demo video
