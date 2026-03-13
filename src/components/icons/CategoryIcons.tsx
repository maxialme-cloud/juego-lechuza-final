// Clean category icons — designed to sit INSIDE a colored bubble
// No background rect needed — just the illustration centered on transparent bg

import React from 'react';

// ── MATH ──────────────────────────────────────────────────────
export function MathIcon({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <text x="20" y="17" textAnchor="middle" fill="white" fontSize="13" fontFamily="Arial Black,sans-serif" fontWeight="900">2+3</text>
      <rect x="8" y="20" width="24" height="2.5" rx="1.2" fill="white" opacity="0.7"/>
      <text x="20" y="34" textAnchor="middle" fill="#FDE68A" fontSize="13" fontFamily="Arial Black,sans-serif" fontWeight="900">=5</text>
    </svg>
  );
}

// ── LETTERS ───────────────────────────────────────────────────
export function LettersIcon({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <text x="14" y="30" textAnchor="middle" fill="white" fontSize="24" fontFamily="Arial Black,sans-serif" fontWeight="900">A</text>
      <text x="29" y="30" textAnchor="middle" fill="#FDE68A" fontSize="20" fontFamily="Arial Black,sans-serif" fontWeight="900">b</text>
    </svg>
  );
}

// ── COLORS ────────────────────────────────────────────────────
export function ColorsIcon({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <circle cx="15" cy="16" r="10" fill="#F87171" stroke="white" strokeWidth="2"/>
      <circle cx="25" cy="16" r="10" fill="#60A5FA" stroke="white" strokeWidth="2" opacity="0.85"/>
      <circle cx="20" cy="25" r="10" fill="#4ADE80" stroke="white" strokeWidth="2" opacity="0.85"/>
    </svg>
  );
}

// ── ANIMALS ───────────────────────────────────────────────────
export function AnimalsIcon({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      {/* Lion face */}
      <circle cx="20" cy="22" r="10" fill="#FCD34D" stroke="#92400E" strokeWidth="1.5"/>
      {/* Mane petals */}
      {[0,45,90,135,180,225,270,315].map((angle, i) => (
        <ellipse key={i} cx={20 + 13 * Math.cos(angle * Math.PI/180)} cy={22 + 13 * Math.sin(angle * Math.PI/180)}
          rx="4" ry="3" fill="#F59E0B" transform={`rotate(${angle} ${20 + 13 * Math.cos(angle * Math.PI/180)} ${22 + 13 * Math.sin(angle * Math.PI/180)})`}/>
      ))}
      <circle cx="20" cy="22" r="10" fill="#FCD34D" stroke="#92400E" strokeWidth="1.5"/>
      <circle cx="16" cy="20" r="3" fill="white" stroke="#92400E" strokeWidth="1"/>
      <circle cx="24" cy="20" r="3" fill="white" stroke="#92400E" strokeWidth="1"/>
      <circle cx="16.5" cy="20.5" r="1.5" fill="#1A1A1A"/>
      <circle cx="24.5" cy="20.5" r="1.5" fill="#1A1A1A"/>
      <ellipse cx="20" cy="25" rx="3" ry="2" fill="#F9A8D4"/>
      <path d="M17 27 Q20 30 23 27" stroke="#92400E" strokeWidth="1.2" fill="none" strokeLinecap="round"/>
    </svg>
  );
}

// ── MEMORY ────────────────────────────────────────────────────
export function MemoryIcon({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <rect x="3" y="10" width="15" height="21" rx="4" fill="white" opacity="0.95" stroke="white" strokeWidth="1"/>
      <rect x="22" y="10" width="15" height="21" rx="4" fill="white" opacity="0.95" stroke="white" strokeWidth="1"/>
      {/* Star on left card */}
      <path d="M10.5 17 L11.8 21 L16 21 L12.7 23.5 L14 27.5 L10.5 25 L7 27.5 L8.3 23.5 L5 21 L9.2 21 Z" fill="#7C3AED"/>
      {/* Star on right card */}
      <path d="M29.5 17 L30.8 21 L35 21 L31.7 23.5 L33 27.5 L29.5 25 L26 27.5 L27.3 23.5 L24 21 L28.2 21 Z" fill="#7C3AED"/>
    </svg>
  );
}

