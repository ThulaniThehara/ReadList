# AI Usage

IN3210 Assignment 2. I used **Claude Code** (an AI coding assistant) while building ReadList. This file says what I used it for and where I changed or corrected its output.

## What I used AI for

- Planning the phases and the feature-based folder structure.
- Writing first versions of code: the Redux store, RTK Query APIs (auth and books), navigation, screens and shared components.
- Writing tests (schemas, favourites, mappers, pagination merge, and component tests).
- Fixing lint, type and dependency problems, and tidying the theme and layout.
- Drafting the README and this file.

I ran lint, the TypeScript check and the tests after each phase, and I made one commit per file change.

## Cases where AI output was corrected or changed

### 1. Registration that could not log in
- **What the AI built:** registration exactly as planned, calling DummyJSON `POST /users/add` and redirecting to Login.
- **Problem:** I registered an account and then signed in with it, and got "Invalid credentials". DummyJSON never stores users created by `/users/add`, so those logins can never work.
- **What I changed:** the app now also saves the registered account on the device in SecureStore (`localAccounts.ts`). The `signIn` thunk checks local accounts first and then DummyJSON, and `restoreSession` understands the `local-<id>` token. I also added a "username already taken" check and tests.
- **Trade-off I accepted:** the password is stored unhashed (inside SecureStore). That is fine for a demo but not for a real app.

### 2. Pull-to-refresh spinner and a lint rule
- **What the AI built:** an effect that set `isRefreshing` back to `false` when the fetch finished.
- **Problem:** the project's ESLint rule (`react-hooks/set-state-in-effect`) rejected calling `setState` inside an effect, because it causes extra renders.
- **What I changed:** the spinner is now derived (`isRefreshing && isFetching`), and the flag is cleared in event handlers (scrolling to load more or typing in search), so it cannot get stuck.

### 3. Page number and a new search
- **What the plan suggested:** `useState(1)` for the page, reset to 1 inside an effect when the query changes.
- **Problem:** for one render after the search text changes, the new query would be combined with the old page (for example page 3), which sends a wrong request.
- **What I changed:** the page is stored together with the query it belongs to, and the page is 1 whenever the stored query differs from the current one.

### 4. Missing dependency found by a test
- **Problem:** my first component test failed with `Cannot find module 'expo-asset'`. `expo-font` (used by the Feather icons) needs `expo-asset`, which was not installed, so the app would have failed to bundle too.
- **What I changed:** installed `expo-asset` and `expo-font` with `npx expo install`.

### 5. Cover placeholder
- **What the plan said:** return a placeholder when a book has no cover.
- **What I changed:** `getCoverUrl` returns `null` and the card shows a Feather `book` icon instead. A remote placeholder image fails offline, and the assignment accepts an icon.

### 6. A regex that lost its backslashes
- **Problem:** when the AI wrote the year-extraction regex in `detailsToSummary`, the `\b` word boundaries were lost, and my unit test caught it (1 failing test).
- **What I changed:** fixed the regex and kept the test.

## Verification

I read and understand the code I submit: the RTK Query `serializeQueryArgs`/`merge`/`forceRefetch` pagination, the thunks and listener middleware, the SecureStore vs AsyncStorage split, and the navigation setup. I explain these in the README and in the demo video.
