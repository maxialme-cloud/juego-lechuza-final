import { useMemo } from 'react';
import { PixiScene } from './PixiScene';
import { GameType } from '../types';

interface PixiQuestionDisplayProps {
  gameType: GameType;
  question: string;
  answer?: string;
  burst?: boolean;
  burstText?: string;
  size?: number;
}

const ANIMAL_KEYWORDS = [
  'perro','gato','leon','elefante','jirafa','pinguino','ballena','aguila','delfin','cebra',
  'dog','cat','lion','elephant','giraffe','penguin','whale','eagle','dolphin','zebra',
  'araña','tortuga','caballo','pato','loro','tigre','oso','conejo','vaca','cerdo',
];

const SHAPE_KEYWORDS = [
  'circulo','triangulo','cuadrado','rectangulo','estrella','diamante','hexagono','ovalo','pentagono',
  'circle','triangle','square','rectangle','star','diamond','hexagon','oval','pentagon',
  'rombo','cubo','esfera',
];

const COLOR_MAP: Record<string, string> = {
  rojo: '#EF4444', azul: '#3B82F6', verde: '#22C55E', amarillo: '#EAB308',
  morado: '#A855F7', naranja: '#F97316', rosado: '#EC4899', celeste: '#06B6D4',
  blanco: '#F9FAFB', negro: '#111827', gris: '#9CA3AF', marron: '#92400E',
  rosa: '#EC4899', violeta: '#7C3AED', turquesa: '#14B8A6',
  red: '#EF4444', blue: '#3B82F6', green: '#22C55E', yellow: '#EAB308',
  purple: '#A855F7', orange: '#F97316', pink: '#EC4899', cyan: '#06B6D4',
};

// Icon themes per game category — NO emojis, text only
const GAME_THEMES: Partial<Record<GameType, { type: 'number' | 'generic'; label: string }>> = {
  math_medium:          { type: 'generic', label: 'x+-' },
  math_hard:            { type: 'generic', label: 'x^2' },
  letters_easy:         { type: 'generic', label: 'ABC' },
  letters_medium:       { type: 'generic', label: 'Aa'  },
  vocab_opposites:      { type: 'generic', label: '<>'  },
  vocab_synonyms:       { type: 'generic', label: '==' },
  geography_countries:  { type: 'generic', label: 'Mapa' },
  geography_capitals:   { type: 'generic', label: 'Cap' },
  science_body:         { type: 'generic', label: 'Bio' },
  science_planets:      { type: 'generic', label: 'Sol' },
  food_fruits:          { type: 'generic', label: 'Fruta' },
  food_vegetables:      { type: 'generic', label: 'Veg' },
  time_clock:           { type: 'generic', label: 'Hora' },
  time_calendar:        { type: 'generic', label: 'Cal' },
  music_instruments:    { type: 'generic', label: 'Mus' },
  sports:               { type: 'generic', label: 'Dep' },
  emotions:             { type: 'generic', label: ':-)' },
  patterns:             { type: 'generic', label: '...' },
  numbers_count:        { type: 'number',  label: '#'   },
  numbers_order:        { type: 'number',  label: '123' },
};

