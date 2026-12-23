import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

export interface SpeedLines2DProps {
  active: boolean;
  color?: string;
  opacity?: number;
  lineCount?: number;
  centerX?: number;
  centerY?: number;
}

/** Reusable radial comic speed lines (unmounts cleanly when `active === false`) */
export const SpeedLines2D: React.FC<SpeedLines2DProps> = ({
  active,
  color = "#ffffff",
  opacity = 0.58,
  lineCount = 20,
  centerX = 540,
  centerY = 820,
}) => {
  const frame = useCurrentFrame();
  if (!active) return null;

  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {Array.from({ length: lineCount }, (_, i) => {
          const ang = (i / lineCount) * Math.PI * 2 + (Math.floor(frame / 2) % 3) * 0.08;
          const r1 = 410 + (i % 3) * 45;
          const r2 = 1080;
          return (
            <line
              key={i}
              x1={centerX + Math.cos(ang) * r1}
              y1={centerY + Math.sin(ang) * r1}
              x2={centerX + Math.cos(ang) * r2}
              y2={centerY + Math.sin(ang) * r2}
              stroke={color}
              strokeWidth={i % 2 === 0 ? 7 : 4}
              opacity={opacity}
              strokeLinecap="round"
            />
          );
        })}
      </svg>
    </AbsoluteFill>
  );
};
