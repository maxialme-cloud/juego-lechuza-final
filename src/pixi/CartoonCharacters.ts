import * as PIXI from 'pixi.js';

// ── Outline: handled via stroke() in pixi v8 directly ────────────────────────

// ── Helper: draw cartoon eye ─────────────────────────────────────────────────
function drawEye(g: PIXI.Graphics, x: number, y: number, r = 6, pupilR = 3) {
  // White
  g.ellipse(x, y, r, r * 1.1);
  g.fill({ color: 0xFFFFFF });
  g.stroke({ color: 0x000000, width: 2 });
  // Pupil
  g.circle(x + 1, y + 1, pupilR);
  g.fill({ color: 0x1a1a1a });
  // Shine
  g.circle(x + r * 0.3, y - r * 0.3, r * 0.35);
  g.fill({ color: 0xFFFFFF });
}

// ── Helper: cartoon smile ─────────────────────────────────────────────────────
function drawSmile(g: PIXI.Graphics, x: number, y: number, w = 16, color = 0x1a1a1a) {
  g.moveTo(x - w / 2, y);
  g.bezierCurveTo(x - w / 2, y + 8, x + w / 2, y + 8, x + w / 2, y);
  g.stroke({ color, width: 2.5, cap: 'round' });
}

// ── Helper: rosy cheeks ───────────────────────────────────────────────────────
function drawCheek(g: PIXI.Graphics, x: number, y: number, r = 8) {
  g.ellipse(x, y, r, r * 0.6);
  g.fill({ color: 0xFF9EB5, alpha: 0.55 });
}

// ─────────────────────────────────────────────────────────────────────────────
// DOG
// ─────────────────────────────────────────────────────────────────────────────
export function drawDog(container: PIXI.Container, cx = 0, cy = 0, scale = 1) {
  const g = new PIXI.Graphics();

  // Tail
  g.moveTo(cx + 30 * scale, cy + 30 * scale);
  g.bezierCurveTo(
    cx + 55 * scale, cy + 10 * scale,
    cx + 65 * scale, cy - 15 * scale,
    cx + 50 * scale, cy - 25 * scale
  );
  g.stroke({ color: 0xC8873A, width: 10 * scale, cap: 'round' });

  // Body
  g.ellipse(cx, cy + 20 * scale, 38 * scale, 28 * scale);
  g.fill({ color: 0xE8A84A });
  g.stroke({ color: 0x000000, width: 2.5 * scale });

  // Back legs
  g.roundRect(cx - 22 * scale, cy + 38 * scale, 12 * scale, 22 * scale, 6 * scale);
  g.fill({ color: 0xE8A84A });
  g.stroke({ color: 0x000000, width: 2 * scale });
  g.roundRect(cx + 10 * scale, cy + 38 * scale, 12 * scale, 22 * scale, 6 * scale);
  g.fill({ color: 0xE8A84A });
  g.stroke({ color: 0x000000, width: 2 * scale });

  // Head
  g.circle(cx - 5 * scale, cy - 18 * scale, 30 * scale);
  g.fill({ color: 0xE8A84A });
  g.stroke({ color: 0x000000, width: 2.5 * scale });

  // Ear left (floppy)
  g.moveTo(cx - 30 * scale, cy - 30 * scale);
  g.bezierCurveTo(
    cx - 45 * scale, cy - 35 * scale,
    cx - 50 * scale, cy - 10 * scale,
    cx - 35 * scale, cy - 5 * scale
  );
  g.bezierCurveTo(
    cx - 28 * scale, cy - 5 * scale,
    cx - 28 * scale, cy - 20 * scale,
    cx - 30 * scale, cy - 30 * scale
  );
  g.fill({ color: 0xC8873A });
  g.stroke({ color: 0x000000, width: 2 * scale });

  // Ear right
  g.moveTo(cx + 18 * scale, cy - 32 * scale);
  g.bezierCurveTo(
    cx + 32 * scale, cy - 38 * scale,
    cx + 38 * scale, cy - 15 * scale,
    cx + 25 * scale, cy - 8 * scale
  );
  g.bezierCurveTo(
    cx + 18 * scale, cy - 8 * scale,
    cx + 18 * scale, cy - 22 * scale,
    cx + 18 * scale, cy - 32 * scale
  );
  g.fill({ color: 0xC8873A });
  g.stroke({ color: 0x000000, width: 2 * scale });

  // Muzzle
  g.ellipse(cx - 2 * scale, cy - 8 * scale, 14 * scale, 10 * scale);
  g.fill({ color: 0xF5D5A0 });
  g.stroke({ color: 0x000000, width: 1.5 * scale });

  // Nose
  g.ellipse(cx - 2 * scale, cy - 13 * scale, 7 * scale, 5 * scale);
  g.fill({ color: 0x1a1a1a });

  // Shine on nose
  g.circle(cx, cy - 14 * scale, 2 * scale);
  g.fill({ color: 0xFFFFFF, alpha: 0.7 });

  // Eyes
  drawEye(g, cx - 16 * scale, cy - 24 * scale, 6 * scale, 3 * scale);
  drawEye(g, cx + 8 * scale, cy - 24 * scale, 6 * scale, 3 * scale);

  // Cheeks
  drawCheek(g, cx - 22 * scale, cy - 14 * scale, 8 * scale);
  drawCheek(g, cx + 14 * scale, cy - 14 * scale, 8 * scale);

  // Tongue
  g.ellipse(cx, cy - 3 * scale, 6 * scale, 8 * scale);
  g.fill({ color: 0xFF7B9C });
  g.stroke({ color: 0x000000, width: 1.5 * scale });

  // Front legs
  g.roundRect(cx - 28 * scale, cy + 30 * scale, 12 * scale, 22 * scale, 6 * scale);
  g.fill({ color: 0xE8A84A });
  g.stroke({ color: 0x000000, width: 2 * scale });
  g.roundRect(cx + 16 * scale, cy + 30 * scale, 12 * scale, 22 * scale, 6 * scale);
  g.fill({ color: 0xE8A84A });
  g.stroke({ color: 0x000000, width: 2 * scale });

  // Collar
  g.roundRect(cx - 20 * scale, cy + 4 * scale, 32 * scale, 8 * scale, 4 * scale);
  g.fill({ color: 0xEF4444 });
  g.stroke({ color: 0x000000, width: 1.5 * scale });
  g.circle(cx - 4 * scale, cy + 10 * scale, 4 * scale);
  g.fill({ color: 0xFCD34D });
  g.stroke({ color: 0x000000, width: 1 * scale });

  container.addChild(g);
  return g;
}

