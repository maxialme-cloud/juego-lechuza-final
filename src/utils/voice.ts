/**
 * Sistema de voz avanzado y carismático para EduKids
 * Selecciona la mejor voz española disponible,
 * usa variación de pitch/rate para sonar natural y humano,
 * y tiene frases motivadoras variadas.
 */

let bestVoice: SpeechSynthesisVoice | null = null;
let voicesLoaded = false;

// Frases motivadoras variadas para no repetir siempre lo mismo
const CORRECT_PHRASES = [
  '¡Sí! ¡Eso es correcto! ¡Eres brillante!',
  '¡Excelente! ¡Lo sabías perfectamente!',
  '¡Increíble! ¡Eres muy inteligente!',
  '¡Así se hace! ¡Qué listo o lista eres!',
  '¡Fantástico! ¡Respuesta perfecta!',
  '¡Correcto! ¡Sigue así, campeón!',
  '¡Wow! ¡Lo hiciste genial!',
  '¡Bravo! ¡Esa era la respuesta!',
  '¡Muy bien! ¡Sabía que podías!',
  '¡Súper! ¡Eres un crack!',
];

const WRONG_PHRASES_BEFORE = [
  'Tranquilo, la respuesta correcta era: ',
  'No pasa nada, la respuesta era: ',
  'Casi... la respuesta correcta es: ',
  'Buena idea, pero era: ',
  'No te rindas, la respuesta correcta era: ',
  'Seguimos aprendiendo. Era: ',
];

const TIMEOUT_PHRASES = [
  '¡Se acabó el tiempo! Pero mira bien, la respuesta era: ',
  '¡Vaya! Se terminó el tiempo. Era: ',
  'El tiempo voló. La respuesta correcta era: ',
];

const STREAK_PHRASES: Record<number, string> = {
  3:  '¡Tres seguidas! ¡Estás en racha!',
  5:  '¡Cinco correctas seguidas! ¡Eres imparable!',
  7:  '¡Siete seguidas! ¡Eres una máquina!',
  10: '¡Diez correctas seguidas! ¡Absolutamente increíble!',
};

const STARS_PHRASES: Record<number, string> = {
  0: '¡No te rindas! Cada error es una lección. ¡Tú puedes mejorar!',
  1: '¡Conseguiste una estrella! ¡La práctica te hará perfecto!',
  2: '¡Dos estrellas! ¡Lo hiciste muy bien! ¡Sigue así!',
  3: '¡Tres estrellas! ¡Eres absolutamente increíble! ¡Campeón total!',
};

function getRandom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

// Prioridad de voces: buscamos las más naturales y en español
const VOICE_PRIORITY = [
  // Voces premium de alta calidad (Neural / Enhanced)
  'Microsoft Sabina Online (Natural)',
  'Microsoft Helena Online (Natural)',
  'Google español',
  'Google español de Estados Unidos',
  'Microsoft Sabina',
  'Microsoft Helena',
  'Monica',
  'Paulina',
  'Luciana',
  'Mónica',
  'Jorge',
  'Carlos',
  'Andrés',
  'Esperanza',
  'Laura',
  'Alejandro',
];

function loadBestVoice(): Promise<SpeechSynthesisVoice | null> {
  return new Promise((resolve) => {
    if (voicesLoaded && bestVoice) { resolve(bestVoice); return; }

    const tryLoad = () => {
      const voices = window.speechSynthesis.getVoices();
      if (!voices.length) return false;

      // 1. Buscar por nombre prioritario exacto
      for (const name of VOICE_PRIORITY) {
        const v = voices.find(v => v.name.toLowerCase().includes(name.toLowerCase()));
        if (v) { bestVoice = v; voicesLoaded = true; resolve(v); return true; }
      }

      // 2. Buscar cualquier voz en español con "online" o "neural" (mayor calidad)
      const onlineEs = voices.find(v =>
        (v.lang.startsWith('es')) &&
        (v.name.toLowerCase().includes('online') || v.name.toLowerCase().includes('neural') || v.name.toLowerCase().includes('enhanced'))
      );
      if (onlineEs) { bestVoice = onlineEs; voicesLoaded = true; resolve(onlineEs); return true; }

      // 3. Cualquier voz española
      const anyEs = voices.find(v => v.lang.startsWith('es'));
      if (anyEs) { bestVoice = anyEs; voicesLoaded = true; resolve(anyEs); return true; }

      // 4. Fallback: primera voz disponible
      bestVoice = voices[0] || null;
      voicesLoaded = true;
      resolve(bestVoice);
      return true;
    };

    if (!tryLoad()) {
      window.speechSynthesis.onvoiceschanged = () => {
        tryLoad();
      };
      // Timeout fallback
      setTimeout(() => { if (!voicesLoaded) { voicesLoaded = true; resolve(null); } }, 3000);
    }
  });
}

