# Utils Directory

This directory contains utility functions, helper functions, and shared data that can be used across the application.

## Overview

Utilities are helper functions and data that provide common functionality or shared resources. They should be:
- **Pure Functions**: When possible, functions should be pure (no side effects)
- **Well-Typed**: All functions should have proper TypeScript types
- **Documented**: Functions should have clear documentation
- **Testable**: Functions should be easy to test in isolation

## Files

### dummyData.ts

**Purpose**: Provides dummy data for development and testing purposes.

**Exports**:

#### Data Arrays

- **`dummyDecks`**: Array of sample `Deck` objects
  - Spanish Vocabulary deck
  - React Native Concepts deck
  - History Facts deck

- **`dummyCards`**: Array of sample `Card` objects
  - 3 cards per deck (9 total cards)
  - Includes front/back content for each card

#### Helper Functions

- **`getDeckById(deckId: string): Deck | undefined`**
  - Finds and returns a deck by its ID
  - Returns `undefined` if deck is not found
  
  **Usage**:
  ```typescript
  import { getDeckById } from '../utils/dummyData';
  
  const deck = getDeckById('1');
  if (deck) {
    console.log(deck.name);
  }
  ```

- **`getCardsByDeckId(deckId: string): Card[]`**
  - Returns all cards belonging to a specific deck
  - Returns empty array if no cards found
  
  **Usage**:
  ```typescript
  import { getCardsByDeckId } from '../utils/dummyData';
  
  const cards = getCardsByDeckId('1');
  cards.forEach(card => {
    console.log(card.front);
  });
  ```

- **`getCardById(cardId: string): Card | undefined`**
  - Finds and returns a card by its ID
  - Returns `undefined` if card is not found
  
  **Usage**:
  ```typescript
  import { getCardById } from '../utils/dummyData';
  
  const card = getCardById('1');
  if (card) {
    console.log(card.front, card.back);
  }
  ```

## Usage Examples

### Getting Deck Data

```typescript
import { getDeckById, getCardsByDeckId } from '../utils/dummyData';

// In a screen component
const route = useRoute<DeckDetailRouteProp>();
const { deckId } = route.params;

const deck = getDeckById(deckId);
const cards = getCardsByDeckId(deckId);
```

### Displaying All Decks

```typescript
import { dummyDecks } from '../utils/dummyData';

// In HomeScreen
{dummyDecks.map((deck) => (
  <DeckCard key={deck.id} deck={deck} onPress={handlePress} />
))}
```

## Future Utilities

Potential utility files to add:

### storage.ts
- Functions for AsyncStorage operations
- Save/load decks and cards
- Cache management

### ankiParser.ts
- Parse .apkg files
- Extract SQLite database
- Parse Anki card format

### spacedRepetition.ts
- SM-2 algorithm implementation
- Anki algorithm implementation
- Calculate next review date

### dateUtils.ts
- Date formatting functions
- Date comparison utilities
- Relative time formatting

### validation.ts
- Input validation functions
- Deck/card validation
- File format validation

### constants.ts
- App-wide constants
- Configuration values
- Default settings

## Guidelines

### Creating New Utilities

1. **File Naming**: Use camelCase (e.g., `dateUtils.ts`, `ankiParser.ts`)
2. **Function Naming**: Use descriptive, verb-based names
3. **Type Safety**: Always type function parameters and return values
4. **Documentation**: Add JSDoc comments for complex functions
5. **Testing**: Write testable, pure functions when possible

### Example Utility File Structure

```typescript
/**
 * Description of what this utility does
 */

import { SomeType } from '../types';

/**
 * Function description
 * @param param1 - Description of param1
 * @returns Description of return value
 */
export function utilityFunction(param1: string): SomeType {
  // Implementation
  return result;
}

// Export constants if needed
export const CONSTANT_VALUE = 'value';
```

## Migration Path

When moving from dummy data to real data storage:

1. **Create storage utilities** (`storage.ts`)
2. **Update screens** to use storage functions instead of dummy data
3. **Keep dummy data** for development/testing
4. **Add data migration** utilities if needed

