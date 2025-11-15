import { Deck, Card } from '../types';

// Dummy data for testing navigation and UI
export const dummyDecks: Deck[] = [
  {
    id: '1',
    name: 'Spanish VocabularyA',
    description: 'Common Spanish words and phrases',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-20'),
    cardCount: 3,
  },
  {
    id: '2',
    name: 'React Native Concepts',
    description: 'Important React Native concepts and patterns',
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-18'),
    cardCount: 3,
  },
  {
    id: '3',
    name: 'History Facts',
    description: 'Key historical events and dates',
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-12'),
    cardCount: 3,
  },
];

export const dummyCards: Card[] = [
  // Spanish Vocabulary cards
  {
    id: '1',
    front: 'Hello',
    back: 'Hola',
    deckId: '1',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
  },
  {
    id: '2',
    front: 'Thank you',
    back: 'Gracias',
    deckId: '1',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
  },
  {
    id: '3',
    front: 'Goodbye',
    back: 'Adiós',
    deckId: '1',
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
  },
  // React Native Concepts cards
  {
    id: '4',
    front: 'What is React Native?',
    back: 'A framework for building native mobile apps using React',
    deckId: '2',
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10'),
  },
  {
    id: '5',
    front: 'What is Expo?',
    back: 'A platform and toolkit for React Native development',
    deckId: '2',
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10'),
  },
  {
    id: '6',
    front: 'What is React Navigation?',
    back: 'A library for navigation in React Native apps',
    deckId: '2',
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10'),
  },
  // History Facts cards
  {
    id: '7',
    front: 'When did World War II end?',
    back: '1945',
    deckId: '3',
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-05'),
  },
  {
    id: '8',
    front: 'Who was the first President of the United States?',
    back: 'George Washington',
    deckId: '3',
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-05'),
  },
  {
    id: '9',
    front: 'When did the Berlin Wall fall?',
    back: '1989',
    deckId: '3',
    createdAt: new Date('2024-01-05'),
    updatedAt: new Date('2024-01-05'),
  },
];

// Helper functions to get data
export const getDeckById = (deckId: string): Deck | undefined => {
  return dummyDecks.find((deck) => deck.id === deckId);
};

export const getCardsByDeckId = (deckId: string): Card[] => {
  return dummyCards.filter((card) => card.deckId === deckId);
};

export const getCardById = (cardId: string): Card | undefined => {
  return dummyCards.find((card) => card.id === cardId);
};

