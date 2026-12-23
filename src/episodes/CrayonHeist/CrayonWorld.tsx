import React, { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { useThree } from "@react-three/fiber";
import { interpolate, useCurrentFrame } from "remotion";
import * as THREE from "three";
import {
  Character25D,
  type CharacterAppearance,
  createWoodPanelTexture,
  ShockwaveRings3D,
  SkyAtmosphere,
} from "../../shared";
import { CRAYON_BEATS } from "./cues";
import {
  createCitySkylineTexture,
  createCrayonCatTexture,
  createGalleryWallTexture,
  createMarbleCheckerTexture,
  createMetroArtDailyTexture,
} from "./textures";

// 100% BRAND-NEW Dynamic Cast matching GEMINI EPISODE BRIEF (ZERO recycled engineer/boss!)
const CAST: Record<string, CharacterAppearance> = {
  leo: {
    headgear: "burglar_beanie",
    outfit: "striped_hoodie",
    eyewear: "domino_mask",
    facialHair: "none",
    primaryColor: "#1E242B",
    accentColor: "#E63946",
    hatColor: "#181d24",
    hairColor: "#2b211c",
  },
  sterling: {
    headgear: "top_hat",
    outfit: "suit_tie",
    eyewear: "monocle",
    facialHair: "mustache",
    primaryColor: "#6A1B2E",
    accentColor: "#D4AF37",
    hatColor: "#1a171c",
    hairColor: "#332924",
  },
  vance: {
    headgear: "art_beret",
    outfit: "trench_coat",
    eyewear: "glasses",
    facialHair: "none",
    primaryColor: "#4A235A",
    accentColor: "#F4D03F",
    hatColor: "#6c3483",
    hairColor: "#4a3020",
    handProp: "magnifying_glass",
  },
  auctioneer: {
    headgear: "bowler_hat",
    outfit: "suit_tie",
    facialHair: "goatee",
    primaryColor: "#263238",
    accentColor: "#D4AF37",
    handProp: "gavel",
  },
  bidderA: {
    headgear: "top_hat",
    outfit: "suit_tie",
    primaryColor: "#1f3a52",
    accentColor: "#f0c850",
    handProp: "auction_paddle",
  },
  bidderB: {
    headgear: "none",
    outfit: "vest_boss",
    eyewear: "monocle",
    primaryColor: "#3d2c4a",
    accentColor: "#f0c850",
    handProp: "auction_paddle",
  },
  newsboy: {
    headgear: "bowler_hat",
    outfit: "work_shirt",
    primaryColor: "#4e5d6c",
    accentColor: "#e63946",
    handProp: "newspaper",
  },
};

const VelvetStanchion: React.FC<{ position: [number, number, number] }> = ({ position }) => (
  <group position={position}>
    <mesh position={[0, 0.55, 0]} castShadow>
      <cylinderGeometry args={[0.045, 0.06, 1.1, 8]} />
      <meshStandardMaterial color="#d4af37" metalness={0.72} roughness={0.28} />
    </mesh>
    <mesh position={[0, 1.14, 0]}>
      <sphereGeometry args={[0.09, 10, 8]} />
      <meshStandardMaterial color="#e0be4e" metalness={0.75} roughness={0.25} />
    </mesh>
  </group>
);

const GoldFramedPainting: React.FC<{
  position: [number, number, number];
  size: [number, number];
  texture: THREE.Texture;
  rotationY?: number;
}> = ({ position, size, texture, rotationY = 0 }) => (
  <group position={position} rotation={[0, rotationY, 0]}>
    <mesh castShadow receiveShadow>
      <boxGeometry args={[size[0] + 0.45, size[1] + 0.45, 0.22]} />
      <meshStandardMaterial color="#d4af37" metalness={0.68} roughness={0.3} />
    </mesh>
    <mesh position={[0, 0, 0.13]}>
      <planeGeometry args={size} />
      <meshBasicMaterial map={texture} />
    </mesh>
  </group>
);

export interface CrayonWorldProps {
  activeZoneX: number;
}

export const CrayonWorld: React.FC<CrayonWorldProps> = ({ activeZoneX }) => {
  const frame = useCurrentFrame();
  const { scene } = useThree();
  const dirLightRef = useRef<THREE.DirectionalLight | null>(null);
  const B = CRAYON_BEATS;

  const tex = useMemo(() => {
    const dailyTex = createMetroArtDailyTexture();
    const dailyCanvas = dailyTex.image as HTMLCanvasElement;
    dailyTex.dispose();

    return {
      marble: createMarbleCheckerTexture(6, 6),
      wallGreen: createGalleryWallTexture("#264237", 4, 2),
      wallBurgundy: createGalleryWallTexture("#4d1c29", 4, 2),
      wood: createWoodPanelTexture("#693d20", 3, 1),
      cat: createCrayonCatTexture(),
      skyline: createCitySkylineTexture(),
      dailyCanvas,
    };
  }, []);

  useEffect(() => {
    return () => {
      tex.marble.dispose();
      tex.wallGreen.dispose();
      tex.wallBurgundy.dispose();
      tex.wood.dispose();
      tex.cat.dispose();
      tex.skyline.dispose();
    };
  }, [tex]);

  useLayoutEffect(() => {
    const l = dirLightRef.current;
    if (!l) return;
    if (l.target.parent !== scene) scene.add(l.target);
    l.target.position.set(activeZoneX, 1.8, 0);
    l.target.updateMatrixWorld();
  }, [scene, activeZoneX]);

  // Mood lighting: Moonlit night (B1, B2, B8) vs Bright Warm Morning (B3..B7)
  const isNight = frame < B.b3Start || frame >= B.b8Start;
  const skyColor = isNight ? "#162647" : "#89c4f4";
  const fogColor = isNight ? "#1d2c4d" : "#e3d6c5";
  const sunInt = isNight ? 1.25 : 2.35;
  const ambInt = isNight ? 0.36 : 0.62;

  // Shockwave rings progress on gavel slam (Beat 7)
  const gavelShockT = interpolate(frame, [B.b7Slam - 2, B.b8Start - 4], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Leo creeping along laser corridor in Beat 2
  const leoCorridorZ = interpolate(frame, [B.b2Start, B.b3Start], [5.8, -2.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <>
      <SkyAtmosphere
        centerX={activeZoneX}
        skyColor={skyColor}
        fogColor={fogColor}
        fogNear={16}
        fogFar={60}
        showClouds={!isNight}
      />

      <ambientLight intensity={ambInt} color={isNight ? "#bfd4ff" : "#fff5e6"} />
      <hemisphereLight args={[isNight ? "#4f73b8" : "#99ceff", "#4a3f38", 0.5]} />
      <directionalLight
        ref={dirLightRef}
        position={[activeZoneX + 7.5, 11.5, 9.5]}
        intensity={sunInt}
        color={isNight ? "#c2d8ff" : "#fff1cf"}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={38}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
      />

      {/* ===================================================================== */}
      {/* ZONE A (x = 0): GRAND MUSEUM GALLERY (BEATS 1, 3, 4, 5)               */}
      {/* ===================================================================== */}
      <group name="zone-a-museum" position={[0, 0, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[28, 28]} />
          <meshStandardMaterial
            map={tex.marble.map}
            bumpMap={tex.marble.bumpMap}
            bumpScale={0.04}
            roughness={0.38}
          />
        </mesh>
        {/* Emerald damask back wall & flanking corner walls */}
        <mesh position={[0, 4.8, -5.2]} receiveShadow>
          <boxGeometry args={[22, 9.6, 0.4]} />
          <meshStandardMaterial
            map={tex.wallGreen.map}
            bumpMap={tex.wallGreen.bumpMap}
            bumpScale={0.06}
            roughness={0.82}
          />
        </mesh>
        <mesh position={[-7.5, 4.8, 1]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
          <boxGeometry args={[18, 9.6, 0.4]} />
          <meshStandardMaterial
            map={tex.wallGreen.map}
            bumpMap={tex.wallGreen.bumpMap}
            bumpScale={0.06}
            roughness={0.82}
          />
        </mesh>

        {/* Walnut wainscoting baseboard */}
        <mesh position={[0, 0.65, -4.95]}>
          <boxGeometry args={[22, 1.3, 0.25]} />
          <meshStandardMaterial
            map={tex.wood.map}
            bumpMap={tex.wood.bumpMap}
            bumpScale={0.05}
            roughness={0.75}
          />
        </mesh>

        {/* HERO: Giant Golden-Framed CRAYON STICK-FIGURE CAT! */}
        <GoldFramedPainting
          position={[0, 3.6, -4.85]}
          size={[2.65, 3.3]}
          texture={tex.cat}
        />
        {/* Flanking ornate gallery paintings for depth */}
        <GoldFramedPainting
          position={[-4.6, 3.6, -4.85]}
          size={[1.6, 2.0]}
          texture={tex.skyline}
        />
        <GoldFramedPainting
          position={[4.6, 3.6, -4.85]}
          size={[1.6, 2.0]}
          texture={tex.skyline}
        />

        {/* Yellow museum spotlight beam above crayon cat */}
        <pointLight position={[0, 6.2, -2.5]} intensity={3.4} distance={10} color="#ffe7a6" />

        {/* Red velvet stanchion ropes flanking painting */}
        <VelvetStanchion position={[-2.2, 0, -2.4]} />
        <VelvetStanchion position={[2.2, 0, -2.4]} />
        <mesh position={[0, 0.96, -2.4]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.045, 0.045, 4.35, 8]} />
          <meshStandardMaterial color="#b01e2b" roughness={0.85} />
        </mesh>

        {/* BEAT 1: Security red laser beams crisscrossing at midnight */}
        {frame < B.b3Start && (
          <group name="gallery-lasers">
            <mesh position={[0, 1.65, 0.2]} rotation={[0, 0.25, 0.14]}>
              <cylinderGeometry args={[0.025, 0.025, 11, 6]} />
              <meshBasicMaterial color="#ff2b3c" />
            </mesh>
            <mesh position={[0, 2.55, -0.8]} rotation={[0, -0.2, -0.18]}>
              <cylinderGeometry args={[0.025, 0.025, 11, 6]} />
              <meshBasicMaterial color="#ff2b3c" />
            </mesh>
          </group>
        )}

        {/* BEAT 1: Leo hanging the crayon cat doodle */}
        {frame < B.b2Start && (
          <Character25D
            position={[-0.6, 0, -2.2]}
            appearance={{ ...CAST.leo, handProp: "crayon_cat" }}
            pose="working_tool"
            expression="side_eye"
            scale={1.06}
            rotationY={0.28}
          />
        )}

        {/* BEAT 3 & 4: Director Sterling discovers cat -> PURPLE RAGE! */}
        {frame >= B.b3Start && frame < B.b5Start && (
          <Character25D
            position={[0.35, 0, -0.2]}
            appearance={CAST.sterling}
            pose={frame >= B.b4Start ? "pointing_angry" : "shocked_lean"}
            expression={frame >= B.b4Start ? "purple_rage" : "surprised"}
            scale={1.08}
            rotationY={-0.18}
          />
        )}

        {/* BEAT 5: Madame Vance inspects with golden magnifying glass + Director shocked behind */}
        {frame >= B.b5Start && frame < B.b6Start && (
          <>
            <Character25D
              position={[-0.25, 0, -1.0]}
              appearance={CAST.vance}
              pose="inspecting_blueprint"
              expression={frame >= B.b5Start + 45 ? "bliss" : "side_eye"}
              scale={1.0}
              rotationY={0.22}
            />
            <Character25D
              position={[1.18, 0, -1.4]}
              appearance={CAST.sterling}
              pose="shocked_lean"
              expression="surprised"
              scale={0.94}
              rotationY={-0.25}
              flipX
            />
            <Character25D
              position={[-1.78, 0, -0.5]}
              appearance={CAST.bidderA}
              pose="happy_wave"
              scale={0.9}
              rotationY={0.28}
              paddleNumber="17"
            />
          </>
        )}
      </group>

      {/* ===================================================================== */}
      {/* ZONE B (x = 34): MIDNIGHT LASER CORRIDOR (BEAT 2)                     */}
      {/* ===================================================================== */}
      <group name="zone-b-lasers" position={[34, 0, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -2]} receiveShadow>
          <planeGeometry args={[9, 30]} />
          <meshStandardMaterial
            map={tex.marble.map}
            bumpMap={tex.marble.bumpMap}
            bumpScale={0.04}
            roughness={0.38}
          />
        </mesh>
        {[-4.2, 4.2].map((wx) => (
          <mesh key={wx} position={[wx, 4.5, -2]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
            <boxGeometry args={[30, 9, 0.35]} />
            <meshStandardMaterial
              map={tex.wallGreen.map}
              bumpMap={tex.wallGreen.bumpMap}
              bumpScale={0.06}
              roughness={0.82}
            />
          </mesh>
        ))}
        {/* Closed corridor end wall displaying glowing yellow-lit crayon cat! */}
        <mesh position={[0, 4.5, -14.5]}>
          <boxGeometry args={[9, 9, 0.4]} />
          <meshStandardMaterial
            map={tex.wallGreen.map}
            bumpMap={tex.wallGreen.bumpMap}
            bumpScale={0.06}
            roughness={0.82}
          />
        </mesh>
        <GoldFramedPainting position={[0, 3.3, -14.1]} size={[2.2, 2.75]} texture={tex.cat} />

        {/* Crisscrossing glowing crimson laser grid */}
        {[-8, -4.5, -1, 2.5, 6].map((lz, i) => (
          <mesh
            key={i}
            position={[0, 1.5 + (i % 3) * 0.75, lz]}
            rotation={[0, 0, (i % 2 === 0 ? 1 : -1) * 1.38]}
          >
            <cylinderGeometry args={[0.032, 0.032, 9.2, 6]} />
            <meshBasicMaterial color="#ff2438" />
          </mesh>
        ))}

        {/* Leo ducking/running with stolen rolled masterpiece scroll! */}
        <Character25D
          position={[0.15, 0, leoCorridorZ]}
          appearance={{ ...CAST.leo, handProp: "painting_scroll" }}
          pose="panicking_run"
          expression="side_eye"
          scale={1.0}
          rotationY={0.18}
        />
      </group>

      {/* ===================================================================== */}
      {/* ZONE C (x = 68): THE METRO ART DAILY NEWSPAPER (BEAT 6)               */}
      {/* ===================================================================== */}
      <group name="zone-c-newspaper" position={[68, 0, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[26, 22]} />
          <meshStandardMaterial
            map={tex.marble.map}
            bumpMap={tex.marble.bumpMap}
            bumpScale={0.04}
            roughness={0.42}
          />
        </mesh>
        <mesh position={[0, 4.8, -6]} receiveShadow>
          <boxGeometry args={[22, 9.6, 0.4]} />
          <meshStandardMaterial
            map={tex.wallBurgundy.map}
            bumpMap={tex.wallBurgundy.bumpMap}
            bumpScale={0.06}
            roughness={0.82}
          />
        </mesh>
        <Character25D
          position={[0, 0, 1.2]}
          appearance={CAST.newsboy}
          pose="inspecting_blueprint"
          expression="neutral"
          scale={1.12}
          customPaperCanvas={tex.dailyCanvas}
        />
      </group>

      {/* ===================================================================== */}
      {/* ZONE D (x = 102): GRAND AUCTION HALL (BEAT 7)                         */}
      {/* ===================================================================== */}
      <group name="zone-d-auction" position={[102, 0, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[28, 28]} />
          <meshStandardMaterial
            map={tex.wood.map}
            bumpMap={tex.wood.bumpMap}
            bumpScale={0.06}
            roughness={0.78}
          />
        </mesh>
        <mesh position={[0, 5.2, -6.5]} receiveShadow>
          <boxGeometry args={[24, 10.4, 0.4]} />
          <meshStandardMaterial
            map={tex.wallBurgundy.map}
            bumpMap={tex.wallBurgundy.bumpMap}
            bumpScale={0.06}
            roughness={0.82}
          />
        </mesh>
        {/* Elevated auction stage & giant crayon cat centerpiece */}
        <mesh position={[0, 0.45, -3.5]} castShadow receiveShadow>
          <boxGeometry args={[12, 0.9, 5.2]} />
          <meshStandardMaterial
            map={tex.wood.map}
            bumpMap={tex.wood.bumpMap}
            bumpScale={0.06}
            roughness={0.7}
          />
        </mesh>
        <GoldFramedPainting position={[0, 4.1, -5.9]} size={[2.8, 3.5]} texture={tex.cat} />
        {/* Wooden auctioneer podium */}
        <mesh position={[2.2, 1.55, -2.1]} castShadow>
          <boxGeometry args={[1.4, 1.35, 1.1]} />
          <meshStandardMaterial
            map={tex.wood.map}
            bumpMap={tex.wood.bumpMap}
            bumpScale={0.05}
            roughness={0.7}
          />
        </mesh>
        <Character25D
          position={[2.2, 1.38, -2.7]}
          appearance={CAST.auctioneer}
          pose={frame >= B.b7Slam - 4 ? "working_tool" : "pointing_angry"}
          expression="surprised"
          scale={1.0}
          rotationY={-0.18}
        />

        {/* Wealthy bidders raising numbered auction paddles! */}
        {[
          { x: -2.4, z: 1.8, num: "42", app: CAST.bidderA },
          { x: -0.6, z: 2.6, num: "88", app: CAST.bidderB },
          { x: 1.5, z: 2.2, num: "17", app: CAST.bidderA },
          { x: 3.1, z: 1.5, num: "99", app: CAST.bidderB },
        ].map((b, i) => (
          <Character25D
            key={i}
            position={[b.x, 0, b.z]}
            appearance={b.app}
            pose="neutral"
            expression="surprised"
            scale={0.94}
            rotationY={b.x < 0 ? 0.25 : -0.25}
            paddleNumber={b.num}
          />
        ))}

        {/* Expanding shockwave ring right on gavel slam (unmounted cleanly outside Beat 7!) */}
        {frame >= B.b7Slam - 2 && frame < B.b8Start && (
          <ShockwaveRings3D position={[2.2, 2.2, -1.6]} progress={gavelShockT} />
        )}
      </group>

      {/* ===================================================================== */}
      {/* ZONE E (x = 136): MOONLIT PENTHOUSE BALCONY (BEAT 8 LOOP BRIDGE!)     */}
      {/* ===================================================================== */}
      <group name="zone-e-penthouse" position={[136, 0, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[18, 12]} />
          <meshStandardMaterial
            map={tex.marble.map}
            bumpMap={tex.marble.bumpMap}
            bumpScale={0.04}
            roughness={0.36}
          />
        </mesh>
        {/* Glowing city skyline backdrop */}
        <mesh position={[0, 5.2, -8.5]}>
          <planeGeometry args={[24, 15]} />
          <meshBasicMaterial map={tex.skyline} />
        </mesh>
        {/* Brass balcony railing */}
        <mesh position={[0, 1.15, -3.2]}>
          <boxGeometry args={[16, 0.14, 0.16]} />
          <meshStandardMaterial color="#d4af37" metalness={0.72} roughness={0.28} />
        </mesh>
        {[-4, -2, 0, 2, 4].map((rx) => (
          <mesh key={rx} position={[rx, 0.58, -3.2]}>
            <boxGeometry args={[0.1, 1.15, 0.1]} />
            <meshStandardMaterial color="#d4af37" metalness={0.72} roughness={0.28} />
          </mesh>
        ))}
        {/* Plush velvet penthouse lounge chair giving Leo solid footing */}
        <mesh position={[0, 0.5, 0.4]} castShadow receiveShadow>
          <boxGeometry args={[2.2, 1.0, 1.5]} />
          <meshStandardMaterial color="#6a1b2e" roughness={0.85} />
        </mesh>
        <mesh position={[0, 1.35, -0.25]}>
          <boxGeometry args={[2.2, 1.5, 0.35]} />
          <meshStandardMaterial color="#7d2238" roughness={0.85} />
        </mesh>
        <Character25D
          position={[-0.2, 0.65, 0.45]}
          appearance={{ ...CAST.leo, handProp: "money_bag" }}
          pose="laughing_lean"
          expression="laughing"
          scale={1.04}
        />
        {/* Golden treasure money bags resting beside Leo on the penthouse lounge! */}
        <group position={[1.15, 0.95, 0.55]}>
          <mesh castShadow>
            <sphereGeometry args={[0.42, 14, 12]} />
            <meshStandardMaterial color="#d4af37" metalness={0.45} roughness={0.45} />
          </mesh>
          <mesh position={[0, 0.42, 0]}>
            <cylinderGeometry args={[0.16, 0.24, 0.24, 10]} />
            <meshStandardMaterial color="#b89226" roughness={0.55} />
          </mesh>
        </group>
      </group>
    </>
  );
};
