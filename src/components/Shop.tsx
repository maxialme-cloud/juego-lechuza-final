import { useState, useRef } from 'react';
import { useGame } from '../context/GameContext';
import { ShopItem } from '../types';
import { CoinDisplay } from './ui/CoinDisplay';
import { CheckIcon, LockIcon } from './icons/GameIcons';

interface ShopProps {
  onClose: () => void;
}

type Category = 'all' | 'avatar' | 'background' | 'powerup';

const categoryConfig: { key: Category; label: string; desc: string }[] = [
  { key: 'all',        label: 'Todo',      desc: 'Todos los items' },
  { key: 'avatar',     label: 'Avatares',  desc: 'Tu personaje' },
  { key: 'background', label: 'Fondos',    desc: 'Personaliza el fondo' },
  { key: 'powerup',    label: 'Poderes',   desc: 'Habilidades especiales' },
];

// SVG representations for shop items (no emojis)
const ItemVisual = ({ item }: { item: ShopItem }) => {
  const visuals: Record<string, React.ReactNode> = {
    // Avatars
    av_fox: (
      <svg width="56" height="56" viewBox="0 0 80 80" fill="none">
        <circle cx="40" cy="45" r="26" fill="url(#avFox1)"/>
        <path d="M22 26 L16 10 L32 22 Z" fill="#F97316"/>
        <path d="M58 26 L64 10 L48 22 Z" fill="#F97316"/>
        <circle cx="40" cy="44" r="24" fill="url(#avFox2)"/>
        <ellipse cx="34" cy="40" rx="4" ry="4.5" fill="white"/>
        <ellipse cx="46" cy="40" rx="4" ry="4.5" fill="white"/>
        <circle cx="35" cy="40" r="2.5" fill="#1C1917"/>
        <circle cx="47" cy="40" r="2.5" fill="#1C1917"/>
        <ellipse cx="40" cy="49" rx="7" ry="4.5" fill="#FEF3C7"/>
        <ellipse cx="40" cy="47" rx="2.5" ry="1.5" fill="#1C1917"/>
        <defs>
          <radialGradient id="avFox1"><stop stopColor="#FB923C"/><stop offset="1" stopColor="#C2410C"/></radialGradient>
          <radialGradient id="avFox2" cx="40" cy="38" r="24" gradientUnits="userSpaceOnUse"><stop stopColor="#FED7AA"/><stop offset="0.7" stopColor="#FB923C"/><stop offset="1" stopColor="#EA580C"/></radialGradient>
        </defs>
      </svg>
    ),
    av_lion: (
      <svg width="56" height="56" viewBox="0 0 80 80" fill="none">
        <circle cx="40" cy="42" r="26" fill="url(#avLion1)"/>
        <circle cx="40" cy="42" r="20" fill="url(#avLion2)"/>
        <ellipse cx="33" cy="38" rx="3.5" ry="4" fill="white"/>
        <ellipse cx="47" cy="38" rx="3.5" ry="4" fill="white"/>
        <circle cx="34" cy="38" r="2" fill="#1E3A8A"/>
        <circle cx="48" cy="38" r="2" fill="#1E3A8A"/>
        <ellipse cx="40" cy="46" rx="5" ry="3.5" fill="#F9A8D4"/>
        <path d="M36 49 Q40 53 44 49" stroke="#92400E" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        <defs>
          <radialGradient id="avLion1"><stop stopColor="#D97706"/><stop offset="1" stopColor="#78350F"/></radialGradient>
          <radialGradient id="avLion2" cx="40" cy="38" r="20" gradientUnits="userSpaceOnUse"><stop stopColor="#FDE68A"/><stop offset="1" stopColor="#FCD34D"/></radialGradient>
        </defs>
      </svg>
    ),
    av_unicorn: (
      <svg width="56" height="56" viewBox="0 0 80 80" fill="none">
        <circle cx="40" cy="44" r="24" fill="url(#avUni1)"/>
        <path d="M40 10 L44 26 L40 22 Z" fill="url(#avHorn)"/>
        <circle cx="40" cy="44" r="22" fill="url(#avUni2)"/>
        <ellipse cx="33" cy="40" rx="4" ry="4.5" fill="white"/>
        <ellipse cx="47" cy="40" rx="4" ry="4.5" fill="white"/>
        <circle cx="34" cy="40" r="2.5" fill="#7C3AED"/>
        <circle cx="48" cy="40" r="2.5" fill="#7C3AED"/>
        <circle cx="35" cy="39" r="1" fill="white"/>
        <circle cx="49" cy="39" r="1" fill="white"/>
        <ellipse cx="40" cy="50" rx="7" ry="4" fill="white" opacity="0.8"/>
        <path d="M36 53 Q40 56 44 53" stroke="#EC4899" strokeWidth="1.5" fill="none" strokeLinecap="round"/>
        <defs>
          <radialGradient id="avUni1"><stop stopColor="#C084FC"/><stop offset="1" stopColor="#7C3AED"/></radialGradient>
          <radialGradient id="avUni2" cx="40" cy="40" r="22" gradientUnits="userSpaceOnUse"><stop stopColor="#FAF5FF"/><stop offset="0.7" stopColor="#E9D5FF"/><stop offset="1" stopColor="#DDD6FE"/></radialGradient>
          <linearGradient id="avHorn" x1="38" y1="10" x2="44" y2="26" gradientUnits="userSpaceOnUse"><stop stopColor="#FCD34D"/><stop offset="1" stopColor="#F59E0B"/></linearGradient>
        </defs>
      </svg>
    ),
    av_robot: (
      <svg width="56" height="56" viewBox="0 0 80 80" fill="none">
        <rect x="14" y="22" width="52" height="44" rx="8" fill="url(#avRobot1)"/>
        <rect x="22" y="30" width="36" height="26" rx="4" fill="url(#avRobot2)"/>
        <rect x="26" y="34" width="12" height="10" rx="3" fill="url(#avEye1)"/>
        <rect x="42" y="34" width="12" height="10" rx="3" fill="url(#avEye2)"/>
        <circle cx="32" cy="39" r="3" fill="white" opacity="0.9"/>
        <circle cx="48" cy="39" r="3" fill="white" opacity="0.9"/>
        <rect x="28" y="48" width="24" height="4" rx="2" fill="#64748B"/>
        <rect x="32" y="49.5" width="4" height="1" rx="0.5" fill="white" opacity="0.5"/>
        <rect x="38" y="49.5" width="4" height="1" rx="0.5" fill="white" opacity="0.5"/>
        <rect x="44" y="49.5" width="4" height="1" rx="0.5" fill="white" opacity="0.5"/>
        <rect x="34" y="14" width="12" height="10" rx="6" fill="#475569"/>
        <circle cx="40" cy="14" r="3" fill="#3B82F6" opacity="0.8"/>
        <defs>
          <linearGradient id="avRobot1" x1="14" y1="22" x2="66" y2="66" gradientUnits="userSpaceOnUse"><stop stopColor="#475569"/><stop offset="1" stopColor="#1E293B"/></linearGradient>
          <linearGradient id="avRobot2" x1="22" y1="30" x2="58" y2="56" gradientUnits="userSpaceOnUse"><stop stopColor="#334155"/><stop offset="1" stopColor="#1E293B"/></linearGradient>
          <radialGradient id="avEye1"><stop stopColor="#60A5FA"/><stop offset="1" stopColor="#2563EB"/></radialGradient>
          <radialGradient id="avEye2"><stop stopColor="#34D399"/><stop offset="1" stopColor="#059669"/></radialGradient>
        </defs>
      </svg>
    ),
    av_dragon: (
      <svg width="56" height="56" viewBox="0 0 80 80" fill="none">
        <path d="M20 16 L30 12 L40 20 L50 12 L60 16 L58 26 L50 22 L40 28 L30 22 L22 26 Z" fill="url(#avDragWing)"/>
        <circle cx="40" cy="48" r="24" fill="url(#avDrag1)"/>
        <ellipse cx="33" cy="44" rx="5" ry="5.5" fill="#1C1917"/>
        <ellipse cx="47" cy="44" rx="5" ry="5.5" fill="#1C1917"/>
        <ellipse cx="34" cy="44" rx="3" ry="4" fill="url(#avDragEye)"/>
        <ellipse cx="48" cy="44" rx="3" ry="4" fill="url(#avDragEye)"/>
        <circle cx="35" cy="43" r="1" fill="white"/>
        <circle cx="49" cy="43" r="1" fill="white"/>
        <path d="M36 54 L40 58 L44 54" stroke="#F97316" strokeWidth="2" fill="url(#avFlame)"/>
        <defs>
          <radialGradient id="avDrag1"><stop stopColor="#4ADE80"/><stop offset="0.6" stopColor="#16A34A"/><stop offset="1" stopColor="#14532D"/></radialGradient>
          <radialGradient id="avDragEye"><stop stopColor="#FCD34D"/><stop offset="1" stopColor="#D97706"/></radialGradient>
          <linearGradient id="avDragWing" x1="20" y1="12" x2="60" y2="28" gradientUnits="userSpaceOnUse"><stop stopColor="#166534"/><stop offset="1" stopColor="#14532D"/></linearGradient>
          <linearGradient id="avFlame" x1="36" y1="54" x2="44" y2="58" gradientUnits="userSpaceOnUse"><stop stopColor="#FCD34D"/><stop offset="1" stopColor="#DC2626"/></linearGradient>
        </defs>
      </svg>
    ),
    av_rocket: (
      <svg width="56" height="56" viewBox="0 0 80 80" fill="none">
        <ellipse cx="40" cy="42" rx="18" ry="26" fill="url(#avRkt1)"/>
        <ellipse cx="40" cy="42" rx="14" ry="22" fill="url(#avRkt2)"/>
        <path d="M22 58 L16 72 L30 62 Z" fill="#EF4444"/>
        <path d="M58 58 L64 72 L50 62 Z" fill="#EF4444"/>
        <path d="M32 62 L28 74 L40 68 L52 74 L48 62 Z" fill="#F97316"/>
        <ellipse cx="40" cy="32" rx="9" ry="11" fill="url(#avRktWin)"/>
        <ellipse cx="37" cy="30" rx="3" ry="4" fill="white" opacity="0.7"/>
        <circle cx="40" cy="14" r="8" fill="url(#avRktNose)"/>
        <defs>
          <linearGradient id="avRkt1" x1="22" y1="16" x2="58" y2="68" gradientUnits="userSpaceOnUse"><stop stopColor="#94A3B8"/><stop offset="1" stopColor="#475569"/></linearGradient>
          <linearGradient id="avRkt2" x1="26" y1="20" x2="54" y2="64" gradientUnits="userSpaceOnUse"><stop stopColor="#CBD5E1"/><stop offset="1" stopColor="#94A3B8"/></linearGradient>
          <radialGradient id="avRktWin" cx="40" cy="32" r="11" gradientUnits="userSpaceOnUse"><stop stopColor="#BAE6FD"/><stop offset="1" stopColor="#38BDF8"/></radialGradient>
          <radialGradient id="avRktNose"><stop stopColor="#FB923C"/><stop offset="1" stopColor="#DC2626"/></radialGradient>
        </defs>
      </svg>
    ),
    // Backgrounds
    bg_purple: (
      <svg width="56" height="56" viewBox="0 0 80 80" fill="none">
        <rect width="80" height="80" rx="12" fill="url(#bgP)"/>
        <circle cx="20" cy="20" r="18" fill="white" opacity="0.05"/>
        <circle cx="60" cy="60" r="22" fill="white" opacity="0.05"/>
        <defs><linearGradient id="bgP" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse"><stop stopColor="#7C3AED"/><stop offset="1" stopColor="#4C1D95"/></linearGradient></defs>
      </svg>
    ),
    bg_ocean: (
      <svg width="56" height="56" viewBox="0 0 80 80" fill="none">
        <rect width="80" height="80" rx="12" fill="url(#bgO)"/>
        <path d="M0 50 Q20 44 40 50 Q60 56 80 50 L80 80 L0 80 Z" fill="white" opacity="0.08"/>
        <defs><linearGradient id="bgO" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse"><stop stopColor="#22D3EE"/><stop offset="1" stopColor="#1D4ED8"/></linearGradient></defs>
      </svg>
    ),
    bg_forest: (
      <svg width="56" height="56" viewBox="0 0 80 80" fill="none">
        <rect width="80" height="80" rx="12" fill="url(#bgF)"/>
        <path d="M20 60 L30 30 L40 50 L50 20 L60 60 Z" fill="white" opacity="0.06"/>
        <defs><linearGradient id="bgF" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse"><stop stopColor="#4ADE80"/><stop offset="1" stopColor="#14532D"/></linearGradient></defs>
      </svg>
    ),
    bg_sunset: (
      <svg width="56" height="56" viewBox="0 0 80 80" fill="none">
        <rect width="80" height="80" rx="12" fill="url(#bgS)"/>
        <circle cx="40" cy="50" r="20" fill="white" opacity="0.08"/>
        <defs><linearGradient id="bgS" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse"><stop stopColor="#FB923C"/><stop offset="0.5" stopColor="#F43F5E"/><stop offset="1" stopColor="#9333EA"/></linearGradient></defs>
      </svg>
    ),
    bg_galaxy: (
      <svg width="56" height="56" viewBox="0 0 80 80" fill="none">
        <rect width="80" height="80" rx="12" fill="url(#bgG)"/>
        {[10,24,38,52,66,17,31,45,59,7,21,35,49,63].map((x, i) => (
          <circle key={i} cx={x} cy={5 + (i * 7) % 70} r={0.8 + (i % 3) * 0.5} fill="white" opacity={0.4 + (i % 3) * 0.2}/>
        ))}
        <defs><linearGradient id="bgG" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse"><stop stopColor="#1E1B4B"/><stop offset="1" stopColor="#0F0A1E"/></linearGradient></defs>
      </svg>
    ),
    bg_candy: (
      <svg width="56" height="56" viewBox="0 0 80 80" fill="none">
        <rect width="80" height="80" rx="12" fill="url(#bgCand)"/>
        <circle cx="20" cy="20" r="8" fill="white" opacity="0.15"/>
        <circle cx="60" cy="15" r="5" fill="white" opacity="0.1"/>
        <circle cx="15" cy="60" r="6" fill="white" opacity="0.1"/>
        <circle cx="65" cy="60" r="9" fill="white" opacity="0.12"/>
        <path d="M35 40 Q40 30 45 40 Q50 50 55 40" stroke="white" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.3"/>
        <defs><linearGradient id="bgCand" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse"><stop stopColor="#F472B6"/><stop offset="0.5" stopColor="#C084FC"/><stop offset="1" stopColor="#818CF8"/></linearGradient></defs>
      </svg>
    ),
    // Powerups
    pu_x2: (
      <svg width="56" height="56" viewBox="0 0 80 80" fill="none">
        <rect width="80" height="80" rx="12" fill="url(#puX2bg)"/>
        <text x="40" y="52" textAnchor="middle" fill="white" fontSize="32" fontFamily="Fredoka One, serif" fontWeight="900">x2</text>
        <circle cx="62" cy="18" r="10" fill="#FCD34D" opacity="0.9"/>
        <text x="62" y="23" textAnchor="middle" fill="#92400E" fontSize="10" fontFamily="serif" fontWeight="900">$</text>
        <defs><linearGradient id="puX2bg" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse"><stop stopColor="#F59E0B"/><stop offset="1" stopColor="#B45309"/></linearGradient></defs>
      </svg>
    ),
    pu_hint: (
      <svg width="56" height="56" viewBox="0 0 80 80" fill="none">
        <rect width="80" height="80" rx="12" fill="url(#puHbg)"/>
        <circle cx="40" cy="32" r="18" fill="url(#puHbulb)"/>
        <rect x="34" y="48" width="12" height="3" rx="1.5" fill="#FDE68A"/>
        <rect x="35" y="53" width="10" height="3" rx="1.5" fill="#FCD34D"/>
        <path d="M32 24 Q40 18 48 24" stroke="white" strokeWidth="2" fill="none" opacity="0.5"/>
        <defs>
          <radialGradient id="puHbulb"><stop stopColor="#FEF3C7"/><stop offset="0.7" stopColor="#FCD34D"/><stop offset="1" stopColor="#F59E0B"/></radialGradient>
          <linearGradient id="puHbg" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse"><stop stopColor="#6D28D9"/><stop offset="1" stopColor="#3B0764"/></linearGradient>
        </defs>
      </svg>
    ),
    pu_time: (
      <svg width="56" height="56" viewBox="0 0 80 80" fill="none">
        <rect width="80" height="80" rx="12" fill="url(#puTbg)"/>
        <circle cx="40" cy="42" r="22" stroke="url(#puTring)" strokeWidth="4" fill="none"/>
        <circle cx="40" cy="42" r="18" fill="url(#puTface)"/>
        <line x1="40" y1="30" x2="40" y2="42" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
        <line x1="40" y1="42" x2="50" y2="48" stroke="#FCD34D" strokeWidth="2.5" strokeLinecap="round"/>
        <circle cx="40" cy="42" r="2.5" fill="white"/>
        <rect x="34" y="16" width="12" height="4" rx="2" fill="#94A3B8"/>
        <rect x="46" y="12" width="10" height="3" rx="1.5" fill="#94A3B8" transform="rotate(30 46 12)"/>
        <defs>
          <linearGradient id="puTbg" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse"><stop stopColor="#0EA5E9"/><stop offset="1" stopColor="#0C4A6E"/></linearGradient>
          <linearGradient id="puTring" x1="18" y1="20" x2="62" y2="64" gradientUnits="userSpaceOnUse"><stop stopColor="#38BDF8"/><stop offset="1" stopColor="#0369A1"/></linearGradient>
          <radialGradient id="puTface" cx="36" cy="36" r="18" gradientUnits="userSpaceOnUse"><stop stopColor="#0C4A6E"/><stop offset="1" stopColor="#082F49"/></radialGradient>
        </defs>
      </svg>
    ),
  };

  return (
    <div className="flex items-center justify-center">
      {visuals[item.id] || (
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center">
          <span className="text-white font-fredoka text-2xl">{item.name.charAt(0)}</span>
        </div>
      )}
    </div>
  );
};

