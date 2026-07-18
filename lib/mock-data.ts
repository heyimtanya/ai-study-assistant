import { Flashcard, Deck, QuizQuestion, QuizResult, MistakeLog, StudyStats } from './types';

export const mockDecks: Deck[] = [
  {
    id: 'deck-1',
    name: 'Biology 101',
    description: 'Fundamentals of cellular biology',
    cardCount: 24,
    color: 'from-purple-500 to-pink-500',
    createdAt: new Date('2025-01-15'),
    updatedAt: new Date('2025-01-17'),
  },
  {
    id: 'deck-2',
    name: 'Spanish Vocabulary',
    description: 'Common phrases and verbs',
    cardCount: 18,
    color: 'from-orange-500 to-red-500',
    createdAt: new Date('2025-01-10'),
    updatedAt: new Date('2025-01-18'),
  },
  {
    id: 'deck-3',
    name: 'Mathematics',
    description: 'Calculus fundamentals',
    cardCount: 32,
    color: 'from-blue-500 to-cyan-500',
    createdAt: new Date('2025-01-05'),
    updatedAt: new Date('2025-01-19'),
  },
];

export const mockFlashcards: Flashcard[] = [
  {
    id: 'card-1',
    question: 'What is the smallest unit of life?',
    answer: 'The cell is the smallest unit of life and the basic structural and functional unit of all organisms.',
    deck: 'deck-1',
    difficulty: 'easy',
    lastReviewed: new Date('2025-01-18'),
    correctCount: 3,
    incorrectCount: 0,
  },
  {
    id: 'card-2',
    question: 'What is photosynthesis?',
    answer: 'Photosynthesis is the process by which plants convert light energy into chemical energy stored in glucose molecules.',
    deck: 'deck-1',
    difficulty: 'medium',
    lastReviewed: new Date('2025-01-17'),
    correctCount: 2,
    incorrectCount: 1,
  },
  {
    id: 'card-3',
    question: 'What does ATP stand for?',
    answer: 'ATP stands for Adenosine Triphosphate, the primary energy carrier in cells.',
    deck: 'deck-1',
    difficulty: 'hard',
    correctCount: 1,
    incorrectCount: 2,
  },
  {
    id: 'card-4',
    question: '¿Hola, cómo estás?',
    answer: 'Hello, how are you? (Common Spanish greeting)',
    deck: 'deck-2',
    difficulty: 'easy',
    correctCount: 5,
    incorrectCount: 0,
  },
  {
    id: 'card-5',
    question: 'What is the integral of x²?',
    answer: 'The integral of x² is (x³/3) + C, where C is the constant of integration.',
    deck: 'deck-3',
    difficulty: 'hard',
    correctCount: 2,
    incorrectCount: 3,
  },
];

export const mockQuizQuestions: QuizQuestion[] = [
  {
    id: 'q-1',
    question: 'What is the process by which plants make their own food?',
    options: [
      'Respiration',
      'Photosynthesis',
      'Fermentation',
      'Transpiration',
    ],
    correctAnswer: 1,
    explanation: 'Photosynthesis is the process by which plants convert light energy into chemical energy.',
    difficulty: 'easy',
  },
  {
    id: 'q-2',
    question: 'How many chromosomes do humans have?',
    options: [
      '23',
      '46',
      '92',
      '52',
    ],
    correctAnswer: 1,
    explanation: 'Humans have 46 chromosomes (23 pairs), one pair inherited from each parent.',
    difficulty: 'medium',
  },
  {
    id: 'q-3',
    question: 'What is the pH of a neutral solution?',
    options: [
      '0',
      '7',
      '14',
      '3.5',
    ],
    correctAnswer: 1,
    explanation: 'The pH scale ranges from 0-14, with 7 being neutral. Below 7 is acidic, above 7 is basic.',
    difficulty: 'medium',
  },
  {
    id: 'q-4',
    question: 'Which organelle is responsible for producing energy in cells?',
    options: [
      'Nucleus',
      'Ribosome',
      'Mitochondria',
      'Chloroplast',
    ],
    correctAnswer: 2,
    explanation: 'Mitochondria is known as the "powerhouse of the cell" and produces ATP through cellular respiration.',
    difficulty: 'hard',
  },
];

export const mockQuizResults: QuizResult[] = [
  {
    id: 'result-1',
    deckId: 'deck-1',
    score: 85,
    totalQuestions: 4,
    answeredQuestions: [
      { questionId: 'q-1', selectedAnswer: 1, isCorrect: true },
      { questionId: 'q-2', selectedAnswer: 1, isCorrect: true },
      { questionId: 'q-3', selectedAnswer: 1, isCorrect: true },
      { questionId: 'q-4', selectedAnswer: 2, isCorrect: false },
    ],
    completedAt: new Date('2025-01-19'),
    timeSpent: 420,
  },
  {
    id: 'result-2',
    deckId: 'deck-1',
    score: 100,
    totalQuestions: 4,
    answeredQuestions: [
      { questionId: 'q-1', selectedAnswer: 1, isCorrect: true },
      { questionId: 'q-2', selectedAnswer: 1, isCorrect: true },
      { questionId: 'q-3', selectedAnswer: 1, isCorrect: true },
      { questionId: 'q-4', selectedAnswer: 2, isCorrect: true },
    ],
    completedAt: new Date('2025-01-18'),
    timeSpent: 380,
  },
];

export const mockMistakeLogs: MistakeLog[] = [
  {
    id: 'mistake-1',
    cardId: 'card-3',
    question: 'What does ATP stand for?',
    userAnswer: 'Adenosine Tri-Phosphate',
    correctAnswer: 'Adenosine Triphosphate',
    timestamp: new Date('2025-01-17'),
    difficulty: 'hard',
  },
  {
    id: 'mistake-2',
    cardId: 'card-2',
    question: 'What is photosynthesis?',
    userAnswer: 'Breaking down glucose for energy',
    correctAnswer: 'Converting light energy into chemical energy',
    timestamp: new Date('2025-01-16'),
    difficulty: 'medium',
  },
];

export const mockStudyStats: StudyStats = {
  totalCardsStudied: 12,
  correctAnswers: 9,
  incorrectAnswers: 3,
  accuracy: 75,
  currentStreak: 2,
  longestStreak: 5,
  totalTimeSpent: 45,
  decksStudied: 3,
  lastStudyDate: new Date('2025-01-19'),
};
