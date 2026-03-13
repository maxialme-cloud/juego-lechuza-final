import * as PIXI from 'pixi.js';

// ── Cartoon Shapes rendered with PixiJS ───────────────────────────────────────

function drawFace(g: PIXI.Graphics, cx: number, cy: number, scale: number) {
  // Eyes
  g.circle(cx - 8 * scale, cy, 4 * scale);
  g.fill({ color: 0x1F2937 });
  g.circle(cx - 7 * scale, cy - 1 * scale, 1.5 * scale);
  g.fill({ color: 0xFFFFFF });

  g.circle(cx + 8 * scale, cy, 4 * scale);
  g.fill({ color: 0x1F2937 });
  g.circle(cx + 9 * scale, cy - 1 * scale, 1.5 * scale);
  g.fill({ color: 0xFFFFFF });

  // Smile
  g.moveTo(cx - 7 * scale, cy + 6 * scale);
  g.bezierCurveTo(cx - 7 * scale, cy + 12 * scale, cx + 7 * scale, cy + 12 * scale, cx + 7 * scale, cy + 6 * scale);
  g.stroke({ color: 0x1F2937, width: 2 * scale, cap: 'round' });

  // Cheeks
  g.ellipse(cx - 14 * scale, cy + 5 * scale, 6 * scale, 4 * scale);
  g.fill({ color: 0xFF9EB5, alpha: 0.55 });
  g.ellipse(cx + 14 * scale, cy + 5 * scale, 6 * scale, 4 * scale);
  g.fill({ color: 0xFF9EB5, alpha: 0.55 });
}

export function drawCartoonCircle(container: PIXI.Container, cx = 0, cy = 0, scale = 1) {
  const g = new PIXI.Graphics();
  const r = 42 * scale;
  // Shadow
  g.ellipse(cx + 4 * scale, cy + r + 6 * scale, r * 0.85, 8 * scale);
  g.fill({ color: 0x000000, alpha: 0.2 });
  // Main circle
  g.circle(cx, cy, r);
  g.fill({ color: 0xFF6B9D });
  g.stroke({ color: 0x000000, width: 3.5 * scale });
  // Shine
  g.ellipse(cx - 14 * scale, cy - 16 * scale, 10 * scale, 7 * scale);
  g.fill({ color: 0xFFFFFF, alpha: 0.45 });
  // Face
  drawFace(g, cx, cy + 6 * scale, scale);
  container.addChild(g);
  return g;
}

export function drawCartoonTriangle(container: PIXI.Container, cx = 0, cy = 0, scale = 1) {
  const g = new PIXI.Graphics();
  const h = 75 * scale;
  const w = 86 * scale;
  // Shadow
  g.ellipse(cx, cy + h / 2 + 6 * scale, w * 0.4, 7 * scale);
  g.fill({ color: 0x000000, alpha: 0.2 });
  // Main triangle
  g.poly([cx, cy - h / 2, cx - w / 2, cy + h / 2, cx + w / 2, cy + h / 2]);
  g.fill({ color: 0xFBBF24 });
  g.stroke({ color: 0x000000, width: 3.5 * scale });
  // Side face (3D effect)
  g.poly([cx + w / 2, cy + h / 2, cx + w / 2 + 8 * scale, cy + h / 2 + 6 * scale, cx + 8 * scale, cy - h / 2 + 8 * scale, cx, cy - h / 2]);
  g.fill({ color: 0xD97706, alpha: 0.5 });
  // Shine
  g.poly([cx, cy - h / 2 + 5 * scale, cx - 10 * scale, cy - h / 4, cx - 5 * scale, cy - h / 4]);
  g.fill({ color: 0xFFFFFF, alpha: 0.3 });
  // Face
  drawFace(g, cx, cy + 12 * scale, scale * 0.85);
  container.addChild(g);
  return g;
}

export function drawCartoonSquare(container: PIXI.Container, cx = 0, cy = 0, scale = 1) {
  const g = new PIXI.Graphics();
  const s = 75 * scale;
  // Shadow
  g.ellipse(cx + 5 * scale, cy + s / 2 + 8 * scale, s * 0.45, 7 * scale);
  g.fill({ color: 0x000000, alpha: 0.2 });
  // 3D bottom face
  g.poly([
    cx - s / 2, cy + s / 2,
    cx - s / 2 + 8 * scale, cy + s / 2 + 7 * scale,
    cx + s / 2 + 8 * scale, cy + s / 2 + 7 * scale,
    cx + s / 2, cy + s / 2,
  ]);
  g.fill({ color: 0x1D4ED8, alpha: 0.5 });
  // 3D right face
  g.poly([
    cx + s / 2, cy - s / 2,
    cx + s / 2 + 8 * scale, cy - s / 2 + 7 * scale,
    cx + s / 2 + 8 * scale, cy + s / 2 + 7 * scale,
    cx + s / 2, cy + s / 2,
  ]);
  g.fill({ color: 0x1E40AF, alpha: 0.5 });
  // Main face
  g.roundRect(cx - s / 2, cy - s / 2, s, s, 8 * scale);
  g.fill({ color: 0x3B82F6 });
  g.stroke({ color: 0x000000, width: 3.5 * scale });
  // Shine
  g.roundRect(cx - s / 2 + 6 * scale, cy - s / 2 + 6 * scale, s * 0.35, s * 0.2, 4 * scale);
  g.fill({ color: 0xFFFFFF, alpha: 0.35 });
  drawFace(g, cx, cy + 4 * scale, scale);
  container.addChild(g);
  return g;
}

