import React, { useEffect, useMemo } from "react";
import * as THREE from "three";

/** Technical cobalt blueprint comparing blunt piston boom vs kingfisher beak */
export function createKingfisherBlueprintTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 768;
  c.height = 512;
  const ctx = c.getContext("2d");
  if (!ctx) {
    const fb = new THREE.CanvasTexture(c);
    fb.colorSpace = THREE.SRGBColorSpace;
    return fb;
  }

  ctx.fillStyle = "#15467d";
  ctx.fillRect(0, 0, 768, 512);
  ctx.strokeStyle = "rgba(180,224,255,0.22)";
  ctx.lineWidth = 1.5;
  for (let x = 0; x <= 768; x += 32) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 512); ctx.stroke();
  }
  for (let y = 0; y <= 512; y += 32) {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(768, y); ctx.stroke();
  }

  ctx.strokeStyle = "#eaf6ff";
  ctx.lineWidth = 6;
  ctx.strokeRect(18, 18, 732, 476);
  ctx.fillStyle = "#ffffff";
  ctx.font = "900 32px 'Courier New', monospace";
  ctx.textAlign = "center";
  ctx.fillText("AERODYNAMIC STUDY • 300 KM/H", 384, 68);

  // Top: Flat Blunt Train -> Red Piston Shockwave!
  ctx.fillStyle = "#e8f2fc";
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.roundRect(110, 128, 220, 78, 14);
  ctx.stroke();
  ctx.strokeStyle = "#ff5463";
  ctx.lineWidth = 6;
  for (const r of [30, 56, 82]) {
    ctx.beginPath();
    ctx.arc(340, 167, r, -Math.PI * 0.42, Math.PI * 0.42);
    ctx.stroke();
  }
  ctx.fillStyle = "#ff7884";
  ctx.font = "900 28px Arial, sans-serif";
  ctx.fillText("FLAT NOSE = TUNNEL BOOM!", 520, 178);

  // Bottom: Kingfisher Diving Bird -> 15m Needle Beak -> Silent Flow!
  ctx.fillStyle = "#48d1e8";
  ctx.beginPath();
  ctx.ellipse(140, 326, 44, 30, 0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#ff9933";
  ctx.beginPath();
  ctx.moveTo(175, 320);
  ctx.lineTo(258, 355);
  ctx.lineTo(168, 342);
  ctx.closePath();
  ctx.fill();

  // Matching sleek beak nose outline
  ctx.strokeStyle = "#7effb2";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(310, 290);
  ctx.lineTo(440, 305);
  ctx.lineTo(548, 356);
  ctx.lineTo(310, 368);
  ctx.stroke();
  ctx.fillStyle = "#7effb2";
  ctx.font = "900 28px Arial, sans-serif";
  ctx.fillText("KINGFISHER = SILENT + -15% POWER", 410, 442);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 2;
  tex.needsUpdate = true;
  return tex;
}

