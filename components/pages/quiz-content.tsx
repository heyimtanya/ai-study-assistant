'use client';

import { useState } from 'react';
import { mockQuizQuestions } from '@/lib/mock-data';
import { addQuizResult } from '@/lib/storage';
import { QuizQuestion } from '@/lib/types';
import { QuizViewer } from '@/components/quiz-viewer';
import { QuizResults } from '@/components/quiz-results';

export function QuizContent() {
  const [started, setStarted] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [results, setResults] = useState<any>(null);

  const handleStart = () => {
    setStarted(true);
    setCompleted(false);
  };

  const handleComplete = (quizResults: any) => {
    addQuizResult(quizResults);
    setResults(quizResults);
    setCompleted(true);
    setStarted(false);
  };

  const handleRestart = () => {
    setStarted(true);
    setCompleted(false);
    setResults(null);
  };

  if (completed && results) {
    return <QuizResults results={results} onRestart={handleRestart} />;
  }

  if (started) {
    return <QuizViewer questions={mockQuizQuestions} onComplete={handleComplete} />;
  }

  return (
    <div className="p-8">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-foreground mb-8">Quiz</h1>

        <div className="glass p-12 rounded-2xl border border-white/10 text-center">
          <h2 className="text-2xl font-bold text-foreground mb-4">Test Your Knowledge</h2>
          <p className="text-muted-foreground mb-8 text-lg">
            Challenge yourself with a multiple-choice quiz. Answer {mockQuizQuestions.length} questions
            and see how well you know the material.
          </p>

          <button
            onClick={handleStart}
            className="px-8 py-3 bg-gradient-to-r from-accent-purple to-accent-blue text-white rounded-lg hover:shadow-lg hover:shadow-accent-purple/50 transition-all duration-300 font-semibold text-lg"
          >
            Start Quiz
          </button>

          <div className="mt-8 pt-8 border-t border-white/10">
            <p className="text-sm text-muted-foreground mb-4">Quiz Statistics</p>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-2xl font-bold text-accent-purple">{mockQuizQuestions.length}</p>
                <p className="text-xs text-muted-foreground">Questions</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-accent-blue">5 min</p>
                <p className="text-xs text-muted-foreground">Avg Time</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-green-500">MCQ</p>
                <p className="text-xs text-muted-foreground">Format</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
