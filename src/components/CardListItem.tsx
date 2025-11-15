import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Card } from '../types';

interface CardListItemProps {
  card: Card;
  onPress: () => void;
}

export default function CardListItem({ card, onPress }: CardListItemProps) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.content}>
        <Text style={styles.front} numberOfLines={2}>
          {card.front}
        </Text>
        <Text style={styles.back} numberOfLines={1}>
          {card.back}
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
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  content: {
    gap: 8,
  },
  front: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  back: {
    fontSize: 14,
    color: '#666',
  },
});