export function Shop({ onClose }: ShopProps) {
  const { player, shopItems, buyItem, equipItem, speak } = useGame();
  const [category, setCategory] = useState<Category>('all');
  const [notification, setNotification] = useState<{ msg: string; ok: boolean } | null>(null);
  const notifTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const filtered = shopItems.filter(i => category === 'all' || i.category === category);

  const showNotif = (msg: string, ok: boolean) => {
    setNotification({ msg, ok });
    // BUG FIX: clear previous timer to avoid stacking notifications
    if (notifTimerRef.current) clearTimeout(notifTimerRef.current);
    notifTimerRef.current = setTimeout(() => setNotification(null), 2500);
  };

  const handleAction = (item: ShopItem) => {
    if (item.owned) {
      if (!item.equipped) {
        equipItem(item.id);
        speak(`¡Equipaste ${item.name}!`);
        const msg = item.category === 'powerup'
          ? `¡${item.name} activado! Se aplicará en tu próximo juego`
          : `${item.name} equipado correctamente`;
        showNotif(msg, true);
      }
    } else if (player.coins >= item.price || item.price === 0) {
      const ok = buyItem(item.id);
      if (ok) {
        equipItem(item.id);
        speak(`¡Compraste ${item.name}! ¡Genial!`);
        const msg = item.category === 'powerup'
          ? `¡${item.name} comprado y activado!`
          : `¡Compraste ${item.name}!`;
        showNotif(msg, true);
      }
    } else {
      speak(`No tienes suficientes monedas. Te faltan ${item.price - player.coins} monedas`);
      showNotif(`Te faltan ${item.price - player.coins} monedas`, false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-end sm:items-center justify-center pt-safe">
      <div className="bg-gradient-to-b from-slate-800 to-slate-950 w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl max-h-[90dvh] flex flex-col overflow-hidden border border-white/10 shadow-2xl animate-slide-up">

        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 flex-shrink-0 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-violet-500/10 to-purple-500/10" />
          <div className="relative z-10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center shadow-lg">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M4 7H20L19 18C19 18.55 18.55 19 18 19H6C5.45 19 5 18.55 5 18L4 7Z" fill="white" opacity="0.9"/>
                  <path d="M2 7H22" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                  <path d="M9 7V5C9 3.9 9.9 3 11 3H13C14.1 3 15 3.9 15 5V7" stroke="white" strokeWidth="2" strokeLinecap="round"/>
                </svg>
              </div>
              <div>
                <h2 className="text-white font-fredoka text-xl">Tienda</h2>
                <p className="text-white/40 text-xs font-semibold">Gasta tus monedas</p>
              </div>
            </div>
          </div>
          <div className="relative z-10 flex items-center gap-3">
            <CoinDisplay coins={player.coins} size="md" />
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-2xl glass border border-white/20 flex items-center justify-center text-white font-bold text-lg hover:scale-110 transition-all cursor-pointer"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                <path d="M18 6L6 18M6 6L18 18" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Notification */}
        {notification && (
          <div className={`mx-4 mt-3 border rounded-2xl px-4 py-2.5 text-sm font-bold text-center animate-pop-in flex-shrink-0 flex items-center justify-center gap-2 ${
            notification.ok
              ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
              : 'bg-red-500/20 border-red-500/40 text-red-300'
          }`}>
            {notification.ok
              ? <CheckIcon size={18} />
              : <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" fill="#DC2626" opacity="0.3"/><path d="M8 8L16 16M16 8L8 16" stroke="#F87171" strokeWidth="2" strokeLinecap="round"/></svg>
            }
            {notification.msg}
          </div>
        )}

        {/* Categories */}
        <div className="flex gap-2 px-4 py-3 overflow-x-auto scrollbar-hide flex-shrink-0">
          {categoryConfig.map(cat => (
            <button
              key={cat.key}
              onClick={() => setCategory(cat.key)}
              className={`
                flex-shrink-0 px-4 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer
                ${category === cat.key
                  ? 'bg-gradient-to-r from-violet-500 to-purple-600 text-white shadow-lg shadow-violet-500/30 scale-105'
                  : 'glass text-white/60 hover:bg-white/15 hover:text-white border border-white/10'
                }
              `}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Items Grid */}
        <div className="flex-1 overflow-y-auto scrollbar-hide px-4 pb-6">
          <div className="grid grid-cols-2 gap-3">
            {filtered.map(item => {
              const canAfford = player.coins >= item.price;
              const isEquipped = item.equipped;
              return (
                <div
                  key={item.id}
                  className={`
                    relative rounded-2xl p-4 border-2 transition-all
                    ${isEquipped
                      ? 'bg-violet-500/20 border-violet-400/60 shadow-lg shadow-violet-500/20'
                      : item.owned
                        ? 'bg-emerald-500/10 border-emerald-500/30'
                        : canAfford
                          ? 'glass border-white/15 hover:border-white/30 hover:bg-white/10'
                          : 'glass border-white/8 opacity-50'
                    }
                  `}
                >
                  {/* Badge */}
                  {isEquipped && (
                    <div className="absolute top-2 right-2 bg-gradient-to-r from-violet-500 to-purple-600 text-white text-[8px] font-black rounded-full px-1.5 py-0.5 uppercase tracking-wide">
                      En uso
                    </div>
                  )}
                  {item.price === 0 && !isEquipped && !item.owned && (
                    <div className="absolute top-2 right-2 bg-gradient-to-r from-emerald-400 to-teal-500 text-white text-[8px] font-black rounded-full px-1.5 py-0.5 uppercase">
                      Gratis
                    </div>
                  )}

                  {/* Visual */}
                  <div className="mb-3 flex items-center justify-center">
                    <ItemVisual item={item} />
                  </div>

                  <h4 className="text-white font-bold text-sm text-center leading-tight">{item.name}</h4>
                  <p className="text-white/40 text-xs text-center mt-0.5 leading-tight">{item.description}</p>

                  {/* Action */}
                  <div className="mt-3">
                    {item.owned ? (
                      <button
                        onClick={() => handleAction(item)}
                        disabled={isEquipped}
                        className={`
                          w-full py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center justify-center gap-1.5
                          ${isEquipped
                            ? 'bg-violet-500/30 text-violet-300 cursor-default'
                            : 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white hover:scale-105 active:scale-95 shadow'
                          }
                        `}
                      >
                        {isEquipped
                          ? <><CheckIcon size={14} /> Equipado</>
                          : 'Equipar'
                        }
                      </button>
                    ) : (
                      <button
                        onClick={() => handleAction(item)}
                        disabled={!canAfford}
                        className={`
                          w-full py-2 rounded-xl text-xs font-black transition-all cursor-pointer
                          flex items-center justify-center gap-1.5
                          ${canAfford
                            ? 'bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-white hover:scale-105 active:scale-95 shadow-lg shadow-amber-400/30'
                            : 'glass text-white/25 cursor-not-allowed border border-white/10'
                          }
                        `}
                      >
                        {!canAfford && <LockIcon size={12} />}
                        <svg width="14" height="14" viewBox="0 0 32 32" fill="none">
                          <circle cx="16" cy="15" r="13" fill={canAfford ? '#FCD34D' : '#475569'}/>
                          <text x="16" y="20" textAnchor="middle" fill={canAfford ? '#92400E' : '#94A3B8'} fontSize="11" fontWeight="900" fontFamily="serif">$</text>
                        </svg>
                        {item.price === 0 ? 'Gratis' : item.price.toLocaleString()}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
