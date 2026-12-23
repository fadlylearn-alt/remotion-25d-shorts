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
import { LonewolfSubtitle } from "../../components/ui/LonewolfSubtitle";
import { SpeedLines2D } from "../../shared";
import { CrayonVFXOverlay } from "./CrayonVFXOverlay";
import { CrayonWorld } from "./CrayonWorld";
import { CRAYON_BEATS, CRAYON_CUES } from "./cues";

interface CrayonCam {
  pos: [number, number, number];
  look: [number, number, number];
  fov: number;
  zoneX: number;
}

/**
 * 3/4 Diagonal camera plan honoring all 8 beats + Seamless Loop Bridge!
 */
function getCrayonCam(frame: number): CrayonCam {
  const B = CRAYON_BEATS;

  // Beat 1 — Hook (Moonlit Museum, Diagonal 3/4 Low-Angle Push)
  if (frame < B.b2Start) {
    const t = interpolate(frame, [0, B.b2Start], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    return {
      pos: [interpolate(t, [0, 1], [-4.6, -2.8]), interpolate(t, [0, 1], [1.75, 2.3]), interpolate(t, [0, 1], [6.4, 4.4])],
      look: [-0.2, 2.6, -4.4],
      fov: 46,
      zoneX: 0,
    };
  }

  // Beat 2 — Laser Corridor (Diagonal 3/4 Tracking Shot)
  if (frame < B.b3Start) {
    const t = interpolate(frame, [B.b2Start, B.b3Start], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    });
    return {
      pos: [34 + interpolate(t, [0, 1], [1.8, -1.2]), 2.1, interpolate(t, [0, 1], [11.2, 4.2])],
      look: [34, 2.0, -9.5],
      fov: 48,
      zoneX: 34,
    };
  }

  // Beat 3 — Discovery (Bright Morning Gallery, Snappy Dolly-In Diagonal)
  if (frame < B.b4Start) {
    const t = interpolate(frame, [B.b3Start, B.b4Start], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    return {
      pos: [interpolate(t, [0, 1], [4.2, 2.4]), 2.3, interpolate(t, [0, 1], [7.8, 5.2])],
      look: [0.2, 2.4, -3.5],
      fov: 45,
      zoneX: 0,
    };
  }

  // Beat 4 — Angry Director Shout (Snappy crash-zoom + shake!)
  if (frame < B.b5Start) {
    const t = interpolate(frame, [B.b4Start, B.b4Start + 14], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });
    const sx = Math.sin(frame * 3.8) * 0.12;
    const sy = Math.cos(frame * 4.9) * 0.1;
    return {
      pos: [interpolate(t, [0, 1], [2.4, 1.3]) + sx, 1.85 + sy, interpolate(t, [0, 1], [5.8, 4.3])],
      look: [0.35, 1.65, -0.4],
      fov: interpolate(t, [0, 1], [44, 38]),
      zoneX: 0,
    };
  }

  // Beat 5 — Critic Twist (Perspective Dolly with VIP crowd safely inside 15%-85%)
  if (frame < B.b6Start) {
    const t = interpolate(frame, [B.b5Start, B.b6Start], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    });
    return {
      pos: [interpolate(t, [0, 1], [-2.8, -1.2]), 2.25, interpolate(t, [0, 1], [8.8, 7.2])],
      look: [-0.2, 2.2, -3.0],
      fov: 48,
      zoneX: 0,
    };
  }

  // Beat 6 — Newspaper Insert -> Price Counter over Gallery
  if (frame < B.b7Start) {
    if (frame < B.b6Price) {
      const t = interpolate(frame, [B.b6Start, B.b6Price], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      });
      return {
        pos: [68, 1.52, interpolate(t, [0, 1], [7.6, 6.4])],
        look: [68, 1.48, 1.2],
        fov: 42,
        zoneX: 68,
      };
    }
    return {
      pos: [102 + 2.8, 4.4, 12.2],
      look: [102, 3.6, -4.5],
      fov: 46,
      zoneX: 102,
    };
  }

  // Beat 7 — Grand Auction Hall Climax (High-Angle Diagonal Reveal + Gavel Slam Shake!)
  if (frame < B.b8Start) {
    const t = interpolate(frame, [B.b7Start, B.b8Start], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.quad),
    });
    const shake =
      frame >= B.b7Slam - 2 && frame <= B.b7Slam + 18
        ? interpolate(frame, [B.b7Slam - 2, B.b7Slam + 4, B.b7Slam + 18], [0.06, 0.28, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : 0;
    return {
      pos: [
        102 + interpolate(t, [0, 1], [-4.8, -1.6]) + Math.sin(frame * 4.2) * shake,
        interpolate(t, [0, 1], [5.8, 4.0]) + Math.cos(frame * 5.1) * shake,
        interpolate(t, [0, 1], [12.8, 9.8]),
      ],
      look: [102 + 0.4, 2.5, -2.5],
      fov: 48,
      zoneX: 102,
    };
  }

  // Beat 8 — Penthouse Balcony (Seamless Loop Bridge Pull-Back -> Push!)
  const t = interpolate(frame, [B.b8Start, B.totalFrames - 1], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  return {
    pos: [136 + interpolate(t, [0, 1], [-2.8, 1.8]), interpolate(t, [0, 1], [2.4, 3.0]), interpolate(t, [0, 1], [7.2, 8.8])],
    look: [136, 2.0, -2.2],
    fov: 46,
    zoneX: 136,
  };
}

const CameraRig: React.FC<{ cam: CrayonCam }> = ({ cam }) => {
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

export const CrayonHeist: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const cam = getCrayonCam(frame);

  return (
    <AbsoluteFill style={{ backgroundColor: "#162647" }}>
      <Audio src={staticFile("assets/audio/crayon-heist-mix.mp3")} />

      <ThreeCanvas
        width={width}
        height={height}
        shadows
        dpr={1}
        camera={{
          fov: 46,
          near: 0.1,
          far: 180,
          position: [-4.6, 1.75, 6.4],
        }}
        gl={{
          antialias: true,
          powerPreference: "default",
          preserveDrawingBuffer: true,
        }}
      >
        <CameraRig cam={cam} />
        <CrayonWorld activeZoneX={cam.zoneX} />
      </ThreeCanvas>

      <SpeedLines2D active={frame >= CRAYON_BEATS.b4Start && frame < CRAYON_BEATS.b5Start} />
      <CrayonVFXOverlay />
      <LonewolfSubtitle cues={CRAYON_CUES} />
    </AbsoluteFill>
  );
};
