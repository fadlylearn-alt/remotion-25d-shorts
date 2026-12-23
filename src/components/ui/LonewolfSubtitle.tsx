import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import type { LonewolfCue } from "../../data/backwardsDamCues";

export interface LonewolfSubtitleProps {
  cues: ReadonlyArray<LonewolfCue>;
}

/**
 * Subtitle style extracted from the animasi-short-lonewolf reference:
 * - 1–3 concise words at a time
 * - Clean bold sentence/lowercase white text + thick black outline (no background pill)
 * - Positioned ~68–72% down from top (~576px from bottom on 1080x1920)
 *   so it sits squarely in the viewer's eye sweet spot and clear of platform UI
 */
export const LonewolfSubtitle: React.FC<LonewolfSubtitleProps> = ({ cues }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const activeCue = cues.find(
    (c) => frame >= c.startFrame && frame < c.endFrame,
  );
  if (!activeCue) {
    return null;
  }

  const localFrame = frame - activeCue.startFrame;
  const pop = spring({
    frame: localFrame,
    fps,
    config: { damping: 13, stiffness: 300, mass: 0.45 },
  });

  const scale = interpolate(pop, [0, 1], [0.82, 1.0]);
  const translateY = interpolate(pop, [0, 1], [14, 0]);

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: "center",
        paddingBottom: 420, // Safe zone clear of TikTok/Shorts bottom UI and character faces/props
        paddingLeft: 88,
        paddingRight: 88,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "baseline",
          gap: "0px 18px",
          transform: `translateY(${translateY}px) scale(${scale})`,
          textAlign: "center",
          lineHeight: 1.08,
        }}
      >
        {activeCue.words.map((word, idx) => (
          <span
            key={`${activeCue.startFrame}-${idx}`}
            style={{
              fontFamily:
                "'Arial Black', 'Montserrat', 'Helvetica Neue', Arial, sans-serif",
              fontWeight: 900,
              fontSize: 66,
              letterSpacing: "-0.01em",
              color: word.accent ? "#ffe45e" : "#ffffff",
              WebkitTextStroke: "12px #0b0b0d",
              paintOrder: "stroke fill",
              textShadow: "0px 6px 0px #0b0b0d, 0px 12px 22px rgba(0,0,0,0.42)",
            }}
          >
            {word.text}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};
