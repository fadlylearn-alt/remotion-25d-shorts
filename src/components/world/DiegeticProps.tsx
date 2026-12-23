import React, { useEffect, useMemo } from "react";
import * as THREE from "three";

export const BannerSign: React.FC<{
  position: [number, number, number];
  line1: string;
  line2: string;
  rotationY?: number;
}> = ({ position, line1, line2, rotationY = 0 }) => {
  const tex = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 768;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#f2e5cb";
      ctx.fillRect(0, 0, 768, 256);
      ctx.strokeStyle = "#3a2518";
      ctx.lineWidth = 18;
      ctx.strokeRect(10, 10, 748, 236);
      ctx.fillStyle = "#1c3363";
      ctx.font = "900 66px Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText(line1, 384, 108);
      ctx.fillStyle = "#a82424";
      ctx.font = "900 68px Georgia, serif";
      ctx.fillText(line2, 384, 198);
    }
    const t = new THREE.CanvasTexture(canvas);
    t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
    return t;
  }, [line1, line2]);

  useEffect(() => () => tex.dispose(), [tex]);

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh position={[-2.9, -1.6, 0]} castShadow>
        <boxGeometry args={[0.24, 3.6, 0.24]} />
        <meshStandardMaterial color="#4a3121" roughness={0.92} />
      </mesh>
      <mesh position={[2.9, -1.6, 0]} castShadow>
        <boxGeometry args={[0.24, 3.6, 0.24]} />
        <meshStandardMaterial color="#4a3121" roughness={0.92} />
      </mesh>
      <mesh position={[0, 0, 0.08]} castShadow>
        <boxGeometry args={[6.2, 2.0, 0.16]} />
        <meshStandardMaterial map={tex} roughness={0.78} />
      </mesh>
    </group>
  );
};

export const CalendarGaugeInsert: React.FC<{
  position: [number, number, number];
  gaugeProgress: number; // 0..1 deterministic flood level
  rotationY?: number;
}> = ({ position, gaugeProgress, rotationY = 0 }) => {
  const calTex = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#f4ebd7";
      ctx.fillRect(0, 0, 512, 512);
      ctx.fillStyle = "#bd2828";
      ctx.fillRect(0, 0, 512, 138);
      ctx.fillStyle = "#ffffff";
      ctx.font = "900 40px Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("FLOOD SEASON", 256, 86);
      ctx.fillStyle = "#1c1816";
      ctx.font = "900 128px Georgia, serif";
      ctx.fillText("APRIL", 256, 330);
      ctx.fillStyle = "#8a2222";
      ctx.font = "bold 46px Arial, sans-serif";
      ctx.fillText("DANGER HIGH", 256, 430);
      ctx.strokeStyle = "#2b1c12";
      ctx.lineWidth = 18;
      ctx.strokeRect(10, 10, 492, 492);
    }
    const t = new THREE.CanvasTexture(canvas);
    t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
    return t;
  }, []);

  useEffect(() => () => calTex.dispose(), [calTex]);

  const fillHeight = Math.max(0.15, gaugeProgress * 2.25);

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Wooden frame backing board */}
      <mesh position={[0, 0, -0.15]} castShadow receiveShadow>
        <boxGeometry args={[4.4, 3.2, 0.2]} />
        <meshStandardMaterial color="#1f6b56" roughness={0.85} />
      </mesh>
      {/* Water-level thermometer gauge on left */}
      <mesh position={[-1.25, 0, 0]}>
        <boxGeometry args={[0.72, 2.5, 0.14]} />
        <meshStandardMaterial color="#ede8da" roughness={0.6} />
      </mesh>
      <mesh position={[-1.25, -1.12 + fillHeight * 0.5, 0.1]}>
        <boxGeometry args={[0.42, fillHeight, 0.08]} />
        <meshStandardMaterial
          color={gaugeProgress > 0.65 ? "#e02b3d" : "#2e8ce6"}
          emissive={gaugeProgress > 0.65 ? "#690c18" : "#000000"}
          roughness={0.3}
        />
      </mesh>
      <mesh position={[-1.25, -1.18, 0.1]}>
        <sphereGeometry args={[0.28, 12, 10]} />
        <meshStandardMaterial color="#e02b3d" roughness={0.35} />
      </mesh>
      {/* APRIL Calendar on right */}
      <mesh position={[0.72, 0, 0.02]}>
        <boxGeometry args={[2.2, 2.2, 0.12]} />
        <meshStandardMaterial map={calTex} roughness={0.75} />
      </mesh>
    </group>
  );
};
