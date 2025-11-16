import React from 'react';
import { render, fireEvent, waitFor } from '@testing-library/react-native';
import * as DocumentPicker from 'expo-document-picker';
import * as ReactNavigationNative from '@react-navigation/native';
import ImportScreen from './ImportScreen';
// Mock all modules before imports - Jest will automatically use __mocks__ folder
jest.mock('expo-document-picker');
jest.mock('@react-navigation/native');
jest.mock('@react-navigation/native-stack');
jest.mock('expo/src/winter');

// Get mock functions from the mocked modules
const { __mockUseRoute } = ReactNavigationNative as unknown as {
  __mockUseRoute: jest.Mock;
};

describe('ImportScreen', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render import decks screen', () => {
    __mockUseRoute.mockReturnValue({
      params: { importType: 'decks' },
    });

    const { getByText } = render(<ImportScreen />);
    expect(getByText('Import Decks')).toBeTruthy();
    expect(getByText('Select a file to import flashcard decks.')).toBeTruthy();
  });

  it('should render import cards screen', () => {
    __mockUseRoute.mockReturnValue({
      params: { importType: 'cards', deckId: 'deck-1' },
    });

    const { getByText } = render(<ImportScreen />);
    expect(getByText('Import Cards')).toBeTruthy();
    expect(
      getByText('Select a file to import cards to this deck.')
    ).toBeTruthy();
  });

  it('should show select file button', () => {
    __mockUseRoute.mockReturnValue({
      params: { importType: 'decks' },
    });

    const { getByText } = render(<ImportScreen />);
    expect(getByText('Select File')).toBeTruthy();
  });

  it('should handle file selection', async () => {
    __mockUseRoute.mockReturnValue({
      params: { importType: 'decks' },
    });

    const mockFile = {
      canceled: false,
      assets: [
        {
          name: 'test.apkg',
          size: 1024,
          uri: 'file://test.apkg',
        },
      ],
    };

    (DocumentPicker.getDocumentAsync as jest.Mock).mockResolvedValue(mockFile);

    const { getByText } = render(<ImportScreen />);
    const selectButton = getByText('Select File');

    fireEvent.press(selectButton);

    await waitFor(() => {
      expect(DocumentPicker.getDocumentAsync).toHaveBeenCalled();
    });
  });
});