function detectType(gameType: GameType, question: string): {
  type: 'animal' | 'shape' | 'number' | 'color' | 'generic';
  subject: string;
  label: string;
} {
  const q = question.toLowerCase();

  // ── Animal games ──────────────────────────────────────────────────────────
  if (
    gameType === 'animals_sounds' ||
    gameType === 'animals_habitat' ||
    gameType === 'animals_features'
  ) {
    for (const kw of ANIMAL_KEYWORDS) {
      if (q.includes(kw)) return { type: 'animal', subject: kw, label: kw };
    }
    return { type: 'generic', subject: 'animal', label: 'Animal' };
  }

  // ── Shape games ───────────────────────────────────────────────────────────
  if (gameType === 'shapes') {
    for (const kw of SHAPE_KEYWORDS) {
      if (q.includes(kw)) return { type: 'shape', subject: kw, label: kw };
    }
    return { type: 'generic', subject: 'forma', label: 'Forma' };
  }

  // ── Color games ───────────────────────────────────────────────────────────
  if (gameType === 'colors' || gameType === 'color_mixing') {
    for (const [name, hex] of Object.entries(COLOR_MAP)) {
      if (q.includes(name)) return { type: 'color', subject: hex, label: name };
    }
    return { type: 'generic', subject: 'color', label: 'Color' };
  }

  // ── Math easy — extract numbers ───────────────────────────────────────────
  if (gameType === 'math_easy') {
    const nums = q.match(/\d+/g);
    const num  = nums ? nums[nums.length - 1] : '?';
    return { type: 'number', subject: num, label: num };
  }

  // ── Math medium / hard — show operation ───────────────────────────────────
  if (gameType === 'math_medium' || gameType === 'math_hard') {
    // Extract the operation from the question text (e.g. "9 - 4 = ?")
    const opMatch = question.match(/[\d]+\s*[+\-×x÷/:*]\s*[\d]+/);
    if (opMatch) return { type: 'number', subject: opMatch[0].trim(), label: opMatch[0].trim() };
    const nums = q.match(/\d+/g);
    const num  = nums ? nums[0] : '?';
    return { type: 'number', subject: num, label: num };
  }

  // ── Numbers count / order ─────────────────────────────────────────────────
  if (gameType === 'numbers_count' || gameType === 'numbers_order') {
    const nums = q.match(/\d+/g);
    const num  = nums ? nums[nums.length - 1] : '?';
    return { type: 'number', subject: num, label: num };
  }

  // ── Science planets — try to find planet name ─────────────────────────────
  if (gameType === 'science_planets') {
    const planets = ['mercurio','venus','tierra','marte','jupiter','saturno','urano','neptuno'];
    for (const p of planets) {
      if (q.includes(p)) return { type: 'generic', subject: p, label: p };
    }
    return { type: 'generic', subject: 'planeta', label: 'Planeta' };
  }

  // ── Food — try to detect fruit/vegetable ─────────────────────────────────
  if (gameType === 'food_fruits' || gameType === 'food_vegetables') {
    const foods = ['banana','manzana','naranja','fresa','sandía','zanahoria','brocoli','uva','pera','limón','mango','piña','coco','tomate','papa','pepino','cebolla','lechuga'];
    for (const f of foods) {
      if (q.includes(f)) return { type: 'generic', subject: f, label: f };
    }
    return { type: 'generic', subject: 'comida', label: 'Comida' };
  }

  // ── Try to detect animal/shape/color by scanning the question ─────────────
  for (const kw of ANIMAL_KEYWORDS) {
    if (q.includes(kw)) return { type: 'animal', subject: kw, label: kw };
  }
  for (const kw of SHAPE_KEYWORDS) {
    if (q.includes(kw)) return { type: 'shape', subject: kw, label: kw };
  }
  for (const [name, hex] of Object.entries(COLOR_MAP)) {
    if (q.includes(name)) return { type: 'color', subject: hex, label: name };
  }

  // ── Fallback: use game-specific theme ─────────────────────────────────────
  const theme = GAME_THEMES[gameType];
  if (theme) {
    if (theme.type === 'number') {
      const nums = q.match(/\d+/g);
      const num  = nums ? nums[0] : theme.label;
      return { type: 'number', subject: num, label: num };
    }
    return { type: 'generic', subject: theme.label, label: theme.label };
  }

  // ── Last resort ───────────────────────────────────────────────────────────
  const nums = q.match(/\d+/g);
  if (nums) return { type: 'number', subject: nums[0], label: nums[0] };
  return { type: 'generic', subject: question.slice(0, 12), label: question.slice(0, 12) };
}

export function PixiQuestionDisplay({
  gameType, question,
  burst = false, burstText,
  size = 150,
}: PixiQuestionDisplayProps) {
  const { type, subject, label } = useMemo(
    () => detectType(gameType, question),
    [gameType, question]
  );

  return (
    <div className="flex items-center justify-center">
      {/* BUG FIX #14: key forces PixiJS to recreate canvas when question changes */}
      <PixiScene
        key={`${gameType}-${subject}`}
        type={type}
        subject={subject}
        label={label}
        width={size}
        height={size}
        animate={true}
        burst={burst}
        burstText={burstText}
      />
    </div>
  );
}
