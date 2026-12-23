import React, { useEffect, useMemo } from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import * as THREE from "three";
import { THEME, VIDEO_CONFIG } from "../../config/theme";

export type CharacterExpression = "neutral" | "surprised" | "angry";

export interface Character25DProps {
  position: [number, number, number];
  expression: CharacterExpression;
  shirtColor?: string;
  scale?: number;
  rotationY?: number;
}

const TEX_W = 512;
const TEX_H = 768;
const PLANE_W = 1.6;
const PLANE_H = 2.4;

function drawStickmanTexture(
  expression: CharacterExpression,
  shirtColor: string,
  poseVariant: number,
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

  const cx = TEX_W * 0.5;
  const ink = THEME.colors.ink;
  const bob = poseVariant % 2 === 0 ? 0 : -10;
  const armWave = poseVariant % 2 === 0 ? -12 : 12;

  // --- Feet & Legs ---
  const hipY = 515 + bob * 0.4;
  const footY = 720;
  const stance = expression === "surprised" ? 68 : expression === "angry" ? 76 : 48;

  ctx.strokeStyle = ink;
  ctx.lineWidth = 22;

  // Left leg
  ctx.beginPath();
  ctx.moveTo(cx - 28, hipY);
  ctx.lineTo(cx - stance + 6, 622);
  ctx.lineTo(cx - stance, footY);
  ctx.stroke();

  // Right leg
  ctx.beginPath();
  ctx.moveTo(cx + 28, hipY);
  ctx.lineTo(cx + stance - 6, 622);
  ctx.lineTo(cx + stance, footY);
  ctx.stroke();

  // Shoes (solid black ovals with subtle highlight)
  ctx.fillStyle = ink;
  ctx.beginPath();
  ctx.ellipse(cx - stance - 14, footY + 6, 30, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(cx + stance + 14, footY + 6, 30, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  // --- Arms ---
  const shoulderY = 345 + bob;
  ctx.strokeStyle = ink;
  ctx.lineWidth = 20;

  if (expression === "neutral") {
    // Relaxed cartoon stick arms
    ctx.beginPath();
    ctx.moveTo(cx - 70, shoulderY);
    ctx.lineTo(cx - 118, 430 + bob * 0.5);
    ctx.lineTo(cx - 102, 505 + armWave * 0.35);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(cx + 70, shoulderY);
    ctx.lineTo(cx + 122, 424 + bob * 0.5);
    ctx.lineTo(cx + 132, 492 - armWave * 0.35);
    ctx.stroke();
  } else if (expression === "surprised") {
    // Arms thrown up in shock
    ctx.beginPath();
    ctx.moveTo(cx - 72, shoulderY - 6);
    ctx.lineTo(cx - 145, 290 + armWave * 0.5);
    ctx.lineTo(cx - 170, 200 + bob);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(cx + 72, shoulderY - 6);
    ctx.lineTo(cx + 145, 286 - armWave * 0.5);
    ctx.lineTo(cx + 170, 198 + bob);
    ctx.stroke();
  } else {
    // Angry clenched fists raised shaking
    ctx.beginPath();
    ctx.moveTo(cx - 74, shoulderY);
    ctx.lineTo(cx - 150, 360 + armWave * 0.6);
    ctx.lineTo(cx - 128, 265 + bob);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(cx + 74, shoulderY);
    ctx.lineTo(cx + 150, 360 - armWave * 0.6);
    ctx.lineTo(cx + 128, 265 + bob);
    ctx.stroke();

    // Fists
    ctx.fillStyle =
      poseVariant % 2 === 0
        ? THEME.colors.skinAngryRed
        : THEME.colors.skinAngryPurple;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(cx - 128, 258 + bob, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + 128, 258 + bob, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // --- Shirt Torso (stylized trapezoid with thick black outline) ---
  ctx.beginPath();
  ctx.moveTo(cx - 74, shoulderY - 12);
  ctx.lineTo(cx + 74, shoulderY - 12);
  ctx.lineTo(cx + 58, hipY + 12);
  ctx.lineTo(cx - 58, hipY + 12);
  ctx.closePath();
  ctx.fillStyle = shirtColor;
  ctx.fill();

  // Simple cel-shaded side highlight on torso
  ctx.save();
  ctx.clip();
  ctx.fillStyle = "rgba(255,255,255,0.22)";
  ctx.fillRect(cx - 80, shoulderY - 20, 44, 240);
  ctx.fillStyle = "rgba(0,0,0,0.16)";
  ctx.fillRect(cx + 30, shoulderY - 20, 60, 240);
  ctx.restore();

  ctx.strokeStyle = ink;
  ctx.lineWidth = 14;
  ctx.stroke();

  // Collar cutout
  ctx.beginPath();
  ctx.arc(cx, shoulderY - 12, 26, 0, Math.PI, false);
  ctx.fillStyle = "rgba(0,0,0,0.18)";
  ctx.fill();
  ctx.lineWidth = 10;
  ctx.stroke();

  // --- Head ---
  const headY = 205 + bob;
  const headRadius = expression === "surprised" ? 106 : 102;

  // Flush reddish-purple gradient when angry
  if (expression === "angry") {
    const flushGrad = ctx.createLinearGradient(
      cx,
      headY - headRadius,
      cx,
      headY + headRadius,
    );
    const topColor =
      poseVariant % 2 === 0
        ? THEME.colors.skinAngryPurple
        : THEME.colors.skinAngryRed;
    flushGrad.addColorStop(0, topColor);
    flushGrad.addColorStop(0.65, THEME.colors.skinAngryRed);
    flushGrad.addColorStop(1, "#ff7b6b");
    ctx.fillStyle = flushGrad;
  } else if (expression === "surprised") {
    ctx.fillStyle = THEME.colors.skinSurprised;
  } else {
    ctx.fillStyle = THEME.colors.skinNeutral;
  }

  ctx.beginPath();
  ctx.arc(cx, headY, headRadius, 0, Math.PI * 2);
  ctx.fill();

  // Subtle cartoon cheek shadow inside head
  ctx.save();
  ctx.clip();
  ctx.fillStyle = "rgba(0,0,0,0.08)";
  ctx.beginPath();
  ctx.arc(cx + 34, headY + 18, headRadius, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Outer thick black ink line
  ctx.strokeStyle = ink;
  ctx.lineWidth = 15;
  ctx.beginPath();
  ctx.arc(cx, headY, headRadius, 0, Math.PI * 2);
  ctx.stroke();

  // --- Facial Expressions ---
  const eyeY = headY - 8;

  if (expression === "neutral") {
    // Calm brows
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(cx - 50, eyeY - 34);
    ctx.lineTo(cx - 18, eyeY - 38);
    ctx.moveTo(cx + 18, eyeY - 38);
    ctx.lineTo(cx + 50, eyeY - 34);
    ctx.stroke();

    // Dot eyes
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.ellipse(cx - 32, eyeY, 11, 15, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 32, eyeY, 11, 15, 0, 0, Math.PI * 2);
    ctx.fill();

    // Tiny eye glint
    ctx.fillStyle = THEME.colors.eyeWhite;
    ctx.beginPath();
    ctx.arc(cx - 36, eyeY - 5, 4, 0, Math.PI * 2);
    ctx.arc(cx + 28, eyeY - 5, 4, 0, Math.PI * 2);
    ctx.fill();

    // Relaxed mouth
    ctx.strokeStyle = ink;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(cx, headY + 34, 24, 0.2 * Math.PI, 0.8 * Math.PI);
    ctx.stroke();
  } else if (expression === "surprised") {
    // High startled brows
    ctx.strokeStyle = ink;
    ctx.lineWidth = 11;
    ctx.beginPath();
    ctx.arc(cx - 34, eyeY - 34, 22, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + 34, eyeY - 34, 22, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();

    // Wide white eyes
    ctx.fillStyle = THEME.colors.eyeWhite;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.ellipse(cx - 34, eyeY - 2, 24, 28, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(cx + 34, eyeY - 2, 24, 28, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Tiny shocked pupils
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.arc(cx - 34, eyeY - 2, 7, 0, Math.PI * 2);
    ctx.arc(cx + 34, eyeY - 2, 7, 0, Math.PI * 2);
    ctx.fill();

    // Open "O" mouth
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.ellipse(cx, headY + 50, 22, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#e0586d";
    ctx.beginPath();
    ctx.ellipse(cx, headY + 64, 13, 9, 0, 0, Math.PI * 2);
    ctx.fill();

    // Comic exclamation lines around head
    ctx.strokeStyle = THEME.colors.subtitleAccent;
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(cx + 128, headY - 82);
    ctx.lineTo(cx + 150, headY - 128);
    ctx.stroke();
    ctx.fillStyle = THEME.colors.subtitleAccent;
    ctx.beginPath();
    ctx.arc(cx + 120, headY - 60, 8, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // Angry sharply slanted brows
    ctx.strokeStyle = ink;
    ctx.lineWidth = 15;
    ctx.beginPath();
    ctx.moveTo(cx - 64, eyeY - 38);
    ctx.lineTo(cx - 12, eyeY - 12);
    ctx.moveTo(cx + 64, eyeY - 38);
    ctx.lineTo(cx + 12, eyeY - 12);
    ctx.stroke();

    // Intense squinting white eyes
    ctx.fillStyle = THEME.colors.eyeWhite;
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.ellipse(cx - 34, eyeY + 4, 21, 14, 0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(cx + 34, eyeY + 4, 21, 14, -0.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.arc(cx - 30, eyeY + 4, 6, 0, Math.PI * 2);
    ctx.arc(cx + 30, eyeY + 4, 6, 0, Math.PI * 2);
    ctx.fill();

    // Shouting gritting mouth
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.roundRect(cx - 46, headY + 32, 92, 42, 12);
    ctx.fill();

    // White teeth bars
    ctx.fillStyle = THEME.colors.eyeWhite;
    ctx.fillRect(cx - 38, headY + 38, 76, 12);
    ctx.fillRect(cx - 38, headY + 56, 76, 10);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx - 14, headY + 36);
    ctx.lineTo(cx - 14, headY + 68);
    ctx.moveTo(cx + 14, headY + 36);
    ctx.lineTo(cx + 14, headY + 68);
    ctx.stroke();

    // Comic angry cross-vein pop mark on upper right forehead
    const vx = cx + 68;
    const vy = headY - 68;
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(vx - 16, vy - 16);
    ctx.quadraticCurveTo(vx, vy, vx - 16, vy + 16);
    ctx.moveTo(vx + 16, vy - 16);
    ctx.quadraticCurveTo(vx, vy, vx + 16, vy + 16);
    ctx.stroke();
    ctx.strokeStyle = "#ff2b4b";
    ctx.lineWidth = 8;
    ctx.stroke();

    // Small comic steam puffs
    const puffOffset = poseVariant % 2 === 0 ? 0 : -10;
    ctx.fillStyle = "#fff5f5";
    ctx.strokeStyle = ink;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(cx - 118, headY - 72 + puffOffset, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx + 122, headY - 76 - puffOffset, 20, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 2;
  tex.needsUpdate = true;
  return tex;
}

export const Character25D: React.FC<Character25DProps> = ({
  position,
  expression,
  shirtColor = THEME.colors.defaultShirt,
  scale = 1,
  rotationY = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Deterministic stepped 12 fps quantization (contrasts with smooth 30 fps camera)
  const stepIndex = Math.floor(
    (frame * VIDEO_CONFIG.characterStepFps) / Math.max(fps, 1),
  );
  const poseVariant = stepIndex % 2;

  // Deterministic stepped body motion & angry vibration
  const idleBobY = expression === "neutral" ? Math.sin(stepIndex * 1.1) * 0.025 : 0;
  const surprisedHopY = expression === "surprised" ? (poseVariant === 0 ? 0.12 : 0.05) : 0;
  const angryShakeX =
    expression === "angry" ? Math.sin(stepIndex * 3.7) * 0.055 : 0;
  const angryShakeRotZ =
    expression === "angry" ? Math.cos(stepIndex * 4.3) * 0.045 : 0;
  const squashY =
    expression === "surprised"
      ? 1.07
      : expression === "angry"
        ? 0.98 + (poseVariant === 0 ? 0.03 : -0.02)
        : 1 + Math.sin(stepIndex * 1.1) * 0.015;
  const squashX = 1 / squashY;

  const { texture, depthMaterial } = useMemo(() => {
    const tex = drawStickmanTexture(expression, shirtColor, poseVariant);
    // Custom depth material ensures the cast shadow matches the stickman silhouette cutout
    const depthMat = new THREE.MeshDepthMaterial({
      depthPacking: THREE.RGBADepthPacking,
      map: tex,
      alphaTest: 0.5,
      side: THREE.DoubleSide,
    });
    return { texture: tex, depthMaterial: depthMat };
  }, [expression, shirtColor, poseVariant]);

  useEffect(() => {
    return () => {
      texture.dispose();
      depthMaterial.dispose();
    };
  }, [texture, depthMaterial]);

  return (
    <group
      name="character-25d"
      position={[
        position[0] + angryShakeX,
        position[1] + idleBobY + surprisedHopY,
        position[2],
      ]}
      rotation={[0, rotationY, angryShakeRotZ]}
      scale={[scale * squashX, scale * squashY, scale]}
    >
      {/* Anchor exact bottom of shoes (y=740/768 on canvas -> 28px padding) flush at local y = 0 */}
      <mesh
        position={[0, PLANE_H * 0.5 - (28 / TEX_H) * PLANE_H, 0]}
        castShadow
        receiveShadow
        customDepthMaterial={depthMaterial}
      >
        <planeGeometry args={[PLANE_W, PLANE_H]} />
        <meshStandardMaterial
          map={texture}
          alphaTest={0.5}
          side={THREE.DoubleSide}
          roughness={0.85}
          metalness={0.0}
        />
      </mesh>
    </group>
  );
};
