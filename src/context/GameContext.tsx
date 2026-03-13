import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { PlayerProfile, ShopItem } from '../types';

interface GameContextType {
  player: PlayerProfile;
  shopItems: ShopItem[];
  dailyChallengeCompleted: boolean;
  dailyGamesCount: number;
  activePowerups: { doubleCoins: boolean; extraTime: boolean; superHints: boolean };
  addCoins: (amount: number) => void;
  addXP: (amount: number) => void;
  addStars: (amount: number) => void;
  incrementStreak: () => void;
  resetStreak: () => void;
  buyItem: (itemId: string) => boolean;
  equipItem: (itemId: string) => void;
  updateGamesPlayed: () => void;
  addCorrectAnswer: () => void;
  setPlayerName: (name: string) => void;
  speak: (text: string, options?: { rate?: number; pitch?: number; delay?: number }) => void;
  cancelSpeech: () => void;
  isSpeaking: boolean;
}

const defaultPlayer: PlayerProfile = {
  name: 'Explorador',
  coins: 150,
  totalStars: 0,
  level: 1,
  xp: 0,
  xpToNext: 100,
  streak: 0,
  avatar: 'fox',
  background: 'bg-gradient-to-br from-violet-600 via-purple-700 to-indigo-800',
  gamesPlayed: 0,
  correctAnswers: 0,
  achievements: [],
};

const defaultShopItems: ShopItem[] = [
  { id: 'av_fox',     name: 'Zorro',        description: 'Un zorro astuto y veloz',         price: 0,   category: 'avatar',     owned: true,  equipped: true  },
  { id: 'av_lion',    name: 'León',         description: 'El rey de la selva',               price: 80,  category: 'avatar',     owned: false, equipped: false },
  { id: 'av_rocket',  name: 'Cohete',       description: 'Explora el universo',              price: 100, category: 'avatar',     owned: false, equipped: false },
  { id: 'av_robot',   name: 'Robot',        description: 'Tecnológico y genial',             price: 150, category: 'avatar',     owned: false, equipped: false },
  { id: 'av_dragon',  name: 'Dragón',       description: 'Poderoso y legendario',            price: 200, category: 'avatar',     owned: false, equipped: false },
  { id: 'av_unicorn', name: 'Unicornio',    description: 'Mágico y especial',                price: 250, category: 'avatar',     owned: false, equipped: false },
  { id: 'bg_purple',  name: 'Morado',       description: 'Fondo morado vibrante',            price: 0,   category: 'background', owned: true,  equipped: true  },
  { id: 'bg_ocean',   name: 'Océano',       description: 'Profundo y misterioso',            price: 60,  category: 'background', owned: false, equipped: false },
  { id: 'bg_forest',  name: 'Bosque',       description: 'Verde y natural',                  price: 60,  category: 'background', owned: false, equipped: false },
  { id: 'bg_sunset',  name: 'Atardecer',    description: 'Cálido y hermoso',                 price: 80,  category: 'background', owned: false, equipped: false },
  { id: 'bg_galaxy',  name: 'Galaxia',      description: 'Espacial y asombroso',             price: 120, category: 'background', owned: false, equipped: false },
  { id: 'bg_candy',   name: 'Caramelo',     description: 'Dulce y colorido',                 price: 90,  category: 'background', owned: false, equipped: false },
  { id: 'pu_x2',      name: 'x2 Monedas',  description: 'Doble monedas por 5 partidas',     price: 50,  category: 'powerup',    owned: false, equipped: false },
  { id: 'pu_hint',    name: 'Super Pistas', description: 'Pistas ilimitadas por 3 partidas', price: 40,  category: 'powerup',    owned: false, equipped: false },
  { id: 'pu_time',    name: 'Más Tiempo',   description: '+10 segundos extra siempre',       price: 70,  category: 'powerup',    owned: false, equipped: false },
];

export const BACKGROUNDS: Record<string, string> = {
  bg_purple: 'bg-gradient-to-br from-violet-600 via-purple-700 to-indigo-800',
  bg_ocean:  'bg-gradient-to-br from-cyan-500 via-blue-600 to-blue-800',
  bg_forest: 'bg-gradient-to-br from-emerald-500 via-green-600 to-teal-800',
  bg_sunset: 'bg-gradient-to-br from-orange-500 via-rose-500 to-pink-700',
  bg_galaxy: 'bg-gradient-to-br from-slate-900 via-indigo-900 to-purple-900',
  bg_candy:  'bg-gradient-to-br from-pink-400 via-fuchsia-500 to-purple-600',
};

// ─── Voice engine ─────────────────────────────────────────────────────────────
let bestVoice: SpeechSynthesisVoice | null = null;
let voicesReady = false;

