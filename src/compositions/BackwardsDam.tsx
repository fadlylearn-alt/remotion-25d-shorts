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
import { CanyonDamWorld } from "../components/world/CanyonDamWorld";
import {
  BACKWARDS_DAM_BEATS,
  BACKWARDS_DAM_CUES,
} from "../data/backwardsDamCues";

interface CameraState {
  pos: [number, number, number];
  look: [number, number, number];
  fov: number;
  zoneX: number;
}

function getCameraState(frame: number): CameraState {
  const B = BACKWARDS_DAM_BEATS;

  // Shot 1 (0 -> instead): In-media-res low-angle hook at curved arch dam
  if (frame < B.instead) {
    const t = interpolate(frame, [0, B.instead], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    return {
      pos: [interpolate(t, [0, 1], [-1.5, -0.45]), interpolate(t, [0, 1], [2.1, 2.5]), interpolate(t, [0, 1], [9.2, 7.2])],
      look: [-0.2, 2.15, 0.6],
      fov: 44,
      zoneX: 0,
    };
  }

  // Shot 2 (instead -> rival): Sweeping vertical crane plunge over canyon arch
  if (frame < B.rival) {
    const t = interpolate(frame, [B.instead, B.rival], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.cubic),
    });
    return {
      pos: [
        interpolate(t, [0, 1], [2.6, -2.0]),
        interpolate(t, [0, 0.45, 1], [11.6, 9.6, 8.2]),
        interpolate(t, [0, 1], [13.2, 10.6]),
      ],
      look: [0, interpolate(t, [0, 1], [3.1, 4.1]), -0.4],
      fov: interpolate(t, [0, 1], [48, 45]),
      zoneX: 0,
    };
  }

  // Shot 3 (rival -> city): Grand plaza reveal under "FIRST DAM IN GETS IT ALL!" banner
  if (frame < B.city) {
    const t = interpolate(frame, [B.rival, B.city], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    });
    return {
      pos: [
        28 + interpolate(t, [0, 1], [1.4, -0.4]),
        interpolate(t, [0, 1], [5.4, 4.2]),
        interpolate(t, [0, 1], [15.4, 13.8]),
      ],
      look: [28, interpolate(t, [0, 1], [4.3, 4.0]), 1.4],
      fov: 47,
      zoneX: 28,
    };
  }

  // Shot 4 (city -> boss): Confrontation atop arch crest + PURPLE RAGE zoom & shake!
  if (frame < B.boss) {
    const tZoom = interpolate(frame, [B.purple - 6, B.purple + 14], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    const shakeEnv =
      frame >= B.purple - 4 && frame <= B.snap + 18
        ? interpolate(frame, [B.purple - 4, B.purple + 6, B.snap + 18], [0.05, 0.14, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : 0;
    const sx = Math.sin(frame * 3.1) * shakeEnv;
    const sy = Math.cos(frame * 4.3) * shakeEnv * 0.85;
    return {
      pos: [
        interpolate(tZoom, [0, 1], [0.1, 1.05]) + sx,
        interpolate(tZoom, [0, 1], [7.2, 7.0]) + sy,
        interpolate(tZoom, [0, 1], [7.4, 4.8]),
      ],
      look: [interpolate(tZoom, [0, 1], [-0.05, 1.05]), 6.6, -0.75],
      fov: interpolate(tZoom, [0, 1], [44, 38]),
      zoneX: 0,
    };
  }

  // Shot 5 (boss -> mayor): Boss's massive flat fortress wall tilt-up (unobstructed!)
  if (frame < B.mayor) {
    const t = interpolate(frame, [B.boss, B.mayor], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    });
    return {
      pos: [28 + interpolate(t, [0, 1], [-1.8, 1.8]), interpolate(t, [0, 1], [2.4, 5.2]), 13.8],
      look: [28, interpolate(t, [0, 1], [2.8, 4.2]), 0.6],
      fov: 46,
      zoneX: 28,
    };
  }

  // Shot 6 (mayor -> newspapers): Cozy crimson interior VIP tea shot
  if (frame < B.newspapers) {
    const t = interpolate(frame, [B.mayor, B.newspapers], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    });
    return {
      pos: [28, 2.45, interpolate(t, [0, 1], [-10.2, -11.9])],
      look: [28, 2.35, -16.0],
      fov: 41,
      zoneX: 28,
    };
  }

  // Shot 7 (newspapers -> april): Newsboy headline push-in (full paper + clear subtitle)
  if (frame < B.april) {
    const t = interpolate(frame, [B.newspapers, B.april], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    return {
      pos: [28, 1.55, interpolate(t, [0, 1], [9.8, 8.9])],
      look: [28, 1.38, 5.1],
      fov: 43,
      zoneX: 28,
    };
  }

  // Shot 8 (april -> smashed): Macro insert APRIL calendar + rising flood gauge!
  if (frame < B.smashed) {
    const t = interpolate(frame, [B.april, B.smashed], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    });
    return {
      pos: [56, 2.8, interpolate(t, [0, 1], [11.6, 10.2])],
      look: [56, 2.6, 0],
      fov: 44,
      zoneX: 56,
    };
  }

  // Shot 9 (smashed -> backwardsArch): Storm hits flat wall -> bulge, cracks & burst!
  if (frame < B.backwardsArch) {
    const t = interpolate(frame, [B.smashed, B.backwardsArch], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const shakeEnv =
      frame >= B.flatCrack - 4
        ? interpolate(frame, [B.flatCrack - 4, B.flatCrack + 4, B.backwardsArch], [0.06, 0.22, 0.04], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : 0.04;
    const sx = Math.sin(frame * 3.8) * shakeEnv;
    const sy = Math.cos(frame * 5.1) * shakeEnv;
    return {
      pos: [28 + interpolate(t, [0, 1], [-1.4, 1.4]) + sx, 3.6 + sy, interpolate(t, [0, 1], [12.4, 13.8])],
      look: [28, 2.5, 0.8],
      fov: 47,
      zoneX: 28,
    };
  }

  // Shot 10 (backwardsArch -> end): Radiant golden victory pullback at curved arch!
  const t = interpolate(frame, [B.backwardsArch, B.totalFrames - 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  return {
    pos: [interpolate(t, [0, 1], [-1.6, 2.2]), interpolate(t, [0, 1], [6.8, 8.6]), interpolate(t, [0, 1], [4.2, 8.8])],
    look: [0.1, interpolate(t, [0, 1], [6.4, 5.2]), -0.7],
    fov: interpolate(t, [0, 1], [40, 46]),
    zoneX: 0,
  };
}

const CameraController: React.FC<{ cam: CameraState }> = ({ cam }) => {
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

export const BackwardsDam: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const cam = getCameraState(frame);

  return (
    <AbsoluteFill style={{ backgroundColor: "#6bb6eb" }}>
      <Audio src={staticFile("assets/audio/backwards-dam-mix.mp3")} />

      <ThreeCanvas
        width={width}
        height={height}
        shadows
        dpr={1}
        camera={{
          fov: 44,
          near: 0.1,
          far: 160,
          position: [-1.6, 1.9, 7.8],
        }}
        gl={{
          antialias: true,
          powerPreference: "default",
          preserveDrawingBuffer: true,
        }}
      >
        <CameraController cam={cam} />
        <CanyonDamWorld activeZoneX={cam.zoneX} />
      </ThreeCanvas>

      <LonewolfSubtitle cues={BACKWARDS_DAM_CUES} />
    </AbsoluteFill>
  );
};
