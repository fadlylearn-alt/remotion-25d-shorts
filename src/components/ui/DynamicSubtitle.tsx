import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { THEME } from "../../config/theme";

interface SubtitleCue {
  startFrame: number;
  endFrame: number;
  words: ReadonlyArray<{ text: string; accent?: boolean }>;
}

const DEFAULT_CUES: ReadonlyArray<SubtitleCue> = [
  {
    startFrame: 0,
    endFrame: 48,
    words: [{ text: "HE" }, { text: "SAWED" }],
  },
  {
    startFrame: 48,
    endFrame: 90,
    words: [{ text: "GAPS" }, { text: "INTO" }],
  },
  {
    startFrame: 90,
    endFrame: 150,
    words: [{ text: "THE" }, { text: "RAILROAD!", accent: true }],
  },
];

export interface DynamicSubtitleProps {
  cues?: ReadonlyArray<SubtitleCue>;
}

export const DynamicSubtitle: React.FC<DynamicSubtitleProps> = ({
  cues = DEFAULT_CUES,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const activeCue = cues.find(
    (cue) => frame >= cue.startFrame && frame < cue.endFrame,
  );

  if (!activeCue) {
    return null;
  }

  const localFrame = frame - activeCue.startFrame;
  const pop = spring({
    frame: localFrame,
    fps,
    config: {
      damping: 11,
      stiffness: 260,
      mass: 0.55,
    },
  });

  const scale = interpolate(pop, [0, 1], [0.72, 1.0]);
  const translateY = interpolate(pop, [0, 1], [26, 0]);
  const opacity = interpolate(localFrame, [0, 3], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: THEME.safeZone.bottomPx,
        paddingLeft: THEME.safeZone.horizontalPaddingPx,
        paddingRight: THEME.safeZone.horizontalPaddingPx,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          gap: "0px 22px",
          opacity,
          transform: `translateY(${translateY}px) scale(${scale})`,
          textAlign: "center",
          lineHeight: 1.05,
        }}
      >
        {activeCue.words.map((word, index) => (
          <span
            key={`${activeCue.startFrame}-${index}`}
            style={{
              fontFamily: THEME.typography.subtitleFontFamily,
              fontWeight: 900,
              fontSize: THEME.typography.subtitleFontSize,
              letterSpacing: "0.02em",
              textTransform: "uppercase",
              color: word.accent
                ? THEME.colors.subtitleAccent
                : THEME.colors.subtitleText,
              WebkitTextStroke: `${THEME.typography.subtitleStrokeWidth}px ${THEME.colors.subtitleStroke}`,
              paintOrder: "stroke fill",
              textShadow: `0px 8px 0px ${THEME.colors.subtitleStroke}, 0px 14px 28px rgba(0,0,0,0.48)`,
            }}
          >
            {word.text}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};
