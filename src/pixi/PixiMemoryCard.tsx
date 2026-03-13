// BUG FIX #1 & #2: Replace PixiJS-per-card with pure SVG
// Previously each card created its own WebGL context (up to 12 simultaneous),
// which exceeds browser limits on mobile. Now uses SVG which is infinitely scalable
// and has zero context limit issues.

interface PixiMemoryCardProps {
  cardKey: string;
  label: string;
  flipped: boolean;
  matched: boolean;
  size: number;
}

const COLOR_HEX: Record<string, string> = {
  red: '#EF4444', blue: '#3B82F6', green: '#22C55E', yellow: '#EAB308',
  purple: '#A855F7', orange: '#F97316', pink: '#EC4899', cyan: '#06B6D4',
  rojo: '#EF4444', azul: '#3B82F6', verde: '#22C55E', amarillo: '#EAB308',
};

function CardBack({ size }: { size: number }) {
  const s = size;
  return (
    <svg width={s} height={s} viewBox="0 0 80 80" fill="none">
      <rect x="2" y="2" width="76" height="76" rx="14" fill="url(#cb1)" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5"/>
      {/* Pattern grid */}
      {[15,27,39,51,63].map((x, xi) =>
        [15,27,39,51,63].map((y, yi) => (
          <circle key={`${xi}-${yi}`} cx={x} cy={y} r="3" fill="rgba(255,255,255,0.06)" />
        ))
      )}
      {/* Center star */}
      <polygon points="40,22 43.5,33 55,33 45.5,40 49,51 40,44 31,51 34.5,40 25,33 36.5,33" fill="rgba(255,255,255,0.10)" />
      <defs>
        <linearGradient id="cb1" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
          <stop stopColor="#4C1D95"/><stop offset="1" stopColor="#1E1B4B"/>
        </linearGradient>
      </defs>
    </svg>
  );
}

