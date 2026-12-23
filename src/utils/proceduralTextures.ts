import * as THREE from "three";

export interface TexturePair {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  dispose: () => void;
}

/** Deterministic PRNG (Mulberry32) — zero Math.random() anywhere */
function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function finalizeTexture(
  canvas: HTMLCanvasElement,
  repeatX = 1,
  repeatY = 1,
  isColor = true,
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  if (isColor) {
    tex.colorSpace = THREE.SRGBColorSpace;
  }
  tex.anisotropy = 2;
  tex.needsUpdate = true;
  return tex;
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  if (!ctx) {
    throw new Error("2D Canvas context unavailable");
  }
  return [c, ctx];
}

/** Brushed riveted aircraft aluminum sheets with panel seams & bump map */
export function createRivetedAluminumTexture(
  baseColor = "#d6dde5",
  repeatX = 2,
  repeatY = 1,
): TexturePair {
  const rand = mulberry32(101);
  const [c, ctx] = makeCanvas(512, 512);
  const [b, bctx] = makeCanvas(512, 512);

  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, 512, 512);
  bctx.fillStyle = "#888888";
  bctx.fillRect(0, 0, 512, 512);

  // Subtle brushed metal horizontal grain
  for (let y = 0; y < 512; y += 2) {
    const shade = (rand() - 0.5) * 20;
    ctx.fillStyle =
      shade > 0 ? `rgba(255,255,255,${shade / 240})` : `rgba(40,55,75,${-shade / 240})`;
    ctx.fillRect(0, y, 512, 1.5);
  }

  // Slight sheet-to-sheet tone variation
  const cols = 2;
  const rows = 4;
  const pw = 512 / cols;
  const ph = 512 / rows;
  for (let r = 0; r < rows; r++) {
    for (let col = 0; col < cols; col++) {
      const tint = (rand() - 0.5) * 0.08;
      ctx.fillStyle = tint > 0 ? `rgba(255,255,255,${tint})` : `rgba(30,45,65,${-tint})`;
      ctx.fillRect(col * pw + 2, r * ph + 2, pw - 4, ph - 4);
    }
  }

  // Crisp panel seam grooves
  ctx.strokeStyle = "rgba(42,54,68,0.65)";
  ctx.lineWidth = 3;
  bctx.strokeStyle = "#222222";
  bctx.lineWidth = 4;
  for (let col = 0; col <= cols; col++) {
    ctx.beginPath();
    ctx.moveTo(col * pw, 0);
    ctx.lineTo(col * pw, 512);
    ctx.stroke();
    bctx.beginPath();
    bctx.moveTo(col * pw, 0);
    bctx.lineTo(col * pw, 512);
    bctx.stroke();
  }
  for (let r = 0; r <= rows; r++) {
    ctx.beginPath();
    ctx.moveTo(0, r * ph);
    ctx.lineTo(512, r * ph);
    ctx.stroke();
    bctx.beginPath();
    bctx.moveTo(0, r * ph);
    bctx.lineTo(512, r * ph);
    bctx.stroke();
  }

  // Double rows of aviation rivets along every seam
  for (let r = 0; r < rows; r++) {
    for (let x = 14; x < 512; x += 22) {
      for (const dy of [10, ph - 10]) {
        const y = r * ph + dy;
        ctx.fillStyle = "rgba(55,68,84,0.65)";
        ctx.beginPath();
        ctx.arc(x, y, 2.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(255,255,255,0.6)";
        ctx.beginPath();
        ctx.arc(x - 0.9, y - 0.9, 1.1, 0, Math.PI * 2);
        ctx.fill();

        bctx.fillStyle = "#e0e0e0";
        bctx.beginPath();
        bctx.arc(x, y, 2.8, 0, Math.PI * 2);
        bctx.fill();
      }
    }
  }

  const map = finalizeTexture(c, repeatX, repeatY, true);
  const bumpMap = finalizeTexture(b, repeatX, repeatY, false);
  return {
    map,
    bumpMap,
    dispose: () => {
      map.dispose();
      bumpMap.dispose();
    },
  };
}