const VOICE_PRIORITY = [
  'Microsoft Sabina Online',
  'Microsoft Helena Online',
  'Google español',
  'Google español de Estados Unidos',
  'Microsoft Sabina',
  'Microsoft Helena',
  'Monica', 'Paulina', 'Luciana', 'Mónica',
  'Jorge', 'Carlos', 'Andrés', 'Esperanza', 'Laura',
];

function pickBestVoice() {
  const voices = window.speechSynthesis?.getVoices() ?? [];
  if (!voices.length) return;
  for (const name of VOICE_PRIORITY) {
    const v = voices.find(v => v.name.toLowerCase().includes(name.toLowerCase()));
    if (v) { bestVoice = v; voicesReady = true; return; }
  }
  const onlineEs = voices.find(v =>
    v.lang.startsWith('es') &&
    (v.name.toLowerCase().includes('online') || v.name.toLowerCase().includes('neural'))
  );
  if (onlineEs) { bestVoice = onlineEs; voicesReady = true; return; }
  const anyEs = voices.find(v => v.lang.startsWith('es'));
  bestVoice = anyEs ?? voices[0] ?? null;
  voicesReady = true;
}

if (typeof window !== 'undefined' && window.speechSynthesis) {
  pickBestVoice();
  window.speechSynthesis.onvoiceschanged = pickBestVoice;
}
// ─────────────────────────────────────────────────────────────────────────────

