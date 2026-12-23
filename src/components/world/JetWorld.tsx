import React, { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { useThree } from "@react-three/fiber";
import { interpolate, useCurrentFrame } from "remotion";
import * as THREE from "three";
import { ArticulatedCharacter } from "../characters/ArticulatedCharacter";
import { JET_BEATS } from "../../data/roundWindowsJetCues";
import {
  createBlueprintTexture,
  createCabinCarpetTexture,
  createCloudTexture,
  createHangarConcreteTexture,
  createHangarWallTexture,
  createRivetedAluminumTexture,
  createSkyGradientTexture,
  createWoodPanelTexture,
} from "../../utils/proceduralTextures";
import { HangarBanner, MonthSixAltimeter } from "./JetDiegeticProps";

const CLOUD_OFFSETS: ReadonlyArray<{ x: number; y: number; z: number; s: number; spd: number }> = [
  { x: -7.5, y: 7.2, z: -14, s: 5.5, spd: 0.03 },
  { x: 5.2, y: 8.6, z: -18, s: 6.2, spd: 0.025 },
  { x: -2.0, y: 1.5, z: -11, s: 4.8, spd: 0.09 },
  { x: 6.0, y: 0.4, z: -9, s: 5.2, spd: 0.11 },
  { x: -6.2, y: 4.2, z: -8, s: 4.6, spd: 0.14 },
  { x: 3.4, y: 5.8, z: -12, s: 5.0, spd: 0.08 },
];

export interface JetWorldProps {
  activeZoneX: number;
  activeZoneY: number;
}

export const JetWorld: React.FC<JetWorldProps> = ({ activeZoneX, activeZoneY }) => {
  const frame = useCurrentFrame();
  const { scene } = useThree();
  const dirLightRef = useRef<THREE.DirectionalLight | null>(null);
  const B = JET_BEATS;

  // Deterministic procedural PBR textures (created once & properly disposed!)
  const tex = useMemo(() => {
    return {
      alum: createRivetedAluminumTexture("#d4dce6", 3, 1),
      alumDark: createRivetedAluminumTexture("#9fb0c2", 2, 1),
      concrete: createHangarConcreteTexture(5, 5),
      hangarWall: createHangarWallTexture(5, 2),
      wood: createWoodPanelTexture("#7d4726", 3, 1),
      woodLight: createWoodPanelTexture("#a3663a", 2, 1),
      carpet: createCabinCarpetTexture(3, 4),
      blueprint: createBlueprintTexture(),
      cloud: createCloudTexture(),
      sky: createSkyGradientTexture(),
    };
  }, []);

  useEffect(() => {
    return () => {
      tex.alum.dispose();
      tex.alumDark.dispose();
      tex.concrete.dispose();
      tex.hangarWall.dispose();
      tex.wood.dispose();
      tex.woodLight.dispose();
      tex.carpet.dispose();
      tex.blueprint.dispose();
      tex.cloud.dispose();
      tex.sky.dispose();
    };
  }, [tex]);

  useLayoutEffect(() => {
    const l = dirLightRef.current;
    if (!l) return;
    if (l.target.parent !== scene) {
      scene.add(l.target);
    }
    l.target.position.set(activeZoneX, activeZoneY + 1.5, 0);
    l.target.updateMatrixWorld();
  }, [scene, activeZoneX, activeZoneY]);

  // Stratospheric high-altitude mood shift from Month 6 onward!
  const highAltT = interpolate(
    frame,
    [B.monthSix - 6, B.altitudeSwell + 10, B.roundPayoff, B.roundPayoff + 24],
    [0, 1, 1, 0.25],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const skyTint = useMemo(() => {
    const day = new THREE.Color("#72b8ed");
    const high = new THREE.Color("#132b57");
    return day.clone().lerp(high, highAltT);
  }, [highAltT]);

  const fogColor = useMemo(() => {
    const day = new THREE.Color("#d5e6f5");
    const high = new THREE.Color("#294a7a");
    return day.clone().lerp(high, highAltT);
  }, [highAltT]);

  // Altimeter climbs deterministically 0 -> 35,000 FT
  const altProgress = interpolate(
    frame,
    [B.monthSix - 4, B.altitudeSwell - 4],
    [0.08, 1.0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Balloon pressurization swell at 35,000 FT!
  const swellAmount =
    frame >= B.altitudeSwell && frame < B.roundPayoff
      ? 1 + interpolate(frame, [B.altitudeSwell, B.crackBurst], [0, 0.12], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }) + Math.sin(frame * 0.4) * 0.015
      : 1;

  // Stress cracks shoot outward from all four 90° corners of the square window!
  const crackT = interpolate(
    frame,
    [B.stressCrack + 14, B.crackBurst + 6],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Smooth round-window payoff highlight ring
  const roundPayoffT = interpolate(
    frame,
    [B.roundPayoff, B.roundPayoff + 18],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <>
      <color attach="background" args={[skyTint]} />
      <fog attach="fog" args={[fogColor, 15, 58]} />

      {/* Gradient Sky Dome tracking active zone */}
      <mesh position={[activeZoneX, activeZoneY, 0]} scale={[76, 76, 76]}>
        <sphereGeometry args={[1, 16, 12]} />
        <meshBasicMaterial
          map={tex.sky}
          color={skyTint}
          side={THREE.BackSide}
          fog={false}
        />
      </mesh>

      {/* Warm sun directional light + cool sky fill */}
      <ambientLight intensity={interpolate(highAltT, [0, 1], [0.58, 0.42])} color="#fff5e6" />
      <hemisphereLight args={["#7ec4ff", "#7a685c", 0.56]} />
      <directionalLight
        ref={dirLightRef}
        position={[activeZoneX + 7.5, activeZoneY + 11, 9.5]}
        intensity={interpolate(highAltT, [0, 1], [2.25, 2.55])}
        color={highAltT > 0.6 ? "#e0efff" : "#fff1cf"}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={38}
        shadow-camera-left={-11}
        shadow-camera-right={11}
        shadow-camera-top={11}
        shadow-camera-bottom={-11}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
      />

      {/* ===================================================================== */}
      {/* ZONE A (x = 0): AIRCRAFT HANGAR — HOOK & BOSS PURPLE RAGE!            */}
      {/* ===================================================================== */}
      <group name="zone-a-hangar" position={[0, 0, 0]}>
        {/* Textured concrete floor with joints & aggregate bump */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[28, 22]} />
          <meshStandardMaterial
            map={tex.concrete.map}
            bumpMap={tex.concrete.bumpMap}
            bumpScale={0.06}
            roughness={0.88}
          />
        </mesh>
        {/* Painted yellow safety stripe across hangar floor */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.015, 2.6]}>
          <planeGeometry args={[24, 0.24]} />
          <meshStandardMaterial color="#e0ad24" roughness={0.7} />
        </mesh>

        {/* Corrugated steel hangar back wall */}
        <mesh position={[0, 5.2, -5.8]} receiveShadow>
          <boxGeometry args={[24, 10.6, 0.4]} />
          <meshStandardMaterial
            map={tex.hangarWall.map}
            bumpMap={tex.hangarWall.bumpMap}
            bumpScale={0.08}
            roughness={0.72}
            metalness={0.35}
          />
        </mesh>
        {/* Steel structural support pillars */}
        {[-6.2, 6.2].map((px) => (
          <mesh key={px} position={[px, 5.2, -5.3]} castShadow>
            <boxGeometry args={[0.55, 10.4, 0.65]} />
            <meshStandardMaterial
              map={tex.alumDark.map}
              bumpMap={tex.alumDark.bumpMap}
              bumpScale={0.04}
              metalness={0.55}
              roughness={0.48}
            />
          </mesh>
        ))}

        {/* Overhead hangar race banner */}
        <HangarBanner position={[0, 6.2, -4.9]} />

        {/* Riveted aluminum passenger jet fuselage (with smooth ROUND/OVAL windows!) */}
        <group position={[0, 2.6, -2.0]} rotation={[0, 0, Math.PI / 2]}>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[1.65, 1.65, 10.6, 20]} />
            <meshStandardMaterial
              map={tex.alum.map}
              bumpMap={tex.alum.bumpMap}
              bumpScale={0.05}
              metalness={0.62}
              roughness={0.36}
            />
          </mesh>
          {/* Classic crimson airline racing cheatline stripe */}
          <mesh>
            <cylinderGeometry args={[1.67, 1.67, 10.6, 20, 1, true, -0.18, 0.36]} />
            <meshStandardMaterial color="#b8242e" roughness={0.42} />
          </mesh>
        </group>

        {/* Smooth OVAL cabin windows along fuselage */}
        {[-2.8, -0.9, 1.0, 2.9].map((wx) => (
          <group key={wx} position={[wx, 2.9, -0.32]}>
            <mesh rotation={[Math.PI / 2, 0, 0]} scale={[0.85, 1, 1.15]}>
              <cylinderGeometry args={[0.42, 0.42, 0.14, 18]} />
              <meshStandardMaterial color="#8f9faf" metalness={0.65} roughness={0.3} />
            </mesh>
            <mesh position={[0, 0, 0.08]} scale={[0.68, 0.92, 1]}>
              <circleGeometry args={[0.38, 18]} />
              <meshBasicMaterial color="#1d3554" />
            </mesh>
          </group>
        ))}

        {/* Engineer actively grinding/rounding window with sparks! */}
        <ArticulatedCharacter
          position={[-0.75, 0.0, 1.55]}
          role="engineer"
          pose={frame < B.bossStorm ? "working_tool" : "shocked_lean"}
          scale={1.06}
          rotationY={0.12}
        />

        {/* Mustachioed Boss storms in -> pointing_angry -> PURPLE RAGE + steam! */}
        {frame >= B.bossStorm - 8 && (
          <ArticulatedCharacter
            position={[1.45, 0.0, 1.7]}
            role="boss"
            pose={frame >= B.airlineRace && frame < B.flyingHotel ? "pointing_angry" : "laughing_lean"}
            purpleRage={frame >= B.purple - 4 && frame < B.flyingHotel}
            scale={1.1}
            rotationY={-0.18}
            flipX
          />
        )}
      </group>

      {/* ===================================================================== */}
      {/* ZONE B (x = 32): BLUEPRINT WORKSHOP DESK (CLOSE-UP!)                  */}
      {/* ===================================================================== */}
      <group name="zone-b-blueprint" position={[32, 0, 0]}>
        {/* Warm wooden workshop back wall */}
        <mesh position={[0, 4.4, -3.4]} receiveShadow>
          <boxGeometry args={[14, 9.2, 0.4]} />
          <meshStandardMaterial
            map={tex.wood.map}
            bumpMap={tex.wood.bumpMap}
            bumpScale={0.07}
            roughness={0.82}
          />
        </mesh>
        {/* Concrete workshop floor */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[18, 14]} />
          <meshStandardMaterial
            map={tex.concrete.map}
            bumpMap={tex.concrete.bumpMap}
            bumpScale={0.05}
            roughness={0.88}
          />
        </mesh>
        {/* Technical blueprint board mounted cleanly on workshop wall */}
        <mesh position={[0, 3.6, -2.95]} castShadow>
          <boxGeometry args={[5.4, 3.6, 0.14]} />
          <meshStandardMaterial map={tex.blueprint} roughness={0.62} />
        </mesh>
        {/* Drafting table */}
        <mesh position={[0, 1.25, -0.5]} castShadow receiveShadow>
          <boxGeometry args={[5.2, 0.25, 2.2]} />
          <meshStandardMaterial
            map={tex.woodLight.map}
            bumpMap={tex.woodLight.bumpMap}
            bumpScale={0.05}
            roughness={0.72}
          />
        </mesh>
        {/* Engineer inspecting blueprint sheet in hands */}
        <ArticulatedCharacter
          position={[-0.9, 0.0, 1.45]}
          role="engineer"
          pose="inspecting_blueprint"
          scale={1.06}
          rotationY={0.14}
        />
        {/* Boss glaring/laughing at square dream */}
        <ArticulatedCharacter
          position={[1.35, 0.0, 1.5]}
          role="boss"
          pose="laughing_lean"
          scale={1.05}
          rotationY={-0.16}
          flipX
        />
      </group>

      {/* ===================================================================== */}
      {/* ZONE C (x = 64): LUXURY CABIN INTERIOR (WIDE SQUARE WINDOWS!)         */}
      {/* ===================================================================== */}
      <group name="zone-c-vip-cabin" position={[64, 0, 0]}>
        {/* Woven burgundy & gold diamond carpet */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[14, 12]} />
          <meshStandardMaterial
            map={tex.carpet.map}
            bumpMap={tex.carpet.bumpMap}
            bumpScale={0.05}
            roughness={0.9}
          />
        </mesh>
        {/* Rich walnut wood cabin back wall framing WIDE SQUARE panoramic windows */}
        <mesh position={[0, 3.8, -3.2]} receiveShadow>
          <boxGeometry args={[14, 7.6, 0.4]} />
          <meshStandardMaterial
            map={tex.wood.map}
            bumpMap={tex.wood.bumpMap}
            bumpScale={0.06}
            roughness={0.76}
          />
        </mesh>
        {/* Wide gleaming SQUARE windows looking out at bright sky & stylized clouds! */}
        {[-2.2, 0, 2.2].map((wx) => (
          <group key={wx} position={[wx, 3.3, -2.92]}>
            <mesh>
              <boxGeometry args={[1.75, 2.1, 0.14]} />
              <meshStandardMaterial color="#c99c3c" metalness={0.62} roughness={0.32} />
            </mesh>
            <mesh position={[0, 0, 0.08]}>
              <planeGeometry args={[1.52, 1.86]} />
              <meshBasicMaterial color="#72baf2" />
            </mesh>
            {/* Fluffy cloud passing outside cabin window */}
            <mesh position={[((frame * 0.025 + wx) % 1.2) - 0.6, -0.15, 0.09]}>
              <planeGeometry args={[1.25, 0.65]} />
              <meshBasicMaterial map={tex.cloud} transparent />
            </mesh>
          </group>
        ))}

        {/* Warm brass cabin wall lamps */}
        {[-3.4, 3.4].map((lx) => (
          <mesh key={lx} position={[lx, 4.3, -2.65]}>
            <sphereGeometry args={[0.24, 10, 8]} />
            <meshBasicMaterial color="#ffefb3" />
          </mesh>
        ))}
        <pointLight position={[0, 4.2, -0.8]} intensity={3.2} distance={10} color="#ffe4aa" />

        {/* Upholstered cabin seat backs */}
        {[-1.35, 1.35].map((sx) => (
          <mesh key={sx} position={[sx, 1.15, -1.6]} castShadow receiveShadow>
            <boxGeometry args={[1.9, 2.1, 0.9]} />
            <meshStandardMaterial
              map={tex.carpet.map}
              bumpMap={tex.carpet.bumpMap}
              bumpScale={0.04}
              roughness={0.85}
            />
          </mesh>
        ))}

        {/* VIP sipping hot tea (hands firmly holding cup & saucer!) */}
        <ArticulatedCharacter
          position={[-1.05, 0.0, 0.75]}
          role="vip"
          pose="sipping_tea"
          scale={1.06}
          rotationY={0.1}
        />
        {/* Rival Boss roaring with laughter */}
        <ArticulatedCharacter
          position={[1.15, 0.0, 0.8]}
          role="boss"
          pose="laughing_lean"
          scale={1.06}
          rotationY={-0.14}
          flipX
        />
      </group>

      {/* ===================================================================== */}
      {/* ZONE D (x = 96): RUNWAY & THE SKYWARD POST NEWSPAPER                  */}
      {/* ===================================================================== */}
      <group name="zone-d-newspaper" position={[96, 0, 0]}>
        {/* Textured tarmac runway */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[28, 22]} />
          <meshStandardMaterial
            map={tex.concrete.map}
            bumpMap={tex.concrete.bumpMap}
            bumpScale={0.06}
            roughness={0.9}
          />
        </mesh>
        {/* Background hangar silhouette & clouds */}
        <mesh position={[0, 3.8, -11.5]}>
          <boxGeometry args={[18, 7.6, 2.0]} />
          <meshStandardMaterial
            map={tex.hangarWall.map}
            bumpMap={tex.hangarWall.bumpMap}
            bumpScale={0.06}
            roughness={0.78}
          />
        </mesh>
        {CLOUD_OFFSETS.slice(0, 3).map((cl, i) => (
          <mesh key={i} position={[cl.x + Math.sin(frame * 0.015 + i) * 0.8, cl.y, cl.z]}>
            <planeGeometry args={[cl.s, cl.s * 0.5]} />
            <meshBasicMaterial map={tex.cloud} transparent />
          </mesh>
        ))}

        {/* Engineer sitting calmly on a wooden crate dangling feet */}
        <mesh position={[2.2, 0.65, -1.6]} castShadow receiveShadow>
          <boxGeometry args={[1.5, 1.3, 1.3]} />
          <meshStandardMaterial
            map={tex.woodLight.map}
            bumpMap={tex.woodLight.bumpMap}
            bumpScale={0.05}
            roughness={0.8}
          />
        </mesh>
        <ArticulatedCharacter
          position={[2.2, 0.72, -1.25]}
          role="engineer"
          pose="sitting_dangling"
          scale={0.92}
          rotationY={-0.18}
        />

        {/* Newsboy dead-center holding detailed THE SKYWARD POST newspaper */}
        <ArticulatedCharacter
          position={[-0.15, 0.0, 1.65]}
          role="newsboy"
          pose="inspecting_blueprint"
          scale={1.16}
          rotationY={0.03}
        />
      </group>

      {/* ===================================================================== */}
      {/* ZONE E (x = 128): MONTH 6 ALTIMETER & 35,000 FT CLIMAX!               */}
      {/* ===================================================================== */}
      <group name="zone-e-altitude" position={[128, 0, 0]}>
        {/* Macro insert board positioned cleanly above cloud flight corridor */}
        <group position={[0, 16, 0]}>
          <mesh position={[0, 0, -1.8]}>
            <boxGeometry args={[14, 10, 0.4]} />
            <meshStandardMaterial
              map={tex.hangarWall.map}
              bumpMap={tex.hangarWall.bumpMap}
              bumpScale={0.06}
              roughness={0.78}
            />
          </mesh>
          <MonthSixAltimeter position={[0, 0, 0]} altitudeProgress={altProgress} />
        </group>

        {/* Rushing stylized clouds at 35,000 FT */}
        {CLOUD_OFFSETS.map((cl, i) => (
          <mesh
            key={i}
            position={[
              cl.x - ((frame * cl.spd + i * 3.1) % 18) + 9,
              cl.y - 1.2,
              cl.z,
            ]}
          >
            <planeGeometry args={[cl.s * 1.15, cl.s * 0.56]} />
            <meshBasicMaterial map={tex.cloud} transparent opacity={0.9} />
          </mesh>
        ))}

        {/* Pressurized jet hull swelling like a balloon at 35,000 FT! */}
        <group
          position={[0, 2.5, 0]}
          scale={[1, swellAmount, swellAmount]}
        >
          <mesh rotation={[0, 0, Math.PI / 2]} castShadow receiveShadow>
            <cylinderGeometry args={[1.95, 1.95, 11.4, 22]} />
            <meshStandardMaterial
              map={tex.alum.map}
              bumpMap={tex.alum.bumpMap}
              bumpScale={0.06}
              metalness={0.62}
              roughness={0.34}
            />
          </mesh>

          {/* Left: Square Window (90° SHARP CORNERS -> STRESS CRACKS SHOOT OUT!) */}
          <group position={[-1.4, 0.1, 1.96]}>
            <mesh>
              <boxGeometry args={[1.9, 1.9, 0.16]} />
              <meshStandardMaterial color="#8f9faf" metalness={0.65} roughness={0.3} />
            </mesh>
            <mesh position={[0, 0, 0.09]}>
              <planeGeometry args={[1.56, 1.56]} />
              <meshBasicMaterial color={crackT > 0.2 ? "#2b4263" : "#7dc2f5"} />
            </mesh>
            {/* Sharp jagged stress cracks shooting from ALL FOUR 90° corners! */}
            {crackT > 0 &&
              [
                [-0.86, 0.86, 0.72],
                [0.86, 0.86, -0.72],
                [-0.86, -0.86, -0.72],
                [0.86, -0.86, 0.72],
              ].map(([cx, cy, rot], idx) => (
                <mesh
                  key={idx}
                  position={[
                    cx + Math.sign(cx) * crackT * 0.55,
                    cy + Math.sign(cy) * crackT * 0.45,
                    0.12,
                  ]}
                  rotation={[0, 0, rot]}
                  scale={[crackT * 1.4, 1, 1]}
                >
                  <boxGeometry args={[1.15, 0.1, 0.04]} />
                  <meshBasicMaterial color={idx % 2 === 0 ? "#1a1414" : "#ff4252"} />
                </mesh>
              ))}
          </group>

          {/* Right: Smooth OVAL Window (spreads stress evenly -> safe green glow!) */}
          <group position={[1.85, 0.1, 1.96]}>
            <mesh rotation={[Math.PI / 2, 0, 0]} scale={[0.85, 1, 1.1]}>
              <cylinderGeometry args={[0.78, 0.78, 0.16, 22]} />
              <meshStandardMaterial
                color="#9fb0c2"
                emissive="#33d17a"
                emissiveIntensity={roundPayoffT * 0.55}
                metalness={0.62}
                roughness={0.28}
              />
            </mesh>
            <mesh position={[0, 0, 0.09]} scale={[0.7, 0.94, 1]}>
              <circleGeometry args={[0.68, 22]} />
              <meshBasicMaterial color="#1f3b5c" />
            </mesh>
            {roundPayoffT > 0.1 && (
              <mesh position={[0, 0, 0.12]} scale={[0.88, 1.12, 1]}>
                <ringGeometry args={[0.72, 0.88, 28]} />
                <meshBasicMaterial color="#5ef29e" transparent opacity={roundPayoffT * 0.88} />
              </mesh>
            )}
          </group>
        </group>

        {/* Panicking Boss running aside so 4-corner stress cracks read cleanly */}
        {frame >= B.stressCrack && frame < B.roundPayoff && (
          <ArticulatedCharacter
            position={[-2.95, 0.25, 2.35]}
            role="boss"
            pose="panicking_run"
            purpleRage={false}
            scale={0.86}
          />
        )}

        {/* Engineer proud reveal next to the safe smooth round window! */}
        {frame >= B.roundPayoff && (
          <ArticulatedCharacter
            position={[3.05, 0.18, 2.35]}
            role="engineer"
            pose="laughing_lean"
            scale={0.94}
          />
        )}
      </group>
    </>
  );
};
