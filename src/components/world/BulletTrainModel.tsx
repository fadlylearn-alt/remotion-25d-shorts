import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import type { TexturePair } from "../../utils/proceduralTextures";

export interface BulletTrainModelProps {
  position?: [number, number, number];
  rotation?: [number, number, number];
  /** 0 = blunt flat nose, 1 = long sculpted kingfisher needle beak */
  beakMorph: number;
  stripeColor?: string;
  bodyTexture: TexturePair;
  /** Render smooth curved aerodynamic blue-white streamlines around beak */
  showStreamlines?: boolean;
  /** Subtle frame-driven motion offset for streamlines */
  streamPhase?: number;
}

/**
 * Multi-part 3D bullet train silhouette (ZERO single-cylinder primitives!):
 * - Car body with textured livery + bump map
 * - Morphing nose (blunt flat express <-> 15m kingfisher needle beak)
 * - Tinted cockpit canopy glass & headlights
 * - Front & rear wheel bogies (steel axles + 4 wheels each)
 * - Roof diamond pantograph
 * - Optional curved CatmullRomCurve3 aerodynamic streamlines
 */
export const BulletTrainModel: React.FC<BulletTrainModelProps> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  beakMorph,
  stripeColor = "#1e67c9",
  bodyTexture,
  showStreamlines = false,
  streamPhase = 0,
}) => {
  // Smooth curved aerodynamic streamlines built with CatmullRomCurve3 -> TubeGeometry
  const streamGeos = useMemo(() => {
    const curves = [
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.9, 6.2),
        new THREE.Vector3(0.45, 1.35, 3.8),
        new THREE.Vector3(0.95, 2.05, 1.4),
        new THREE.Vector3(1.15, 2.55, -2.5),
        new THREE.Vector3(1.2, 2.6, -6.2),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.9, 6.2),
        new THREE.Vector3(-0.45, 1.35, 3.8),
        new THREE.Vector3(-0.95, 2.05, 1.4),
        new THREE.Vector3(-1.15, 2.55, -2.5),
        new THREE.Vector3(-1.2, 2.6, -6.2),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 1.05, 6.4),
        new THREE.Vector3(0, 1.85, 3.4),
        new THREE.Vector3(0, 2.85, 0.8),
        new THREE.Vector3(0, 3.1, -3.2),
        new THREE.Vector3(0, 3.05, -6.2),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.25, 0.72, 5.8),
        new THREE.Vector3(1.42, 0.95, 3.2),
        new THREE.Vector3(1.78, 1.35, 0.2),
        new THREE.Vector3(1.82, 1.45, -4.5),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.25, 0.72, 5.8),
        new THREE.Vector3(-1.42, 0.95, 3.2),
        new THREE.Vector3(-1.78, 1.35, 0.2),
        new THREE.Vector3(-1.82, 1.45, -4.5),
      ]),
    ];
    return curves.map((cv) => new THREE.TubeGeometry(cv, 24, 0.065, 6, false));
  }, []);

  useEffect(() => {
    return () => {
      streamGeos.forEach((g) => g.dispose());
    };
  }, [streamGeos]);

  const m = Math.max(0, Math.min(1, beakMorph));
  const noseLen = 1.4 + m * 3.8; // 1.4 (flat blunt) -> 5.2 (needle beak!)
  const noseTipR = 0.78 * (1 - m) + 0.14 * m;
  const noseY = 1.38 - m * 0.24;

  return (
    <group position={position} rotation={rotation} name="bullet-train-hero">
      {/* Main textured car body shell */}
      <mesh position={[0, 1.62, -2.5]} castShadow receiveShadow>
        <boxGeometry args={[2.35, 1.75, 7.2]} />
        <meshStandardMaterial
          map={bodyTexture.map}
          bumpMap={bodyTexture.bumpMap}
          bumpScale={0.04}
          roughness={0.34}
          metalness={0.38}
        />
      </mesh>

      {/* Curved aerodynamic roof crown flush along full train body length (zero sideways fin!)
          Under Rx(+90°): local +Y -> world +Z (length), local -Z -> world +Y (up).
          theta ∈ [π/2, 3π/2] keeps cos(theta) <= 0 => upper arch dome only! */}
      <mesh
        position={[0, 2.48, -2.5]}
        rotation={[Math.PI / 2, 0, 0]}
        scale={[1.0, 1.0, 0.46]}
        castShadow
        receiveShadow
      >
        <cylinderGeometry args={[1.175, 1.175, 7.2, 16, 1, false, Math.PI / 2, Math.PI]} />
        <meshStandardMaterial color="#e8edf2" roughness={0.32} metalness={0.42} />
      </mesh>

      {/* Lower aerodynamic side skirts */}
      <mesh position={[0, 0.62, -2.5]} castShadow receiveShadow>
        <boxGeometry args={[2.22, 0.42, 7.0]} />
        <meshStandardMaterial color="#3c4654" roughness={0.62} metalness={0.4} />
      </mesh>

      {/* Morphing Nose Section (blunt flat express <-> 15m kingfisher needle beak!) */}
      <group position={[0, noseY, 1.1]}>
        <mesh
          position={[0, 0, noseLen * 0.5]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[1.02, 1.0, 0.72 + (1 - m) * 0.12]}
          castShadow
          receiveShadow
        >
          <cylinderGeometry args={[noseTipR, 1.16, noseLen, 16]} />
          <meshStandardMaterial color="#f0f4f8" roughness={0.28} metalness={0.45} />
        </mesh>

        {/* Signature racing nose stripe */}
        <mesh
          position={[0, -0.05, noseLen * 0.48]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[1.06, 1.0, 0.24]}
        >
          <cylinderGeometry args={[noseTipR * 1.02, 1.17, noseLen * 0.96, 14]} />
          <meshStandardMaterial color={stripeColor} roughness={0.36} metalness={0.3} />
        </mesh>

        {/* Tinted cockpit canopy windshield */}
        <mesh
          position={[0, 0.76 - m * 0.08, 0.62 + m * 0.4]}
          rotation={[0.42 - m * 0.14, 0, 0]}
          castShadow
        >
          <boxGeometry args={[1.65 - m * 0.22, 0.48, 1.15 + m * 0.35]} />
          <meshStandardMaterial color="#142942" roughness={0.18} metalness={0.78} />
        </mesh>

        {/* Bright headlights */}
        <mesh position={[-0.68, 0.18, noseLen * 0.24 + 0.35]}>
          <sphereGeometry args={[0.14, 10, 8]} />
          <meshBasicMaterial color="#fff8b8" />
        </mesh>
        <mesh position={[0.68, 0.18, noseLen * 0.24 + 0.35]}>
          <sphereGeometry args={[0.14, 10, 8]} />
          <meshBasicMaterial color="#fff8b8" />
        </mesh>

        {/* Blunt flat steel bumper frame visible only on rival flat express */}
        {m < 0.25 && (
          <mesh position={[0, -0.1, noseLen - 0.02]} castShadow>
            <boxGeometry args={[1.82, 1.12, 0.18]} />
            <meshStandardMaterial color={stripeColor} roughness={0.35} metalness={0.45} />
          </mesh>
        )}
      </group>

      {/* Underbody wheel bogies (2 trucks × 4 steel wheels!) */}
      {[-0.6, -4.4].map((bz, bi) => (
        <group key={bi} position={[0, 0.34, bz]}>
          <mesh castShadow>
            <boxGeometry args={[1.75, 0.28, 1.9]} />
            <meshStandardMaterial color="#2a3038" roughness={0.7} metalness={0.5} />
          </mesh>
          {[-0.65, 0.65].map((wz, wi) => (
            <group key={wi} position={[0, -0.04, wz]}>
              {[-0.92, 0.92].map((wx, xi) => (
                <mesh key={xi} position={[wx, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
                  <cylinderGeometry args={[0.3, 0.3, 0.16, 14]} />
                  <meshStandardMaterial color="#586370" metalness={0.72} roughness={0.35} />
                </mesh>
              ))}
            </group>
          ))}
        </group>
      ))}

      {/* Roof Diamond Pantograph assembly */}
      <group position={[0, 2.9, -3.2]}>
        <mesh position={[0, 0.1, 0]}>
          <boxGeometry args={[1.1, 0.14, 0.9]} />
          <meshStandardMaterial color="#4a5562" metalness={0.65} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.45, -0.25]} rotation={[0.52, 0, 0]}>
          <boxGeometry args={[0.08, 0.85, 0.08]} />
          <meshStandardMaterial color="#b0bac4" metalness={0.75} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.45, 0.25]} rotation={[-0.52, 0, 0]}>
          <boxGeometry args={[0.08, 0.85, 0.08]} />
          <meshStandardMaterial color="#b0bac4" metalness={0.75} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0.84, 0]}>
          <boxGeometry args={[1.45, 0.08, 0.12]} />
          <meshStandardMaterial color="#2b3038" metalness={0.75} roughness={0.3} />
        </mesh>
      </group>

      {/* Smooth curved blue-white aerodynamic streamlines (ONLY mounted on beak slice shot!) */}
      {showStreamlines && (
        <group position={[0, 0.35, 0.6 + Math.sin(streamPhase * 0.4) * 0.2]}>
          {streamGeos.map((g, i) => (
            <mesh key={i} geometry={g}>
              <meshBasicMaterial
                color={i % 2 === 0 ? "#7ee8ff" : "#ffffff"}
                transparent
                opacity={0.72 + Math.sin(streamPhase * 0.5 + i) * 0.18}
              />
            </mesh>
          ))}
        </group>
      )}
    </group>
  );
};
