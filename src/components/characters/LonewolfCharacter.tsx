import React, { useEffect, useMemo } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { THEME, VIDEO_CONFIG } from "../../config/theme";

export type LonewolfRole = "engineer" | "boss" | "mayor" | "newsboy";

export type LonewolfExpression =
  | "neutral"
  | "side_eye"
  | "surprised"
  | "angry"
  | "purple_rage"
  | "happy_wave";

export type LonewolfProp = "none" | "trowel" | "cane" | "teacup" | "newspaper";

export interface LonewolfCharacterProps {
  position: [number, number, number];
  role: LonewolfRole;
  expression: LonewolfExpression;
  prop?: LonewolfProp;
  scale?: number;
  rotationY?: number;
  flipX?: boolean;
}

const TEX_W = 512;
const TEX_H = 768;
const PLANE_W = 1.65;
const PLANE_H = 2.48;
const SHOE_BOTTOM_Y = 740;

const ROLE_PALETTE: Record<
  LonewolfRole,
  { torso: string; torsoShade: string; accent: string; hair: string }
> = {
  engineer: {
    torso: "#1fa38f",
    torsoShade: "#147566",
    accent: "#d63b3b",
    hair: "#5a3d28",
  },
  boss: {
    torso: "#e3b330",
    torsoShade: "#b58516",
    accent: "#2d2a2a",
    hair: "#4d4b4a",
  },
  mayor: {
    torso: "#6d4c9c",
    torsoShade: "#4b3070",
    accent: "#f0c850",
    hair: "#575555",
  },
  newsboy: {
    torso: "#6f7782",
    torsoShade: "#4d535c",
    accent: "#c9463c",
    hair: "#5c422c",
  },
};

