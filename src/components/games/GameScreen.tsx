import { useState, useCallback, useMemo } from 'react';
import { GameType, GameResult, Orientation } from '../../types';
import { GameWrapper } from './GameWrapper';
import { QuizGame } from './QuizGame';
import { MemoryGame } from './MemoryGame';
import { getRotatedQuestions, ALL_GAMES, isMemoryGame } from '../../data/allGames';
import { OrientationControls } from '../../hooks/useOrientation';

interface GameScreenProps {
  gameType: GameType;
  onBack: () => void;
  onResult: (result: GameResult) => void;
  orientation?: Orientation;
  oriControls?: OrientationControls;
}

export function GameScreen({ gameType, onBack, onResult, orientation = 'vertical', oriControls }: GameScreenProps) {
  const gameMeta = ALL_GAMES.find(g => g.type === gameType);
  const [playKey, setPlayKey] = useState(0);

  const handlePlayAgain = useCallback(() => {
    setPlayKey(k => k + 1);
  }, []);

  const questions = useMemo(() => {
    if (isMemoryGame(gameType)) return [];
    return getRotatedQuestions(gameType, 6);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [gameType, playKey]);

  const isLandscape = orientation === 'horizontal';

  return (
    <div className="relative">
      {/* Botón flotante de orientación durante el juego */}
      {oriControls && (
        <div className="fixed bottom-6 right-4 z-40">
          <button
            data-no-min
            onClick={async () => {
              if (oriControls.isLocked) {
                oriControls.unlock();
              } else if (orientation === 'vertical') {
                await oriControls.lockToLandscape();
              } else {
                await oriControls.lockToPortrait();
              }
            }}
            className={`
              w-12 h-12 rounded-2xl flex items-center justify-center
              shadow-2xl border transition-all active:scale-90
              ${oriControls.isLocked
                ? 'bg-amber-400 border-amber-300 text-slate-900'
                : 'glass-dark border-white/20 text-white'
              }
            `}
            title={oriControls.isLocked ? 'Desbloquear orientación' : 'Rotar pantalla'}
          >
            {oriControls.isLocked ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="2.2" fill="none"/>
                <path d="M8 11V7a4 4 0 018 0v4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
              </svg>
            ) : isLandscape ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <rect x="2" y="7" width="20" height="12" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/>
                <path d="M7 13h10M14 10l3 3-3 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <rect x="7" y="2" width="10" height="20" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/>
                <path d="M12 7v10M9 14l3 3 3-3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </button>
        </div>
      )}

      <GameWrapper gameType={gameType} onBack={onBack}>
        {isMemoryGame(gameType) ? (
          <MemoryGame
            key={`memory-${gameType}-${playKey}`}
            gameType={gameType}
            onResult={onResult}
            onPlayAgain={handlePlayAgain}
            onHome={onBack}
            isLandscape={isLandscape}
          />
        ) : (
          <QuizGame
            key={`quiz-${gameType}-${playKey}`}
            questions={questions}
            gameType={gameType}
            gameTitle={gameMeta?.title}
            onResult={onResult}
            onPlayAgain={handlePlayAgain}
            onHome={onBack}
            isLandscape={isLandscape}
          />
        )}
      </GameWrapper>
    </div>
  );
}
