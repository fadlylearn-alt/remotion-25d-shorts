import React, { useEffect, useMemo } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { VIDEO_CONFIG } from "../../config/theme";
import { createSkywardPostTexture } from "../world/JetDiegeticProps";

export type JetCharacterRole = "engineer" | "boss" | "vip" | "newsboy";

export type JetPosePreset =
  | "working_tool"
  | "pointing_angry"
  | "laughing_lean"
  | "sipping_tea"
  | "panicking_run"
  | "sitting_dangling"
  | "inspecting_blueprint"
  | "shocked_lean";

export interface ArticulatedCharacterProps {
  position: [number, number, number];
  role: JetCharacterRole;
  pose: JetPosePreset;
  purpleRage?: boolean;
  scale?: number;
  rotationY?: number;
  flipX?: boolean;
  /** Optional custom newspaper HTMLCanvasElement when role === "newsboy" */
  customPaperCanvas?: HTMLCanvasElement;
}

const TEX_W = 560;
const TEX_H = 800;
const PLANE_W = 1.8;
const PLANE_H = 2.57;
const SHOE_BOTTOM_Y = 768;

const ROLE_COLORS: Record<
  JetCharacterRole,
  { suit: string; shade: string; tie: string; hair: string; hat: string }
> = {
  engineer: {
    suit: "#1e9b8a",
    shade: "#126b5f",
    tie: "#d63b3b",
    hair: "#5a3d28",
    hat: "#28578f",
  },
  boss: {
    suit: "#c99628",
    shade: "#946a14",
    tie: "#8c1f2e",
    hair: "#3c3532",
    hat: "#242226",
  },
  vip: {
    suit: "#6d4299",
    shade: "#4a296b",
    tie: "#f2c94c",
    hair: "#524c4a",
    hat: "#1d1a21",
  },
  newsboy: {
    suit: "#5d6875",
    shade: "#404852",
    tie: "#c9463c",
    hair: "#5c422c",
    hat: "#4e565e",
  },
};

function drawJointLimb(
  ctx: CanvasRenderingContext2D,
  x0: number,
  y0: number,
  xm: number,
  ym: number,
  x1: number,
  y1: number,
  width: number,
  ink = "#121010",
) {
  ctx.strokeStyle = ink;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(xm, ym);
  ctx.lineTo(x1, y1);
  ctx.stroke();
}

