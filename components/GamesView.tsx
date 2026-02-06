import React, { useState, useEffect } from 'react';
import { SYLLABUS } from '../constants';
import { RefreshCcw, Trophy } from 'lucide-react';

interface Card {
  id: number;
  content: string;
  type: 'term' | 'definition';
  pairId: number;
  isFlipped: boolean;
  isMatched: boolean;
}

export const GamesView: React.FC = () => {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [gameWon, setGameWon] = useState(false);

  // Initialize game
  const startNewGame = () => {
    // Select 6 random terms
    const allTerms = SYLLABUS.flatMap(l => l.glossary);
    const selectedTerms = allTerms.sort(() => 0.5 - Math.random()).slice(0, 6);

    const gameCards: Card[] = [];
    selectedTerms.forEach((term, index) => {
      gameCards.push({
        id: index * 2,
        content: term.term,
        type: 'term',
        pairId: index,
        isFlipped: false,
        isMatched: false
      });
      gameCards.push({
        id: index * 2 + 1,
        content: term.definition.length > 50 ? term.definition.substring(0, 50) + '...' : term.definition,
        type: 'definition',
        pairId: index,
        isFlipped: false,
        isMatched: false
      });
    });

    setCards(gameCards.sort(() => 0.5 - Math.random()));
    setFlippedCards([]);
    setMoves(0);
    setGameWon(false);
  };

  useEffect(() => {
    startNewGame();
  }, []);

  const handleCardClick = (id: number) => {
    if (flippedCards.length === 2 || cards.find(c => c.id === id)?.isMatched || cards.find(c => c.id === id)?.isFlipped) return;

    const newCards = cards.map(c => c.id === id ? { ...c, isFlipped: true } : c);
    setCards(newCards);
    
    const newFlipped = [...flippedCards, id];
    setFlippedCards(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(m => m + 1);
      const [firstId, secondId] = newFlipped;
      const firstCard = cards.find(c => c.id === firstId);
      const secondCard = cards.find(c => c.id === secondId);

      if (firstCard && secondCard && firstCard.pairId === secondCard.pairId) {
        // Match found
        setTimeout(() => {
          setCards(prev => prev.map(c => 
            c.id === firstId || c.id === secondId 
              ? { ...c, isMatched: true, isFlipped: false } 
              : c
          ));
          setFlippedCards([]);
          
          // Check win
          if (cards.filter(c => !c.isMatched).length <= 2) {
            setGameWon(true);
          }
        }, 500);
      } else {
        // No match
        setTimeout(() => {
          setCards(prev => prev.map(c => 
            c.id === firstId || c.id === secondId 
              ? { ...c, isFlipped: false } 
              : c
          ));
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  return (
    <div className="space-y-6 pb-10">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold text-slate-800 font-serif">لعبة الذاكرة</h2>
          <p className="text-slate-500">طابق المصطلح مع تعريفه</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="bg-white px-4 py-2 rounded-lg border border-slate-200 shadow-sm">
            <span className="text-slate-500 text-sm">المحاولات:</span>
            <span className="font-bold text-indigo-600 mr-2">{moves}</span>
          </div>
          <button 
            onClick={startNewGame}
            className="p-2 bg-indigo-50 text-indigo-600 rounded-lg hover:bg-indigo-100 transition-colors"
          >
            <RefreshCcw size={20} />
          </button>
        </div>
      </div>

      {gameWon ? (
        <div className="text-center py-12 bg-white rounded-2xl border border-slate-200 shadow-sm">
          <div className="w-20 h-20 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Trophy className="w-10 h-10 text-yellow-600" />
          </div>
          <h3 className="text-2xl font-bold text-slate-800 mb-2">مبروك!</h3>
          <p className="text-slate-600 mb-6">أنهيت اللعبة في {moves} محاولة</p>
          <button 
            onClick={startNewGame}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
          >
            لعب مرة أخرى
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {cards.map((card) => (
            <button
              key={card.id}
              onClick={() => handleCardClick(card.id)}
              className={`
                aspect-[4/3] rounded-xl p-4 flex items-center justify-center text-center text-sm transition-all duration-300 transform
                ${card.isMatched 
                  ? 'opacity-0 cursor-default' 
                  : card.isFlipped 
                    ? 'bg-white border-2 border-indigo-500 shadow-md rotate-y-180' 
                    : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-sm'}
              `}
              disabled={card.isMatched || card.isFlipped}
            >
              {card.isFlipped ? (
                <span className="font-medium text-slate-800 animate-in fade-in">{card.content}</span>
              ) : (
                <span className="opacity-50 text-4xl font-serif">?</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
