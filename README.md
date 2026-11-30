# ReadList 📚✨

**ReadList** is a mobile book-discovery application built with React Native and Expo. It allows users to authenticate, discover books from Open Library, search titles, view rich book details, manage persistent favourites, and seamlessly load books using infinite scroll.

---

## 📌 Project Overview & Assignment Specifications

- **Index Number Ending**: `26`
- **Domain (Last Digit: 6)**: **Books & Reading** — Discovery of books, authors, subjects, and reading lists using the [Open Library API](https://openlibrary.org/developers/api).
- **Assigned Twist (Second-Last Digit: 2)**: **Infinite Scroll** — Paginated browsing with `onEndReached`, loading more indicator, pull-to-refresh (`RefreshControl`), and client-side deduplication.

---

## 🚀 Key Features

1. **User Authentication & Secure Token Storage**:
   - Authentication powered by [DummyJSON API](https://dummyjson.com/docs/auth).
   - Validated forms (Login & Register) using `react-hook-form` and `Zod`.
   - Sensitive session tokens stored securely via `expo-secure-store` (Keychain / Keystore).
   - Complete session teardown on logout.

2. **Book Discovery with Infinite Scroll**:
   - Fetches paginated book data (`PAGE_SIZE = 10`) from Open Library.
   - Dynamic page fetching on reaching list end without flickering.
   - Distinct loading indicator when fetching subsequent pages.
   - Pull-to-refresh support resetting to the first page.
   - Strict deduplication logic (`mergeBooks`) preventing duplicated keys.

3. **Item Details Screen**:
   - Navigation decoupled by passing only `bookId` (`/works/OL...W`).
   - Self-contained query fetching full work details (cover, synopsis, subjects, publish dates).
   - Immediate toggle for favourites.

4. **Persistent Favourites**:
   - Dedicated Favourites tab.
   - Synchronized across state via Redux Toolkit and persisted across app restarts via `AsyncStorage`.

5. **Design System & Styling**:
   - Unified theme tokens (`src/theme/theme.ts`) for colors, typography, spacing, border radius, and touch target sizing (minimum 48 dp).
   - Feather icons across all screens via `@expo/vector-icons`.

---

## 🏗️ Architecture & Folder Structure

The project follows a modular **feature-based architecture**, grouping screens, components, API queries, and tests together by business capability:

```
ReadList/
├── App.tsx                      # Root component: Redux Provider + Navigation Container
├── README.md                    # Project documentation & key decisions
├── AI_USAGE.md                  # AI collaboration & corrections log
├── src/
│   ├── app/
│   │   ├── store.ts             # Redux Toolkit store configuration
│   │   ├── hooks.ts             # Typed Redux dispatch and selector hooks
│   │   └── rootReducer.ts       # Combined reducer definitions
│   │
│   ├── navigation/
│   │   ├── RootNavigator.tsx    # Conditional auth vs main navigator
│   │   ├── AuthNavigator.tsx    # Stack: Login and Register
│   │   ├── MainTabs.tsx         # Bottom Tabs: Home, Favourites, Profile
│   │   └── types.ts             # Type-safe navigation parameters
│   │
│   ├── features/
│   │   ├── auth/                # Authentication feature
│   │   │   ├── api/authApi.ts
│   │   │   ├── authSlice.ts
│   │   │   ├── schemas.ts
│   │   │   ├── secureTokenStorage.ts
│   │   │   ├── screens/
│   │   │   ├── components/
│   │   │   └── __tests__/
│   │   │
│   │   ├── books/               # Book discovery & details feature
│   │   │   ├── api/booksApi.ts
│   │   │   ├── types.ts
│   │   │   ├── utils/
│   │   │   ├── screens/
│   │   │   ├── components/
│   │   │   └── __tests__/
│   │   │
│   │   ├── favourites/          # Favourites persistence feature
│   │   │   ├── favouritesSlice.ts
│   │   │   ├── favouritesStorage.ts
│   │   │   ├── screens/
│   │   │   ├── components/
│   │   │   └── __tests__/
│   │   │
│   │   └── profile/             # Profile & session management
│   │       └── screens/
│   │
│   ├── shared/
│   │   ├── components/          # Generic reusable UI (Button, Screen, LoadingView, etc.)
│   │   ├── hooks/               # Custom hooks (e.g., useDebounce)
│   │   └── constants/           # Global endpoints and pagination configs
│   │
│   └── theme/
│       └── theme.ts             # Central theme tokens (palette, spacing, typography)
```

---

## 💡 Key Decisions

### 1. State Management: Redux Toolkit + RTK Query
- **Separation of Concerns**: We separated server-cached state from client-interactive state.
- **RTK Query** manages Open Library book searches, details queries, and DummyJSON auth requests. It automatically handles request deduplication, loading/error states, and caching.
- Standard **Redux Slices** are utilized for user session state (`authSlice`) and favourites collection (`favouritesSlice`), allowing UI components across tabs to stay synchronized in real time.

### 2. Secure Token Storage vs. Favourites Storage
- Authentication tokens represent sensitive credentials. Storing them in `AsyncStorage` or `MMKV` is insecure and strictly violates mobile development best practices. We chose `expo-secure-store` to keep JWT tokens hardware-encrypted inside the iOS Keychain and Android Keystore.
- Non-sensitive user preference data (such as the list of favourite book IDs and metadata) is persisted separately using `@react-native-async-storage/async-storage`.

### 3. Infinite Scroll Architecture & Deduplication
- The Open Library Search API supports pagination via `page` and `limit` query parameters.
- To provide a smooth Infinite Scroll experience, we paired React Native's `FlatList` (`onEndReached` with a threshold of 0.5) with a custom `mergeBooks` pure utility.
- Because search ranking or concurrent pagination can occasionally return records already present on prior pages, `mergeBooks` filters incoming items against a `Set` of existing work keys (`key`). This completely prevents duplicate React key warnings and list rendering glitches.

---

## 🛠️ Getting Started

### Prerequisites
- Node.js (v18+ recommended)
- npm or bun
- Expo Go app on iOS/Android or emulator / simulator

### Installation
```bash
# Clone repository
git clone https://github.com/ThulaniThehara/ReadList.git
cd ReadList

# Install dependencies
npm install
```

### Running the App
```bash
# Start development server
npx expo start

# Run on Android
npx expo start --android

# Run on iOS
npx expo start --ios
```

### Running Quality Checks & Tests
```bash
# Typecheck
npx tsc --noEmit

# Lint
npx eslint .

# Unit Tests
npm test
```

---

## 📸 Screenshots

| Login Screen | Home (Infinite Scroll) | Book Details | Favourites |
| :---: | :---: | :---: | :---: |
| *[Screenshot Placeholder]* | *[Screenshot Placeholder]* | *[Screenshot Placeholder]* | *[Screenshot Placeholder]* |
