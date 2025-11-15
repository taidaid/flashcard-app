# Tech Stack Decisions and Future Considerations

## Current Tech Stack

### Core Technologies

- **React Native**: Mobile framework via Expo
  - Provides cross-platform mobile development (iOS, Android, Web)
  - Large community and ecosystem
  - Hot reloading for fast development

- **Expo**: Development platform and tooling
  - Simplified development workflow
  - Built-in APIs and services
  - Easy deployment and updates
  - Good for rapid prototyping and development

- **TypeScript**: Type-safe development
  - Better code quality and maintainability
  - Improved developer experience with autocomplete
  - Catch errors at compile time
  - Better refactoring support

- **React Navigation**: Navigation library
  - Most popular navigation solution for React Native
  - Full TypeScript support
  - Native performance
  - Flexible navigation patterns

### Development Tools

- **ESLint**: Code linting with TypeScript support
- **Prettier**: Code formatting for consistency
- **Expo CLI**: Development and build tooling

## Future Tech Stack Considerations

### State Management

**Options to consider:**
- **Redux Toolkit**: 
  - Pros: Mature, predictable state management, great DevTools
  - Cons: More boilerplate, learning curve
  - Use case: Complex state management, time-travel debugging

- **Zustand**: 
  - Pros: Simple API, minimal boilerplate, good TypeScript support
  - Cons: Smaller ecosystem than Redux
  - Use case: Simpler state needs, lightweight solution

- **React Context + useReducer**: 
  - Pros: Built-in, no dependencies
  - Cons: Can lead to performance issues if not careful
  - Use case: Simple state management needs

**Recommendation**: Start with Zustand for simplicity, migrate to Redux Toolkit if complexity grows.

### Data Storage

**Local Storage:**
- **@react-native-async-storage/async-storage**: 
  - Simple key-value storage
  - Good for user preferences and small data
  - Use case: Settings, user preferences

- **expo-sqlite** or **react-native-sqlite-2**: 
  - SQLite database for structured data
  - Good for card storage and study history
  - Use case: Decks, cards, study sessions, review history
  - **Note**: Anki uses SQLite, so this is essential for compatibility

- **WatermelonDB**: 
  - Reactive database framework
  - Built for React Native
  - Good performance with large datasets
  - Use case: If we need advanced querying and reactivity

**Recommendation**: Use expo-sqlite for card/deck storage (Anki compatibility), AsyncStorage for settings.

### Anki Compatibility

**File Format Support:**
- **.apkg files**: Anki package format (ZIP archive containing SQLite database and media files)
  - Need to implement ZIP extraction
  - Parse SQLite database structure
  - Handle media files (images, audio, video)

**Database Structure:**
- Anki uses SQLite with specific schema:
  - `notes` table: Card content (front/back)
  - `cards` table: Card instances with scheduling info
  - `decks` table: Deck information
  - `revlog` table: Review history
  - Need to maintain compatibility with Anki's schema

**Spaced Reputation Algorithm:**
- **SM-2 Algorithm**: Original SuperMemo algorithm
  - Simpler to implement
  - Good baseline

- **Anki's Algorithm**: Modified SM-2 with additional factors
  - More sophisticated
  - Better results
  - Requires more complex implementation

**Recommendation**: Start with SM-2, implement Anki's algorithm later for full compatibility.

### Media Support

- **expo-av**: Audio/video playback
- **expo-image**: Optimized image loading
- **expo-file-system**: File system access for media files

### Sync and Cloud Storage

**Options:**
- **AnkiWeb API**: Official Anki sync service
  - Pros: Official, reliable, users already have accounts
  - Cons: Requires reverse engineering or official API access
  - Use case: Sync with existing Anki collections

- **Custom Backend**: 
  - Pros: Full control, custom features
  - Cons: Infrastructure costs, maintenance
  - Use case: Independent sync solution

- **Firebase/Supabase**: 
  - Pros: Easy setup, real-time sync
  - Cons: Vendor lock-in, costs at scale
  - Use case: Quick sync implementation

**Recommendation**: Research AnkiWeb API compatibility first, consider custom backend if needed.

### UI/UX Libraries

**Consider:**
- **React Native Paper** or **NativeBase**: Component libraries
- **React Native Reanimated**: Smooth animations
- **React Native Gesture Handler**: Advanced gestures

### Testing

**Consider:**
- **Jest**: Unit testing
- **React Native Testing Library**: Component testing
- **Detox**: E2E testing

## Architecture Decisions

### Offline-First

- App should work fully offline
- Sync when online
- Conflict resolution strategy needed

### Data Models

- Design data models to match Anki's structure
- Ensure import/export compatibility
- Plan for extensibility

### Performance Considerations

- Lazy loading for large decks
- Virtualized lists for card browsing
- Optimized database queries
- Image/media caching

## Migration Path

1. **Phase 1** (Current): Basic app structure ✅
2. **Phase 2**: Local storage and basic card management
3. **Phase 3**: Spaced repetition algorithm
4. **Phase 4**: Anki file import (.apkg)
5. **Phase 5**: Study interface and review scheduling
6. **Phase 6**: Media support
7. **Phase 7**: Sync capabilities
8. **Phase 8**: Advanced features (custom note types, templates, etc.)

## Notes

- Keep Anki compatibility as a core requirement
- Prioritize offline functionality
- Consider user migration from Anki desktop/mobile
- Plan for scalability as users add many decks/cards

