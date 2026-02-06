import { AbsoluteFill, useCurrentFrame, Sequence, interpolate } from "remotion";
import { COLORS, FONTS, fadeIn, slideUp } from "../utils";

interface CardProps {
  icon: string;
  title: string;
  subtitle: string;
  delay?: number;
}

const FixCard: React.FC<CardProps> = ({ icon, title, subtitle, delay = 0 }) => {
  const frame = useCurrentFrame();
  const opacity = fadeIn(frame, 10 + delay, 15);
  const y = slideUp(frame, 10 + delay, 40, 18);

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${y}px)`,
        backgroundColor: "#ffffff",
        borderRadius: 20,
        padding: "40px 40px",
        border: "1px solid #e5e7eb",
        boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
        width: "100%",
        maxWidth: 700,
      }}
    >
      <div style={{ fontSize: 52 }}>{icon}</div>
      <div
        style={{
          fontFamily: FONTS.primary,
          fontSize: 36,
          fontWeight: 700,
          color: COLORS.gray800,
          textAlign: "center",
        }}
      >
        {title}
      </div>
      <div
        style={{
          fontFamily: FONTS.primary,
          fontSize: 22,
          color: COLORS.gray500,
          textAlign: "center",
          lineHeight: 1.4,
        }}
      >
        {subtitle}
      </div>
    </div>
  );
};

// Card 3 has a special split animation
const SplitCard: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = fadeIn(frame, 10, 15);
  const y = slideUp(frame, 10, 40, 18);

  // Split animation: document breaks into pieces
  const splitProgress = interpolate(frame, [40, 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const pieces = [
    { label: "Quote", x: -160, y: -50 },
    { label: "Stat", x: -80, y: 50 },
    { label: "Slide", x: 0, y: -50 },
    { label: "Clip", x: 80, y: 50 },
    { label: "One-liner", x: 160, y: -50 },
  ];

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${y}px)`,
        backgroundColor: "#ffffff",
        borderRadius: 20,
        padding: "35px 40px",
        border: "1px solid #e5e7eb",
        boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
        width: "100%",
        maxWidth: 700,
      }}
    >
      <div style={{ fontSize: 52 }}>✂️</div>
      <div
        style={{
          fontFamily: FONTS.primary,
          fontSize: 36,
          fontWeight: 700,
          color: COLORS.gray800,
          textAlign: "center",
        }}
      >
        1 case study → 5 assets
      </div>

      {/* Animated split graphic */}
      <div
        style={{
          position: "relative",
          height: 100,
          width: "100%",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        {/* Original document (fades out) */}
        <div
          style={{
            position: "absolute",
            opacity: 1 - splitProgress,
            transform: `scale(${1 - splitProgress * 0.5})`,
            width: 60,
            height: 75,
            backgroundColor: COLORS.accent,
            borderRadius: 8,
          }}
        />

        {/* Split pieces */}
        {pieces.map((piece, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              opacity: splitProgress,
              transform: `translate(${piece.x * splitProgress}px, ${piece.y * splitProgress * 0.3}px)`,
              backgroundColor: COLORS.accentLight,
              borderRadius: 8,
              padding: "8px 14px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span
              style={{
                fontFamily: FONTS.primary,
                fontSize: 14,
                fontWeight: 600,
                color: COLORS.white,
              }}
            >
              {piece.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

// Card 4: Refresh animation
const RefreshCard: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = fadeIn(frame, 10, 15);
  const y = slideUp(frame, 10, 40, 18);

  // Old card slides out, new slides in
  const swapProgress = interpolate(frame, [50, 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        opacity,
        transform: `translateY(${y}px)`,
        backgroundColor: "#ffffff",
        borderRadius: 20,
        padding: "40px 40px",
        border: "1px solid #e5e7eb",
        boxShadow: "0 8px 30px rgba(0,0,0,0.08)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
        width: "100%",
        maxWidth: 700,
      }}
    >
      <div style={{ fontSize: 52 }}>🔄</div>
      <div
        style={{
          fontFamily: FONTS.primary,
          fontSize: 36,
          fontWeight: 700,
          color: COLORS.gray800,
          textAlign: "center",
        }}
      >
        Refresh every 12 months
      </div>

      {/* Swap animation */}
      <div
        style={{
          position: "relative",
          height: 70,
          width: 320,
          overflow: "hidden",
        }}
      >
        {/* Old card */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: "50%",
            transform: `translateX(${-50 + swapProgress * -120}%) rotate(${swapProgress * -5}deg)`,
            opacity: 1 - swapProgress,
            backgroundColor: "rgba(239,68,68,0.15)",
            border: `2px solid ${COLORS.red}`,
            borderRadius: 10,
            padding: "12px 24px",
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <span style={{ fontFamily: FONTS.primary, fontSize: 16, color: COLORS.red, fontWeight: 600 }}>
            ✕ Churned — 2022
          </span>
        </div>

        {/* New card */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: "50%",
            transform: `translateX(${-50 + (1 - swapProgress) * 120}%)`,
            opacity: swapProgress,
            backgroundColor: "rgba(34,197,94,0.15)",
            border: `2px solid ${COLORS.green}`,
            borderRadius: 10,
            padding: "12px 24px",
            display: "flex",
            alignItems: "center",
            gap: 10,
          }}
        >
          <span style={{ fontFamily: FONTS.primary, fontSize: 16, color: COLORS.green, fontWeight: 600 }}>
            ✓ Fresh — 2025
          </span>
        </div>
      </div>
    </div>
  );
};

export const Scene4Fix: React.FC = () => {
  const frame = useCurrentFrame();

  // Header
  const headerOpacity = fadeIn(frame, 0, 12);
  const headerY = slideUp(frame, 0, 25, 12);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bgLight,
        display: "flex",
        flexDirection: "column",
        padding: "60px 60px",
      }}
    >
      {/* Header */}
      <div
        style={{
          opacity: headerOpacity,
          transform: `translateY(${headerY}px)`,
          fontFamily: FONTS.primary,
          fontSize: 44,
          fontWeight: 700,
          color: COLORS.gray800,
          textAlign: "center",
          marginBottom: 30,
        }}
      >
        How the best teams fix this
      </div>

      {/* Cards - 4 cards, 120 frames each */}
      <Sequence from={0} durationInFrames={120}>
        <AbsoluteFill style={{ display: "flex", justifyContent: "center", alignItems: "center", padding: "120px 60px 60px" }}>
          <FixCard
            icon="🏷️"
            title="Tag everything"
            subtitle="Industry · Company size · Use case · Geography"
          />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={120} durationInFrames={120}>
        <AbsoluteFill style={{ display: "flex", justifyContent: "center", alignItems: "center", padding: "120px 60px 60px" }}>
          <FixCard
            icon="🔍"
            title="Make it searchable"
            subtitle="Slack · CRM · Not buried in folders"
          />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={240} durationInFrames={120}>
        <AbsoluteFill style={{ display: "flex", justifyContent: "center", alignItems: "center", padding: "120px 60px 60px" }}>
          <SplitCard />
        </AbsoluteFill>
      </Sequence>

      <Sequence from={360} durationInFrames={120}>
        <AbsoluteFill style={{ display: "flex", justifyContent: "center", alignItems: "center", padding: "120px 60px 60px" }}>
          <RefreshCard />
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