/** Detailed illustrated newspaper: THE RAIL CHRONICLE — GIANT DUCK TRAIN! */
export function createRailChronicleTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 640;
  c.height = 840;
  const ctx = c.getContext("2d");
  if (!ctx) {
    const fb = new THREE.CanvasTexture(c);
    fb.colorSpace = THREE.SRGBColorSpace;
    return fb;
  }

  ctx.fillStyle = "#f4edd9";
  ctx.fillRect(0, 0, 640, 840);
  ctx.strokeStyle = "#1c1814";
  ctx.lineWidth = 14;
  ctx.strokeRect(10, 10, 620, 820);

  ctx.fillStyle = "#1c1814";
  ctx.font = "900 44px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("THE RAIL CHRONICLE", 320, 74);
  ctx.fillStyle = "#1e56a0";
  ctx.fillRect(36, 92, 568, 6);
  ctx.fillStyle = "#4d433a";
  ctx.font = "bold 20px Georgia, serif";
  ctx.fillText("EXPRESS EDITION  •  SPEED RACE SPECIAL", 320, 122);
  ctx.fillStyle = "#1c1814";
  ctx.fillRect(36, 134, 568, 3);

  ctx.fillStyle = "#b52020";
  ctx.font = "900 58px 'Arial Black', sans-serif";
  ctx.fillText("GIANT DUCK", 320, 204);
  ctx.fillStyle = "#141210";
  ctx.font = "900 48px 'Arial Black', sans-serif";
  ctx.fillText("ON RAILS?!", 320, 258);

  // Cartoon Panel: Goofy Duck-Beak Bullet Train laughing panel!
  ctx.fillStyle = "#8bc8f2";
  ctx.fillRect(46, 286, 548, 300);
  ctx.strokeStyle = "#141210";
  ctx.lineWidth = 7;
  ctx.strokeRect(46, 286, 548, 300);

  // Rails
  ctx.fillStyle = "#6e6862";
  ctx.fillRect(46, 514, 548, 72);
  ctx.strokeStyle = "#2b2826";
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(46, 520); ctx.lineTo(594, 520); ctx.stroke();

  // Goofy duck-beak bullet train cartoon
  ctx.fillStyle = "#f2f5f8";
  ctx.strokeStyle = "#141210";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.roundRect(76, 408, 290, 96, 24);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#1e67c9";
  ctx.fillRect(78, 466, 286, 16);
  // Giant exaggerated yellow duck bill!
  ctx.fillStyle = "#ffd13b";
  ctx.beginPath();
  ctx.moveTo(356, 434);
  ctx.quadraticCurveTo(506, 444, 534, 488);
  ctx.quadraticCurveTo(476, 508, 356, 496);
  ctx.closePath();
  ctx.fill(); ctx.stroke();
  // Goofy eye on train
  ctx.fillStyle = "#ffffff";
  ctx.beginPath(); ctx.arc(326, 436, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#141210";
  ctx.beginPath(); ctx.arc(330, 436, 7, 0, Math.PI * 2); ctx.fill();

  // QUACK! speech bubble
  ctx.fillStyle = "#ffe45e";
  ctx.beginPath();
  ctx.roundRect(390, 316, 174, 62, 24);
  ctx.fill(); ctx.stroke();
  ctx.fillStyle = "#141210";
  ctx.font = "900 32px 'Arial Black', sans-serif";
  ctx.fillText("QUACK!", 477, 358);

  // Columns
  ctx.fillStyle = "#2b2520";
  ctx.textAlign = "left";
  ctx.font = "bold 21px Georgia, serif";
  ctx.fillText("Rival unveils sleek flat", 50, 636);
  ctx.fillText("express while engineer", 50, 666);
  ctx.fillText("chases tiny diving birds!", 50, 696);
  ctx.fillStyle = "rgba(40,34,28,0.45)";
  for (let ly = 630; ly < 765; ly += 22) {
    ctx.fillRect(386, ly, 200, 9);
  }
  ctx.fillStyle = "#141210";
  ctx.font = "italic bold 24px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText('"Will it fly or waddle into Tunnel 7?"', 320, 796);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 2;
  tex.needsUpdate = true;
  return tex;
}

