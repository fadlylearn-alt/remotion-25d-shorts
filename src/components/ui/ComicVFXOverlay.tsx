import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { JET_BEATS } from "../../data/roundWindowsJetCues";

/**
 * Deterministic 2D comic VFX overlay (sparks, speed lines, stress flash)
 * — zero cubes/blocks, zero Math.random().
 */
export const ComicVFXOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const B = JET_BEATS;

  // 1. Grinding / welding sparks arcing out in Hook (0 -> airlineRace)
  const showSparks = frame < B.airlineRace;
  const sparkItems = Array.from({ length: 14 }, (_, i) => {
    const cycle = (frame * 1.4 + i * 3.1) % 16;
    const t = cycle / 16;
    const angle = -2.2 + (i % 7) * 0.48 + Math.sin(i * 2.1) * 0.15;
    const dist = t * 290;
    const x = 580 + Math.cos(angle) * dist;
    const y = 960 + Math.sin(angle) * dist + t * t * 170; // gravity arc
    const opacity = 1 - t;
    return { i, x, y, dx: Math.cos(angle) * 28, dy: Math.sin(angle) * 28, opacity };
  });

  // 2. Comic radial speed lines during Boss shout or 35,000 FT crack burst
  const speedLinesIntensity =
    frame >= B.bossShout && frame < B.flyingHotel
      ? 0.55
      : frame >= B.crackBurst - 6 && frame < B.roundPayoff
        ? 0.72
        : 0;

  // 3. Red danger pulse flash right as 90° window crack shoots out
  const flashOpacity =
    frame >= B.crackBurst - 2 && frame <= B.crackBurst + 10
      ? interpolate(frame, [B.crackBurst - 2, B.crackBurst + 1, B.crackBurst + 10], [0, 0.36, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  // 4. High-altitude wind streaks rushing past at 35,000 FT
  const showWind = frame >= B.altitudeSwell && frame < B.roundPayoff + 45;

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {/* Welding / grinder 2D spark shower */}
        {showSparks &&
          sparkItems.map((s) => (
            <g key={s.i} opacity={s.opacity}>
              <line
                x1={s.x}
                y1={s.y}
                x2={s.x - s.dx}
                y2={s.y - s.dy}
                stroke="#ffe14a"
                strokeWidth="7"
                strokeLinecap="round"
              />
              <circle cx={s.x} cy={s.y} r="4.5" fill="#ffffff" />
            </g>
          ))}

        {/* Comic action radial speed lines */}
        {speedLinesIntensity > 0 &&
          Array.from({ length: 22 }, (_, i) => {
            const ang = (i / 22) * Math.PI * 2 + (Math.floor(frame / 2) % 3) * 0.08;
            const r1 = 390 + (i % 3) * 55;
            const r2 = 1050;
            return (
              <line
                key={i}
                x1={540 + Math.cos(ang) * r1}
                y1={840 + Math.sin(ang) * r1}
                x2={540 + Math.cos(ang) * r2}
                y2={840 + Math.sin(ang) * r2}
                stroke={frame >= B.crackBurst - 6 ? "#ffebe8" : "#ffffff"}
                strokeWidth={i % 2 === 0 ? 7 : 4}
                opacity={speedLinesIntensity}
                strokeLinecap="round"
              />
            );
          })}

        {/* Rushing wind streaks at 35,000 FT */}
        {showWind &&
          Array.from({ length: 10 }, (_, i) => {
            const wx = 1080 - ((frame * 52 + i * 197) % 1380);
            const wy = 240 + (i * 145) % 1260;
            return (
              <line
                key={i}
                x1={wx}
                y1={wy}
                x2={wx + 190 + (i % 3) * 65}
                y2={wy}
                stroke="#e8f5ff"
                strokeWidth="4"
                opacity="0.45"
                strokeLinecap="round"
              />
            );
          })}
      </svg>

      {flashOpacity > 0 && (
        <AbsoluteFill style={{ backgroundColor: `rgba(255, 70, 60, ${flashOpacity})` }} />
      )}
    </AbsoluteFill>
  );
};
