// Mock Expo modules before any imports
jest.mock('expo-sqlite', () => ({
  openDatabaseAsync: jest.fn(() =>
    Promise.resolve({
      execAsync: jest.fn(() => Promise.resolve()),
      getAllAsync: jest.fn(() => Promise.resolve([])),
      getFirstAsync: jest.fn(() => Promise.resolve(null)),
      runAsync: jest.fn(() => Promise.resolve()),
      closeAsync: jest.fn(() => Promise.resolve()),
    })
  ),
}));

// expo-document-picker is mocked in test files that need it

// Silence console errors in tests unless explicitly testing them
global.console = {
  ...console,
  error: jest.fn(),
  warn: jest.fn(),
};
