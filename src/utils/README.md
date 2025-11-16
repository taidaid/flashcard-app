# Utils Directory

This directory contains utility functions, helper functions, and shared data that can be used across the application.

## Overview

Utilities are helper functions and data that provide common functionality or shared resources. They should be:

- **Pure Functions**: When possible, functions should be pure (no side effects)
- **Well-Typed**: All functions should have proper TypeScript types
- **Documented**: Functions should have clear documentation
- **Testable**: Functions should be easy to test in isolation

## Files

### database.ts

**Purpose**: Manages SQLite database initialization and connection.

**Exports**:

- **`initDatabase(): Promise<SQLite.SQLiteDatabase>`**
  - Initializes the SQLite database connection
  - Creates tables if they don't exist (decks, cards)
  - Sets up indexes for performance
  - Returns the database instance

- **`getDatabase(): Promise<SQLite.SQLiteDatabase>`**
  - Returns the database instance (initializes if needed)
  - Ensures singleton pattern for database connection

- **`closeDatabase(): Promise<void>`**
  - Closes the database connection
  - Useful for cleanup or testing

**Database Schema**:

- `decks` table: id, name, description, createdAt, updatedAt
- `cards` table: id, front, back, deckId, createdAt, updatedAt
- Foreign key relationship: cards.deckId → decks.id (CASCADE delete)
- Index on cards.deckId for faster queries

---

### storage.ts

**Purpose**: Provides CRUD operations for decks and cards using SQLite storage.

**Exports**:

#### Deck Operations

- **`getAllDecks(): Promise<Deck[]>`**
  - Returns all decks with card counts
  - Ordered by updatedAt (most recent first)

  **Usage**:

  ```typescript
  import { getAllDecks } from '../utils/storage';

  const decks = await getAllDecks();
  ```

- **`getDeckById(deckId: string): Promise<Deck | null>`**
  - Returns a deck by ID with card count
  - Returns `null` if not found

  **Usage**:

  ```typescript
  import { getDeckById } from '../utils/storage';

  const deck = await getDeckById('1');
  if (deck) {
    console.log(deck.name);
  }
  ```

- **`saveDeck(deck: Deck): Promise<void>`**
  - Creates or updates a deck (INSERT OR REPLACE)
  - Automatically handles timestamps

  **Usage**:

  ```typescript
  import { saveDeck } from '../utils/storage';

  await saveDeck({
    id: '1',
    name: 'My Deck',
    description: 'Description',
    createdAt: new Date(),
    updatedAt: new Date(),
  });
  ```

- **`deleteDeck(deckId: string): Promise<void>`**
  - Deletes a deck and all its cards (CASCADE)

  **Usage**:

  ```typescript
  import { deleteDeck } from '../utils/storage';

  await deleteDeck('1');
  ```

#### Card Operations

- **`getCardsByDeckId(deckId: string): Promise<Card[]>`**
  - Returns all cards for a specific deck
  - Ordered by createdAt (oldest first)

  **Usage**:

  ```typescript
  import { getCardsByDeckId } from '../utils/storage';

  const cards = await getCardsByDeckId('1');
  ```

- **`getCardById(cardId: string): Promise<Card | null>`**
  - Returns a card by ID
  - Returns `null` if not found

  **Usage**:

  ```typescript
  import { getCardById } from '../utils/storage';

  const card = await getCardById('1');
  ```

- **`saveCard(card: Card): Promise<void>`**
  - Creates or updates a card (INSERT OR REPLACE)

  **Usage**:

  ```typescript
  import { saveCard } from '../utils/storage';

  await saveCard({
    id: '1',
    front: 'Question',
    back: 'Answer',
    deckId: '1',
    createdAt: new Date(),
    updatedAt: new Date(),
  });
  ```

- **`deleteCard(cardId: string): Promise<void>`**
  - Deletes a card

  **Usage**:

  ```typescript
  import { deleteCard } from '../utils/storage';

  await deleteCard('1');
  ```

- **`deleteCardsByDeckId(deckId: string): Promise<void>`**
  - Deletes all cards for a deck

  **Usage**:

  ```typescript
  import { deleteCardsByDeckId } from '../utils/storage';

  await deleteCardsByDeckId('1');
  ```

---

### import.ts

**Purpose**: Provides file import functionality for decks and cards from JSON and CSV files.

**Exports**:

- **`importFromFile(fileUri: string, fileName: string, importType: 'decks' | 'cards', targetDeckId?: string): Promise<ImportResult>`**
  - Main import function that determines file format and imports accordingly
  - Supports `.json` and `.csv` file formats
  - Returns import result with success status, counts, and errors

  **Usage**:

  ```typescript
  import { importFromFile } from '../utils/import';

  const result = await importFromFile(fileUri, 'decks.json', 'decks');

  if (result.success) {
    console.log(`Imported ${result.decksImported} decks`);
  }
  ```

