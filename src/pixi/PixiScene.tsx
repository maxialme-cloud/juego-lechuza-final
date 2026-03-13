import { useEffect, useRef, useState } from 'react';
import * as PIXI from 'pixi.js';
import { ANIMAL_DRAWERS } from './CartoonCharacters';
import { SHAPE_DRAWERS } from './CartoonShapesPixi';
import { spawnParticles, spawnScoreText } from './PixiEngine';

interface PixiSceneProps {
  type: 'animal' | 'shape' | 'number' | 'color' | 'generic';
  subject: string;
  label?: string;
  width?: number;
  height?: number;
  animate?: boolean;
  onReady?: () => void;
  burst?: boolean;
  burstText?: string;
}

// ── Draw generic number ──────────────────────────────────────────────────────
function drawNumber(container: PIXI.Container, value: string, cx: number, cy: number, scale: number) {
  const g = new PIXI.Graphics();
  g.circle(cx, cy, 42 * scale);
  g.fill({ color: 0x7C3AED });
  g.stroke({ color: 0x000000, width: 3.5 * scale });
  g.ellipse(cx - 14 * scale, cy - 15 * scale, 10 * scale, 7 * scale);
  g.fill({ color: 0xFFFFFF, alpha: 0.35 });
  g.ellipse(cx + 4 * scale, cy + 48 * scale, 32 * scale, 7 * scale);
  g.fill({ color: 0x000000, alpha: 0.18 });
  container.addChild(g);

  const fontSize = value.length > 6 ? 14 * scale
    : value.length > 4 ? 18 * scale
    : value.length > 2 ? 26 * scale
    : 36 * scale;
  const text = new PIXI.Text({
    text: value,
    style: {
      fontFamily: 'Fredoka One, sans-serif',
      fontSize,
      fill: '#FFFFFF',
      stroke: { color: '#000000', width: 3 },
      fontWeight: 'bold',
      wordWrap: true,
      wordWrapWidth: 72 * scale,
      align: 'center',
    }
  });
  text.anchor.set(0.5);
  text.x = cx;
  text.y = cy + 2 * scale;
  container.addChild(text);
}

// ── Draw color swatch ────────────────────────────────────────────────────────
function drawColorSwatch(container: PIXI.Container, colorStr: string, label: string, cx: number, cy: number, scale: number) {
  const hex = parseInt(colorStr.replace('#', ''), 16);
  const g = new PIXI.Graphics();
  g.ellipse(cx + 5 * scale, cy + 47 * scale, 36 * scale, 7 * scale);
  g.fill({ color: 0x000000, alpha: 0.2 });
  g.circle(cx, cy, 42 * scale);
  g.fill({ color: isNaN(hex) ? 0xFF6B9D : hex });
  g.stroke({ color: 0x000000, width: 3.5 * scale });
  g.ellipse(cx - 14 * scale, cy - 16 * scale, 11 * scale, 7 * scale);
  g.fill({ color: 0xFFFFFF, alpha: 0.4 });
  container.addChild(g);

  const text = new PIXI.Text({
    text: label || colorStr,
    style: {
      fontFamily: 'Fredoka One, sans-serif',
      fontSize: 12 * scale,
      fill: '#FFFFFF',
      stroke: { color: '#000000', width: 3 },
      fontWeight: 'bold',
    }
  });
  text.anchor.set(0.5);
  text.x = cx;
  text.y = cy + 30 * scale;
  container.addChild(text);
}

// ── Draw generic fallback ────────────────────────────────────────────────────
function drawGeneric(container: PIXI.Container, label: string, cx: number, cy: number, scale: number) {
  const g = new PIXI.Graphics();
  g.roundRect(cx - 45 * scale, cy - 32 * scale, 90 * scale, 64 * scale, 14 * scale);
  g.fill({ color: 0x5B21B6 });
  g.stroke({ color: 0x000000, width: 3 * scale });
  g.ellipse(cx - 16 * scale, cy - 16 * scale, 10 * scale, 7 * scale);
  g.fill({ color: 0xFFFFFF, alpha: 0.25 });
  container.addChild(g);

  const displayLabel = label.length > 6 ? label.slice(0, 6) : label;
  const text = new PIXI.Text({
    text: displayLabel,
    style: {
      fontFamily: 'Fredoka One, sans-serif',
      fontSize: Math.max(14, 26 - displayLabel.length * 2) * scale,
      fill: '#FFFFFF',
      stroke: { color: '#000000', width: 3 },
      fontWeight: 'bold',
      wordWrap: true,
      wordWrapWidth: 80 * scale,
      align: 'center',
    }
  });
  text.anchor.set(0.5);
  text.x = cx;
  text.y = cy;
  container.addChild(text);
}

