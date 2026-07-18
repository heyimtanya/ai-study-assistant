'use client';

import { useEffect, useState } from 'react';
import { getStudyStats, getDecks, getFlashcards } from '@/lib/storage';
import { StudyStats, Deck, Flashcard } from '@/lib/types';
import { BarChart3, TrendingUp, BookMarked, Zap } from 'lucide-react';
import { DeckCard } from '@/components/deck-card';

export function Dashboard() {
  const [stats, setStats] = useState<StudyStats | null>(null);
  const [decks, setDecks] = useState<Deck[]>([]);
  const [flashcards, setFlashcards] = useState<Flashcard[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      const studyStats = getStudyStats();
      const allDecks = getDecks();
      const allCards = getFlashcards();

      setStats(studyStats);
      setDecks(allDecks);
      setFlashcards(allCards);
      setMounted(true);
    };

    loadData();
  }, []);

  if (!mounted || !stats) {
    return <div className="p-8">Loading...</div>;
  }

  const calculateAccuracy = () => {
    const total = stats.correctAnswers + stats.incorrectAnswers;
    return total > 0 ? Math.round((stats.correctAnswers / total) * 100) : 0;
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">Welcome back!</h1>
        <p className="text-muted-foreground">
          {stats.lastStudyDate
            ? `Last studied ${new Date(stats.lastStudyDate).toLocaleDateString()}`
            : 'Start your learning journey today'}
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="glass p-6 rounded-xl border border-white/10">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-muted-foreground font-medium">Total Cards</h3>
            <BookMarked className="w-5 h-5 text-accent-purple" />
          </div>
          <p className="text-3xl font-bold text-foreground">{flashcards.length}</p>
          <p className="text-sm text-muted-foreground mt-2">
            {decks.length} deck{decks.length !== 1 ? 's' : ''}
          </p>
        </div>

        <div className="glass p-6 rounded-xl border border-white/10">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-muted-foreground font-medium">Accuracy</h3>
            <TrendingUp className="w-5 h-5 text-accent-blue" />
          </div>
          <p className="text-3xl font-bold text-foreground">{calculateAccuracy()}%</p>
          <p className="text-sm text-muted-foreground mt-2">
            {stats.correctAnswers} correct
          </p>
        </div>

        <div className="glass p-6 rounded-xl border border-white/10">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-muted-foreground font-medium">Study Streak</h3>
            <Zap className="w-5 h-5 text-orange-500" />
          </div>
          <p className="text-3xl font-bold text-foreground">{stats.currentStreak}</p>
          <p className="text-sm text-muted-foreground mt-2">
            Best: {stats.longestStreak}
          </p>
        </div>

        <div className="glass p-6 rounded-xl border border-white/10">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-muted-foreground font-medium">Study Time</h3>
            <BarChart3 className="w-5 h-5 text-green-500" />
          </div>
          <p className="text-3xl font-bold text-foreground">{stats.totalTimeSpent}</p>
          <p className="text-sm text-muted-foreground mt-2">minutes total</p>
        </div>
      </div>

      {/* Decks Section */}
      <div>
        <h2 className="text-2xl font-bold text-foreground mb-6">Your Decks</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {decks.map((deck) => (
            <DeckCard key={deck.id} deck={deck} />
          ))}
        </div>
      </div>
    </div>
  );
}