// ─────────────────────────────────────────────────────────────────────────────
// CAT
// ─────────────────────────────────────────────────────────────────────────────
export function drawCat(container: PIXI.Container, cx = 0, cy = 0, scale = 1) {
  const g = new PIXI.Graphics();

  // Tail
  g.moveTo(cx + 28 * scale, cy + 35 * scale);
  g.bezierCurveTo(
    cx + 60 * scale, cy + 20 * scale,
    cx + 65 * scale, cy - 20 * scale,
    cx + 45 * scale, cy - 30 * scale
  );
  g.stroke({ color: 0x9CA3AF, width: 9 * scale, cap: 'round' });
  g.moveTo(cx + 45 * scale, cy - 30 * scale);
  g.bezierCurveTo(cx + 50 * scale, cy - 38 * scale, cx + 38 * scale, cy - 42 * scale, cx + 35 * scale, cy - 35 * scale);
  g.stroke({ color: 0x9CA3AF, width: 11 * scale, cap: 'round' });

  // Body
  g.ellipse(cx, cy + 20 * scale, 34 * scale, 26 * scale);
  g.fill({ color: 0xD1D5DB });
  g.stroke({ color: 0x000000, width: 2.5 * scale });

  // Belly
  g.ellipse(cx + 2 * scale, cy + 24 * scale, 20 * scale, 16 * scale);
  g.fill({ color: 0xF9FAFB, alpha: 0.85 });

  // Legs
  g.roundRect(cx - 22 * scale, cy + 38 * scale, 11 * scale, 20 * scale, 5 * scale);
  g.fill({ color: 0xD1D5DB });
  g.stroke({ color: 0x000000, width: 2 * scale });
  g.roundRect(cx + 11 * scale, cy + 38 * scale, 11 * scale, 20 * scale, 5 * scale);
  g.fill({ color: 0xD1D5DB });
  g.stroke({ color: 0x000000, width: 2 * scale });

  // Head
  g.circle(cx - 3 * scale, cy - 18 * scale, 28 * scale);
  g.fill({ color: 0xD1D5DB });
  g.stroke({ color: 0x000000, width: 2.5 * scale });

  // Ears
  g.poly([
    cx - 28 * scale, cy - 36 * scale,
    cx - 38 * scale, cy - 58 * scale,
    cx - 12 * scale, cy - 42 * scale,
  ]);
  g.fill({ color: 0xD1D5DB });
  g.stroke({ color: 0x000000, width: 2 * scale });
  g.poly([
    cx - 26 * scale, cy - 38 * scale,
    cx - 35 * scale, cy - 55 * scale,
    cx - 13 * scale, cy - 44 * scale,
  ]);
  g.fill({ color: 0xFBBBC5, alpha: 0.9 });

  g.poly([
    cx + 20 * scale, cy - 36 * scale,
    cx + 30 * scale, cy - 58 * scale,
    cx + 6 * scale, cy - 42 * scale,
  ]);
  g.fill({ color: 0xD1D5DB });
  g.stroke({ color: 0x000000, width: 2 * scale });
  g.poly([
    cx + 18 * scale, cy - 38 * scale,
    cx + 27 * scale, cy - 55 * scale,
    cx + 7 * scale, cy - 44 * scale,
  ]);
  g.fill({ color: 0xFBBBC5, alpha: 0.9 });

  // Muzzle
  g.ellipse(cx, cy - 8 * scale, 13 * scale, 9 * scale);
  g.fill({ color: 0xF9FAFB });
  g.stroke({ color: 0x000000, width: 1.5 * scale });

  // Nose (triangle)
  g.poly([cx * 1, cy - 12 * scale, cx - 5 * scale, cy - 7 * scale, cx + 5 * scale, cy - 7 * scale]);
  g.fill({ color: 0xFF92B0 });

  // Eyes (cat - almond shaped)
  g.ellipse(cx - 14 * scale, cy - 22 * scale, 8 * scale, 6 * scale);
  g.fill({ color: 0x4ADE80 });
  g.stroke({ color: 0x000000, width: 2 * scale });
  g.ellipse(cx - 14 * scale, cy - 22 * scale, 3 * scale, 6 * scale);
  g.fill({ color: 0x111827 });
  g.circle(cx - 11 * scale, cy - 24 * scale, 2 * scale);
  g.fill({ color: 0xFFFFFF });

  g.ellipse(cx + 8 * scale, cy - 22 * scale, 8 * scale, 6 * scale);
  g.fill({ color: 0x4ADE80 });
  g.stroke({ color: 0x000000, width: 2 * scale });
  g.ellipse(cx + 8 * scale, cy - 22 * scale, 3 * scale, 6 * scale);
  g.fill({ color: 0x111827 });
  g.circle(cx + 11 * scale, cy - 24 * scale, 2 * scale);
  g.fill({ color: 0xFFFFFF });

  // Whiskers
  const wColor = 0x374151;
  g.moveTo(cx - 15 * scale, cy - 9 * scale); g.lineTo(cx - 38 * scale, cy - 12 * scale);
  g.stroke({ color: wColor, width: 1.5 * scale, alpha: 0.7 });
  g.moveTo(cx - 15 * scale, cy - 7 * scale); g.lineTo(cx - 38 * scale, cy - 5 * scale);
  g.stroke({ color: wColor, width: 1.5 * scale, alpha: 0.7 });
  g.moveTo(cx + 9 * scale, cy - 9 * scale); g.lineTo(cx + 32 * scale, cy - 12 * scale);
  g.stroke({ color: wColor, width: 1.5 * scale, alpha: 0.7 });
  g.moveTo(cx + 9 * scale, cy - 7 * scale); g.lineTo(cx + 32 * scale, cy - 5 * scale);
  g.stroke({ color: wColor, width: 1.5 * scale, alpha: 0.7 });

  // Cheeks
  drawCheek(g, cx - 20 * scale, cy - 12 * scale, 8 * scale);
  drawCheek(g, cx + 14 * scale, cy - 12 * scale, 8 * scale);

  // Front paws
  g.roundRect(cx - 26 * scale, cy + 32 * scale, 11 * scale, 18 * scale, 5 * scale);
  g.fill({ color: 0xD1D5DB });
  g.stroke({ color: 0x000000, width: 2 * scale });
  g.roundRect(cx + 15 * scale, cy + 32 * scale, 11 * scale, 18 * scale, 5 * scale);
  g.fill({ color: 0xD1D5DB });
  g.stroke({ color: 0x000000, width: 2 * scale });

  container.addChild(g);
  return g;
}

