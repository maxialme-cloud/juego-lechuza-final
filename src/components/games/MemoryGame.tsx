import { useState, useEffect, useRef, useCallback } from 'react';
import { MemoryCard, GameResult, GameType } from '../../types';
import { useGame } from '../../context/GameContext';
import { ResultScreen } from './ResultScreen';
import { MEMORY_PAIRS_CLASSIC, MEMORY_PAIRS_NUMBERS, MEMORY_PAIRS_COLORS } from '../../data/allGames';
import { CheckIcon } from '../icons/GameIcons';
import { PixiMemoryCard } from '../../pixi/PixiMemoryCard';

interface MemoryGameProps {
  gameType: GameType;
  onResult: (result: GameResult) => void;
  onPlayAgain: () => void;
  onHome: () => void;
  isLandscape?: boolean;
}

function buildCards(pairs: { key: string; label: string }[]): MemoryCard[] {
  const selected = pairs.slice(0, 6);
  const cards: MemoryCard[] = [];
  selected.forEach((p, i) => {
    cards.push({ id: `${i}-a`, key: p.key, label: p.label, flipped: false, matched: false });
    cards.push({ id: `${i}-b`, key: p.key, label: p.label, flipped: false, matched: false });
  });
  return cards.sort(() => Math.random() - 0.5);
}

