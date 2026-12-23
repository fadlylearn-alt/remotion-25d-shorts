import React from "react";
import { useCurrentFrame } from "remotion";

export interface KingfisherSparkBurstProps {
  /** Exact 3D world-space contact point where the grinder touches the train nose */
  position: [number, number, number];
}

/**
 * Deterministic 3D spark shower anchored straight at the tool-to-nose contact point.
 * Mounted ONLY during the Hook shot so zero sparks leak into later shots.
 */
export const KingfisherSparkBurst: React.FC<KingfisherSparkBurstProps> = ({
  position,
}) => {
  const frame = useCurrentFrame();

  return (
    <group position={position} name="tool-contact-sparks">
      {/* Glowing contact core */}
      <mesh>
        <sphereGeometry args={[0.14 + (frame % 2) * 0.05, 8, 6]} />
        <meshBasicMaterial color="#fff8b0" />
      </mesh>
      {/* 12 deterministic arcing spark streaks */}
      {Array.from({ length: 12 }, (_, i) => {
        const cycle = (frame * 1.6 + i * 2.7) % 14;
        const t = cycle / 14;
        const yaw = -1.2 + (i % 6) * 0.55;
        const pitch = 0.2 + (i % 4) * 0.35;
        const r = t * 1.45;
        const sx = Math.cos(yaw) * r;
        const sy = Math.sin(pitch) * r - t * t * 0.95; // gravity fall
        const sz = Math.sin(yaw) * r;
        return (
          <mesh
            key={i}
            position={[sx, sy, sz]}
            rotation={[pitch, yaw, 0]}
            scale={[0.26 * (1 - t * 0.5), 0.04, 0.04]}
          >
            <boxGeometry args={[1, 1, 1]} />
            <meshBasicMaterial
              color={i % 2 === 0 ? "#ffe14a" : "#ffffff"}
              transparent
              opacity={1 - t}
            />
          </mesh>
        );
      })}
    </group>
  );
};