// ─────────────────────────────────────────────────────────────────────────────
// LION
// ─────────────────────────────────────────────────────────────────────────────
export function drawLion(container: PIXI.Container, cx = 0, cy = 0, scale = 1) {
  const g = new PIXI.Graphics();

  // Body
  g.ellipse(cx, cy + 22 * scale, 36 * scale, 26 * scale);
  g.fill({ color: 0xF59E0B });
  g.stroke({ color: 0x000000, width: 2.5 * scale });

  // Mane (back)
  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2;
    const mx = cx - 5 * scale + Math.cos(angle) * 38 * scale;
    const my = cy - 18 * scale + Math.sin(angle) * 38 * scale;
    g.circle(mx, my, 14 * scale);
    g.fill({ color: 0xD97706 });
  }

  // Head
  g.circle(cx - 5 * scale, cy - 18 * scale, 26 * scale);
  g.fill({ color: 0xFCD34D });
  g.stroke({ color: 0x000000, width: 2.5 * scale });

  // Mane front ring
  for (let i = 0; i < 10; i++) {
    const angle = (i / 10) * Math.PI * 2;
    const mx = cx - 5 * scale + Math.cos(angle) * 30 * scale;
    const my = cy - 18 * scale + Math.sin(angle) * 30 * scale;
    g.circle(mx, my, 10 * scale);
    g.fill({ color: 0xF59E0B, alpha: 0.7 });
  }

  // Head redraw on top
  g.circle(cx - 5 * scale, cy - 18 * scale, 25 * scale);
  g.fill({ color: 0xFCD34D });
  g.stroke({ color: 0x000000, width: 2.5 * scale });

  // Ears
  g.circle(cx - 28 * scale, cy - 38 * scale, 9 * scale);
  g.fill({ color: 0xFCD34D });
  g.stroke({ color: 0x000000, width: 2 * scale });
  g.circle(cx - 28 * scale, cy - 38 * scale, 5 * scale);
  g.fill({ color: 0xFBBBC5 });

  g.circle(cx + 18 * scale, cy - 38 * scale, 9 * scale);
  g.fill({ color: 0xFCD34D });
  g.stroke({ color: 0x000000, width: 2 * scale });
  g.circle(cx + 18 * scale, cy - 38 * scale, 5 * scale);
  g.fill({ color: 0xFBBBC5 });

  // Muzzle
  g.ellipse(cx - 2 * scale, cy - 8 * scale, 16 * scale, 12 * scale);
  g.fill({ color: 0xFDE68A });
  g.stroke({ color: 0x000000, width: 1.5 * scale });

  // Nose
  g.ellipse(cx - 2 * scale, cy - 14 * scale, 8 * scale, 6 * scale);
  g.fill({ color: 0xFF7BAC });
  g.stroke({ color: 0x000000, width: 1.5 * scale });

  // Eyes
  drawEye(g, cx - 16 * scale, cy - 24 * scale, 7 * scale, 3.5 * scale);
  drawEye(g, cx + 10 * scale, cy - 24 * scale, 7 * scale, 3.5 * scale);
  drawCheek(g, cx - 22 * scale, cy - 12 * scale, 9 * scale);
  drawCheek(g, cx + 16 * scale, cy - 12 * scale, 9 * scale);

  // Smile
  drawSmile(g, cx - 2 * scale, cy - 4 * scale, 14 * scale);

  // Legs
  g.roundRect(cx - 28 * scale, cy + 36 * scale, 14 * scale, 22 * scale, 7 * scale);
  g.fill({ color: 0xF59E0B });
  g.stroke({ color: 0x000000, width: 2 * scale });
  g.roundRect(cx + 14 * scale, cy + 36 * scale, 14 * scale, 22 * scale, 7 * scale);
  g.fill({ color: 0xF59E0B });
  g.stroke({ color: 0x000000, width: 2 * scale });
  g.roundRect(cx - 24 * scale, cy + 32 * scale, 14 * scale, 20 * scale, 7 * scale);
  g.fill({ color: 0xF59E0B });
  g.stroke({ color: 0x000000, width: 2 * scale });
  g.roundRect(cx + 10 * scale, cy + 32 * scale, 14 * scale, 20 * scale, 7 * scale);
  g.fill({ color: 0xF59E0B });
  g.stroke({ color: 0x000000, width: 2 * scale });

  // Tail
  g.moveTo(cx + 32 * scale, cy + 30 * scale);
  g.bezierCurveTo(cx + 60 * scale, cy + 15 * scale, cx + 65 * scale, cy - 10 * scale, cx + 52 * scale, cy - 20 * scale);
  g.stroke({ color: 0xF59E0B, width: 8 * scale, cap: 'round' });
  g.circle(cx + 52 * scale, cy - 25 * scale, 9 * scale);
  g.fill({ color: 0xD97706 });
  g.stroke({ color: 0x000000, width: 1.5 * scale });

  container.addChild(g);
  return g;
}

