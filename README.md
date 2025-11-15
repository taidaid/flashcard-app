# Anki-Compatible Flashcard App

A mobile flashcard application built with React Native (Expo) and TypeScript, designed to be compatible with Anki's file format and study system.

## Tech Stack

- **React Native**: Mobile framework via Expo
- **Expo**: Development platform and tooling
- **TypeScript**: Type-safe development
- **React Navigation**: Navigation library with TypeScript support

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
cd anki-app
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
anki-app/
├── src/
│   ├── components/     # Reusable UI components
│   ├── screens/        # Screen components
│   ├── navigation/     # Navigation configuration
│   ├── utils/          # Utility functions
│   └── types/          # TypeScript type definitions
├── assets/             # Images, fonts, and other assets
├── App.tsx             # Main app component
├── app.json            # Expo configuration
└── package.json        # Dependencies and scripts
```

## Development

### Code Quality

This project uses ESLint and Prettier for code quality:

- **ESLint**: Linting with TypeScript support
- **Prettier**: Code formatting

### TypeScript

The project is fully typed with TypeScript. Type definitions are located in `src/types/`.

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

