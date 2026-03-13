import { useGame } from '../context/GameContext';
import { CoinDisplay } from './ui/CoinDisplay';
import { Orientation } from '../types';
import { ShopIcon, FireIcon, getAvatarSVG } from './icons/GameIcons';
import { OrientationControls } from '../hooks/useOrientation';

interface HeaderProps {
  onShopOpen: () => void;
  onProfileOpen: () => void;
  orientation: Orientation;
  oriControls?: OrientationControls;
}

export function Header({ onShopOpen, onProfileOpen }: HeaderProps) {
  const { player } = useGame();

  return (
    <header className="glass-dark border-b border-white/10 flex-shrink-0 z-30">
      <div className="flex items-center justify-between px-4 py-3 gap-3">

        {/* Left: Avatar + Name — opens profile */}
        <button
          onClick={onProfileOpen}
          className="flex items-center gap-3 hover:scale-105 active:scale-95 transition-transform cursor-pointer group min-w-0"
        >
          <div className="relative flex-shrink-0">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-700 border-2 border-white/30 flex items-center justify-center shadow-lg shadow-purple-500/30 overflow-hidden">
              {getAvatarSVG(player.avatar, 48)}
            </div>
            <div className="absolute -bottom-1 -right-1 bg-gradient-to-br from-amber-400 to-orange-500 text-white text-[11px] font-black rounded-full w-6 h-6 flex items-center justify-center border-2 border-slate-900 shadow-lg">
              {player.level}
            </div>
          </div>
          <div className="min-w-0">
            <p className="text-white/50 text-[10px] font-bold uppercase tracking-wider leading-none mb-0.5">Jugador</p>
            <p className="text-white font-bold text-base leading-tight truncate max-w-[110px]">{player.name}</p>
            {player.streak > 1 && (
              <div className="flex items-center gap-1 mt-0.5">
                <FireIcon size={11} />
                <span className="text-orange-300 text-[10px] font-bold">{player.streak} racha</span>
              </div>
            )}
          </div>
        </button>

        {/* Center: Logo */}
        <div className="flex flex-col items-center flex-shrink-0">
          <div className="flex items-center gap-1.5">
            <div className="w-8 h-8">
              <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="32" height="32" rx="8" fill="url(#logoGrad)"/>
                <path d="M8 22V10L16 6L24 10V22L16 26L8 22Z" fill="white" opacity="0.2"/>
                <text x="16" y="21" textAnchor="middle" fill="white" fontSize="13" fontFamily="Fredoka One, serif">E</text>
                <defs>
                  <linearGradient id="logoGrad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#8B5CF6"/>
                    <stop offset="1" stopColor="#6D28D9"/>
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <h1 className="text-white font-fredoka text-xl tracking-wide">EduKids</h1>
          </div>
        </div>

        {/* Right: Coins + Shop */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <CoinDisplay coins={player.coins} size="md" />
          <button
            onClick={onShopOpen}
            className="w-11 h-11 rounded-2xl glass border border-white/20 flex items-center justify-center text-white hover:scale-110 active:scale-95 hover:bg-white/20 transition-all cursor-pointer shadow-lg"
          >
            <ShopIcon size={20} />
          </button>
        </div>
      </div>
    </header>
  );
}