/** Poured concrete hangar floor with expansion joints, speckle & oil patina */
export function createHangarConcreteTexture(repeatX = 4, repeatY = 4): TexturePair {
  const rand = mulberry32(202);
  const [c, ctx] = makeCanvas(512, 512);
  const [b, bctx] = makeCanvas(512, 512);

  ctx.fillStyle = "#7b8085";
  ctx.fillRect(0, 0, 512, 512);
  bctx.fillStyle = "#808080";
  bctx.fillRect(0, 0, 512, 512);

  // Concrete aggregate speckle
  for (let i = 0; i < 4200; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const s = 1 + rand() * 3.5;
    const v = 95 + Math.floor(rand() * 75);
    ctx.fillStyle = `rgba(${v},${v + 2},${v + 4},0.35)`;
    ctx.fillRect(x, y, s, s);
    const bv = 90 + Math.floor(rand() * 80);
    bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bctx.fillRect(x, y, s, s);
  }

  // Subtle weathered oil smudges
  for (let i = 0; i < 6; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const rad = 28 + rand() * 52;
    const g = ctx.createRadialGradient(x, y, 4, x, y, rad);
    g.addColorStop(0, "rgba(42,40,36,0.22)");
    g.addColorStop(1, "rgba(42,40,36,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, rad, 0, Math.PI * 2);
    ctx.fill();
  }

  // Expansion joint grid
  ctx.strokeStyle = "rgba(40,42,46,0.75)";
  ctx.lineWidth = 4;
  bctx.strokeStyle = "#222222";
  bctx.lineWidth = 5;
  for (const pos of [0, 256]) {
    ctx.beginPath();
    ctx.moveTo(pos, 0);
    ctx.lineTo(pos, 512);
    ctx.moveTo(0, pos);
    ctx.lineTo(512, pos);
    ctx.stroke();

    bctx.beginPath();
    bctx.moveTo(pos, 0);
    bctx.lineTo(pos, 512);
    bctx.moveTo(0, pos);
    bctx.lineTo(512, pos);
    bctx.stroke();
  }

  const map = finalizeTexture(c, repeatX, repeatY, true);
  const bumpMap = finalizeTexture(b, repeatX, repeatY, false);
  return {
    map,
    bumpMap,
    dispose: () => {
      map.dispose();
      bumpMap.dispose();
    },
  };
}

/** Warm mid-century walnut wood grain for luxury cabin paneling & desk */
export function createWoodPanelTexture(
  baseColor = "#7a4424",
  repeatX = 2,
  repeatY = 1,
): TexturePair {
  const rand = mulberry32(303);
  const [c, ctx] = makeCanvas(512, 512);
  const [b, bctx] = makeCanvas(512, 512);

  ctx.fillStyle = baseColor;
  ctx.fillRect(0, 0, 512, 512);
  bctx.fillStyle = "#808080";
  bctx.fillRect(0, 0, 512, 512);

  // Organic wood grain lines
  for (let y = 0; y < 512; y += 3) {
    const darkness = 0.08 + rand() * 0.2;
    ctx.strokeStyle = rand() > 0.45 ? `rgba(38,18,6,${darkness})` : `rgba(210,145,88,${darkness * 0.6})`;
    ctx.lineWidth = 1.5 + rand() * 1.8;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= 512; x += 64) {
      ctx.lineTo(x, y + Math.sin(x * 0.025 + y * 0.1) * 4);
    }
    ctx.stroke();

    bctx.strokeStyle = `rgba(${100 + Math.floor(rand() * 50)},${100 + Math.floor(rand() * 50)},${100 + Math.floor(rand() * 50)},0.6)`;
    bctx.beginPath();
    bctx.moveTo(0, y);
    bctx.lineTo(512, y);
    bctx.stroke();
  }

  // Plank seams
  ctx.strokeStyle = "rgba(28,12,4,0.65)";
  ctx.lineWidth = 3;
  bctx.strokeStyle = "#252525";
  bctx.lineWidth = 4;
  for (let p = 0; p < 512; p += 128) {
    ctx.beginPath();
    ctx.moveTo(0, p);
    ctx.lineTo(512, p);
    ctx.stroke();
    bctx.beginPath();
    bctx.moveTo(0, p);
    bctx.lineTo(512, p);
    bctx.stroke();
  }

  const map = finalizeTexture(c, repeatX, repeatY, true);
  const bumpMap = finalizeTexture(b, repeatX, repeatY, false);
  return {
    map,
    bumpMap,
    dispose: () => {
      map.dispose();
      bumpMap.dispose();
    },
  };
}

/** Corrugated steel hangar wall siding */
export function createHangarWallTexture(repeatX = 4, repeatY = 2): TexturePair {
  const rand = mulberry32(404);
  const [c, ctx] = makeCanvas(256, 256);
  const [b, bctx] = makeCanvas(256, 256);

  ctx.fillStyle = "#5d6f80";
  ctx.fillRect(0, 0, 256, 256);
  bctx.fillStyle = "#808080";
  bctx.fillRect(0, 0, 256, 256);

  for (let x = 0; x < 256; x += 16) {
    const grad = ctx.createLinearGradient(x, 0, x + 16, 0);
    grad.addColorStop(0, "rgba(255,255,255,0.16)");
    grad.addColorStop(0.45, "rgba(0,0,0,0.02)");
    grad.addColorStop(0.85, "rgba(0,0,0,0.22)");
    grad.addColorStop(1, "rgba(255,255,255,0.08)");
    ctx.fillStyle = grad;
    ctx.fillRect(x, 0, 16, 256);

    const bgrad = bctx.createLinearGradient(x, 0, x + 16, 0);
    bgrad.addColorStop(0, "#d8d8d8");
    bgrad.addColorStop(0.5, "#606060");
    bgrad.addColorStop(1, "#d8d8d8");
    bctx.fillStyle = bgrad;
    bctx.fillRect(x, 0, 16, 256);
  }

  // Slight grime speckle
  for (let i = 0; i < 600; i++) {
    ctx.fillStyle = `rgba(30,36,44,${rand() * 0.14})`;
    ctx.fillRect(rand() * 256, rand() * 256, 2, 2);
  }

  // Horizontal steel truss seam
  ctx.fillStyle = "rgba(40,48,58,0.65)";
  ctx.fillRect(0, 126, 256, 6);

  const map = finalizeTexture(c, repeatX, repeatY, true);
  const bumpMap = finalizeTexture(b, repeatX, repeatY, false);
  return {
    map,
    bumpMap,
    dispose: () => {
      map.dispose();
      bumpMap.dispose();
    },
  };
}

