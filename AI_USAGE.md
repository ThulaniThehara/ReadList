# AI Usage Disclosure 🤖

In accordance with the assignment guidelines for **IN3210 Mobile Applications Development - Assignment 2**, this document outlines the utilization of AI coding tools throughout the design and development of the **ReadList** application.

---

## 1. Scope of AI Usage

AI assistance was utilized for:
- **Project Scaffolding**: Structuring the feature-based folder hierarchy (`src/features/*`, `src/shared/*`, `src/navigation/*`, `src/theme/*`).
- **Boilerplate & Typed Interfaces**: Generating initial TypeScript contracts for Open Library Search responses, Work detail entities, and React Navigation param lists.
- **Theme and Token Definition**: Setting up consistent design tokens (colors, typography, spacing, touch target metrics) based on modern mobile design guidelines.
- **Unit Testing Scaffolding**: Generating initial test cases for deduplication logic (`mergeBooks.test.ts`), validation schemas, and Redux slices.

---

## 2. Human Corrections and Adjustments

As required, below are concrete examples where AI-generated output was scrutinized, modified, or corrected:

### Case 1: Jest Preset Configuration in Expo SDK 58
- **Initial AI Output**: The initial test runner script suggested running bare `jest` without explicit configuration, assuming Jest would automatically transform modern TypeScript and React Native ES modules via standard Babel defaults.
- **Issue**: Running bare `jest` caused syntax errors when parsing TypeScript syntax inside test files (`SyntaxError: Missing initializer in const declaration`).
- **Correction Made**: The configuration was corrected by declaring `"jest": { "preset": "jest-expo" }` inside `package.json` and adding `"types": ["jest"]` under `compilerOptions` in `tsconfig.json`. This correctly instructed Jest to invoke the `jest-expo` transformer for React Native and Expo environment globals.

### Case 2: Strict Deduplication Strategy for Infinite Scroll
- **Initial AI Output**: The generated pagination handler initially appended pages blindly using array spreading `[...oldBooks, ...newBooks]`.
- **Issue**: The Open Library search index is dynamic; identical books or duplicate editions can appear across subsequent pagination pages (e.g., page 1 and page 2). Appending without deduplication causes React `key` collision warnings and repeated cards in the UI.
- **Correction Made**: Created an explicit pure utility function `mergeBooks(existingBooks, newBooks)` that builds a `Set` of existing work keys (`/works/OL...W`) and filters incoming items to guarantee strict uniqueness across page boundaries.

---

## 3. Student Verification Statement

All architecture decisions, library selections (Redux Toolkit, RTK Query, expo-secure-store, React Hook Form, Zod), and code implementations have been reviewed, verified, and understood in accordance with academic integrity standards.
