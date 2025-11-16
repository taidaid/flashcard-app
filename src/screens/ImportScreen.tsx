import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import { useRoute, useNavigation, RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { importFromFile } from '../utils/import';

type ImportRouteProp = RouteProp<RootStackParamList, 'Import'>;
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function ImportScreen() {
  const route = useRoute<ImportRouteProp>();
  const navigation = useNavigation<NavigationProp>();
  const { importType, deckId } = route.params;

  const [loading, setLoading] = useState(false);
  const [selectedFile, setSelectedFile] =
    useState<DocumentPicker.DocumentPickerResult | null>(null);

  const handleSelectFile = async () => {
    try {
      setLoading(true);
      const result = await DocumentPicker.getDocumentAsync({
        type: '*/*',
        copyToCacheDirectory: true,
      });

      if (!result.canceled && result.assets && result.assets.length > 0) {
        setSelectedFile(result);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to select file. Please try again.');
      console.error('File picker error:', error);
    } finally {
      setLoading(false);
    }
  };

  const showSuccessAlert = (result: {
    decksImported?: number;
    cardsImported?: number;
    errors?: string[];
  }) => {
    const successParts: string[] = [];
    if (result.decksImported && result.decksImported > 0) {
      successParts.push(`${result.decksImported} deck(s)`);
    }
    if (result.cardsImported && result.cardsImported > 0) {
      successParts.push(`${result.cardsImported} card(s)`);
    }

    const successMessage =
      successParts.length > 0
        ? `Successfully imported ${successParts.join(' and ')}.`
        : 'Import completed.';

    if (result.errors && result.errors.length > 0) {
      const errorCount = result.errors.length;
      Alert.alert(
        'Import Completed with Warnings',
        `${successMessage}\n\n${errorCount} error(s) occurred during import.`,
        [
          {
            text: 'View Details',
            onPress: () => {
              const errorDetails =
                result.errors?.slice(0, 10).join('\n') +
                (errorCount > 10 ? `\n... and ${errorCount - 10} more` : '');
              Alert.alert('Import Errors', errorDetails);
            },
          },
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
            style: 'default',
          },
        ]
      );
    } else {
      Alert.alert('Import Successful', successMessage, [
        {
          text: 'OK',
          onPress: () => navigation.goBack(),
        },
      ]);
    }
  };

  const handleImport = async () => {
    if (
      !selectedFile ||
      selectedFile.canceled ||
      !selectedFile.assets ||
      selectedFile.assets.length === 0
    ) {
      Alert.alert('No File Selected', 'Please select a file to import.');
      return;
    }

    try {
      setLoading(true);
      const file = selectedFile.assets[0];

      if (!file.uri) {
        Alert.alert('Error', 'File URI is missing.');
        return;
      }

      // Validate deckId for card imports
      if (importType === 'cards' && !deckId) {
        Alert.alert(
          'Error',
          'Deck ID is required for importing cards. Please try again from the deck detail screen.'
        );
        return;
      }

      // Import the file
      const result = await importFromFile(
        file.uri,
        file.name,
        importType,
        deckId
      );

      if (result.success) {
        showSuccessAlert(result);
      } else {
        // Show error message
        const errorMessage =
          result.errors && result.errors.length > 0
            ? result.errors.join('\n')
            : 'Failed to import file. Please check the file format and try again.';

        Alert.alert('Import Failed', errorMessage);
      }
    } catch (error) {
      Alert.alert(
        'Import Error',
        `Failed to import file: ${error instanceof Error ? error.message : 'Unknown error'}`
      );
      console.error('Import error:', error);
    } finally {
      setLoading(false);
    }
  };

  const importTitle = importType === 'decks' ? 'Import Decks' : 'Import Cards';
  const importDescription =
    importType === 'decks'
      ? 'Select a file to import flashcard decks.'
      : `Select a file to import cards to this deck.`;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{importTitle}</Text>
      <Text style={styles.description}>{importDescription}</Text>

      <View style={styles.content}>
        {selectedFile &&
        !selectedFile.canceled &&
        selectedFile.assets &&
        selectedFile.assets.length > 0 ? (
          <View style={styles.fileInfo}>
            <Text style={styles.fileLabel}>Selected File:</Text>
            <Text style={styles.fileName}>{selectedFile.assets[0].name}</Text>
            <Text style={styles.fileSize}>
              {(selectedFile.assets[0].size || 0) / 1024} KB
            </Text>
          </View>
        ) : (
          <Text style={styles.noFileText}>No file selected</Text>
        )}

        <TouchableOpacity
          style={[styles.button, styles.selectButton]}
          onPress={handleSelectFile}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator size="small" color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Select File</Text>
          )}
        </TouchableOpacity>

        {selectedFile && !selectedFile.canceled && (
          <TouchableOpacity
            style={[styles.button, styles.importButton]}
            onPress={handleImport}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Import</Text>
            )}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 8,
    textAlign: 'center',
    color: '#000',
  },
  description: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 32,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
  },
  fileInfo: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 24,
    alignItems: 'center',
  },
  fileLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
  },
  fileName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
    marginBottom: 4,
  },
  fileSize: {
    fontSize: 14,
    color: '#999',
  },
  noFileText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
    marginBottom: 24,
  },
  button: {
    paddingVertical: 16,
    paddingHorizontal: 32,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    minHeight: 52,
  },
  selectButton: {
    backgroundColor: '#007AFF',
  },
  importButton: {
    backgroundColor: '#34C759',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
