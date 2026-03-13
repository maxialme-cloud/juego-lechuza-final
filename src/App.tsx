import { useState, useCallback, useEffect, useRef } from 'react';
import { GameProvider, useGame } from './context/GameContext';
import { HomeScreen } from './components/HomeScreen';
import { GameScreen } from './components/games/GameScreen';
import { Shop } from './components/Shop';
import { Profile } from './components/Profile';
import { Header } from './components/Header';
import { RewardToast } from './components/RewardToast';
import { GameType, GameResult } from './types';
import { useOrientation } from './hooks/useOrientation';

type Screen = 'home' | 'game';

function AppContent() {
  const { player } = useGame();
  const oriControls = useOrientation();

  const [screen,      setScreen]      = useState<Screen>('home');
  const [activeGame,  setActiveGame]  = useState<GameType | null>(null);
  const [showShop,    setShowShop]    = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [lastResult,  setLastResult]  = useState<GameResult | null>(null);

  const handleSelectGame = useCallback((type: GameType) => {
    setActiveGame(type);
    setLastResult(null);
    setScreen('game');
  }, []);

  const handleBack = useCallback(() => {
    setScreen('home');
    setActiveGame(null);
    // Al salir del juego, liberar el bloqueo de orientación
    oriControls.unlock();
  }, [oriControls]);

  const handleResult = useCallback((result: GameResult) => {
    setLastResult(result);
  }, []);

  const bgClass = (player.background && player.background.startsWith('bg-'))
    ? player.background
    : 'bg-gradient-to-br from-violet-600 via-purple-700 to-indigo-800';

  return (
    <div className={`min-h-dvh flex flex-col ${bgClass} relative`}>
      {/* Decorative blobs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-white/5 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-0 w-48 h-48 bg-white/3 rounded-full blur-2xl" />
      </div>

      {/* Sticky header — only on home */}
      {screen === 'home' && (
        <div className="sticky top-0 z-30 pt-safe">
          <Header
            onShopOpen={() => setShowShop(true)}
            onProfileOpen={() => setShowProfile(true)}
            orientation={oriControls.orientation}
            oriControls={oriControls}
          />
        </div>
      )}

      {/* Main scrollable content */}
      <div className="relative z-10 flex-1 flex flex-col">
        {screen === 'home' && (
          <HomeScreen
            onSelectGame={handleSelectGame}
            orientation={oriControls.orientation}
            oriControls={oriControls}
          />
        )}
        {screen === 'game' && activeGame && (
          <GameScreen
            gameType={activeGame}
            onBack={handleBack}
            onResult={handleResult}
            orientation={oriControls.orientation}
            oriControls={oriControls}
          />
        )}
      </div>

      {/* Modals */}
      {showShop    && <Shop    onClose={() => setShowShop(false)}    />}
      {showProfile && <Profile onClose={() => setShowProfile(false)} />}

      {/* Toast — always rendered */}
      <RewardToast result={lastResult} onDismiss={() => setLastResult(null)} />

      {/* Orientation change indicator */}
      <OrientationIndicator orientation={oriControls.orientation} />
    </div>
  );
}

/** Muestra brevemente un indicador cuando el usuario rota el dispositivo */
function OrientationIndicator({ orientation }: { orientation: 'horizontal' | 'vertical' }) {
  const [visible, setVisible] = useState(false);
  const prevRef = useRef(orientation);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // BUG FIX: usar useEffect para detectar cambio de orientación
  // (no hacer setState durante render — anti-patrón React)
  useEffect(() => {
    if (orientation !== prevRef.current) {
      prevRef.current = orientation;
      setVisible(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setVisible(false), 1800);
    }
  }, [orientation]);

  useEffect(() => {
    return () => { if (timerRef.current) clearTimeout(timerRef.current); };
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
      <div className="glass border border-white/20 rounded-2xl px-6 py-4 flex items-center gap-3 animate-pop-in shadow-2xl">
        {orientation === 'horizontal' ? (
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <rect x="2" y="8" width="28" height="18" rx="3" stroke="white" strokeWidth="2" fill="none"/>
            <circle cx="5.5" cy="17" r="1.5" fill="white" opacity="0.6"/>
            <path d="M10 17h14M20 13l4 4-4 4" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        ) : (
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <rect x="9" y="2" width="14" height="28" rx="3" stroke="white" strokeWidth="2" fill="none"/>
            <circle cx="16" cy="27" r="1.5" fill="white" opacity="0.6"/>
            <path d="M16 8v14M12 18l4 4 4-4" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        )}
        <span className="text-white font-fredoka text-lg">
          Modo {orientation === 'horizontal' ? 'Horizontal' : 'Vertical'}
        </span>
      </div>
    </div>
  );
}

export function App() {
  return (
    <GameProvider>
      <AppContent />
    </GameProvider>
  );
}
