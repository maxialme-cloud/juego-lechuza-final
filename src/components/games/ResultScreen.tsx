import { useEffect, useRef } from 'react';
import { GameResult } from '../../types';
import { StarRating } from '../ui/StarRating';
import { CoinDisplay } from '../ui/CoinDisplay';
import { TrophyIcon, RepeatIcon, HomeIcon } from '../icons/GameIcons';

interface ResultScreenProps {
  result: GameResult;
  onPlayAgain: () => void;
  onHome: () => void;
}

const messages = [
  { title: '¡Sigue Intentando!', sub: 'La práctica hace al maestro', color: 'from-slate-600 to-slate-800' },
  { title: '¡Buen Intento!',     sub: '¡Puedes hacerlo mejor!',      color: 'from-blue-600 to-indigo-800' },
  { title: '¡Muy Bien!',         sub: '¡Casi perfecto, sigue así!',   color: 'from-violet-600 to-purple-800' },
  { title: '¡EXCELENTE!',        sub: '¡Eres una estrella!',          color: 'from-amber-500 to-orange-700' },
];

// BUG FIX #23: Confetti component using pure CSS (no PixiJS overhead for result screen)
function Confetti({ active }: { active: boolean }) {
  if (!active) return null;
  const pieces = Array.from({ length: 24 }, (_, i) => i);
  const colors = ['#FCD34D','#F87171','#34D399','#60A5FA','#A78BFA','#FB923C','#F472B6','#4ADE80'];
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden rounded-3xl">
      {pieces.map(i => (
        <div
          key={i}
          className="absolute w-2 h-2 rounded-sm opacity-0"
          style={{
            left: `${5 + (i * 4.1) % 90}%`,
            top: '-8px',
            backgroundColor: colors[i % colors.length],
            animation: `confettiFall ${0.8 + (i % 5) * 0.3}s ease-in ${(i % 7) * 0.1}s forwards`,
            transform: `rotate(${i * 37}deg)`,
          }}
        />
      ))}
      <style>{`
        @keyframes confettiFall {
          0%   { opacity: 1; transform: translateY(0) rotate(0deg) scale(1); }
          100% { opacity: 0; transform: translateY(300px) rotate(720deg) scale(0.5); }
        }
      `}</style>
    </div>
  );
}

// Stars confetti — only for 3 stars
function StarBurst({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!active || !canvasRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    const particles: { x: number; y: number; vx: number; vy: number; color: string; size: number; life: number }[] = [];
    const colors = ['#FCD34D', '#F59E0B', '#FB923C', '#FBBF24', '#FDE68A'];

    for (let i = 0; i < 60; i++) {
      const angle = (Math.random() * Math.PI * 2);
      const speed = 2 + Math.random() * 4;
      particles.push({
        x: canvas.width / 2,
        y: canvas.height / 3,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 3 + Math.random() * 4,
        life: 1,
      });
    }

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = false;
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.15;
        p.life -= 0.018;
        if (p.life > 0) {
          alive = true;
          ctx.globalAlpha = p.life;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      ctx.globalAlpha = 1;
      if (alive) animId = requestAnimationFrame(animate);
    };
    animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, [active]);

  if (!active) return null;
  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      style={{ borderRadius: 'inherit' }}
    />
  );
}

