export interface Flashcard {
  id: string;
  question: string;
  answer: string;
  deck: string;
  difficulty: 'easy' | 'medium' | 'hard';
  lastReviewed?: Date;
  correctCount: number;
  incorrectCount: number;
}

export interface Deck {
  id: string;
  name: string;
  description: string;
  cardCount: number;
  color: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface QuizResult {
  id: string;
  deckId: string;
  score: number;
  totalQuestions: number;
  answeredQuestions: Array<{
    questionId: string;
    selectedAnswer: number;
    isCorrect: boolean;
  }>;
  completedAt: Date;
  timeSpent: number; // in seconds
}

export interface MistakeLog {
  id: string;
  cardId: string;
  question: string;
  userAnswer: string;
  correctAnswer: string;
  timestamp: Date;
  difficulty: 'easy' | 'medium' | 'hard';
}

export interface StudyStats {
  totalCardsStudied: number;
  correctAnswers: number;
  incorrectAnswers: number;
  accuracy: number;
  currentStreak: number;
  longestStreak: number;
  totalTimeSpent: number; // in minutes
  decksStudied: number;
  lastStudyDate?: Date;
}
