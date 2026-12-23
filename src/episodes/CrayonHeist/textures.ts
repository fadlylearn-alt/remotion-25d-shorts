import * as THREE from "three";
import type { TexturePair } from "../../shared/props";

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

function mkCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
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

/** Grand checkerboard museum marble floor with delicate veins & grout bump */
export function createMarbleCheckerTexture(rx = 6, ry = 6): TexturePair {
  const rand = mulberry32(314);
  const [c, ctx] = mkCanvas(512, 512);
  const [b, bctx] = mkCanvas(512, 512);
  const ts = 128;

  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      const light = (row + col) % 2 === 0;
      ctx.fillStyle = light ? "#ede7dc" : "#2d333b";
      ctx.fillRect(col * ts, row * ts, ts, ts);
      bctx.fillStyle = "#909090";
      bctx.fillRect(col * ts, row * ts, ts, ts);

      // Subtle marble diagonal veins
      ctx.strokeStyle = light ? "rgba(140,130,118,0.28)" : "rgba(210,220,235,0.16)";
      ctx.lineWidth = 2.5;
      for (let v = 0; v < 3; v++) {
        ctx.beginPath();
        ctx.moveTo(col * ts + rand() * ts, row * ts);
        ctx.quadraticCurveTo(
          col * ts + rand() * ts,
          row * ts + ts * 0.5,
          col * ts + rand() * ts,
          row * ts + ts,
        );
        ctx.stroke();
      }
      ctx.strokeStyle = "rgba(30,28,26,0.4)";
      ctx.lineWidth = 3;
      ctx.strokeRect(col * ts, row * ts, ts, ts);
      bctx.strokeStyle = "#303030";
      bctx.lineWidth = 4;
      bctx.strokeRect(col * ts, row * ts, ts, ts);
    }
  }
  const map = toTex(c, rx, ry, true);
  const bumpMap = toTex(b, rx, ry, false);
  return { map, bumpMap, dispose: () => { map.dispose(); bumpMap.dispose(); } };
}

/** Rich damask cream-gold / emerald museum wall paneling */
export function createGalleryWallTexture(baseHex = "#344e41", rx = 4, ry = 2): TexturePair {
  const rand = mulberry32(415);
  const [c, ctx] = mkCanvas(256, 256);
  const [b, bctx] = mkCanvas(256, 256);
  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 256, 256);
  bctx.fillStyle = "#808080";
  bctx.fillRect(0, 0, 256, 256);

  // Subtle vertical silk stripes & wainscot border
  for (let x = 0; x < 256; x += 32) {
    ctx.fillStyle = "rgba(255,235,190,0.06)";
    ctx.fillRect(x, 0, 14, 256);
    bctx.fillStyle = "#989898";
    bctx.fillRect(x, 0, 14, 256);
  }
  // Ornate trim frame motif
  ctx.strokeStyle = "rgba(218,185,112,0.22)";
  ctx.lineWidth = 4;
  ctx.strokeRect(18, 22, 220, 212);
  for (let i = 0; i < 400; i++) {
    ctx.fillStyle = `rgba(0,0,0,${rand() * 0.08})`;
    ctx.fillRect(rand() * 256, rand() * 256, 2, 2);
  }

  const map = toTex(c, rx, ry, true);
  const bumpMap = toTex(b, rx, ry, false);
  return { map, bumpMap, dispose: () => { map.dispose(); bumpMap.dispose(); } };
}

