# Screens Directory

This directory contains all screen components - full-page views that represent different routes in the application.

## Overview

Screens are top-level components that represent complete pages in the app. Each screen:

- Maps to a route in the navigation system
- Manages its own state and data fetching
- Handles user interactions and navigation
- Uses components from the `components/` directory

## Screens

### HomeScreen

**File**: `HomeScreen.tsx`  
**Route**: `Home`  
**Parameters**: None

**Purpose**: Displays a list of all available flashcard decks.

**Features**:

- Shows all decks in a scrollable list
- Each deck is displayed using the `DeckCard` component
- Tapping a deck navigates to the `DeckDetail` screen
- Displays deck name, description, and card count

**Navigation**:

```typescript
navigation.navigate('DeckDetail', { deckId: deck.id });
```

**Data Source**: `getAllDecks()` from `utils/storage.ts` (SQLite database)

**State Management**:

- Uses `useState` for decks and loading state
- Uses `useFocusEffect` to reload data when screen comes into focus
- Shows loading indicator while fetching data
- Displays empty state if no decks found

---

### DeckDetailScreen

**File**: `DeckDetailScreen.tsx`  
**Route**: `DeckDetail`  
**Parameters**: `{ deckId: string }`

**Purpose**: Shows detailed information about a specific deck and lists all cards in that deck.

**Features**:

- Displays deck name and description
- Shows a scrollable list of all cards in the deck
- Each card is displayed using the `CardListItem` component
- Tapping any card navigates to the `Study` screen
- Shows card count

**Navigation**:

```typescript
navigation.navigate('Study', { deckId });
```

**Data Source**:

- Deck: `getDeckById(deckId)` from `utils/storage.ts` (SQLite database)
- Cards: `getCardsByDeckId(deckId)` from `utils/storage.ts` (SQLite database)

**State Management**:

- Uses `useState` for deck, cards, and loading state
- Uses `useFocusEffect` to reload data when screen comes into focus
- Shows loading indicator while fetching data
- Displays empty state if no cards found

**Error Handling**: Displays error message if deck is not found

---

### StudyScreen

**File**: `StudyScreen.tsx`  
**Route**: `Study`  
**Parameters**: `{ deckId: string }`

**Purpose**: Displays all flashcard data for studying, showing both front and back of each card.

**Features**:

- Shows deck name and study session title
- Displays all cards in a scrollable list
- Each card shows:
  - Card number (e.g., "Card 1 of 3")
  - Front side (question)
  - Back side (answer)
- Clear visual separation between cards

**Data Source**:

- Deck: `getDeckById(deckId)` from `utils/storage.ts` (SQLite database)
- Cards: `getCardsByDeckId(deckId)` from `utils/storage.ts` (SQLite database)

**State Management**:

- Uses `useState` for deck, cards, and loading state
- Uses `useFocusEffect` to reload data when screen comes into focus
- Shows loading indicator while fetching data
- Displays empty state if no cards found

**Error Handling**: Displays error message if deck is not found

**Future Enhancements**:

- Card flip animation
- One card at a time view
- Study progress tracking
- Answer buttons (Again, Hard, Good, Easy)
- Spaced repetition algorithm integration

---

### ImportScreen

**File**: `ImportScreen.tsx`  
**Route**: `Import`  
**Parameters**: `{ importType: 'decks' | 'cards'; deckId?: string }`

**Purpose**: Provides a file picker interface for importing decks or cards from external files.

**Features**:

- File selection using device's document picker
- Supports importing decks (from Home screen) or cards (from Deck Detail screen)
- Displays selected file information (name and size)
- Shows loading states during file selection and import
- Provides user feedback through alerts

**Navigation**:

```typescript
// From Home screen - import decks
navigation.navigate('Import', { importType: 'decks' });

// From Deck Detail screen - import cards
navigation.navigate('Import', { importType: 'cards', deckId: deckId });
```

**State Management**:

- Uses `useState` for loading state and selected file
- Handles file picker cancellation gracefully
- Shows appropriate UI based on file selection state

**Dependencies**: `expo-document-picker` for file selection

**Import Functionality**:

- Supports importing from `.json`, `.csv`, and `.apkg` (Anki) file formats
- JSON: Import decks and/or cards
- CSV: Import cards only (requires front/back columns)
- APKG: Import Anki decks with full card support, including template processing

**Future Enhancements**:

- Import progress indicator
- Preview of import data before confirming
- Support for media files in .apkg imports
- Better HTML rendering (currently strips HTML tags)

## Screen Guidelines

### Creating New Screens

1. **File Structure**:

   ```typescript
   import React from 'react';
   import { View, Text, StyleSheet } from 'react-native';
   import { useRoute, useNavigation } from '@react-navigation/native';
   import { RouteProp } from '@react-navigation/native';
   import { NativeStackNavigationProp } from '@react-navigation/native-stack';
   import { RootStackParamList } from '../types';

   type ScreenRouteProp = RouteProp<RootStackParamList, 'ScreenName'>;
   type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

   export default function ScreenName() {
     const route = useRoute<ScreenRouteProp>();
     const navigation = useNavigation<NavigationProp>();

     // Screen logic

     return (
       <View style={styles.container}>
         {/* Screen content */}
       </View>
     );
   }

   const styles = StyleSheet.create({
     // Styles
   });
   ```

2. **Navigation Setup**: Add the screen to `src/navigation/index.tsx`
3. **Type Definitions**: Add route parameters to `src/types/index.ts`
4. **Error Handling**: Handle missing data gracefully

### Best Practices

- **Route Parameters**: Always type route parameters using `RouteProp`
- **Navigation**: Use typed navigation hooks for type safety
- **Data Fetching**: Handle loading and error states with async/await
- **State Management**: Use `useFocusEffect` to refresh data when screen is focused
- **Loading States**: Always show loading indicators during async operations
- **Empty States**: Provide helpful messages when no data is available
- **Performance**: Use FlatList for long lists instead of ScrollView + map
- **Accessibility**: Ensure screens are accessible
- **Styling**: Use consistent styling patterns across screens

## Screen Flow

```
HomeScreen
    ↓ (tap deck)
DeckDetailScreen
    ↓ (tap card)
StudyScreen
```

## Future Screens

Potential screens to add:

- `CreateDeckScreen` - Create a new deck
- `EditDeckScreen` - Edit deck information
- `CreateCardScreen` - Create a new card
- `EditCardScreen` - Edit card content
- `SettingsScreen` - App settings
- `ImportScreen` - Import decks from .apkg files
- `ExportScreen` - Export decks
