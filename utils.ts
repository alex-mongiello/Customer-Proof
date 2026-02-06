import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

// Brand colors
export const COLORS = {
  bgDark: "#0a0a0f",
  bgMedium: "#12121a",
  bgLight: "#f5f5f7",
  bgCard: "#1a1a25",
  accent: "#6366f1", // indigo
  accentLight: "#818cf8",
  accentGlow: "#4f46e5",
  white: "#ffffff",
  gray100: "#f3f4f6",
  gray300: "#d1d5db",
  gray400: "#9ca3af",
  gray500: "#6b7280",
  gray600: "#4b5563",
  gray800: "#1f2937",
  red: "#ef4444",
  green: "#22c55e",
  textPrimary: "#ffffff",
  textSecondary: "#9ca3af",
  slackPurple: "#4a154b",
  slackGreen: "#2bac76",
  barDefault: "#6366f1",
  barHighlight: "#818cf8",
};

// Typography
export const FONTS = {
  primary: "'Inter', 'SF Pro Display', -apple-system, sans-serif",
  mono: "'SF Mono', 'Fira Code', monospace",
};

// Easing helpers
export function fadeIn(frame: number, start: number, duration: number = 15): number {
  return interpolate(frame, [start, start + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

export function fadeOut(frame: number, start: number, duration: number = 15): number {
  return interpolate(frame, [start, start + duration], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

export function slideUp(frame: number, start: number, distance: number = 40, duration: number = 20): number {
  return interpolate(frame, [start, start + duration], [distance, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

export function slideIn(frame: number, start: number, from: number = -60, duration: number = 20): number {
  return interpolate(frame, [start, start + duration], [from, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

export function scaleIn(frame: number, start: number, duration: number = 15): number {
  return interpolate(frame, [start, start + duration], [0.8, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
}

export function countUp(frame: number, start: number, end: number, startFrame: number, duration: number): number {
  const val = interpolate(frame, [startFrame, startFrame + duration], [start, end], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return Math.round(val * 10) / 10;
}

export function useSpring(targetFrame: number) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({
    frame: frame - targetFrame,
    fps,
    config: { damping: 15, stiffness: 120, mass: 0.8 },
  });
}

// Typewriter effect: returns how many characters to show
export function typewriter(frame: number, text: string, startFrame: number, charsPerFrame: number = 1.5): string {
  const elapsed = Math.max(0, frame - startFrame);
  const chars = Math.min(Math.floor(elapsed * charsPerFrame), text.length);
  return text.slice(0, chars);
}