export function ResultScreen({ result, onPlayAgain, onHome }: ResultScreenProps) {
  const msg = messages[Math.min(result.stars, 3)];
  const isGreat = result.stars >= 2;
  const isPerfect = result.stars === 3;

  return (
    <div className="flex flex-col items-center justify-center flex-1 px-5 py-6 text-center gap-5 relative">

      {/* BUG FIX #23: Canvas particle burst for high scores */}
      <StarBurst active={isPerfect} />

      {/* Trophy */}
      <div className="animate-bounce-once relative">
        <div className={`w-28 h-28 rounded-3xl bg-gradient-to-br ${msg.color} border border-white/20 flex items-center justify-center shadow-2xl relative overflow-hidden`}>
          <Confetti active={isGreat} />
          <TrophyIcon size={72} />
        </div>
      </div>

      {/* Title */}
      <div className="animate-slide-up">
        <h2 className="text-white font-fredoka text-3xl drop-shadow-lg">{msg.title}</h2>
        <p className="text-white/60 font-semibold text-sm mt-1">{msg.sub}</p>
      </div>

      {/* Stars */}
      <div className="animate-pop-in flex flex-col items-center gap-2">
        <StarRating stars={result.stars} size="lg" animated />
        <p className="text-white/40 text-xs font-bold">{result.stars} de 3 estrellas</p>
      </div>

      {/* Score Card */}
      <div className="glass rounded-3xl p-5 border border-white/15 w-full max-w-xs animate-slide-up shadow-xl">
        {/* Score */}
        <div className="text-center mb-4 pb-4 border-b border-white/10">
          <p className="text-white/50 text-xs font-bold uppercase tracking-wider">Puntuación Final</p>
          <p className="text-white font-fredoka text-4xl mt-1">{result.score}<span className="text-white/40 text-xl ml-1">pts</span></p>
        </div>

        {/* Rewards */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-amber-400/20 flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 32 32" fill="none">
                  <circle cx="16" cy="15" r="13" fill="url(#rc1)"/>
                  <circle cx="16" cy="15" r="10" fill="url(#rc2)"/>
                  <text x="16" y="20" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="900" fontFamily="serif">$</text>
                  <defs>
                    <linearGradient id="rc1" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse"><stop stopColor="#FCD34D"/><stop offset="1" stopColor="#D97706"/></linearGradient>
                    <radialGradient id="rc2" cx="14" cy="12" r="10" gradientUnits="userSpaceOnUse"><stop stopColor="#FDE68A"/><stop offset="1" stopColor="#F59E0B"/></radialGradient>
                  </defs>
                </svg>
              </div>
              <span className="text-white/60 font-semibold text-sm">Monedas ganadas</span>
            </div>
            <CoinDisplay coins={result.coinsEarned} size="sm" />
          </div>

          <div className="flex justify-between items-center">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-violet-400/20 flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L14.5 9H22L16 13.5L18 20.5L12 16L6 20.5L8 13.5L2 9H9.5L12 2Z" fill="url(#xpStar)"/>
                  <defs><linearGradient id="xpStar" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse"><stop stopColor="#A78BFA"/><stop offset="1" stopColor="#6D28D9"/></linearGradient></defs>
                </svg>
              </div>
              <span className="text-white/60 font-semibold text-sm">Experiencia ganada</span>
            </div>
            <span className="text-violet-300 font-black text-sm">+{result.xpEarned} XP</span>
          </div>

          {/* Stars earned this game */}
          {result.stars > 0 && (
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-amber-300/20 flex items-center justify-center">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                    <path d="M12 2L14.5 9H22L16 13.5L18 20.5L12 16L6 20.5L8 13.5L2 9H9.5L12 2Z" fill="#FCD34D"/>
                  </svg>
                </div>
                <span className="text-white/60 font-semibold text-sm">Estrellas ganadas</span>
              </div>
              <span className="text-amber-300 font-black text-sm">+{result.stars}</span>
            </div>
          )}
        </div>
      </div>

      {/* Buttons */}
      <div className="flex gap-3 w-full max-w-xs animate-slide-up">
        <button
          onClick={onHome}
          className="flex-1 py-3.5 rounded-2xl glass hover:bg-white/20 text-white font-bold text-sm transition-all hover:scale-105 active:scale-95 cursor-pointer border border-white/20 flex items-center justify-center gap-2 shadow"
        >
          <HomeIcon size={18} />
          Inicio
        </button>
        <button
          onClick={onPlayAgain}
          className="flex-1 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-white font-bold text-sm transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-lg shadow-amber-400/30 flex items-center justify-center gap-2"
        >
          <RepeatIcon size={18} />
          Repetir
        </button>
      </div>
    </div>
  );
}
