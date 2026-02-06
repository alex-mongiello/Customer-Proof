import { AbsoluteFill, useCurrentFrame, Sequence, interpolate } from "remotion";
import { COLORS, FONTS, fadeIn, slideUp, typewriter } from "../utils";

// Beat 1: Slack message with no reply (0-150 frames / 0-5s)
const SlackBeat: React.FC = () => {
  const frame = useCurrentFrame();

  const slackMessage = "Hey does anyone have a healthcare customer I can reference for a call tomorrow?";
  const typedText = typewriter(frame, slackMessage, 15, 2);

  // Typing indicator appears after message is done
  const messageComplete = 15 + Math.ceil(slackMessage.length / 2);
  const dotsOpacity = fadeIn(frame, messageComplete + 10, 10);

  // Dots blink
  const dotPhase = Math.floor((frame - messageComplete - 10) / 12) % 4;

  // "No reply" silence
  const dotsGone = frame > messageComplete + 60 ? 0 : dotsOpacity;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bgDark,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "60px",
      }}
    >
      {/* Slack window mock */}
      <div
        style={{
          width: 900,
          backgroundColor: "#1a1d21",
          borderRadius: 16,
          overflow: "hidden",
          boxShadow: "0 25px 60px rgba(0,0,0,0.5)",
          opacity: fadeIn(frame, 5, 15),
        }}
      >
        {/* Slack header */}
        <div
          style={{
            backgroundColor: "#1a1d21",
            borderBottom: "1px solid #2e3136",
            padding: "14px 24px",
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <div style={{ color: COLORS.gray400, fontFamily: FONTS.primary, fontSize: 18, fontWeight: 600 }}>
            # sales-team
          </div>
        </div>

        {/* Message area */}
        <div style={{ padding: "30px 24px", minHeight: 200 }}>
          {/* User message */}
          <div style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
            {/* Avatar */}
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: 8,
                backgroundColor: COLORS.accent,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONTS.primary,
                fontSize: 18,
                fontWeight: 700,
                color: COLORS.white,
                flexShrink: 0,
              }}
            >
              SR
            </div>
            <div>
              <div style={{ display: "flex", alignItems: "baseline", gap: 10, marginBottom: 6 }}>
                <span style={{ color: COLORS.white, fontFamily: FONTS.primary, fontSize: 17, fontWeight: 700 }}>
                  Sales Rep
                </span>
                <span style={{ color: COLORS.gray500, fontFamily: FONTS.primary, fontSize: 13 }}>
                  2:47 PM
                </span>
              </div>
              <div
                style={{
                  color: "#d1d2d3",
                  fontFamily: FONTS.primary,
                  fontSize: 17,
                  lineHeight: 1.5,
                  maxWidth: 720,
                }}
              >
                {typedText}
                {typedText.length < slackMessage.length && (
                  <span
                    style={{
                      opacity: Math.sin(frame * 0.3) > 0 ? 1 : 0,
                      color: COLORS.white,
                    }}
                  >
                    |
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Typing indicator */}
          {dotsGone > 0 && (
            <div
              style={{
                opacity: dotsGone,
                marginTop: 24,
                marginLeft: 56,
                display: "flex",
                gap: 5,
              }}
            >
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  style={{
                    width: 9,
                    height: 9,
                    borderRadius: "50%",
                    backgroundColor: COLORS.gray500,
                    opacity: dotPhase > i ? 0.9 : 0.3,
                    transition: "opacity 0.15s",
                  }}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Beat 2: Google Drive search mess (0-120 frames / 0-4s)
const SearchBeat: React.FC = () => {
  const frame = useCurrentFrame();

  const containerOpacity = fadeIn(frame, 0, 15);
  const files = [
    { name: "Q3_customer_deck_FINAL_v2.pptx", date: "Mar 2022" },
    { name: "case-study-draft-healthcare (1).docx", date: "Jun 2022" },
    { name: "Customer References - Old.xlsx", date: "Nov 2021" },
    { name: "healthcare_quotes_compiled.pdf", date: "Jan 2023" },
    { name: "Copy of Case Study Template.docx", date: "Aug 2022" },
  ];

  // Stamp appears at frame 70
  const stampOpacity = fadeIn(frame, 70, 8);
  const stampScale = interpolate(frame, [70, 78], [1.5, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const stampRotation = interpolate(frame, [70, 78], [-15, -8], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bgDark,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "60px",
        opacity: containerOpacity,
      }}
    >
      <div
        style={{
          width: 860,
          backgroundColor: "#fff",
          borderRadius: 16,
          overflow: "hidden",
          boxShadow: "0 25px 60px rgba(0,0,0,0.5)",
          position: "relative",
        }}
      >
        {/* Search bar */}
        <div
          style={{
            padding: "20px 24px",
            borderBottom: "1px solid #e5e7eb",
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <div style={{ color: COLORS.gray400, fontSize: 22 }}>🔍</div>
          <div
            style={{
              fontFamily: FONTS.primary,
              fontSize: 17,
              color: COLORS.gray800,
            }}
          >
            customer case study healthcare
          </div>
        </div>

        {/* File list */}
        <div style={{ padding: "8px 0" }}>
          {files.map((file, i) => {
            const fileOpacity = fadeIn(frame, 20 + i * 8, 10);
            return (
              <div
                key={i}
                style={{
                  opacity: fileOpacity,
                  padding: "14px 24px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  borderBottom: "1px solid #f3f4f6",
                  backgroundColor: i === 0 && frame > 55 ? "#eff6ff" : "transparent",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ fontSize: 20 }}>📄</span>
                  <span
                    style={{
                      fontFamily: FONTS.primary,
                      fontSize: 15,
                      color: "#374151",
                    }}
                  >
                    {file.name}
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: FONTS.primary,
                    fontSize: 13,
                    color: COLORS.gray500,
                  }}
                >
                  {file.date}
                </span>
              </div>
            );
          })}
        </div>

        {/* OUTDATED stamp */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: `translate(-50%, -50%) rotate(${stampRotation}deg) scale(${stampScale})`,
            opacity: stampOpacity,
            fontFamily: FONTS.primary,
            fontSize: 72,
            fontWeight: 900,
            color: COLORS.red,
            border: `6px solid ${COLORS.red}`,
            borderRadius: 12,
            padding: "8px 40px",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          OUTDATED
        </div>
      </div>
    </AbsoluteFill>
  );
};

// Beat 3: Competitive split (0-120 frames / 0-4s)
const CompetitiveBeat: React.FC = () => {
  const frame = useCurrentFrame();

  const containerOpacity = fadeIn(frame, 0, 15);

  // Left side
  const leftOpacity = fadeIn(frame, 15, 15);
  const leftY = slideUp(frame, 15, 30, 15);

  // Right side
  const rightOpacity = fadeIn(frame, 35, 15);
  const rightY = slideUp(frame, 35, 30, 15);

  // Bottom text
  const bottomOpacity = fadeIn(frame, 65, 15);
  const bottomY = slideUp(frame, 65, 20, 15);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bgDark,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "60px",
        opacity: containerOpacity,
      }}
    >
      <div style={{ display: "flex", gap: 30, width: 900 }}>
        {/* Left: Your rep */}
        <div
          style={{
            flex: 1,
            opacity: leftOpacity,
            transform: `translateY(${leftY}px)`,
            backgroundColor: COLORS.bgCard,
            borderRadius: 20,
            padding: "50px 30px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
            border: `1px solid rgba(255,255,255,0.06)`,
          }}
        >
          <div style={{ fontSize: 50 }}>⏱️</div>
          <div
            style={{
              fontFamily: FONTS.primary,
              fontSize: 17,
              fontWeight: 600,
              color: COLORS.gray400,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            Your rep
          </div>
          <div
            style={{
              fontFamily: FONTS.primary,
              fontSize: 72,
              fontWeight: 800,
              color: COLORS.red,
            }}
          >
            45 min
          </div>
          <div
            style={{
              fontFamily: FONTS.primary,
              fontSize: 17,
              color: COLORS.gray500,
              textAlign: "center",
            }}
          >
            searching for proof
          </div>
        </div>

        {/* Right: Competitor */}
        <div
          style={{
            flex: 1,
            opacity: rightOpacity,
            transform: `translateY(${rightY}px)`,
            backgroundColor: COLORS.bgCard,
            borderRadius: 20,
            padding: "50px 30px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
            border: `1px solid rgba(255,255,255,0.06)`,
          }}
        >
          <div style={{ fontSize: 50 }}>✅</div>
          <div
            style={{
              fontFamily: FONTS.primary,
              fontSize: 17,
              fontWeight: 600,
              color: COLORS.gray400,
              textTransform: "uppercase",
              letterSpacing: "0.08em",
            }}
          >
            Their competitor
          </div>
          <div
            style={{
              fontFamily: FONTS.primary,
              fontSize: 72,
              fontWeight: 800,
              color: COLORS.green,
            }}
          >
            2 min
          </div>
          <div
            style={{
              fontFamily: FONTS.primary,
              fontSize: 17,
              color: COLORS.gray500,
              textAlign: "center",
            }}
          >
            sends a case study
          </div>
        </div>
      </div>

      {/* Bottom text */}
      <div
        style={{
          opacity: bottomOpacity,
          transform: `translateY(${bottomY}px)`,
          fontFamily: FONTS.primary,
          fontSize: 42,
          fontWeight: 700,
          color: COLORS.white,
          textAlign: "center",
          marginTop: 50,
        }}
      >
        Guess who wins the deal.
      </div>
    </AbsoluteFill>
  );
};

// Main Scene 2: sequences the 3 beats
export const Scene2Problem: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* Beat 1: Slack - 0 to 150 frames (5s) */}
      <Sequence from={0} durationInFrames={150}>
        <SlackBeat />
      </Sequence>

      {/* Beat 2: Search mess - 150 to 270 frames (4s) */}
      <Sequence from={150} durationInFrames={120}>
        <SearchBeat />
      </Sequence>

      {/* Beat 3: Competitive split - 270 to 390 frames (4s) */}
      <Sequence from={270} durationInFrames={120}>
        <CompetitiveBeat />
      </Sequence>
    </AbsoluteFill>
  );
};
