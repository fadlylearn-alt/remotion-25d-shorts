import React from "react";
import * as THREE from "three";

export interface ShockwaveRings3DProps {
  position: [number, number, number];
  /** Normalized progress 0..1 */
  progress: number;
  ringCount?: number;
  maxScale?: number;
  travelZ?: number;
  primaryColor?: string;
}

/**
 * Reusable organic expanding shockwave rings with smooth opacity falloff.
 * Mount conditionally inside the beat range so rings unmount cleanly afterward.
 */
export const ShockwaveRings3D: React.FC<ShockwaveRings3DProps> = ({
  position,
  progress,
  ringCount = 3,
  maxScale = 5.2,
  travelZ = 10.5,
  primaryColor = "#ffe45e",
}) => {
  return (
    <group position={position} name="shockwave-rings-3d">
      {Array.from({ length: ringCount }, (_, i) => {
        const rt = Math.max(0, Math.min(1, progress * 1.35 - i * 0.22));
        if (rt <= 0 || rt >= 1) return null;
        return (
          <mesh
            key={i}
            position={[0, 0, rt * travelZ]}
            scale={[1 + rt * maxScale, 1 + rt * maxScale, 1]}
          >
            <ringGeometry args={[0.78, 0.96, 32]} />
            <meshBasicMaterial
              color={i === 0 ? primaryColor : "#ffffff"}
              transparent
              opacity={(1 - rt) * 0.85}
              side={THREE.DoubleSide}
            />
          </mesh>
        );
      })}
    </group>
  );
};