export function drawCartoonStar(container: PIXI.Container, cx = 0, cy = 0, scale = 1) {
  const g = new PIXI.Graphics();
  const outerR = 45 * scale;
  const innerR = 18 * scale;
  const pts: number[] = [];
  for (let i = 0; i < 5; i++) {
    const outerA = (i * Math.PI * 2) / 5 - Math.PI / 2;
    const innerA = outerA + Math.PI / 5;
    pts.push(
      cx + Math.cos(outerA) * outerR, cy + Math.sin(outerA) * outerR,
      cx + Math.cos(innerA) * innerR, cy + Math.sin(innerA) * innerR
    );
  }
  // Shadow
  g.ellipse(cx + 3 * scale, cy + outerR + 5 * scale, outerR * 0.5, 6 * scale);
  g.fill({ color: 0x000000, alpha: 0.18 });
  // Star glow
  g.poly(pts);
  g.fill({ color: 0xFDE68A, alpha: 0.5 });
  // Scale up for glow
  // Main star
  g.poly(pts);
  g.fill({ color: 0xFBBF24 });
  g.stroke({ color: 0x000000, width: 3 * scale });
  // Shine
  g.circle(cx - 14 * scale, cy - 18 * scale, 7 * scale);
  g.fill({ color: 0xFFFFFF, alpha: 0.45 });
  drawFace(g, cx, cy + 6 * scale, scale * 0.8);
  // Sparkle
  g.moveTo(cx + 40 * scale, cy - 40 * scale);
  g.lineTo(cx + 44 * scale, cy - 32 * scale);
  g.stroke({ color: 0xFFFFFF, width: 2 * scale });
  g.moveTo(cx + 36 * scale, cy - 44 * scale);
  g.lineTo(cx + 44 * scale, cy - 44 * scale);
  g.stroke({ color: 0xFFFFFF, width: 2 * scale });
  container.addChild(g);
  return g;
}

export function drawCartoonDiamond(container: PIXI.Container, cx = 0, cy = 0, scale = 1) {
  const g = new PIXI.Graphics();
  const w = 55 * scale;
  const h = 70 * scale;
  // Shadow
  g.ellipse(cx + 3 * scale, cy + h / 2 + 6 * scale, w * 0.4, 6 * scale);
  g.fill({ color: 0x000000, alpha: 0.18 });
  // Main diamond
  g.poly([cx, cy - h / 2, cx + w / 2, cy, cx, cy + h / 2, cx - w / 2, cy]);
  g.fill({ color: 0x67E8F9 });
  g.stroke({ color: 0x000000, width: 3 * scale });
  // Top face highlight
  g.poly([cx, cy - h / 2, cx + w / 2, cy, cx, cy - 4 * scale, cx - w / 2, cy]);
  g.fill({ color: 0xF0FDFF, alpha: 0.5 });
  // Shine
  g.poly([cx - 8 * scale, cy - h / 2 + 6 * scale, cx - 16 * scale, cy - 8 * scale, cx - 6 * scale, cy - 8 * scale]);
  g.fill({ color: 0xFFFFFF, alpha: 0.5 });
  drawFace(g, cx, cy + 6 * scale, scale * 0.85);
  container.addChild(g);
  return g;
}

export function drawCartoonHexagon(container: PIXI.Container, cx = 0, cy = 0, scale = 1) {
  const g = new PIXI.Graphics();
  const r = 42 * scale;
  const pts: number[] = [];
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3 - Math.PI / 6;
    pts.push(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
  }
  // Shadow
  g.ellipse(cx + 4 * scale, cy + r + 6 * scale, r * 0.6, 7 * scale);
  g.fill({ color: 0x000000, alpha: 0.18 });
  // Main hexagon
  g.poly(pts);
  g.fill({ color: 0xA855F7 });
  g.stroke({ color: 0x000000, width: 3.5 * scale });
  // Shine
  g.ellipse(cx - 14 * scale, cy - 14 * scale, 11 * scale, 7 * scale);
  g.fill({ color: 0xFFFFFF, alpha: 0.35 });
  drawFace(g, cx, cy + 5 * scale, scale);
  container.addChild(g);
  return g;
}

