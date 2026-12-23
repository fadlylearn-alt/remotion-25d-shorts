import React, { useLayoutEffect } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import {
  AbsoluteFill,
  Audio,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import * as THREE from "three";
import { LonewolfSubtitle } from "../components/ui/LonewolfSubtitle";
import { KingfisherWorld } from "../components/world/KingfisherWorld";
import { KF_BEATS, KF_CUES } from "../data/kingfisherTrainCues";

interface KFCameraState {
  pos: [number, number, number];
  look: [number, number, number];
  fov: number;
  zoneX: number;
  zoneY: number;
}

/**
 * v3 100% 3/4 DIAGONAL CAMERA CHOREOGRAPHY:
 * - Zero flat 90° shots on exterior/interior scenes!
 *   (Flat 90° used ONLY on Blueprint, Newspaper, and 300 KM/H Speedometer inserts.)
 * - Real 3D motion: low-angle crane push, diagonal arc, aisle dolly, 3/4 fly-through!
 */
function getKFCameraState(frame: number): KFCameraState {
  const B = KF_BEATS;

  // 1. Hook (0 -> raceStart): 3/4 diagonal low-angle Workshop Hero (scaffold + grinding sparks!)
  if (frame < B.raceStart) {
    const t = interpolate(frame, [0, B.raceStart], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    return {
      pos: [interpolate(t, [0, 1], [-5.6, -4.4]), interpolate(t, [0, 1], [1.9, 2.3]), interpolate(t, [0, 1], [9.8, 8.2])],
      look: [-0.8, 1.85, 2.6],
      fov: 45,
      zoneX: 0,
      zoneY: 0,
    };
  }

  // 2. Rail Race (raceStart -> blueprintStart): Sweeping 3/4 crane push revealing full multi-part bullet train
  if (frame < B.blueprintStart) {
    const t = interpolate(frame, [B.raceStart, B.blueprintStart], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });
    return {
      pos: [interpolate(t, [0, 1], [5.8, 3.6]), interpolate(t, [0, 1], [5.2, 3.6]), interpolate(t, [0, 1], [11.8, 9.6])],
      look: [-0.4, 1.9, -1.0],
      fov: 46,
      zoneX: 0,
      zoneY: 0,
    };
  }

  // 3. Blueprint Insert (blueprintStart -> bossExplode): Clean engineering study insert
  if (frame < B.bossExplode) {
    const t = interpolate(frame, [B.blueprintStart, B.bossExplode], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    });
    return {
      pos: [36, 2.8, interpolate(t, [0, 1], [11.4, 9.8])],
      look: [36, 2.55, -2.0],
      fov: 45,
      zoneX: 36,
      zoneY: 0,
    };
  }

  // 4. Boss Explodes & Shouts (bossExplode -> rivalLaunch): Dynamic 3/4 diagonal push + shake!
  if (frame < B.rivalLaunch) {
    const t = interpolate(frame, [B.bossExplode, B.bossShout + 20], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    const shakeEnv =
      frame >= B.bossShout - 2 && frame < B.rivalLaunch - 6
        ? interpolate(frame, [B.bossShout - 2, B.bossShout + 10, B.rivalLaunch - 6], [0.06, 0.15, 0.02], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : 0;
    const sx = Math.sin(frame * 3.7) * shakeEnv;
    const sy = Math.cos(frame * 4.9) * shakeEnv * 0.8;
    return {
      pos: [interpolate(t, [0, 1], [5.8, 4.9]) + sx, interpolate(t, [0, 1], [2.4, 2.0]) + sy, interpolate(t, [0, 1], [10.6, 8.8])],
      look: [1.9, 1.7, 3.8],
      fov: interpolate(t, [0, 1], [44, 40]),
      zoneX: 0,
      zoneY: 0,
    };
  }

  // 5. Rival Launch + Cabin Toast (rivalLaunch -> newspaper): Deep vanishing-point aisle dolly showing all 3 executives!
  if (frame < B.newspaper) {
    const t = interpolate(frame, [B.rivalLaunch, B.newspaper], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    return {
      pos: [72 + interpolate(t, [0, 1], [0.25, -0.15]), 2.15, interpolate(t, [0, 1], [5.8, 2.2])],
      look: [72, 1.75, -9.5],
      fov: 50,
      zoneX: 72,
      zoneY: 0,
    };
  }

  // 6. The Rail Chronicle Newspaper Insert (newspaper -> tunnelSeven)
  if (frame < B.tunnelSeven) {
    const t = interpolate(frame, [B.newspaper, B.tunnelSeven], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    return {
      pos: [108, 1.52, interpolate(t, [0, 1], [7.8, 6.7])],
      look: [108, 1.48, 1.65],
      fov: 42,
      zoneX: 108,
      zoneY: 0,
    };
  }

  // 7. 300 KM/H Speedometer + Tunnel 7 Warning Insert (tunnelSeven -> flatSlam)
  if (frame < B.flatSlam) {
    const t = interpolate(frame, [B.tunnelSeven, B.flatSlam], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    });
    return {
      pos: [144, 18, interpolate(t, [0, 1], [12.4, 10.6])],
      look: [144, 17.9, 0],
      fov: 44,
      zoneX: 144,
      zoneY: 18,
    };
  }

  // 8. Flat Nose Slams Tunnel 7 -> Shockwave Boom! (flatSlam -> beakSlice): 3/4 diagonal fly-through!
  if (frame < B.beakSlice) {
    const t = interpolate(frame, [B.flatSlam, B.beakSlice], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    });
    const shakeEnv =
      frame >= B.boomHit - 4
        ? interpolate(frame, [B.boomHit - 4, B.boomHit + 6, B.beakSlice], [0.06, 0.28, 0.05], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : 0.02;
    const sx = Math.sin(frame * 4.2) * shakeEnv;
    const sy = Math.cos(frame * 5.4) * shakeEnv;
    return {
      pos: [
        144 + interpolate(t, [0, 1], [7.8, 6.2]) + sx,
        interpolate(t, [0, 1], [4.2, 5.2]) + sy,
        interpolate(t, [0, 1], [14.5, 11.8]),
      ],
      look: [144, 2.3, -2.5],
      fov: 48,
      zoneX: 144,
      zoneY: 0,
    };
  }

  // 9. Kingfisher Beak Silent Slice (beakSlice -> end): Triumphant 3/4 diagonal orbit!
  const t = interpolate(frame, [B.beakSlice, B.totalFrames - 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  return {
    pos: [144 + interpolate(t, [0, 1], [-6.8, -4.6]), interpolate(t, [0, 1], [3.6, 5.4]), interpolate(t, [0, 1], [13.2, 10.6])],
    look: [144, 2.1, -1.8],
    fov: interpolate(t, [0, 1], [46, 44]),
    zoneX: 144,
    zoneY: 0,
  };
}

const CameraRig: React.FC<{ cam: KFCameraState }> = ({ cam }) => {
  const { camera } = useThree();
  useLayoutEffect(() => {
    camera.position.set(cam.pos[0], cam.pos[1], cam.pos[2]);
    camera.lookAt(cam.look[0], cam.look[1], cam.look[2]);
    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = cam.fov;
      camera.updateProjectionMatrix();
    }
  }, [camera, cam.pos, cam.look, cam.fov]);
  return null;
};

/** Radial comic speed lines mounted STRICTLY during Boss Shout (unmounted cleanly afterwards!) */
const BossShoutSpeedLines: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame < KF_BEATS.bossShout || frame >= KF_BEATS.rivalLaunch) {
    return null;
  }
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {Array.from({ length: 20 }, (_, i) => {
          const ang = (i / 20) * Math.PI * 2 + (Math.floor(frame / 2) % 3) * 0.08;
          const r1 = 420 + (i % 3) * 45;
          const r2 = 1080;
          return (
            <line
              key={i}
              x1={540 + Math.cos(ang) * r1}
              y1={820 + Math.sin(ang) * r1}
              x2={540 + Math.cos(ang) * r2}
              y2={820 + Math.sin(ang) * r2}
              stroke="#ffffff"
              strokeWidth={i % 2 === 0 ? 7 : 4}
              opacity="0.58"
              strokeLinecap="round"
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};

export const KingfisherTrain: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const cam = getKFCameraState(frame);

  return (
    <AbsoluteFill style={{ backgroundColor: "#7dc2f5" }}>
      <Audio src={staticFile("assets/audio/kingfisher-train-mix.mp3")} />

      <ThreeCanvas
        width={width}
        height={height}
        shadows
        dpr={1}
        camera={{
          fov: 45,
          near: 0.1,
          far: 180,
          position: [-5.6, 1.9, 9.8],
        }}
        gl={{
          antialias: true,
          powerPreference: "default",
          preserveDrawingBuffer: true,
        }}
      >
        <CameraRig cam={cam} />
        <KingfisherWorld activeZoneX={cam.zoneX} activeZoneY={cam.zoneY} />
      </ThreeCanvas>

      <BossShoutSpeedLines />
      <LonewolfSubtitle cues={KF_CUES} />
    </AbsoluteFill>
  );
};
