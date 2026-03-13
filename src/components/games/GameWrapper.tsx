import React from 'react';
import { GameType } from '../../types';
import { ALL_GAMES } from '../../data/allGames';
import { BackIcon, SoundIcon } from '../icons/GameIcons';
import { getCategoryIcon } from '../icons/CategoryIcons';
import { useGame } from '../../context/GameContext';

interface GameWrapperProps {
  gameType: GameType;
  onBack: () => void;
  children: React.ReactNode;
}

export function GameWrapper({ gameType, onBack, children }: GameWrapperProps) {
  const { isSpeaking } = useGame();
  const meta = ALL_GAMES.find(g => g.type === gameType);
  if (!meta) return null;

  const difficultyLabel = { easy: 'Fácil', medium: 'Medio', hard: 'Difícil' }[meta.difficulty];
  const difficultyColor = { easy: 'text-emerald-400 bg-emerald-400/20 border-emerald-400/30', medium: 'text-amber-400 bg-amber-400/20 border-amber-400/30', hard: 'text-red-400 bg-red-400/20 border-red-400/30' }[meta.difficulty];

  return (
    <div className="flex flex-col h-full">
      {/* Game header */}
      <div className="flex-shrink-0 px-4 pt-3 pb-2">
        <div className="glass rounded-2xl border border-white/15 px-3 py-2.5 flex items-center gap-3">
          {/* Back button */}
          <button
            onClick={onBack}
            className="w-9 h-9 rounded-xl glass border border-white/20 flex items-center justify-center text-white hover:bg-white/20 transition-all hover:scale-105 active:scale-95 cursor-pointer flex-shrink-0"
          >
            <BackIcon size={18} />
          </button>

          {/* Icon */}
          <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${meta.gradient} flex items-center justify-center flex-shrink-0 shadow-lg overflow-hidden`}>
            {getCategoryIcon(meta.iconKey, 36)}
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <h2 className="text-white font-fredoka text-base leading-tight truncate">{meta.title}</h2>
            <div className="flex items-center gap-2">
              <span className={`text-[9px] font-black uppercase px-1.5 py-0.5 rounded-md border ${difficultyColor}`}>{difficultyLabel}</span>
              <span className="text-white/40 text-[9px] font-bold">{meta.category}</span>
            </div>
          </div>

          {/* Speaking indicator */}
          {isSpeaking && (
            <div className="flex-shrink-0 animate-pulse">
              <SoundIcon size={18} />
            </div>
          )}

          {/* Coins */}
          <div className="flex-shrink-0 flex items-center gap-1 bg-amber-400/15 border border-amber-400/30 rounded-xl px-2 py-1">
            <svg width="12" height="12" viewBox="0 0 32 32" fill="none">
              <circle cx="16" cy="16" r="13" fill="url(#cwg)"/>
              <text x="16" y="21" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="900" fontFamily="serif">$</text>
              <defs><linearGradient id="cwg" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse"><stop stopColor="#FCD34D"/><stop offset="1" stopColor="#D97706"/></linearGradient></defs>
            </svg>
            <span className="text-amber-300 font-black text-xs">+{meta.coins}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        {children}
      </div>
    </div>
  );
}
