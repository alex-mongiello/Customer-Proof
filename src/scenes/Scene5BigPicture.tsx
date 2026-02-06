import { AbsoluteFill, useCurrentFrame, Sequence, interpolate } from "remotion";
import { COLORS, FONTS, fadeIn, slideUp } from "../utils";

// Frame 1: Proof lives in your calls
const CallsFrame: React.FC = () => {
  const frame = useCurrentFrame();
  const bgOpacity = fadeIn(frame, 0, 12);

  // Waveform animation
  const waveformBars = 30;

  // Quote extraction animation
  const quoteProgress = interpolate(frame, [25, 50], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const textOpacity = fadeIn(frame, 10, 12);
  const textY = slideUp(frame, 10, 20, 12);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bgDark,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: 40,
        padding: "60px",
        opacity: bgOpacity,
      }}
    >
      {/* Waveform + quote extraction */}
      <div
        style={{
          position: "relative",
          width: 800,
          height: 200,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Waveform bars */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 4,
            height: 120,
          }}
        >
          {Array.from({ length: waveformBars }).map((_, i) => {
            const height =
              30 +
              Math.sin(i * 0.8 + frame * 0.08) * 25 +
              Math.cos(i * 1.3) * 20;
            return (
              <div
                key={i}
                style={{
                  width: 8,
                  height: Math.max(8, height),
                  backgroundColor: COLORS.accent,
                  borderRadius: 4,
                  opacity: 0.7,
                }}
              />
            );
          })}
        </div>

        {/* Quote card extracting */}
        <div
          style={{
            position: "absolute",
            right: -20,
            top: -20,
            opacity: quoteProgress,
            transform: `translate(${(1 - quoteProgress) * -80}px, ${(1 - quoteProgress) * 40}px) scale(${0.8 + quoteProgress * 0.2})`,
            backgroundColor: COLORS.bgCard,
            border: `2px solid ${COLORS.accent}`,
            borderRadius: 14,
            padding: "16px 22px",
            maxWidth: 280,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.primary,
              fontSize: 15,
              color: COLORS.white,
              fontStyle: "italic",
              lineHeight: 1.4,
            }}
          >
            "This saved us 20 hours per week"
          </div>
          <div
            style={{
              fontFamily: FONTS.primary,
              fontSize: 12,
              color: COLORS.gray400,
              marginTop: 8,
            }}
          >
            — QBR Call, Jan 2025
          </div>
        </div>
      </div>

      {/* Text */}
      <div
        style={{
          opacity: textOpacity,
          transform: `translateY(${textY}px)`,
          fontFamily: FONTS.primary,
          fontSize: 42,
          fontWeight: 700,
          color: COLORS.white,
          textAlign: "center",
        }}
      >
        Proof lives in your{" "}
        <span style={{ color: COLORS.accent }}>calls</span>
      </div>
    </AbsoluteFill>
  );
};

// Frame 2: Reviews now power AI search
const ReviewsFrame: React.FC = () => {
  const frame = useCurrentFrame();
  const bgOpacity = fadeIn(frame, 0, 12);

  // G2 card morphing into AI result
  const morphProgress = interpolate(frame, [20, 48], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const textOpacity = fadeIn(frame, 10, 12);
  const textY = slideUp(frame, 10, 20, 12);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bgDark,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: 40,
        padding: "60px",
        opacity: bgOpacity,
      }}
    >
      <div
        style={{
          position: "relative",
          width: 700,
          height: 220,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {/* G2 Review Card */}
        <div
          style={{
            position: "absolute",
            opacity: 1 - morphProgress,
            transform: `translateX(${morphProgress * -200}px) scale(${1 - morphProgress * 0.2})`,
            backgroundColor: "#fff",
            borderRadius: 16,
            padding: "24px 30px",
            width: 350,
            boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
          }}
        >
          <div
            style={{
              fontFamily: FONTS.primary,
              fontSize: 18,
              fontWeight: 700,
              color: "#1f2937",
              marginBottom: 8,
            }}
          >
            ⭐⭐⭐⭐⭐
          </div>
          <div
            style={{
              fontFamily: FONTS.primary,
              fontSize: 15,
              color: "#374151",
              lineHeight: 1.4,
            }}
          >
            "Game-changer for our sales team. We can now find relevant customer stories in seconds."
          </div>
          <div
            style={{
              fontFamily: FONTS.primary,
              fontSize: 13,
              color: COLORS.gray500,
              marginTop: 10,
              fontWeight: 600,
            }}
          >
            G2 Review — Verified User
          </div>
        </div>

        {/* AI Search Result */}
        <div
          style={{
            position: "absolute",
            opacity: morphProgress,
            transform: `translateX(${(1 - morphProgress) * 200}px) scale(${0.8 + morphProgress * 0.2})`,
            backgroundColor: COLORS.bgCard,
            borderRadius: 16,
            padding: "24px 30px",
            width: 420,
            border: `1px solid rgba(255,255,255,0.1)`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              marginBottom: 14,
            }}
          >
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: "50%",
                background: "linear-gradient(135deg, #10b981, #6366f1)",
              }}
            />
            <span
              style={{
                fontFamily: FONTS.primary,
                fontSize: 16,
                fontWeight: 600,
                color: COLORS.gray300,
              }}
            >
              AI Search Result
            </span>
          </div>
          <div
            style={{
              fontFamily: FONTS.primary,
              fontSize: 16,
              color: "#d1d5db",
              lineHeight: 1.5,
            }}
          >
            Based on verified reviews, users report finding customer stories in seconds, calling it a "game-changer for sales teams"...
          </div>
        </div>
      </div>

      {/* Text */}
      <div
        style={{
          opacity: textOpacity,
          transform: `translateY(${textY}px)`,
          fontFamily: FONTS.primary,
          fontSize: 42,
          fontWeight: 700,
          color: COLORS.white,
          textAlign: "center",
        }}
      >
        Reviews now power{" "}
        <span style={{ color: COLORS.accent }}>AI search</span>
      </div>
    </AbsoluteFill>
  );
};

