'use client';

import { QuizResult } from '@/lib/types';
import { CheckCircle, XCircle, RotateCw, ArrowRight } from 'lucide-react';
import Link from 'next/link';

interface QuizResultsProps {
  results: QuizResult;
  onRestart: () => void;
}

export function QuizResults({ results, onRestart }: QuizResultsProps) {
  const correctCount = results.answeredQuestions.filter(q => q.isCorrect).length;
  const timeSpentMin = Math.round(results.timeSpent / 60);
  const avgTimePerQuestion = Math.round(results.timeSpent / results.totalQuestions);

  const getScoreColor = () => {
    if (results.score >= 80) return 'text-green-500';
    if (results.score >= 60) return 'text-yellow-500';
    return 'text-red-500';
  };

  return (
    <div className="p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <h1 className="text-4xl font-bold text-foreground mb-8">Quiz Completed!</h1>

        {/* Score Card */}
        <div className="glass p-12 rounded-2xl border border-white/10 mb-8 text-center">
          <p className="text-muted-foreground mb-4 font-medium">Your Score</p>
          <div className={`text-6xl font-bold mb-4 ${getScoreColor()}`}>
            {results.score}%
          </div>
          <p className="text-lg text-foreground font-semibold mb-2">
            {correctCount} out of {results.totalQuestions} correct
          </p>
          <p className="text-muted-foreground">
            Great effort! Keep practicing to improve your score.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          <div className="glass p-6 rounded-xl border border-white/10 text-center">
            <p className="text-sm text-muted-foreground mb-2">Correct</p>
            <p className="text-3xl font-bold text-green-500">{correctCount}</p>
          </div>
          <div className="glass p-6 rounded-xl border border-white/10 text-center">
            <p className="text-sm text-muted-foreground mb-2">Total Time</p>
            <p className="text-3xl font-bold text-accent-blue">{timeSpentMin}m</p>
          </div>
          <div className="glass p-6 rounded-xl border border-white/10 text-center">
            <p className="text-sm text-muted-foreground mb-2">Avg/Question</p>
            <p className="text-3xl font-bold text-accent-purple">{avgTimePerQuestion}s</p>
          </div>
        </div>

        {/* Detailed Results */}
        <div className="glass p-8 rounded-2xl border border-white/10 mb-8">
          <h2 className="text-xl font-bold text-foreground mb-6">Question Review</h2>
          <div className="space-y-3">
            {results.answeredQuestions.map((question, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-lg border ${
                  question.isCorrect
                    ? 'bg-green-500/10 border-green-500/20'
                    : 'bg-red-500/10 border-red-500/20'
                }`}
              >
                <div className="flex items-start gap-3">
                  {question.isCorrect ? (
                    <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">
                      Question {idx + 1}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {question.isCorrect ? 'Correct' : 'Incorrect'}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-4">
          <button
            onClick={onRestart}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition-all duration-200 font-semibold"
          >
            <RotateCw className="w-5 h-5" />
            Take Quiz Again
          </button>
          <Link
            href="/dashboard"
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-muted text-foreground rounded-lg hover:bg-muted/80 transition-all duration-200 font-semibold"
          >
            <ArrowRight className="w-5 h-5" />
            Back to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
}
