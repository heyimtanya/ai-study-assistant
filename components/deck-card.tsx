'use client';

import Link from 'next/link';
import { Deck } from '@/lib/types';
import { ArrowRight, BookOpen } from 'lucide-react';

interface DeckCardProps {
  deck: Deck;
}

export function DeckCard({ deck }: DeckCardProps) {
  return (
    <Link href={`/flashcards?deck=${deck.id}`}>
      <div className="glass p-6 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer h-full flex flex-col group">
        {/* Header with gradient */}
        <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${deck.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
          <BookOpen className="w-6 h-6 text-white" />
        </div>

        {/* Content */}
        <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-accent-purple transition-colors">
          {deck.name}
        </h3>
        <p className="text-sm text-muted-foreground mb-4 flex-1">
          {deck.description}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-white/10">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm font-medium text-muted-foreground">
              {deck.cardCount} cards
            </span>
          </div>
          <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-accent-blue group-hover:translate-x-1 transition-all duration-300" />
        </div>
      </div>
    </Link>
  );
}