export function MemoryGame({ gameType, onResult, onPlayAgain, onHome, isLandscape = false }: MemoryGameProps) {
  const { speak, addCoins, addXP, addStars, updateGamesPlayed } = useGame();

  const pairs = gameType === 'memory_numbers' ? MEMORY_PAIRS_NUMBERS
    : gameType === 'memory_colors' ? MEMORY_PAIRS_COLORS
    : MEMORY_PAIRS_CLASSIC;

  const [phase,        setPhase]        = useState<'intro' | 'playing' | 'result'>('intro');
  const [cards,        setCards]        = useState<MemoryCard[]>(() => buildCards(pairs));
  const [moves,        setMoves]        = useState(0);
  const [matchedCount, setMatchedCount] = useState(0);
  const [result,       setResult]       = useState<GameResult | null>(null);
  const [startTime]                     = useState(() => Date.now());
  const [blocking,     setBlocking]     = useState(false);
  const [elapsed,      setElapsed]      = useState(0);
  const [lastMatch,    setLastMatch]    = useState<string | null>(null);
  const [showConfirm,  setShowConfirm]  = useState(false);

  const finishedRef     = useRef(false);
  const flippedIdsRef   = useRef<string[]>([]);
  const matchedCountRef = useRef(0);
  const movesRef        = useRef(0);
  const blockingRef     = useRef(false);
  const pendingTimers   = useRef<ReturnType<typeof setTimeout>[]>([]);
  const introFiredRef   = useRef(false);
  const totalPairs      = 6;

  const gameTitle = gameType === 'memory_numbers' ? 'Memoria de Números'
    : gameType === 'memory_colors'  ? 'Memoria de Colores'
    : 'Memoria Clásica';

  useEffect(() => {
    return () => {
      pendingTimers.current.forEach(t => clearTimeout(t));
      pendingTimers.current = [];
    };
  }, []);

  const safeTimeout = useCallback((fn: () => void, delay: number) => {
    const t = setTimeout(() => {
      pendingTimers.current = pendingTimers.current.filter(x => x !== t);
      fn();
    }, delay);
    pendingTimers.current.push(t);
    return t;
  }, []);

  // Intro voice — only once
  useEffect(() => {
    if (introFiredRef.current) return;
    introFiredRef.current = true;
    const timer = setTimeout(() => {
      speak(`¡Bienvenido al juego de ${gameTitle}! Voltea las cartas y encuentra los pares iguales. ¡Buena suerte!`);
    }, 300);
    return () => clearTimeout(timer);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (phase !== 'intro') return;
    const t = setTimeout(() => setPhase('playing'), 3500);
    return () => clearTimeout(t);
  }, [phase]);

  useEffect(() => {
    if (phase !== 'playing') return;
    const t = setInterval(() => setElapsed(Math.floor((Date.now() - startTime) / 1000)), 1000);
    return () => clearInterval(t);
  }, [phase, startTime]);

  const finishGame = useCallback((finalMoves: number, pairsFound: number) => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    updateGamesPlayed();
    const stars       = finalMoves <= totalPairs + 2 ? 3 : finalMoves <= totalPairs + 5 ? 2 : 1;
    const coinsEarned = pairsFound * 8 + stars * 10;
    const xpEarned    = pairsFound * 10 + stars * 12;
    addCoins(coinsEarned);
    addXP(xpEarned);
    addStars(stars);
    const r: GameResult = { gameType, score: pairsFound * 10, stars, coinsEarned, xpEarned };
    setResult(r);
    setPhase('result');
    onResult(r);
    speak(
      `¡Completaste el juego en ${finalMoves} movimientos! ${
        stars === 3 ? '¡Increíble! ¡Eres un genio de la memoria!' :
        stars === 2 ? '¡Muy bien hecho! ¡Sigue practicando!' :
        '¡Bien hecho! ¡Con más práctica serás imparable!'
      }`
    );
  }, [updateGamesPlayed, addCoins, addXP, addStars, gameType, onResult, speak]);

  const handleCardClick = useCallback((clickedId: string) => {
    if (blockingRef.current || phase !== 'playing' || finishedRef.current) return;
    

    setCards(prev => {
      const card = prev.find(c => c.id === clickedId);
      if (!card || card.flipped || card.matched) return prev;
      if (flippedIdsRef.current.length >= 2) return prev;

      const newCards   = prev.map(c => c.id === clickedId ? { ...c, flipped: true } : c);
      const newFlipped = [...flippedIdsRef.current, clickedId];
      flippedIdsRef.current = newFlipped;

      // Read label after capturing it — avoid stale closure
      const cardLabel = card.label;
      setTimeout(() => speak(cardLabel), 0);

      if (newFlipped.length === 2) {
        const [id1, id2] = newFlipped;
        const card1 = newCards.find(c => c.id === id1)!;
        const card2 = newCards.find(c => c.id === id2)!;

        // Block immediately (sync ref)
        blockingRef.current   = true;
        setBlocking(true);
        flippedIdsRef.current = [];

        const newMoves = movesRef.current + 1;
        movesRef.current = newMoves;
        setMoves(newMoves);

        if (card1.key === card2.key) {
          const newMatchCount = matchedCountRef.current + 1;
          matchedCountRef.current = newMatchCount;

          safeTimeout(() => {
            setCards(curr => curr.map(c =>
              c.id === id1 || c.id === id2 ? { ...c, matched: true, flipped: true } : c
            ));
            setMatchedCount(newMatchCount);
            setLastMatch(card1.label);
            safeTimeout(() => setLastMatch(null), 2000);
            speak('¡Encontraste un par! ¡Excelente!');
            blockingRef.current = false;
            setBlocking(false);
            if (newMatchCount >= totalPairs) {
              safeTimeout(() => finishGame(newMoves, newMatchCount), 600);
            }
          }, 400);
        } else {
          safeTimeout(() => {
            setCards(curr => curr.map(c =>
              c.id === id1 || c.id === id2 ? { ...c, flipped: false } : c
            ));
            speak('Inténtalo de nuevo');
            blockingRef.current = false;
            setBlocking(false);
          }, 900);
        }
      }

      return newCards;
    });
  // BUG FIX: removed 'blocking' from deps — blockingRef.current is used synchronously
  // Adding 'blocking' state would cause unnecessary callback recreation on every block
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, speak, finishGame, safeTimeout]);

  if (phase === 'result' && result) {
    return <ResultScreen result={result} onPlayAgain={onPlayAgain} onHome={onHome} />;
  }

  if (phase === 'intro') {
    return (
      <div className="min-h-dvh flex flex-col items-center justify-center gap-6 px-5 py-8">
        <div className="glass rounded-3xl p-7 border border-white/20 text-center w-full max-w-sm shadow-2xl">
          <div className="flex justify-center mb-5">
            <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-xl border-2 border-white/30 animate-bounce-once">
              <svg width="52" height="52" viewBox="0 0 48 48" fill="none">
                <rect x="4" y="8" width="18" height="14" rx="4" fill="url(#mi1)" stroke="white" strokeWidth="1.5"/>
                <rect x="26" y="8" width="18" height="14" rx="4" fill="url(#mi2)" stroke="white" strokeWidth="1.5"/>
                <rect x="4" y="26" width="18" height="14" rx="4" fill="url(#mi2)" stroke="white" strokeWidth="1.5"/>
                <rect x="26" y="26" width="18" height="14" rx="4" fill="url(#mi1)" stroke="white" strokeWidth="1.5"/>
                <defs>
                  <linearGradient id="mi1" x1="0" y1="0" x2="18" y2="14"><stop stopColor="#8B5CF6"/><stop offset="1" stopColor="#4C1D95"/></linearGradient>
                  <linearGradient id="mi2" x1="0" y1="0" x2="18" y2="14"><stop stopColor="#6366F1"/><stop offset="1" stopColor="#3730A3"/></linearGradient>
                </defs>
              </svg>
            </div>
          </div>
          <h2 className="text-white font-fredoka text-2xl font-bold mb-2">{gameTitle}</h2>
          <p className="text-white/60 text-sm mb-5">Voltea las cartas y encuentra los pares iguales</p>
          <div className="grid grid-cols-4 gap-3 mb-5">
            {Array.from({ length: 12 }).map((_, n) => (
              <div key={n} className="aspect-square rounded-2xl bg-white/10 border border-white/20" />
            ))}
          </div>
          <div className="flex items-center justify-center gap-2">
            <div className="w-3 h-3 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
            <div className="w-3 h-3 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
            <div className="w-3 h-3 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
          <p className="text-white/40 text-sm mt-2">Preparando las cartas...</p>
        </div>
      </div>
    );
  }

  // Card size: make them bigger on mobile
  const cardSize = 88;

  return (
    <div className="min-h-dvh flex flex-col px-4 py-4 gap-4 pb-safe">

      {/* Confirm exit dialog */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center px-5">
          <div className="glass rounded-3xl p-7 border border-white/20 text-center w-full max-w-sm shadow-2xl animate-pop-in">
            <h2 className="text-white font-fredoka text-2xl mb-2">¿Salir del juego?</h2>
            <p className="text-white/50 text-sm mb-5">Perderás tu progreso en esta partida</p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowConfirm(false)}
                className="flex-1 py-3 rounded-2xl glass border border-white/20 text-white font-bold text-sm hover:bg-white/15 transition-all cursor-pointer"
              >Seguir jugando</button>
              <button
                onClick={onHome}
                className="flex-1 py-3 rounded-2xl bg-red-500/80 border border-red-400/50 text-white font-bold text-sm hover:bg-red-500 transition-all cursor-pointer"
              >Salir</button>
            </div>
          </div>
        </div>
      )}

      {/* Back button */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setShowConfirm(true)}
          className="w-11 h-11 rounded-2xl glass border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/15 transition-all cursor-pointer flex-shrink-0"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M19 12H5M12 19L5 12L12 5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <h2 className="text-white font-fredoka text-xl">{gameTitle}</h2>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Movimientos', value: moves,                          color: 'text-blue-300',    bg: 'from-blue-500/20 to-blue-700/20'    },
          { label: 'Pares',       value: `${matchedCount}/${totalPairs}`, color: 'text-emerald-300', bg: 'from-emerald-500/20 to-teal-700/20'  },
          { label: 'Tiempo',      value: `${elapsed}s`,                  color: 'text-amber-300',   bg: 'from-amber-500/20 to-orange-700/20'  },
        ].map((s, i) => (
          <div key={i} className={`bg-gradient-to-b ${s.bg} glass rounded-2xl px-3 py-3 text-center border border-white/10`}>
            <p className={`${s.color} font-fredoka text-2xl leading-none`}>{s.value}</p>
            <p className="text-white/40 text-[10px] font-bold mt-1 uppercase tracking-wide">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Progress bar */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs font-bold text-white/40 uppercase tracking-wider">
          <span>Progreso</span>
          <span>{Math.round((matchedCount / totalPairs) * 100)}%</span>
        </div>
        <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full transition-all duration-500"
            style={{ width: `${(matchedCount / totalPairs) * 100}%` }}
          />
        </div>
      </div>

      {/* Match notification */}
      {lastMatch && (
        <div className="text-center animate-pop-in">
          <div className="inline-flex items-center gap-2 bg-emerald-400/20 border border-emerald-400/40 rounded-2xl px-5 py-3">
            <CheckIcon size={18} />
            <span className="text-emerald-300 font-bold text-base">¡Par de {lastMatch} encontrado!</span>
          </div>
        </div>
      )}

      {/* Cards Grid — 4 cols portrait, 6 cols landscape */}
      <div className={`grid gap-3 ${isLandscape ? 'grid-cols-6' : 'grid-cols-4'}`}>
        {cards.map((card) => (
          <button
            key={card.id}
            onClick={() => handleCardClick(card.id)}
            disabled={card.matched || card.flipped || blocking}
            className={`
              aspect-square rounded-2xl transition-all duration-300 transform
              cursor-pointer select-none flex items-center justify-center
              relative overflow-hidden border
              ${card.matched
                ? 'border-emerald-400/40 scale-90 cursor-default opacity-70 shadow-emerald-400/20 shadow-lg'
                : card.flipped
                  ? 'border-violet-400/60 scale-105 shadow-violet-400/20 shadow-lg'
                  : 'border-white/15 hover:border-white/40 hover:scale-105 active:scale-95 glass'
              }
            `}
          >
            <PixiMemoryCard
              cardKey={card.key}
              label={card.label}
              flipped={card.flipped}
              matched={card.matched}
              size={cardSize}
            />
          </button>
        ))}
      </div>

      <p className="text-center text-white/30 text-sm font-semibold pb-4">
        Toca las cartas para encontrar los pares
      </p>
    </div>
  );
}
