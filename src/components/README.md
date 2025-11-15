# Components Directory

This directory contains reusable UI components used throughout the application.

## Overview

Components are self-contained, reusable pieces of UI that can be used across multiple screens. Each component should be:
- **Reusable**: Designed to work in different contexts
- **Type-safe**: Fully typed with TypeScript
- **Self-contained**: Includes its own styles and logic
- **Documented**: Clear props interface and usage examples

## Components

### DeckCard

**File**: `DeckCard.tsx`

Displays a flashcard deck in a card format, showing deck information and allowing navigation to the deck detail screen.

**Props**:
```typescript
interface DeckCardProps {
  deck: Deck;
  onPress: () => void;
}
```

**Usage**:
```typescript
import DeckCard from '../components/DeckCard';

<DeckCard
  deck={deck}
  onPress={() => navigation.navigate('DeckDetail', { deckId: deck.id })}
/>
```

**Features**:
- Displays deck name, description, and card count
- Touchable card with visual feedback
- Styled with shadow and border for depth

**Used in**: `HomeScreen`

---

### CardListItem

**File**: `CardListItem.tsx`

Displays a flashcard preview in a list format, showing the front and back of the card.

**Props**:
```typescript
interface CardListItemProps {
  card: Card;
  onPress: () => void;
}
```

**Usage**:
```typescript
import CardListItem from '../components/CardListItem';

<CardListItem
  card={card}
  onPress={() => navigation.navigate('Study', { deckId: card.deckId })}
/>
```

**Features**:
- Shows card front (question) and back (answer) preview
- Truncates long text with `numberOfLines`
- Touchable list item for navigation

**Used in**: `DeckDetailScreen`

## Component Guidelines

### Creating New Components

1. **File Structure**:
   ```typescript
   import React from 'react';
   import { View, Text, StyleSheet } from 'react-native';
   
   interface ComponentNameProps {
     // Define props
   }
   
   export default function ComponentName({ prop1, prop2 }: ComponentNameProps) {
     return (
       <View style={styles.container}>
         {/* Component JSX */}
       </View>
     );
   }
   
   const styles = StyleSheet.create({
     // Styles
   });
   ```

2. **Props Interface**: Always define a TypeScript interface for props
3. **Styling**: Use StyleSheet.create for performance
4. **Accessibility**: Consider accessibility props (accessibilityLabel, etc.)
5. **Documentation**: Add JSDoc comments for complex components

### Best Practices

- **Single Responsibility**: Each component should have one clear purpose
- **Props Over State**: Prefer props over internal state when possible
- **Composition**: Build complex components from simpler ones
- **Performance**: Use React.memo for expensive components if needed
- **Testing**: Components should be testable in isolation

## Future Components

Potential components to add:
- `Button` - Reusable button component
- `Input` - Text input component
- `Card` - Generic card container
- `LoadingSpinner` - Loading indicator
- `EmptyState` - Empty state message component
- `FlashcardView` - Card flip animation component

