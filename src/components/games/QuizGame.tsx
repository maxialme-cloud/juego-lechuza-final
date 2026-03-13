import { useState, useEffect, useCallback, useRef } from 'react';
import { Question, GameType, GameResult } from '../../types';
import { useGame } from '../../context/GameContext';
import { ProgressBar } from '../ui/ProgressBar';
import { ResultScreen } from './ResultScreen';
import { CheckIcon, WrongIcon, SoundIcon, LightbulbIcon } from '../icons/GameIcons';
import { PixiQuestionDisplay } from '../../pixi/PixiQuestionDisplay';

interface QuizGameProps {
  questions: Question[];
  gameType: GameType;
  onResult: (result: GameResult) => void;
  onPlayAgain: () => void;
  onHome: () => void;
  gameTitle?: string;
  isLandscape?: boolean;
}

const QUESTION_TIME = 30;
const FEEDBACK_TIME = 4200;
const TIME_WARN     = 8;

const CORRECT_PHRASES = [
  '¡Sí! ¡Eso es correcto! ¡Eres brillante!',
  '¡Excelente! ¡Lo sabías perfectamente!',
  '¡Increíble! ¡Eres muy inteligente!',
  '¡Así se hace! ¡Qué listo eres!',
  '¡Fantástico! ¡Respuesta perfecta!',
  '¡Correcto! ¡Sigue así, campeón!',
  '¡Wow! ¡Lo hiciste genial!',
  '¡Bravo! ¡Esa era la respuesta!',
  '¡Muy bien! ¡Sabía que podías!',
  '¡Súper! ¡Eres un crack total!',
];

const WRONG_PREFIXES = [
  'Tranquilo, la respuesta correcta era: ',
  'No pasa nada, la respuesta era: ',
  'Casi... la respuesta correcta es: ',
  'No te rindas, era: ',
  'Seguimos aprendiendo. La respuesta era: ',
];

const TIMEOUT_PREFIXES = [
  '¡Se acabó el tiempo! La respuesta era: ',
  '¡Vaya! Se terminó el tiempo. Era: ',
  'El tiempo voló. La respuesta correcta era: ',
];

const STREAK_EXTRAS: Record<number, string> = {
  3:  ' ¡Tres seguidas! ¡Estás en racha!',
  5:  ' ¡Cinco correctas seguidas! ¡Eres imparable!',
  7:  ' ¡Siete seguidas! ¡Eres una máquina!',
  10: ' ¡Diez correctas seguidas! ¡Absolutamente increíble!',
};

const RESULT_PHRASES: Record<number, string> = {
  0: '¡No te rindas! Cada error es una lección. ¡Tú puedes mejorar!',
  1: '¡Conseguiste una estrella! ¡La práctica te hará perfecto!',
  2: '¡Dos estrellas! ¡Lo hiciste muy bien! ¡Sigue así!',
  3: '¡Tres estrellas! ¡Eres absolutamente increíble! ¡Campeón total!',
};

function getRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

const OPTION_STYLES = [
  { gradient: 'from-blue-500 to-blue-700',    shadow: 'shadow-blue-500/40',    hover: 'hover:from-blue-400 hover:to-blue-600'    },
  { gradient: 'from-rose-500 to-pink-700',     shadow: 'shadow-rose-500/40',    hover: 'hover:from-rose-400 hover:to-pink-600'    },
  { gradient: 'from-amber-400 to-orange-600',  shadow: 'shadow-amber-500/40',   hover: 'hover:from-amber-300 hover:to-orange-500' },
  { gradient: 'from-emerald-500 to-teal-700',  shadow: 'shadow-emerald-500/40', hover: 'hover:from-emerald-400 hover:to-teal-600' },
];

const COLOR_VISUAL: Record<string, string> = {
  rojo: '#EF4444', azul: '#3B82F6', verde: '#22C55E', amarillo: '#EAB308',
  morado: '#A855F7', naranja: '#F97316', rosado: '#EC4899', celeste: '#06B6D4',
  blanco: '#F1F5F9', negro: '#1F2937', gris: '#9CA3AF', marron: '#92400E',
  rosa: '#EC4899', violeta: '#7C3AED', turquesa: '#14B8A6',
};

