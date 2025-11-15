import { initDatabase } from './database';
import { saveDeck, saveCard } from './storage';
import { dummyDecks, dummyCards } from './dummyData';

/**
 * Seed the database with initial dummy data
 * Only seeds if the database is empty
 */
export async function seedDatabase(): Promise<void> {
  const db = await initDatabase();
  
  // Check if decks already exist
  const existingDecks = await db.getFirstAsync<{ count: number }>(
    'SELECT COUNT(*) as count FROM decks'
  );
  
  // Only seed if database is empty
  if (existingDecks && existingDecks.count > 0) {
    return;
  }
  console.log('Seeding database with dummy data...');

  // Save all dummy decks
  for (const deck of dummyDecks) {
    await saveDeck(deck);
  }

  // Save all dummy cards
  for (const card of dummyCards) {
    await saveCard(card);
  }
}