export function drawCartoonOval(container: PIXI.Container, cx = 0, cy = 0, scale = 1) {
  const g = new PIXI.Graphics();
  const rx = 52 * scale;
  const ry = 35 * scale;
  // Shadow
  g.ellipse(cx + 4 * scale, cy + ry + 6 * scale, rx * 0.7, 7 * scale);
  g.fill({ color: 0x000000, alpha: 0.18 });
  // Main oval
  g.ellipse(cx, cy, rx, ry);
  g.fill({ color: 0x34D399 });
  g.stroke({ color: 0x000000, width: 3.5 * scale });
  // Shine
  g.ellipse(cx - 18 * scale, cy - 12 * scale, 14 * scale, 8 * scale);
  g.fill({ color: 0xFFFFFF, alpha: 0.35 });
  drawFace(g, cx, cy + 3 * scale, scale * 0.85);
  container.addChild(g);
  return g;
}

export function drawCartoonRectangle(container: PIXI.Container, cx = 0, cy = 0, scale = 1) {
  const g = new PIXI.Graphics();
  const w = 90 * scale;
  const h = 55 * scale;
  // Shadow
  g.ellipse(cx + 4 * scale, cy + h / 2 + 8 * scale, w * 0.4, 7 * scale);
  g.fill({ color: 0x000000, alpha: 0.18 });
  // 3D bottom
  g.poly([cx - w / 2, cy + h / 2, cx - w / 2 + 7 * scale, cy + h / 2 + 7 * scale, cx + w / 2 + 7 * scale, cy + h / 2 + 7 * scale, cx + w / 2, cy + h / 2]);
  g.fill({ color: 0xC2410C, alpha: 0.5 });
  // 3D right
  g.poly([cx + w / 2, cy - h / 2, cx + w / 2 + 7 * scale, cy - h / 2 + 7 * scale, cx + w / 2 + 7 * scale, cy + h / 2 + 7 * scale, cx + w / 2, cy + h / 2]);
  g.fill({ color: 0xB45309, alpha: 0.4 });
  // Main face
  g.roundRect(cx - w / 2, cy - h / 2, w, h, 8 * scale);
  g.fill({ color: 0xF97316 });
  g.stroke({ color: 0x000000, width: 3.5 * scale });
  // Shine
  g.roundRect(cx - w / 2 + 6 * scale, cy - h / 2 + 6 * scale, w * 0.32, h * 0.28, 4 * scale);
  g.fill({ color: 0xFFFFFF, alpha: 0.35 });
  drawFace(g, cx, cy + 2 * scale, scale * 0.85);
  container.addChild(g);
  return g;
}

export function drawCartoonPentagon(container: PIXI.Container, cx = 0, cy = 0, scale = 1) {
  const g = new PIXI.Graphics();
  const r = 42 * scale;
  const pts: number[] = [];
  for (let i = 0; i < 5; i++) {
    const a = (i * Math.PI * 2) / 5 - Math.PI / 2;
    pts.push(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
  }
  // Shadow
  g.ellipse(cx + 4 * scale, cy + r + 6 * scale, r * 0.55, 7 * scale);
  g.fill({ color: 0x000000, alpha: 0.18 });
  // Main pentagon
  g.poly(pts);
  g.fill({ color: 0x10B981 });
  g.stroke({ color: 0x000000, width: 3.5 * scale });
  // Shine
  g.ellipse(cx - 12 * scale, cy - 14 * scale, 10 * scale, 7 * scale);
  g.fill({ color: 0xFFFFFF, alpha: 0.35 });
  drawFace(g, cx, cy + 8 * scale, scale * 0.85);
  container.addChild(g);
  return g;
}

export const SHAPE_DRAWERS: Record<string, (c: PIXI.Container, x: number, y: number, s: number) => void> = {
  circulo: drawCartoonCircle,
  circle: drawCartoonCircle,
  triangulo: drawCartoonTriangle,
  triangle: drawCartoonTriangle,
  cuadrado: drawCartoonSquare,
  square: drawCartoonSquare,
  estrella: drawCartoonStar,
  star: drawCartoonStar,
  diamante: drawCartoonDiamond,
  diamond: drawCartoonDiamond,
  hexagono: drawCartoonHexagon,
  hexagon: drawCartoonHexagon,
  ovalo: drawCartoonOval,
  oval: drawCartoonOval,
  rectangulo: drawCartoonRectangle,
  rectangle: drawCartoonRectangle,
  pentagono: drawCartoonPentagon,
  pentagon: drawCartoonPentagon,
};