function getColorHex(opt: string): string | null {
  return COLOR_VISUAL[opt.toLowerCase()] ?? null;
}

export function QuizGame({ questions, gameType, onResult, onPlayAgain, onHome, gameTitle, isLandscape = false }: QuizGameProps) {
  const {
    speak, cancelSpeech, addCoins, addXP, addStars,
    incrementStreak, resetStreak, addCorrectAnswer,
    updateGamesPlayed, activePowerups,
  } = useGame();

  const effectiveTime = QUESTION_TIME + (activePowerups.extraTime ? 10 : 0);

  const [shuffled]     = useState(() => questions.length > 0 ? questions : []);
  const [currentIdx,   setCurrentIdx]   = useState(0);
  const [selected,     setSelected]     = useState<number | null>(null);
  const [isCorrect,    setIsCorrect]    = useState<boolean | null>(null);
  const [score,        setScore]        = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [timeLeft,     setTimeLeft]     = useState(effectiveTime);
  const [phase,        setPhase]        = useState<'intro' | 'question' | 'feedback' | 'result'>('intro');
  const [result,       setResult]       = useState<GameResult | null>(null);
  const [showHint,     setShowHint]     = useState(false);
  const [showWrong,    setShowWrong]    = useState(false);
  const [timeWarned,   setTimeWarned]   = useState(false);
  const [streakLocal,  setStreakLocal]  = useState(0);
  const [showConfirm,  setShowConfirm]  = useState(false);

  const scoreRef         = useRef(0);
  const correctCountRef  = useRef(0);
  const finishedRef      = useRef(false);
  const streakLocalRef   = useRef(0);
  const phaseRef         = useRef<'intro' | 'question' | 'feedback' | 'result'>('intro');
  const handledRef       = useRef(false);
  const timeLeftRef      = useRef(effectiveTime);
  const nextQuestionTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const introFiredRef    = useRef(false);

  useEffect(() => { scoreRef.current        = score;        }, [score]);
  useEffect(() => { correctCountRef.current = correctCount; }, [correctCount]);
  useEffect(() => { streakLocalRef.current  = streakLocal;  }, [streakLocal]);
  useEffect(() => { phaseRef.current        = phase;        }, [phase]);
  // BUG FIX: single source of truth for timeLeftRef — timeLeft state syncs it
  useEffect(() => { timeLeftRef.current     = timeLeft;     }, [timeLeft]);

  useEffect(() => {
    return () => {
      if (nextQuestionTimer.current) clearTimeout(nextQuestionTimer.current);
    };
  }, []);

  const currentQ    = shuffled[currentIdx];
  const isColorGame = gameType === 'colors' || gameType === 'color_mixing';

  // ── Intro ──
  useEffect(() => {
    if (phase !== 'intro') return;
    if (introFiredRef.current) return;
    introFiredRef.current = true;
    const title = gameTitle || 'este juego';
    speak(
      `¡Vamos a jugar ${title}! Escucha bien la pregunta y elige la respuesta correcta. ¡Tú puedes!`,
      { rate: 0.88, pitch: 1.1, delay: 300 }
    );
    const t = setTimeout(() => setPhase('question'), 3800);
    return () => clearTimeout(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── Question setup ──
  useEffect(() => {
    if (phase !== 'question') return;
    setTimeLeft(effectiveTime);
    timeLeftRef.current = effectiveTime;
    setSelected(null);
    setIsCorrect(null);
    setShowHint(activePowerups.superHints && !!currentQ?.hint);
    setShowWrong(false);
    setTimeWarned(false);
    handledRef.current = false;
    const timer = setTimeout(() => {
      speak(currentQ.voiceText || currentQ.question, { rate: 0.87, pitch: 1.06 });
    }, 400);
    return () => clearTimeout(timer);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentIdx, phase]);

  // ── Timer ──
  useEffect(() => {
    if (phase !== 'question') return;
    if (timeLeft <= 0) {
      if (!handledRef.current) handleAnswer(-1);
      return;
    }
    if (timeLeft === TIME_WARN && !timeWarned && !handledRef.current) {
      setTimeWarned(true);
      speak('¡Rápido! ¡Poco tiempo!', { rate: 1.0, pitch: 1.2 });
    }
    const t = setTimeout(() => {
      if (phaseRef.current !== 'question') return;
      setTimeLeft(tl => {
        const next = tl - 1;
        timeLeftRef.current = next;
        return next;
      });
    }, 1000);
    return () => clearTimeout(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, phase]);

  // ── Finish ──
  const finishGame = useCallback((finalScore: number, finalCorrect: number) => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    updateGamesPlayed();
    const total       = shuffled.length;
    const stars       = finalCorrect >= total * 0.9 ? 3
      : finalCorrect >= total * 0.6 ? 2
      : finalCorrect >= total * 0.3 ? 1 : 0;
    const baseCoins   = finalCorrect * 5 + stars * 10;
    const coinsEarned = activePowerups.doubleCoins ? baseCoins * 2 : baseCoins;
    const xpEarned    = finalCorrect * 8 + stars * 15;
    addCoins(coinsEarned);
    addXP(xpEarned);
    addStars(stars);
    const r: GameResult = { gameType, score: finalScore, stars, coinsEarned, xpEarned };
    setResult(r);
    onResult(r);
    setPhase('result');
    speak(
      RESULT_PHRASES[stars] ?? RESULT_PHRASES[0],
      { rate: 0.89, pitch: stars >= 2 ? 1.15 : 1.0, delay: 900 }
    );
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shuffled.length, addCoins, addXP, addStars, updateGamesPlayed, gameType, onResult, speak]);

  // ── Handle answer ──
  const handleAnswer = useCallback((optionIdx: number) => {
    if (handledRef.current) return;
    if (phaseRef.current !== 'question') return;
    handledRef.current = true;
    cancelSpeech();
    setSelected(optionIdx);
    const correct = optionIdx === currentQ.correct;
    setIsCorrect(correct);
    setPhase('feedback');
    let newScore   = scoreRef.current;
    let newCorrect = correctCountRef.current;
    if (correct) {
      const timeBonus = Math.floor(timeLeftRef.current / 2);
      const pts       = 10 + timeBonus;
      newScore   += pts;
      newCorrect += 1;
      setScore(newScore);
      setCorrectCount(newCorrect);
      scoreRef.current        = newScore;
      correctCountRef.current = newCorrect;
      addCorrectAnswer();
      incrementStreak();
      const newStreak = streakLocalRef.current + 1;
      setStreakLocal(newStreak);
      streakLocalRef.current = newStreak;
      const base        = getRandom(CORRECT_PHRASES);
      const streakExtra = STREAK_EXTRAS[newStreak] ?? '';
      speak(`${base}${streakExtra}`, { rate: 0.94, pitch: 1.2, delay: 150 });
    } else {
      setShowWrong(true);
      resetStreak();
      setStreakLocal(0);
      streakLocalRef.current = 0;
      const correctAns = currentQ.options[currentQ.correct];
      const prefix     = optionIdx === -1 ? getRandom(TIMEOUT_PREFIXES) : getRandom(WRONG_PREFIXES);
      speak(`${prefix}${correctAns}`, { rate: 0.84, pitch: 0.96, delay: 200 });
    }
    const isLast = currentIdx === shuffled.length - 1;
    if (nextQuestionTimer.current) clearTimeout(nextQuestionTimer.current);
    nextQuestionTimer.current = setTimeout(() => {
      if (finishedRef.current) return;
      if (isLast) {
        finishGame(newScore, newCorrect);
      } else {
        setCurrentIdx(i => i + 1);
        setPhase('question');
      }
    }, FEEDBACK_TIME);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentQ, currentIdx, shuffled.length, finishGame, addCorrectAnswer, incrementStreak, resetStreak, cancelSpeech]);

  // ── Result ──
  if (phase === 'result' && result) {
    return <ResultScreen result={result} onPlayAgain={onPlayAgain} onHome={onHome} />;
  }

  // ── Confirm exit ──
  if (showConfirm) {
    return (
      <div className="min-h-dvh flex flex-col items-center justify-center gap-4 px-5 py-8">
        <div className="glass rounded-3xl p-8 border border-white/20 text-center w-full max-w-sm shadow-2xl">
          <div className="w-20 h-20 rounded-2xl bg-red-500/20 border border-red-400/30 flex items-center justify-center mx-auto mb-5">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
              <path d="M12 9V13M12 17H12.01" stroke="#F87171" strokeWidth="2.5" strokeLinecap="round"/>
              <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" stroke="#F87171" strokeWidth="2" fill="none"/>
            </svg>
          </div>
          <h2 className="text-white font-fredoka text-2xl mb-2">¿Salir del juego?</h2>
          <p className="text-white/50 text-base mb-6">Perderás tu progreso en esta partida</p>
          <div className="flex gap-3">
            <button
              onClick={() => setShowConfirm(false)}
              className="flex-1 py-4 rounded-2xl glass border border-white/20 text-white font-bold text-base hover:bg-white/15 transition-all cursor-pointer"
            >
              Seguir jugando
            </button>
            <button
              onClick={onHome}
              className="flex-1 py-4 rounded-2xl bg-red-500/80 border border-red-400/50 text-white font-bold text-base hover:bg-red-500 transition-all cursor-pointer"
            >
              Salir
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ── Intro ──
  if (phase === 'intro') {
    return (
      <div className="min-h-dvh flex flex-col items-center justify-center gap-6 px-5 py-8">
        <div className="glass rounded-3xl p-7 border border-white/20 text-center w-full max-w-sm shadow-2xl">
          <div className="flex justify-center mb-5">
            <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-violet-400 to-purple-600 flex items-center justify-center shadow-xl border-2 border-white/30 animate-bounce-once">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="24" r="22" fill="url(#ig1)" stroke="white" strokeWidth="2"/>
                <path d="M18 24l6 6 10-12" stroke="white" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
                <defs>
                  <linearGradient id="ig1" x1="0" y1="0" x2="48" y2="48">
                    <stop stopColor="#a78bfa"/><stop offset="1" stopColor="#7c3aed"/>
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
          <h2 className="text-white font-fredoka text-2xl font-bold mb-2">{gameTitle}</h2>
          <p className="text-white/60 text-sm mb-5">Escucha la pregunta y elige la respuesta correcta</p>
          <div className="flex justify-center gap-2 flex-wrap mb-4">
            {Array.from({ length: shuffled.length }).map((_, n) => (
              <div key={n} className="w-10 h-10 rounded-full bg-white/10 border-2 border-white/20 flex items-center justify-center text-white/60 text-sm font-bold">
                {n + 1}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center gap-2 mt-3">
            <div className="w-2.5 h-2.5 bg-violet-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
            <div className="w-2.5 h-2.5 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
            <div className="w-2.5 h-2.5 bg-indigo-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
          </div>
          <p className="text-white/40 text-sm mt-2">Preparando el juego...</p>
        </div>
      </div>
    );
  }

  // ── Quiz UI ──
  const timerPct    = (timeLeft / effectiveTime) * 100;
  const timerColor  = timeLeft > 12
    ? 'bg-gradient-to-r from-emerald-400 to-teal-500'
    : timeLeft > TIME_WARN
      ? 'bg-gradient-to-r from-amber-400 to-yellow-500'
      : 'bg-gradient-to-r from-red-400 to-red-600';
  const timerDanger = timeLeft <= TIME_WARN;

  return (
    <div className={`min-h-dvh flex flex-col px-4 py-3 gap-3 pb-safe ${isLandscape ? 'landscape-quiz' : ''}`}>

      {/* ── Top Bar ── */}
      <div className="flex items-center gap-2">
        <button
          onClick={() => setShowConfirm(true)}
          className="w-11 h-11 rounded-2xl glass border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/15 transition-all cursor-pointer flex-shrink-0"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M19 12H5M12 19L5 12L12 5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>

        <div className="glass rounded-2xl px-3 py-2 border border-white/15 flex items-center gap-1 flex-shrink-0">
          <span className="text-white/50 text-sm font-bold">P</span>
          <span className="text-white font-black text-lg leading-none">{currentIdx + 1}</span>
          <span className="text-white/30 text-sm">/{shuffled.length}</span>
        </div>

        <div className="flex-1">
          <ProgressBar
            value={currentIdx + 1}
            max={shuffled.length}
            color="bg-gradient-to-r from-violet-400 to-purple-500"
            height="h-3"
            glow
          />
        </div>

        {/* Timer */}
        <div className={`
          glass rounded-2xl px-3 py-2 border flex items-center gap-1.5 font-black text-base min-w-[64px] justify-center flex-shrink-0
          ${timerDanger ? 'border-red-400/50 animate-pulse text-red-300' : 'border-white/15 text-white'}
        `}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="13" r="9" stroke="currentColor" strokeWidth="2.5"/>
            <path d="M12 8V13L15 16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
            <path d="M10 2H14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/>
          </svg>
          {timeLeft}s
        </div>
      </div>

      {/* Timer bar */}
      <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
        <div
          className={`h-full ${timerColor} rounded-full transition-all duration-1000 ease-linear`}
          style={{ width: `${timerPct}%` }}
        />
      </div>

      {/* Score / Streak row */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 glass rounded-xl px-3 py-2 border border-white/15">
          <CheckIcon size={14} />
          <span className="text-white font-black text-sm">
            {correctCount}<span className="text-white/40">/{shuffled.length}</span>
          </span>
        </div>

        {streakLocal >= 2 && (
          <div className="flex items-center gap-1.5 glass rounded-xl px-3 py-2 border border-orange-400/30 animate-pop-in">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path d="M12 2C12 2 8 8 8 13C8 15.8 9.8 18 12 18C14.2 18 16 15.8 16 13C16 8 12 2 12 2Z" fill="#FB923C"/>
            </svg>
            <span className="text-orange-300 font-black text-sm">{streakLocal}x</span>
          </div>
        )}

        <div className="flex items-center gap-1.5 glass rounded-xl px-3 py-2 border border-white/15">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L14.5 9H22L16 13.5L18 20.5L12 16L6 20.5L8 13.5L2 9H9.5L12 2Z" fill="#FCD34D"/>
          </svg>
          <span className="text-amber-300 font-black text-sm">{score}<span className="text-white/40 text-xs">pts</span></span>
        </div>
      </div>

      {/* ── Question Card ── */}
      <div className={`
        glass rounded-3xl px-4 py-4 border border-white/15
        text-center flex flex-col items-center justify-center gap-3
        relative overflow-hidden shadow-xl
        transition-all duration-300
        ${showWrong ? 'animate-shake border-red-400/50' : ''}
        ${isCorrect === true ? 'border-emerald-400/50' : ''}
      `}>
        {isCorrect === true  && <div className="absolute inset-0 bg-emerald-400/5 rounded-3xl pointer-events-none" />}
        {isCorrect === false && <div className="absolute inset-0 bg-red-400/5 rounded-3xl pointer-events-none" />}

        {/* Feedback icon */}
        {phase === 'feedback' && (
          <div className="absolute top-3 right-3 animate-pop-in z-10">
            {isCorrect ? <CheckIcon size={28} /> : <WrongIcon size={28} />}
          </div>
        )}

        {/* Illustration — smaller in landscape to save vertical space */}
        <div className="relative flex items-center justify-center">
          <PixiQuestionDisplay
            gameType={gameType}
            question={currentQ.question}
            burst={phase === 'feedback' && isCorrect === true}
            burstText={phase === 'feedback' && isCorrect === true
              ? `+${10 + Math.floor(timeLeftRef.current / 2)}`
              : undefined}
            size={isLandscape ? 110 : 160}
          />
        </div>

        <h3 className="text-white font-fredoka text-xl leading-tight drop-shadow px-2">
          {currentQ.question}
        </h3>

        {/* Correct answer on wrong */}
        {phase === 'feedback' && isCorrect === false && (
          <div className="glass border border-emerald-400/40 rounded-2xl px-4 py-2.5 animate-pop-in w-full max-w-xs">
            <p className="text-white/50 text-xs mb-1">La respuesta correcta era:</p>
            <p className="text-emerald-300 text-lg font-bold font-fredoka">
              {currentQ.options[currentQ.correct]}
            </p>
          </div>
        )}

        {/* Hint */}
        {showHint && currentQ.hint && (
          <div className="glass border border-amber-400/30 rounded-2xl px-4 py-2.5 animate-pop-in w-full max-w-xs">
            <p className="text-white/50 text-xs mb-1">Pista:</p>
            <p className="text-amber-300 text-sm font-bold">{currentQ.hint}</p>
          </div>
        )}

        {/* Action buttons */}
        {phase === 'question' && (
          <div className="flex gap-2 flex-wrap justify-center">
            <button
              onClick={() => speak(currentQ.voiceText || currentQ.question, { rate: 0.87, pitch: 1.06 })}
              className="flex items-center gap-1.5 text-white/70 hover:text-white text-sm font-bold glass hover:bg-white/20 rounded-xl px-4 py-2.5 transition-all cursor-pointer border border-white/15"
            >
              <SoundIcon size={16} />
              Escuchar
            </button>
            {currentQ.hint && !showHint && (
              <button
                onClick={() => {
                  setShowHint(true);
                  speak(`Aquí va tu pista: ${currentQ.hint}`, { rate: 0.84, pitch: 1.04 });
                }}
                className="flex items-center gap-1.5 text-amber-300/80 hover:text-amber-300 text-sm font-bold glass hover:bg-amber-400/10 rounded-xl px-4 py-2.5 transition-all cursor-pointer border border-amber-400/20"
              >
                <LightbulbIcon size={16} />
                Pista
              </button>
            )}
          </div>
        )}
      </div>

      {/* ── Answer Options ── */}
      <div className="grid grid-cols-2 gap-3 pb-4 pb-safe">
        {currentQ.options.map((opt, i) => {
          const style    = OPTION_STYLES[i % 4];
          const colorHex = isColorGame ? getColorHex(opt) : null;
          let extraClass = '';
          let stateIcon: React.ReactNode = null;

          if (phase === 'feedback') {
            if (i === currentQ.correct) {
              extraClass = 'ring-2 ring-emerald-300 ring-offset-1 ring-offset-transparent scale-[1.03]';
              stateIcon  = <CheckIcon size={20} />;
            } else if (i === selected && !isCorrect) {
              extraClass = 'ring-2 ring-red-400 opacity-60 scale-95';
              stateIcon  = <WrongIcon size={20} />;
            } else {
              extraClass = 'opacity-25 scale-95';
            }
          }

          return (
            <button
              key={i}
              onClick={() => handleAnswer(i)}
              disabled={phase !== 'question'}
              className={`
                relative
                ${colorHex ? '' : `bg-gradient-to-br ${style.gradient}`}
                ${phase === 'question' && !colorHex ? style.hover : ''}
                rounded-3xl py-5 px-3 text-white font-bold text-base
                min-h-[64px]
                ${phase === 'question' ? 'hover:scale-105 active:scale-95' : ''}
                transition-all duration-150
                shadow-xl ${colorHex ? 'shadow-black/30' : style.shadow}
                cursor-pointer disabled:cursor-default
                border border-white/20
                overflow-hidden
                ${extraClass}
              `}
              style={colorHex ? { backgroundColor: colorHex } : undefined}
            >
              {!colorHex && (
                <div className="absolute inset-0 opacity-20 pointer-events-none"
                  style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.3) 0%, transparent 50%)' }} />
              )}
              <div className="absolute top-0 left-0 right-0 h-px bg-white/40 rounded-t-3xl" />
              <div className="relative z-10 flex items-center justify-center gap-2 flex-col">
                {stateIcon}
                {colorHex && (
                  <div className="w-10 h-10 rounded-full border-2 border-white/60 shadow-inner mb-1"
                    style={{ backgroundColor: colorHex, filter: 'brightness(1.2)' }} />
                )}
                <span className="drop-shadow leading-tight text-center text-base">{opt}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
