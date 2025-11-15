import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useFocusEffect, useRoute, RouteProp } from '@react-navigation/native';
import { Card, Deck, RootStackParamList } from '../types';
import { getCardsByDeckId, getDeckById } from '../utils/storage';

type StudyRouteProp = RouteProp<RootStackParamList, 'Study'>;

export default function StudyScreen() {
  const route = useRoute<StudyRouteProp>();
  const { deckId } = route.params;

  const [deck, setDeck] = useState<Deck | null>(null);
  const [cards, setCards] = useState<Card[]>([]);
  const [loading, setLoading] = useState(true);

  const loadData = useCallback(async () => {
    try {
      setLoading(true);
      const loadedDeck = await getDeckById(deckId);
      const loadedCards = await getCardsByDeckId(deckId);
      setDeck(loadedDeck);
      setCards(loadedCards);
    } catch (error) {
      console.error('Failed to load study data:', error);
    } finally {
      setLoading(false);
    }
  }, [deckId]);

  useFocusEffect(
    React.useCallback(() => {
      loadData();
    }, [deckId, loadData])
  );

  if (loading) {
    return (
      <View style={styles.container}>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#000" />
        </View>
      </View>
    );
  }

  if (!deck) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Deck not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Study Screen</Text>
      <Text style={styles.deckName}>{deck.name}</Text>
      <Text style={styles.subtitle}>Flashcard Study Session</Text>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {cards.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>No cards to study</Text>
          </View>
        ) : (
          cards.map((card, index) => (
            <View key={card.id} style={styles.cardContainer}>
              <Text style={styles.cardNumber}>
                Card {index + 1} of {cards.length}
              </Text>
              <View style={styles.cardSection}>
                <Text style={styles.cardLabel}>Front:</Text>
                <Text style={styles.cardFront}>{card.front}</Text>
              </View>
              <View style={styles.cardSection}>
                <Text style={styles.cardLabel}>Back:</Text>
                <Text style={styles.cardBack}>{card.back}</Text>
              </View>
            </View>
          ))
        )}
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
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
    textAlign: 'center',
    color: '#333',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 20,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 16,
  },
  cardContainer: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  cardNumber: {
    fontSize: 12,
    color: '#999',
    marginBottom: 12,
    fontWeight: '500',
  },
  cardSection: {
    marginBottom: 16,
  },
  cardLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  cardFront: {
    fontSize: 18,
    fontWeight: '600',
    color: '#000',
    lineHeight: 24,
  },
  cardBack: {
    fontSize: 16,
    color: '#333',
    lineHeight: 22,
  },
  errorText: {
    fontSize: 16,
    color: '#ff0000',
    textAlign: 'center',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    padding: 20,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
  },
});
