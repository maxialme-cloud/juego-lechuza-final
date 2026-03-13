import { useState } from 'react';
import { useGame } from '../context/GameContext';
import { CoinDisplay } from './ui/CoinDisplay';
import { ProgressBar } from './ui/ProgressBar';
import { TrophyIcon, ShieldIcon, FireIcon, StarIcon, CheckIcon, LockIcon, getAvatarSVG } from './icons/GameIcons';

interface ProfileProps {
  onClose: () => void;
}

export function Profile({ onClose }: ProfileProps) {
  const { player, setPlayerName } = useGame();
  const [tab, setTab] = useState<'stats' | 'achievements'>('stats');
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(player.name);

  // BUG FIX: Achievements use cumulative stats. Coins use totalStars*10 as proxy
  // so spending coins doesn't remove the achievement (coins are spent, stars are permanent)
  const achievements = [
    { id: 'first',      label: 'Primer Juego',      desc: 'Completa tu primer juego',              unlocked: player.gamesPlayed >= 1,                              color: 'from-blue-500 to-indigo-700'    },
    { id: 'correct5',   label: 'Buen Puntero',       desc: 'Responde 5 preguntas correctas',        unlocked: player.correctAnswers >= 5,                           color: 'from-orange-500 to-red-600'     },
    { id: 'stars3',     label: 'Recolector',          desc: 'Obtén 3 estrellas en total',            unlocked: player.totalStars >= 3,                               color: 'from-amber-500 to-orange-600'   },
    { id: 'correct20',  label: 'Certero',             desc: 'Responde 20 preguntas correctas',       unlocked: player.correctAnswers >= 20,                          color: 'from-emerald-500 to-teal-700'   },
    { id: 'games5',     label: 'Jugador Dedicado',    desc: 'Completa 5 juegos',                     unlocked: player.gamesPlayed >= 5,                              color: 'from-pink-500 to-rose-700'      },
    { id: 'level2',     label: 'Aprendiz',            desc: 'Alcanza el nivel 2',                    unlocked: player.level >= 2,                                    color: 'from-cyan-400 to-blue-600'      },
    { id: 'stars10',    label: 'Estrella',            desc: 'Obtén 10 estrellas en total',           unlocked: player.totalStars >= 10,                              color: 'from-amber-400 to-yellow-600'   },
    { id: 'correct50',  label: 'Experto',             desc: 'Responde 50 preguntas correctas',       unlocked: player.correctAnswers >= 50,                          color: 'from-violet-500 to-purple-700'  },
    { id: 'games10',    label: 'Adicto al Juego',     desc: 'Completa 10 juegos',                    unlocked: player.gamesPlayed >= 10,                             color: 'from-rose-500 to-fuchsia-700'   },
    { id: 'stars20',    label: 'Coleccionista',       desc: 'Obtén 20 estrellas en total',           unlocked: player.totalStars >= 20,                              color: 'from-yellow-400 to-amber-600'   },
    { id: 'level5',     label: 'Maestro',             desc: 'Alcanza el nivel 5',                    unlocked: player.level >= 5,                                    color: 'from-indigo-500 to-blue-700'    },
    { id: 'all30',      label: 'Leyenda Total',       desc: 'Alcanza el nivel 10',                   unlocked: player.level >= 10,                                   color: 'from-fuchsia-500 to-purple-800' },
  ];

  const unlockedCount = achievements.filter(a => a.unlocked).length;
  const xpPct = Math.round((player.xp / player.xpToNext) * 100);

  const AchIcon = ({ color, unlocked }: { color: string; unlocked: boolean }) => (
    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${
      unlocked ? `bg-gradient-to-br ${color}` : 'bg-white/10 border border-white/10'
    }`}>
      {unlocked
        ? <TrophyIcon size={26} />
        : <div className="text-white/20"><LockIcon size={20} /></div>
      }
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-end sm:items-center justify-center pt-safe">
      <div className="bg-gradient-to-b from-slate-800 to-slate-950 w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl max-h-[90dvh] flex flex-col overflow-hidden border border-white/10 shadow-2xl animate-slide-up">

        {/* Hero Banner */}
        <div className="relative flex-shrink-0 overflow-hidden">
          {/* Animated gradient banner */}
          <div
            className="h-32 animate-gradient"
            style={{ background: `linear-gradient(135deg, #6D28D9, #7C3AED, #8B5CF6, #4C1D95)`, backgroundSize: '200% 200%' }}
          />
          {/* Decorative */}
          <div className="absolute top-4 left-8 w-20 h-20 bg-white/5 rounded-full blur-xl" />
          <div className="absolute top-2 right-12 w-14 h-14 bg-white/5 rounded-full blur-lg" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 w-9 h-9 rounded-2xl bg-black/30 border border-white/20 flex items-center justify-center text-white hover:scale-110 transition-all cursor-pointer"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
          </button>

          {/* Avatar */}
          <div className="absolute bottom-0 left-5 transform translate-y-1/2">
            <div className="w-18 h-18 w-[72px] h-[72px] rounded-3xl bg-gradient-to-br from-violet-500 to-purple-700 border-4 border-slate-800 shadow-xl flex items-center justify-center overflow-hidden">
              {getAvatarSVG(player.avatar, 68)}
            </div>
            <div className="absolute -bottom-1 -right-1 w-7 h-7 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full border-2 border-slate-800 flex items-center justify-center">
              <span className="text-white font-black text-[11px]">{player.level}</span>
            </div>
          </div>
        </div>

        {/* Name + stats */}
        <div className="px-5 pt-12 pb-3 border-b border-white/10 flex-shrink-0">
          <div className="flex items-end justify-between">
            <div className="flex-1">
              {editingName ? (
                <div className="flex items-center gap-2">
                  <input
                    value={nameInput}
                    onChange={e => setNameInput(e.target.value)}
                    onKeyDown={e => {
                      if (e.key === 'Enter') {
                        setPlayerName(nameInput);
                        setEditingName(false);
                      }
                      if (e.key === 'Escape') setEditingName(false);
                    }}
                    className="bg-white/10 border border-white/30 rounded-xl px-3 py-1 text-white font-fredoka text-xl focus:outline-none focus:border-violet-400 w-40"
                    autoFocus
                    maxLength={16}
                  />
                  <button
                    onClick={() => { setPlayerName(nameInput); setEditingName(false); }}
                    className="w-8 h-8 rounded-xl bg-emerald-500/30 border border-emerald-400/40 flex items-center justify-center text-emerald-300 hover:bg-emerald-500/50 transition-all cursor-pointer"
                  >
                    <CheckIcon size={14} />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => { setNameInput(player.name); setEditingName(true); }}
                  className="group flex items-center gap-2 cursor-pointer"
                >
                  <h2 className="text-white font-fredoka text-2xl group-hover:text-violet-300 transition-colors">{player.name}</h2>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-white/30 group-hover:text-white/60 transition-colors">
                    <path d="M11 4H4C3.45 4 3 4.45 3 5V20C3 20.55 3.45 21 4 21H19C19.55 21 20 20.55 20 19V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                    <path d="M18.5 2.5C19.3 1.7 20.7 1.7 21.5 2.5C22.3 3.3 22.3 4.7 21.5 5.5L12 15L8 16L9 12L18.5 2.5Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              )}
              <p className="text-white/40 text-sm font-semibold">Nivel {player.level} · Explorador</p>
            </div>
            <CoinDisplay coins={player.coins} size="md" />
          </div>

          {/* XP Bar */}
          <div className="mt-4 space-y-1.5">
            <div className="flex justify-between text-xs font-bold text-white/40 uppercase tracking-wider">
              <span>Nivel {player.level}</span>
              <span>{player.xp} / {player.xpToNext} XP · {xpPct}%</span>
              <span>Nivel {player.level + 1}</span>
            </div>
            <ProgressBar value={player.xp} max={player.xpToNext} color="bg-gradient-to-r from-violet-400 to-purple-500" height="h-3" glow />
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 px-4 py-3 flex-shrink-0">
          {(['stats', 'achievements'] as const).map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`
                flex-1 py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer
                ${tab === t
                  ? 'bg-gradient-to-r from-violet-500 to-purple-600 text-white shadow-lg shadow-violet-500/30'
                  : 'glass text-white/50 hover:bg-white/10 border border-white/10'
                }
              `}
            >
              {t === 'stats' ? 'Estadísticas' : `Logros (${unlockedCount}/${achievements.length})`}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto scrollbar-hide px-4 pb-6">
          {tab === 'stats' ? (
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Nivel actual',    value: player.level,          Icon: TrophyIcon,  gradient: 'from-amber-500/20 to-yellow-600/20',   textColor: 'text-amber-300' },
                { label: 'Juegos jugados',  value: player.gamesPlayed,    Icon: ShieldIcon,  gradient: 'from-blue-500/20 to-indigo-600/20',    textColor: 'text-blue-300'  },
                { label: 'Respuestas OK',   value: player.correctAnswers, Icon: CheckIcon,   gradient: 'from-emerald-500/20 to-teal-600/20',   textColor: 'text-emerald-300' },
                { label: 'Total estrellas', value: player.totalStars,     Icon: StarIcon,    gradient: 'from-amber-400/20 to-orange-500/20',   textColor: 'text-amber-200' },
                { label: 'Racha actual',    value: player.streak,         Icon: FireIcon,    gradient: 'from-orange-500/20 to-red-600/20',     textColor: 'text-orange-300' },
                { label: 'Monedas',         value: player.coins,          Icon: TrophyIcon,  gradient: 'from-yellow-400/20 to-amber-600/20',   textColor: 'text-yellow-300' },
              ].map((stat, i) => (
                <div key={i} className={`bg-gradient-to-br ${stat.gradient} glass rounded-2xl p-4 border border-white/10 text-center`}>
                  <div className="flex justify-center mb-2">
                    <stat.Icon size={28} />
                  </div>
                  <p className={`${stat.textColor} font-fredoka text-3xl leading-none`}>{stat.value.toLocaleString()}</p>
                  <p className="text-white/40 text-xs font-semibold mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          ) : (
            <div className="space-y-2.5">
              {achievements.map(ach => (
                <div
                  key={ach.id}
                  className={`flex items-center gap-3 p-3.5 rounded-2xl border transition-all ${
                    ach.unlocked
                      ? 'bg-white/10 border-white/15'
                      : 'bg-white/5 border-white/10 opacity-50'
                  }`}
                >
                  <AchIcon color={ach.color} unlocked={ach.unlocked} />
                  <div className="flex-1 min-w-0">
                    <p className={`font-bold text-sm ${ach.unlocked ? 'text-white' : 'text-white/30'}`}>
                      {ach.label}
                    </p>
                    <p className="text-white/30 text-xs font-semibold mt-0.5">{ach.desc}</p>
                  </div>
                  {ach.unlocked
                    ? <CheckIcon size={22} />
                    : <div className="text-white/20"><LockIcon size={18} /></div>
                  }
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
