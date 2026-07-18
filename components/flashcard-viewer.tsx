'use client';

import { useState } from 'react';
import { Flashcard } from '@/lib/types';
import { ChevronLeft, ChevronRight, RotateCw } from 'lucide-react';

interface FlashcardViewerProps {
  cards: Flashcard[];
  deckName: string;
  onCardUpdate: (cardId: string, updates: Partial<Flashcard>) => void;
}

export function FlashcardViewer({ cards, deckName, onCardUpdate }: FlashcardViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [stats, setStats] = useState({
    correct: 0,
    incorrect: 0,
  });

  const currentCard = cards[currentIndex];

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setIsFlipped(false);
    }
  };

  const handleNext = () => {
    if (currentIndex < cards.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
    }
  };

  const handleCorrect = () => {
    const updated = {
      correctCount: currentCard.correctCount + 1,
      lastReviewed: new Date(),
    };
    onCardUpdate(currentCard.id, updated);
    setStats(prev => ({ ...prev, correct: prev.correct + 1 }));
    if (currentIndex < cards.length - 1) {
      handleNext();
    }
  };

  const handleIncorrect = () => {
    const updated = {
      incorrectCount: currentCard.incorrectCount + 1,
      lastReviewed: new Date(),
    };
    onCardUpdate(currentCard.id, updated);
    setStats(prev => ({ ...prev, incorrect: prev.incorrect + 1 }));
    if (currentIndex < cards.length - 1) {
      handleNext();
    }
  };

  const handleReset = () => {
    setCurrentIndex(0);
    setIsFlipped(false);
    setStats({ correct: 0, incorrect: 0 });
  };

  const progress = ((currentIndex + 1) / cards.length) * 100;

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-xl font-bold text-foreground">{deckName}</h2>
          <span className="text-sm text-muted-foreground">
            {currentIndex + 1} / {cards.length}
          </span>
        </div>
        <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-accent-purple to-accent-blue transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Card */}
      <div
        className="glass rounded-2xl border border-white/10 p-8 mb-8 h-80 flex flex-col items-center justify-center cursor-pointer group"
        onClick={() => setIsFlipped(!isFlipped)}
        role="button"
        tabIndex={0}
      >
        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-4">
            {isFlipped ? 'Answer' : 'Question'}
          </p>
          <p className="text-2xl md:text-3xl font-semibold text-foreground transition-all duration-500 group-hover:scale-105">
            {isFlipped ? currentCard.answer : currentCard.question}
          </p>
          <p className="text-sm text-muted-foreground mt-6">
            Click to {isFlipped ? 'see question' : 'reveal answer'}
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-8">
        <div className="glass p-4 rounded-lg border border-white/10 text-center">
          <p className="text-sm text-muted-foreground mb-1">Progress</p>
          <p className="text-2xl font-bold text-accent-purple">{currentIndex + 1}</p>
        </div>
        <div className="glass p-4 rounded-lg border border-white/10 text-center">
          <p className="text-sm text-muted-foreground mb-1">Correct</p>
          <p className="text-2xl font-bold text-green-500">{stats.correct}</p>
        </div>
        <div className="glass p-4 rounded-lg border border-white/10 text-center">
          <p className="text-sm text-muted-foreground mb-1">Incorrect</p>
          <p className="text-2xl font-bold text-red-500">{stats.incorrect}</p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between gap-4">
        <button
          onClick={handlePrevious}
          disabled={currentIndex === 0}
          className="flex items-center gap-2 px-6 py-3 bg-muted text-foreground rounded-lg hover:bg-muted/80 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
        >
          <ChevronLeft className="w-5 h-5" />
          Previous
        </button>

        <div className="flex gap-4">
          <button
            onClick={handleIncorrect}
            className="px-8 py-3 bg-red-500/10 text-red-500 border border-red-500/20 rounded-lg hover:bg-red-500/20 transition-all duration-200 font-medium"
          >
            Incorrect
          </button>
          <button
            onClick={handleCorrect}
            className="px-8 py-3 bg-green-500/10 text-green-500 border border-green-500/20 rounded-lg hover:bg-green-500/20 transition-all duration-200 font-medium"
          >
            Correct
          </button>
        </div>

        <button
          onClick={handleNext}
          disabled={currentIndex === cards.length - 1}
          className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
        >
          Next
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Reset Button */}
      {currentIndex === cards.length - 1 && (
        <button
          onClick={handleReset}
          className="w-full mt-4 flex items-center justify-center gap-2 px-6 py-3 bg-accent text-accent-foreground rounded-lg hover:opacity-90 transition-all duration-200 font-medium"
        >
          <RotateCw className="w-5 h-5" />
          Review Again
        </button>
      )}
    </div>
  );
}
