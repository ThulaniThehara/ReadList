# AI Usage

IN3210 Assignment 2. I used AI coding assistants (**Claude Code** and **Antigravity**) while building ReadList. This file documents what I used AI for and concrete cases where I inspected, corrected, or changed its output.

## What I used AI for

- Planning the development phases and feature-based folder structure.
- Scaffolding initial implementations of the Redux store, RTK Query APIs (auth and books), React Navigation setup, screens, and shared components.
- Translating my Figma "The reading room" design system (`Fraunces` + `Inter`, editorial cards, skeletons, and states) into React Native StyleSheet tokens and components.
- Implementing the Dark Mode + Settings bonus feature (`themeSlice`, `themeStorage`, `useTheme`, and dark palette).
- Writing unit and React Native Testing Library component tests, and keeping lint/typecheck clean.
- Drafting documentation (`README.md`, `AI_USAGE.md`, `docs/DEMO_SCRIPT.md`).

I ran ESLint, TypeScript (`tsc --noEmit`), and Jest after changes, and committed each file modification individually.

## Cases where AI output was corrected or changed

### 1. Registration that could not log in
- **What the AI built:** registration calling DummyJSON `POST /users/add` and redirecting to Login.
- **Problem:** after registering an account and trying to log in with it, DummyJSON returned "Invalid credentials" because `/users/add` is simulated and never stores users.
- **What I changed:** saved newly registered accounts in `expo-secure-store` (`src/features/auth/localAccounts.ts`), updated `signIn` to check local accounts before falling back to DummyJSON, updated `restoreSession` to recognise `local-<id>` tokens, and added a duplicate-username check with unit tests.
- **Trade-off accepted:** the local password is stored unhashed inside SecureStore; acceptable for an offline demo workaround, not for production.

### 2. Pull-to-refresh spinner and an ESLint rule
- **What the AI built:** a `useEffect` that reset `isRefreshing` back to `false` when fetching finished.
- **Problem:** ESLint (`react-hooks/set-state-in-effect`) flagged setting state synchronously in an effect.
- **What I changed:** derived the spinner directly as `isRefreshing && isFetching` and cleared `isRefreshing` in event handlers (`loadMore` and search input changes) so it cannot get stuck.

### 3. Page number mismatch on a new search
- **What the plan suggested:** `useState(1)` for the page, reset inside an effect when `query` changed.
- **Problem:** for one render after a new query, the new search text paired with the previous page number (e.g. page 3), triggering an incorrect API request.
- **What I changed:** stored `{ query, page }` together so the effective page immediately evaluates to `1` whenever `query` changes.

### 4. Infinite scroll stutter and intra-page deduplication
- **What the AI built:** removed `getItemLayout` after adding the editorial `ListHeaderComponent`, enabled `removeClippedSubviews` on `FlatList`, and only checked `incoming` against `existing` inside `mergeUniqueBooks`.
- **Problem:** scrolling felt delayed and choppy because `VirtualizedList` dynamically measured each row and clipped views on Android, rapid bottom hits could stall pagination while a page was in flight, and duplicate work IDs appearing inside a single Open Library page were not filtered out.
- **What I changed:** updated `mergeUniqueBooks` to add each accepted ID to `seen` (and deduplicated page 1 in `booksApi.ts`), restored `getItemLayout` for single-column rows, removed `removeClippedSubviews`, prefetched cover thumbnails via `Image.prefetch`, memoised `FlatList` header/footer/callbacks, and added ref guards (`lastRequestedPageRef` and `pendingLoadMoreRef`) so scrolling smoothly continues across pages.

### 5. Flat ESLint failure on `jest.setup.js` and RNTL v14 async `fireEvent`
- **Problem:** running `npx eslint .` failed on `jest.setup.js` (`'jest' is not defined`), and an initial `ProfileScreen` Dark Mode component test asserted the `Switch` prop synchronously before React Native Testing Library v14 flushed `fireEvent`.
- **What I changed:** declared `/* global jest */` in `jest.setup.js` so `npx eslint .` passes with 0 errors and 0 warnings, and awaited `fireEvent` in `ProfileScreen.test.tsx`.

### 6. Missing `expo-asset` dependency and regex escaping
- **Problem:** component tests failed with `Cannot find module 'expo-asset'` (required by `expo-font` / Feather icons), and an early regex in `detailsToSummary` dropped `\b` word boundaries.
- **What I changed:** installed `expo-asset` and `expo-font` via `npx expo install`, and fixed the regex with unit test coverage.

## Verification

I have reviewed and verified all submitted code, including the RTK Query `serializeQueryArgs`/`merge`/`forceRefetch` infinite scroll pipeline, SecureStore vs AsyncStorage storage separation, Redux slices/thunks/listener middleware, theme switching, typed navigation, and the 52 automated tests.