const GameContext = createContext<GameContextType | null>(null);

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [player, setPlayer] = useState<PlayerProfile>(() => {
    try {
      const saved = localStorage.getItem('edukids_player_v5');
      if (saved) {
        const parsed = JSON.parse(saved);
        // Ensure background is a valid CSS class string
        if (parsed.background && !parsed.background.startsWith('bg-')) {
          parsed.background = BACKGROUNDS['bg_purple'];
        }
        return { ...defaultPlayer, ...parsed };
      }
    } catch { /* ignore */ }
    return defaultPlayer;
  });

  const [shopItems, setShopItems] = useState<ShopItem[]>(() => {
    try {
      const saved = localStorage.getItem('edukids_shop_v5');
      return saved ? JSON.parse(saved) : defaultShopItems;
    } catch { return defaultShopItems; }
  });

  const [isSpeaking, setIsSpeaking] = useState(false);

  // BUG FIX: Active powerups derived from equipped shop items
  const activePowerups = {
    doubleCoins: shopItems.some(i => i.id === 'pu_x2'    && i.owned && i.equipped),
    superHints:  shopItems.some(i => i.id === 'pu_hint'  && i.owned && i.equipped),
    extraTime:   shopItems.some(i => i.id === 'pu_time'  && i.owned && i.equipped),
  };

  // ── Daily challenge: track games played today ─────────────────────────────
  const [dailyData, setDailyData] = useState<{ date: string; count: number; completed: boolean }>(() => {
    try {
      const saved = localStorage.getItem('edukids_daily_v5');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.date === new Date().toDateString()) return parsed;
      }
    } catch { /* ignore */ }
    return { date: new Date().toDateString(), count: 0, completed: false };
  });

  const dailyChallengeCompleted = dailyData.completed;

  // ── Ref for delayed speech timers (so we can cancel them) ────────────────
  const delayedSpeakTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    localStorage.setItem('edukids_player_v5', JSON.stringify(player));
  }, [player]);

  useEffect(() => {
    localStorage.setItem('edukids_shop_v5', JSON.stringify(shopItems));
  }, [shopItems]);

  useEffect(() => {
    localStorage.setItem('edukids_daily_v5', JSON.stringify(dailyData));
  }, [dailyData]);

  // ── speak ─────────────────────────────────────────────────────────────────
  const speak = useCallback((
    text: string,
    options: { rate?: number; pitch?: number; delay?: number } = {}
  ) => {
    if (!window.speechSynthesis) return;

    const { rate = 0.90, pitch = 1.08, delay = 0 } = options;

    const doSpeak = () => {
      if (!voicesReady) pickBestVoice();
      window.speechSynthesis.cancel();
      const utt = new SpeechSynthesisUtterance(text);
      utt.lang  = bestVoice?.lang ?? 'es-ES';
      utt.rate  = rate;
      utt.pitch = pitch;
      utt.volume = 1;
      if (bestVoice) utt.voice = bestVoice;
      utt.onstart = () => setIsSpeaking(true);
      utt.onend   = () => setIsSpeaking(false);
      utt.onerror = (e) => {
        if (e.error !== 'interrupted' && e.error !== 'canceled') {
          console.warn('Speech error:', e.error);
        }
        setIsSpeaking(false);
      };
      window.speechSynthesis.speak(utt);
    };

    if (delay > 0) {
      // Cancel any pending delayed speech first
      if (delayedSpeakTimerRef.current) clearTimeout(delayedSpeakTimerRef.current);
      delayedSpeakTimerRef.current = setTimeout(doSpeak, delay);
    } else {
      // Cancel any pending delayed speech
      if (delayedSpeakTimerRef.current) {
        clearTimeout(delayedSpeakTimerRef.current);
        delayedSpeakTimerRef.current = null;
      }
      doSpeak();
    }
  }, []);

  // BUG FIX: cancelSpeech now also cancels pending delayed speech timers
  const cancelSpeech = useCallback(() => {
    if (delayedSpeakTimerRef.current) {
      clearTimeout(delayedSpeakTimerRef.current);
      delayedSpeakTimerRef.current = null;
    }
    window.speechSynthesis?.cancel();
    setIsSpeaking(false);
  }, []);
  // ──────────────────────────────────────────────────────────────────────────

  const addCoins = useCallback((amount: number) => {
    setPlayer(p => ({ ...p, coins: p.coins + amount }));
  }, []);

  const addXP = useCallback((amount: number) => {
    setPlayer(p => {
      const newXP = p.xp + amount;
      if (newXP >= p.xpToNext) {
        return { ...p, xp: newXP - p.xpToNext, level: p.level + 1, xpToNext: Math.floor(p.xpToNext * 1.5) };
      }
      return { ...p, xp: newXP };
    });
  }, []);

  const addStars = useCallback((amount: number) => {
    setPlayer(p => ({ ...p, totalStars: p.totalStars + amount }));
  }, []);

  const incrementStreak = useCallback(() => {
    setPlayer(p => ({ ...p, streak: p.streak + 1 }));
  }, []);

  const resetStreak = useCallback(() => {
    setPlayer(p => ({ ...p, streak: 0 }));
  }, []);

  // BUG FIX #6 & #7 & #17: updateGamesPlayed with proper daily tracking
  // The daily reward setTimeout is stored so it can be cancelled on unmount
  const dailyRewardTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (dailyRewardTimerRef.current) clearTimeout(dailyRewardTimerRef.current);
    };
  }, []);

  const updateGamesPlayed = useCallback(() => {
    setPlayer(p => ({ ...p, gamesPlayed: p.gamesPlayed + 1 }));

    setDailyData(prev => {
      const today = new Date().toDateString();
      const isNewDay = prev.date !== today;
      const base = isNewDay ? { date: today, count: 0, completed: false } : prev;
      if (base.completed) return base;

      const newCount = base.count + 1;
      const completed = newCount >= 3;

      if (completed) {
        // BUG FIX #17: Store timer ref so it can be cancelled on unmount
        if (dailyRewardTimerRef.current) clearTimeout(dailyRewardTimerRef.current);
        dailyRewardTimerRef.current = setTimeout(() => {
          addCoins(50);
          speak('¡Felicitaciones! ¡Completaste el reto del día! ¡Ganaste cincuenta monedas extra!', { rate: 0.9, pitch: 1.2, delay: 800 });
        }, 500);
      }

      return { date: today, count: newCount, completed };
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [speak, addCoins]);

  const addCorrectAnswer = useCallback(() => {
    setPlayer(p => ({ ...p, correctAnswers: p.correctAnswers + 1 }));
  }, []);

  const setPlayerName = useCallback((name: string) => {
    if (name.trim()) setPlayer(p => ({ ...p, name: name.trim() }));
  }, []);

  const buyItem = useCallback((itemId: string): boolean => {
    const item = shopItems.find(i => i.id === itemId);
    if (!item || item.owned) return false;
    // BUG FIX #9: allow free items (price === 0) without coin check
    if (item.price > 0 && player.coins < item.price) return false;
    setShopItems(prev => prev.map(i => i.id === itemId ? { ...i, owned: true } : i));
    if (item.price > 0) {
      setPlayer(p => ({ ...p, coins: p.coins - item.price }));
    }
    return true;
  }, [shopItems, player.coins]);

  const equipItem = useCallback((itemId: string) => {
    const item = shopItems.find(i => i.id === itemId);
    if (!item || !item.owned) return;
    setShopItems(prev => prev.map(i => {
      if (i.category === item.category) return { ...i, equipped: i.id === itemId };
      return i;
    }));
    if (item.category === 'avatar') {
      setPlayer(p => ({ ...p, avatar: item.id.replace('av_', '') }));
    } else if (item.category === 'background') {
      const bg = BACKGROUNDS[item.id] ?? BACKGROUNDS['bg_purple'];
      setPlayer(p => ({ ...p, background: bg }));
    }
  }, [shopItems]);

  return (
    <GameContext.Provider value={{
      player, shopItems, dailyChallengeCompleted, dailyGamesCount: dailyData.count,
      activePowerups,
      addCoins, addXP, addStars, incrementStreak, resetStreak,
      buyItem, equipItem, updateGamesPlayed, addCorrectAnswer,
      setPlayerName,
      speak, cancelSpeech, isSpeaking,
    }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used inside GameProvider');
  return ctx;
}
