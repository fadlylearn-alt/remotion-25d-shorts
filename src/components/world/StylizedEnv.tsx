import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { THEME } from "../../config/theme";

const SLEEPER_COUNT = 52;
const SLEEPER_SPACING = 0.68;
const SLEEPER_START_Z = -22;

const ROCKS: ReadonlyArray<{
  pos: [number, number, number];
  scale: [number, number, number];
  rotY: number;
}> = [
  { pos: [-2.8, 0.22, -2.5], scale: [0.65, 0.42, 0.55], rotY: 0.4 },
  { pos: [2.5, 0.18, -1.6], scale: [0.55, 0.32, 0.48], rotY: 1.1 },
  { pos: [-2.1, 0.16, 2.3], scale: [0.42, 0.28, 0.38], rotY: 2.0 },
  { pos: [3.2, 0.26, 1.9], scale: [0.75, 0.45, 0.62], rotY: 0.8 },
  { pos: [-4.6, 0.36, -6.2], scale: [1.1, 0.65, 0.9], rotY: 1.7 },
  { pos: [4.9, 0.34, -8.5], scale: [0.95, 0.58, 0.82], rotY: 2.6 },
];

const MESAS: ReadonlyArray<{
  pos: [number, number, number];
  radiusTop: number;
  radiusBottom: number;
  height: number;
  color: string;
  rotY: number;
}> = [
  {
    pos: [-11.5, 2.8, -18],
    radiusTop: 3.4,
    radiusBottom: 5.8,
    height: 5.6,
    color: THEME.colors.mesaMain,
    rotY: 0.2,
  },
  {
    pos: [12.5, 3.6, -21],
    radiusTop: 4.1,
    radiusBottom: 7.0,
    height: 7.2,
    color: THEME.colors.mesaDark,
    rotY: 0.7,
  },
  {
    pos: [-2.2, 4.4, -29],
    radiusTop: 5.2,
    radiusBottom: 8.6,
    height: 8.8,
    color: THEME.colors.mesaTop,
    rotY: 1.1,
  },
  {
    pos: [-15.5, 1.9, -7.5],
    radiusTop: 2.2,
    radiusBottom: 4.2,
    height: 3.8,
    color: THEME.colors.mesaDark,
    rotY: 0.5,
  },
  {
    pos: [14.0, 2.1, -6.5],
    radiusTop: 2.5,
    radiusBottom: 4.4,
    height: 4.2,
    color: THEME.colors.mesaMain,
    rotY: 1.9,
  },
];

const CACTI: ReadonlyArray<{
  pos: [number, number, number];
  scale: number;
  rotY: number;
}> = [
  { pos: [-3.4, 0, -4.5], scale: 1.0, rotY: 0.4 },
  { pos: [3.1, 0, -5.8], scale: 1.18, rotY: -0.6 },
  { pos: [-5.1, 0, -0.5], scale: 0.85, rotY: 1.3 },
];

