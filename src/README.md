# Source Directory (`src/`)

This directory contains all the source code for the Anki-compatible flashcard app.

## Directory Structure

```
src/
├── components/     # Reusable UI components
├── screens/        # Screen components (full page views)
├── navigation/     # Navigation configuration and routing
├── utils/          # Utility functions and helpers
└── types/          # TypeScript type definitions
```

## Overview

The source code is organized following a feature-based architecture:

- **Components**: Reusable UI elements that can be used across multiple screens
- **Screens**: Full-page components that represent different views in the app
- **Navigation**: Centralized navigation configuration using React Navigation
- **Utils**: Helper functions, data utilities, and shared logic
- **Types**: TypeScript interfaces and type definitions shared across the app

## Key Principles

1. **Separation of Concerns**: Each directory has a specific purpose
2. **Reusability**: Components are designed to be reusable across screens
3. **Type Safety**: All code is fully typed with TypeScript
4. **Modularity**: Code is organized into logical modules

## Getting Started

- See individual directory READMEs for detailed documentation:
  - [`components/README.md`](./components/README.md) - UI components
  - [`screens/README.md`](./screens/README.md) - Screen components
  - [`navigation/README.md`](./navigation/README.md) - Navigation setup
  - [`utils/README.md`](./utils/README.md) - Utility functions
  - [`types/README.md`](./types/README.md) - Type definitions

## File Naming Conventions

- **Components**: PascalCase (e.g., `DeckCard.tsx`)
- **Screens**: PascalCase with "Screen" suffix (e.g., `HomeScreen.tsx`)
- **Utils**: camelCase (e.g., `dummyData.ts`)
- **Types**: `index.ts` for main type exports

## Import Patterns

```typescript
// Components
import DeckCard from '../components/DeckCard';

// Screens
import HomeScreen from '../screens/HomeScreen';

// Utils
import { getDeckById } from '../utils/dummyData';

// Types
import { Deck, Card } from '../types';
```