// ─────────────────────────────────────────────────────────────────────────────
// ELEPHANT
// ─────────────────────────────────────────────────────────────────────────────
export function drawElephant(container: PIXI.Container, cx = 0, cy = 0, scale = 1) {
  const g = new PIXI.Graphics();

  // Body
  g.ellipse(cx, cy + 20 * scale, 42 * scale, 30 * scale);
  g.fill({ color: 0x9CA3AF });
  g.stroke({ color: 0x000000, width: 2.5 * scale });

  // Left ear (big)
  g.ellipse(cx - 42 * scale, cy - 10 * scale, 22 * scale, 28 * scale);
  g.fill({ color: 0x9CA3AF });
  g.stroke({ color: 0x000000, width: 2.5 * scale });
  g.ellipse(cx - 42 * scale, cy - 8 * scale, 14 * scale, 20 * scale);
  g.fill({ color: 0xFBBBC5, alpha: 0.7 });

  // Head
  g.circle(cx, cy - 15 * scale, 30 * scale);
  g.fill({ color: 0x9CA3AF });
  g.stroke({ color: 0x000000, width: 2.5 * scale });

  // Trunk
  g.moveTo(cx - 8 * scale, cy + 6 * scale);
  g.bezierCurveTo(
    cx - 20 * scale, cy + 30 * scale,
    cx - 30 * scale, cy + 40 * scale,
    cx - 15 * scale, cy + 55 * scale
  );
  g.stroke({ color: 0x9CA3AF, width: 18 * scale, cap: 'round' });
  g.stroke({ color: 0x000000, width: 2.5 * scale });

  // Trunk outline
  g.moveTo(cx - 8 * scale, cy + 6 * scale);
  g.bezierCurveTo(
    cx - 20 * scale, cy + 30 * scale,
    cx - 30 * scale, cy + 40 * scale,
    cx - 15 * scale, cy + 55 * scale
  );
  g.stroke({ color: 0x6B7280, width: 16 * scale, cap: 'round', alpha: 0.5 });

  // Trunk tip
  g.ellipse(cx - 15 * scale, cy + 58 * scale, 10 * scale, 7 * scale);
  g.fill({ color: 0x6B7280 });
  g.stroke({ color: 0x000000, width: 1.5 * scale });

  // Tusk
  g.moveTo(cx + 8 * scale, cy + 8 * scale);
  g.bezierCurveTo(cx + 20 * scale, cy + 22 * scale, cx + 30 * scale, cy + 30 * scale, cx + 25 * scale, cy + 40 * scale);
  g.stroke({ color: 0xFFFBEB, width: 8 * scale, cap: 'round' });
  g.stroke({ color: 0x000000, width: 1.5 * scale });

  // Eyes
  drawEye(g, cx + 14 * scale, cy - 22 * scale, 7 * scale, 3.5 * scale);

  // Right ear (smaller, back)
  g.ellipse(cx + 42 * scale, cy - 8 * scale, 18 * scale, 24 * scale);
  g.fill({ color: 0x9CA3AF });
  g.stroke({ color: 0x000000, width: 2 * scale });
  g.ellipse(cx + 42 * scale, cy - 6 * scale, 11 * scale, 16 * scale);
  g.fill({ color: 0xFBBBC5, alpha: 0.7 });

  // Legs
  const legColor = 0x9CA3AF;
  [cx - 28 * scale, cx - 8 * scale, cx + 8 * scale, cx + 28 * scale].forEach(lx => {
    g.roundRect(lx - 7 * scale, cy + 38 * scale, 15 * scale, 24 * scale, 7 * scale);
    g.fill({ color: legColor });
    g.stroke({ color: 0x000000, width: 2 * scale });
    // Toenails
    for (let t = 0; t < 3; t++) {
      g.ellipse(lx - 3 * scale + t * 4 * scale, cy + 62 * scale, 2 * scale, 2.5 * scale);
      g.fill({ color: 0xE5E7EB });
    }
  });

  // Wrinkle lines
  g.moveTo(cx - 5 * scale, cy - 5 * scale); g.lineTo(cx + 15 * scale, cy - 2 * scale);
  g.stroke({ color: 0x6B7280, width: 1.5 * scale, alpha: 0.4 });
  g.moveTo(cx - 8 * scale, cy + 2 * scale); g.lineTo(cx + 12 * scale, cy + 5 * scale);
  g.stroke({ color: 0x6B7280, width: 1.5 * scale, alpha: 0.4 });

  container.addChild(g);
  return g;
}

