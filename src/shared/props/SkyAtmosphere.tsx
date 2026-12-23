import React, { useEffect, useMemo } from "react";
import { useCurrentFrame } from "remotion";
import * as THREE from "three";
import { createCloudTexture, createSkyGradientTexture } from "./textures";

export interface SkyAtmosphereProps {
  centerX: number;
  centerY?: number;
  skyColor?: string | THREE.Color;
  fogColor?: string | THREE.Color;
  fogNear?: number;
  fogFar?: number;
  showClouds?: boolean;
}

const DEFAULT_CLOUDS: ReadonlyArray<{ x: number; y: number; z: number; s: number; spd: number }> = [
  { x: -10, y: 9.5, z: -20, s: 6.5, spd: 0.025 },
  { x: 4, y: 11.2, z: -22, s: 7.2, spd: 0.02 },
  { x: 11, y: 8.4, z: -18, s: 5.8, spd: 0.03 },
];

/**
 * Reusable v4 outdoor atmosphere:
 * - Sky Dome gradient + stylized drifting clouds
 * - Scene-level <fog> (must be mounted directly under <ThreeCanvas>, NOT inside a <group>)
 */
export const SkyAtmosphere: React.FC<SkyAtmosphereProps> = ({
  centerX,
  centerY = 0,
  skyColor = "#7dc2f5",
  fogColor = "#cfe6f7",
  fogNear = 16,
  fogFar = 64,
  showClouds = true,
}) => {
  const frame = useCurrentFrame();
  const skyTex = useMemo(() => createSkyGradientTexture(), []);
  const cloudTex = useMemo(() => createCloudTexture(), []);

  useEffect(() => {
    return () => {
      skyTex.dispose();
      cloudTex.dispose();
    };
  }, [skyTex, cloudTex]);

  return (
    <>
      <color attach="background" args={[skyColor]} />
      <fog attach="fog" args={[fogColor, fogNear, fogFar]} />
      <mesh position={[centerX, centerY, 0]} scale={[80, 80, 80]}>
        <sphereGeometry args={[1, 16, 12]} />
        <meshBasicMaterial map={skyTex} color={skyColor} side={THREE.BackSide} fog={false} />
      </mesh>
      {showClouds &&
        DEFAULT_CLOUDS.map((cl, i) => (
          <mesh
            key={i}
            position={[
              centerX + cl.x + Math.sin(frame * cl.spd + i) * 1.4,
              centerY + cl.y,
              cl.z,
            ]}
          >
            <planeGeometry args={[cl.s, cl.s * 0.48]} />
            <meshBasicMaterial map={cloudTex} transparent opacity={0.9} />
          </mesh>
        ))}
    </>
  );
};
