// Base TypeScript type definitions for the Anki-compatible flashcard app

export interface Card {
  id: string;
  front: string;
  back: string;
  deckId: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Deck {
  id: string;
  name: string;
  description?: string;
  createdAt: Date;
  updatedAt: Date;
  cardCount?: number;
}

export type RootStackParamList = {
  Home: undefined;
  DeckDetail: { deckId: string };
  Study: { deckId: string };
  Import: { importType: 'decks' | 'cards'; deckId?: string };
};
