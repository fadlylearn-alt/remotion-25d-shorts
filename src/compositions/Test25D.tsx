import React, { useLayoutEffect } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import * as THREE from "three";
import {
  Character25D,
  type CharacterExpression,
} from "../components/characters/Character25D";
import { DynamicSubtitle } from "../components/ui/DynamicSubtitle";
import { StylizedEnv } from "../components/world/StylizedEnv";
import { THEME, TIMELINE } from "../config/theme";

const CameraRig: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const { camera } = useThree();

  // Phase 1 (0 - 75): smooth dolly-in toward neutral character
  // Phase 2 (75 - 105): snappy zoom-in + subtle deterministic camera shake
  // Phase 3 (105 - 150): orbit & tilt down slightly to showcase 3D world and cast shadow
  const dollyT = interpolate(frame, [0, TIMELINE.dollyEndFrame], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const zoomSpring = spring({
    frame: Math.max(0, frame - TIMELINE.surprisedStartFrame),
    fps,
    config: { damping: 14, stiffness: 180, mass: 0.7 },
  });
  const zoomT = frame >= TIMELINE.surprisedStartFrame ? Math.min(zoomSpring, 1.04) : 0;

  const orbitT = interpolate(
    frame,
    [TIMELINE.zoomEndFrame, TIMELINE.endFrame - 1],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.inOut(Easing.quad),
    },
  );

  // Base position after Phase 1 dolly-in
  let camX = interpolate(dollyT, [0, 1], [0.85, 0.25]);
  let camY = interpolate(dollyT, [0, 1], [2.15, 1.55]);
  let camZ = interpolate(dollyT, [0, 1], [7.8, 4.7]);

  let targetX = 0;
  let targetY = interpolate(dollyT, [0, 1], [1.1, 1.3]);
  let targetZ = 0;
  let fov: number = THEME.animation.cameraFovBase;

  // Apply Phase 2 fast zoom-in
  if (frame >= TIMELINE.surprisedStartFrame) {
    camX = interpolate(zoomT, [0, 1], [camX, 0.12]);
    camY = interpolate(zoomT, [0, 1], [camY, 1.52]);
    camZ = interpolate(zoomT, [0, 1], [camZ, 3.35]);
    targetY = interpolate(zoomT, [0, 1], [targetY, 1.48]);
    fov = interpolate(
      zoomT,
      [0, 1],
      [THEME.animation.cameraFovBase, THEME.animation.cameraFovPunch],
    );
  }

  // Apply Phase 3 orbit & tilt to reveal railroad perspective + cast shadow
  if (frame >= TIMELINE.zoomEndFrame) {
    camX = interpolate(orbitT, [0, 1], [camX, 2.85]);
    camY = interpolate(orbitT, [0, 1], [camY, 3.75]);
    camZ = interpolate(orbitT, [0, 1], [camZ, 5.4]);
    targetX = interpolate(orbitT, [0, 1], [0, -0.35]);
    targetY = interpolate(orbitT, [0, 1], [targetY, 0.72]);
    targetZ = interpolate(orbitT, [0, 1], [0, -0.25]);
    fov = interpolate(orbitT, [0, 1], [fov, THEME.animation.cameraFovBase]);
  }

  // Deterministic subtle camera shake during surprised -> angry burst (frames 75 - 114)
  const shakeEnvelope =
    frame >= TIMELINE.surprisedStartFrame && frame <= 114
      ? interpolate(
          frame,
          [TIMELINE.surprisedStartFrame, TIMELINE.angryStartFrame, 114],
          [0.035, 0.09, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        )
      : 0;

  const shakeX = Math.sin(frame * 2.9) * shakeEnvelope;
  const shakeY = Math.cos(frame * 3.7) * shakeEnvelope * 0.85;

  useLayoutEffect(() => {
    camera.position.set(camX + shakeX, camY + shakeY, camZ);
    camera.lookAt(targetX, targetY, targetZ);

    if (camera instanceof THREE.PerspectiveCamera) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
  }, [camera, camX, camY, camZ, shakeX, shakeY, targetX, targetY, targetZ, fov]);

  return null;
};

export const Test25D: React.FC = () => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  // Character expression timeline
  let expression: CharacterExpression = "neutral";
  if (frame >= TIMELINE.angryStartFrame) {
    expression = "angry";
  } else if (frame >= TIMELINE.surprisedStartFrame) {
    expression = "surprised";
  }

  return (
    <AbsoluteFill style={{ backgroundColor: THEME.colors.skyHorizon }}>
      <ThreeCanvas
        width={width}
        height={height}
        shadows
        dpr={1}
        camera={{
          fov: THEME.animation.cameraFovBase,
          near: 0.1,
          far: 120,
          position: [0.85, 2.15, 7.8],
        }}
        gl={{
          antialias: true,
          powerPreference: "default",
          preserveDrawingBuffer: true,
        }}
      >
        <CameraRig />
        <StylizedEnv />
        <Character25D
          position={[0, 0.11, -0.24]}
          expression={expression}
          shirtColor={THEME.colors.defaultShirt}
          scale={1.0}
          rotationY={0.14}
        />
      </ThreeCanvas>

      <DynamicSubtitle />
    </AbsoluteFill>
  );
};