function drawHat(
  ctx: CanvasRenderingContext2D,
  role: LonewolfRole,
  cx: number,
  headY: number,
  headR: number,
  ink: string,
) {
  ctx.save();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 10;

  if (role === "engineer") {
    // Striped conductor/engineer cap
    ctx.beginPath();
    ctx.ellipse(cx - 4, headY - headR + 18, 92, 42, -0.06, Math.PI, 0, false);
    ctx.closePath();
    ctx.fillStyle = "#2b5996";
    ctx.fill();
    ctx.save();
    ctx.clip();
    ctx.fillStyle = "#edf4fc";
    for (let sx = -95; sx <= 95; sx += 22) {
      ctx.fillRect(cx + sx, headY - headR - 45, 9, 80);
    }
    ctx.restore();
    ctx.stroke();

    // Brim
    ctx.beginPath();
    ctx.ellipse(cx + 8, headY - headR + 22, 102, 16, -0.04, 0, Math.PI * 2);
    ctx.fillStyle = "#1d3e6b";
    ctx.fill();
    ctx.stroke();
  } else if (role === "boss") {
    // Classic dark bowler hat
    ctx.beginPath();
    ctx.arc(cx, headY - headR + 16, 76, Math.PI, 0, false);
    ctx.closePath();
    ctx.fillStyle = "#2e2c2e";
    ctx.fill();
    ctx.save();
    ctx.clip();
    ctx.fillStyle = "rgba(255,255,255,0.16)";
    ctx.beginPath();
    ctx.ellipse(cx - 24, headY - headR - 22, 34, 24, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(cx, headY - headR + 18, 106, 17, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#232123";
    ctx.fill();
    ctx.stroke();
  } else if (role === "mayor") {
    // Tall black top hat with gold band
    ctx.fillStyle = "#242126";
    ctx.beginPath();
    ctx.roundRect(cx - 64, headY - headR - 72, 128, 92, 10);
    ctx.fill();
    ctx.fillStyle = "#f2c94c";
    ctx.fillRect(cx - 64, headY - headR - 2, 128, 16);
    ctx.strokeRect(cx - 64, headY - headR - 72, 128, 92);

    ctx.beginPath();
    ctx.ellipse(cx, headY - headR + 18, 102, 16, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#1b181d";
    ctx.fill();
    ctx.stroke();
  } else {
    // Gray rounded bowler cap
    ctx.beginPath();
    ctx.arc(cx, headY - headR + 16, 72, Math.PI, 0, false);
    ctx.closePath();
    ctx.fillStyle = "#5c6066";
    ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(cx, headY - headR + 18, 94, 15, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#45494f";
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

function drawCharacterTexture(
  role: LonewolfRole,
  expression: LonewolfExpression,
  prop: LonewolfProp,
  poseVariant: number,
  flipX: boolean,
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = TEX_W;
  canvas.height = TEX_H;
  const ctx = canvas.getContext("2d");

  if (!ctx) {
    const fallback = new THREE.CanvasTexture(canvas);
    fallback.colorSpace = THREE.SRGBColorSpace;
    return fallback;
  }

  ctx.clearRect(0, 0, TEX_W, TEX_H);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  if (flipX) {
    ctx.translate(TEX_W, 0);
    ctx.scale(-1, 1);
  }

  const pal = ROLE_PALETTE[role];
  const ink = THEME.colors.ink;
  const cx = TEX_W * 0.5;
  const bob = poseVariant % 2 === 0 ? 0 : -11;
  const sway = poseVariant % 2 === 0 ? -9 : 9;

  // --- Thin Rubber-Hose Stick Legs ---
  const hipY = 518 + bob * 0.3;
  const legSpread =
    expression === "surprised" || expression === "purple_rage" ? 56 : 38;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 17;

  ctx.beginPath();
  ctx.moveTo(cx - 24, hipY);
  ctx.quadraticCurveTo(cx - legSpread - 12, 625, cx - legSpread, SHOE_BOTTOM_Y - 12);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(cx + 24, hipY);
  ctx.quadraticCurveTo(cx + legSpread + 12, 625, cx + legSpread, SHOE_BOTTOM_Y - 12);
  ctx.stroke();

  // Small cartoon shoes anchored precisely at SHOE_BOTTOM_Y
  ctx.fillStyle = ink;
  ctx.beginPath();
  ctx.ellipse(cx - legSpread - 10, SHOE_BOTTOM_Y - 12, 24, 12, 0, 0, Math.PI * 2);
  ctx.ellipse(cx + legSpread + 10, SHOE_BOTTOM_Y - 12, 24, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  // --- Stick Arms (drawn behind or over capsule torso) ---
  const shoulderY = 382 + bob;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 15;

  if (expression === "happy_wave") {
    ctx.beginPath();
    ctx.moveTo(cx - 56, shoulderY);
    ctx.quadraticCurveTo(cx - 102, 448, cx - 86, 505 + sway * 0.3);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(cx + 56, shoulderY - 6);
    ctx.quadraticCurveTo(cx + 128, 300, cx + 148 + sway, 200 + bob);
    ctx.stroke();
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.arc(cx + 148 + sway, 200 + bob, 11, 0, Math.PI * 2);
    ctx.fill();
  } else if (expression === "surprised") {
    ctx.beginPath();
    ctx.moveTo(cx - 56, shoulderY);
    ctx.quadraticCurveTo(cx - 134, 300 + sway * 0.4, cx - 152, 212 + bob);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx + 56, shoulderY);
    ctx.quadraticCurveTo(cx + 134, 300 - sway * 0.4, cx + 152, 212 + bob);
    ctx.stroke();
  } else if (expression === "angry" || expression === "purple_rage") {
    ctx.beginPath();
    ctx.moveTo(cx - 58, shoulderY);
    ctx.quadraticCurveTo(cx - 132, 355 + sway * 0.5, cx - 104, 272 + bob);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx + 58, shoulderY);
    ctx.quadraticCurveTo(cx + 138, 345 - sway * 0.5, cx + 126, 260 + bob);
    ctx.stroke();

    // Small clenched fists
    ctx.fillStyle = expression === "purple_rage" ? "#8e2eb8" : "#ffffff";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(cx - 104, 268 + bob, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + 126, 256 + bob, 18, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (prop === "trowel") {
    ctx.beginPath();
    ctx.moveTo(cx - 56, shoulderY);
    ctx.quadraticCurveTo(cx - 98, 444, cx - 80, 496);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx + 56, shoulderY);
    ctx.quadraticCurveTo(cx + 124, 412, cx + 154, 434 + sway * 0.8);
    ctx.stroke();

    // Brick trowel prop
    const tx = cx + 156;
    const ty = 434 + sway * 0.8;
    ctx.strokeStyle = "#5a3a22";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(tx - 6, ty);
    ctx.lineTo(tx + 24, ty - 14);
    ctx.stroke();
    ctx.fillStyle = "#b8c4cf";
    ctx.strokeStyle = ink;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(tx + 24, ty - 28);
    ctx.lineTo(tx + 72, ty - 14);
    ctx.lineTo(tx + 24, ty + 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (prop === "cane") {
    ctx.beginPath();
    ctx.moveTo(cx - 56, shoulderY);
    ctx.quadraticCurveTo(cx - 96, 448, cx - 88, 502);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx + 56, shoulderY);
    ctx.quadraticCurveTo(cx + 106, 434, cx + 114, 476);
    ctx.stroke();

    // Gold-knob walking cane
    ctx.strokeStyle = "#3a291a";
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(cx + 116, 472);
    ctx.lineTo(cx + 126, SHOE_BOTTOM_Y - 8);
    ctx.stroke();
    ctx.fillStyle = "#f2c94c";
    ctx.strokeStyle = ink;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(cx + 115, 466, 12, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (prop === "teacup") {
    ctx.beginPath();
    ctx.moveTo(cx - 56, shoulderY);
    ctx.quadraticCurveTo(cx - 92, 430, cx - 42, 344 + sway * 0.4);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx + 56, shoulderY);
    ctx.quadraticCurveTo(cx + 92, 430, cx + 42, 346 + sway * 0.4);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.moveTo(cx - 56, shoulderY);
    ctx.quadraticCurveTo(cx - 98, 446, cx - 82, 498 + sway * 0.3);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx + 56, shoulderY);
    ctx.quadraticCurveTo(cx + 98, 446, cx + 82, 498 - sway * 0.3);
    ctx.stroke();
  }

  // --- Pill / Capsule Torso (Signature Lonewolf Silhouette!) ---
  const torsoTop = 342 + bob;
  const torsoH = 192;
  const torsoW = 128;

  ctx.beginPath();
  ctx.roundRect(cx - torsoW * 0.5, torsoTop, torsoW, torsoH, 58);
  ctx.fillStyle = pal.torso;
  ctx.fill();

  ctx.save();
  ctx.clip();
  // Soft inner edge shading
  ctx.fillStyle = pal.torsoShade;
  ctx.fillRect(cx + 18, torsoTop, 80, torsoH);
  ctx.fillStyle = "rgba(255,255,255,0.22)";
  ctx.fillRect(cx - 72, torsoTop, 36, torsoH);

  // Shirt front details per role
  if (role === "engineer") {
    // Red neckerchief scarf + vest buttons
    ctx.fillStyle = pal.accent;
    ctx.beginPath();
    ctx.moveTo(cx - 32, torsoTop);
    ctx.lineTo(cx + 32, torsoTop);
    ctx.lineTo(cx, torsoTop + 54);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 5;
    ctx.stroke();
    // Vest center line
    ctx.beginPath();
    ctx.moveTo(cx, torsoTop + 54);
    ctx.lineTo(cx, torsoTop + torsoH);
    ctx.stroke();
    ctx.fillStyle = "#ffe58a";
    for (const by of [418, 456, 492]) {
      ctx.beginPath();
      ctx.arc(cx - 14, by + bob, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  } else if (role === "boss") {
    // White collar shirt V + gold pocket watch chain
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.moveTo(cx - 28, torsoTop);
    ctx.lineTo(cx + 28, torsoTop);
    ctx.lineTo(cx, torsoTop + 64);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 5;
    ctx.stroke();
    // Gold pocket-watch chain
    ctx.strokeStyle = "#ffd14d";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(cx, torsoTop + 98);
    ctx.quadraticCurveTo(cx + 28, torsoTop + 132, cx + 48, torsoTop + 92);
    ctx.stroke();
  } else if (role === "mayor") {
    // Crisp bowtie + waistcoat buttons
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.moveTo(cx - 24, torsoTop);
    ctx.lineTo(cx + 24, torsoTop);
    ctx.lineTo(cx, torsoTop + 56);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = pal.accent;
    for (const by of [418, 452, 486]) {
      ctx.beginPath();
      ctx.arc(cx, by + bob, 6, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  ctx.strokeStyle = ink;
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.roundRect(cx - torsoW * 0.5, torsoTop, torsoW, torsoH, 58);
  ctx.stroke();

  // --- Optional Newspaper Prop Held Across Torso ---
  if (prop === "newspaper") {
    const nx = cx - 122;
    const ny = torsoTop + 42;
    ctx.fillStyle = "#f4edd9";
    ctx.strokeStyle = ink;
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.roundRect(nx, ny, 244, 240, 8);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = "#2b2520";
    ctx.font = "bold 20px Georgia, serif";
    ctx.textAlign = "center";
    ctx.fillText("THE RED MESA HERALD", cx, ny + 36);
    ctx.fillStyle = "#a32820";
    ctx.fillRect(nx + 16, ny + 48, 212, 5);
    ctx.fillStyle = ink;
    ctx.font = "900 32px Arial Black, sans-serif";
    ctx.fillText("FLAT IS", cx, ny + 96);
    ctx.fillText("FOREVER!", cx, ny + 132);
    // Tiny illustration line representing flat dam
    ctx.fillStyle = "#5a9bd4";
    ctx.fillRect(nx + 32, ny + 158, 72, 46);
    ctx.fillStyle = "#b55d3c";
    ctx.fillRect(nx + 104, ny + 150, 44, 54);
    ctx.fillStyle = "#e6b89c";
    ctx.fillRect(nx + 148, ny + 178, 62, 26);
  }

  // --- Big Round White Head (Signature 45-50% Chibi Ratio!) ---
  const headR = 114;
  const headY = 236 + bob;

  ctx.beginPath();
  ctx.arc(cx, headY, headR, 0, Math.PI * 2);
  if (expression === "purple_rage") {
    const grad = ctx.createLinearGradient(cx, headY - headR, cx, headY + headR);
    grad.addColorStop(0, poseVariant % 2 === 0 ? "#8e2eb8" : "#a82d9c");
    grad.addColorStop(0.65, "#9c33a8");
    grad.addColorStop(1, "#c43f79");
    ctx.fillStyle = grad;
  } else {
    ctx.fillStyle = "#ffffff";
  }
  ctx.fill();

  // Inner edge shadow & side hair peek
  ctx.save();
  ctx.clip();
  ctx.fillStyle =
    expression === "purple_rage" ? "rgba(0,0,0,0.16)" : "rgba(35,45,65,0.08)";
  ctx.beginPath();
  ctx.arc(cx + 38, headY + 24, headR, 0, Math.PI * 2);
  ctx.fill();

  // Simple hair tuft at left/side under hat
  ctx.fillStyle = pal.hair;
  ctx.beginPath();
  ctx.ellipse(cx - 76, headY - 46, 52, 44, -0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(cx + 80, headY - 42, 42, 36, 0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Thick black ink contour
  ctx.strokeStyle = ink;
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.arc(cx, headY, headR, 0, Math.PI * 2);
  ctx.stroke();

  // Hat sits cleanly atop head
  drawHat(ctx, role, cx, headY, headR, ink);

  // --- Facial Expressions ---
  const ey = headY - 2;

  if (expression === "neutral" || expression === "happy_wave") {
    // Relaxed curved brows
    ctx.strokeStyle = ink;
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(cx - 50, ey - 32);
    ctx.lineTo(cx - 20, ey - 35);
    ctx.moveTo(cx + 20, ey - 35);
    ctx.lineTo(cx + 50, ey - 32);
    ctx.stroke();

    if (prop === "teacup") {
      // Blissful closed sipping eyes
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.arc(cx - 32, ey + 2, 16, 0.1 * Math.PI, 0.9 * Math.PI, true);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx + 32, ey + 2, 16, 0.1 * Math.PI, 0.9 * Math.PI, true);
      ctx.stroke();
    } else {
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.ellipse(cx - 30, ey, 11, 14, 0, 0, Math.PI * 2);
      ctx.ellipse(cx + 30, ey, 11, 14, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Smile
    ctx.strokeStyle = ink;
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.arc(cx, headY + 32, expression === "happy_wave" ? 28 : 20, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();

    if (prop === "teacup") {
      // Little white teacup + saucer near mouth
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = ink;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.ellipse(cx, headY + 62, 34, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.roundRect(cx - 22, headY + 30, 44, 30, [4, 4, 16, 16]);
      ctx.fill();
      ctx.stroke();
    }
  } else if (expression === "side_eye") {
    ctx.strokeStyle = ink;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(cx - 52, ey - 36);
    ctx.lineTo(cx - 18, ey - 28);
    ctx.moveTo(cx + 18, ey - 40);
    ctx.lineTo(cx + 52, ey - 38);
    ctx.stroke();

    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.ellipse(cx - 16, ey + 2, 10, 12, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 42, ey + 2, 10, 12, 0, 0, Math.PI * 2);
    ctx.fill();

    // Smug crooked smirk
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(cx - 16, headY + 42);
    ctx.quadraticCurveTo(cx + 14, headY + 52, cx + 32, headY + 34);
    ctx.stroke();
  } else if (expression === "surprised") {
    ctx.strokeStyle = ink;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(cx - 34, ey - 36, 22, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + 34, ey - 36, 22, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();

    ctx.fillStyle = "#ffffff";
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.ellipse(cx - 34, ey, 24, 28, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(cx + 34, ey, 24, 28, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.arc(cx - 34, ey, 7, 0, Math.PI * 2);
    ctx.arc(cx + 34, ey, 7, 0, Math.PI * 2);
    ctx.fill();

    // Shocked O mouth
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.ellipse(cx, headY + 54, 22, 30, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Angry or Purple Rage!
    ctx.strokeStyle = ink;
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(cx - 64, ey - 34);
    ctx.lineTo(cx - 12, ey - 10);
    ctx.moveTo(cx + 64, ey - 34);
    ctx.lineTo(cx + 12, ey - 10);
    ctx.stroke();

    ctx.fillStyle = expression === "purple_rage" ? "#ffe6f5" : "#ffffff";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.ellipse(cx - 32, ey + 6, 18, 12, 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(cx + 32, ey + 6, 18, 12, -0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.arc(cx - 28, ey + 6, 5.5, 0, Math.PI * 2);
    ctx.arc(cx + 28, ey + 6, 5.5, 0, Math.PI * 2);
    ctx.fill();

    // Classic gritting box teeth (#)
    ctx.fillStyle = "#ffffff";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.roundRect(cx - 38, headY + 34, 76, 36, 10);
    ctx.fill();
    ctx.stroke();

    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx - 36, headY + 52);
    ctx.lineTo(cx + 36, headY + 52);
    ctx.moveTo(cx - 14, headY + 35);
    ctx.lineTo(cx - 14, headY + 69);
    ctx.moveTo(cx + 14, headY + 35);
    ctx.lineTo(cx + 14, headY + 69);
    ctx.stroke();

    // Signature comic steam puffs shooting out from both sides of head!
    if (expression === "purple_rage") {
      const py = headY - 62 + (poseVariant % 2 === 0 ? 0 : -12);
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = "#d0d7e2";
      ctx.lineWidth = 5;
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.arc(cx + side * 124, py, 24, 0, Math.PI * 2);
        ctx.arc(cx + side * 150, py - 24, 28, 0, Math.PI * 2);
        ctx.arc(cx + side * 130, py - 44, 20, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 2;
  tex.needsUpdate = true;
  return tex;
}

export const LonewolfCharacter: React.FC<LonewolfCharacterProps> = ({
  position,
  role,
  expression,
  prop = "none",
  scale = 1,
  rotationY = 0,
  flipX = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Deterministic stepped 12 fps cadence (contrasts with smooth 30 fps 3D camera)
  const stepIndex = Math.floor(
    (frame * VIDEO_CONFIG.characterStepFps) / Math.max(fps, 1),
  );
  const poseVariant = stepIndex % 2;

  const bobY =
    expression === "neutral" || expression === "side_eye" || expression === "happy_wave"
      ? Math.sin(stepIndex * 1.15) * 0.025
      : expression === "surprised"
        ? poseVariant === 0
          ? 0.14
          : 0.04
        : 0;

  const rageShakeX =
    expression === "purple_rage"
      ? Math.sin(stepIndex * 4.1) * 0.075
      : expression === "angry"
        ? Math.sin(stepIndex * 3.2) * 0.035
        : 0;
  const rageRotZ =
    expression === "purple_rage" ? Math.cos(stepIndex * 4.7) * 0.05 : 0;

  const { texture, depthMaterial } = useMemo(() => {
    const tex = drawCharacterTexture(role, expression, prop, poseVariant, flipX);
    const depthMat = new THREE.MeshDepthMaterial({
      depthPacking: THREE.RGBADepthPacking,
      map: tex,
      alphaTest: 0.5,
      side: THREE.DoubleSide,
    });
    return { texture: tex, depthMaterial: depthMat };
  }, [role, expression, prop, poseVariant, flipX]);

  useEffect(() => {
    return () => {
      texture.dispose();
      depthMaterial.dispose();
    };
  }, [texture, depthMaterial]);

  const bottomPad = ((TEX_H - SHOE_BOTTOM_Y) / TEX_H) * PLANE_H;

  return (
    <group
      name={`lonewolf-${role}`}
      position={[position[0] + rageShakeX, position[1] + bobY, position[2]]}
      rotation={[0, rotationY, rageRotZ]}
      scale={[scale, scale, scale]}
    >
      <mesh
        position={[0, PLANE_H * 0.5 - bottomPad, 0]}
        castShadow
        receiveShadow
        customDepthMaterial={depthMaterial}
      >
        <planeGeometry args={[PLANE_W, PLANE_H]} />
        <meshStandardMaterial
          map={texture}
          alphaTest={0.5}
          side={THREE.DoubleSide}
          roughness={0.88}
          metalness={0.0}
        />
      </mesh>
    </group>
  );
};