- **`importFromJSON(fileUri: string, importType: 'decks' | 'cards', targetDeckId?: string): Promise<ImportResult>`**
  - Imports decks and/or cards from a JSON file
  - Expected JSON format:
    ```json
    {
      "decks": [
        {
          "id": "deck-1",
          "name": "My Deck",
          "description": "Description",
          "createdAt": "2024-01-01T00:00:00.000Z",
          "updatedAt": "2024-01-01T00:00:00.000Z"
        }
      ],
      "cards": [
        {
          "id": "card-1",
          "front": "Question",
          "back": "Answer",
          "deckId": "deck-1",
          "createdAt": "2024-01-01T00:00:00.000Z",
          "updatedAt": "2024-01-01T00:00:00.000Z"
        }
      ]
    }
    ```

- **`importFromCSV(fileUri: string, importType: 'decks' | 'cards', targetDeckId?: string): Promise<ImportResult>`**
  - Imports cards from a CSV file
  - CSV format:
    ```
    front,back
    Question 1,Answer 1
    Question 2,Answer 2
    ```
  - Or with deckId column:
    ```
    front,back,deckId
    Question 1,Answer 1,deck-1
    ```
  - Note: CSV import is only supported for cards, not decks

- **`importFromAPKG(fileUri: string, importType: 'decks' | 'cards', targetDeckId?: string): Promise<ImportResult>`**
  - Imports decks and/or cards from an Anki .apkg package file
  - Supports importing full decks (with all cards) or cards into an existing deck
  - Parses Anki's SQLite database format and converts to app format
  - Handles Anki note models and templates
  - Strips HTML formatting from card content
  - Based on: [Anki .apkg format documentation](https://github.com/SergioFacchini/anki-cards-web-browser/blob/master/documentation/Processing%20Anki's%20.apkg%20files.md)

**ImportResult Interface**:

```typescript
interface ImportResult {
  success: boolean;
  decksImported?: number;
  cardsImported?: number;
  errors?: string[];
}
```

**Error Handling**:

- Individual item errors are collected and returned in the `errors` array
- Import continues even if some items fail
- Success is true if at least one item was imported successfully

**Supported File Formats**:

- `.json` - JSON format for decks and cards
- `.csv` - CSV format for cards only
- `.apkg` - Anki package format for decks and cards (full Anki compatibility)

---

### seedData.ts

**Purpose**: Seeds the database with initial dummy data on first app launch.

**Exports**:

- **`seedDatabase(): Promise<void>`**
  - Seeds the database with dummy decks and cards
  - Only seeds if the database is empty (checks deck count)
  - Uses data from `dummyData.ts`
  - Called automatically on app initialization

**Usage**: Automatically called in `App.tsx` on app start. No manual invocation needed.

---

### dummyData.ts

**Purpose**: Provides dummy data for development, testing, and initial seeding.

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
  cards.forEach((card) => {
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

### Getting Deck Data (Async)

```typescript
import { getDeckById, getCardsByDeckId } from '../utils/storage';

// In a screen component
const route = useRoute<DeckDetailRouteProp>();
const { deckId } = route.params;

const deck = await getDeckById(deckId);
const cards = await getCardsByDeckId(deckId);
```

### Displaying All Decks (Async)

```typescript
import { getAllDecks } from '../utils/storage';
import { useState, useEffect } from 'react';

// In HomeScreen
const [decks, setDecks] = useState<Deck[]>([]);

useEffect(() => {
  const loadDecks = async () => {
    const loadedDecks = await getAllDecks();
    setDecks(loadedDecks);
  };
  loadDecks();
}, []);

{decks.map((deck) => (
  <DeckCard key={deck.id} deck={deck} onPress={handlePress} />
))}
```

## Future Utilities

Potential utility files to add:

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

## Storage Architecture

The app uses SQLite for persistent local storage:

- **Database**: `anki_app.db` (SQLite database file)
- **Location**: App's Documents directory (platform-specific)
- **Initialization**: Database is initialized on app start in `App.tsx`
- **Seeding**: Initial dummy data is seeded automatically if database is empty
- **Persistence**: All data persists across app restarts

### Database Location

- **iOS Simulator**: `~/Library/Developer/CoreSimulator/Devices/[DEVICE_ID]/data/Containers/Data/Application/[APP_ID]/Documents/anki_app.db`
- **Android Emulator**: `/data/data/[PACKAGE_NAME]/databases/anki_app.db`
- **Physical Devices**: Requires device file explorer or export functionality

### Viewing the Database

You can view the database using:

- SQLite command line: `sqlite3 anki_app.db`
- DB Browser for SQLite: https://sqlitebrowser.org/
- Export functionality (to be implemented)
