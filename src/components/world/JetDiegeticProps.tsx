import React, { useEffect, useMemo } from "react";
import * as THREE from "three";

/** Detailed newspaper prop with masthead, text columns, and REAL 2D cartoon illustration */
export function createSkywardPostTexture(): THREE.CanvasTexture {
  const c = document.createElement("canvas");
  c.width = 640;
  c.height = 840;
  const ctx = c.getContext("2d");
  if (!ctx) {
    const fb = new THREE.CanvasTexture(c);
    fb.colorSpace = THREE.SRGBColorSpace;
    return fb;
  }

  // Aged warm newsprint paper
  ctx.fillStyle = "#f4edd9";
  ctx.fillRect(0, 0, 640, 840);
  ctx.strokeStyle = "#1c1814";
  ctx.lineWidth = 14;
  ctx.strokeRect(10, 10, 620, 820);

  // Masthead
  ctx.fillStyle = "#1c1814";
  ctx.font = "900 44px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText("THE SKYWARD POST", 320, 74);
  ctx.fillStyle = "#a32222";
  ctx.fillRect(36, 92, 568, 6);
  ctx.fillStyle = "#4d433a";
  ctx.font = "bold 20px Georgia, serif";
  ctx.fillText("EDITION 14  •  AVIATION DAILY  •  1954", 320, 122);
  ctx.fillStyle = "#1c1814";
  ctx.fillRect(36, 134, 568, 3);

  // Punchy story headline
  ctx.fillStyle = "#141210";
  ctx.font = "900 62px 'Arial Black', sans-serif";
  ctx.fillText("TINY OVALS!", 320, 206);
  ctx.fillStyle = "#b52020";
  ctx.font = "900 48px 'Arial Black', sans-serif";
  ctx.fillText("WHAT A JOKE!", 320, 260);

  // 2D Cartoon Illustration Panel: Smug Square Jet vs Tiny Submarine Window!
  ctx.fillStyle = "#76b9ea";
  ctx.fillRect(46, 286, 548, 300);
  ctx.strokeStyle = "#141210";
  ctx.lineWidth = 7;
  ctx.strokeRect(46, 286, 548, 300);

  // Fluffy clouds inside comic panel
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(130, 355, 28, 0, Math.PI * 2);
  ctx.arc(160, 345, 34, 0, Math.PI * 2);
  ctx.arc(192, 356, 24, 0, Math.PI * 2);
  ctx.arc(465, 340, 26, 0, Math.PI * 2);
  ctx.arc(496, 332, 32, 0, Math.PI * 2);
  ctx.fill();

  // Giant sleek square-window jet flying proud across upper panel
  ctx.fillStyle = "#e4ebf2";
  ctx.strokeStyle = "#141210";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.roundRect(110, 392, 420, 86, 40);
  ctx.fill();
  ctx.stroke();
  // Tail fin
  ctx.fillStyle = "#d43d3d";
  ctx.beginPath();
  ctx.moveTo(118, 412);
  ctx.lineTo(80, 336);
  ctx.lineTo(175, 394);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  // Wide gleaming square windows
  ctx.fillStyle = "#ffed94";
  for (let wx = 195; wx <= 405; wx += 72) {
    ctx.fillRect(wx, 414, 52, 44);
    ctx.strokeRect(wx, 414, 52, 44);
  }
  // Tiny goofy submarine comparison bubble bottom-right
  ctx.fillStyle = "#fff8e8";
  ctx.beginPath();
  ctx.arc(490, 528, 48, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#1fa38f";
  ctx.beginPath();
  ctx.ellipse(490, 534, 30, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillRect(486, 506, 8, 16);
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(490, 534, 5, 0, Math.PI * 2);
  ctx.fill();

  // Tiny "HA HA" speech bubble
  ctx.fillStyle = "#ffe45e";
  ctx.beginPath();
  ctx.roundRect(70, 502, 165, 56, 22);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = "#141210";
  ctx.font = "900 28px 'Arial Black', sans-serif";
  ctx.fillText("HA HA!", 152, 540);

  // Realistic thin newspaper columns below illustration
  ctx.fillStyle = "#2b2520";
  ctx.textAlign = "left";
  ctx.font = "bold 21px Georgia, serif";
  ctx.fillText("Rival unveils 'Flying Hotel'", 50, 636);
  ctx.fillText("while engineer hides ovals.", 50, 666);
  ctx.fillText("Passengers demand panoramic", 50, 712);
  ctx.fillText("views above the clouds!", 50, 742);

  ctx.fillStyle = "rgba(40,34,28,0.45)";
  for (let ly = 630; ly < 780; ly += 22) {
    ctx.fillRect(390, ly, 198, 9);
  }
  ctx.fillStyle = "#141210";
  ctx.font = "italic bold 24px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillText('"Nobody wants a submarine in the sky!"', 320, 800);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 2;
  tex.needsUpdate = true;
  return tex;
}

/** Month 6 tear-off calendar + live brass altimeter climbing to 35,000 FT */
export const MonthSixAltimeter: React.FC<{
  position: [number, number, number];
  altitudeProgress: number; // 0..1 -> 0 to 35,000 FT
}> = ({ position, altitudeProgress }) => {
  const calTex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#f5edd8";
      ctx.fillRect(0, 0, 512, 512);
      ctx.fillStyle = "#b82424";
      ctx.fillRect(0, 0, 512, 134);
      // Metal spiral binding rings
      ctx.fillStyle = "#2b2f36";
      for (const rx of [96, 176, 256, 336, 416]) {
        ctx.beginPath();
        ctx.arc(rx, 24, 18, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = "#ffffff";
      ctx.font = "900 42px Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("FLIGHT LOG", 256, 102);
      ctx.fillStyle = "#171412";
      ctx.font = "900 104px Georgia, serif";
      ctx.fillText("MONTH", 256, 270);
      ctx.fillStyle = "#b82424";
      ctx.font = "900 185px 'Arial Black', sans-serif";
      ctx.fillText("6", 256, 448);
      ctx.strokeStyle = "#241d17";
      ctx.lineWidth = 18;
      ctx.strokeRect(10, 10, 492, 492);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
    return t;
  }, []);

  const dialTex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#18202c";
      ctx.beginPath();
      ctx.arc(256, 256, 242, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#d9b04c";
      ctx.lineWidth = 22;
      ctx.stroke();

      // Tick marks & numbers 0..35K
      ctx.strokeStyle = "#ffffff";
      ctx.fillStyle = "#ffffff";
      ctx.font = "900 34px Arial, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const labels = ["0", "5K", "10K", "15K", "20K", "25K", "30K", "35K"];
      labels.forEach((lbl, i) => {
        const ang = (-0.75 + (i / 7) * 1.5) * Math.PI - Math.PI / 2;
        ctx.lineWidth = i === 7 ? 10 : 6;
        ctx.strokeStyle = i >= 6 ? "#ff4d5a" : "#e8f2ff";
        ctx.beginPath();
        ctx.moveTo(256 + Math.cos(ang) * 185, 256 + Math.sin(ang) * 185);
        ctx.lineTo(256 + Math.cos(ang) * 218, 256 + Math.sin(ang) * 218);
        ctx.stroke();

        ctx.fillStyle = i === 7 ? "#ff5c68" : "#ffffff";
        ctx.fillText(lbl, 256 + Math.cos(ang) * 145, 256 + Math.sin(ang) * 145);
      });

      ctx.fillStyle = "#ffe45e";
      ctx.font = "900 32px 'Courier New', monospace";
      ctx.fillText("ALTITUDE", 256, 336);
      ctx.fillStyle = "#ff5966";
      ctx.font = "900 40px 'Arial Black', sans-serif";
      ctx.fillText("35,000 FT", 256, 384);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
    return t;
  }, []);

  useEffect(() => {
    return () => {
      calTex.dispose();
      dialTex.dispose();
    };
  }, [calTex, dialTex]);

  // Sweeping red needle from 0 to 35K mark
  const needleAngle = -((-0.75 + altitudeProgress * 1.5) * Math.PI);

  return (
    <group position={position}>
      {/* Brushed cockpit panel backing */}
      <mesh position={[0, 0, -0.18]} receiveShadow>
        <boxGeometry args={[5.4, 3.6, 0.24]} />
        <meshStandardMaterial color="#2a3442" roughness={0.62} metalness={0.4} />
      </mesh>
      {/* MONTH 6 Calendar left */}
      <mesh position={[-1.35, 0, 0]}>
        <boxGeometry args={[2.15, 2.15, 0.14]} />
        <meshStandardMaterial map={calTex} roughness={0.78} />
      </mesh>
      {/* Brass Altimeter dial right */}
      <mesh position={[1.3, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.18, 1.18, 0.16, 28]} />
        <meshStandardMaterial color="#c99c3c" metalness={0.68} roughness={0.32} />
      </mesh>
      <mesh position={[1.3, 0, 0.09]}>
        <circleGeometry args={[1.08, 28]} />
        <meshBasicMaterial map={dialTex} />
      </mesh>
      {/* Live rotating red needle */}
      <group position={[1.3, 0, 0.13]} rotation={[0, 0, needleAngle]}>
        <mesh position={[0, 0.42, 0]}>
          <boxGeometry args={[0.09, 0.88, 0.04]} />
          <meshBasicMaterial color="#ff3b4c" />
        </mesh>
        <mesh>
          <circleGeometry args={[0.14, 14]} />
          <meshBasicMaterial color="#ffe45e" />
        </mesh>
      </group>
    </group>
  );
};

/** Hangar overhead steel banner */
export const HangarBanner: React.FC<{ position: [number, number, number] }> = ({
  position,
}) => {
  const tex = useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 768;
    c.height = 192;
    const ctx = c.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "#1d385c";
      ctx.fillRect(0, 0, 768, 192);
      ctx.strokeStyle = "#f2c94c";
      ctx.lineWidth = 14;
      ctx.strokeRect(8, 8, 752, 176);
      ctx.fillStyle = "#ffffff";
      ctx.font = "900 48px 'Arial Black', sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("FIRST PASSENGER JET", 384, 86);
      ctx.fillStyle = "#ffe45e";
      ctx.font = "900 44px 'Arial Black', sans-serif";
      ctx.fillText("WINS THE SKY!", 384, 148);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
    return t;
  }, []);

  useEffect(() => () => tex.dispose(), [tex]);

  return (
    <mesh position={position} castShadow>
      <boxGeometry args={[5.4, 1.35, 0.14]} />
      <meshStandardMaterial map={tex} roughness={0.68} />
    </mesh>
  );
};