/** 300 KM/H Railway Speedometer + TUNNEL 7 warning insert */
export const Speedometer300: React.FC<{
  position: [number, number, number];
  speedProgress: number; // 0..1 -> 0 to 300 KM/H
}> = ({ position, speedProgress }) => {
  const dialTex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#121a26";
      ctx.beginPath(); ctx.arc(256, 256, 240, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#d9b04c";
      ctx.lineWidth = 22;
      ctx.stroke();

      const labels = ["0", "50", "100", "150", "200", "250", "300"];
      ctx.font = "900 34px Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      labels.forEach((lbl, i) => {
        const ang = (-0.75 + (i / 6) * 1.5) * Math.PI - Math.PI / 2;
        ctx.strokeStyle = i >= 5 ? "#ff4757" : "#e8f2ff";
        ctx.lineWidth = i === 6 ? 12 : 6;
        ctx.beginPath();
        ctx.moveTo(256 + Math.cos(ang) * 182, 256 + Math.sin(ang) * 182);
        ctx.lineTo(256 + Math.cos(ang) * 218, 256 + Math.sin(ang) * 218);
        ctx.stroke();
        ctx.fillStyle = i >= 5 ? "#ff5c6a" : "#ffffff";
        ctx.fillText(lbl, 256 + Math.cos(ang) * 142, 256 + Math.sin(ang) * 142);
      });

      ctx.fillStyle = "#ffe45e";
      ctx.font = "900 30px 'Courier New', monospace";
      ctx.fillText("SPEED", 256, 330);
      ctx.fillStyle = "#ff5966";
      ctx.font = "900 44px 'Arial Black', sans-serif";
      ctx.fillText("300 KM/H", 256, 382);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
    return t;
  }, []);

  const badgeTex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 160;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#b82424";
      ctx.fillRect(0, 0, 512, 160);
      ctx.strokeStyle = "#ffe45e";
      ctx.lineWidth = 12;
      ctx.strokeRect(8, 8, 496, 144);
      ctx.fillStyle = "#ffffff";
      ctx.font = "900 50px 'Arial Black', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("TUNNEL 7 AHEAD", 256, 98);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
    return t;
  }, []);

  useEffect(() => () => { dialTex.dispose(); badgeTex.dispose(); }, [dialTex, badgeTex]);

  const needleAngle = -((-0.75 + speedProgress * 1.5) * Math.PI);

  return (
    <group position={position}>
      <mesh position={[0, 0, -0.18]} receiveShadow>
        <boxGeometry args={[4.4, 5.2, 0.24]} />
        <meshStandardMaterial color="#252e3a" roughness={0.62} metalness={0.45} />
      </mesh>
      {/* Top Tunnel 7 warning sign */}
      <mesh position={[0, 1.72, 0.04]}>
        <boxGeometry args={[3.5, 1.05, 0.12]} />
        <meshStandardMaterial map={badgeTex} roughness={0.68} />
      </mesh>
      {/* Brass speedometer dial */}
      <mesh position={[0, -0.55, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.55, 1.55, 0.16, 30]} />
        <meshStandardMaterial color="#c99c3c" metalness={0.68} roughness={0.32} />
      </mesh>
      <mesh position={[0, -0.55, 0.09]}>
        <circleGeometry args={[1.42, 30]} />
        <meshBasicMaterial map={dialTex} />
      </mesh>
      <group position={[0, -0.55, 0.14]} rotation={[0, 0, needleAngle]}>
        <mesh position={[0, 0.56, 0]}>
          <boxGeometry args={[0.1, 1.16, 0.04]} />
          <meshBasicMaterial color="#ff3b4c" />
        </mesh>
        <mesh>
          <circleGeometry args={[0.16, 16]} />
          <meshBasicMaterial color="#ffe45e" />
        </mesh>
      </group>
    </group>
  );
};

/** Yellow tubular steel rolling scaffold so Engineer has 100% solid physical footing */
export const TrainWorkshopScaffold: React.FC<{ position: [number, number, number] }> = ({
  position,
}) => (
  <group position={position} name="work-scaffold">
    {/* Deck platform */}
    <mesh position={[0, 0.85, 0]} castShadow receiveShadow>
      <boxGeometry args={[1.9, 0.14, 1.35]} />
      <meshStandardMaterial color="#6e4b2e" roughness={0.85} />
    </mesh>
    {/* Yellow tubular steel corner legs */}
    {[-0.86, 0.86].map((lx) =>
      [-0.58, 0.58].map((lz) => (
        <mesh key={`${lx}-${lz}`} position={[lx, 0.45, lz]} castShadow>
          <cylinderGeometry args={[0.055, 0.055, 0.9, 8]} />
          <meshStandardMaterial color="#e0ad24" metalness={0.55} roughness={0.42} />
        </mesh>
      )),
    )}
    {/* Rear safety guardrail */}
    <mesh position={[-0.86, 1.35, 0]} castShadow>
      <cylinderGeometry args={[0.04, 0.04, 1.0, 8]} />
      <meshStandardMaterial color="#e0ad24" metalness={0.55} roughness={0.42} />
    </mesh>
    <mesh position={[-0.86, 1.72, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
      <cylinderGeometry args={[0.04, 0.04, 1.24, 8]} />
      <meshStandardMaterial color="#e0ad24" metalness={0.55} roughness={0.42} />
    </mesh>
  </group>
);
