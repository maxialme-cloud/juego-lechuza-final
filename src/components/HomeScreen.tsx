import { useState } from 'react';
import { useGame } from '../context/GameContext';
import { GameType, Orientation } from '../types';
import { ALL_GAMES, CATEGORIES } from '../data/allGames';
import { CoinDisplay } from './ui/CoinDisplay';
import { ProgressBar } from './ui/ProgressBar';
import {
  TrophyIcon, FireIcon, StarIcon, ShieldIcon,
  getAvatarSVG,
} from './icons/GameIcons';
import { getCategoryIcon } from './icons/CategoryIcons';
import { OrientationControls } from '../hooks/useOrientation';

interface HomeScreenProps {
  onSelectGame: (type: GameType) => void;
  orientation: Orientation;
  oriControls: OrientationControls;
}

export function HomeScreen({ onSelectGame, orientation, oriControls }: HomeScreenProps) {
  const { player, dailyChallengeCompleted, dailyGamesCount } = useGame();
  const [activeCategory, setActiveCategory] = useState<string>('Todos');

  const categories = ['Todos', ...CATEGORIES];
  const filteredGames = activeCategory === 'Todos'
    ? ALL_GAMES
    : ALL_GAMES.filter(g => g.category === activeCategory);

  const dailyProgress = dailyChallengeCompleted ? 3 : Math.min(dailyGamesCount, 3);

  // Grid adaptativo según orientación
  const gridCols = orientation === 'horizontal'
    ? 'grid-cols-5 sm:grid-cols-7'
    : 'grid-cols-4 sm:grid-cols-5';

  return (
    <div className="flex-1 overflow-y-auto pb-safe pb-8">

      {/* ── Welcome Card ─────────────────────────────── */}
      <div className="px-4 pt-4 pb-3">
        <div className="glass rounded-3xl p-4 border border-white/15 relative overflow-hidden">
          <div className="absolute -top-8 -right-8 w-32 h-32 bg-violet-500/20 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 flex items-center gap-3">
            {/* Avatar */}
            <div className="relative flex-shrink-0">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-700 border-2 border-white/25 shadow-xl shadow-purple-500/30 flex items-center justify-center overflow-hidden">
                {getAvatarSVG(player.avatar, 60)}
              </div>
              <div className="absolute -bottom-1.5 -right-1.5 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full w-7 h-7 flex items-center justify-center border-2 border-slate-900 shadow-lg">
                <span className="text-white font-black text-[11px]">{player.level}</span>
              </div>
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <p className="text-white/40 text-xs font-bold uppercase tracking-widest">Hola de nuevo</p>
              <h2 className="text-white font-fredoka text-xl leading-tight mt-0.5 truncate">{player.name}</h2>
              <div className="mt-2 flex items-center gap-2">
                <div className="flex-1">
                  <ProgressBar value={player.xp} max={player.xpToNext} color="bg-gradient-to-r from-amber-400 to-orange-400" height="h-2.5" glow />
                </div>
                <span className="text-white/40 text-[10px] font-bold whitespace-nowrap">{player.xp}/{player.xpToNext}</span>
              </div>
            </div>

            {/* Right col: Coins + Orientation controls */}
            <div className="flex flex-col items-center gap-2 flex-shrink-0">
              <CoinDisplay coins={player.coins} size="md" />
              <OrientationButton oriControls={oriControls} orientation={orientation} />
            </div>
          </div>
        </div>
      </div>

      {/* ── Stats Row ─────────────────────────────────── */}
      <div className="px-4 pb-3 grid grid-cols-4 gap-2">
        {[
          { label: 'Racha',     value: player.streak,         Icon: FireIcon,                      color: 'text-orange-400' },
          { label: 'Estrellas', value: player.totalStars,     Icon: () => <StarIcon size={18} />,  color: 'text-amber-400'  },
          { label: 'Juegos',    value: player.gamesPlayed,    Icon: TrophyIcon,                    color: 'text-violet-400' },
          { label: 'Correctas', value: player.correctAnswers, Icon: ShieldIcon,                    color: 'text-emerald-400'},
        ].map((stat, i) => (
          <div key={i} className="glass rounded-2xl py-3 px-2 flex flex-col items-center border border-white/10">
            <div className="flex justify-center mb-1">
              <stat.Icon size={18} />
            </div>
            <p className={`${stat.color} font-black text-lg leading-none`}>{stat.value}</p>
            <p className="text-white/40 text-[9px] font-bold mt-1 text-center">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* ── Daily Challenge ───────────────────────────── */}
      <div className="px-4 pb-3">
        <div
          className="relative overflow-hidden rounded-2xl px-4 py-3 border border-amber-400/30"
          style={{ background: 'linear-gradient(135deg, #78350F 0%, #B45309 100%)' }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/5 to-white/0 pointer-events-none" />
          <div className="flex items-center gap-3 relative z-10">
            <div className="w-10 h-10 rounded-xl bg-amber-400/20 border border-amber-300/30 flex items-center justify-center flex-shrink-0">
              <TrophyIcon size={22} />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-amber-200 font-fredoka text-sm">Reto del Día</span>
                {dailyChallengeCompleted
                  ? <span className="text-emerald-300 text-xs font-black bg-emerald-400/20 px-2 py-0.5 rounded-full">¡Completado!</span>
                  : <span className="text-amber-300 text-xs font-black">+50 monedas</span>
                }
              </div>
              <div className="flex gap-1.5">
                {[0, 1, 2].map(i => (
                  <div
                    key={i}
                    className={`h-2.5 flex-1 rounded-full transition-all duration-500 ${
                      i < dailyProgress
                        ? (dailyChallengeCompleted ? 'bg-emerald-400' : 'bg-amber-400')
                        : 'bg-white/20'
                    }`}
                  />
                ))}
              </div>
            </div>
            <span className="text-amber-200 font-black text-base flex-shrink-0">{dailyProgress}/3</span>
          </div>
        </div>
      </div>

      {/* ── Category Filter ───────────────────────────── */}
      <div className="px-4 pb-3">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              style={{ minHeight: '36px' }}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-black uppercase tracking-wide transition-all cursor-pointer ${
                activeCategory === cat
                  ? 'bg-white text-slate-900 shadow-md'
                  : 'glass border border-white/15 text-white/70 hover:bg-white/15'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* ── Games Grid ────────────────────────────────── */}
      <div className="px-4 pb-6">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-1 h-5 bg-gradient-to-b from-violet-400 to-purple-600 rounded-full" />
          <span className="text-white/50 font-bold text-xs uppercase tracking-widest">
            {filteredGames.length} juegos
          </span>
        </div>

        <div className={`grid gap-x-4 gap-y-6 ${gridCols}`}>
          {filteredGames.map((game) => (
            <button
              key={game.type}
              data-no-min
              onClick={() => onSelectGame(game.type)}
              className="flex flex-col items-center gap-2 cursor-pointer group focus:outline-none active:scale-90 transition-transform"
            >
              {/* App Icon Bubble */}
              <div className={`
                relative w-[70px] h-[70px] rounded-[20px]
                bg-gradient-to-br ${game.gradient}
                shadow-xl flex items-center justify-center
                group-hover:scale-110 group-active:scale-90
                transition-transform duration-150
                overflow-hidden border border-white/20
              `}>
                <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-white/40 to-transparent rounded-t-[20px] pointer-events-none" />
                <div className="relative z-10">
                  {getCategoryIcon(game.iconKey, 42)}
                </div>
                <div className="absolute top-1 right-1 bg-amber-400 rounded-full min-w-[18px] h-[18px] px-1 flex items-center justify-center border border-slate-900/40 shadow">
                  <span className="text-slate-900 font-black text-[9px] leading-none">{game.coins}</span>
                </div>
                <div className={`absolute bottom-1.5 left-1.5 w-3 h-3 rounded-full border border-slate-900/40 shadow ${
                  game.difficulty === 'easy'   ? 'bg-emerald-400' :
                  game.difficulty === 'medium' ? 'bg-amber-400'   : 'bg-red-400'
                }`} />
              </div>
              <span className="text-white/90 font-fredoka text-xs text-center leading-tight w-[70px] line-clamp-2">
                {game.title}
              </span>
            </button>
          ))}
        </div>
      </div>

    </div>
  );
}

/** Botón inteligente de orientación con soporte a pantalla completa y bloqueo */
function OrientationButton({ oriControls, orientation }: {
  oriControls: OrientationControls;
  orientation: Orientation;
}) {
  const { toggleOrientation, lockToLandscape, lockToPortrait, unlock, isLocked, isFullscreen } = oriControls;

  const handlePress = async () => {
    if (isLocked) {
      unlock();
      return;
    }
    // Intentar lock nativo (requiere fullscreen en algunos browsers)
    if (orientation === 'vertical') {
      await lockToLandscape();
    } else {
      await lockToPortrait();
    }
  };

  // Si el lock no funcionó, usar toggle manual
  const handleLongPress = () => {
    toggleOrientation();
  };

  let label = orientation === 'horizontal' ? 'Horizontal' : 'Vertical';
  if (isLocked) label = 'Bloqueado';

  return (
    <button
      onClick={handlePress}
      onContextMenu={(e) => { e.preventDefault(); handleLongPress(); }}
      className={`
        flex items-center gap-1.5 rounded-xl px-2.5 py-1.5
        transition-all active:scale-95 cursor-pointer border
        ${isLocked
          ? 'bg-amber-400/20 border-amber-400/40 text-amber-300'
          : 'glass border-white/20 text-white hover:bg-white/20'
        }
      `}
      style={{ minHeight: '32px' }}
      title={isLocked ? 'Toca para desbloquear' : 'Toca para rotar, mantén para alternar'}
    >
      {/* Icon según estado */}
      {isLocked ? (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
          <rect x="5" y="11" width="14" height="10" rx="2" stroke="currentColor" strokeWidth="2.5" fill="none"/>
          <path d="M8 11V7a4 4 0 018 0v4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
        </svg>
      ) : orientation === 'horizontal' ? (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
          <rect x="2" y="7" width="20" height="12" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M7 13h10M14 10l3 3-3 3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      ) : (
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
          <rect x="7" y="2" width="10" height="20" rx="2" stroke="currentColor" strokeWidth="2" fill="none"/>
          <path d="M12 7v10M9 14l3 3 3-3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )}
      <span className="text-[10px] font-black uppercase">{label}</span>
      {isFullscreen && (
        <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" className="opacity-60">
          <path d="M3 3h7v2H5v5H3V3zm11 0h7v7h-2V5h-5V3zM3 14h2v5h5v2H3v-7zm16 5h-5v2h7v-7h-2v5z"/>
        </svg>
      )}
    </button>
  );
}
