'use client';

import { useState } from 'react';
import { QuizQuestion, QuizResult } from '@/lib/types';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface QuizViewerProps {
  questions: QuizQuestion[];
  onComplete: (results: QuizResult) => void;
}

export function QuizViewer({ questions, onComplete }: QuizViewerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(Array(questions.length).fill(null));
  const [showExplanation, setShowExplanation] = useState(false);
  const [startTime] = useState(Date.now());

  const currentQuestion = questions[currentIndex];
  const currentAnswer = answers[currentIndex];
  const isAnswered = currentAnswer !== null;

  const handleSelectAnswer = (optionIndex: number) => {
    const newAnswers = [...answers];
    newAnswers[currentIndex] = optionIndex;
    setAnswers(newAnswers);
    setShowExplanation(true);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setShowExplanation(false);
    } else {
      // Quiz completed
      completeQuiz();
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setShowExplanation(false);
    }
  };

  const completeQuiz = () => {
    const timeSpent = Math.round((Date.now() - startTime) / 1000);
    const correctCount = answers.filter(
      (answer, idx) => answer === questions[idx].correctAnswer
    ).length;
    const score = Math.round((correctCount / questions.length) * 100);

    const result: QuizResult = {
      id: `quiz-${Date.now()}`,
      deckId: 'deck-1',
      score,
      totalQuestions: questions.length,
      answeredQuestions: answers.map((answer, idx) => ({
        questionId: questions[idx].id,
        selectedAnswer: answer || -1,
        isCorrect: answer === questions[idx].correctAnswer,
      })),
      completedAt: new Date(),
      timeSpent,
    };

    onComplete(result);
  };

  const progress = ((currentIndex + 1) / questions.length) * 100;
  const isCorrect = currentAnswer === currentQuestion.correctAnswer;

  return (
    <div className="p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-2xl font-bold text-foreground">Quiz</h2>
            <span className="text-sm text-muted-foreground">
              {currentIndex + 1} / {questions.length}
            </span>
          </div>
          <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-accent-purple to-accent-blue transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Question */}
        <div className="glass p-8 rounded-2xl border border-white/10 mb-8">
          <p className="text-sm text-muted-foreground mb-4 font-medium">Question</p>
          <h3 className="text-2xl font-bold text-foreground mb-8">
            {currentQuestion.question}
          </h3>

          {/* Options */}
          <div className="space-y-3 mb-8">
            {currentQuestion.options.map((option, idx) => {
              const isSelected = currentAnswer === idx;
              const isCorrectOption = idx === currentQuestion.correctAnswer;
              let bgColor = 'bg-muted/50 hover:bg-muted/70';

              if (isAnswered && isSelected && isCorrect) {
                bgColor = 'bg-green-500/20 border-green-500/50';
              } else if (isAnswered && isSelected && !isCorrect) {
                bgColor = 'bg-red-500/20 border-red-500/50';
              } else if (isAnswered && isCorrectOption && !isCorrect) {
                bgColor = 'bg-green-500/20 border-green-500/50';
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectAnswer(idx)}
                  disabled={isAnswered}
                  className={`w-full p-4 rounded-lg border border-transparent transition-all duration-200 text-left font-medium ${
                    isSelected ? 'border-white/20' : 'border-white/10'
                  } ${bgColor} ${isAnswered ? 'cursor-default' : 'cursor-pointer'}`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                      isSelected ? 'border-white/40 bg-white/10' : 'border-white/20'
                    }`}>
                      {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                    </div>
                    <span>{option}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Explanation */}
          {showExplanation && (
            <div className={`p-4 rounded-lg border-l-4 ${
              isCorrect
                ? 'bg-green-500/10 border-green-500 text-green-600'
                : 'bg-red-500/10 border-red-500 text-red-600'
            }`}>
              <p className="font-semibold mb-2">
                {isCorrect ? '✓ Correct!' : '✗ Incorrect'}
              </p>
              <p className="text-sm">{currentQuestion.explanation}</p>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between gap-4">
          <button
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            className="flex items-center gap-2 px-6 py-3 bg-muted text-foreground rounded-lg hover:bg-muted/80 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
          >
            <ChevronLeft className="w-5 h-5" />
            Previous
          </button>

          <button
            onClick={handleNext}
            disabled={!isAnswered}
            className="flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
          >
            {currentIndex === questions.length - 1 ? 'Complete' : 'Next'}
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
