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
import { ComicVFXOverlay } from "../components/ui/ComicVFXOverlay";
import { LonewolfSubtitle } from "../components/ui/LonewolfSubtitle";
import { JetWorld } from "../components/world/JetWorld";
import { JET_BEATS, JET_CUES } from "../data/roundWindowsJetCues";

interface JetCameraState {
  pos: [number, number, number];
  look: [number, number, number];
  fov: number;
  zoneX: number;
  zoneY: number;
}

/**
 * 100% deterministic camera choreography across 5 DISTINCT micro-locations:
 * - Hangar (low-angle hero + snappy crash-zoom Boss purple rage)
 * - Blueprint Workshop (close-up inspection)
 * - Luxury Cabin Interior (warm dolly-in)
 * - Runway Newspaper (snappy zoom onto The Skyward Post)
 * - Month 6 Altimeter & 35,000 FT Sky (macro insert + fly-through + high-angle payoff)
 */
function getJetCameraState(frame: number): JetCameraState {
  const B = JET_BEATS;

  // 1. Hook (0 -> airlineRace): Low-angle hero inside Hangar with grinding sparks
  if (frame < B.airlineRace) {
    const t = interpolate(frame, [0, B.airlineRace], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    return {
      pos: [interpolate(t, [0, 1], [-1.9, -0.8]), interpolate(t, [0, 1], [1.45, 1.95]), interpolate(t, [0, 1], [7.8, 6.2])],
      look: [-0.45, 2.0, -0.2],
      fov: 45,
      zoneX: 0,
      zoneY: 0,
    };
  }

  // 2. Airline Race (airlineRace -> bossStorm): High-angle Hangar sweep showing banner & jet
  if (frame < B.bossStorm) {
    const t = interpolate(frame, [B.airlineRace, B.bossStorm], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });
    return {
      pos: [interpolate(t, [0, 1], [3.6, 0.2]), interpolate(t, [0, 1], [5.8, 4.4]), interpolate(t, [0, 1], [11.8, 10.6])],
      look: [0, 3.3, -2.5],
      fov: 47,
      zoneX: 0,
      zoneY: 0,
    };
  }

  // 3. Boss Storms In + Purple Rage Shout (bossStorm -> flyingHotel): Snappy crash-zoom + shake!
  if (frame < B.flyingHotel) {
    const tZoom = interpolate(frame, [B.purple - 4, B.purple + 12], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    const shakeEnv =
      frame >= B.purple - 2 && frame < B.flyingHotel - 8
        ? interpolate(frame, [B.purple - 2, B.bossShout + 6, B.flyingHotel - 8], [0.05, 0.14, 0.02], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : 0;
    const sx = Math.sin(frame * 3.4) * shakeEnv;
    const sy = Math.cos(frame * 4.7) * shakeEnv * 0.8;
    return {
      pos: [
        interpolate(tZoom, [0, 1], [0.3, 1.35]) + sx,
        interpolate(tZoom, [0, 1], [2.1, 1.85]) + sy,
        interpolate(tZoom, [0, 1], [7.8, 5.2]),
      ],
      look: [interpolate(tZoom, [0, 1], [0.25, 1.45]), 1.65, 1.6],
      fov: interpolate(tZoom, [0, 1], [44, 37]),
      zoneX: 0,
      zoneY: 0,
    };
  }

  // 4. Flying Hotel Blueprint Desk (flyingHotel -> squareReveal): Close-up workshop dolly!
  if (frame < B.squareReveal) {
    const t = interpolate(frame, [B.flyingHotel, B.squareReveal], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    });
    return {
      pos: [32 + interpolate(t, [0, 1], [-1.6, 0.4]), interpolate(t, [0, 1], [2.8, 3.2]), interpolate(t, [0, 1], [10.4, 8.6])],
      look: [32, 2.7, -1.8],
      fov: 45,
      zoneX: 32,
      zoneY: 0,
    };
  }

  // 5. Rival Wide Square Luxury Cabin (squareReveal -> newspaper): Warm interior dolly-in!
  if (frame < B.newspaper) {
    const t = interpolate(frame, [B.squareReveal, B.newspaper], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    return {
      pos: [64 + interpolate(t, [0, 1], [1.6, -0.2]), interpolate(t, [0, 1], [2.6, 2.0]), interpolate(t, [0, 1], [9.4, 7.1])],
      look: [64, 2.1, -0.6],
      fov: 45,
      zoneX: 64,
      zoneY: 0,
    };
  }

  // 6. The Skyward Post Newspaper (newspaper -> monthSix): Snappy zoom onto illustrated paper!
  if (frame < B.monthSix) {
    const t = interpolate(frame, [B.newspaper, B.monthSix], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    return {
      pos: [96 - 0.15, 1.55, interpolate(t, [0, 1], [7.6, 6.45])],
      look: [96 - 0.15, 1.48, 1.65],
      fov: 42,
      zoneX: 96,
      zoneY: 0,
    };
  }

  // 7. Month 6 + 35,000 FT Altimeter Macro Insert (monthSix -> altitudeSwell)
  if (frame < B.altitudeSwell) {
    const t = interpolate(frame, [B.monthSix, B.altitudeSwell], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    });
    return {
      pos: [128, 16, interpolate(t, [0, 1], [12.8, 11.4])],
      look: [128, 15.8, 0],
      fov: 44,
      zoneX: 128,
      zoneY: 16,
    };
  }

  // 8. 35,000 FT Pressure Swell & 90° Stress Crack Burst (altitudeSwell -> roundPayoff)
  if (frame < B.roundPayoff) {
    const t = interpolate(frame, [B.altitudeSwell, B.roundPayoff], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    });
    const shakeEnv =
      frame >= B.crackBurst - 4
        ? interpolate(frame, [B.crackBurst - 4, B.crackBurst + 4, B.roundPayoff], [0.06, 0.24, 0.04], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : 0.04;
    const sx = Math.sin(frame * 4.1) * shakeEnv;
    const sy = Math.cos(frame * 5.2) * shakeEnv;
    return {
      pos: [
        128 + interpolate(t, [0, 1], [-0.4, -1.45]) + sx,
        interpolate(t, [0, 1], [3.2, 2.5]) + sy,
        interpolate(t, [0, 1], [9.8, 7.6]),
      ],
      look: [128 - 1.35, 2.4, 1.8],
      fov: 46,
      zoneX: 128,
      zoneY: 0,
    };
  }

  // 9. Round Window Smooth Pressure Payoff (roundPayoff -> end): High-angle triumphant reveal!
  const t = interpolate(frame, [B.roundPayoff, B.totalFrames - 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  return {
    pos: [128 + interpolate(t, [0, 1], [1.85, 1.0]), interpolate(t, [0, 1], [2.4, 4.4]), interpolate(t, [0, 1], [7.6, 10.6])],
    look: [128 + interpolate(t, [0, 1], [1.85, 0.4]), 2.25, 1.6],
    fov: interpolate(t, [0, 1], [42, 46]),
    zoneX: 128,
    zoneY: 0,
  };
}

const CameraRig: React.FC<{ cam: JetCameraState }> = ({ cam }) => {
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

export const RoundWindowsJet: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const cam = getJetCameraState(frame);

  return (
    <AbsoluteFill style={{ backgroundColor: "#72b8ed" }}>
      <Audio src={staticFile("assets/audio/round-windows-jet-mix.mp3")} />

      <ThreeCanvas
        width={width}
        height={height}
        shadows
        dpr={1}
        camera={{
          fov: 45,
          near: 0.1,
          far: 180,
          position: [-1.9, 1.45, 7.8],
        }}
        gl={{
          antialias: true,
          powerPreference: "default",
          preserveDrawingBuffer: true,
        }}
      >
        <CameraRig cam={cam} />
        <JetWorld activeZoneX={cam.zoneX} activeZoneY={cam.zoneY} />
      </ThreeCanvas>

      <ComicVFXOverlay />
      <LonewolfSubtitle cues={JET_CUES} />
    </AbsoluteFill>
  );
};
