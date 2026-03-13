import * as PIXI from 'pixi.js';

// ── Singleton PixiJS Application ──────────────────────────────────────────────
let app: PIXI.Application | null = null;

export async function createPixiApp(canvas: HTMLCanvasElement): Promise<PIXI.Application> {
  if (app) {
    app.destroy(false, { children: true });
    app = null;
  }
  app = new PIXI.Application();
  await app.init({
    canvas,
    width: canvas.clientWidth || 400,
    height: canvas.clientHeight || 300,
    backgroundAlpha: 0,
    antialias: true,
    resolution: window.devicePixelRatio || 1,
    autoDensity: true,
  });
  return app;
}

export function destroyPixiApp() {
  if (app) {
    app.destroy(false, { children: true });
    app = null;
  }
}

export function getPixiApp(): PIXI.Application | null {
  return app;
}

// ── Utility: draw rounded rect ────────────────────────────────────────────────
export function roundedRect(
  g: PIXI.Graphics,
  x: number, y: number, w: number, h: number,
  r: number,
  fill: number, fillAlpha = 1,
  stroke?: number, strokeWidth = 3, strokeAlpha = 1
) {
  g.roundRect(x, y, w, h, r);
  g.fill({ color: fill, alpha: fillAlpha });
  if (stroke !== undefined) {
    g.stroke({ color: stroke, width: strokeWidth, alpha: strokeAlpha });
  }
}

// ── Particle burst ────────────────────────────────────────────────────────────
export function spawnParticles(
  stage: PIXI.Container,
  x: number, y: number,
  colors: number[] = [0xFFD700, 0xFF6B9D, 0x7C3AED, 0x34D399, 0xFF7700],
  count = 20
) {
  for (let i = 0; i < count; i++) {
    const g = new PIXI.Graphics();
    const color = colors[Math.floor(Math.random() * colors.length)];
    const size = 4 + Math.random() * 8;
    const shape = Math.random();
    if (shape < 0.33) {
      g.circle(0, 0, size);
    } else if (shape < 0.66) {
      g.rect(-size / 2, -size / 2, size, size);
    } else {
      // star
      const pts: number[] = [];
      for (let s = 0; s < 5; s++) {
        const outerA = (s * Math.PI * 2) / 5 - Math.PI / 2;
        const innerA = outerA + Math.PI / 5;
        pts.push(Math.cos(outerA) * size, Math.sin(outerA) * size);
        pts.push(Math.cos(innerA) * size * 0.4, Math.sin(innerA) * size * 0.4);
      }
      g.poly(pts);
    }
    g.fill({ color });
    g.stroke({ color: 0x000000, width: 1.5, alpha: 0.4 });
    g.x = x;
    g.y = y;
    stage.addChild(g);

    const angle = Math.random() * Math.PI * 2;
    const speed = 3 + Math.random() * 7;
    const vx = Math.cos(angle) * speed;
    const vy = Math.sin(angle) * speed - 4;
    let vy2 = vy;
    let life = 1;
    const decay = 0.015 + Math.random() * 0.02;
    const gravity = 0.25;
    const rot = (Math.random() - 0.5) * 0.3;

    const ticker = (delta: PIXI.Ticker) => {
      g.x += vx * delta.deltaTime;
      vy2 += gravity * delta.deltaTime;
      g.y += vy2 * delta.deltaTime;
      g.rotation += rot * delta.deltaTime;
      life -= decay * delta.deltaTime;
      g.alpha = Math.max(0, life);
      if (life <= 0) {
        stage.removeChild(g);
        g.destroy();
        PIXI.Ticker.shared.remove(ticker);
      }
    };
    PIXI.Ticker.shared.add(ticker);
  }
}

// ── Floating score text ───────────────────────────────────────────────────────
export function spawnScoreText(
  stage: PIXI.Container,
  x: number, y: number,
  text: string,
  color = '#FFD700'
) {
  const t = new PIXI.Text({
    text,
    style: {
      fontFamily: 'Fredoka One, sans-serif',
      fontSize: 28,
      fill: color,
      stroke: { color: '#000000', width: 4 },
      fontWeight: 'bold',
    }
  });
  t.anchor.set(0.5);
  t.x = x;
  t.y = y;
  t.alpha = 0;
  t.scale.set(0.3);
  stage.addChild(t);

  let age = 0;
  const ticker = (delta: PIXI.Ticker) => {
    age += delta.deltaTime;
    if (age < 10) {
      t.alpha = age / 10;
      t.scale.set(0.3 + (age / 10) * 0.9);
    } else {
      t.y -= 1.5 * delta.deltaTime;
      t.alpha = Math.max(0, 1 - (age - 10) / 40);
    }
    if (age > 50) {
      stage.removeChild(t);
      t.destroy();
      PIXI.Ticker.shared.remove(ticker);
    }
  };
  PIXI.Ticker.shared.add(ticker);
}
