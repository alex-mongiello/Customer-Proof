import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";
import { COLORS, FONTS, fadeIn, slideUp, countUp } from "../utils";

const BAR_DATA = [
  { pct: 28.3, label: '"Show me someone in this industry"' },
  { pct: 23.3, label: '"Give me a case study"' },
  { pct: 15.0, label: '"Show me a similar customer"' },
  { pct: 13.6, label: '"I need a quote for my deck"' },
  { pct: 9.6, label: '"How do customers use this feature?"' },
  { pct: 6.0, label: '"How do we compare to competitors?"' },
];

const MAX_BAR_WIDTH = 680;

export const Scene3Data: React.FC = () => {
  const frame = useCurrentFrame();

  // Header fade in
  const headerOpacity = fadeIn(frame, 5, 15);
  const headerY = slideUp(frame, 5, 25, 15);

  // Stat emphasis
  const statOpacity = fadeIn(frame, 25, 12);

  // Bars start at frame 60, staggered by 25 frames each
  const barStartFrame = 60;
  const barStagger = 25;

  // "66.6%" reveal at frame ~250
  const revealFrame = 260;
  const revealOpacity = fadeIn(frame, revealFrame, 15);
  const revealScale = interpolate(frame, [revealFrame, revealFrame + 20], [0.7, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Highlight top 3 bars
  const highlightOpacity = fadeIn(frame, revealFrame - 15, 15);

  // Bottom conclusion
  const conclusionOpacity = fadeIn(frame, revealFrame + 50, 15);
  const conclusionY = slideUp(frame, revealFrame + 50, 20, 15);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bgDark,
        display: "flex",
        flexDirection: "column",
        padding: "70px 60px",
      }}
    >
      {/* Header */}
      <div
        style={{
          opacity: headerOpacity,
          transform: `translateY(${headerY}px)`,
          marginBottom: 8,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.primary,
            fontSize: 22,
            fontWeight: 500,
            color: COLORS.gray400,
            marginBottom: 10,
            textTransform: "uppercase",
            letterSpacing: "0.1em",
          }}
        >
          Original Research
        </div>
        <div
          style={{
            fontFamily: FONTS.primary,
            fontSize: 40,
            fontWeight: 700,
            color: COLORS.white,
            lineHeight: 1.2,
          }}
        >
          We analyzed{" "}
          <span style={{ color: COLORS.accent }}>6,500+</span> real sales rep
          questions about customer proof.
        </div>
      </div>

      {/* Bar chart */}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 16,
          marginTop: 15,
        }}
      >
        {BAR_DATA.map((bar, i) => {
          const thisStart = barStartFrame + i * barStagger;
          const barWidth = interpolate(
            frame,
            [thisStart, thisStart + 30],
            [0, (bar.pct / 30) * MAX_BAR_WIDTH],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
          );
          const labelOpacity = fadeIn(frame, thisStart + 10, 12);
          const pctValue = countUp(frame, 0, bar.pct, thisStart, 30);

          const isTop3 = i < 3;
          const barColor = isTop3 ? COLORS.barHighlight : COLORS.barDefault;
          const highlightBorder = isTop3 && highlightOpacity > 0.1;

          return (
            <div key={i} style={{ position: "relative" }}>
              {/* Highlight glow for top 3 */}
              {highlightBorder && (
                <div
                  style={{
                    position: "absolute",
                    top: -4,
                    left: -4,
                    right: -4,
                    bottom: -4,
                    borderRadius: 14,
                    border: `2px solid ${COLORS.accent}`,
                    opacity: highlightOpacity * 0.4,
                  }}
                />
              )}

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                }}
              >
                {/* Percentage */}
                <div
                  style={{
                    fontFamily: FONTS.primary,
                    fontSize: 24,
                    fontWeight: 800,
                    color: COLORS.white,
                    width: 70,
                    textAlign: "right",
                    opacity: labelOpacity,
                  }}
                >
                  {pctValue}%
                </div>

                {/* Bar */}
                <div
                  style={{
                    height: 40,
                    width: barWidth,
                    backgroundColor: barColor,
                    borderRadius: 8,
                    opacity: 0.9,
                  }}
                />
              </div>

              {/* Label */}
              <div
                style={{
                  opacity: labelOpacity,
                  marginLeft: 86,
                  marginTop: 4,
                  fontFamily: FONTS.primary,
                  fontSize: 16,
                  color: COLORS.gray400,
                  fontStyle: "italic",
                }}
              >
                {bar.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* 66.6% reveal */}
      <div
        style={{
          opacity: revealOpacity,
          transform: `scale(${revealScale})`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          marginTop: 10,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: 16,
          }}
        >
          <span
            style={{
              fontFamily: FONTS.primary,
              fontSize: 80,
              fontWeight: 900,
              color: COLORS.accent,
              letterSpacing: "-0.03em",
            }}
          >
            66.6%
          </span>
          <span
            style={{
              fontFamily: FONTS.primary,
              fontSize: 26,
              fontWeight: 500,
              color: COLORS.gray300,
            }}
          >
            = "Show me someone like my prospect"
          </span>
        </div>

        {/* Conclusion line */}
        <div
          style={{
            opacity: conclusionOpacity,
            transform: `translateY(${conclusionY}px)`,
            fontFamily: FONTS.primary,
            fontSize: 30,
            fontWeight: 600,
            color: COLORS.white,
            textAlign: "center",
            marginTop: 20,
          }}
        >
          That's not a content problem.{" "}
          <span style={{ color: COLORS.accent }}>That's an access problem.</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
