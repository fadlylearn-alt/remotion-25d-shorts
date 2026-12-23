import React, { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { useThree } from "@react-three/fiber";
import { interpolate, useCurrentFrame } from "remotion";
import * as THREE from "three";
import { ArticulatedCharacter } from "../characters/ArticulatedCharacter";
import { KF_BEATS } from "../../data/kingfisherTrainCues";
import {
  createBallastGravelTexture,
  createMountainRockTexture,
  createSeatFabricTexture,
  createTrainLiveryTexture,
} from "../../utils/kingfisherTextures";
import {
  createCloudTexture,
  createHangarConcreteTexture,
  createHangarWallTexture,
  createSkyGradientTexture,
  createWoodPanelTexture,
} from "../../utils/proceduralTextures";
import { BulletTrainModel } from "./BulletTrainModel";
import {
  createKingfisherBlueprintTexture,
  createRailChronicleTexture,
  Speedometer300,
  TrainWorkshopScaffold,
} from "./KingfisherProps";
import { KingfisherSparkBurst } from "./KingfisherSparkBurst";

const TRACK_SLEEPER_ZS = Array.from({ length: 34 }, (_, i) => -20 + i * 1.1);
const VILLAGE_HOUSES: ReadonlyArray<{ x: number; z: number; h: number; roof: string }> = [
  { x: -5.8, z: 3.4, h: 1.5, roof: "#8c3528" },
  { x: -7.4, z: 6.2, h: 1.25, roof: "#3a4c61" },
  { x: 5.8, z: 4.1, h: 1.6, roof: "#7a3b2a" },
  { x: 7.2, z: 7.4, h: 1.35, roof: "#3d5446" },
];

export interface KingfisherWorldProps {
  activeZoneX: number;
  activeZoneY: number;
}

export const KingfisherWorld: React.FC<KingfisherWorldProps> = ({
  activeZoneX,
  activeZoneY,
}) => {
  const frame = useCurrentFrame();
  const { scene } = useThree();
  const dirLightRef = useRef<THREE.DirectionalLight | null>(null);
  const B = KF_BEATS;

  const tex = useMemo(() => {
    const chronicleTex = createRailChronicleTexture();
    const chronicleCanvas = chronicleTex.image as HTMLCanvasElement;
    chronicleTex.dispose();

    return {
      ballast: createBallastGravelTexture(2, 16),
      rock: createMountainRockTexture(3, 2),
      seat: createSeatFabricTexture(2, 2),
      liveryBlue: createTrainLiveryTexture("#1e67c9"),
      liveryRed: createTrainLiveryTexture("#c93434"),
      concrete: createHangarConcreteTexture(5, 5),
      wall: createHangarWallTexture(5, 2),
      wood: createWoodPanelTexture("#7a4626", 3, 1),
      blueprint: createKingfisherBlueprintTexture(),
      cloud: createCloudTexture(),
      sky: createSkyGradientTexture(),
      chronicleCanvas,
    };
  }, []);

  useEffect(() => {
    return () => {
      tex.ballast.dispose();
      tex.rock.dispose();
      tex.seat.dispose();
      tex.liveryBlue.dispose();
      tex.liveryRed.dispose();
      tex.concrete.dispose();
      tex.wall.dispose();
      tex.wood.dispose();
      tex.blueprint.dispose();
      tex.cloud.dispose();
      tex.sky.dispose();
    };
  }, [tex]);

  useLayoutEffect(() => {
    const l = dirLightRef.current;
    if (!l) return;
    if (l.target.parent !== scene) scene.add(l.target);
    l.target.position.set(activeZoneX, activeZoneY + 1.5, 0);
    l.target.updateMatrixWorld();
  }, [scene, activeZoneX, activeZoneY]);

  // Mood shift at Tunnel 7: daytime -> dramatic overcast mountain suspense -> crisp sunny triumph
  const tenseT = interpolate(
    frame,
    [B.tunnelSeven - 6, B.flatSlam + 8, B.beakSlice - 4, B.beakSlice + 20],
    [0, 0.72, 0.72, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const skyTint = useMemo(() => {
    const day = new THREE.Color("#7dc2f5");
    const dusk = new THREE.Color("#3b526e");
    return day.clone().lerp(dusk, tenseT);
  }, [tenseT]);

  const fogColor = useMemo(() => {
    const day = new THREE.Color("#cfe6f7");
    const dusk = new THREE.Color("#52647a");
    return day.clone().lerp(dusk, tenseT);
  }, [tenseT]);

  // Hook Before -> After continuity: blunt nose morphs smoothly into kingfisher beak!
  const workshopBeakMorph = interpolate(frame, [0, B.raceStart + 18], [0.18, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Speedometer climbs 0 -> 300 KM/H
  const speedProgress = interpolate(frame, [B.tunnelSeven, B.flatSlam - 4], [0.15, 1.0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Tunnel 7 flat-nose train ALREADY inside diagonal frame immediately when shot starts (zero dead time!)
  const flatTrainZ = interpolate(frame, [B.flatSlam, B.beakSlice], [7.8, -4.2], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shockT = interpolate(frame, [B.boomHit - 4, B.beakSlice - 2], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const houseRattle =
    frame >= B.boomHit - 2 && frame < B.beakSlice
      ? Math.sin(frame * 3.9) * (1 - shockT * 0.5) * 0.14
      : 0;

  // Kingfisher beak train silently slicing past Tunnel 7!
  const beakTrainZ = interpolate(frame, [B.beakSlice, B.totalFrames], [15, -7.5], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const renderTrackBed = (zShift = 0) => (
    <group position={[0, 0, zShift]}>
      <mesh position={[0, 0.08, -2]} receiveShadow>
        <boxGeometry args={[3.4, 0.16, 40]} />
        <meshStandardMaterial
          map={tex.ballast.map}
          bumpMap={tex.ballast.bumpMap}
          bumpScale={0.08}
          roughness={0.96}
        />
      </mesh>
      {TRACK_SLEEPER_ZS.map((sz, i) => (
        <mesh key={i} position={[0, 0.17, sz]} receiveShadow>
          <boxGeometry args={[2.5, 0.06, 0.28]} />
          <meshStandardMaterial color="#593c28" roughness={0.9} />
        </mesh>
      ))}
      {[-0.92, 0.92].map((rx) => (
        <mesh key={rx} position={[rx, 0.24, -2]}>
          <boxGeometry args={[0.1, 0.1, 40]} />
          <meshStandardMaterial color="#aeb8c2" metalness={0.7} roughness={0.35} />
        </mesh>
      ))}
      {/* Overhead catenary poles along track for 3/4 vanishing point depth! */}
      {[-14, -6, 2, 10].map((pz) => (
        <group key={pz} position={[2.6, 0, pz]}>
          <mesh position={[0, 2.7, 0]} castShadow>
            <cylinderGeometry args={[0.1, 0.12, 5.4, 8]} />
            <meshStandardMaterial color="#68737d" metalness={0.55} roughness={0.45} />
          </mesh>
          <mesh position={[-1.4, 4.9, 0]}>
            <boxGeometry args={[2.9, 0.1, 0.1]} />
            <meshStandardMaterial color="#5a656e" metalness={0.6} roughness={0.4} />
          </mesh>
        </group>
      ))}
    </group>
  );

  return (
    <>
      <color attach="background" args={[skyTint]} />
      <fog attach="fog" args={[fogColor, 16, 62]} />

      <mesh position={[activeZoneX, activeZoneY, 0]} scale={[78, 78, 78]}>
        <sphereGeometry args={[1, 16, 12]} />
        <meshBasicMaterial map={tex.sky} color={skyTint} side={THREE.BackSide} fog={false} />
      </mesh>

      <ambientLight intensity={interpolate(tenseT, [0, 1], [0.58, 0.4])} color="#fff5e6" />
      <hemisphereLight args={["#85c8ff", "#78695e", 0.56]} />
      <directionalLight
        ref={dirLightRef}
        position={[activeZoneX + 9, activeZoneY + 12, 10]}
        intensity={interpolate(tenseT, [0, 1], [2.3, 1.75])}
        color="#fff1cf"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-camera-near={1}
        shadow-camera-far={40}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
        shadow-bias={-0.0004}
        shadow-normalBias={0.03}
      />

      {/* ===================================================================== */}
      {/* ZONE A (x = 0): RAIL WORKSHOP — 3/4 DIAGONAL HERO, SCAFFOLD & BOSS    */}
      {/* ===================================================================== */}
      <group name="zone-a-workshop" position={[0, 0, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -2]} receiveShadow>
          <planeGeometry args={[32, 42]} />
          <meshStandardMaterial
            map={tex.concrete.map}
            bumpMap={tex.concrete.bumpMap}
            bumpScale={0.06}
            roughness={0.88}
          />
        </mesh>
        {/* Corrugated steel side & far walls for depth perspective */}
        <mesh position={[-7.5, 5.0, -4]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
          <boxGeometry args={[36, 10, 0.4]} />
          <meshStandardMaterial
            map={tex.wall.map}
            bumpMap={tex.wall.bumpMap}
            bumpScale={0.08}
            metalness={0.35}
            roughness={0.72}
          />
        </mesh>
        <mesh position={[0, 5.0, -16]} receiveShadow>
          <boxGeometry args={[20, 10, 0.4]} />
          <meshStandardMaterial
            map={tex.wall.map}
            bumpMap={tex.wall.bumpMap}
            bumpScale={0.08}
            metalness={0.35}
            roughness={0.72}
          />
        </mesh>

        {renderTrackBed(0)}

        {/* Multi-part bullet train morphing blunt -> 15m kingfisher beak! */}
        <BulletTrainModel
          position={[0, 0.25, -1.0]}
          beakMorph={workshopBeakMorph}
          stripeColor="#1e67c9"
          bodyTexture={tex.liveryBlue}
        />

        {/* Yellow tubular steel scaffold positioned beside nose cone for solid footing */}
        <TrainWorkshopScaffold position={[-2.15, 0, 2.85]} />

        {/* Engineer actively grinding side/front of nose (ONLY during Hook!) */}
        {frame < B.blueprintStart && (
          <ArticulatedCharacter
            position={[-2.0, 0.92, 2.85]}
            role="engineer"
            pose="working_tool"
            scale={0.95}
            rotationY={0.42}
          />
        )}

        {/* 3D sparks emitted EXACTLY at the Engineer's grinder disc contact point on nose! */}
        {frame < B.raceStart + 10 && (
          <KingfisherSparkBurst
            position={[-1.24, 1.56, 2.55]}
          />
        )}

        {/* Boss storms in on concrete floor -> purple rage + steam from both ears! */}
        {frame >= B.bossExplode - 8 && (
          <ArticulatedCharacter
            position={[2.4, 0.0, 4.4]}
            role="boss"
            pose="pointing_angry"
            purpleRage={frame >= B.bossExplode}
            scale={1.08}
            rotationY={-0.55}
            flipX
          />
        )}
      </group>

      {/* ===================================================================== */}
      {/* ZONE B (x = 36): BLUEPRINT ENGINEERING ROOM                           */}
      {/* ===================================================================== */}
      <group name="zone-b-blueprint" position={[36, 0, 0]}>
        <mesh position={[0, 4.4, -3.4]} receiveShadow>
          <boxGeometry args={[16, 9.2, 0.4]} />
          <meshStandardMaterial
            map={tex.wood.map}
            bumpMap={tex.wood.bumpMap}
            bumpScale={0.07}
            roughness={0.8}
          />
        </mesh>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[18, 14]} />
          <meshStandardMaterial
            map={tex.concrete.map}
            bumpMap={tex.concrete.bumpMap}
            bumpScale={0.05}
            roughness={0.88}
          />
        </mesh>
        <mesh position={[0, 3.3, -2.95]} castShadow>
          <boxGeometry args={[5.8, 3.85, 0.14]} />
          <meshStandardMaterial map={tex.blueprint} roughness={0.6} />
        </mesh>
        <ArticulatedCharacter
          position={[0.0, 0.0, 1.65]}
          role="engineer"
          pose="inspecting_blueprint"
          scale={1.0}
          rotationY={0.14}
        />
      </group>

      {/* ===================================================================== */}
      {/* ZONE C (x = 72): DEEP VANISHING-POINT TRAIN CABIN AISLE!              */}
      {/* ===================================================================== */}
      <group name="zone-c-cabin-aisle" position={[72, 0, 0]}>
        {/* Cabin aisle floor receding straight down Z toward vanishing point */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -6]} receiveShadow>
          <planeGeometry args={[7.2, 26]} />
          <meshStandardMaterial
            map={tex.seat.map}
            bumpMap={tex.seat.bumpMap}
            bumpScale={0.04}
            roughness={0.88}
          />
        </mesh>
        {/* Warm wooden side cabin walls with panoramic windows & rushing clouds */}
        {[-3.4, 3.4].map((wx) => (
          <group key={wx} position={[wx, 2.8, -6]}>
            <mesh>
              <boxGeometry args={[0.3, 5.8, 26]} />
              <meshStandardMaterial
                map={tex.wood.map}
                bumpMap={tex.wood.bumpMap}
                bumpScale={0.05}
                roughness={0.78}
              />
            </mesh>
            {[-10, -5, 0, 5].map((wz) => (
              <mesh
                key={wz}
                position={[wx > 0 ? -0.18 : 0.18, 0.25, wz]}
                rotation={[0, wx > 0 ? -Math.PI / 2 : Math.PI / 2, 0]}
              >
                <planeGeometry args={[3.2, 1.8]} />
                <meshBasicMaterial color="#7cc4f5" />
              </mesh>
            ))}
          </group>
        ))}
        {/* Ceiling & glowing overhead light strip receding to vanishing point */}
        <mesh position={[0, 5.5, -6]}>
          <boxGeometry args={[7.2, 0.3, 26]} />
          <meshStandardMaterial color="#e6eaee" roughness={0.65} />
        </mesh>
        <mesh position={[0, 5.28, -6]}>
          <boxGeometry args={[0.85, 0.08, 24]} />
          <meshBasicMaterial color="#fff4cc" />
        </mesh>
        <pointLight position={[0, 4.4, -1]} intensity={3.0} distance={14} color="#ffe9b5" />

        {/* CLOSED rear cabin bulkhead wall + recessed metallic sliding connecting door (NO sky hole!) */}
        <group position={[0, 2.8, -16.2]}>
          <mesh receiveShadow>
            <boxGeometry args={[7.4, 5.8, 0.45]} />
            <meshStandardMaterial
              map={tex.wood.map}
              bumpMap={tex.wood.bumpMap}
              bumpScale={0.06}
              roughness={0.76}
            />
          </mesh>
          {/* Brass door frame */}
          <mesh position={[0, -0.35, 0.25]}>
            <boxGeometry args={[2.35, 4.35, 0.14]} />
            <meshStandardMaterial color="#c99c3c" metalness={0.62} roughness={0.34} />
          </mesh>
          {/* Metallic sliding connecting door */}
          <mesh position={[0, -0.35, 0.31]}>
            <boxGeometry args={[2.0, 4.05, 0.1]} />
            <meshStandardMaterial color="#425061" metalness={0.55} roughness={0.38} />
          </mesh>
          {/* Door porthole glass window showing warm next-car glow */}
          <mesh position={[0, 0.55, 0.38]}>
            <circleGeometry args={[0.42, 18]} />
            <meshBasicMaterial color="#ffe5a3" />
          </mesh>
          <mesh position={[0, 0.55, 0.37]}>
            <ringGeometry args={[0.42, 0.52, 18]} />
            <meshStandardMaterial color="#c99c3c" metalness={0.7} roughness={0.3} />
          </mesh>
        </group>

        {/* Repeating aisle runner carpet strip down center */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, -6]}>
          <planeGeometry args={[1.65, 25]} />
          <meshStandardMaterial color="#8f242c" roughness={0.92} />
        </mesh>

        {/* Repeating pairs of plush cobalt train seats receding into distance! */}
        {[-12, -8.2, -4.4, -0.6, 3.0].map((sz) => (
          <group key={sz} position={[0, 0, sz]}>
            {[-1.78, 1.78].map((sx) => (
              <group key={sx} position={[sx, 0, 0]}>
                <mesh position={[0, 0.52, 0]} castShadow receiveShadow>
                  <boxGeometry args={[1.55, 0.45, 0.92]} />
                  <meshStandardMaterial
                    map={tex.seat.map}
                    bumpMap={tex.seat.bumpMap}
                    bumpScale={0.04}
                    roughness={0.85}
                  />
                </mesh>
                <mesh position={[0, 1.25, -0.35]} castShadow>
                  <boxGeometry args={[1.55, 1.2, 0.28]} />
                  <meshStandardMaterial
                    map={tex.seat.map}
                    bumpMap={tex.seat.bumpMap}
                    bumpScale={0.04}
                    roughness={0.85}
                  />
                </mesh>
              </group>
            ))}
          </group>
        ))}

        {/* 3 Executives clearly seated inside cabin aisle views (ZERO "gerbong hantu"!) */}
        <ArticulatedCharacter
          position={[-1.08, 0.42, -4.15]}
          role="vip"
          pose="sipping_tea"
          scale={0.9}
          rotationY={0.28}
        />
        <ArticulatedCharacter
          position={[1.02, 0.42, -4.15]}
          role="boss"
          pose="laughing_lean"
          scale={0.9}
          rotationY={-0.28}
          flipX
        />
        <ArticulatedCharacter
          position={[-1.05, 0.42, -7.95]}
          role="vip"
          pose="laughing_lean"
          scale={0.88}
          rotationY={0.22}
        />
      </group>

      {/* ===================================================================== */}
      {/* ZONE D (x = 108): STATION PLATFORM & THE RAIL CHRONICLE NEWSPAPER     */}
      {/* ===================================================================== */}
      <group name="zone-d-newspaper" position={[108, 0, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
          <planeGeometry args={[28, 24]} />
          <meshStandardMaterial
            map={tex.concrete.map}
            bumpMap={tex.concrete.bumpMap}
            bumpScale={0.06}
            roughness={0.88}
          />
        </mesh>
        <mesh position={[0, 3.8, -11]}>
          <boxGeometry args={[20, 7.6, 1.2]} />
          <meshStandardMaterial
            map={tex.wall.map}
            bumpMap={tex.wall.bumpMap}
            bumpScale={0.06}
            roughness={0.76}
          />
        </mesh>
        <ArticulatedCharacter
          position={[0.0, 0.0, 1.65]}
          role="newsboy"
          pose="inspecting_blueprint"
          scale={1.14}
          customPaperCanvas={tex.chronicleCanvas}
        />
      </group>

      {/* ===================================================================== */}
      {/* ZONE E (x = 144, y = 18): 300 KM/H SPEEDOMETER INSERT                 */}
      {/* ===================================================================== */}
      <group name="zone-e-speedo" position={[144, 18, 0]}>
        <mesh position={[0, 0, -1.6]}>
          <boxGeometry args={[14, 12, 0.4]} />
          <meshStandardMaterial
            map={tex.wall.map}
            bumpMap={tex.wall.bumpMap}
            bumpScale={0.06}
            roughness={0.78}
          />
        </mesh>
        <Speedometer300 position={[0, 0, 0]} speedProgress={speedProgress} />
      </group>

      {/* ===================================================================== */}
      {/* ZONE F (x = 144, y = 0): MOUNTAIN TUNNEL 7 — 3/4 FLY-THROUGH CLIMAX!  */}
      {/* ZERO characters floating outside moving trains!                       */}
      {/* ===================================================================== */}
      <group name="zone-f-tunnel-seven" position={[144, 0, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -2]} receiveShadow>
          <planeGeometry args={[52, 54]} />
          <meshStandardMaterial
            map={tex.rock.map}
            bumpMap={tex.rock.bumpMap}
            bumpScale={0.12}
            roughness={0.94}
          />
        </mesh>

        {renderTrackBed(0)}

        {/* Sloped 3D multi-tiered mountain ridge & protruding arched concrete Tunnel 7 portal! */}
        <group position={[0, 0, -6.8]}>
          {/* Main sloped mountain peaks flanking and towering behind tunnel (wide clear of portal throat!) */}
          <mesh position={[-10.8, 5.6, -2.0]} rotation={[0, 0.3, 0]} castShadow receiveShadow>
            <coneGeometry args={[9.4, 13.0, 7]} />
            <meshStandardMaterial
              map={tex.rock.map}
              bumpMap={tex.rock.bumpMap}
              bumpScale={0.14}
              roughness={0.92}
              flatShading
            />
          </mesh>
          <mesh position={[11.0, 6.2, -2.2]} rotation={[0, -0.4, 0]} castShadow receiveShadow>
            <coneGeometry args={[10.2, 14.0, 7]} />
            <meshStandardMaterial
              map={tex.rock.map}
              bumpMap={tex.rock.bumpMap}
              bumpScale={0.14}
              roughness={0.92}
              flatShading
            />
          </mesh>
          <mesh position={[0.4, 9.2, -8.8]} rotation={[0, 0.6, 0]} castShadow receiveShadow>
            <coneGeometry args={[13.2, 18.8, 8]} />
            <meshStandardMaterial
              map={tex.rock.map}
              bumpMap={tex.rock.bumpMap}
              bumpScale={0.14}
              roughness={0.92}
              flatShading
            />
          </mesh>
          {/* Low terraced rock boulders positioned OUTSIDE tunnel concrete wing walls */}
          <mesh position={[-6.8, 2.2, 2.4]} scale={[2.1, 2.0, 2.0]} castShadow receiveShadow>
            <dodecahedronGeometry args={[1.1, 0]} />
            <meshStandardMaterial
              map={tex.rock.map}
              bumpMap={tex.rock.bumpMap}
              bumpScale={0.12}
              roughness={0.94}
              flatShading
            />
          </mesh>
          <mesh position={[6.8, 2.4, 2.2]} scale={[2.2, 2.1, 2.0]} castShadow receiveShadow>
            <dodecahedronGeometry args={[1.1, 0]} />
            <meshStandardMaterial
              map={tex.rock.map}
              bumpMap={tex.rock.bumpMap}
              bumpScale={0.12}
              roughness={0.94}
              flatShading
            />
          </mesh>

          {/* Stylized pine/cedar trees dotting the mountain slopes */}
          {[
            [-5.8, 5.1, 0.6, 1.0],
            [-8.4, 6.2, -0.4, 1.2],
            [5.6, 5.4, 0.5, 1.1],
            [7.9, 6.8, -0.6, 1.25],
            [-2.4, 6.8, -1.2, 0.95],
            [2.6, 7.1, -1.4, 1.0],
          ].map(([tx, ty, tz, ts], ti) => (
            <group key={ti} position={[tx, ty, tz]} scale={[ts, ts, ts]}>
              <mesh position={[0, 0.45, 0]}>
                <cylinderGeometry args={[0.14, 0.18, 0.9, 6]} />
                <meshStandardMaterial color="#4a3121" roughness={0.95} />
              </mesh>
              <mesh position={[0, 1.35, 0]} castShadow>
                <coneGeometry args={[0.78, 1.85, 6]} />
                <meshStandardMaterial color={ti % 2 === 0 ? "#2f6b3e" : "#255734"} roughness={0.9} flatShading />
              </mesh>
              <mesh position={[0, 2.25, 0]} castShadow>
                <coneGeometry args={[0.56, 1.4, 6]} />
                <meshStandardMaterial color="#3c804c" roughness={0.9} flatShading />
              </mesh>
            </group>
          ))}

          {/* Protruding 3D concrete arched tunnel portal & angled wing walls */}
          <mesh position={[-3.35, 2.45, 4.1]} castShadow receiveShadow>
            <boxGeometry args={[1.3, 5.1, 2.2]} />
            <meshStandardMaterial
              map={tex.concrete.map}
              bumpMap={tex.concrete.bumpMap}
              bumpScale={0.08}
              roughness={0.85}
            />
          </mesh>
          <mesh position={[3.35, 2.45, 4.1]} castShadow receiveShadow>
            <boxGeometry args={[1.3, 5.1, 2.2]} />
            <meshStandardMaterial
              map={tex.concrete.map}
              bumpMap={tex.concrete.bumpMap}
              bumpScale={0.08}
              roughness={0.85}
            />
          </mesh>
          <mesh position={[0, 5.05, 4.25]} castShadow receiveShadow>
            <boxGeometry args={[8.1, 1.25, 2.4]} />
            <meshStandardMaterial
              map={tex.concrete.map}
              bumpMap={tex.concrete.bumpMap}
              bumpScale={0.08}
              roughness={0.85}
            />
          </mesh>
          {/* Dark interior tunnel cavity (clean unobstructed hollow portal throat!) */}
          <mesh position={[0, 2.25, 3.85]}>
            <boxGeometry args={[5.45, 4.5, 1.9]} />
            <meshBasicMaterial color="#090e14" />
          </mesh>
          {/* Curved inner tunnel lip */}
          <mesh position={[0, 2.45, 4.75]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 1, 0.72]}>
            <cylinderGeometry args={[2.75, 2.75, 0.9, 18, 1, true, Math.PI / 2, Math.PI]} />
            <meshStandardMaterial color="#8c9196" side={THREE.DoubleSide} roughness={0.85} />
          </mesh>
        </group>

        {/* Small village houses outside Tunnel 7 that rattle during the sonic boom! */}
        {VILLAGE_HOUSES.map((h, i) => (
          <group
            key={i}
            position={[h.x + houseRattle * (i % 2 === 0 ? 1 : -1), h.h * 0.5, h.z]}
            rotation={[0, 0, houseRattle * 0.14]}
          >
            <mesh castShadow receiveShadow>
              <boxGeometry args={[1.65, h.h, 1.65]} />
              <meshStandardMaterial color="#e8dec8" roughness={0.85} />
            </mesh>
            <mesh position={[0, h.h * 0.5 + 0.45, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
              <coneGeometry args={[1.45, 0.95, 4]} />
              <meshStandardMaterial color={h.roof} roughness={0.8} />
            </mesh>
          </group>
        ))}

        {/* Clouds drifting high behind mountain */}
        {[-9, 2, 10].map((cx, i) => (
          <mesh key={i} position={[cx, 12.2 + (i % 2) * 1.4, -18]}>
            <planeGeometry args={[7.5, 3.6]} />
            <meshBasicMaterial map={tex.cloud} transparent opacity={0.85} />
          </mesh>
        ))}

        {/* BEAT 1: Flat-nose rival train slams into Tunnel 7 -> EXPANDING SHOCKWAVE RINGS! */}
        {frame >= B.flatSlam && frame < B.beakSlice && (
          <>
            <BulletTrainModel
              position={[0, 0.25, flatTrainZ]}
              rotation={[0, Math.PI, 0]}
              beakMorph={0}
              stripeColor="#c93434"
              bodyTexture={tex.liveryRed}
            />
            {frame >= B.boomHit - 4 &&
              [0, 1, 2].map((ri) => {
                const rt = Math.max(0, Math.min(1, shockT * 1.35 - ri * 0.22));
                if (rt <= 0 || rt >= 1) return null;
                return (
                  <mesh key={ri} position={[0, 2.3, -1.8 + rt * 10.5]} scale={[1 + rt * 5.2, 1 + rt * 5.2, 1]}>
                    <ringGeometry args={[0.78, 0.96, 32]} />
                    <meshBasicMaterial
                      color={ri === 0 ? "#ffe45e" : "#ffffff"}
                      transparent
                      opacity={(1 - rt) * 0.85}
                      side={THREE.DoubleSide}
                    />
                  </mesh>
                );
              })}
          </>
        )}

        {/* BEAT 2: Kingfisher beak train silently slices through with curved streamlines! */}
        {frame >= B.beakSlice && (
          <BulletTrainModel
            position={[0, 0.25, beakTrainZ]}
            rotation={[0, Math.PI, 0]}
            beakMorph={1}
            stripeColor="#1e67c9"
            bodyTexture={tex.liveryBlue}
            showStreamlines
            streamPhase={frame}
          />
        )}
      </group>
    </>
  );
};