/** Goofy crooked crayon stick-figure cat doodle (the priceless $50M painting!) */
export function createCrayonCatTexture(): THREE.CanvasTexture {
  const [c, ctx] = mkCanvas(512, 640);
  // Textured off-white sketch paper
  ctx.fillStyle = "#fff9e8";
  ctx.fillRect(0, 0, 512, 640);

  // Crayon scribble grass bottom
  ctx.strokeStyle = "#48a842";
  ctx.lineWidth = 14;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(40, 540);
  for (let x = 60; x <= 470; x += 40) {
    ctx.lineTo(x, 520 + (x % 80 === 0 ? -18 : 16));
  }
  ctx.stroke();

  // Crooked red crayon sun corner
  ctx.strokeStyle = "#f2b705";
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.arc(418, 108, 42, 0, Math.PI * 2);
  ctx.stroke();

  // Goofy crooked stick-figure CAT in bold red/blue/purple wax crayon strokes!
  ctx.strokeStyle = "#e63946";
  ctx.lineWidth = 16;
  ctx.lineJoin = "round";
  // Wobble head
  ctx.beginPath();
  ctx.ellipse(246, 240, 86, 74, -0.09, 0, Math.PI * 2);
  ctx.stroke();
  // Pointy crooked ears
  ctx.beginPath();
  ctx.moveTo(176, 188); ctx.lineTo(156, 108); ctx.lineTo(222, 168);
  ctx.moveTo(278, 166); ctx.lineTo(332, 92); ctx.lineTo(324, 192);
  ctx.stroke();

  // Goofy uneven eyes + whiskers
  ctx.fillStyle = "#1d3557";
  ctx.beginPath();
  ctx.arc(216, 224, 14, 0, Math.PI * 2);
  ctx.arc(278, 242, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "#1d3557";
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(240, 266); ctx.lineTo(252, 274); ctx.lineTo(234, 282);
  ctx.moveTo(176, 250); ctx.lineTo(106, 232);
  ctx.moveTo(176, 268); ctx.lineTo(102, 280);
  ctx.moveTo(318, 244); ctx.lineTo(392, 226);
  ctx.moveTo(316, 264); ctx.lineTo(396, 274);
  ctx.stroke();

  // Stick torso, crooked legs, curly purple tail!
  ctx.strokeStyle = "#2b6cb0";
  ctx.lineWidth = 16;
  ctx.beginPath();
  ctx.moveTo(250, 316); ctx.lineTo(260, 442);
  ctx.moveTo(258, 438); ctx.lineTo(192, 520);
  ctx.moveTo(260, 438); ctx.lineTo(318, 526);
  ctx.moveTo(252, 358); ctx.lineTo(178, 396);
  ctx.moveTo(256, 354); ctx.lineTo(340, 332);
  ctx.stroke();
  ctx.strokeStyle = "#8e44ad";
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.moveTo(262, 428);
  ctx.quadraticCurveTo(372, 412, 390, 330);
  ctx.quadraticCurveTo(400, 286, 434, 310);
  ctx.stroke();

  // Childlike caption
  ctx.fillStyle = "#e63946";
  ctx.font = "900 44px 'Comic Sans MS', Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("MEOW :)", 256, 598);

  return toTex(c, 1, 1, true);
}

