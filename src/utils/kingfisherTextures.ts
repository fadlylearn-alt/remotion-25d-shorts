import * as THREE from "three";
import type { TexturePair } from "./proceduralTextures";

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

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D unavailable");
  return [c, ctx];
}

function toTex(c: HTMLCanvasElement, rx = 1, ry = 1, srgb = true): THREE.CanvasTexture {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(rx, ry);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 2;
  t.needsUpdate = true;
  return t;
}

/** Crushed stone railway gravel ballast with multi-tone pebble bump */
export function createBallastGravelTexture(rx = 2, ry = 14): TexturePair {
  const rand = mulberry32(801);
  const [c, ctx] = makeCanvas(256, 256);
  const [b, bctx] = makeCanvas(256, 256);
  ctx.fillStyle = "#6e6862";
  ctx.fillRect(0, 0, 256, 256);
  bctx.fillStyle = "#666666";
  bctx.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 1800; i++) {
    const x = rand() * 256;
    const y = rand() * 256;
    const rad = 2 + rand() * 4.5;
    const v = 78 + Math.floor(rand() * 92);
    ctx.fillStyle = `rgb(${v + 4},${v},${v - 4})`;
    ctx.beginPath();
    ctx.ellipse(x, y, rad, rad * (0.65 + rand() * 0.45), rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();

    const bv = 90 + Math.floor(rand() * 140);
    bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bctx.beginPath();
    bctx.arc(x, y, rad, 0, Math.PI * 2);
    bctx.fill();
  }
  const map = toTex(c, rx, ry, true);
  const bumpMap = toTex(b, rx, ry, false);
  return { map, bumpMap, dispose: () => { map.dispose(); bumpMap.dispose(); } };
}

/** Dark stratified Japanese mountain cliff rock with mossy crevices */
export function createMountainRockTexture(rx = 3, ry = 2): TexturePair {
  const rand = mulberry32(802);
  const [c, ctx] = makeCanvas(512, 512);
  const [b, bctx] = makeCanvas(512, 512);
  ctx.fillStyle = "#4d5952";
  ctx.fillRect(0, 0, 512, 512);
  bctx.fillStyle = "#777777";
  bctx.fillRect(0, 0, 512, 512);

  for (let y = 0; y < 512; y += 18) {
    const h = 14 + rand() * 22;
    const isMoss = rand() > 0.62;
    ctx.fillStyle = isMoss
      ? `rgb(${54 + Math.floor(rand() * 28)},${86 + Math.floor(rand() * 34)},${52 + Math.floor(rand() * 20)})`
      : `rgb(${74 + Math.floor(rand() * 34)},${76 + Math.floor(rand() * 28)},${72 + Math.floor(rand() * 24)})`;
    ctx.fillRect(0, y, 512, h);

    const bv = 60 + Math.floor(rand() * 150);
    bctx.fillStyle = `rgb(${bv},${bv},${bv})`;
    bctx.fillRect(0, y, 512, h);

    ctx.strokeStyle = "rgba(22,26,24,0.55)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= 512; x += 64) {
      ctx.lineTo(x, y + (rand() - 0.5) * 10);
    }
    ctx.stroke();
  }

  const map = toTex(c, rx, ry, true);
  const bumpMap = toTex(b, rx, ry, false);
  return { map, bumpMap, dispose: () => { map.dispose(); bumpMap.dispose(); } };
}

/** Plush woven Shinkansen blue cabin seat upholstery */
export function createSeatFabricTexture(rx = 2, ry = 2): TexturePair {
  const rand = mulberry32(803);
  const [c, ctx] = makeCanvas(256, 256);
  const [b, bctx] = makeCanvas(256, 256);
  ctx.fillStyle = "#1f4d82";
  ctx.fillRect(0, 0, 256, 256);
  bctx.fillStyle = "#808080";
  bctx.fillRect(0, 0, 256, 256);

  for (let y = 0; y < 256; y += 8) {
    for (let x = 0; x < 256; x += 8) {
      const alt = (x + y) % 16 === 0;
      ctx.fillStyle = alt ? "rgba(130,190,255,0.22)" : "rgba(15,35,65,0.32)";
      ctx.fillRect(x, y, 6, 6);
      bctx.fillStyle = alt ? "#c4c4c4" : "#5c5c5c";
      bctx.fillRect(x, y, 6, 6);
    }
  }
  for (let i = 0; i < 400; i++) {
    ctx.fillStyle = "rgba(255,255,255,0.06)";
    ctx.fillRect(rand() * 256, rand() * 256, 2, 2);
  }
  const map = toTex(c, rx, ry, true);
  const bumpMap = toTex(b, rx, ry, false);
  return { map, bumpMap, dispose: () => { map.dispose(); bumpMap.dispose(); } };
}

/** Sleek bullet-train side livery with riveted panel lines, racing stripe & tinted passenger windows */
export function createTrainLiveryTexture(stripeHex = "#1e67c9"): TexturePair {
  const [c, ctx] = makeCanvas(512, 256);
  const [b, bctx] = makeCanvas(512, 256);
  ctx.fillStyle = "#eef2f6";
  ctx.fillRect(0, 0, 512, 256);
  bctx.fillStyle = "#8c8c8c";
  bctx.fillRect(0, 0, 512, 256);

  // Lower metallic skirt shade
  ctx.fillStyle = "#cbd5e1";
  ctx.fillRect(0, 184, 512, 72);

  // Crisp racing stripe
  ctx.fillStyle = stripeHex;
  ctx.fillRect(0, 142, 512, 26);
  ctx.fillStyle = "#0e2240";
  ctx.fillRect(0, 172, 512, 8);

  // Panel seams + rivets
  ctx.strokeStyle = "rgba(60,75,92,0.4)";
  ctx.lineWidth = 2;
  bctx.strokeStyle = "#303030";
  bctx.lineWidth = 3;
  for (const sx of [128, 256, 384]) {
    ctx.beginPath(); ctx.moveTo(sx, 0); ctx.lineTo(sx, 256); ctx.stroke();
    bctx.beginPath(); bctx.moveTo(sx, 0); bctx.lineTo(sx, 256); bctx.stroke();
  }

  // Side tinted passenger windows along car body
  for (let wx = 32; wx < 480; wx += 90) {
    ctx.fillStyle = "#1a304d";
    ctx.beginPath();
    ctx.roundRect(wx, 68, 56, 46, 12);
    ctx.fill();
    ctx.fillStyle = "rgba(180,224,255,0.45)";
    ctx.beginPath();
    ctx.roundRect(wx + 6, 74, 24, 18, 6);
    ctx.fill();
    bctx.fillStyle = "#303030";
    bctx.beginPath();
    bctx.roundRect(wx, 68, 56, 46, 12);
    bctx.fill();
  }

  const map = toTex(c, 2, 1, true);
  const bumpMap = toTex(b, 2, 1, false);
  return { map, bumpMap, dispose: () => { map.dispose(); bumpMap.dispose(); } };
}