// Frame 3: 30-second clips > 30-page decks
const ClipsFrame: React.FC = () => {
  const frame = useCurrentFrame();
  const bgOpacity = fadeIn(frame, 0, 12);

  const leftOpacity = fadeIn(frame, 10, 15);
  const leftY = slideUp(frame, 10, 30, 15);

  const vsOpacity = fadeIn(frame, 25, 10);

  const rightOpacity = fadeIn(frame, 18, 15);
  const rightY = slideUp(frame, 18, 30, 15);

  const textOpacity = fadeIn(frame, 30, 12);
  const textY = slideUp(frame, 30, 20, 12);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bgDark,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: 40,
        padding: "60px",
        opacity: bgOpacity,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 40 }}>
        {/* Video thumbnail */}
        <div
          style={{
            opacity: leftOpacity,
            transform: `translateY(${leftY}px)`,
            width: 280,
            height: 200,
            backgroundColor: COLORS.bgCard,
            borderRadius: 16,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            gap: 12,
            border: `2px solid ${COLORS.accent}`,
          }}
        >
          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: "50%",
              backgroundColor: COLORS.accent,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                width: 0,
                height: 0,
                borderTop: "14px solid transparent",
                borderBottom: "14px solid transparent",
                borderLeft: "22px solid white",
                marginLeft: 4,
              }}
            />
          </div>
          <span
            style={{
              fontFamily: FONTS.mono,
              fontSize: 18,
              color: COLORS.gray400,
              fontWeight: 600,
            }}
          >
            0:30
          </span>
        </div>

        {/* VS */}
        <div
          style={{
            opacity: vsOpacity,
            fontFamily: FONTS.primary,
            fontSize: 28,
            fontWeight: 800,
            color: COLORS.gray500,
          }}
        >
          &gt;
        </div>

        {/* Stack of pages */}
        <div
          style={{
            opacity: rightOpacity,
            transform: `translateY(${rightY}px)`,
            position: "relative",
            width: 200,
            height: 200,
          }}
        >
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                top: i * 6,
                left: i * 6,
                width: 170,
                height: 210,
                backgroundColor: "#2a2a35",
                borderRadius: 10,
                border: "1px solid rgba(255,255,255,0.08)",
                display: "flex",
                flexDirection: "column",
                padding: "16px",
                gap: 6,
                opacity: 0.5 + i * 0.25,
              }}
            >
              {Array.from({ length: 7 }).map((_, j) => (
                <div
                  key={j}
                  style={{
                    height: 6,
                    backgroundColor: "rgba(255,255,255,0.1)",
                    borderRadius: 3,
                    width: j === 0 ? "60%" : j % 3 === 0 ? "80%" : "100%",
                  }}
                />
              ))}
            </div>
          ))}
          <div
            style={{
              position: "absolute",
              bottom: -10,
              right: -10,
              fontFamily: FONTS.mono,
              fontSize: 16,
              color: COLORS.gray500,
              fontWeight: 600,
            }}
          >
            30 pages
          </div>
        </div>
      </div>

      {/* Text */}
      <div
        style={{
          opacity: textOpacity,
          transform: `translateY(${textY}px)`,
          fontFamily: FONTS.primary,
          fontSize: 42,
          fontWeight: 700,
          color: COLORS.white,
          textAlign: "center",
        }}
      >
        <span style={{ color: COLORS.accent }}>30-second clips</span> &gt;
        30-page decks
      </div>
    </AbsoluteFill>
  );
};

export const Scene5BigPicture: React.FC = () => {
  return (
    <AbsoluteFill>
      <Sequence from={0} durationInFrames={70}>
        <CallsFrame />
      </Sequence>
      <Sequence from={70} durationInFrames={70}>
        <ReviewsFrame />
      </Sequence>
      <Sequence from={140} durationInFrames={70}>
        <ClipsFrame />
      </Sequence>
    </AbsoluteFill>
  );
};