const StylizedCactus: React.FC<{
  position: [number, number, number];
  scale: number;
  rotationY: number;
}> = ({ position, scale, rotationY }) => (
  <group position={position} scale={scale} rotation={[0, rotationY, 0]}>
    <mesh position={[0, 0.75, 0]} castShadow receiveShadow>
      <cylinderGeometry args={[0.14, 0.17, 1.5, 7]} />
      <meshStandardMaterial color={THEME.colors.cactus} roughness={0.9} flatShading />
    </mesh>
    <mesh position={[-0.27, 0.9, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
      <cylinderGeometry args={[0.09, 0.1, 0.34, 6]} />
      <meshStandardMaterial color={THEME.colors.cactusDark} roughness={0.9} flatShading />
    </mesh>
    <mesh position={[-0.4, 1.15, 0]} castShadow>
      <cylinderGeometry args={[0.085, 0.095, 0.52, 6]} />
      <meshStandardMaterial color={THEME.colors.cactus} roughness={0.9} flatShading />
    </mesh>
    <mesh position={[0.25, 0.68, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
      <cylinderGeometry args={[0.085, 0.095, 0.3, 6]} />
      <meshStandardMaterial color={THEME.colors.cactusDark} roughness={0.9} flatShading />
    </mesh>
    <mesh position={[0.38, 0.9, 0]} castShadow>
      <cylinderGeometry args={[0.08, 0.09, 0.44, 6]} />
      <meshStandardMaterial color={THEME.colors.cactus} roughness={0.9} flatShading />
    </mesh>
  </group>
);

export const StylizedEnv: React.FC = () => {
  // Lightweight sky gradient texture on a BackSide sphere (avoids custom GLSL on swangle)
  const skyTexture = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 4;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const grad = ctx.createLinearGradient(0, 0, 0, 256);
      grad.addColorStop(0.0, THEME.colors.skyTop);
      grad.addColorStop(0.36, THEME.colors.skyMid);
      grad.addColorStop(0.54, THEME.colors.skyHorizon);
      grad.addColorStop(1.0, THEME.colors.groundTerracotta);
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 4, 256);
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return tex;
  }, []);

  useEffect(() => {
    return () => {
      skyTexture.dispose();
    };
  }, [skyTexture]);

  const sleepers = useMemo(() => {
    return Array.from({ length: SLEEPER_COUNT }, (_, i) => ({
      id: i,
      z: SLEEPER_START_Z + i * SLEEPER_SPACING,
      alt: i % 2 === 0,
    }));
  }, []);

  // Intentional sawed gaps in the steel rails right ahead of the character
  const railSegments: ReadonlyArray<{
    x: number;
    zStart: number;
    zEnd: number;
  }> = useMemo(
    () => [
      // Left rail (gap between z = 0.85 and z = 1.18)
      { x: -0.58, zStart: -22.5, zEnd: 0.85 },
      { x: -0.58, zStart: 1.18, zEnd: 13.5 },
      // Right rail (gap between z = 1.12 and z = 1.46)
      { x: 0.58, zStart: -22.5, zEnd: 1.12 },
      { x: 0.58, zStart: 1.46, zEnd: 13.5 },
    ],
    [],
  );

  return (
    <>
      <color attach="background" args={[THEME.colors.skyHorizon]} />
      <fog attach="fog" args={[THEME.colors.fog, 14, 48]} />
      <group name="stylized-desert-env">

      {/* Gradient sky dome */}
      <mesh name="sky-dome" scale={[55, 55, 55]}>
        <sphereGeometry args={[1, 16, 12]} />
        <meshBasicMaterial map={skyTexture} side={THREE.BackSide} fog={false} />
      </mesh>

      {/* Sun disc */}
      <mesh position={[-8, 13, -34]}>
        <sphereGeometry args={[2.1, 14, 12]} />
        <meshBasicMaterial color={THEME.colors.sun} fog={false} />
      </mesh>

      {/* Efficient CPU-friendly lighting rig */}
      <ambientLight intensity={0.48} color="#fff2df" />
      <hemisphereLight
        args={[THEME.colors.skyTop, THEME.colors.groundTerracotta, 0.52]}
      />
      <directionalLight
        position={[6.5, 9.2, 5.2]}
        intensity={2.15}
        color="#fff3d1"
        castShadow
        shadow-mapSize={[
          THEME.animation.shadowMapSize,
          THEME.animation.shadowMapSize,
        ]}
        shadow-camera-near={1}
        shadow-camera-far={28}
        shadow-camera-left={-7.5}
        shadow-camera-right={7.5}
        shadow-camera-top={7.5}
        shadow-camera-bottom={-7.5}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
      />

      {/* Terracotta desert ground plane */}
      <mesh
        name="desert-ground"
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, 0, -4]}
        receiveShadow
      >
        <planeGeometry args={[90, 90]} />
        <meshStandardMaterial
          color={THEME.colors.groundTerracotta}
          roughness={0.95}
          metalness={0.0}
        />
      </mesh>

      {/* Subtle warm sand patches for ground variety */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0.25]}
        position={[-4.5, 0.005, -2.5]}
        receiveShadow
      >
        <circleGeometry args={[3.2, 9]} />
        <meshStandardMaterial color={THEME.colors.groundPatch} roughness={0.96} />
      </mesh>
      <mesh
        rotation={[-Math.PI / 2, 0, -0.3]}
        position={[4.8, 0.005, -3.8]}
        receiveShadow
      >
        <circleGeometry args={[2.7, 8]} />
        <meshStandardMaterial color={THEME.colors.groundPatch} roughness={0.96} />
      </mesh>

      {/* Railroad gravel ballast bed */}
      <mesh
        name="rail-ballast"
        position={[0, 0.025, -4.5]}
        receiveShadow
        castShadow
      >
        <boxGeometry args={[2.08, 0.05, 36.5]} />
        <meshStandardMaterial color={THEME.colors.ballast} roughness={0.98} />
      </mesh>

      {/* Wooden sleepers (ties) */}
      <group name="rail-sleepers">
        {sleepers.map((s) => (
          <mesh
            key={s.id}
            position={[0, 0.075, s.z]}
            castShadow
            receiveShadow
          >
            <boxGeometry args={[1.76, 0.07, 0.24]} />
            <meshStandardMaterial
              color={
                s.alt ? THEME.colors.woodSleeper : THEME.colors.woodSleeperAlt
              }
              roughness={0.92}
            />
          </mesh>
        ))}
      </group>

      {/* Steel rails (segmented with intentional sawed gaps) */}
      <group name="steel-rails">
        {railSegments.map((seg, idx) => {
          const length = seg.zEnd - seg.zStart;
          const centerZ = (seg.zStart + seg.zEnd) * 0.5;
          return (
            <group key={idx} position={[seg.x, 0.145, centerZ]}>
              <mesh castShadow receiveShadow>
                <boxGeometry args={[0.09, 0.085, length]} />
                <meshStandardMaterial
                  color={THEME.colors.steelSide}
                  roughness={0.48}
                  metalness={0.55}
                />
              </mesh>
              <mesh position={[0, 0.046, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.11, 0.022, length]} />
                <meshStandardMaterial
                  color={THEME.colors.steelRail}
                  roughness={0.32}
                  metalness={0.68}
                />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* Distant low-poly mesas / cliffs */}
      <group name="desert-mesas">
        {MESAS.map((mesa, i) => (
          <mesh
            key={i}
            position={mesa.pos}
            rotation={[0, mesa.rotY, 0]}
            receiveShadow
          >
            <cylinderGeometry
              args={[mesa.radiusTop, mesa.radiusBottom, mesa.height, 7]}
            />
            <meshStandardMaterial
              color={mesa.color}
              roughness={0.95}
              flatShading
            />
          </mesh>
        ))}
      </group>

      {/* Foreground low-poly rocks */}
      <group name="desert-rocks">
        {ROCKS.map((rock, i) => (
          <mesh
            key={i}
            position={rock.pos}
            scale={rock.scale}
            rotation={[0, rock.rotY, 0]}
            castShadow
            receiveShadow
          >
            <dodecahedronGeometry args={[0.55, 0]} />
            <meshStandardMaterial
              color={THEME.colors.rock}
              roughness={0.93}
              flatShading
            />
          </mesh>
        ))}
      </group>

      {/* Stylized desert cacti */}
      <group name="desert-cacti">
        {CACTI.map((c, i) => (
          <StylizedCactus
            key={i}
            position={c.pos}
            scale={c.scale}
            rotationY={c.rotY}
          />
        ))}
      </group>
      </group>
    </>
  );
};