// ── NUMBERS ───────────────────────────────────────────────────
export function NumbersIcon({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <text x="20" y="30" textAnchor="middle" fill="white" fontSize="28" fontFamily="Arial Black,sans-serif" fontWeight="900">7</text>
      <circle cx="33" cy="10" r="5" fill="#FDE68A" opacity="0.9"/>
      <text x="33" y="14" textAnchor="middle" fill="#0E7490" fontSize="7" fontFamily="Arial Black,sans-serif" fontWeight="900">3</text>
    </svg>
  );
}

// ── VOCAB ─────────────────────────────────────────────────────
export function VocabIcon({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <rect x="5" y="7" width="30" height="26" rx="4" fill="white" opacity="0.95"/>
      <rect x="20" y="7" width="2" height="26" fill="#7C3AED" opacity="0.3"/>
      <text x="13" y="27" textAnchor="middle" fill="#7C3AED" fontSize="14" fontFamily="Arial Black,sans-serif" fontWeight="900">A</text>
      <text x="27" y="27" textAnchor="middle" fill="#EC4899" fontSize="12" fontFamily="Arial Black,sans-serif" fontWeight="900">B</text>
    </svg>
  );
}

// ── SHAPES ────────────────────────────────────────────────────
export function ShapesIcon({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <circle cx="13" cy="14" r="8" fill="#FCD34D" stroke="white" strokeWidth="2"/>
      <polygon points="28,5 36,21 20,21" fill="#F87171" stroke="white" strokeWidth="2"/>
      <rect x="10" y="25" width="14" height="12" rx="3" fill="#60A5FA" stroke="white" strokeWidth="2"/>
    </svg>
  );
}

// ── GEOGRAPHY ────────────────────────────────────────────────
export function GeographyIcon({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="20" r="16" fill="#2563EB"/>
      <ellipse cx="20" cy="20" rx="7" ry="16" stroke="white" strokeWidth="1.2" fill="none" opacity="0.5"/>
      <line x1="4" y1="20" x2="36" y2="20" stroke="white" strokeWidth="1.2" opacity="0.5"/>
      <line x1="4" y1="13" x2="36" y2="13" stroke="white" strokeWidth="0.8" opacity="0.3"/>
      <line x1="4" y1="27" x2="36" y2="27" stroke="white" strokeWidth="0.8" opacity="0.3"/>
      <path d="M12 17 Q16 14 19 17 Q17 20 14 19 Z" fill="#4ADE80" opacity="0.9"/>
      <path d="M22 22 Q26 19 29 22 Q27 25 23 24 Z" fill="#4ADE80" opacity="0.9"/>
    </svg>
  );
}

// ── SCIENCE ──────────────────────────────────────────────────
export function ScienceIcon({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="20" r="5" fill="#FDE68A"/>
      <ellipse cx="20" cy="20" rx="17" ry="7" stroke="white" strokeWidth="2" fill="none"/>
      <ellipse cx="20" cy="20" rx="17" ry="7" stroke="white" strokeWidth="2" fill="none" transform="rotate(60 20 20)"/>
      <ellipse cx="20" cy="20" rx="17" ry="7" stroke="white" strokeWidth="2" fill="none" transform="rotate(-60 20 20)"/>
    </svg>
  );
}

// ── FOOD ──────────────────────────────────────────────────────
export function FoodIcon({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <path d="M20 8 C12 8 6 15 8 23 C10 31 15 36 20 36 C25 36 30 31 32 23 C34 15 28 8 20 8Z" fill="#F87171" stroke="#DC2626" strokeWidth="1.5"/>
      <path d="M20 7 L20 2" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M20 2 Q26 0 28 5" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" fill="none"/>
      <ellipse cx="14" cy="18" rx="3.5" ry="7" fill="white" opacity="0.25" transform="rotate(-20 14 18)"/>
    </svg>
  );
}

