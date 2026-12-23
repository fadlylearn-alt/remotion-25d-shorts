import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { CRAYON_BEATS } from "./cues";

/**
 * Deterministic 2D comic VFX overlay for CrayonHeist:
 * - Golden sparkles around the crayon cat during Critic inspection (Beat 5)
 * - Auction price counter graphic ($100 -> $500,000 -> $50,000,000!) (Beat 6)
 * - Exploding golden confetti shower on gavel slam (Beat 7)
 * Every VFX cleanly unmounts outside its beat!
 */
export const CrayonVFXOverlay: React.FC = () => {
  const frame = useCurrentFrame();
  const B = CRAYON_BEATS;

  // 1. Sparkles around painting during Beat 5 (Critic awe)
  const showSparkles = frame >= B.b5Start + 45 && frame < B.b6Start;

  // 2. Price Counter overlay during second half of Beat 6
  const showCounter = frame >= B.b6Price && frame < B.b7Start;
  const priceText =
    frame < B.b6Price + 22
      ? "$100"
      : frame < B.b6Price + 48
        ? "$500,000"
        : "$50,000,000!";
  const priceColor = frame < B.b6Price + 48 ? "#ffffff" : "#ffe45e";
  const priceScale =
    frame >= B.b6Price + 48
      ? interpolate(frame, [B.b6Price + 48, B.b6Price + 56], [0.82, 1.08], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 1;

  // 3. Exploding golden confetti shower on gavel slam (Beat 7)
  const showConfetti = frame >= B.b7Slam - 2 && frame < B.b8Start;
  const confT = Math.max(0, frame - (B.b7Slam - 2));

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      <svg width="1080" height="1920" viewBox="0 0 1080 1920">
        {showSparkles &&
          [
            [290, 560],
            [790, 520],
            [350, 820],
            [740, 790],
            [540, 460],
          ].map(([sx, sy], i) => {
            const p = 0.6 + 0.5 * Math.sin(frame * 0.4 + i * 1.9);
            const r = 24 * p;
            return (
              <path
                key={i}
                d={`M ${sx} ${sy - r} L ${sx + r * 0.25} ${sy - r * 0.25} L ${sx + r} ${sy} L ${sx + r * 0.25} ${sy + r * 0.25} L ${sx} ${sy + r} L ${sx - r * 0.25} ${sy + r * 0.25} L ${sx - r} ${sy} L ${sx - r * 0.25} ${sy - r * 0.25} Z`}
                fill={i % 2 === 0 ? "#ffe45e" : "#ffffff"}
              />
            );
          })}

        {showConfetti &&
          Array.from({ length: 32 }, (_, i) => {
            const ang = (i / 32) * Math.PI * 2 + 0.3;
            const speed = 9 + (i % 5) * 4.5;
            const x = 540 + Math.cos(ang) * speed * confT;
            const y = 760 + Math.sin(ang) * speed * confT + 0.38 * confT * confT;
            const rot = confT * (8 + (i % 4) * 5);
            const cols = ["#ffd700", "#ff5964", "#48cae4", "#ffffff", "#a855f7"];
            return (
              <rect
                key={i}
                x={x - 12}
                y={y - 7}
                width={24}
                height={14}
                rx={3}
                fill={cols[i % cols.length]}
                transform={`rotate(${rot} ${x} ${y})`}
                opacity={Math.max(0, 1 - confT / 62)}
              />
            );
          })}
      </svg>

      {showCounter && (
        <AbsoluteFill
          style={{
            justifyContent: "flex-start",
            alignItems: "center",
            paddingTop: 220,
          }}
        >
          <div
            style={{
              backgroundColor: "#141821",
              border: "8px solid #d4af37",
              borderRadius: 24,
              padding: "24px 48px",
              textAlign: "center",
              boxShadow: "0 18px 40px rgba(0,0,0,0.55)",
              transform: `scale(${priceScale})`,
            }}
          >
            <div
              style={{
                fontFamily: "'Courier New', monospace",
                fontWeight: 900,
                fontSize: 32,
                letterSpacing: "0.14em",
                color: "#d4af37",
                marginBottom: 8,
              }}
            >
              LIVE AUCTION BID
            </div>
            <div
              style={{
                fontFamily: "'Arial Black', sans-serif",
                fontWeight: 900,
                fontSize: 82,
                color: priceColor,
                textShadow: "0 6px 0 #000000",
              }}
            >
              {priceText}
            </div>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
