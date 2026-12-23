import React, { useEffect, useMemo } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { VIDEO_CONFIG } from "../../config/theme";
import type {
  Character25DProps,
  CharacterAppearance,
  CharacterExpression,
  CharacterPose,
} from "./types";

const TEX_W = 560;
const TEX_H = 800;
const PLANE_W = 1.8;
const PLANE_H = 2.57;
const SHOE_BOTTOM_Y = 768;
const INK = "#121010";

function drawJointLimb(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  xm: number,
  ym: number,
  x1: number,
  y1: number,
  width: number,
) {
  ctx.strokeStyle = INK;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(xm, ym);
  ctx.lineTo(x1, y1);
  ctx.stroke();
}

function drawHeadgear(
  ctx: CanvasRenderingContext2D,
  app: CharacterAppearance,
  headR: number,
) {
  const hatCol = app.hatColor ?? app.primaryColor;
  ctx.save();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 10;

  switch (app.headgear) {
    case "engineer_cap":
      ctx.fillStyle = hatCol;
      ctx.beginPath();
      ctx.ellipse(-2, -headR + 18, 92, 42, -0.05, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.ellipse(10, -headR + 22, 102, 15, -0.03, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    case "hard_hat":
      ctx.fillStyle = app.hatColor ?? "#f2c12e";
      ctx.beginPath();
      ctx.arc(0, -headR + 20, 96, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.roundRect(-108, -headR + 10, 216, 20, 10);
      ctx.fill();
      ctx.stroke();
      // Center ridge
      ctx.beginPath();
      ctx.roundRect(-14, -headR - 78, 28, 76, 8);
      ctx.fill();
      ctx.stroke();
      break;
    case "top_hat":
      ctx.fillStyle = app.hatColor ?? "#1d1a21";
      ctx.beginPath();
      ctx.roundRect(-62, -headR - 74, 124, 94, 10);
      ctx.fill();
      ctx.fillStyle = app.accentColor;
      ctx.fillRect(-62, -headR - 4, 124, 16);
      ctx.strokeRect(-62, -headR - 74, 124, 94);
      ctx.beginPath();
      ctx.ellipse(0, -headR + 18, 102, 15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    case "bowler_hat":
      ctx.fillStyle = app.hatColor ?? "#252328";
      ctx.beginPath();
      ctx.arc(0, -headR + 16, 78, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.ellipse(0, -headR + 18, 108, 17, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    case "captain_hat":
      ctx.fillStyle = "#f4f6f8";
      ctx.beginPath();
      ctx.ellipse(0, -headR + 6, 104, 42, 0, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#183359";
      ctx.fillRect(-84, -headR + 2, 168, 24);
      ctx.strokeRect(-84, -headR + 2, 168, 24);
      ctx.fillStyle = app.accentColor;
      ctx.beginPath();
      ctx.arc(0, -headR - 8, 14, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(12, -headR + 26, 98, 13, 0, 0, Math.PI * 2);
      ctx.fillStyle = INK;
      ctx.fill();
      break;
    case "lab_hair":
      ctx.fillStyle = app.hairColor ?? "#d9dfe6";
      ctx.beginPath();
      ctx.arc(-84, -headR + 40, 38, 0, Math.PI * 2);
      ctx.arc(84, -headR + 36, 40, 0, Math.PI * 2);
      ctx.arc(-44, -headR - 4, 34, 0, Math.PI * 2);
      ctx.arc(28, -headR - 8, 36, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    case "pilot_helmet":
      ctx.fillStyle = app.hatColor ?? "#5c3d28";
      ctx.beginPath();
      ctx.arc(0, -10, headR + 12, Math.PI * 0.92, Math.PI * 2.08);
      ctx.stroke();
      ctx.fill();
      ctx.stroke();
      // Ear flaps
      ctx.beginPath();
      ctx.roundRect(-headR - 14, -18, 28, 72, 12);
      ctx.roundRect(headR - 14, -18, 28, 72, 12);
      ctx.fill();
      ctx.stroke();
      break;
    case "chef_hat":
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.roundRect(-64, -headR - 16, 128, 42, 6);
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(-42, -headR - 44, 38, 0, Math.PI * 2);
      ctx.arc(0, -headR - 58, 46, 0, Math.PI * 2);
      ctx.arc(42, -headR - 44, 38, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      break;
    case "classic_hood":
      ctx.fillStyle = hatCol;
      ctx.beginPath();
      ctx.arc(0, -2, headR + 20, Math.PI * 0.72, Math.PI * 2.28);
      ctx.lineWidth = 22;
      ctx.strokeStyle = hatCol;
      ctx.stroke();
      ctx.lineWidth = 10;
      ctx.strokeStyle = INK;
      ctx.stroke();
      break;
    case "burglar_beanie":
      ctx.fillStyle = app.hatColor ?? "#1c2229";
      ctx.beginPath();
      ctx.ellipse(0, -headR + 30, 106, 62, -0.04, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Ribbed cuff fold
      ctx.fillStyle = "#2b333d";
      ctx.beginPath();
      ctx.roundRect(-104, -headR + 14, 208, 28, 12);
      ctx.fill();
      ctx.stroke();
      break;
    case "art_beret":
      ctx.fillStyle = app.hatColor ?? "#6b2d8a";
      ctx.beginPath();
      ctx.ellipse(-10, -headR + 20, 114, 38, -0.18, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      // Beret top stem
      ctx.beginPath();
      ctx.moveTo(-18, -headR - 14);
      ctx.lineTo(-22, -headR - 32);
      ctx.stroke();
      break;
    case "none":
    default:
      break;
  }
  ctx.restore();
}

function drawEyewear(ctx: CanvasRenderingContext2D, app: CharacterAppearance) {
  if (!app.eyewear || app.eyewear === "none") return;
  ctx.save();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7;

  if (app.eyewear === "glasses") {
    ctx.fillStyle = "rgba(180,225,255,0.28)";
    ctx.beginPath();
    ctx.arc(-32, -2, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(32, -2, 24, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-8, -2);
    ctx.lineTo(8, -2);
    ctx.stroke();
  } else if (app.eyewear === "monocle") {
    ctx.strokeStyle = "#e0b33a";
    ctx.lineWidth = 7;
    ctx.fillStyle = "rgba(210,240,255,0.24)";
    ctx.beginPath();
    ctx.arc(32, -2, 25, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(57, 2);
    ctx.quadraticCurveTo(68, 48, 50, 92);
    ctx.stroke();
  } else if (app.eyewear === "domino_mask") {
    // Classic bandit domino eye mask
    ctx.fillStyle = "#16191f";
    ctx.beginPath();
    ctx.moveTo(-98, -28);
    ctx.quadraticCurveTo(0, -44, 98, -28);
    ctx.quadraticCurveTo(96, 28, 52, 26);
    ctx.quadraticCurveTo(0, 10, -52, 26);
    ctx.quadraticCurveTo(-96, 28, -98, -28);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Bright white cartoon eye cutouts inside mask
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.ellipse(-34, -4, 17, 13, 0, 0, Math.PI * 2);
    ctx.ellipse(34, -4, 17, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(-32, -4, 6.5, 0, Math.PI * 2);
    ctx.arc(36, -4, 6.5, 0, Math.PI * 2);
    ctx.fill();
  } else if (app.eyewear === "goggles") {
    const gy = app.headgear === "engineer_cap" || app.headgear === "pilot_helmet" ? -104 : -6;
    ctx.fillStyle = "#c99c3c";
    ctx.beginPath();
    ctx.arc(-28, gy, 21, 0, Math.PI * 2);
    ctx.arc(28, gy, 21, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#9be2ff";
    ctx.beginPath();
    ctx.arc(-28, gy, 13, 0, Math.PI * 2);
    ctx.arc(28, gy, 13, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function drawFacialHair(ctx: CanvasRenderingContext2D, app: CharacterAppearance) {
  if (!app.facialHair || app.facialHair === "none") return;
  const col = app.hairColor ?? "#2f251e";
  ctx.save();
  ctx.fillStyle = col;
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;

  if (app.facialHair === "mustache") {
    ctx.beginPath();
    ctx.moveTo(0, 22);
    ctx.quadraticCurveTo(-32, 6, -68, 28);
    ctx.quadraticCurveTo(-48, 42, -16, 30);
    ctx.lineTo(0, 32);
    ctx.lineTo(16, 30);
    ctx.quadraticCurveTo(48, 42, 68, 28);
    ctx.quadraticCurveTo(32, 6, 0, 22);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (app.facialHair === "beard") {
    ctx.beginPath();
    ctx.arc(0, 34, 68, 0.08 * Math.PI, 0.92 * Math.PI);
    ctx.quadraticCurveTo(0, 74, -66, 52);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (app.facialHair === "goatee") {
    ctx.beginPath();
    ctx.moveTo(-22, 66);
    ctx.quadraticCurveTo(0, 114, 22, 66);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

function drawOutfitDetail(
  ctx: CanvasRenderingContext2D,
  app: CharacterAppearance,
  torsoTop: number,
  torsoH: number,
) {
  ctx.save();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 5;

  switch (app.outfit) {
    case "suit_tie":
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.moveTo(-28, torsoTop);
      ctx.lineTo(28, torsoTop);
      ctx.lineTo(0, torsoTop + 62);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = app.accentColor;
      ctx.beginPath();
      ctx.moveTo(-11, torsoTop + 10);
      ctx.lineTo(11, torsoTop + 10);
      ctx.lineTo(15, torsoTop + 88);
      ctx.lineTo(0, torsoTop + 106);
      ctx.lineTo(-15, torsoTop + 88);
      ctx.closePath();
      ctx.fill();
      break;
    case "vest_boss":
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.moveTo(-28, torsoTop);
      ctx.lineTo(28, torsoTop);
      ctx.lineTo(0, torsoTop + 62);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = app.accentColor;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(0, torsoTop + 98);
      ctx.quadraticCurveTo(28, torsoTop + 132, 48, torsoTop + 92);
      ctx.stroke();
      break;
    case "lab_coat":
      ctx.fillStyle = app.accentColor;
      ctx.beginPath();
      ctx.moveTo(-18, torsoTop);
      ctx.lineTo(18, torsoTop);
      ctx.lineTo(14, torsoTop + torsoH);
      ctx.lineTo(-14, torsoTop + torsoH);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = INK;
      ctx.lineWidth = 5;
      ctx.strokeRect(-42, torsoTop + 90, 26, 28);
      break;
    case "uniform":
      ctx.fillStyle = app.accentColor;
      ctx.fillRect(-52, torsoTop + 18, 104, 14);
      for (const by of [62, 100, 138]) {
        ctx.beginPath();
        ctx.arc(0, torsoTop + by, 7, 0, Math.PI * 2);
        ctx.fill();
      }
      break;
    case "striped_hoodie":
      // Classic cartoon burglar stripes!
      ctx.fillStyle = "#e6eaef";
      for (let sy = torsoTop + 26; sy < torsoTop + torsoH; sy += 34) {
        ctx.fillRect(-72, sy, 144, 15);
      }
      ctx.strokeStyle = app.accentColor;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-14, torsoTop + 8);
      ctx.lineTo(-14, torsoTop + 50);
      ctx.moveTo(14, torsoTop + 8);
      ctx.lineTo(14, torsoTop + 50);
      ctx.stroke();
      break;
    case "trench_coat":
      // High-collar stylish critic coat + golden lapel trim
      ctx.fillStyle = "#f4f6f8";
      ctx.beginPath();
      ctx.moveTo(-22, torsoTop);
      ctx.lineTo(22, torsoTop);
      ctx.lineTo(0, torsoTop + 62);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = app.accentColor;
      ctx.fillRect(-66, torsoTop + 108, 132, 16);
      ctx.strokeStyle = INK;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-48, torsoTop + 4);
      ctx.lineTo(0, torsoTop + 68);
      ctx.lineTo(48, torsoTop + 4);
      ctx.stroke();
      break;
    case "hoodie":
      ctx.fillStyle = "rgba(0,0,0,0.16)";
      ctx.beginPath();
      ctx.roundRect(-42, torsoTop + 116, 84, 48, 12);
      ctx.fill();
      ctx.strokeStyle = app.accentColor;
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(-14, torsoTop + 12);
      ctx.lineTo(-14, torsoTop + 56);
      ctx.moveTo(14, torsoTop + 12);
      ctx.lineTo(14, torsoTop + 56);
      ctx.stroke();
      break;
    case "tunic":
      ctx.fillStyle = app.accentColor;
      ctx.fillRect(-66, torsoTop + 118, 132, 20);
      ctx.fillStyle = "#f2c94c";
      ctx.fillRect(-12, torsoTop + 116, 24, 24);
      break;
    case "work_shirt":
    default:
      ctx.fillStyle = app.accentColor;
      ctx.beginPath();
      ctx.moveTo(-30, torsoTop);
      ctx.lineTo(30, torsoTop);
      ctx.lineTo(0, torsoTop + 50);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, torsoTop + 50);
      ctx.lineTo(0, torsoTop + torsoH);
      ctx.stroke();
      break;
  }
  ctx.restore();
}

function drawHandProp(
  ctx: CanvasRenderingContext2D,
  prop: NonNullable<CharacterAppearance["handProp"]>,
  hx: number,
  hy: number,
  s: number,
  paddleNumber = "42",
) {
  ctx.save();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 7;

  if (prop === "wrench") {
    ctx.fillStyle = "#9aa7b5";
    ctx.beginPath();
    ctx.roundRect(hx - 10, hy - 58, 20, 72, 6);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(hx, hy - 66, 22, 0.35 * Math.PI, 2.15 * Math.PI);
    ctx.fill();
    ctx.stroke();
  } else if (prop === "clipboard") {
    ctx.fillStyle = "#a36c3e";
    ctx.beginPath();
    ctx.roundRect(hx - 36, hy - 44, 72, 92, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#f5f1e4";
    ctx.fillRect(hx - 26, hy - 30, 52, 66);
    ctx.fillStyle = "#333";
    for (let ly = -16; ly <= 22; ly += 14) {
      ctx.fillRect(hx - 18, hy + ly, 36, 4);
    }
  } else if (prop === "telescope") {
    ctx.fillStyle = "#d4a63a";
    ctx.beginPath();
    ctx.moveTo(hx - 8, hy);
    ctx.lineTo(hx + 84, hy - 32);
    ctx.lineTo(hx + 90, hy - 8);
    ctx.lineTo(hx - 4, hy + 18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (prop === "megaphone") {
    ctx.fillStyle = "#d93b3b";
    ctx.beginPath();
    ctx.moveTo(hx, hy);
    ctx.lineTo(hx + 68, hy - 36);
    ctx.lineTo(hx + 68, hy + 28);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#f4f6f8";
    ctx.beginPath();
    ctx.ellipse(hx + 68, hy - 4, 12, 32, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (prop === "grinder") {
    ctx.fillStyle = "#e05828";
    ctx.beginPath();
    ctx.roundRect(hx - 34, hy - 18, 72, 34, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#b8c7d4";
    ctx.beginPath();
    ctx.arc(hx + 54, hy, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#fff176";
    ctx.beginPath();
    ctx.arc(hx + 76, hy, 11 + (s > 0 ? 4 : 0), 0, Math.PI * 2);
    ctx.fill();
  } else if (prop === "trowel") {
    ctx.fillStyle = "#b8c4cf";
    ctx.beginPath();
    ctx.moveTo(hx + 6, hy - 18);
    ctx.lineTo(hx + 56, hy - 2);
    ctx.lineTo(hx + 6, hy + 14);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (prop === "cane") {
    ctx.strokeStyle = "#3a291a";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(hx, hy);
    ctx.lineTo(hx + 12, hy + 220);
    ctx.stroke();
    ctx.fillStyle = "#f2c94c";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(hx, hy - 4, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (prop === "magnifying_glass") {
    // Gold-rimmed magnifying glass held by art critic!
    ctx.strokeStyle = "#4a2c14";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(hx - 4, hy + 8);
    ctx.lineTo(hx + 24, hy - 22);
    ctx.stroke();
    ctx.strokeStyle = "#e0b33a";
    ctx.lineWidth = 9;
    ctx.fillStyle = "rgba(180,232,255,0.45)";
    ctx.beginPath();
    ctx.arc(hx + 46, hy - 46, 34, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 4;
    ctx.stroke();
  } else if (prop === "money_bag") {
    ctx.fillStyle = "#d9b44a";
    ctx.beginPath();
    ctx.arc(hx + 6, hy + 24, 42, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#c29d38";
    ctx.beginPath();
    ctx.moveTo(hx - 14, hy - 14);
    ctx.lineTo(hx + 26, hy - 14);
    ctx.lineTo(hx + 16, hy - 34);
    ctx.lineTo(hx - 4, hy - 34);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#2b4f26";
    ctx.font = "900 44px Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("$", hx + 6, hy + 40);
  } else if (prop === "painting_scroll") {
    ctx.fillStyle = "#f2e7ce";
    ctx.beginPath();
    ctx.roundRect(hx - 16, hy - 48, 32, 108, 12);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#e63946";
    ctx.fillRect(hx - 16, hy - 4, 32, 12);
  } else if (prop === "crayon_cat") {
    // Mini framed crayon cat doodle held by burglar!
    ctx.fillStyle = "#d4af37";
    ctx.beginPath();
    ctx.roundRect(hx - 42, hy - 54, 84, 96, 6);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#fffbf0";
    ctx.fillRect(hx - 32, hy - 44, 64, 76);
    ctx.strokeStyle = "#e63946";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(hx, hy - 10, 14, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(hx - 12, hy - 20); ctx.lineTo(hx - 10, hy - 34); ctx.lineTo(hx - 2, hy - 22);
    ctx.moveTo(hx + 12, hy - 20); ctx.lineTo(hx + 10, hy - 34); ctx.lineTo(hx + 2, hy - 22);
    ctx.stroke();
  } else if (prop === "auction_paddle") {
    ctx.strokeStyle = "#5c3a21";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(hx, hy + 10);
    ctx.lineTo(hx, hy - 44);
    ctx.stroke();
    ctx.fillStyle = "#f8f3e6";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(hx, hy - 78, 38, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#b82424";
    ctx.font = "900 32px Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText(paddleNumber, hx, hy - 66);
  } else if (prop === "gavel") {
    ctx.strokeStyle = "#4a2c14";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(hx, hy + 12);
    ctx.lineTo(hx + 46, hy - 54);
    ctx.stroke();
    ctx.fillStyle = "#6e3d1a";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 6;
    ctx.save();
    ctx.translate(hx + 46, hy - 54);
    ctx.rotate(-0.65);
    ctx.beginPath();
    ctx.roundRect(-28, -16, 56, 32, 6);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  ctx.restore();
}

function resolveExpression(
  pose: CharacterPose,
  expr: CharacterExpression,
): Exclude<CharacterExpression, "auto"> {
  if (expr !== "auto") return expr;
  switch (pose) {
    case "laughing_lean":
      return "laughing";
    case "sipping_tea":
      return "bliss";
    case "shocked_lean":
    case "panicking_run":
      return "surprised";
    case "pointing_angry":
      return "angry";
    default:
      return "neutral";
  }
}

function drawModularCharacter(
  app: CharacterAppearance,
  pose: CharacterPose,
  exprInput: CharacterExpression,
  stepVariant: number,
  flipX: boolean,
  customPaperCanvas?: HTMLCanvasElement,
  paddleNumber = "42",
): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = TEX_W;
  c.height = TEX_H;
  const ctx = c.getContext("2d");
  if (!ctx) {
    const fb = new THREE.CanvasTexture(c);
    fb.colorSpace = THREE.SRGBColorSpace;
    return fb;
  }

  ctx.clearRect(0, 0, TEX_W, TEX_H);
  if (flipX) {
    ctx.translate(TEX_W, 0);
    ctx.scale(-1, 1);
  }

  const expr = resolveExpression(pose, exprInput);
  const s = stepVariant % 2 === 0 ? 1 : -1;
  const cx = TEX_W * 0.5;
  const skin = app.skinTone ?? "#ffffff";
  const handProp = app.handProp ?? "none";

  let torsoTilt = 0;
  let hipX = cx;
  let hipY = 532;
  let headTilt = 0;
  if (pose === "working_tool") {
    torsoTilt = 0.32;
    hipX = cx - 32;
    hipY = 548 + s * 6;
    headTilt = 0.14;
  } else if (pose === "pointing_angry") {
    torsoTilt = 0.22;
    hipX = cx - 18;
    hipY = 532 + s * 4;
    headTilt = 0.08;
  } else if (pose === "laughing_lean") {
    torsoTilt = -0.24 + s * 0.04;
    hipX = cx + 10;
    headTilt = -0.18;
  } else if (pose === "panicking_run") {
    torsoTilt = 0.32;
    hipX = cx - 12;
    hipY = 520 + (s > 0 ? -12 : 8);
  } else if (pose === "sitting_dangling") {
    torsoTilt = 0.05;
    hipY = 550;
  } else if (pose === "inspecting_blueprint") {
    torsoTilt = 0.18;
    hipX = cx - 14;
    hipY = 536 + s * 3;
    headTilt = 0.2;
  } else if (pose === "shocked_lean") {
    torsoTilt = -0.28;
    hipX = cx + 16;
    headTilt = -0.14;
  }

  // --- Articulated Legs ---
  if (pose === "sitting_dangling") {
    const swing = s * 22;
    drawJointLimb(ctx, hipX - 24, hipY, hipX - 42, hipY + 95, hipX - 44 + swing, SHOE_BOTTOM_Y - 12, 18);
    drawJointLimb(ctx, hipX + 24, hipY, hipX + 42, hipY + 95, hipX + 44 - swing, SHOE_BOTTOM_Y - 12, 18);
  } else if (pose === "panicking_run") {
    drawJointLimb(ctx, hipX - 18, hipY, hipX - 66 * s, 636, hipX - 88 * s, SHOE_BOTTOM_Y - 16, 18);
    drawJointLimb(ctx, hipX + 18, hipY, hipX + 76 * s, 622, hipX + 94 * s, SHOE_BOTTOM_Y - 12, 18);
  } else {
    const spread = pose === "pointing_angry" || pose === "working_tool" ? 56 : 40;
    drawJointLimb(ctx, hipX - 22, hipY, hipX - spread - 6, 650, hipX - spread, SHOE_BOTTOM_Y - 12, 18);
    drawJointLimb(ctx, hipX + 22, hipY, hipX + spread + 6, 650, hipX + spread, SHOE_BOTTOM_Y - 12, 18);
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.ellipse(hipX - spread - 6, SHOE_BOTTOM_Y - 12, 24, 12, 0, 0, Math.PI * 2);
    ctx.ellipse(hipX + spread + 10, SHOE_BOTTOM_Y - 12, 24, 12, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // --- Torso + Head + Articulated Arms ---
  ctx.save();
  ctx.translate(hipX, hipY);
  ctx.rotate(torsoTilt);
  const torsoW = 128;
  const torsoH = 190;
  const torsoTop = -torsoH;
  const shY = torsoTop + 36;

  // Torso capsule
  ctx.beginPath();
  ctx.roundRect(-torsoW * 0.5, torsoTop, torsoW, torsoH, 58);
  ctx.fillStyle = app.primaryColor;
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = "rgba(0,0,0,0.18)";
  ctx.fillRect(18, torsoTop, 80, torsoH);
  ctx.fillStyle = "rgba(255,255,255,0.22)";
  ctx.fillRect(-70, torsoTop, 36, torsoH);
  drawOutfitDetail(ctx, app, torsoTop, torsoH);
  ctx.restore();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.roundRect(-torsoW * 0.5, torsoTop, torsoW, torsoH, 58);
  ctx.stroke();

  // Head
  ctx.save();
  ctx.translate(0, torsoTop - 94);
  ctx.rotate(headTilt);
  const headR = 114;

  ctx.beginPath();
  ctx.arc(0, 0, headR, 0, Math.PI * 2);
  if (expr === "purple_rage") {
    const g = ctx.createLinearGradient(0, -headR, 0, headR);
    g.addColorStop(0, s > 0 ? "#8a29b8" : "#ad2b91");
    g.addColorStop(0.65, "#9c30a8");
    g.addColorStop(1, "#c93f74");
    ctx.fillStyle = g;
  } else {
    ctx.fillStyle = skin;
  }
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = "rgba(35,45,65,0.08)";
  ctx.beginPath();
  ctx.arc(38, 22, headR, 0, Math.PI * 2);
  ctx.fill();
  if (app.headgear !== "lab_hair") {
    ctx.fillStyle = app.hairColor ?? "#543c2c";
    ctx.beginPath();
    ctx.ellipse(-78, -48, 52, 42, -0.35, 0, Math.PI * 2);
    ctx.ellipse(80, -44, 42, 36, 0.35, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.arc(0, 0, headR, 0, Math.PI * 2);
  ctx.stroke();

  drawHeadgear(ctx, app, headR);

  // Expressions
  if (expr === "laughing") {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(-48, -14); ctx.lineTo(-20, -4); ctx.lineTo(-48, 8);
    ctx.moveTo(48, -14); ctx.lineTo(20, -4); ctx.lineTo(48, 8);
    ctx.stroke();
    ctx.fillStyle = "#8a1e2e";
    ctx.beginPath();
    ctx.arc(0, 38, 36, 0, Math.PI);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  } else if (expr === "bliss") {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.arc(-32, -2, 16, 0.1 * Math.PI, 0.9 * Math.PI, true);
    ctx.moveTo(16, 0);
    ctx.arc(32, -2, 16, 0.1 * Math.PI, 0.9 * Math.PI, true);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 32, 18, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  } else if (expr === "surprised") {
    ctx.fillStyle = "#ffffff";
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.ellipse(-34, -2, 24, 28, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(34, -2, 24, 28, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(-34, -2, 6, 0, Math.PI * 2);
    ctx.arc(34, -2, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(0, 52, 22, 30, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (expr === "angry" || expr === "purple_rage") {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(-62, -34); ctx.lineTo(-10, -10);
    ctx.moveTo(62, -34); ctx.lineTo(10, -10);
    ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.ellipse(-32, 4, 18, 12, 0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(32, 4, 18, 12, -0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(-28, 4, 5.5, 0, Math.PI * 2);
    ctx.arc(28, 4, 5.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.roundRect(-38, 36, 76, 36, 10); ctx.fill(); ctx.stroke();
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-36, 54); ctx.lineTo(36, 54);
    ctx.moveTo(-14, 37); ctx.lineTo(-14, 71);
    ctx.moveTo(14, 37); ctx.lineTo(14, 71);
    ctx.stroke();

    if (expr === "purple_rage") {
      const py = -62 + (s > 0 ? 0 : -12);
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = "#cbd5e1";
      ctx.lineWidth = 5;
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.arc(side * 126, py, 24, 0, Math.PI * 2);
        ctx.arc(side * 156, py - 24, 28, 0, Math.PI * 2);
        ctx.arc(side * 134, py - 48, 22, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
      }
    }
  } else if (expr === "side_eye") {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(-50, -34); ctx.lineTo(-16, -26);
    ctx.moveTo(16, -38); ctx.lineTo(50, -36);
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.ellipse(-16, 2, 10, 12, 0, 0, Math.PI * 2);
    ctx.ellipse(42, 2, 10, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-16, 42);
    ctx.quadraticCurveTo(14, 52, 32, 34);
    ctx.stroke();
  } else {
    ctx.strokeStyle = INK;
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(-48, -30); ctx.lineTo(-16, -28);
    ctx.moveTo(16, -28); ctx.lineTo(48, -30);
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.ellipse(-28, -2, 10, 14, 0, 0, Math.PI * 2);
    ctx.ellipse(28, -2, 10, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, 34, pose === "happy_wave" ? 28 : 20, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  }

  drawEyewear(ctx, app);
  drawFacialHair(ctx, app);
  ctx.restore(); // end head

  // --- Arms & Directly Held Props ---
  if (pose === "working_tool") {
    const gx = 104;
    const gy = shY + 56 + s * 6;
    drawJointLimb(ctx, -40, shY, 24, shY + 86, gx - 24, gy, 15);
    drawJointLimb(ctx, 56, shY, 74, shY + 62, gx + 4, gy - 6, 15);
    drawHandProp(ctx, handProp !== "none" ? handProp : "grinder", gx, gy, s, paddleNumber);
  } else if (pose === "pointing_angry") {
    drawJointLimb(ctx, -56, shY, -108, shY + 56, -86, shY + 114, 15);
    const px = 178;
    const py = shY - 34 + s * 5;
    drawJointLimb(ctx, 56, shY, 124, shY - 8, px, py, 16);
    if (handProp !== "none") {
      drawHandProp(ctx, handProp, px, py, s, paddleNumber);
    } else {
      ctx.fillStyle = expr === "purple_rage" ? "#8a29b8" : skin;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(px, py, 16, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
    }
  } else if (pose === "sipping_tea") {
    const cupX = 28;
    const cupY = torsoTop - 32 + s * 2;
    drawJointLimb(ctx, -56, shY, -78, shY + 56, cupX - 28, cupY + 12, 14);
    drawJointLimb(ctx, 56, shY, 96, shY + 18, cupX + 32, cupY - 4, 14);
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.ellipse(cupX, cupY + 14, 34, 9, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.roundRect(cupX - 22, cupY - 16, 44, 29, [4, 4, 15, 15]);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(cupX - 28, cupY + 12, 8, 0, Math.PI * 2);
    ctx.arc(cupX + 32, cupY - 3, 8, 0, Math.PI * 2);
    ctx.fill();
  } else if (pose === "happy_wave") {
    drawJointLimb(ctx, -56, shY, -100, shY + 62, -84, shY + 118, 15);
    drawJointLimb(ctx, 56, shY - 6, 128, shY - 60, 148 + s * 10, shY - 150, 15);
  } else if (pose === "laughing_lean") {
    drawJointLimb(ctx, -56, shY, -82, shY + 66, -18, shY + 92, 15);
    drawJointLimb(ctx, 56, shY, 108, shY + 42, 46, shY + 86, 15);
  } else if (pose === "panicking_run") {
    drawJointLimb(ctx, -56, shY, -118, shY - 22 * s, -148, shY - 62 * s, 15);
    drawJointLimb(ctx, 56, shY, 122, shY + 18 * s, 156, shY - 28 * s, 15);
  } else if (pose === "shocked_lean") {
    drawJointLimb(ctx, -56, shY, -124, shY - 38, -158, shY - 112, 15);
    drawJointLimb(ctx, 56, shY, 124, shY - 38, 158, shY - 112, 15);
  } else {
    drawJointLimb(ctx, -56, shY, -90, shY + 62, -74, shY + 118, 14);
    drawJointLimb(ctx, 56, shY, 96, shY + 54, 106, shY + 92, 14);
    if (handProp !== "none" && handProp !== "newspaper") {
      drawHandProp(ctx, handProp, 106, shY + 92, s, paddleNumber);
    }
  }

  // Optional newspaper firmly gripped by both hands
  if (handProp === "newspaper" && customPaperCanvas) {
    const nw = 240;
    const nh = 315;
    const nx = -nw * 0.5;
    const ny = shY + 6;
    ctx.drawImage(customPaperCanvas, nx, ny, nw, nh);
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(nx + 4, ny + 140, 12, 0, Math.PI * 2);
    ctx.arc(nx + nw - 4, ny + 140, 12, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore(); // end torso

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 2;
  tex.needsUpdate = true;
  return tex;
}

/**
 * v4 Modular Dynamic-Cast 2.5D Character:
 * - Flexible `CharacterAppearance` wardrobe & prop system
 * - Stepped 12 fps cartoon cadence + accurate silhouette castShadow
 * - Zero hardcoded engineer/boss recycling!
 */
export const Character25D: React.FC<Character25DProps> = ({
  position,
  appearance,
  pose = "neutral",
  expression = "auto",
  scale = 1,
  rotationY = 0,
  flipX = false,
  customPaperCanvas,
  paddleNumber = "42",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stepIndex = Math.floor((frame * VIDEO_CONFIG.characterStepFps) / Math.max(fps, 1));
  const stepVariant = stepIndex % 2;

  const isRage = expression === "purple_rage";
  const shakeX = isRage ? Math.sin(stepIndex * 4.3) * 0.08 : 0;
  const rotZ = isRage ? Math.cos(stepIndex * 5.1) * 0.045 : 0;

  const appearanceKey = JSON.stringify(appearance);

  const { texture, depthMaterial } = useMemo(() => {
    const tex = drawModularCharacter(
      appearance,
      pose,
      expression,
      stepVariant,
      flipX,
      customPaperCanvas,
      paddleNumber,
    );
    const depthMat = new THREE.MeshDepthMaterial({
      depthPacking: THREE.RGBADepthPacking,
      map: tex,
      alphaTest: 0.5,
      side: THREE.DoubleSide,
    });
    return { texture: tex, depthMaterial: depthMat };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [appearanceKey, pose, expression, stepVariant, flipX, customPaperCanvas, paddleNumber]);

  useEffect(() => {
    return () => {
      texture.dispose();
      depthMaterial.dispose();
    };
  }, [texture, depthMaterial]);

  const bottomPad = ((TEX_H - SHOE_BOTTOM_Y) / TEX_H) * PLANE_H;

  return (
    <group
      name="v4-character-25d"
      position={[position[0] + shakeX, position[1], position[2]]}
      rotation={[0, rotationY, rotZ]}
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
          roughness={0.86}
        />
      </mesh>
    </group>
  );
};