/** THE METRO ART DAILY — CRAYON GENIUS?! Newspaper (with cartoon crowd worshipping cat!) */
export function createMetroArtDailyTexture(): THREE.CanvasTexture {
  const [c, ctx] = mkCanvas(640, 840);
  ctx.fillStyle = "#f4edd9";
  ctx.fillRect(0, 0, 640, 840);
  ctx.strokeStyle = "#1c1814";
  ctx.lineWidth = 14;
  ctx.strokeRect(10, 10, 620, 820);

  ctx.fillStyle = "#1c1814";
  ctx.font = "900 42px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("THE METRO ART DAILY", 320, 74);
  ctx.fillStyle = "#6a1b2e";
  ctx.fillRect(36, 92, 568, 6);
  ctx.fillStyle = "#4d433a";
  ctx.font = "bold 20px Georgia, serif";
  ctx.fillText("SPECIAL EDITION  •  AUCTION SENSATION", 320, 122);
  ctx.fillStyle = "#1c1814";
  ctx.fillRect(36, 134, 568, 3);

  ctx.fillStyle = "#6a1b2e";
  ctx.font = "900 58px 'Arial Black', sans-serif";
  ctx.fillText("CRAYON GENIUS?!", 320, 206);
  ctx.fillStyle = "#1c1814";
  ctx.font = "bold 26px Georgia, serif";
  ctx.fillText("Mystery Artist Stuns Elite Critics", 320, 250);

  // Cartoon panel: Golden framed crayon cat admired by cheering stickman crowd!
  ctx.fillStyle = "#f9efc7";
  ctx.fillRect(46, 278, 548, 312);
  ctx.strokeStyle = "#141210";
  ctx.lineWidth = 7;
  ctx.strokeRect(46, 278, 548, 312);

  // Framed crayon cat centered inside panel
  ctx.fillStyle = "#d4af37";
  ctx.fillRect(228, 304, 184, 198);
  ctx.strokeRect(228, 304, 184, 198);
  ctx.fillStyle = "#fff9e8";
  ctx.fillRect(244, 320, 152, 166);
  ctx.strokeStyle = "#e63946";
  ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(320, 386, 36, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(290, 364); ctx.lineTo(282, 336); ctx.lineTo(308, 356);
  ctx.moveTo(350, 364); ctx.lineTo(358, 336); ctx.lineTo(332, 356);
  ctx.stroke();

  // Golden sparkles around painting
  ctx.fillStyle = "#f4b400";
  for (const [sx, sy] of [[186, 340], [452, 332], [178, 430], [462, 422]]) {
    ctx.beginPath(); ctx.arc(sx, sy, 10, 0, Math.PI * 2); ctx.fill();
  }

  // Cheering tiny VIP crowd silhouettes beneath painting
  ctx.fillStyle = "#2b2b36";
  for (const cx of [130, 210, 430, 510]) {
    ctx.beginPath(); ctx.arc(cx, 532, 22, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(cx - 16, 552, 32, 36);
  }
  ctx.fillStyle = "#ffe45e";
  ctx.strokeStyle = "#141210";
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.roundRect(410, 294, 166, 52, 20); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#141210";
  ctx.font = "900 24px 'Arial Black', sans-serif";
  ctx.fillText("BRILLIANT!", 493, 328);

  // Newspaper body lines
  ctx.fillStyle = "#2b2520";
  ctx.textAlign = "left";
  ctx.font = "bold 21px Georgia, serif";
  ctx.fillText("Billionaires flood gallery", 50, 640);
  ctx.fillText("to bid on mysterious cat!", 50, 672);
  ctx.fillText("Director speechless as", 50, 718);
  ctx.fillText("price skyrockets overnight.", 50, 750);
  ctx.fillStyle = "rgba(40,34,28,0.45)";
  for (let ly = 634; ly < 765; ly += 22) ctx.fillRect(384, ly, 204, 9);

  return toTex(c, 1, 1, true);
}

/** Glowing city skyline backdrop texture for Penthouse Loop Bridge */
export function createCitySkylineTexture(): THREE.CanvasTexture {
  const rand = mulberry32(909);
  const [c, ctx] = mkCanvas(768, 512);
  const g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0.0, "#0b1936");
  g.addColorStop(0.6, "#1f3561");
  g.addColorStop(1.0, "#3d4870");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 768, 512);

  // Twinkling stars
  ctx.fillStyle = "rgba(255,250,220,0.85)";
  for (let i = 0; i < 60; i++) {
    ctx.beginPath();
    ctx.arc(rand() * 768, rand() * 220, 1 + rand() * 2, 0, Math.PI * 2);
    ctx.fill();
  }

  // City skyscrapers with warm golden glowing windows
  let x = 0;
  while (x < 768) {
    const bw = 42 + Math.floor(rand() * 68);
    const bh = 120 + Math.floor(rand() * 210);
    const by = 512 - bh;
    ctx.fillStyle = rand() > 0.5 ? "#111b2e" : "#18233a";
    ctx.fillRect(x, by, bw - 4, bh);
    for (let wy = by + 16; wy < 496; wy += 20) {
      for (let wx = x + 8; wx < x + bw - 14; wx += 16) {
        if (rand() > 0.42) {
          ctx.fillStyle = rand() > 0.25 ? "#ffd970" : "#8fd4ff";
          ctx.fillRect(wx, wy, 9, 11);
        }
      }
    }
    x += bw;
  }
  return toTex(c, 1, 1, true);
}
