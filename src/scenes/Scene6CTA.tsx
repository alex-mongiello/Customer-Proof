import { AbsoluteFill, useCurrentFrame } from "remotion";
import { COLORS, FONTS, fadeIn, slideUp } from "../utils";

export const Scene6CTA: React.FC = () => {
  const frame = useCurrentFrame();

  // Logo
  const logoOpacity = fadeIn(frame, 5, 15);

  // Main CTA
  const ctaOpacity = fadeIn(frame, 20, 15);
  const ctaY = slideUp(frame, 20, 20, 15);

  // "Link in comments"
  const linkOpacity = fadeIn(frame, 40, 15);

  // Tagline
  const taglineOpacity = fadeIn(frame, 60, 15);
  const taglineY = slideUp(frame, 60, 15, 15);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bgDark,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        padding: "80px 60px",
        gap: 30,
      }}
    >
      {/* Logo / Brand name */}
      <div
        style={{
          opacity: logoOpacity,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 12,
        }}
      >
        {/* Logo mark */}
        <div
          style={{
            width: 70,
            height: 70,
            borderRadius: 18,
            background: `linear-gradient(135deg, ${COLORS.accent}, ${COLORS.accentLight})`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              fontFamily: FONTS.primary,
              fontSize: 36,
              fontWeight: 900,
              color: COLORS.white,
            }}
          >
            P
          </div>
        </div>
        <div
          style={{
            fontFamily: FONTS.primary,
            fontSize: 32,
            fontWeight: 700,
            color: COLORS.white,
            letterSpacing: "-0.01em",
          }}
        >
          peerbound
        </div>
      </div>

      {/* Main CTA */}
      <div
        style={{
          opacity: ctaOpacity,
          transform: `translateY(${ctaY}px)`,
          fontFamily: FONTS.primary,
          fontSize: 48,
          fontWeight: 700,
          color: COLORS.white,
          textAlign: "center",
          lineHeight: 1.2,
          marginTop: 20,
        }}
      >
        The full customer proof
        <br />
        playbook ↓
      </div>

      {/* Link badge */}
      <div
        style={{
          opacity: linkOpacity,
          backgroundColor: COLORS.accent,
          borderRadius: 50,
          padding: "14px 36px",
          marginTop: 10,
        }}
      >
        <div
          style={{
            fontFamily: FONTS.primary,
            fontSize: 22,
            fontWeight: 600,
            color: COLORS.white,
          }}
        >
          Link in comments
        </div>
      </div>

      {/* Tagline */}
      <div
        style={{
          opacity: taglineOpacity,
          transform: `translateY(${taglineY}px)`,
          fontFamily: FONTS.primary,
          fontSize: 24,
          fontWeight: 500,
          color: COLORS.gray500,
          textAlign: "center",
          marginTop: 30,
          lineHeight: 1.4,
          maxWidth: 700,
        }}
      >
        Stop letting good deals die
        <br />
        because your proof is buried.
      </div>
    </AbsoluteFill>
  );
};
