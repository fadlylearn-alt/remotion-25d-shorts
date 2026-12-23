import React from "react";
import { Composition } from "remotion";
import { BackwardsDam } from "./compositions/BackwardsDam";
import { KingfisherTrain } from "./compositions/KingfisherTrain";
import { RoundWindowsJet } from "./compositions/RoundWindowsJet";
import { Test25D } from "./compositions/Test25D";
import { VIDEO_CONFIG } from "./config/theme";
import { BACKWARDS_DAM_BEATS } from "./data/backwardsDamCues";
import { KF_BEATS } from "./data/kingfisherTrainCues";
import { JET_BEATS } from "./data/roundWindowsJetCues";
import { CrayonHeist } from "./episodes/CrayonHeist/CrayonHeist";
import { CRAYON_BEATS } from "./episodes/CrayonHeist/cues";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="CrayonHeist"
        component={CrayonHeist}
        durationInFrames={CRAYON_BEATS.totalFrames}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
      <Composition
        id="KingfisherTrain"
        component={KingfisherTrain}
        durationInFrames={KF_BEATS.totalFrames}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
      <Composition
        id="RoundWindowsJet"
        component={RoundWindowsJet}
        durationInFrames={JET_BEATS.totalFrames}
        fps={VIDEO_CONFIG.fps}
        width={VIDEO_CONFIG.width}
        height={VIDEO_CONFIG.height}
      />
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
