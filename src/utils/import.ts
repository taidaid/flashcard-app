import * as FileSystem from 'expo-file-system';
import { Paths } from 'expo-file-system';
import * as SQLite from 'expo-sqlite';
import JSZip from 'jszip';
import { Deck, Card } from '../types';
import { saveDeck, saveCard } from './storage';

export interface ImportResult {
  success: boolean;
  decksImported?: number;
  cardsImported?: number;
  errors?: string[];
}

/**
 * Import a single deck from JSON data
 */
async function importDeckFromJSON(
  deckData: unknown,
  errors: string[]
): Promise<number> {
  try {
    const deck = deckData as {
      id?: string;
      name?: string;
      description?: string;
      createdAt?: string;
      updatedAt?: string;
    };

    const importedDeck: Deck = {
      id: deck.id || generateId(),
      name: deck.name || 'Unnamed Deck',
      description: deck.description,
      createdAt: deck.createdAt ? new Date(deck.createdAt) : new Date(),
      updatedAt: deck.updatedAt ? new Date(deck.updatedAt) : new Date(),
    };
    await saveDeck(importedDeck);
    return 1;
  } catch (error) {
    errors.push(
      `Failed to import deck "${(deckData as { name?: string }).name}": ${error}`
    );
    return 0;
  }
}

/**
 * Import a single card from JSON data
 */
async function importCardFromJSON(
  cardData: unknown,
  importType: 'decks' | 'cards',
  targetDeckId: string | undefined,
  errors: string[]
): Promise<number> {
  try {
    const card = cardData as {
      id?: string;
      front?: string;
      back?: string;
      deckId?: string;
      createdAt?: string;
      updatedAt?: string;
    };

    const deckId =
      importType === 'cards' && targetDeckId ? targetDeckId : card.deckId;

    if (!deckId) {
      errors.push(`Card "${card.front}" skipped: missing deckId`);
      return 0;
    }

    const importedCard: Card = {
      id: card.id || generateId(),
      front: card.front || '',
      back: card.back || '',
      deckId,
      createdAt: card.createdAt ? new Date(card.createdAt) : new Date(),
      updatedAt: card.updatedAt ? new Date(card.updatedAt) : new Date(),
    };

    if (!importedCard.front || !importedCard.back) {
      errors.push(
        `Card "${importedCard.front || 'unnamed'}" skipped: missing front or back`
      );
      return 0;
    }

    await saveCard(importedCard);
    return 1;
  } catch (error) {
    errors.push(
      `Failed to import card "${(cardData as { front?: string }).front}": ${error}`
    );
    return 0;
  }
}

/**
 * Import decks and cards from a JSON file
 * Expected JSON format:
 * {
 *   "decks": [{ id, name, description?, createdAt, updatedAt }],
 *   "cards": [{ id, front, back, deckId, createdAt, updatedAt }]
 * }
 * Or for cards-only:
 * {
 *   "cards": [{ id, front, back, deckId, createdAt, updatedAt }]
 * }
 */
export async function importFromJSON(
  fileUri: string,
  importType: 'decks' | 'cards',
  targetDeckId?: string
): Promise<ImportResult> {
  try {
    const fileContent = await FileSystem.readAsStringAsync(fileUri);
    const data = JSON.parse(fileContent);
    const errors: string[] = [];
    let decksImported = 0;
    let cardsImported = 0;

    // Import decks if requested
    if (importType === 'decks' && data.decks && Array.isArray(data.decks)) {
      for (const deckData of data.decks) {
        decksImported += await importDeckFromJSON(deckData, errors);
      }
    }

    // Import cards
    if (data.cards && Array.isArray(data.cards)) {
      for (const cardData of data.cards) {
        cardsImported += await importCardFromJSON(
          cardData,
          importType,
          targetDeckId,
          errors
        );
      }
    }

    return {
      success: errors.length === 0 || decksImported > 0 || cardsImported > 0,
      decksImported,
      cardsImported,
      errors: errors.length > 0 ? errors : undefined,
    };
  } catch (error) {
    return {
      success: false,
      errors: [`Failed to parse JSON file: ${error}`],
    };
  }
}

