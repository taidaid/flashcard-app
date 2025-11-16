import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Deck } from '../types';
interface DeckCardProps {
  deck: Deck;
  onPress: () => void;
}

export default function DeckCard({ deck, onPress }: Readonly<DeckCardProps>) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.content}>
        <Text style={styles.name}>{deck.name}</Text>
        {deck.description && (
          <Text style={styles.description}>{deck.description}</Text>
        )}
        <Text style={styles.cardCount}>
          {deck.cardCount || 0} {deck.cardCount === 1 ? 'card' : 'cards'}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  content: {
    gap: 8,
  },
  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#000',
  },
  description: {
    fontSize: 14,
    color: '#666',
  },
  cardCount: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
});
