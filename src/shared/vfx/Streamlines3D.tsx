import React, { useEffect, useMemo } from "react";
import * as THREE from "three";

export interface Streamlines3DProps {
  position?: [number, number, number];
  phase?: number;
  length?: number;
  spread?: number;
  colorPrimary?: string;
  colorSecondary?: string;
}

/**
 * Reusable curved aerodynamic streamlines (CatmullRomCurve3 -> TubeGeometry).
 * Zero straight rigid lines! Mount only during aerodynamic payoff shots.
 */
export const Streamlines3D: React.FC<Streamlines3DProps> = ({
  position = [0, 0, 0],
  phase = 0,
  length = 12,
  spread = 1.6,
  colorPrimary = "#7ee8ff",
  colorSecondary = "#ffffff",
}) => {
  const geos = useMemo(() => {
    const h = length * 0.5;
    const curves = [
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.3, h),
        new THREE.Vector3(spread * 0.35, 0.7, h * 0.55),
        new THREE.Vector3(spread * 0.72, 1.35, h * 0.1),
        new THREE.Vector3(spread * 0.9, 1.6, -h * 0.9),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.3, h),
        new THREE.Vector3(-spread * 0.35, 0.7, h * 0.55),
        new THREE.Vector3(-spread * 0.72, 1.35, h * 0.1),
        new THREE.Vector3(-spread * 0.9, 1.6, -h * 0.9),
      ]),
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0.5, h),
        new THREE.Vector3(0, 1.4, h * 0.4),
        new THREE.Vector3(0, 2.2, -h * 0.2),
        new THREE.Vector3(0, 2.3, -h),
      ]),
    ];
    return curves.map((cv) => new THREE.TubeGeometry(cv, 24, 0.06, 6, false));
  }, [length, spread]);

  useEffect(() => () => geos.forEach((g) => g.dispose()), [geos]);

  return (
    <group position={[position[0], position[1], position[2] + Math.sin(phase * 0.4) * 0.2]}>
      {geos.map((g, i) => (
        <mesh key={i} geometry={g}>
          <meshBasicMaterial
            color={i % 2 === 0 ? colorPrimary : colorSecondary}
            transparent
            opacity={0.72 + Math.sin(phase * 0.5 + i) * 0.18}
          />
        </mesh>
      ))}
    </group>
  );
};