/**
 * Import a single card from CSV row data
 */
async function importCardFromCSV(
  values: string[],
  frontIndex: number,
  backIndex: number,
  deckId: string | undefined,
  rowNumber: number,
  errors: string[]
): Promise<number> {
  if (values.length < Math.max(frontIndex, backIndex) + 1) {
    errors.push(`Row ${rowNumber}: insufficient columns`);
    return 0;
  }

  const front = values[frontIndex];
  const back = values[backIndex];

  if (!front || !back) {
    errors.push(`Row ${rowNumber}: missing front or back`);
    return 0;
  }

  if (!deckId) {
    errors.push(`Row ${rowNumber}: missing deckId`);
    return 0;
  }

  try {
    const card: Card = {
      id: generateId(),
      front,
      back,
      deckId,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    await saveCard(card);
    return 1;
  } catch (error) {
    errors.push(`Row ${rowNumber}: failed to save card - ${error}`);
    return 0;
  }
}

/**
 * Import cards from a CSV file
 * Expected CSV format:
 * front,back
 * Question 1,Answer 1
 * Question 2,Answer 2
 * Or with deckId:
 * front,back,deckId
 * Question 1,Answer 1,deck-1
 */
export async function importFromCSV(
  fileUri: string,
  importType: 'decks' | 'cards',
  targetDeckId?: string
): Promise<ImportResult> {
  try {
    const fileContent = await FileSystem.readAsStringAsync(fileUri);
    const lines = fileContent.split('\n').filter((line) => line.trim());

    if (lines.length === 0) {
      return {
        success: false,
        errors: ['CSV file is empty'],
      };
    }

    // Parse header
    const header = lines[0].split(',').map((h) => h.trim().toLowerCase());
    const frontIndex = header.indexOf('front');
    const backIndex = header.indexOf('back');
    const deckIdIndex = header.indexOf('deckid');

    if (frontIndex === -1 || backIndex === -1) {
      return {
        success: false,
        errors: ['CSV must contain "front" and "back" columns'],
      };
    }

    const errors: string[] = [];
    let cardsImported = 0;

    // Parse data rows
    for (let i = 1; i < lines.length; i++) {
      const values = lines[i].split(',').map((v) => v.trim());
      const deckId =
        importType === 'cards' && targetDeckId
          ? targetDeckId
          : deckIdIndex !== -1
            ? values[deckIdIndex]
            : undefined;

      cardsImported += await importCardFromCSV(
        values,
        frontIndex,
        backIndex,
        deckId,
        i + 1,
        errors
      );
    }

    return {
      success: cardsImported > 0,
      cardsImported,
      errors: errors.length > 0 ? errors : undefined,
    };
  } catch (error) {
    return {
      success: false,
      errors: [`Failed to parse CSV file: ${error}`],
    };
  }
}

/**
 * Extract and open the Anki database from .apkg file
 */
async function extractAnkiDatabase(fileUri: string): Promise<{
  db: SQLite.SQLiteDatabase;
  tempDir: string;
  ankiDecks: Record<string, { id: number; name: string; desc?: string }>;
  ankiModels: Record<
    string,
    {
      id: string;
      name: string;
      flds: { name: string; ord: number }[];
      tmpls: { ord: number; qfmt: string; afmt: string }[];
    }
  >;
}> {
  // Read the ZIP file
  const fileContent = await FileSystem.readAsStringAsync(fileUri, {
    encoding: 'base64',
  });
  const zip = await JSZip.loadAsync(fileContent, { base64: true });

  // Create temporary directory for extraction
  const cacheUri = Paths.cache.uri;
  const tempDir = `${cacheUri}anki_import_${Date.now()}/`;

  // Extract collection.anki2 database
  const collectionFile = zip.file('collection.anki2');
  if (!collectionFile) {
    throw new Error('Invalid .apkg file: collection.anki2 not found');
  }

  const dbPath = `${tempDir}collection.anki2`;
  const dbData = await collectionFile.async('uint8array');
  // Convert Uint8Array to base64
  const base64Data = btoa(String.fromCharCode.apply(null, Array.from(dbData)));
  await FileSystem.writeAsStringAsync(dbPath, base64Data, {
    encoding: 'base64',
  });

  // Open the Anki database
  const db = await SQLite.openDatabaseAsync(dbPath);

  // Get collection data (decks and models)
  const colData = await db.getFirstAsync<{
    decks: string;
    models: string;
  }>('SELECT decks, models FROM col LIMIT 1');

  if (!colData) {
    throw new Error('Invalid .apkg file: collection data not found');
  }

  const ankiDecks = JSON.parse(colData.decks) as Record<
    string,
    { id: number; name: string; desc?: string }
  >;
  const ankiModels = JSON.parse(colData.models) as Record<
    string,
    {
      id: string;
      name: string;
      flds: { name: string; ord: number }[];
      tmpls: { ord: number; qfmt: string; afmt: string }[];
    }
  >;

  return { db, tempDir, ankiDecks, ankiModels };
}

/**
 * Import decks from Anki deck data
 */
async function importAnkiDecks(
  ankiDecks: Record<string, { id: number; name: string; desc?: string }>,
  errors: string[]
): Promise<number> {
  let decksImported = 0;
  for (const ankiDeck of Object.values(ankiDecks)) {
    try {
      // Skip default deck (id: 1) or dynamic decks
      if (ankiDeck.id === 1) continue;

      const deck: Deck = {
        id: `anki-${ankiDeck.id}`,
        name: ankiDeck.name || 'Unnamed Deck',
        description: ankiDeck.desc || undefined,
        createdAt: new Date(),
        updatedAt: new Date(),
      };
      await saveDeck(deck);
      decksImported++;
    } catch (error) {
      errors.push(`Failed to import deck "${ankiDeck.name}": ${error}`);
    }
  }
  return decksImported;
}

/**
 * Parse note fields into a map
 */
function parseNoteFields(
  noteFlds: string,
  modelFields: { name: string; ord: number }[]
): Map<string, string> {
  const fields = noteFlds.split('\x1f');
  const fieldMap = new Map<string, string>();
  for (let i = 0; i < modelFields.length && i < fields.length; i++) {
    fieldMap.set(modelFields[i].name, fields[i] || '');
  }
  return fieldMap;
}

/**
 * Generate card front and back from template
 */
function generateCardContent(
  template: { qfmt: string; afmt: string },
  fieldMap: Map<string, string>
): { front: string; back: string } | null {
  let front = template.qfmt;
  let back = template.afmt;

  // Replace {{FieldName}} placeholders
  for (const [fieldName, fieldValue] of fieldMap.entries()) {
    const regex = new RegExp(`{{${fieldName}}}`, 'g');
    front = front.replaceAll(regex, fieldValue);
    back = back.replaceAll(regex, fieldValue);
  }

  // Replace {{FrontSide}} with front content
  back = back.replaceAll(/{{FrontSide}}/g, front);

  // Strip HTML tags for simple text (basic implementation)
  front = stripHtmlTags(front);
  back = stripHtmlTags(back);

  if (!front || !back) {
    return null;
  }

  return { front: front.trim(), back: back.trim() };
}

/**
 * Convert a single Anki card to app card format
 */
function convertSingleAnkiCard(
  ankiCard: { id: number; nid: number; did: number; ord: number },
  template: { qfmt: string; afmt: string },
  fieldMap: Map<string, string>,
  deckId: string,
  errors: string[]
): Card | null {
  const content = generateCardContent(template, fieldMap);
  if (!content) {
    errors.push(`Card ${ankiCard.id}: empty front or back after processing`);
    return null;
  }

  return {
    id: `anki-${ankiCard.id}`,
    front: content.front,
    back: content.back,
    deckId,
    createdAt: new Date(),
    updatedAt: new Date(),
  };
}

/**
 * Determine deck ID for a card based on import type
 */
function determineDeckId(
  ankiDeckId: number,
  importType: 'decks' | 'cards',
  targetDeckId: string | undefined
): string | null {
  if (importType === 'cards' && targetDeckId) {
    return targetDeckId;
  }
  return `anki-${ankiDeckId}`;
}

/**
 * Convert Anki note to app cards using model templates
 */
function convertAnkiNoteToCards(
  note: { id: number; mid: number; flds: string },
  model: {
    flds: { name: string; ord: number }[];
    tmpls: { ord: number; qfmt: string; afmt: string }[];
  },
  noteCards: { id: number; nid: number; did: number; ord: number }[],
  importType: 'decks' | 'cards',
  targetDeckId: string | undefined,
  errors: string[]
): { card: Card; ankiCardId: number }[] {
  const convertedCards: { card: Card; ankiCardId: number }[] = [];

  // Parse note fields
  const fieldMap = parseNoteFields(note.flds, model.flds);

  for (const ankiCard of noteCards) {
    // Determine target deck
    const deckId = determineDeckId(ankiCard.did, importType, targetDeckId);
    if (!deckId) {
      errors.push(`Card ${ankiCard.id}: missing deckId`);
      continue;
    }

    // Get template for this card
    const template = model.tmpls[ankiCard.ord];
    if (!template) {
      errors.push(`Card ${ankiCard.id}: template ${ankiCard.ord} not found`);
      continue;
    }

    // Convert card
    const card = convertSingleAnkiCard(
      ankiCard,
      template,
      fieldMap,
      deckId,
      errors
    );

    if (card) {
      convertedCards.push({ card, ankiCardId: ankiCard.id });
    }
  }

  return convertedCards;
}

/**
 * Create mapping from note IDs to their cards
 */
function createNoteToCardsMap(
  cards: { id: number; nid: number; did: number; ord: number }[]
): Map<number, typeof cards> {
  const noteToCards = new Map<number, typeof cards>();
  for (const card of cards) {
    if (!noteToCards.has(card.nid)) {
      noteToCards.set(card.nid, []);
    }
    noteToCards.get(card.nid)?.push(card);
  }
  return noteToCards;
}

/**
 * Process and import cards from Anki notes
 */
async function processAnkiNotes(
  ankiDb: SQLite.SQLiteDatabase,
  ankiModels: Record<
    string,
    {
      id: string;
      name: string;
      flds: { name: string; ord: number }[];
      tmpls: { ord: number; qfmt: string; afmt: string }[];
    }
  >,
  importType: 'decks' | 'cards',
  targetDeckId: string | undefined,
  errors: string[]
): Promise<number> {
  let cardsImported = 0;

  // Get notes from database
  const notes = await ankiDb.getAllAsync<{
    id: number;
    mid: number;
    flds: string;
    tags: string;
  }>('SELECT id, mid, flds, tags FROM notes');

  // Get cards to map notes to decks
  const cards = await ankiDb.getAllAsync<{
    id: number;
    nid: number;
    did: number;
    ord: number;
  }>('SELECT id, nid, did, ord FROM cards');

  // Create mapping: noteId -> [cards]
  const noteToCards = createNoteToCardsMap(cards);

  // Process notes and convert to cards
  for (const note of notes) {
    try {
      const model = ankiModels[note.mid.toString()];
      if (!model) {
        errors.push(`Note ${note.id}: model ${note.mid} not found`);
        continue;
      }

      // Get cards for this note
      const noteCards = noteToCards.get(note.id) || [];

      // Convert note to cards
      const convertedCards = convertAnkiNoteToCards(
        note,
        model,
        noteCards,
        importType,
        targetDeckId,
        errors
      );

      // Save converted cards
      for (const { card } of convertedCards) {
        await saveCard(card);
        cardsImported++;
      }
    } catch (error) {
      errors.push(`Failed to import note ${note.id}: ${error}`);
    }
  }

  return cardsImported;
}

/**
 * Extract and parse .apkg file (Anki package format)
 * Based on: https://github.com/SergioFacchini/anki-cards-web-browser/blob/master/documentation/Processing%20Anki's%20.apkg%20files.md
 */
async function importFromAPKG(
  fileUri: string,
  importType: 'decks' | 'cards',
  targetDeckId?: string
): Promise<ImportResult> {
  const errors: string[] = [];
  let decksImported = 0;
  let cardsImported = 0;
  let tempDir: string | null = null;
  let ankiDb: SQLite.SQLiteDatabase | null = null;

  try {
    // Extract and open Anki database
    const {
      db,
      tempDir: extractedTempDir,
      ankiDecks,
      ankiModels,
    } = await extractAnkiDatabase(fileUri);
    ankiDb = db;
    tempDir = extractedTempDir;

    // Import decks if requested
    if (importType === 'decks') {
      decksImported = await importAnkiDecks(ankiDecks, errors);
    }

    // Process and import cards from notes
    cardsImported = await processAnkiNotes(
      ankiDb,
      ankiModels,
      importType,
      targetDeckId,
      errors
    );

    // Cleanup
    if (ankiDb) {
      await ankiDb.closeAsync();
    }
    if (tempDir) {
      await FileSystem.deleteAsync(tempDir, { idempotent: true });
    }

    return {
      success: errors.length === 0 || decksImported > 0 || cardsImported > 0,
      decksImported,
      cardsImported,
      errors: errors.length > 0 ? errors : undefined,
    };
  } catch (error) {
    // Cleanup on error
    if (ankiDb) {
      try {
        await ankiDb.closeAsync();
      } catch {
        // Ignore cleanup errors
      }
    }
    if (tempDir) {
      try {
        await FileSystem.deleteAsync(tempDir, { idempotent: true });
      } catch {
        // Ignore cleanup errors
      }
    }

    return {
      success: false,
      errors: [`Failed to parse .apkg file: ${error}`],
    };
  }
}

/**
 * Strip HTML tags from text (basic implementation)
 */
function stripHtmlTags(html: string): string {
  return html
    .replace(/<[^>]*>/g, '')
    .replaceAll(/&nbsp;/g, ' ')
    .replaceAll(/&lt;/g, '<')
    .replaceAll(/&gt;/g, '>')
    .replaceAll(/&amp;/g, '&')
    .replaceAll(/&quot;/g, '"')
    .replaceAll(/&#39;/g, "'")
    .trim();
}

/**
 * Import from a file based on its extension
 */
export async function importFromFile(
  fileUri: string,
  fileName: string,
  importType: 'decks' | 'cards',
  targetDeckId?: string
): Promise<ImportResult> {
  const extension = fileName.split('.').pop()?.toLowerCase();

  switch (extension) {
    case 'json':
      return importFromJSON(fileUri, importType, targetDeckId);
    case 'csv':
      if (importType === 'decks') {
        return {
          success: false,
          errors: ['CSV import is only supported for cards, not decks'],
        };
      }
      return importFromCSV(fileUri, importType, targetDeckId);
    case 'apkg':
      return importFromAPKG(fileUri, importType, targetDeckId);
    default:
      return {
        success: false,
        errors: [
          `Unsupported file format: .${extension}. Supported formats: .json, .csv, .apkg`,
        ],
      };
  }
}

/**
 * Generate a unique ID
 */
function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
}
