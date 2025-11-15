import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { RouteProp } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types';
import { getDeckById, getCardsByDeckId } from '../utils/dummyData';
import CardListItem from '../components/CardListItem';

type DeckDetailRouteProp = RouteProp<RootStackParamList, 'DeckDetail'>;
type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function DeckDetailScreen() {
  const route = useRoute<DeckDetailRouteProp>();
  const navigation = useNavigation<NavigationProp>();
  const { deckId } = route.params;

  const deck = getDeckById(deckId);
  const cards = getCardsByDeckId(deckId);

  const handleCardPress = () => {
    navigation.navigate('Study', { deckId });
  };

  if (!deck) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Deck not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Deck Detail Screen</Text>
      <Text style={styles.deckName}>{deck.name}</Text>
      {deck.description && (
        <Text style={styles.description}>{deck.description}</Text>
      )}
      <Text style={styles.sectionTitle}>Cards ({cards.length})</Text>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {cards.map((card) => (
          <CardListItem
            key={card.id}
            card={card}
            onPress={handleCardPress}
          />
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 8,
    textAlign: 'center',
    color: '#000',
  },
  deckName: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 8,
    textAlign: 'center',
    color: '#333',
  },
  description: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 12,
    paddingHorizontal: 16,
    color: '#000',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  errorText: {
    fontSize: 16,
    color: '#ff0000',
    textAlign: 'center',
  },
});