function CardFaceSVG({ cardKey, label, matched, size }: { cardKey: string; label: string; matched: boolean; size: number }) {
  const s = size;
  const bg = matched ? '#064E3B' : '#1E1B4B';
  const border = matched ? '#34D399' : '#8B5CF6';

  // Number card
  if (cardKey.startsWith('n') && !isNaN(Number(label))) {
    return (
      <svg width={s} height={s} viewBox="0 0 80 80" fill="none">
        <rect x="2" y="2" width="76" height="76" rx="14" fill={bg} stroke={border} strokeWidth="2"/>
        <circle cx="40" cy="40" r="28" fill="url(#cn1)" stroke="#000" strokeWidth="2.5"/>
        <ellipse cx="32" cy="30" rx="7" ry="4" fill="white" opacity="0.25"/>
        <text x="40" y="50" textAnchor="middle" fill="white" fontSize="30" fontFamily="Fredoka One, sans-serif" fontWeight="900"
          style={{paintOrder:'stroke'}} stroke="#000" strokeWidth="3">{label}</text>
        <defs>
          <radialGradient id="cn1" cx="35" cy="32" r="28" gradientUnits="userSpaceOnUse">
            <stop stopColor="#A78BFA"/><stop offset="1" stopColor="#5B21B6"/>
          </radialGradient>
        </defs>
      </svg>
    );
  }

  // Color card
  const colorHex = COLOR_HEX[cardKey.toLowerCase()];
  if (colorHex) {
    return (
      <svg width={s} height={s} viewBox="0 0 80 80" fill="none">
        <rect x="2" y="2" width="76" height="76" rx="14" fill={bg} stroke={border} strokeWidth="2"/>
        <circle cx="40" cy="36" r="24" fill={colorHex} stroke="#000" strokeWidth="2.5"/>
        <ellipse cx="32" cy="28" rx="7" ry="4" fill="white" opacity="0.35"/>
        <text x="40" y="68" textAnchor="middle" fill="white" fontSize="11" fontFamily="Fredoka One, sans-serif" fontWeight="900">{label}</text>
      </svg>
    );
  }

  // Icon cards
  const icons: Record<string, React.ReactNode> = {
    sun: (
      <>
        {[0,45,90,135,180,225,270,315].map((deg, i) => {
          const rad = (deg * Math.PI) / 180;
          const x1 = 40 + Math.cos(rad) * 18, y1 = 40 + Math.sin(rad) * 18;
          const x2 = 40 + Math.cos(rad) * 30, y2 = 40 + Math.sin(rad) * 30;
          return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#FCD34D" strokeWidth="3.5" strokeLinecap="round"/>;
        })}
        <circle cx="40" cy="40" r="14" fill="url(#sun1)" stroke="#F59E0B" strokeWidth="2.5"/>
        <ellipse cx="34" cy="35" rx="4" ry="2.5" fill="white" opacity="0.4"/>
        <defs><radialGradient id="sun1" cx="36" cy="35" r="14" gradientUnits="userSpaceOnUse"><stop stopColor="#FEF3C7"/><stop offset="1" stopColor="#F59E0B"/></radialGradient></defs>
      </>
    ),
    moon: (
      <>
        <path d="M50 20 A22 22 0 1 1 20 50 A16 16 0 0 0 50 20Z" fill="url(#moon1)" stroke="#7C3AED" strokeWidth="2.5"/>
        <circle cx="54" cy="26" r="3" fill="#FDE68A"/>
        <circle cx="58" cy="36" r="2" fill="#FDE68A"/>
        <circle cx="50" cy="58" r="2.5" fill="#FDE68A"/>
        <defs><linearGradient id="moon1" x1="20" y1="20" x2="60" y2="60" gradientUnits="userSpaceOnUse"><stop stopColor="#C4B5FD"/><stop offset="1" stopColor="#6D28D9"/></linearGradient></defs>
      </>
    ),
    heart: (
      <>
        <path d="M40 62 C40 62 14 46 14 28 C14 20 20 14 28 14 C33 14 37.5 17 40 21 C42.5 17 47 14 52 14 C60 14 66 20 66 28 C66 46 40 62 40 62Z" fill="url(#heart1)" stroke="#000" strokeWidth="2.5"/>
        <ellipse cx="30" cy="26" rx="6" ry="4" fill="white" opacity="0.3"/>
        <defs><linearGradient id="heart1" x1="14" y1="14" x2="66" y2="62" gradientUnits="userSpaceOnUse"><stop stopColor="#FB7185"/><stop offset="1" stopColor="#BE123C"/></linearGradient></defs>
      </>
    ),
    star: (
      <>
        <polygon points="40,12 45.9,28.2 63,28.2 49.5,38.8 54.7,55 40,44.4 25.3,55 30.5,38.8 17,28.2 34.1,28.2" fill="url(#star1)" stroke="#000" strokeWidth="2.5"/>
        <ellipse cx="32" cy="24" rx="5" ry="3" fill="white" opacity="0.35"/>
        <defs><linearGradient id="star1" x1="17" y1="12" x2="63" y2="55" gradientUnits="userSpaceOnUse"><stop stopColor="#FDE68A"/><stop offset="1" stopColor="#D97706"/></linearGradient></defs>
      </>
    ),
    bolt: (
      <>
        <polygon points="46,10 28,44 38,44 34,70 54,36 44,36" fill="url(#bolt1)" stroke="#000" strokeWidth="2"/>
        <defs><linearGradient id="bolt1" x1="28" y1="10" x2="54" y2="70" gradientUnits="userSpaceOnUse"><stop stopColor="#FEF08A"/><stop offset="1" stopColor="#F59E0B"/></linearGradient></defs>
      </>
    ),
    diamond: (
      <>
        <polygon points="40,10 68,40 40,70 12,40" fill="url(#diam1)" stroke="#000" strokeWidth="2.5"/>
        <polygon points="40,10 68,40 40,38 12,40" fill="white" opacity="0.2"/>
        <polygon points="16,36 26,20 28,38" fill="white" opacity="0.3"/>
        <defs><linearGradient id="diam1" x1="12" y1="10" x2="68" y2="70" gradientUnits="userSpaceOnUse"><stop stopColor="#A5F3FC"/><stop offset="1" stopColor="#0891B2"/></linearGradient></defs>
      </>
    ),
    flower: (
      <>
        {[0,60,120,180,240,300].map((deg, i) => {
          const rad = (deg * Math.PI) / 180;
          const cx = 40 + Math.cos(rad) * 17, cy = 40 + Math.sin(rad) * 17;
          const colors = ['#F9A8D4','#FCA5A5','#FDE68A','#BBF7D0','#BAE6FD','#DDD6FE'];
          return <ellipse key={i} cx={cx} cy={cy} rx="10" ry="7" fill={colors[i]} stroke="#000" strokeWidth="1.5" transform={`rotate(${deg} ${cx} ${cy})`}/>;
        })}
        <circle cx="40" cy="40" r="12" fill="url(#fl1)" stroke="#F59E0B" strokeWidth="2"/>
        <defs><radialGradient id="fl1"><stop stopColor="#FEF3C7"/><stop offset="1" stopColor="#FCD34D"/></radialGradient></defs>
      </>
    ),
    shield: (
      <>
        <path d="M40 10 L62 20 L62 42 C62 54 52 64 40 68 C28 64 18 54 18 42 L18 20 Z" fill="url(#sh1)" stroke="#000" strokeWidth="2.5"/>
        <path d="M30 40 L37 48 L52 32" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <defs><linearGradient id="sh1" x1="18" y1="10" x2="62" y2="68" gradientUnits="userSpaceOnUse"><stop stopColor="#6EE7B7"/><stop offset="1" stopColor="#059669"/></linearGradient></defs>
      </>
    ),
  };

  return (
    <svg width={s} height={s} viewBox="0 0 80 80" fill="none">
      <rect x="2" y="2" width="76" height="76" rx="14" fill={bg} stroke={border} strokeWidth="2"/>
      {icons[cardKey] || (
        <>
          <rect x="16" y="16" width="48" height="48" rx="10" fill="url(#def1)" stroke="#000" strokeWidth="2.5"/>
          <text x="40" y="48" textAnchor="middle" fill="white" fontSize="22" fontFamily="Fredoka One, sans-serif" fontWeight="900">{label.charAt(0)}</text>
          <defs><linearGradient id="def1" x1="16" y1="16" x2="64" y2="64" gradientUnits="userSpaceOnUse"><stop stopColor="#7C3AED"/><stop offset="1" stopColor="#4C1D95"/></linearGradient></defs>
        </>
      )}
    </svg>
  );
}

export function PixiMemoryCard({ cardKey, label, flipped, matched, size }: PixiMemoryCardProps) {
  return (
    <div
      className="w-full h-full flex items-center justify-center"
      style={{ width: size, height: size }}
    >
      {flipped || matched
        ? <CardFaceSVG cardKey={cardKey} label={label} matched={matched} size={size} />
        : <CardBack size={size} />
      }
    </div>
  );
}
