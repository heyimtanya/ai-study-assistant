'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { getFlashcards, getDecks, updateFlashcard } from '@/lib/storage';
import { Flashcard, Deck } from '@/lib/types';
import { FlashcardViewer } from '@/components/flashcard-viewer';
import { ChevronDown } from 'lucide-react';

export function FlashcardsContent() {
  const searchParams = useSearchParams();
  const deckId = searchParams.get('deck');

  const [decks, setDecks] = useState<Deck[]>([]);
  const [flashcards, setFlashcards] = useState<Flashcard[]>([]);
  const [selectedDeckId, setSelectedDeckId] = useState<string>(deckId || '');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const loadData = async () => {
      const allDecks = getDecks();
      setDecks(allDecks);

      if (deckId) {
        setSelectedDeckId(deckId);
        const deckCards = getFlashcards(deckId);
        setFlashcards(deckCards);
      } else if (allDecks.length > 0) {
        setSelectedDeckId(allDecks[0].id);
        const deckCards = getFlashcards(allDecks[0].id);
        setFlashcards(deckCards);
      }
      setMounted(true);
    };

    loadData();
  }, [deckId]);

  const handleDeckChange = (newDeckId: string) => {
    setSelectedDeckId(newDeckId);
    const newCards = getFlashcards(newDeckId);
    setFlashcards(newCards);
  };

  const handleCardUpdate = (cardId: string, updates: Partial<Flashcard>) => {
    const updated = updateFlashcard(cardId, updates);
    if (updated) {
      setFlashcards(flashcards.map(card => card.id === cardId ? updated : card));
    }
  };

  const selectedDeck = decks.find(d => d.id === selectedDeckId);

  if (!mounted) {
    return <div className="p-8">Loading...</div>;
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-6">Flashcards</h1>

        {/* Deck Selector */}
        <div className="glass p-6 rounded-xl border border-white/10 max-w-xs">
          <label className="block text-sm font-medium text-muted-foreground mb-3">
            Select a Deck
          </label>
          <div className="relative">
            <select
              value={selectedDeckId}
              onChange={(e) => handleDeckChange(e.target.value)}
              className="w-full px-4 py-3 bg-background border border-border rounded-lg text-foreground appearance-none pr-10 focus:outline-none focus:ring-2 focus:ring-primary/50"
            >
              {decks.map((deck) => (
                <option key={deck.id} value={deck.id}>
                  {deck.name} ({deck.cardCount} cards)
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Flashcard Viewer */}
      {flashcards.length > 0 ? (
        <FlashcardViewer
          cards={flashcards}
          deckName={selectedDeck?.name || 'Deck'}
          onCardUpdate={handleCardUpdate}
        />
      ) : (
        <div className="glass p-12 rounded-xl border border-white/10 text-center">
          <p className="text-muted-foreground">No flashcards in this deck yet.</p>
        </div>
      )}
    </div>
  );
}
