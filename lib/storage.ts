import { Flashcard, Deck, QuizResult, MistakeLog, StudyStats } from './types';
import { mockDecks, mockFlashcards, mockMistakeLogs, mockStudyStats, mockQuizResults } from './mock-data';

const STORAGE_KEYS = {
  DECKS: 'study-decks',
  FLASHCARDS: 'study-flashcards',
  QUIZ_RESULTS: 'study-quiz-results',
  MISTAKE_LOGS: 'study-mistake-logs',
  STUDY_STATS: 'study-stats',
  DARK_MODE: 'study-dark-mode',
};

// Initialize storage with mock data
export function initializeStorage() {
  if (typeof window === 'undefined') return;

  try {
    if (!localStorage.getItem(STORAGE_KEYS.DECKS)) {
      localStorage.setItem(STORAGE_KEYS.DECKS, JSON.stringify(mockDecks));
      localStorage.setItem(STORAGE_KEYS.FLASHCARDS, JSON.stringify(mockFlashcards));
      localStorage.setItem(STORAGE_KEYS.QUIZ_RESULTS, JSON.stringify(mockQuizResults));
      localStorage.setItem(STORAGE_KEYS.MISTAKE_LOGS, JSON.stringify(mockMistakeLogs));
      localStorage.setItem(STORAGE_KEYS.STUDY_STATS, JSON.stringify(mockStudyStats));
    }
  } catch (error) {
    console.error('Failed to initialize storage:', error);
  }
}

// Decks
export function getDecks(): Deck[] {
  if (typeof window === 'undefined') return mockDecks;
  try {
    const data = localStorage.getItem(STORAGE_KEYS.DECKS);
    return data ? JSON.parse(data) : mockDecks;
  } catch (error) {
    console.error('Failed to get decks:', error);
    return mockDecks;
  }
}

export function saveDecks(decks: Deck[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEYS.DECKS, JSON.stringify(decks));
  } catch (error) {
    console.error('Failed to save decks:', error);
  }
}

// Flashcards
export function getFlashcards(deckId?: string): Flashcard[] {
  if (typeof window === 'undefined') return mockFlashcards;
  try {
    const data = localStorage.getItem(STORAGE_KEYS.FLASHCARDS);
    const cards = data ? JSON.parse(data) : mockFlashcards;
    return deckId ? cards.filter((card: Flashcard) => card.deck === deckId) : cards;
  } catch (error) {
    console.error('Failed to get flashcards:', error);
    return mockFlashcards;
  }
}

export function saveFlashcards(cards: Flashcard[]) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEYS.FLASHCARDS, JSON.stringify(cards));
  } catch (error) {
    console.error('Failed to save flashcards:', error);
  }
}

export function updateFlashcard(cardId: string, updates: Partial<Flashcard>) {
  const cards = getFlashcards();
  const updated = cards.map(card =>
    card.id === cardId ? { ...card, ...updates } : card
  );
  saveFlashcards(updated);
  return updated.find(card => card.id === cardId);
}

// Quiz Results
export function getQuizResults(): QuizResult[] {
  if (typeof window === 'undefined') return mockQuizResults;
  try {
    const data = localStorage.getItem(STORAGE_KEYS.QUIZ_RESULTS);
    return data ? JSON.parse(data) : mockQuizResults;
  } catch (error) {
    console.error('Failed to get quiz results:', error);
    return mockQuizResults;
  }
}

export function addQuizResult(result: QuizResult) {
  const results = getQuizResults();
  results.push(result);
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(STORAGE_KEYS.QUIZ_RESULTS, JSON.stringify(results));
    } catch (error) {
      console.error('Failed to save quiz result:', error);
    }
  }
  return result;
}

// Mistake Logs
export function getMistakeLogs(): MistakeLog[] {
  if (typeof window === 'undefined') return mockMistakeLogs;
  try {
    const data = localStorage.getItem(STORAGE_KEYS.MISTAKE_LOGS);
    return data ? JSON.parse(data) : mockMistakeLogs;
  } catch (error) {
    console.error('Failed to get mistake logs:', error);
    return mockMistakeLogs;
  }
}

export function addMistakeLog(log: MistakeLog) {
  const logs = getMistakeLogs();
  logs.push(log);
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(STORAGE_KEYS.MISTAKE_LOGS, JSON.stringify(logs));
    } catch (error) {
      console.error('Failed to save mistake log:', error);
    }
  }
  return log;
}

// Study Stats
export function getStudyStats(): StudyStats {
  if (typeof window === 'undefined') return mockStudyStats;
  try {
    const data = localStorage.getItem(STORAGE_KEYS.STUDY_STATS);
    return data ? JSON.parse(data) : mockStudyStats;
  } catch (error) {
    console.error('Failed to get study stats:', error);
    return mockStudyStats;
  }
}

export function updateStudyStats(updates: Partial<StudyStats>) {
  const stats = getStudyStats();
  const updated = { ...stats, ...updates };
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(STORAGE_KEYS.STUDY_STATS, JSON.stringify(updated));
    } catch (error) {
      console.error('Failed to save study stats:', error);
    }
  }
  return updated;
}

// Dark Mode
export function getDarkMode(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const data = localStorage.getItem(STORAGE_KEYS.DARK_MODE);
    return data ? JSON.parse(data) : false;
  } catch (error) {
    return false;
  }
}

export function setDarkMode(isDark: boolean) {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEYS.DARK_MODE, JSON.stringify(isDark));
  } catch (error) {
    console.error('Failed to save dark mode:', error);
  }
}
