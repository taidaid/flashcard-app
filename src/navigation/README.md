# Navigation Structure

This directory contains the navigation configuration for the Anki-compatible flashcard app.

## Overview

The app uses React Navigation v7 with a native stack navigator to manage screen transitions. The navigation structure follows a hierarchical flow:

1. **Home Screen** → List of all flashcard decks
2. **Deck Detail Screen** → Details about a specific deck
3. **Study Screen** → Flashcard study session for a deck
4. **Import Screen** → File picker for importing decks or cards

## Navigation Flow

```
Home Screen
    ↓ (navigate to deck)
Deck Detail Screen
    ↓ (start study session)
Study Screen
```

## Screen Definitions

### Home Screen

- **Route Name**: `Home`
- **Path**: `/`
- **Parameters**: None
- **Purpose**: Displays a list of all available flashcard decks
- **Component**: `src/screens/HomeScreen.tsx`

### Deck Detail Screen

- **Route Name**: `DeckDetail`
- **Path**: `/deck/:deckId`
- **Parameters**:
  - `deckId` (string): Unique identifier for the deck
- **Purpose**: Shows detailed information about a specific deck, including card count, description, and study options
- **Component**: `src/screens/DeckDetailScreen.tsx`

### Study Screen

- **Route Name**: `Study`
- **Path**: `/study/:deckId`
- **Parameters**:
  - `deckId` (string): Unique identifier for the deck to study
- **Purpose**: Provides the flashcard study interface where users can review cards and mark their performance
- **Component**: `src/screens/StudyScreen.tsx`

### Import Screen

- **Route Name**: `Import`
- **Path**: `/import`
- **Parameters**:
  - `importType` ('decks' | 'cards'): Type of import - decks or cards
  - `deckId` (string, optional): Required when importing cards, specifies target deck
- **Purpose**: Provides a file picker interface for importing decks or cards from external files
- **Component**: `src/screens/ImportScreen.tsx`
- **Header Buttons**: Available from Home and Deck Detail screens via header button

## Type Definitions

Navigation types are defined in `src/types/index.ts`:

```typescript
export type RootStackParamList = {
  Home: undefined;
  DeckDetail: { deckId: string };
  Study: { deckId: string };
  Import: { importType: 'decks' | 'cards'; deckId?: string };
};
```

This ensures type safety when navigating between screens. When navigating to `DeckDetail` or `Study`, you must provide a `deckId` parameter. When navigating to `Import`, you must provide `importType`, and `deckId` is required when `importType` is `'cards'`.

## Usage Examples

### Navigating to Deck Detail Screen

```typescript
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

function MyComponent() {
  const navigation = useNavigation<NavigationProp>();

  const handleDeckPress = (deckId: string) => {
    navigation.navigate('DeckDetail', { deckId });
  };

  // ...
}
```

### Navigating to Study Screen

```typescript
const handleStartStudy = (deckId: string) => {
  navigation.navigate('Study', { deckId });
};
```

### Navigating to Import Screen

```typescript
// From Home screen - import decks
const handleImportDecks = () => {
  navigation.navigate('Import', { importType: 'decks' });
};

// From Deck Detail screen - import cards
const handleImportCards = (deckId: string) => {
  navigation.navigate('Import', { importType: 'cards', deckId });
};
```

### Accessing Route Parameters

```typescript
import { useRoute } from '@react-navigation/native';
import { RouteProp } from '@react-navigation/native';

type DeckDetailRouteProp = RouteProp<RootStackParamList, 'DeckDetail'>;

function DeckDetailScreen() {
  const route = useRoute<DeckDetailRouteProp>();
  const { deckId } = route.params;

  // Use deckId to fetch deck data
}
```

## Navigation Configuration

The navigation is configured in `index.tsx` using:

- **NavigationContainer**: Wraps the entire navigation tree (required at the root)
- **Stack.Navigator**: Creates a stack-based navigation structure
- **Stack.Screen**: Defines individual screens with their components and options

### Screen Options

Each screen can have custom options:

```typescript
<Stack.Screen
  name="Home"
  component={HomeScreen}
  options={{
    title: 'Home',
    headerStyle: { backgroundColor: '#f8f9fa' },
    // ... other options
  }}
/>
```

Common options include:

- `title`: Header title for the screen
- `headerStyle`: Styling for the header
- `headerTintColor`: Color for header text and buttons
- `headerShown`: Show/hide the header (boolean)
- `headerRight`: Component to display on the right side of the header

### Header Buttons

The Home and Deck Detail screens include an "Import" button in the header:

```typescript
<Stack.Screen
  name="Home"
  component={HomeScreen}
  options={({ navigation }) => ({
    title: 'Home',
    headerRight: () => (
      <TouchableOpacity
        onPress={() => navigation.navigate('Import', { importType: 'decks' })}
      >
        <Text>Import</Text>
      </TouchableOpacity>
    ),
  })}
/>
```

- **Home Screen**: Import button navigates to Import screen with `importType: 'decks'`
- **Deck Detail Screen**: Import button navigates to Import screen with `importType: 'cards'` and the current `deckId`

## Future Enhancements

Potential navigation improvements:

1. **Tab Navigation**: Add bottom tabs for quick access to Home, Study, and Settings
2. **Modal Screens**: Use modal presentation for card creation/editing
3. **Deep Linking**: Support URL-based navigation for sharing decks
4. **Navigation Guards**: Prevent navigation during active study sessions
5. **Back Button Handling**: Custom back button behavior for study sessions

## Dependencies

- `@react-navigation/native`: Core navigation library
- `@react-navigation/native-stack`: Stack navigator implementation
- `react-native-screens`: Native screen components
- `react-native-safe-area-context`: Safe area handling

## Related Files

- `src/types/index.ts`: TypeScript type definitions for navigation
- `src/screens/`: Screen components used in navigation
- `App.tsx`: Root component that includes Navigation