// ── Floating animation ticker ────────────────────────────────────────────────
function addFloatAnimation(obj: PIXI.Container, baseY: number, amplitude = 6, speed = 0.04) {
  let t = Math.random() * Math.PI * 2;
  const ticker = (delta: PIXI.Ticker) => {
    t += speed * delta.deltaTime;
    obj.y = baseY + Math.sin(t) * amplitude;
    obj.rotation = Math.sin(t * 0.7) * 0.04;
  };
  PIXI.Ticker.shared.add(ticker);
  return ticker;
}

// ── Main React component ─────────────────────────────────────────────────────
export function PixiScene({
  type, subject, label = '',
  width = 180, height = 160,
  animate = true, onReady,
  burst = false, burstText,
}: PixiSceneProps) {
  const canvasRef  = useRef<HTMLCanvasElement>(null);
  const appRef     = useRef<PIXI.Application | null>(null);
  const tickerRef  = useRef<((d: PIXI.Ticker) => void) | null>(null);
  const [ready, setReady]     = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    if (!canvasRef.current) return;
    let destroyed = false;

    const init = async () => {
      try {
        const canvas = canvasRef.current!;
        const app = new PIXI.Application();
        await app.init({
          canvas,
          width,
          height,
          backgroundAlpha: 0,
          antialias: true,
          resolution: Math.min(window.devicePixelRatio || 1, 2),
          autoDensity: true,
        });

        if (destroyed) { app.destroy(false); return; }
        appRef.current = app;

        const cx    = width / 2;
        const cy    = height / 2;
        const scale = Math.min(width, height) / 200;

        const charContainer = new PIXI.Container();
        app.stage.addChild(charContainer);

        const key = subject.toLowerCase().trim();

        if (type === 'animal' && ANIMAL_DRAWERS[key]) {
          ANIMAL_DRAWERS[key](charContainer, cx, cy - 8, scale);
        } else if (type === 'shape' && SHAPE_DRAWERS[key]) {
          SHAPE_DRAWERS[key](charContainer, cx, cy, scale);
        } else if (type === 'number') {
          drawNumber(charContainer, subject, cx, cy, scale);
        } else if (type === 'color') {
          drawColorSwatch(charContainer, subject, label, cx, cy, scale);
        } else {
          const lkey = (label || subject).toLowerCase().trim();
          if (ANIMAL_DRAWERS[lkey]) {
            ANIMAL_DRAWERS[lkey](charContainer, cx, cy - 8, scale);
          } else if (SHAPE_DRAWERS[lkey]) {
            SHAPE_DRAWERS[lkey](charContainer, cx, cy, scale);
          } else {
            drawGeneric(charContainer, label || subject, cx, cy, scale);
          }
        }

        if (animate) {
          const baseY = charContainer.y;
          tickerRef.current = addFloatAnimation(charContainer, baseY, 5 * scale, 0.035);
        }

        setReady(true);
        onReady?.();
      } catch (err) {
        console.warn('PixiJS init error:', err);
        setHasError(true);
      }
    };

    init();

    return () => {
      destroyed = true;
      if (tickerRef.current) {
        PIXI.Ticker.shared.remove(tickerRef.current);
        tickerRef.current = null;
      }
      if (appRef.current) {
        try {
          appRef.current.destroy(false, { children: true });
        } catch { /* ignore cleanup errors */ }
        appRef.current = null;
      }
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type, subject, width, height]);

  // Burst effect
  useEffect(() => {
    if (!burst || !appRef.current) return;
    try {
      spawnParticles(appRef.current.stage, width / 2, height / 2);
      if (burstText) {
        spawnScoreText(appRef.current.stage, width / 2, height / 2 - 30, burstText, '#FFD700');
      }
    } catch (e) {
      console.warn('Particle burst error:', e);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [burst, burstText]);

  // Fallback if WebGL fails
  if (hasError) {
    return (
      <div
        style={{ width: `${width}px`, height: `${height}px` }}
        className="flex items-center justify-center rounded-2xl bg-violet-600/30 border border-violet-400/30"
      >
        <span className="text-white font-fredoka text-2xl">{label || subject}</span>
      </div>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      style={{
        width:      `${width}px`,
        height:     `${height}px`,
        opacity:    ready ? 1 : 0,
        transition: 'opacity 0.3s ease',
        display:    'block',
      }}
    />
  );
}
