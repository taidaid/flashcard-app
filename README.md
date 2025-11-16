# Anki-Compatible Flashcard App

A mobile flashcard application built with React Native (Expo) and TypeScript, designed to be compatible with Anki's file format and study system.

## Tech Stack

- **React Native**: Mobile framework via Expo
- **Expo**: Development platform and tooling
- **TypeScript**: Type-safe development
- **React Navigation**: Navigation library with TypeScript support
- **SQLite**: Local database storage via expo-sqlite

## Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Expo CLI (installed globally or via npx)
- For iOS development: Xcode (macOS only)
- For Android development: Android Studio

## Getting Started

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd flashcard-app
```

2. Install dependencies:

```bash
npm install
```

### Running the App

#### Start the development server:

```bash
npm start
```

This will start the Expo development server. You can then:

- Press `i` to open in iOS Simulator (macOS only)
- Press `a` to open in Android Emulator
- Press `w` to open in web browser
- Scan the QR code with Expo Go app on your physical device

#### Platform-specific commands:

```bash
# iOS Simulator (macOS only)
npm run ios

# Android Emulator
npm run android

# Web browser
npm run web
```

## Project Structure

```
flashcard-app/
├── src/
│   ├── components/     # Reusable UI components (see src/components/README.md)
│   ├── screens/        # Screen components (see src/screens/README.md)
│   ├── navigation/     # Navigation configuration (see src/navigation/README.md)
│   ├── utils/          # Utility functions (see src/utils/README.md)
│   └── types/          # TypeScript type definitions (see src/types/README.md)
├── assets/             # Images, fonts, and other assets
├── App.tsx             # Main app component
├── app.json            # Expo configuration
└── package.json        # Dependencies and scripts
```

### Documentation

Each directory contains detailed documentation:

- [`src/README.md`](./src/README.md) - Overview of source directory structure
- [`src/components/README.md`](./src/components/README.md) - Component documentation
- [`src/screens/README.md`](./src/screens/README.md) - Screen documentation
- [`src/navigation/README.md`](./src/navigation/README.md) - Navigation setup and usage
- [`src/utils/README.md`](./src/utils/README.md) - Utility functions documentation
- [`src/types/README.md`](./src/types/README.md) - Type definitions documentation

## Development

### Development Workflow

See [`WORKFLOW.md`](./WORKFLOW.md) for detailed development workflow and quality standards.

### Code Quality

This project uses multiple tools for code quality:

- **TypeScript**: Type checking (`npm run type-check`)
- **ESLint**: Linting with TypeScript and SonarQube support (`npm run lint`)
- **Prettier**: Code formatting (`npm run format`)
- **Jest**: Unit testing (`npm run test`)
- **SonarQube**: Static analysis via `eslint-plugin-sonarjs`

### Running Quality Checks

```bash
# Run all quality checks
npm run check

# Individual checks
npm run type-check      # TypeScript type checking
npm run lint            # ESLint linting
npm run test            # Run tests
npm run test:coverage   # Run tests with coverage
npm run format:check    # Check formatting
```

### Pre-commit Hooks

Pre-commit hooks automatically run quality checks before commits:

- Type checking
- Linting
- Formatting check
- Tests with coverage

### TypeScript

The project is fully typed with TypeScript. Type definitions are located in `src/types/`.

### Testing

- **Framework**: Jest with React Native Testing Library
- **Coverage**: Minimum 80% coverage required
- **Test Files**: Co-located with source files (`*.test.ts`, `*.test.tsx`)

### Local Storage

The app uses SQLite for persistent local storage:

- Database file: `anki_app.db`
- Automatically initialized on app start
- Seeded with dummy data on first launch
- All decks and cards persist across app restarts

See [`src/utils/README.md`](./src/utils/README.md) for storage documentation.

## Future Features

- Deck import/export (.apkg files)
- Spaced repetition algorithm (SM-2 or Anki's algorithm)
- Card creation and editing
- Study sessions with review scheduling
- Media support (images, audio, video)
- Sync with AnkiWeb or cloud storage
- Offline-first architecture

## Contributing

1. Create a feature branch
2. Make your changes
3. Ensure code passes linting and formatting checks
4. Submit a pull request

## License

[Add your license here]
