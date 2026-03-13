export type Orientation = 'horizontal' | 'vertical';

export type GameType =
  | 'math_easy' | 'math_medium' | 'math_hard'
  | 'letters_easy' | 'letters_medium'
  | 'colors' | 'color_mixing'
  | 'animals_sounds' | 'animals_habitat' | 'animals_features'
  | 'memory_classic' | 'memory_numbers' | 'memory_colors'
  | 'geography_countries' | 'geography_capitals'
  | 'science_body' | 'science_planets'
  | 'food_fruits' | 'food_vegetables'
  | 'shapes' | 'patterns'
  | 'vocab_opposites' | 'vocab_synonyms'
  | 'numbers_count' | 'numbers_order'
  | 'time_clock' | 'time_calendar'
  | 'music_instruments'
  | 'sports'
  | 'emotions';

export interface GameCategory {
  id: string;
  name: string;
  games: GameType[];
  color: string;
  gradient: string;
}

export interface ShopItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'avatar' | 'background' | 'powerup' | 'theme';
  owned: boolean;
  equipped: boolean;
}

export interface PlayerProfile {
  name: string;
  coins: number;
  totalStars: number;
  level: number;
  xp: number;
  xpToNext: number;
  streak: number;
  avatar: string;
  background: string;
  gamesPlayed: number;
  correctAnswers: number;
  achievements: string[];
}

export interface GameResult {
  gameType: GameType;
  score: number;
  stars: number;
  coinsEarned: number;
  xpEarned: number;
}

export interface Question {
  id: string;
  question: string;
  options: string[];
  correct: number;
  hint?: string;
  voiceText?: string;
  imageKey?: string;
  colorAnswer?: string;
}

export interface MemoryCard {
  id: string;
  key: string;
  label: string;
  flipped: boolean;
  matched: boolean;
}

export interface GameMeta {
  type: GameType;
  title: string;
  description: string;
  iconKey: string;
  gradient: string;
  glowColor: string;
  difficulty: 'easy' | 'medium' | 'hard';
  coins: number;
  category: string;
}
