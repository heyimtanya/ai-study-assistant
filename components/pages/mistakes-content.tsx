'use client';

import { useEffect, useState } from 'react';
import { getMistakeLogs } from '@/lib/storage';
import { MistakeLog } from '@/lib/types';
import { AlertCircle, TrendingDown, Calendar } from 'lucide-react';

export function MistakesContent() {
  const [mistakes, setMistakes] = useState<MistakeLog[]>([]);
  const [mounted, setMounted] = useState(false);
  const [sortBy, setSortBy] = useState<'recent' | 'difficulty'>('recent');

  useEffect(() => {
    const loadData = async () => {
      const mistakeLogs = getMistakeLogs();
      setMistakes(mistakeLogs);
      setMounted(true);
    };

    loadData();
  }, []);

  const sortedMistakes = [...mistakes].sort((a, b) => {
    if (sortBy === 'recent') {
      return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
    } else {
      const difficultyOrder = { hard: 0, medium: 1, easy: 2 };
      return difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty];
    }
  });

  const stats = {
    total: mistakes.length,
    byDifficulty: {
      easy: mistakes.filter(m => m.difficulty === 'easy').length,
      medium: mistakes.filter(m => m.difficulty === 'medium').length,
      hard: mistakes.filter(m => m.difficulty === 'hard').length,
    },
  };

  if (!mounted) {
    return <div className="p-8">Loading...</div>;
  }

  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold text-foreground mb-2">Learning from Mistakes</h1>
      <p className="text-muted-foreground mb-8">
        Review your incorrect answers and learn from them to improve your performance
      </p>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="glass p-6 rounded-xl border border-white/10">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-muted-foreground font-medium">Total Mistakes</h3>
            <AlertCircle className="w-5 h-5 text-red-500" />
          </div>
          <p className="text-3xl font-bold text-foreground">{stats.total}</p>
        </div>

        <div className="glass p-6 rounded-xl border border-white/10">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-muted-foreground font-medium">Hard</h3>
            <TrendingDown className="w-5 h-5 text-red-500" />
          </div>
          <p className="text-3xl font-bold text-red-500">{stats.byDifficulty.hard}</p>
        </div>

        <div className="glass p-6 rounded-xl border border-white/10">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-muted-foreground font-medium">Medium</h3>
            <TrendingDown className="w-5 h-5 text-yellow-500" />
          </div>
          <p className="text-3xl font-bold text-yellow-500">{stats.byDifficulty.medium}</p>
        </div>

        <div className="glass p-6 rounded-xl border border-white/10">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-muted-foreground font-medium">Easy</h3>
            <TrendingDown className="w-5 h-5 text-green-500" />
          </div>
          <p className="text-3xl font-bold text-green-500">{stats.byDifficulty.easy}</p>
        </div>
      </div>

      {/* Sorting */}
      <div className="mb-6">
        <div className="flex gap-2">
          <button
            onClick={() => setSortBy('recent')}
            className={`px-4 py-2 rounded-lg transition-all duration-200 ${
              sortBy === 'recent'
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-foreground hover:bg-muted/80'
            }`}
          >
            Most Recent
          </button>
          <button
            onClick={() => setSortBy('difficulty')}
            className={`px-4 py-2 rounded-lg transition-all duration-200 ${
              sortBy === 'difficulty'
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-foreground hover:bg-muted/80'
            }`}
          >
            By Difficulty
          </button>
        </div>
      </div>

      {/* Mistakes List */}
      {sortedMistakes.length > 0 ? (
        <div className="space-y-4">
          {sortedMistakes.map((mistake) => {
            const difficultyColor = {
              easy: 'bg-green-500/10 border-green-500/20 text-green-600',
              medium: 'bg-yellow-500/10 border-yellow-500/20 text-yellow-600',
              hard: 'bg-red-500/10 border-red-500/20 text-red-600',
            };

            return (
              <div
                key={mistake.id}
                className="glass p-6 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-200"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-1">
                    {/* Question */}
                    <h3 className="text-lg font-semibold text-foreground mb-3">
                      {mistake.question}
                    </h3>

                    {/* User Answer */}
                    <div className="mb-4 p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
                      <p className="text-sm text-muted-foreground mb-1">Your answer:</p>
                      <p className="text-foreground font-medium">{mistake.userAnswer}</p>
                    </div>

                    {/* Correct Answer */}
                    <div className="mb-4 p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                      <p className="text-sm text-muted-foreground mb-1">Correct answer:</p>
                      <p className="text-foreground font-medium">{mistake.correctAnswer}</p>
                    </div>

                    {/* Meta */}
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {new Date(mistake.timestamp).toLocaleDateString()}
                      </div>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${difficultyColor[mistake.difficulty]}`}>
                        {mistake.difficulty.toUpperCase()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="glass p-12 rounded-xl border border-white/10 text-center">
          <AlertCircle className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
          <p className="text-muted-foreground text-lg">
            No mistakes recorded yet. Keep studying and they will appear here!
          </p>
        </div>
      )}
    </div>
  );
}
