# Types Directory

This directory contains TypeScript type definitions, interfaces, and type utilities used throughout the application.

## Overview

Type definitions ensure type safety across the application. All shared types should be:

- **Centralized**: Defined in one place for consistency
- **Well-Documented**: Clear comments explaining purpose and usage
- **Reusable**: Designed to be used across multiple modules
- **Extensible**: Easy to extend as the app grows

## File

### index.ts

**Purpose**: Central location for all TypeScript type definitions.

## Type Definitions

### Card

Represents a single flashcard with front and back content.

```typescript
export interface Card {
  id: string; // Unique identifier for the card
  front: string; // Front side content (question)
  back: string; // Back side content (answer)
  deckId: string; // ID of the deck this card belongs to
  createdAt: Date; // Creation timestamp
  updatedAt: Date; // Last update timestamp
}
```

**Usage**:

```typescript
import { Card } from '../types';

const card: Card = {
  id: '1',
  front: 'Hello',
  back: 'Hola',
  deckId: '1',
  createdAt: new Date(),
  updatedAt: new Date(),
};
```

**Future Fields** (for Anki compatibility):

- `noteId`: Anki note ID
- `cardType`: Card template type
- `dueDate`: Next review date
- `interval`: Current review interval
- `easeFactor`: Ease factor for spaced repetition
- `reps`: Number of reviews
- `lapses`: Number of times forgotten

---

### Deck

Represents a collection of flashcards.

```typescript
export interface Deck {
  id: string; // Unique identifier for the deck
  name: string; // Deck name
  description?: string; // Optional deck description
  createdAt: Date; // Creation timestamp
  updatedAt: Date; // Last update timestamp
  cardCount?: number; // Optional count of cards in deck
}
```

**Usage**:

```typescript
import { Deck } from '../types';

const deck: Deck = {
  id: '1',
  name: 'Spanish Vocabulary',
  description: 'Common Spanish words',
  createdAt: new Date(),
  updatedAt: new Date(),
  cardCount: 10,
};
```

**Future Fields** (for Anki compatibility):

- `ankiId`: Anki deck ID
- `config`: Deck configuration object
- `newCardsPerDay`: Daily new card limit
- `reviewCardsPerDay`: Daily review limit
- `lastSync`: Last sync timestamp

---

### RootStackParamList

Defines the navigation parameter types for all screens in the app.

```typescript
export type RootStackParamList = {
  Home: undefined; // No parameters
  DeckDetail: { deckId: string }; // Requires deckId
  Study: { deckId: string }; // Requires deckId
  Import: { importType: 'decks' | 'cards'; deckId?: string }; // Requires importType, deckId optional (required when importType is 'cards')
};
```

**Usage**:

```typescript
import { RootStackParamList } from '../types';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

// Type-safe navigation
navigation.navigate('DeckDetail', { deckId: '1' });
```

**Future Routes**:

```typescript
export type RootStackParamList = {
  Home: undefined;
  DeckDetail: { deckId: string };
  Study: { deckId: string };
  Import: { importType: 'decks' | 'cards'; deckId?: string };
  CreateDeck: undefined;
  EditDeck: { deckId: string };
  CreateCard: { deckId: string };
  EditCard: { cardId: string };
  Settings: undefined;
  Export: { deckId?: string };
};
```

## Usage Patterns

### Importing Types

```typescript
// Import single type
import { Card } from '../types';

// Import multiple types
import { Card, Deck } from '../types';

// Import navigation types
import { RootStackParamList } from '../types';
```

### Type Guards

```typescript
import { Card } from '../types';

function isValidCard(card: unknown): card is Card {
  return (
    typeof card === 'object' &&
    card !== null &&
    'id' in card &&
    'front' in card &&
    'back' in card &&
    'deckId' in card
  );
}
```

### Extending Types

```typescript
import { Card } from '../types';

// Extend Card for UI purposes
interface CardWithProgress extends Card {
  progress: number;
  lastReviewed?: Date;
}
```

## Future Type Definitions

### StudySession

```typescript
export interface StudySession {
  id: string;
  deckId: string;
  startTime: Date;
  endTime?: Date;
  cardsStudied: string[]; // Card IDs
  cardsCorrect: string[];
  cardsIncorrect: string[];
}
```

### StudyResult

```typescript
export type StudyResult = 'again' | 'hard' | 'good' | 'easy';

export interface CardReview {
  cardId: string;
  result: StudyResult;
  timeSpent: number; // milliseconds
  reviewedAt: Date;
}
```

### AnkiNote

```typescript
export interface AnkiNote {
  id: string;
  guid: string;
  mid: string; // Model ID
  mod: number; // Modification time
  usn: number; // Update sequence number
  tags: string;
  flds: string; // Fields (pipe-separated)
  sfld: string; // Sort field
  csum: number; // Checksum
  flags: number;
  data: string;
}
```

### ImportExport

```typescript
export interface ImportOptions {
  filePath: string;
  mergeStrategy: 'replace' | 'merge' | 'skip';
}

export interface ExportOptions {
  deckIds: string[];
  format: 'apkg' | 'json' | 'csv';
  includeMedia: boolean;
}
```

## Guidelines

### Creating New Types

1. **Naming**: Use PascalCase for interfaces and types
2. **Documentation**: Add comments explaining the purpose
3. **Optional Fields**: Use `?` for optional properties
4. **Extensibility**: Consider future needs when designing types
5. **Consistency**: Follow existing patterns

### Type Organization

- **Domain Types**: Core business entities (Card, Deck)
- **Navigation Types**: Route parameter types
- **Utility Types**: Helper types and utilities
- **API Types**: Types for external APIs (when added)

## Best Practices

1. **Avoid `any`**: Use `unknown` when type is truly unknown
2. **Use Interfaces**: For object shapes that might be extended
3. **Use Types**: For unions, intersections, and computed types
4. **Export Everything**: Export types that might be used elsewhere
5. **Group Related Types**: Keep related types together