/** Luxury woven cabin carpet (royal burgundy with diamond pattern) */
export function createCabinCarpetTexture(repeatX = 3, repeatY = 4): TexturePair {
  const rand = mulberry32(505);
  const [c, ctx] = makeCanvas(256, 256);
  const [b, bctx] = makeCanvas(256, 256);

  ctx.fillStyle = "#5c1b28";
  ctx.fillRect(0, 0, 256, 256);
  bctx.fillStyle = "#7a7a7a";
  bctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = "#b58534";
  ctx.lineWidth = 3;
  for (let y = 0; y < 256; y += 32) {
    for (let x = 0; x < 256; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x + 16, y + 3);
      ctx.lineTo(x + 29, y + 16);
      ctx.lineTo(x + 16, y + 29);
      ctx.lineTo(x + 3, y + 16);
      ctx.closePath();
      ctx.stroke();

      bctx.fillStyle = "#b0b0b0";
      bctx.fillRect(x + 12, y + 12, 8, 8);
    }
  }

  for (let i = 0; i < 900; i++) {
    ctx.fillStyle = rand() > 0.5 ? "rgba(255,220,180,0.06)" : "rgba(0,0,0,0.12)";
    ctx.fillRect(rand() * 256, rand() * 256, 2, 2);
  }

  const map = finalizeTexture(c, repeatX, repeatY, true);
  const bumpMap = finalizeTexture(b, repeatX, repeatY, false);
  return {
    map,
    bumpMap,
    dispose: () => {
      map.dispose();
      bumpMap.dispose();
    },
  };
}

/** Technical blueprint sheet comparing SQUARE (stress!) vs ROUND (smooth flow) */
export function createBlueprintTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(768, 512);
  ctx.fillStyle = "#16467d";
  ctx.fillRect(0, 0, 768, 512);

  // Blueprint grid
  ctx.strokeStyle = "rgba(180,220,255,0.22)";
  ctx.lineWidth = 1.5;
  for (let x = 0; x <= 768; x += 32) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }
  for (let y = 0; y <= 512; y += 32) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(768, y);
    ctx.stroke();
  }

  // Border + header
  ctx.strokeStyle = "#e8f4ff";
  ctx.lineWidth = 6;
  ctx.strokeRect(18, 18, 732, 476);
  ctx.fillStyle = "#ffffff";
  ctx.font = "900 34px 'Courier New', monospace";
  ctx.textAlign = "center";
  ctx.fillText("CABIN STRESS ANALYSIS • 35,000 FT", 384, 72);

  // Left: SQUARE WINDOW (red danger stress spikes at 90° corners!)
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 7;
  ctx.strokeRect(110, 150, 190, 210);
  ctx.strokeStyle = "#ff4d5e";
  ctx.lineWidth = 7;
  for (const [cx, cy, dx, dy] of [
    [110, 150, -34, -30],
    [300, 150, 34, -30],
    [110, 360, -34, 30],
    [300, 360, 34, 30],
  ]) {
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + dx * 0.5, cy + dy * 0.25);
    ctx.lineTo(cx + dx, cy + dy);
    ctx.stroke();
  }
  ctx.fillStyle = "#ff6b78";
  ctx.font = "900 28px Arial, sans-serif";
  ctx.fillText("90° CORNER = CRACK!", 205, 435);

  // Right: ROUND/OVAL WINDOW (green smooth flow arrows!)
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.ellipse(558, 255, 86, 108, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = "#62f09b";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.ellipse(558, 255, 114, 136, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#7effb2";
  ctx.font = "900 28px Arial, sans-serif";
  ctx.fillText("OVAL = EVEN FLOW", 558, 435);

  return finalizeTexture(c, 1, 1, true);
}

/** Stylized soft cartoon cloud sprite texture */
export function createCloudTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 128);
  ctx.clearRect(0, 0, 256, 128);
  ctx.fillStyle = "rgba(182,208,232,0.88)";
  ctx.beginPath();
  ctx.ellipse(128, 86, 98, 28, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.96)";
  ctx.beginPath();
  ctx.arc(82, 74, 34, 0, Math.PI * 2);
  ctx.arc(128, 56, 44, 0, Math.PI * 2);
  ctx.arc(174, 72, 36, 0, Math.PI * 2);
  ctx.fill();
  return finalizeTexture(c, 1, 1, true);
}

/** Rich vertical gradient sky dome (golden aviation daylight) */
export function createSkyGradientTexture(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(4, 256);
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0.0, "#143f7d");
  g.addColorStop(0.32, "#3580c7");
  g.addColorStop(0.55, "#8ec8f0");
  g.addColorStop(0.68, "#fbe2b9");
  g.addColorStop(1.0, "#b89c80");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 4, 256);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}
