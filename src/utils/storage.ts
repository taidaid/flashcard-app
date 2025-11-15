import { getDatabase } from './database';
import type { Deck, Card } from '../types';

// Deck operations

/**
 * Get all decks from storage
 */
export async function getAllDecks(): Promise<Deck[]> {
  const db = await getDatabase();
  const result = await db.getAllAsync<{
    id: string;
    name: string;
    description: string | null;
    createdAt: string;
    updatedAt: string;
    cardCount: number;
  }>(`
    SELECT 
      d.*,
      COUNT(c.id) as cardCount
    FROM decks d
    LEFT JOIN cards c ON d.id = c.deckId
    GROUP BY d.id
    ORDER BY d.updatedAt DESC
  `);

  return result.map((row) => ({
    id: row.id,
    name: row.name,
    description: row.description || undefined,
    createdAt: new Date(row.createdAt),
    updatedAt: new Date(row.updatedAt),
    cardCount: row.cardCount,
  }));
}

/**
 * Get a deck by ID
 */
export async function getDeckById(deckId: string): Promise<Deck | null> {
  const db = await getDatabase();
  const result = await db.getFirstAsync<{
    id: string;
    name: string;
    description: string | null;
    createdAt: string;
    updatedAt: string;
    cardCount: number;
  }>(
    `
    SELECT 
      d.*,
      COUNT(c.id) as cardCount
    FROM decks d
    LEFT JOIN cards c ON d.id = c.deckId
    WHERE d.id = ?
    GROUP BY d.id
  `,
    [deckId]
  );

  if (!result) {
    return null;
  }

  return {
    id: result.id,
    name: result.name,
    description: result.description || undefined,
    createdAt: new Date(result.createdAt),
    updatedAt: new Date(result.updatedAt),
    cardCount: result.cardCount,
  };
}

/**
 * Save a deck to storage (creates or updates)
 */
export async function saveDeck(deck: Deck): Promise<void> {
  const db = await getDatabase();
  await db.runAsync(
    `
    INSERT OR REPLACE INTO decks (id, name, description, createdAt, updatedAt)
    VALUES (?, ?, ?, ?, ?)
    `,
    [
      deck.id,
      deck.name,
      deck.description || null,
      deck.createdAt.toISOString(),
      deck.updatedAt.toISOString(),
    ]
  );
}

/**
 * Delete a deck and all its cards
 */
export async function deleteDeck(deckId: string): Promise<void> {
  const db = await getDatabase();
  await db.runAsync('DELETE FROM decks WHERE id = ?', [deckId]);
  // Cards will be deleted automatically due to CASCADE
}

// Card operations

/**
 * Get all cards for a specific deck
 */
export async function getCardsByDeckId(deckId: string): Promise<Card[]> {
  const db = await getDatabase();
  const result = await db.getAllAsync<{
    id: string;
    front: string;
    back: string;
    deckId: string;
    createdAt: string;
    updatedAt: string;
  }>(
    `
    SELECT * FROM cards
    WHERE deckId = ?
    ORDER BY createdAt ASC
    `,
    [deckId]
  );

  return result.map((row) => ({
    id: row.id,
    front: row.front,
    back: row.back,
    deckId: row.deckId,
    createdAt: new Date(row.createdAt),
    updatedAt: new Date(row.updatedAt),
  }));
}

/**
 * Get a card by ID
 */
export async function getCardById(cardId: string): Promise<Card | null> {
  const db = await getDatabase();
  const result = await db.getFirstAsync<{
    id: string;
    front: string;
    back: string;
    deckId: string;
    createdAt: string;
    updatedAt: string;
  }>('SELECT * FROM cards WHERE id = ?', [cardId]);

  if (!result) {
    return null;
  }

  return {
    id: result.id,
    front: result.front,
    back: result.back,
    deckId: result.deckId,
    createdAt: new Date(result.createdAt),
    updatedAt: new Date(result.updatedAt),
  };
}

/**
 * Save a card to storage (creates or updates)
 */
export async function saveCard(card: Card): Promise<void> {
  const db = await getDatabase();
  await db.runAsync(
    `
    INSERT OR REPLACE INTO cards (id, front, back, deckId, createdAt, updatedAt)
    VALUES (?, ?, ?, ?, ?, ?)
    `,
    [
      card.id,
      card.front,
      card.back,
      card.deckId,
      card.createdAt.toISOString(),
      card.updatedAt.toISOString(),
    ]
  );
}

/**
 * Delete a card
 */
export async function deleteCard(cardId: string): Promise<void> {
  const db = await getDatabase();
  await db.runAsync('DELETE FROM cards WHERE id = ?', [cardId]);
}

/**
 * Delete all cards for a deck
 */
export async function deleteCardsByDeckId(deckId: string): Promise<void> {
  const db = await getDatabase();
  await db.runAsync('DELETE FROM cards WHERE deckId = ?', [deckId]);
}