// ─────────────────────────────────────────────────────────────────────────────
// PENGUIN
// ─────────────────────────────────────────────────────────────────────────────
export function drawPenguin(container: PIXI.Container, cx = 0, cy = 0, scale = 1) {
  const g = new PIXI.Graphics();

  // Body (black outer)
  g.ellipse(cx, cy + 15 * scale, 30 * scale, 38 * scale);
  g.fill({ color: 0x1F2937 });
  g.stroke({ color: 0x000000, width: 2.5 * scale });

  // Belly (white)
  g.ellipse(cx, cy + 18 * scale, 20 * scale, 28 * scale);
  g.fill({ color: 0xF9FAFB });

  // Wings
  g.ellipse(cx - 32 * scale, cy + 10 * scale, 10 * scale, 25 * scale);
  g.fill({ color: 0x1F2937 });
  g.stroke({ color: 0x000000, width: 2 * scale });
  g.ellipse(cx + 32 * scale, cy + 10 * scale, 10 * scale, 25 * scale);
  g.fill({ color: 0x1F2937 });
  g.stroke({ color: 0x000000, width: 2 * scale });

  // Head
  g.circle(cx, cy - 28 * scale, 24 * scale);
  g.fill({ color: 0x1F2937 });
  g.stroke({ color: 0x000000, width: 2.5 * scale });

  // Face white
  g.ellipse(cx, cy - 26 * scale, 16 * scale, 14 * scale);
  g.fill({ color: 0xF9FAFB });

  // Eyes
  drawEye(g, cx - 8 * scale, cy - 32 * scale, 5 * scale, 2.5 * scale);
  drawEye(g, cx + 8 * scale, cy - 32 * scale, 5 * scale, 2.5 * scale);

  // Beak
  g.poly([cx, cy - 20 * scale, cx - 7 * scale, cy - 14 * scale, cx + 7 * scale, cy - 14 * scale]);
  g.fill({ color: 0xFB923C });
  g.stroke({ color: 0x000000, width: 1.5 * scale });

  // Cheeks
  drawCheek(g, cx - 14 * scale, cy - 24 * scale, 7 * scale);
  drawCheek(g, cx + 14 * scale, cy - 24 * scale, 7 * scale);

  // Scarf
  g.roundRect(cx - 24 * scale, cy - 8 * scale, 48 * scale, 9 * scale, 4 * scale);
  g.fill({ color: 0xEF4444 });
  g.stroke({ color: 0x000000, width: 1.5 * scale });
  // Scarf stripes
  for (let s = 0; s < 4; s++) {
    g.roundRect(cx - 22 * scale + s * 11 * scale, cy - 8 * scale, 5 * scale, 9 * scale, 2 * scale);
    g.fill({ color: 0xFFFBEB, alpha: 0.4 });
  }

  // Feet
  g.ellipse(cx - 12 * scale, cy + 52 * scale, 12 * scale, 6 * scale);
  g.fill({ color: 0xFB923C });
  g.stroke({ color: 0x000000, width: 1.5 * scale });
  g.ellipse(cx + 12 * scale, cy + 52 * scale, 12 * scale, 6 * scale);
  g.fill({ color: 0xFB923C });
  g.stroke({ color: 0x000000, width: 1.5 * scale });

  container.addChild(g);
  return g;
}

// ─────────────────────────────────────────────────────────────────────────────
// GIRAFFE
// ─────────────────────────────────────────────────────────────────────────────
export function drawGiraffe(container: PIXI.Container, cx = 0, cy = 0, scale = 1) {
  const g = new PIXI.Graphics();

  // Legs
  const legPositions = [cx - 20 * scale, cx - 6 * scale, cx + 6 * scale, cx + 20 * scale];
  legPositions.forEach((lx, _legIdx) => {
    g.roundRect(lx - 5 * scale, cy + 30 * scale, 10 * scale, 32 * scale, 5 * scale);
    g.fill({ color: 0xFCD34D });
    g.stroke({ color: 0x000000, width: 2 * scale });
    g.roundRect(lx - 5 * scale, cy + 50 * scale, 10 * scale, 14 * scale, 5 * scale);
    g.fill({ color: 0x78350F });
    g.stroke({ color: 0x000000, width: 1.5 * scale });
  });

  // Body
  g.ellipse(cx, cy + 25 * scale, 32 * scale, 22 * scale);
  g.fill({ color: 0xFCD34D });
  g.stroke({ color: 0x000000, width: 2.5 * scale });

  // Body patches
  [[cx - 12 * scale, cy + 18 * scale, 8 * scale, 6 * scale],
   [cx + 8 * scale, cy + 22 * scale, 7 * scale, 5 * scale],
   [cx - 5 * scale, cy + 32 * scale, 9 * scale, 7 * scale]].forEach(([px, py, pw, ph]) => {
    g.ellipse(px, py, pw, ph);
    g.fill({ color: 0xD97706, alpha: 0.8 });
  });

  // Neck
  g.poly([
    cx - 10 * scale, cy + 8 * scale,
    cx + 8 * scale, cy + 8 * scale,
    cx + 6 * scale, cy - 28 * scale,
    cx - 6 * scale, cy - 28 * scale,
  ]);
  g.fill({ color: 0xFCD34D });
  g.stroke({ color: 0x000000, width: 2 * scale });

  // Neck patches
  [[cx - 1 * scale, cy], [cx + 2 * scale, cy - 16 * scale]].forEach(([px, py]) => {
    g.ellipse(px, py, 6 * scale, 4 * scale);
    g.fill({ color: 0xD97706, alpha: 0.8 });
  });

  // Head
  g.ellipse(cx, cy - 36 * scale, 18 * scale, 14 * scale);
  g.fill({ color: 0xFCD34D });
  g.stroke({ color: 0x000000, width: 2.5 * scale });

  // Ossicones (horns)
  g.roundRect(cx - 10 * scale, cy - 58 * scale, 6 * scale, 14 * scale, 3 * scale);
  g.fill({ color: 0xFCD34D });
  g.stroke({ color: 0x000000, width: 1.5 * scale });
  g.circle(cx - 7 * scale, cy - 60 * scale, 4 * scale);
  g.fill({ color: 0xD97706 });
  g.stroke({ color: 0x000000, width: 1.5 * scale });

  g.roundRect(cx + 4 * scale, cy - 58 * scale, 6 * scale, 14 * scale, 3 * scale);
  g.fill({ color: 0xFCD34D });
  g.stroke({ color: 0x000000, width: 1.5 * scale });
  g.circle(cx + 7 * scale, cy - 60 * scale, 4 * scale);
  g.fill({ color: 0xD97706 });
  g.stroke({ color: 0x000000, width: 1.5 * scale });

  // Ears
  g.ellipse(cx - 18 * scale, cy - 40 * scale, 7 * scale, 5 * scale);
  g.fill({ color: 0xFCD34D });
  g.stroke({ color: 0x000000, width: 1.5 * scale });
  g.ellipse(cx + 18 * scale, cy - 40 * scale, 7 * scale, 5 * scale);
  g.fill({ color: 0xFCD34D });
  g.stroke({ color: 0x000000, width: 1.5 * scale });

  // Muzzle
  g.ellipse(cx + 5 * scale, cy - 28 * scale, 10 * scale, 7 * scale);
  g.fill({ color: 0xFDE68A });
  g.stroke({ color: 0x000000, width: 1.5 * scale });

  // Nostrils
  g.ellipse(cx + 2 * scale, cy - 27 * scale, 2.5 * scale, 2 * scale);
  g.fill({ color: 0x92400E });
  g.ellipse(cx + 8 * scale, cy - 27 * scale, 2.5 * scale, 2 * scale);
  g.fill({ color: 0x92400E });

  // Eye
  drawEye(g, cx - 5 * scale, cy - 38 * scale, 5 * scale, 2.5 * scale);

  // Eyelashes
  g.moveTo(cx - 9 * scale, cy - 43 * scale); g.lineTo(cx - 11 * scale, cy - 47 * scale);
  g.stroke({ color: 0x000000, width: 1.5 * scale });
  g.moveTo(cx - 5 * scale, cy - 44 * scale); g.lineTo(cx - 5 * scale, cy - 48 * scale);
  g.stroke({ color: 0x000000, width: 1.5 * scale });

  container.addChild(g);
  return g;
}

