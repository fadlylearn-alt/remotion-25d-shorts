import React, { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { useThree } from "@react-three/fiber";
import { interpolate, useCurrentFrame } from "remotion";
import * as THREE from "three";
import { LonewolfCharacter } from "../characters/LonewolfCharacter";
import { BACKWARDS_DAM_BEATS } from "../../data/backwardsDamCues";
import { BannerSign, CalendarGaugeInsert } from "./DiegeticProps";

const ARCH_SEGMENTS = 11;

interface FlatWallBlock {
  x: number;
  y: number;
  zOffset: number;
  rotZ: number;
  rotX: number;
  color: string;
}

const FLAT_WALL_BLOCKS: ReadonlyArray<FlatWallBlock> = (() => {
  const arr: FlatWallBlock[] = [];
  const colors = ["#9e4a2f", "#8a3f28", "#ab5738", "#7a3622"];
  for (let row = 0; row < 5; row++) {
    for (let col = -3; col <= 3; col++) {
      const idx = row * 7 + (col + 3);
      arr.push({
        x: col * 1.18,
        y: 0.7 + row * 1.18,
        zOffset: (idx % 3 === 0 ? 1 : 0.7) * (1 - Math.abs(col) * 0.16),
        rotZ: ((idx % 5) - 2) * 0.12,
        rotX: 0.25 + (row * 0.08),
        color: colors[idx % colors.length],
      });
    }
  }
  return arr;
})();

const CanyonCliffs: React.FC<{ offsetX: number; mirror?: boolean }> = ({
  offsetX,
  mirror = false,
}) => {
  const sideSign = mirror ? -1 : 1;
  return (
    <group position={[offsetX, 0, -2.8]}>
      {/* Left stratified canyon cliff (kept clear of foreground camera z > +2.2) */}
      <group position={[-8.6 * sideSign, 0, 0]}>
        <mesh position={[-1.4, 2.2, 0]} castShadow receiveShadow>
          <boxGeometry args={[6.8, 4.4, 10]} />
          <meshStandardMaterial color="#a84928" roughness={0.94} flatShading />
        </mesh>
        <mesh position={[-2.0, 5.4, -0.4]} castShadow receiveShadow>
          <boxGeometry args={[7.4, 2.4, 10]} />
          <meshStandardMaterial color="#d4723d" roughness={0.94} flatShading />
        </mesh>
        <mesh position={[-2.6, 8.2, -0.8]} receiveShadow>
          <boxGeometry args={[8.0, 3.4, 10]} />
          <meshStandardMaterial color="#8d3920" roughness={0.95} flatShading />
        </mesh>
      </group>

      {/* Right stratified canyon cliff */}
      <group position={[8.6 * sideSign, 0, 0]}>
        <mesh position={[1.4, 2.3, 0]} castShadow receiveShadow>
          <boxGeometry args={[6.8, 4.6, 10]} />
          <meshStandardMaterial color="#9c4225" roughness={0.94} flatShading />
        </mesh>
        <mesh position={[2.0, 5.6, -0.4]} castShadow receiveShadow>
          <boxGeometry args={[7.4, 2.4, 10]} />
          <meshStandardMaterial color="#df8148" roughness={0.94} flatShading />
        </mesh>
        <mesh position={[2.6, 8.5, -0.8]} receiveShadow>
          <boxGeometry args={[8.0, 3.6, 10]} />
          <meshStandardMaterial color="#82341d" roughness={0.95} flatShading />
        </mesh>
      </group>
    </group>
  );
};

export interface CanyonDamWorldProps {
  activeZoneX: number; // Light tracks whichever canyon/plaza zone camera views
}

export const CanyonDamWorld: React.FC<CanyonDamWorldProps> = ({
  activeZoneX,
}) => {
  const frame = useCurrentFrame();
  const { scene } = useThree();
  const dirLightRef = useRef<THREE.DirectionalLight | null>(null);
  const B = BACKWARDS_DAM_BEATS;

  useLayoutEffect(() => {
    const light = dirLightRef.current;
    if (!light) return;
    if (light.target.parent !== scene) {
      scene.add(light.target);
    }
    light.target.position.set(activeZoneX, 1.5, 0);
    light.target.updateMatrixWorld();
  }, [scene, activeZoneX]);

  // Atmospheric mood shift: sunny golden-hour -> dark storm during April flood -> bright victory sun
  const stormT = interpolate(
    frame,
    [B.april - 8, B.april + 12, B.backwardsArch - 6, B.backwardsArch + 20],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Brief deterministic lightning flash on storm impact
  const lightning =
    frame === B.smashed || frame === B.smashed + 2 || frame === B.flatCrack
      ? 0.9
      : 0;

  const skyColor = useMemo(() => {
    const sunny = new THREE.Color("#6bb6eb");
    const storm = new THREE.Color("#293b52");
    const c = sunny.clone().lerp(storm, stormT);
    if (lightning > 0) {
      c.lerp(new THREE.Color("#dcecff"), 0.55);
    }
    return c;
  }, [stormT, lightning]);

  const fogColor = useMemo(() => {
    const sunny = new THREE.Color("#ebb98a");
    const storm = new THREE.Color("#3a4a63");
    return sunny.clone().lerp(storm, stormT);
  }, [stormT]);

  // Rising water reservoir level
  const waterLevel = interpolate(
    frame,
    [0, B.april, B.smashed + 18, B.totalFrames],
    [2.1, 2.55, 5.2, 5.1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Slight deterministic water surface bob
  const waterRipple = Math.sin(frame * 0.22) * 0.08;

  // Flat wall crack / burst progress
  const crackT = interpolate(
    frame,
    [B.flatCrack - 10, B.flatCrack + 16],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const bulgeT = interpolate(
    frame,
    [B.smashed, B.flatCrack],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Golden lock-in sheen when water presses curved arch tighter into cliffs
  const archGlow = interpolate(
    frame,
    [B.backwardsArch, B.tighter + 12, B.totalFrames],
    [0, 0.42, 0.25],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Gauge progress for APRIL macro insert
  const gaugeT = interpolate(frame, [B.april - 4, B.smashed], [0.24, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Character expressions per beat
  const engineerExpr =
    frame >= B.backwardsArch
      ? "happy_wave"
      : frame >= B.rival && frame < B.boss
        ? "side_eye"
        : "neutral";

  const bossAtArch = frame >= B.rival && frame < B.boss;
  const bossExprArch = frame >= B.purple - 4 ? "purple_rage" : "angry";

  const bossExprPlaza =
    frame >= B.flatCrack - 4
      ? "surprised"
      : frame >= B.smashed
        ? "angry"
        : "neutral";

  // Precompute curved brick arch segments bending UPSTREAM (into negative Z water!)
  const archBlocks = useMemo(() => {
    return Array.from({ length: ARCH_SEGMENTS }, (_, i) => {
      const t = i / (ARCH_SEGMENTS - 1); // 0..1 across canyon
      const angle = (t - 0.5) * Math.PI * 0.76;
      const radius = 5.4;
      const x = Math.sin(angle) * radius;
      // Curve juts toward -Z (upstream into roaring reservoir water!)
      const z = -Math.cos(angle) * 2.7 + 1.65;
      return { i, x, z, rotY: angle * 0.92 };
    });
  }, []);

  // Sky gradient dome texture (warm sky / canyon horizon)
  const skyTex = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 4;
    canvas.height = 256;
    const ctx = canvas.getContext("2d");
    if (ctx) {
      const grad = ctx.createLinearGradient(0, 0, 0, 256);
      grad.addColorStop(0.0, "#3a84cc");
      grad.addColorStop(0.45, "#8fc4ec");
      grad.addColorStop(0.65, "#f7d4a1");
      grad.addColorStop(1.0, "#c86c41");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 4, 256);
    }
    const t = new THREE.CanvasTexture(canvas);
    t.colorSpace = THREE.SRGBColorSpace;
    t.needsUpdate = true;
    return t;
  }, []);

  useEffect(() => () => skyTex.dispose(), [skyTex]);

  const sunIntensity = interpolate(stormT, [0, 1], [2.25, 0.78]) + lightning * 1.4;
  const ambientIntensity = interpolate(stormT, [0, 1], [0.54, 0.34]) + lightning * 0.4;

  return (
    <>
      <color attach="background" args={[skyColor]} />
      <fog attach="fog" args={[fogColor, 16, 62]} />

      {/* Sky dome (dims seamlessly under storm clouds) */}
      <mesh position={[activeZoneX, 0, 0]} scale={[78, 78, 78]}>
        <sphereGeometry args={[1, 14, 10]} />
        <meshBasicMaterial
          map={skyTex}
          color={skyColor}
          side={THREE.BackSide}
          fog={false}
        />
      </mesh>

      {/* Directional sunlight tracking active zone for crisp 1024x1024 CPU shadows */}
      <ambientLight intensity={ambientIntensity} color="#fff3e0" />
      <hemisphereLight args={["#75b9ef", "#b85c34", 0.52 * (1 - stormT * 0.45)]} />
      <directionalLight
        ref={dirLightRef}
        position={[activeZoneX + 7.5, 11.5, 8.5]}
        intensity={sunIntensity}
        color={stormT > 0.5 ? "#c8dcff" : "#fff1cf"}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={36}
        shadow-camera-left={-10}
        shadow-camera-right={10}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
        shadow-bias={-0.0005}
        shadow-normalBias={0.03}
      />

      {/* Shared terracotta desert valley floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[24, -0.05, -2]} receiveShadow>
        <planeGeometry args={[140, 80]} />
        <meshStandardMaterial color="#b55d35" roughness={0.95} />
      </mesh>

      {/* ===================================================================== */}
      {/* ZONE A (x = 0): ENGINEER'S CURVED "BACKWARDS" ARCH DAM                */}
      {/* ===================================================================== */}
      <group name="zone-a-arch-dam" position={[0, 0, 0]}>
        <CanyonCliffs offsetX={0} />

        {/* Narrow dry stone canyon floor downstream */}
        <mesh position={[0, 0.08, 4.6]} receiveShadow>
          <boxGeometry args={[10.5, 0.16, 9.2]} />
          <meshStandardMaterial color="#965636" roughness={0.95} />
        </mesh>

        {/* Skinny curved brick arch bending INTO upstream water (-Z) */}
        <group name="curved-arch-wall">
          {archBlocks.map((b) => (
            <group key={b.i} position={[b.x, 0, b.z]} rotation={[0, b.rotY, 0]}>
              <mesh position={[0, 2.55, 0]} castShadow receiveShadow>
                <boxGeometry args={[1.05, 5.1, 0.72]} />
                <meshStandardMaterial
                  color={b.i % 2 === 0 ? "#c87b4c" : "#b5693c"}
                  emissive="#f5b841"
                  emissiveIntensity={archGlow}
                  roughness={0.86}
                />
              </mesh>
              {/* Top walkway cap stone */}
              <mesh position={[0, 5.18, 0]} castShadow receiveShadow>
                <boxGeometry args={[1.12, 0.22, 0.92]} />
                <meshStandardMaterial color="#dfd1b8" roughness={0.82} />
              </mesh>
            </group>
          ))}
        </group>

        {/* Upstream blue reservoir held back by the arch */}
        <mesh position={[0, waterLevel * 0.5 + waterRipple * 0.5, -5.8]} receiveShadow>
          <boxGeometry args={[11.2, waterLevel + waterRipple, 10.6]} />
          <meshStandardMaterial
            color={stormT > 0.5 ? "#1b4d78" : "#2b85c9"}
            roughness={0.28}
            metalness={0.12}
            transparent
            opacity={0.92}
          />
        </mesh>
        {/* White foam crest line right against upstream side of arch */}
        <mesh position={[0, waterLevel + 0.04 + waterRipple, -1.0]}>
          <boxGeometry args={[9.4, 0.16, 0.55]} />
          <meshBasicMaterial color="#e8f5ff" />
        </mesh>

        {/* Engineer standing atop arch crest / front ledge depending on beat */}
        <LonewolfCharacter
          position={
            frame < B.instead
              ? [-0.55, 0.16, 2.35]
              : bossAtArch
                ? [-1.2, 5.29, -0.78]
                : [0.0, 5.29, -0.82]
          }
          role="engineer"
          expression={engineerExpr}
          prop={frame < B.instead ? "trowel" : "none"}
          scale={1.0}
          rotationY={0.14}
        />

        {/* Green victory flag beside Engineer on twist ending */}
        {frame >= B.backwardsArch && (
          <group position={[1.45, 5.29, -0.72]}>
            <mesh position={[0, 0.9, 0]} castShadow>
              <cylinderGeometry args={[0.045, 0.045, 1.8, 6]} />
              <meshStandardMaterial color="#4a3121" />
            </mesh>
            <mesh position={[0.42, 1.5, 0]}>
              <boxGeometry args={[0.82, 0.52, 0.05]} />
              <meshStandardMaterial color="#27a86b" roughness={0.7} />
            </mesh>
          </group>
        )}

        {/* Rival Boss confronting Engineer on arch crest (turns PURPLE!) */}
        {bossAtArch && (
          <LonewolfCharacter
            position={[1.1, 5.29, -0.72]}
            role="boss"
            expression={bossExprArch}
            prop={bossExprArch === "purple_rage" ? "none" : "cane"}
            scale={1.04}
            rotationY={-0.18}
          />
        )}

        {/* Distant red canyon backdrop mesa for depth */}
        <mesh position={[0, 5.5, -22]}>
          <cylinderGeometry args={[9, 14, 11, 7]} />
          <meshStandardMaterial color="#9c4225" roughness={0.96} flatShading />
        </mesh>
      </group>

      {/* ===================================================================== */}
      {/* ZONE B (x = 28): BOSS'S MASSIVE FLAT FORTRESS WALL & PLAZA            */}
      {/* ===================================================================== */}
      <group name="zone-b-flat-plaza" position={[28, 0, 0]}>
        <CanyonCliffs offsetX={0} mirror />

        {/* Wooden promenade plaza deck in front of flat dam */}
        <mesh position={[0, 0.1, 4.4]} receiveShadow>
          <boxGeometry args={[12.5, 0.2, 8.2]} />
          <meshStandardMaterial color="#9c6c43" roughness={0.92} />
        </mesh>

        {/* Grand competition banner (scaled to fit 9:16 vertical frame with margin) */}
        <group scale={[0.78, 0.78, 0.78]} position={[0, 7.1, 1.4]}>
          <BannerSign
            position={[0, 0, 0]}
            line1="FIRST DAM IN"
            line2="GETS IT ALL!"
          />
        </group>

        {/* Yellow construction crane behind flat dam */}
        <group position={[3.8, 0, -2.2]}>
          <mesh position={[0, 4.4, 0]} castShadow>
            <boxGeometry args={[0.55, 8.8, 0.55]} />
            <meshStandardMaterial color="#e0b024" roughness={0.62} />
          </mesh>
          <mesh position={[-2.2, 8.5, 0]} rotation={[0, 0, 0.12]} castShadow>
            <boxGeometry args={[5.4, 0.42, 0.42]} />
            <meshStandardMaterial color="#d49f1b" roughness={0.62} />
          </mesh>
        </group>

        {/* Boss's thick flat brick fortress wall (bulges & cracks during April flood!) */}
        <group name="flat-fortress-wall">
          {FLAT_WALL_BLOCKS.map((blk, i) => {
            const centerFactor = Math.max(0, 1 - Math.abs(blk.x) / 3.8);
            const bulgeZ = bulgeT * centerFactor * 0.58;
            const explodeZ = crackT * blk.zOffset * 2.1 * centerFactor;
            const dropY = crackT * centerFactor * (blk.y * 0.22);
            return (
              <mesh
                key={i}
                position={[
                  blk.x + crackT * Math.sign(blk.x) * 0.35 * centerFactor,
                  blk.y - dropY,
                  0.1 + bulgeZ + explodeZ,
                ]}
                rotation={[crackT * blk.rotX * centerFactor, 0, crackT * blk.rotZ * centerFactor]}
                castShadow
                receiveShadow
              >
                <boxGeometry args={[1.14, 1.14, 1.38]} />
                <meshStandardMaterial color={blk.color} roughness={0.9} flatShading />
              </mesh>
            );
          })}
        </group>

        {/* Upstream reservoir behind flat wall */}
        <mesh position={[0, waterLevel * 0.5, -5.8]}>
          <boxGeometry args={[11.2, waterLevel, 10.6]} />
          <meshStandardMaterial
            color={stormT > 0.5 ? "#163d61" : "#2779bd"}
            roughness={0.28}
          />
        </mesh>

        {/* Bursting floodwater jets shooting straight out through cracked flat wall! */}
        {crackT > 0.05 && (
          <group position={[0, 1.9, 1.1]}>
            <mesh position={[0, 0, crackT * 2.6]} scale={[1.2 + crackT * 1.4, 2.2, crackT * 5.2]}>
              <boxGeometry args={[1.2, 1.0, 1.0]} />
              <meshBasicMaterial color="#4db5ff" transparent opacity={0.85} />
            </mesh>
            <mesh position={[0, -1.25, crackT * 2.9]} scale={[2.6 + crackT * 2.0, 0.35, crackT * 5.6]}>
              <boxGeometry args={[1.2, 1.0, 1.0]} />
              <meshBasicMaterial color="#e8f7ff" transparent opacity={0.9} />
            </mesh>
          </group>
        )}

        {/* Boss standing proudly in plaza (then shocked during flood collapse!) */}
        <LonewolfCharacter
          position={[frame >= B.flatCrack - 4 ? -2.2 : 0.4, 0.2, 3.6]}
          role="boss"
          expression={bossExprPlaza}
          prop={frame >= B.flatCrack - 4 ? "none" : "cane"}
          scale={1.06}
          rotationY={0.12}
        />

        {/* Newsboy appears centered only for the newspaper headline beat */}
        {frame >= B.newspapers - 10 && frame < B.april + 4 && (
          <LonewolfCharacter
            position={[0.0, 0.2, 5.1]}
            role="newsboy"
            expression="neutral"
            prop="newspaper"
            scale={1.08}
            rotationY={0.02}
          />
        )}
      </group>

      {/* ===================================================================== */}
      {/* ZONE C (x = 28, z = -16): COZY LUXURY TEA BOOTH (MAYOR VIP!)          */}
      {/* ===================================================================== */}
      <group name="zone-c-vip-tea" position={[28, 0, -16]}>
        {/* Crimson velvet back wall */}
        <mesh position={[0, 3.0, -1.6]} receiveShadow>
          <boxGeometry args={[8.4, 6.2, 0.4]} />
          <meshStandardMaterial color="#7a1f24" roughness={0.88} />
        </mesh>
        {/* Warm walnut wooden ceiling + floor */}
        <mesh position={[0, 6.0, 0.8]}>
          <boxGeometry args={[8.4, 0.35, 5.4]} />
          <meshStandardMaterial color="#8f4b23" roughness={0.82} />
        </mesh>
        <mesh position={[0, 0.05, 0.8]} receiveShadow>
          <boxGeometry args={[8.4, 0.12, 5.4]} />
          <meshStandardMaterial color="#1f2c52" roughness={0.9} />
        </mesh>
        {/* Red velvet armchair */}
        <mesh position={[0, 1.35, -0.5]}>
          <boxGeometry args={[2.1, 2.5, 1.0]} />
          <meshStandardMaterial color="#c42731" roughness={0.85} />
        </mesh>
        <mesh position={[0, 0.6, 0.1]}>
          <boxGeometry args={[2.2, 1.0, 1.4]} />
          <meshStandardMaterial color="#d42f3a" roughness={0.85} />
        </mesh>
        {/* Warm glowing brass pendant lights */}
        <mesh position={[-1.9, 4.4, 0.4]}>
          <sphereGeometry args={[0.32, 10, 8]} />
          <meshBasicMaterial color="#fff1a6" />
        </mesh>
        <mesh position={[1.9, 4.4, 0.4]}>
          <sphereGeometry args={[0.32, 10, 8]} />
          <meshBasicMaterial color="#fff1a6" />
        </mesh>
        {/* Point light for warm interior bounce */}
        <pointLight position={[0, 4.1, 1.2]} intensity={3.4} distance={9} color="#ffe3a3" />

        {/* Mayor calmly sipping tea */}
        <LonewolfCharacter
          position={[0, 0.82, 0.18]}
          role="mayor"
          expression="neutral"
          prop="teacup"
          scale={1.06}
        />
      </group>

      {/* ===================================================================== */}
      {/* ZONE D (x = 56, z = 0): APRIL CALENDAR + FLOOD GAUGE MACRO INSERT     */}
      {/* ===================================================================== */}
      <group name="zone-d-calendar-insert" position={[56, 0, 0]}>
        <mesh position={[0, 2.8, -0.8]}>
          <boxGeometry args={[12, 10, 0.5]} />
          <meshStandardMaterial color="#7d3a23" roughness={0.95} />
        </mesh>
        <CalendarGaugeInsert position={[0, 2.8, 0]} gaugeProgress={gaugeT} />
      </group>
    </>
  );
};