// Inicializar carga de voces tan pronto como sea posible
if (typeof window !== 'undefined' && window.speechSynthesis) {
  loadBestVoice();
}

interface SpeakOptions {
  rate?: number;
  pitch?: number;
  volume?: number;
  delay?: number;
  onStart?: () => void;
  onEnd?: () => void;
}

export function cancelSpeech() {
  if (window.speechSynthesis) {
    window.speechSynthesis.cancel();
  }
}

export async function speak(
  text: string,
  options: SpeakOptions = {},
  setIsSpeaking?: (v: boolean) => void
): Promise<void> {
  if (!window.speechSynthesis) return;

  const {
    rate = 0.92,
    pitch = 1.05,
    volume = 1,
    delay = 0,
    onStart,
    onEnd,
  } = options;

  // Esperar delay si hay
  if (delay > 0) {
    await new Promise(r => setTimeout(r, delay));
  }

  window.speechSynthesis.cancel();

  const voice = bestVoice || await loadBestVoice();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = voice?.lang || 'es-ES';
  utterance.rate = rate;
  utterance.pitch = pitch;
  utterance.volume = volume;

  if (voice) utterance.voice = voice;

  utterance.onstart = () => {
    setIsSpeaking?.(true);
    onStart?.();
  };
  utterance.onend = () => {
    setIsSpeaking?.(false);
    onEnd?.();
  };
  utterance.onerror = (e) => {
    // Ignorar errores de cancelación intencional
    if (e.error !== 'interrupted' && e.error !== 'canceled') {
      console.warn('Speech error:', e.error);
    }
    setIsSpeaking?.(false);
  };

  window.speechSynthesis.speak(utterance);
}

// ============================================================
// Funciones de voz específicas para el juego
// ============================================================

/** Presenta la pregunta con voz cálida y clara */
export function speakQuestion(text: string, setIsSpeaking?: (v: boolean) => void) {
  // Pequeña pausa antes para que suene más natural
  speak(text, { rate: 0.88, pitch: 1.08, volume: 1, delay: 300 }, setIsSpeaking);
}

/** Celebración cuando responde correcto */
export function speakCorrect(streak: number, setIsSpeaking?: (v: boolean) => void) {
  // Si hay racha, mencionar la racha
  const streakPhrase = STREAK_PHRASES[streak];
  const base = getRandom(CORRECT_PHRASES);
  const fullText = streakPhrase ? `${base} ${streakPhrase}` : base;

  speak(fullText, {
    rate: 0.95,
    pitch: 1.2,    // Más agudo = más emocionado
    volume: 1,
    delay: 100,
  }, setIsSpeaking);
}

/** Cuando se equivoca, dice la respuesta correcta con calma */
export function speakWrong(correctAnswer: string, timedOut = false, setIsSpeaking?: (v: boolean) => void) {
  const prefix = timedOut
    ? getRandom(TIMEOUT_PHRASES)
    : getRandom(WRONG_PHRASES_BEFORE);

  speak(`${prefix}${correctAnswer}`, {
    rate: 0.85,     // Más lento para que el niño lo procese bien
    pitch: 0.95,    // Ligeramente más grave = tono tranquilizador
    volume: 1,
    delay: 200,
  }, setIsSpeaking);
}

/** Resultado final del juego */
export function speakResult(stars: number, setIsSpeaking?: (v: boolean) => void) {
  speak(STARS_PHRASES[stars] || STARS_PHRASES[0], {
    rate: 0.90,
    pitch: stars >= 2 ? 1.15 : 1.0,
    volume: 1,
    delay: 800,     // Pausa antes del resultado para que se procese el cambio de pantalla
  }, setIsSpeaking);
}

/** Introducción al juego */
export function speakIntro(gameTitle: string, setIsSpeaking?: (v: boolean) => void) {
  speak(`¡Vamos a jugar ${gameTitle}! Escucha bien la pregunta y elige la respuesta correcta. ¡Tú puedes!`, {
    rate: 0.88,
    pitch: 1.1,
    volume: 1,
    delay: 500,
  }, setIsSpeaking);
}

/** Pista */
export function speakHint(hint: string, setIsSpeaking?: (v: boolean) => void) {
  speak(`Aquí va tu pista: ${hint}`, {
    rate: 0.85,
    pitch: 1.05,
    volume: 1,
  }, setIsSpeaking);
}

/** Alerta de tiempo */
export function speakTimeWarning(setIsSpeaking?: (v: boolean) => void) {
  speak('¡Rápido! ¡Poco tiempo!', {
    rate: 1.05,
    pitch: 1.15,
    volume: 1,
  }, setIsSpeaking);
}

/** Mensaje genérico del sistema */
export function speakSystem(text: string, setIsSpeaking?: (v: boolean) => void) {
  speak(text, { rate: 0.90, pitch: 1.05, volume: 1 }, setIsSpeaking);
}