// ─────────────────────────────────────────────────────────────────────────────
// WHALE
// ─────────────────────────────────────────────────────────────────────────────
export function drawWhale(container: PIXI.Container, cx = 0, cy = 0, scale = 1) {
  const g = new PIXI.Graphics();

  // Tail fluke
  g.poly([
    cx + 48 * scale, cy + 5 * scale,
    cx + 68 * scale, cy - 15 * scale,
    cx + 62 * scale, cy + 5 * scale,
    cx + 68 * scale, cy + 22 * scale,
  ]);
  g.fill({ color: 0x1D4ED8 });
  g.stroke({ color: 0x000000, width: 2 * scale });

  // Body
  g.ellipse(cx, cy + 5 * scale, 52 * scale, 28 * scale);
  g.fill({ color: 0x3B82F6 });
  g.stroke({ color: 0x000000, width: 2.5 * scale });

  // Belly (lighter)
  g.ellipse(cx - 10 * scale, cy + 10 * scale, 34 * scale, 16 * scale);
  g.fill({ color: 0xDBEAFE, alpha: 0.85 });

  // Dorsal fin
  g.poly([
    cx + 10 * scale, cy - 22 * scale,
    cx + 24 * scale, cy - 45 * scale,
    cx + 36 * scale, cy - 20 * scale,
  ]);
  g.fill({ color: 0x1D4ED8 });
  g.stroke({ color: 0x000000, width: 2 * scale });

  // Pectoral fin
  g.poly([
    cx - 20 * scale, cy + 10 * scale,
    cx - 45 * scale, cy + 30 * scale,
    cx - 30 * scale, cy + 20 * scale,
  ]);
  g.fill({ color: 0x2563EB });
  g.stroke({ color: 0x000000, width: 1.5 * scale });

  // Head
  g.circle(cx - 38 * scale, cy + 2 * scale, 22 * scale);
  g.fill({ color: 0x3B82F6 });
  g.stroke({ color: 0x000000, width: 2.5 * scale });

  // Eye
  drawEye(g, cx - 42 * scale, cy - 6 * scale, 6 * scale, 3 * scale);

  // Smile
  g.moveTo(cx - 52 * scale, cy + 8 * scale);
  g.bezierCurveTo(cx - 48 * scale, cy + 14 * scale, cx - 38 * scale, cy + 14 * scale, cx - 34 * scale, cy + 8 * scale);
  g.stroke({ color: 0x1D4ED8, width: 2.5 * scale, cap: 'round' });

  // Cheek
  drawCheek(g, cx - 50 * scale, cy + 4 * scale, 7 * scale);

  // Water spout
  g.moveTo(cx - 28 * scale, cy - 20 * scale);
  g.bezierCurveTo(cx - 35 * scale, cy - 50 * scale, cx - 20 * scale, cy - 60 * scale, cx - 22 * scale, cy - 50 * scale);
  g.stroke({ color: 0x93C5FD, width: 6 * scale, cap: 'round', alpha: 0.9 });
  // Spray drops
  for (let i = 0; i < 5; i++) {
    const sx = cx + (-32 + i * 5) * scale;
    const sy = cy + (-55 - i * 4) * scale;
    g.ellipse(sx, sy, 3 * scale, 4 * scale);
    g.fill({ color: 0xBAE6FD, alpha: 0.8 });
  }

  container.addChild(g);
  return g;
}