// ── TIME ──────────────────────────────────────────────────────
export function TimeIcon({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="22" r="14" fill="white" stroke="#92400E" strokeWidth="2"/>
      <line x1="20" y1="22" x2="20" y2="13" stroke="#1E3A8A" strokeWidth="2.5" strokeLinecap="round"/>
      <line x1="20" y1="22" x2="27" y2="26" stroke="#DC2626" strokeWidth="2" strokeLinecap="round"/>
      <circle cx="20" cy="22" r="2" fill="#1E3A8A"/>
      {/* Tick marks */}
      {[0,90,180,270].map((a,i)=>(
        <line key={i} x1={20+11*Math.cos(a*Math.PI/180)} y1={22+11*Math.sin(a*Math.PI/180)}
          x2={20+14*Math.cos(a*Math.PI/180)} y2={22+14*Math.sin(a*Math.PI/180)}
          stroke="#92400E" strokeWidth="1.5" strokeLinecap="round"/>
      ))}
      <rect x="14" y="7" width="12" height="5" rx="2.5" fill="#F59E0B" stroke="#92400E" strokeWidth="1"/>
    </svg>
  );
}

// ── MUSIC ─────────────────────────────────────────────────────
export function MusicIcon({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      {/* Note stem */}
      <line x1="16" y1="30" x2="16" y2="10" stroke="white" strokeWidth="3" strokeLinecap="round"/>
      <line x1="16" y1="10" x2="34" y2="6" stroke="white" strokeWidth="3" strokeLinecap="round"/>
      <line x1="34" y1="6" x2="34" y2="26" stroke="white" strokeWidth="3" strokeLinecap="round"/>
      {/* Note heads */}
      <ellipse cx="13" cy="31" rx="6" ry="4" fill="white" transform="rotate(-15 13 31)"/>
      <ellipse cx="31" cy="27" rx="6" ry="4" fill="white" transform="rotate(-15 31 27)"/>
    </svg>
  );
}

// ── SPORTS ────────────────────────────────────────────────────
export function SportsIcon({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      {/* Soccer ball */}
      <circle cx="20" cy="20" r="16" fill="white" stroke="#374151" strokeWidth="1.5"/>
      <polygon points="20,8 24,14 20,18 16,14" fill="#1F2937"/>
      <polygon points="8,16 13,13 16,18 11,22" fill="#1F2937"/>
      <polygon points="32,16 27,13 24,18 29,22" fill="#1F2937"/>
      <polygon points="10,28 14,23 19,26 16,32" fill="#1F2937"/>
      <polygon points="30,28 26,23 21,26 24,32" fill="#1F2937"/>
    </svg>
  );
}

// ── EMOTIONS ─────────────────────────────────────────────────
export function EmotionsIcon({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <circle cx="20" cy="20" r="15" fill="#FCD34D" stroke="#92400E" strokeWidth="2"/>
      {/* Eyes */}
      <circle cx="14" cy="17" r="2.5" fill="#1C1917"/>
      <circle cx="26" cy="17" r="2.5" fill="#1C1917"/>
      {/* Shine on eyes */}
      <circle cx="15" cy="16" r="1" fill="white"/>
      <circle cx="27" cy="16" r="1" fill="white"/>
      {/* Smile */}
      <path d="M13 25 Q20 32 27 25" stroke="#92400E" strokeWidth="2.5" strokeLinecap="round" fill="none"/>
      {/* Cheeks */}
      <ellipse cx="10" cy="24" rx="4" ry="2.5" fill="#F87171" opacity="0.5"/>
      <ellipse cx="30" cy="24" rx="4" ry="2.5" fill="#F87171" opacity="0.5"/>
    </svg>
  );
}

// ── MASTER GETTER ────────────────────────────────────────────
export function getCategoryIcon(iconKey: string, size = 40): React.ReactElement {
  const map: Record<string, React.ReactElement> = {
    math:      <MathIcon size={size} />,
    letters:   <LettersIcon size={size} />,
    colors:    <ColorsIcon size={size} />,
    animals:   <AnimalsIcon size={size} />,
    memory:    <MemoryIcon size={size} />,
    numbers:   <NumbersIcon size={size} />,
    vocab:     <VocabIcon size={size} />,
    shapes:    <ShapesIcon size={size} />,
    geography: <GeographyIcon size={size} />,
    science:   <ScienceIcon size={size} />,
    food:      <FoodIcon size={size} />,
    time:      <TimeIcon size={size} />,
    music:     <MusicIcon size={size} />,
    sports:    <SportsIcon size={size} />,
    emotions:  <EmotionsIcon size={size} />,
  };
  return map[iconKey] || <MathIcon size={size} />;
}
