import React from "react";
import { Composition } from "remotion";
import { BackwardsDam } from "./compositions/BackwardsDam";
import { Test25D } from "./compositions/Test25D";
import { VIDEO_CONFIG } from "./config/theme";
import { BACKWARDS_DAM_BEATS } from "./data/backwardsDamCues";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="BackwardsDam"
        component={BackwardsDam}
        durationInFrames={BACKWARDS_DAM_BEATS.totalFrames}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
      <Composition
        id="Test25D"
        component={Test25D}
        durationInFrames={VIDEO_CONFIG.durationInFrames}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
    </>
  );
};