// ─────────────────────────────────────────────────────────────────────────────
// EAGLE
// ─────────────────────────────────────────────────────────────────────────────
export function drawEagle(container: PIXI.Container, cx = 0, cy = 0, scale = 1) {
  const g = new PIXI.Graphics();

  // Left wing
  g.poly([
    cx, cy + 5 * scale,
    cx - 70 * scale, cy - 20 * scale,
    cx - 55 * scale, cy + 5 * scale,
    cx - 35 * scale, cy + 18 * scale,
    cx - 10 * scale, cy + 20 * scale,
  ]);
  g.fill({ color: 0x78350F });
  g.stroke({ color: 0x000000, width: 2.5 * scale });

  // Right wing
  g.poly([
    cx, cy + 5 * scale,
    cx + 70 * scale, cy - 20 * scale,
    cx + 55 * scale, cy + 5 * scale,
    cx + 35 * scale, cy + 18 * scale,
    cx + 10 * scale, cy + 20 * scale,
  ]);
  g.fill({ color: 0x78350F });
  g.stroke({ color: 0x000000, width: 2.5 * scale });

  // Wing highlights
  g.moveTo(cx - 60 * scale, cy - 15 * scale); g.lineTo(cx - 15 * scale, cy + 15 * scale);
  g.stroke({ color: 0x92400E, width: 2 * scale, alpha: 0.6 });
  g.moveTo(cx - 45 * scale, cy - 8 * scale); g.lineTo(cx - 12 * scale, cy + 16 * scale);
  g.stroke({ color: 0x92400E, width: 1.5 * scale, alpha: 0.5 });
  g.moveTo(cx + 60 * scale, cy - 15 * scale); g.lineTo(cx + 15 * scale, cy + 15 * scale);
  g.stroke({ color: 0x92400E, width: 2 * scale, alpha: 0.6 });
  g.moveTo(cx + 45 * scale, cy - 8 * scale); g.lineTo(cx + 12 * scale, cy + 16 * scale);
  g.stroke({ color: 0x92400E, width: 1.5 * scale, alpha: 0.5 });

  // Body
  g.ellipse(cx, cy + 10 * scale, 18 * scale, 26 * scale);
  g.fill({ color: 0x92400E });
  g.stroke({ color: 0x000000, width: 2.5 * scale });

  // Chest/belly white
  g.ellipse(cx, cy + 14 * scale, 11 * scale, 18 * scale);
  g.fill({ color: 0xFFFBEB, alpha: 0.7 });

  // Tail
  g.poly([
    cx - 10 * scale, cy + 34 * scale,
    cx, cy + 48 * scale,
    cx + 10 * scale, cy + 34 * scale,
  ]);
  g.fill({ color: 0x78350F });
  g.stroke({ color: 0x000000, width: 2 * scale });

  // Head (white)
  g.circle(cx, cy - 18 * scale, 18 * scale);
  g.fill({ color: 0xFFFBEB });
  g.stroke({ color: 0x000000, width: 2.5 * scale });

  // Beak
  g.poly([
    cx + 12 * scale, cy - 18 * scale,
    cx + 28 * scale, cy - 12 * scale,
    cx + 12 * scale, cy - 12 * scale,
  ]);
  g.fill({ color: 0xFCD34D });
  g.stroke({ color: 0x000000, width: 1.5 * scale });

  // Eye
  drawEye(g, cx - 3 * scale, cy - 22 * scale, 5 * scale, 2.5 * scale);

  // Talons
  g.moveTo(cx - 8 * scale, cy + 36 * scale);
  g.lineTo(cx - 8 * scale, cy + 52 * scale);
  g.stroke({ color: 0xFCD34D, width: 5 * scale, cap: 'round' });
  g.moveTo(cx + 8 * scale, cy + 36 * scale);
  g.lineTo(cx + 8 * scale, cy + 52 * scale);
  g.stroke({ color: 0xFCD34D, width: 5 * scale, cap: 'round' });

  container.addChild(g);
  return g;
}

// ─────────────────────────────────────────────────────────────────────────────
// DOLPHIN
// ─────────────────────────────────────────────────────────────────────────────
export function drawDolphin(container: PIXI.Container, cx = 0, cy = 0, scale = 1) {
  const g = new PIXI.Graphics();

  // Body
  g.poly([
    cx - 52 * scale, cy + 8 * scale,
    cx - 30 * scale, cy - 12 * scale,
    cx + 10 * scale, cy - 18 * scale,
    cx + 50 * scale, cy,
    cx + 40 * scale, cy + 20 * scale,
    cx + 10 * scale, cy + 24 * scale,
    cx - 30 * scale, cy + 20 * scale,
  ]);
  g.fill({ color: 0x38BDF8 });
  g.stroke({ color: 0x000000, width: 2.5 * scale });

  // Belly
  g.poly([
    cx - 40 * scale, cy + 8 * scale,
    cx - 20 * scale, cy + 22 * scale,
    cx + 8 * scale, cy + 22 * scale,
    cx + 30 * scale, cy + 14 * scale,
    cx + 30 * scale, cy + 8 * scale,
    cx + 8 * scale, cy + 16 * scale,
    cx - 20 * scale, cy + 16 * scale,
  ]);
  g.fill({ color: 0xF0F9FF, alpha: 0.85 });

  // Tail fluke
  g.poly([
    cx + 48 * scale, cy + 2 * scale,
    cx + 65 * scale, cy - 15 * scale,
    cx + 60 * scale, cy + 2 * scale,
    cx + 65 * scale, cy + 18 * scale,
  ]);
  g.fill({ color: 0x0EA5E9 });
  g.stroke({ color: 0x000000, width: 2 * scale });

  // Dorsal fin
  g.poly([
    cx + 5 * scale, cy - 16 * scale,
    cx + 15 * scale, cy - 38 * scale,
    cx + 28 * scale, cy - 12 * scale,
  ]);
  g.fill({ color: 0x0EA5E9 });
  g.stroke({ color: 0x000000, width: 2 * scale });

  // Pectoral fin
  g.poly([
    cx - 10 * scale, cy + 8 * scale,
    cx - 30 * scale, cy + 30 * scale,
    cx - 5 * scale, cy + 22 * scale,
  ]);
  g.fill({ color: 0x38BDF8 });
  g.stroke({ color: 0x000000, width: 1.5 * scale });

  // Beak/snout
  g.poly([
    cx - 52 * scale, cy + 4 * scale,
    cx - 72 * scale, cy + 2 * scale,
    cx - 52 * scale, cy + 12 * scale,
  ]);
  g.fill({ color: 0x38BDF8 });
  g.stroke({ color: 0x000000, width: 2 * scale });

  // Eye
  drawEye(g, cx - 36 * scale, cy - 2 * scale, 5 * scale, 2.5 * scale);

  // Smile
  g.moveTo(cx - 65 * scale, cy + 6 * scale);
  g.bezierCurveTo(cx - 60 * scale, cy + 12 * scale, cx - 55 * scale, cy + 12 * scale, cx - 50 * scale, cy + 8 * scale);
  g.stroke({ color: 0x0C4A6E, width: 2 * scale, cap: 'round' });

  // Cheek
  drawCheek(g, cx - 44 * scale, cy + 4 * scale, 6 * scale);

  // Water splashes
  for (let i = 0; i < 3; i++) {
    g.ellipse(cx - 62 * scale + i * 8 * scale, cy - 8 * scale - i * 4 * scale, 3 * scale, 5 * scale);
    g.fill({ color: 0xBAE6FD, alpha: 0.7 });
  }

  container.addChild(g);
  return g;
}

