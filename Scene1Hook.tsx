import { AbsoluteFill, useCurrentFrame } from "remotion";
import { COLORS, FONTS, fadeIn, slideUp } from "../utils";

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();

  // Line 1: "Your best reps are losing deals." - appears 0-90 frames (0-3s)
  const line1Opacity = fadeIn(frame, 8, 12);
  const line1Y = slideUp(frame, 8, 30, 12);

  // Line 2: "It's not their fault." - appears at frame 90 (3s)
  const line2Opacity = fadeIn(frame, 90, 15);
  const line2Y = slideUp(frame, 90, 25, 15);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bgDark,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "80px 60px",
      }}
    >
      <div
        style={{
          opacity: line1Opacity,
          transform: `translateY(${line1Y}px)`,
          fontFamily: FONTS.primary,
          fontSize: 62,
          fontWeight: 700,
          color: COLORS.white,
          textAlign: "center",
          lineHeight: 1.2,
          letterSpacing: "-0.02em",
        }}
      >
        Your best reps are losing deals.
      </div>

      <div
        style={{
          opacity: line2Opacity,
          transform: `translateY(${line2Y}px)`,
          fontFamily: FONTS.primary,
          fontSize: 52,
          fontWeight: 500,
          color: COLORS.gray400,
          textAlign: "center",
          marginTop: 30,
          letterSpacing: "-0.01em",
        }}
      >
        It's not their fault.
      </div>
    </AbsoluteFill>
  );
};
