import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { RootStackParamList } from '../types';
import HomeScreen from '../screens/HomeScreen';
import DeckDetailScreen from '../screens/DeckDetailScreen';
import StudyScreen from '../screens/StudyScreen';
import ImportScreen from '../screens/ImportScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function Navigation() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={({ navigation }) => ({
            title: 'Home',
            headerRight: () => (
              <TouchableOpacity
                style={styles.headerButton}
                onPress={() =>
                  navigation.navigate('Import', { importType: 'decks' })
                }
              >
                <Text style={styles.headerButtonText}>Import</Text>
              </TouchableOpacity>
            ),
          })}
        />
        <Stack.Screen
          name="DeckDetail"
          component={DeckDetailScreen}
          options={({ navigation, route }) => ({
            title: 'Deck Details',
            headerRight: () => (
              <TouchableOpacity
                style={styles.headerButton}
                onPress={() =>
                  navigation.navigate('Import', {
                    importType: 'cards',
                    deckId: route.params.deckId,
                  })
                }
              >
                <Text style={styles.headerButtonText}>Import</Text>
              </TouchableOpacity>
            ),
          })}
        />
        <Stack.Screen
          name="Study"
          component={StudyScreen}
          options={{ title: 'Study' }}
        />
        <Stack.Screen
          name="Import"
          component={ImportScreen}
          options={{ title: 'Import' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  headerButton: {
    marginRight: 16,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  headerButtonText: {
    color: '#007AFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
