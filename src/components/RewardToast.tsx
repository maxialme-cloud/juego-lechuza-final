import { useEffect, useState, useRef } from 'react';
import { GameResult } from '../types';
import { ALL_GAMES } from '../data/allGames';
import { StarRating } from './ui/StarRating';
import { CoinDisplay } from './ui/CoinDisplay';
import { TrophyIcon } from './icons/GameIcons';

interface RewardToastProps {
  result: GameResult | null;
  onDismiss: () => void;
}

export function RewardToast({ result, onDismiss }: RewardToastProps) {
  const [visible, setVisible] = useState(false);
  const dismissTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fadeTimerRef    = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (result) {
      setVisible(true);

      // clear any previous timers
      if (dismissTimerRef.current) clearTimeout(dismissTimerRef.current);
      if (fadeTimerRef.current)    clearTimeout(fadeTimerRef.current);

      dismissTimerRef.current = setTimeout(() => {
        setVisible(false);
        fadeTimerRef.current = setTimeout(onDismiss, 400);
      }, 4500);
    }
    return () => {
      if (dismissTimerRef.current) clearTimeout(dismissTimerRef.current);
      if (fadeTimerRef.current)    clearTimeout(fadeTimerRef.current);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [result]);

  const handleClose = () => {
    if (dismissTimerRef.current) clearTimeout(dismissTimerRef.current);
    if (fadeTimerRef.current)    clearTimeout(fadeTimerRef.current);
    setVisible(false);
    fadeTimerRef.current = setTimeout(onDismiss, 400);
  };

  if (!result) return null;

  const meta      = ALL_GAMES.find(g => g.type === result.gameType);
  const gameTitle = meta?.title || 'Juego';

  return (
    <div className={`
      fixed bottom-6 right-3 left-3 sm:left-auto sm:w-72 z-[100]
      transition-all duration-[400ms]
      ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16 pointer-events-none'}
    `}>
      <div className="bg-slate-900/95 backdrop-blur-xl border border-white/15 rounded-2xl p-4 shadow-2xl shadow-black/50">
        {/* Header */}
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center shadow-lg flex-shrink-0">
            <TrophyIcon size={24} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white font-bold text-sm">¡Juego completado!</p>
            <p className="text-white/40 text-xs font-semibold truncate">{gameTitle}</p>
          </div>
          <button
            onClick={handleClose}
            className="w-7 h-7 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center text-white/60 hover:text-white cursor-pointer flex-shrink-0 transition-all hover:bg-white/20"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* Stars */}
        <div className="flex justify-center mb-3">
          <StarRating stars={result.stars} size="md" animated />
        </div>

        {/* Rewards */}
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-white/5 rounded-xl p-2 text-center border border-white/10">
            <CoinDisplay coins={result.coinsEarned} size="sm" />
            <p className="text-white/40 text-[9px] font-bold mt-1 uppercase tracking-wide">Monedas</p>
          </div>
          <div className="bg-white/5 rounded-xl p-2 text-center border border-white/10">
            <p className="text-violet-300 font-black text-sm">+{result.xpEarned} XP</p>
            <p className="text-white/40 text-[9px] font-bold mt-1 uppercase tracking-wide">Experiencia</p>
          </div>
        </div>

        {/* Auto-dismiss progress bar */}
        <div className="mt-3 w-full bg-white/10 rounded-full h-1 overflow-hidden">
          {visible && (
            <div
              key={result.gameType + result.score}
              className="h-full bg-gradient-to-r from-violet-400 to-purple-500 rounded-full"
              style={{ animation: 'toast-progress 4.5s linear forwards' }}
            />
          )}
        </div>
      </div>
      <style>{`
        @keyframes toast-progress {
          from { width: 100%; }
          to   { width: 0%;   }
        }
      `}</style>
    </div>
  );
}