// ─────────────────────────────────────────────────────────────────────────────
// ZEBRA
// ─────────────────────────────────────────────────────────────────────────────
export function drawZebra(container: PIXI.Container, cx = 0, cy = 0, scale = 1) {
  const g = new PIXI.Graphics();

  // Legs
  [cx - 18 * scale, cx - 6 * scale, cx + 6 * scale, cx + 18 * scale].forEach((lx) => {
    g.roundRect(lx - 5 * scale, cy + 30 * scale, 10 * scale, 30 * scale, 5 * scale);
    g.fill({ color: 0xF9FAFB });
    g.stroke({ color: 0x000000, width: 2 * scale });
    // Stripes on legs
    [cy + 35 * scale, cy + 44 * scale, cy + 53 * scale].forEach(sy => {
      g.rect(lx - 5 * scale, sy, 10 * scale, 3 * scale);
      g.fill({ color: 0x1F2937, alpha: 0.8 });
    });
    // Hooves
    g.roundRect(lx - 5 * scale, cy + 57 * scale, 10 * scale, 6 * scale, 3 * scale);
    g.fill({ color: 0x374151 });
    g.stroke({ color: 0x000000, width: 1.5 * scale });
  });

  // Body
  g.ellipse(cx, cy + 20 * scale, 36 * scale, 24 * scale);
  g.fill({ color: 0xF9FAFB });
  g.stroke({ color: 0x000000, width: 2.5 * scale });

  // Body stripes
  const stripeAngles = [-30, -10, 10, 30, 50];
  stripeAngles.forEach(angle => {
    const rad = (angle * Math.PI) / 180;
    const sx = cx + Math.cos(rad) * 28 * scale;
    const sy = cy + 20 * scale + Math.sin(rad) * 20 * scale;
    g.moveTo(sx - 6 * scale, sy - 18 * scale);
    g.lineTo(sx + 6 * scale, sy + 18 * scale);
    g.stroke({ color: 0x1F2937, width: 5 * scale, alpha: 0.85 });
  });

  // Neck
  g.poly([
    cx - 8 * scale, cy + 4 * scale,
    cx + 6 * scale, cy + 4 * scale,
    cx + 4 * scale, cy - 20 * scale,
    cx - 6 * scale, cy - 20 * scale,
  ]);
  g.fill({ color: 0xF9FAFB });
  g.stroke({ color: 0x000000, width: 2 * scale });
  // Neck stripes
  g.moveTo(cx - 3 * scale, cy - 5 * scale); g.lineTo(cx + 3 * scale, cy - 5 * scale);
  g.stroke({ color: 0x1F2937, width: 4 * scale });
  g.moveTo(cx - 4 * scale, cy - 14 * scale); g.lineTo(cx + 3 * scale, cy - 14 * scale);
  g.stroke({ color: 0x1F2937, width: 4 * scale });

  // Mane
  for (let m = 0; m < 8; m++) {
    g.ellipse(cx - 1 * scale, cy - 22 * scale - m * 4 * scale, 4 * scale, 5 * scale);
    g.fill({ color: m % 2 === 0 ? 0x1F2937 : 0xF9FAFB });
  }

  // Head
  g.ellipse(cx, cy - 32 * scale, 18 * scale, 14 * scale);
  g.fill({ color: 0xF9FAFB });
  g.stroke({ color: 0x000000, width: 2.5 * scale });

  // Head stripes
  g.moveTo(cx - 10 * scale, cy - 28 * scale); g.lineTo(cx - 2 * scale, cy - 42 * scale);
  g.stroke({ color: 0x1F2937, width: 4 * scale });
  g.moveTo(cx + 2 * scale, cy - 28 * scale); g.lineTo(cx + 8 * scale, cy - 42 * scale);
  g.stroke({ color: 0x1F2937, width: 3.5 * scale });

  // Ears
  g.ellipse(cx - 12 * scale, cy - 44 * scale, 6 * scale, 8 * scale);
  g.fill({ color: 0xF9FAFB });
  g.stroke({ color: 0x000000, width: 2 * scale });
  g.ellipse(cx + 12 * scale, cy - 44 * scale, 6 * scale, 8 * scale);
  g.fill({ color: 0xF9FAFB });
  g.stroke({ color: 0x000000, width: 2 * scale });

  // Muzzle
  g.ellipse(cx + 6 * scale, cy - 26 * scale, 10 * scale, 7 * scale);
  g.fill({ color: 0xF3F4F6 });
  g.stroke({ color: 0x000000, width: 1.5 * scale });

  // Nostrils
  g.ellipse(cx + 3 * scale, cy - 25 * scale, 2 * scale, 1.5 * scale);
  g.fill({ color: 0x374151 });
  g.ellipse(cx + 9 * scale, cy - 25 * scale, 2 * scale, 1.5 * scale);
  g.fill({ color: 0x374151 });

  // Eye
  drawEye(g, cx - 5 * scale, cy - 35 * scale, 5 * scale, 2.5 * scale);

  // Tail
  g.moveTo(cx + 34 * scale, cy + 18 * scale);
  g.bezierCurveTo(cx + 55 * scale, cy + 10 * scale, cx + 58 * scale, cy - 5 * scale, cx + 48 * scale, cy - 12 * scale);
  g.stroke({ color: 0x1F2937, width: 6 * scale, cap: 'round' });
  g.stroke({ color: 0xF9FAFB, width: 3 * scale, cap: 'round' });

  container.addChild(g);
  return g;
}

// ── Map animal name to draw function ─────────────────────────────────────────
export const ANIMAL_DRAWERS: Record<string, (c: PIXI.Container, x: number, y: number, s: number) => void> = {
  perro: drawDog,
  dog: drawDog,
  gato: drawCat,
  cat: drawCat,
  leon: drawLion,
  lion: drawLion,
  elefante: drawElephant,
  elephant: drawElephant,
  jirafa: drawGiraffe,
  giraffe: drawGiraffe,
  pinguino: drawPenguin,
  penguin: drawPenguin,
  ballena: drawWhale,
  whale: drawWhale,
  aguila: drawEagle,
  eagle: drawEagle,
  delfin: drawDolphin,
  dolphin: drawDolphin,
  cebra: drawZebra,
  zebra: drawZebra,
};