function drawArticulatedTexture(
  role: JetCharacterRole,
  pose: JetPosePreset,
  purpleRage: boolean,
  stepVariant: number,
  flipX: boolean,
  paperCanvas?: HTMLCanvasElement,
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

  const col = ROLE_COLORS[role];
  const ink = "#121010";
  const cx = TEX_W * 0.5;
  const s = stepVariant % 2 === 0 ? 1 : -1;

  // Dynamic torso tilt & hip offset per pose (TRUE acting silhouette!)
  let torsoTilt = 0;
  let hipX = cx;
  let hipY = 532;
  let headTilt = 0;

  if (pose === "working_tool") {
    torsoTilt = 0.34;
    hipX = cx - 34;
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
    hipY = 534;
    headTilt = -0.18;
  } else if (pose === "sipping_tea") {
    torsoTilt = -0.05;
    hipY = 530 + s * 3;
    headTilt = -0.04;
  } else if (pose === "panicking_run") {
    torsoTilt = 0.32;
    hipX = cx - 12;
    hipY = 520 + (stepVariant % 2 === 0 ? -12 : 8);
    headTilt = 0.1;
  } else if (pose === "sitting_dangling") {
    torsoTilt = 0.06;
    hipY = 550;
  } else if (pose === "inspecting_blueprint" && role !== "newsboy") {
    torsoTilt = 0.2;
    hipX = cx - 16;
    hipY = 538 + s * 3;
    headTilt = 0.22;
  } else if (pose === "shocked_lean") {
    torsoTilt = -0.28;
    hipX = cx + 16;
    hipY = 532 + s * 5;
    headTilt = -0.14;
  }

  // --- Articulated Legs (upper thigh -> knee -> shin -> shoe) ---
  if (pose === "sitting_dangling") {
    const swing = s * 22;
    drawJointLimb(ctx, hipX - 24, hipY, hipX - 42, hipY + 95, hipX - 44 + swing, SHOE_BOTTOM_Y - 12, 18, ink);
    drawJointLimb(ctx, hipX + 24, hipY, hipX + 42, hipY + 95, hipX + 44 - swing, SHOE_BOTTOM_Y - 12, 18, ink);
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.ellipse(hipX - 44 + swing + 12, SHOE_BOTTOM_Y - 12, 24, 12, 0, 0, Math.PI * 2);
    ctx.ellipse(hipX + 44 - swing + 12, SHOE_BOTTOM_Y - 12, 24, 12, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (pose === "panicking_run") {
    drawJointLimb(ctx, hipX - 18, hipY, hipX - 66 * s, 636, hipX - 88 * s, SHOE_BOTTOM_Y - 16, 18, ink);
    drawJointLimb(ctx, hipX + 18, hipY, hipX + 76 * s, 622, hipX + 94 * s, SHOE_BOTTOM_Y - 12, 18, ink);
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.ellipse(hipX - 88 * s + 12, SHOE_BOTTOM_Y - 16, 24, 12, 0.25, 0, Math.PI * 2);
    ctx.ellipse(hipX + 94 * s + 12, SHOE_BOTTOM_Y - 12, 24, 12, -0.2, 0, Math.PI * 2);
    ctx.fill();
  } else if (pose === "working_tool") {
    // Bent braced stance
    drawJointLimb(ctx, hipX - 24, hipY, hipX - 58, 650, hipX - 66, SHOE_BOTTOM_Y - 12, 18, ink);
    drawJointLimb(ctx, hipX + 26, hipY, hipX + 64, 652, hipX + 46, SHOE_BOTTOM_Y - 12, 18, ink);
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.ellipse(hipX - 56, SHOE_BOTTOM_Y - 12, 25, 12, 0, 0, Math.PI * 2);
    ctx.ellipse(hipX + 58, SHOE_BOTTOM_Y - 12, 25, 12, 0, 0, Math.PI * 2);
    ctx.fill();
  } else {
    const spread = pose === "pointing_angry" || pose === "shocked_lean" ? 56 : 40;
    drawJointLimb(ctx, hipX - 22, hipY, hipX - spread - 6, 650, hipX - spread, SHOE_BOTTOM_Y - 12, 18, ink);
    drawJointLimb(ctx, hipX + 22, hipY, hipX + spread + 6, 650, hipX + spread, SHOE_BOTTOM_Y - 12, 18, ink);
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.ellipse(hipX - spread - 6, SHOE_BOTTOM_Y - 12, 24, 12, 0, 0, Math.PI * 2);
    ctx.ellipse(hipX + spread + 10, SHOE_BOTTOM_Y - 12, 24, 12, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // --- Articulated Upper Body Transform (Torso + Head + Arms) ---
  ctx.save();
  ctx.translate(hipX, hipY);
  ctx.rotate(torsoTilt);

  const torsoW = 128;
  const torsoH = 190;
  const torsoTop = -torsoH;
  const shY = torsoTop + 36;

  // Back arm drawn behind torso where natural
  if (pose === "pointing_angry") {
    drawJointLimb(ctx, -56, shY, -110, shY + 56, -86, shY + 114 + s * 6, 15, ink);
  }

  // Capsule Torso
  ctx.beginPath();
  ctx.roundRect(-torsoW * 0.5, torsoTop, torsoW, torsoH, 58);
  ctx.fillStyle = col.suit;
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = col.shade;
  ctx.fillRect(18, torsoTop, 80, torsoH);
  ctx.fillStyle = "rgba(255,255,255,0.22)";
  ctx.fillRect(-70, torsoTop, 36, torsoH);
  // Shirt collar / tie / suspenders detail
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.moveTo(-28, torsoTop);
  ctx.lineTo(28, torsoTop);
  ctx.lineTo(0, torsoTop + 60);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = col.tie;
  ctx.beginPath();
  ctx.moveTo(-11, torsoTop + 10);
  ctx.lineTo(11, torsoTop + 10);
  ctx.lineTo(16, torsoTop + 88);
  ctx.lineTo(0, torsoTop + 106);
  ctx.lineTo(-16, torsoTop + 88);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 13;
  ctx.beginPath();
  ctx.roundRect(-torsoW * 0.5, torsoTop, torsoW, torsoH, 58);
  ctx.stroke();

  // --- Head ---
  ctx.save();
  ctx.translate(0, torsoTop - 94);
  ctx.rotate(headTilt);
  const headR = 114;

  ctx.beginPath();
  ctx.arc(0, 0, headR, 0, Math.PI * 2);
  if (purpleRage) {
    const grad = ctx.createLinearGradient(0, -headR, 0, headR);
    grad.addColorStop(0, s > 0 ? "#8a29b8" : "#ad2b91");
    grad.addColorStop(0.65, "#9c30a8");
    grad.addColorStop(1, "#c93f74");
    ctx.fillStyle = grad;
  } else {
    ctx.fillStyle = "#ffffff";
  }
  ctx.fill();
  ctx.save();
  ctx.clip();
  ctx.fillStyle = purpleRage ? "rgba(0,0,0,0.16)" : "rgba(35,45,65,0.08)";
  ctx.beginPath();
  ctx.arc(38, 22, headR, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = col.hair;
  ctx.beginPath();
  ctx.ellipse(-78, -48, 52, 42, -0.35, 0, Math.PI * 2);
  ctx.ellipse(80, -44, 42, 36, 0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = ink;
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.arc(0, 0, headR, 0, Math.PI * 2);
  ctx.stroke();

  // Role hats
  ctx.strokeStyle = ink;
  ctx.lineWidth = 10;
  if (role === "engineer") {
    ctx.fillStyle = col.hat;
    ctx.beginPath();
    ctx.ellipse(-2, -headR + 18, 92, 42, -0.05, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#1c3e6b";
    ctx.beginPath();
    ctx.ellipse(10, -headR + 22, 102, 15, -0.03, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // Aviation goggles resting on cap brim!
    ctx.fillStyle = "#c99c3c";
    ctx.beginPath();
    ctx.arc(-28, -headR + 10, 20, 0, Math.PI * 2);
    ctx.arc(22, -headR + 10, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#9be2ff";
    ctx.beginPath();
    ctx.arc(-28, -headR + 10, 12, 0, Math.PI * 2);
    ctx.arc(22, -headR + 10, 12, 0, Math.PI * 2);
    ctx.fill();
  } else if (role === "boss") {
    ctx.fillStyle = col.hat;
    ctx.beginPath();
    ctx.arc(0, -headR + 16, 78, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, -headR + 18, 108, 17, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else if (role === "vip") {
    ctx.fillStyle = col.hat;
    ctx.beginPath();
    ctx.roundRect(-62, -headR - 72, 124, 92, 10);
    ctx.fill();
    ctx.fillStyle = "#f2c94c";
    ctx.fillRect(-62, -headR - 2, 124, 16);
    ctx.strokeRect(-62, -headR - 72, 124, 92);
    ctx.beginPath();
    ctx.ellipse(0, -headR + 18, 100, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else {
    ctx.fillStyle = col.hat;
    ctx.beginPath();
    ctx.arc(0, -headR + 16, 74, Math.PI, 0);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(14, -headR + 20, 92, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Faces per pose
  if (pose === "laughing_lean") {
    ctx.strokeStyle = ink;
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
  } else if (pose === "sipping_tea") {
    ctx.strokeStyle = ink;
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.arc(-32, -2, 16, 0.1 * Math.PI, 0.9 * Math.PI, true);
    ctx.moveTo(16, 0);
    ctx.arc(32, -2, 16, 0.1 * Math.PI, 0.9 * Math.PI, true);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 32, 18, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  } else if (pose === "shocked_lean" || pose === "panicking_run") {
    ctx.fillStyle = "#ffffff";
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.ellipse(-34, -2, 24, 28, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(34, -2, 24, 28, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.arc(-34, -2, 6, 0, Math.PI * 2);
    ctx.arc(34, -2, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(0, 52, 22, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    // Panic sweat drops
    ctx.fillStyle = "#69c7ff";
    ctx.beginPath();
    ctx.ellipse(-102, -46 + s * 6, 9, 15, 0.3, 0, Math.PI * 2);
    ctx.fill();
  } else if (pose === "pointing_angry" || purpleRage) {
    ctx.strokeStyle = ink;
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
    ctx.fillStyle = ink;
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

    // Billowing kettle steam puffs on purpleRage!
    if (purpleRage) {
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
  } else {
    // Focused / neutral eyes
    ctx.strokeStyle = ink;
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(-48, -30); ctx.lineTo(-16, -28);
    ctx.moveTo(16, -28); ctx.lineTo(48, -30);
    ctx.stroke();
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.ellipse(-28, -2, 10, 14, 0, 0, Math.PI * 2);
    ctx.ellipse(28, -2, 10, 14, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.arc(0, 34, 20, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  }

  // Boss signature bushy handlebar mustache!
  if (role === "boss") {
    ctx.fillStyle = "#2b211c";
    ctx.strokeStyle = ink;
    ctx.lineWidth = 5;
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
  }
  ctx.restore(); // End head transform

  // --- Articulated Foreground Arms & HAND-HELD Props (ZERO floating props!) ---
  if (pose === "working_tool") {
    // Both hands firmly gripping a steel angle-grinder tool
    const gx = 104;
    const gy = shY + 56 + s * 6;
    drawJointLimb(ctx, -40, shY, 24, shY + 86, gx - 24, gy, 15, ink);
    drawJointLimb(ctx, 56, shY, 74, shY + 62, gx + 4, gy - 6, 15, ink);
    // Grinder body & bright cutting disc
    ctx.fillStyle = "#e05828";
    ctx.strokeStyle = ink;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.roundRect(gx - 34, gy - 18, 72, 34, 8);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#b8c7d4";
    ctx.beginPath();
    ctx.arc(gx + 54, gy, 28, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    // Bright spark dot at cutting tip
    ctx.fillStyle = "#fff176";
    ctx.beginPath();
    ctx.arc(gx + 76, gy, 12 + (s > 0 ? 4 : 0), 0, Math.PI * 2);
    ctx.fill();
  } else if (pose === "pointing_angry") {
    // Extended furious pointing arm!
    const px = 178;
    const py = shY - 34 + s * 5;
    drawJointLimb(ctx, 56, shY, 124, shY - 8, px, py, 16, ink);
    ctx.fillStyle = purpleRage ? "#8a29b8" : "#ffffff";
    ctx.strokeStyle = ink;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(px, py, 16, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    // Pointing finger
    ctx.strokeStyle = ink;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(px + 8, py - 4);
    ctx.lineTo(px + 38, py - 8);
    ctx.stroke();
  } else if (pose === "sipping_tea") {
    // REAL hand-held teacup & saucer: left hand cradles saucer, right hand grips handle!
    const cupX = 28;
    const cupY = torsoTop - 32 + s * 2;
    drawJointLimb(ctx, -56, shY, -78, shY + 56, cupX - 28, cupY + 12, 14, ink);
    drawJointLimb(ctx, 56, shY, 96, shY + 18, cupX + 32, cupY - 4, 14, ink);
    // Porcelain saucer & cup attached right between hands
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = ink;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.ellipse(cupX, cupY + 14, 34, 9, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.roundRect(cupX - 22, cupY - 16, 44, 29, [4, 4, 15, 15]);
    ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.arc(cupX + 24, cupY - 2, 9, -Math.PI * 0.5, Math.PI * 0.5);
    ctx.stroke();
    // Tiny hands clamping cup & saucer
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.arc(cupX - 28, cupY + 12, 8, 0, Math.PI * 2);
    ctx.arc(cupX + 32, cupY - 3, 8, 0, Math.PI * 2);
    ctx.fill();
    // Gentle rising tea steam wisps
    ctx.strokeStyle = "rgba(255,255,255,0.78)";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(cupX - 8, cupY - 26);
    ctx.quadraticCurveTo(cupX - 18 + s * 4, cupY - 48, cupX - 6, cupY - 66);
    ctx.stroke();
  } else if (pose === "laughing_lean") {
    drawJointLimb(ctx, -56, shY, -82, shY + 66, -18, shY + 92, 15, ink);
    drawJointLimb(ctx, 56, shY, 108, shY + 42, 46, shY + 86, 15, ink);
  } else if (pose === "inspecting_blueprint" && role !== "newsboy") {
    // Both hands visibly hold rolled cobalt blueprint sheet!
    const bx = 92;
    const by = shY + 34;
    drawJointLimb(ctx, -46, shY, 22, shY + 72, bx - 52, by + 16, 14, ink);
    drawJointLimb(ctx, 56, shY, 104, shY + 58, bx + 54, by + 14, 14, ink);
    ctx.fillStyle = "#195394";
    ctx.strokeStyle = ink;
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.roundRect(bx - 64, by - 36, 128, 86, 6);
    ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#cde6ff";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.ellipse(bx - 16, by + 6, 20, 24, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeRect(bx + 18, by - 14, 28, 38);
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.arc(bx - 52, by + 16, 9, 0, Math.PI * 2);
    ctx.arc(bx + 54, by + 14, 9, 0, Math.PI * 2);
    ctx.fill();
  } else if (pose === "panicking_run") {
    drawJointLimb(ctx, -56, shY, -118, shY - 22 * s, -148, shY - 62 * s, 15, ink);
    drawJointLimb(ctx, 56, shY, 122, shY + 18 * s, 156, shY - 28 * s, 15, ink);
  } else if (pose === "shocked_lean") {
    drawJointLimb(ctx, -56, shY, -124, shY - 38, -158, shY - 112, 15, ink);
    drawJointLimb(ctx, 56, shY, 124, shY - 38, 158, shY - 112, 15, ink);
  } else {
    drawJointLimb(ctx, -56, shY, -88, shY + 62, -72, shY + 118, 14, ink);
    drawJointLimb(ctx, 56, shY, 88, shY + 62, 72, shY + 118, 14, ink);
  }

  // Newsboy holds DETAILED Skyward Post newspaper directly by BOTH hands!
  if (role === "newsboy" && paperCanvas) {
    const nw = 240;
    const nh = 315;
    const nx = -nw * 0.5;
    const ny = shY + 6;
    ctx.drawImage(paperCanvas, nx, ny, nw, nh);
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.arc(nx + 4, ny + 140, 12, 0, Math.PI * 2);
    ctx.arc(nx + nw - 4, ny + 140, 12, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore(); // End torso transform

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 2;
  tex.needsUpdate = true;
  return tex;
}

export const ArticulatedCharacter: React.FC<ArticulatedCharacterProps> = ({
  position,
  role,
  pose,
  purpleRage = false,
  scale = 1,
  rotationY = 0,
  flipX = false,
  customPaperCanvas,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Deterministic stepped 12 fps cadence
  const stepIndex = Math.floor((frame * VIDEO_CONFIG.characterStepFps) / Math.max(fps, 1));
  const stepVariant = stepIndex % 2;

  const rageShakeX = purpleRage ? Math.sin(stepIndex * 4.3) * 0.08 : 0;
  const rageRotZ = purpleRage ? Math.cos(stepIndex * 5.1) * 0.045 : 0;

  const paperCanvas = useMemo(() => {
    if (role !== "newsboy") return undefined;
    if (customPaperCanvas) return customPaperCanvas;
    const tex = createSkywardPostTexture();
    const img = tex.image as HTMLCanvasElement;
    tex.dispose();
    return img;
  }, [role, customPaperCanvas]);

  const { texture, depthMaterial } = useMemo(() => {
    const tex = drawArticulatedTexture(role, pose, purpleRage, stepVariant, flipX, paperCanvas);
    const depthMat = new THREE.MeshDepthMaterial({
      depthPacking: THREE.RGBADepthPacking,
      map: tex,
      alphaTest: 0.5,
      side: THREE.DoubleSide,
    });
    return { texture: tex, depthMaterial: depthMat };
  }, [role, pose, purpleRage, stepVariant, flipX, paperCanvas]);

  useEffect(() => {
    return () => {
      texture.dispose();
      depthMaterial.dispose();
    };
  }, [texture, depthMaterial]);

  const bottomPad = ((TEX_H - SHOE_BOTTOM_Y) / TEX_H) * PLANE_H;

  return (
    <group
      name={`v2-char-${role}`}
      position={[position[0] + rageShakeX, position[1], position[2]]}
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
          roughness={0.86}
        />
      </mesh>
    </group>
  );
};
