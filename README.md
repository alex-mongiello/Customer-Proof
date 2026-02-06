# Customer Proof LinkedIn Video

A 60-second motion graphics video for LinkedIn, built with [Remotion](https://www.remotion.dev/). No voiceover, no people on screen — pure text animation, data visualizations, and illustrated graphics designed to be consumed on mute.

**Topic:** Customer proof for B2B SaaS — based on the Peerbound blog post "What is Customer Proof? The 2026 Guide for B2B SaaS Marketers"

## Specs

- **Duration:** 60 seconds
- **Aspect ratio:** 4:5 (1080×1350px) — optimized for LinkedIn feed
- **FPS:** 30
- **Audio:** Add background music in post-production (see music notes below)

## Scenes

| Time | Scene | Description |
|------|-------|-------------|
| 0:00–0:05 | Hook | Bold text reveal: "Your best reps are losing deals." |
| 0:05–0:18 | Problem | Slack mock (no reply), Google Drive search (outdated), competitive split screen |
| 0:18–0:32 | Data | Animated bar chart of 6,500+ sales rep queries — "66.6%" reveal |
| 0:32–0:48 | The Fix | 4 solution cards: tag, search, split, refresh |
| 0:48–0:55 | Big Picture | 3 quick frames: calls, AI search, short-form video |
| 0:55–1:00 | CTA | End card with Peerbound branding |

## Setup

```bash
# Install dependencies
npm install

# Ensure browser is available for rendering
npx remotion browser ensure
```

## Usage

```bash
# Open Remotion Studio (live preview in browser)
npm run studio

# Render final MP4
npm run render

# Render a preview still (frame 540 = data chart scene)
npm run preview
```

The rendered video will be saved to `out/video.mp4`.

## Customization

### Colors & Branding
Edit `src/utils.ts` → `COLORS` object to update the color palette.

### Timing
Scene timing is controlled in `src/CustomerProofVideo.tsx` via `<Sequence>` components. Each scene file manages its own internal animation timing.

### Content
Each scene is a self-contained file in `src/scenes/`. Edit the text, data, or animations directly in each scene file:

- `Scene1Hook.tsx` — Opening hook text
- `Scene2Problem.tsx` — Slack mock, search mock, competitive split
- `Scene3Data.tsx` — Bar chart data and labels (update `BAR_DATA` array)
- `Scene4Fix.tsx` — Solution cards
- `Scene5BigPicture.tsx` — Three quick concept frames
- `Scene6CTA.tsx` — End card branding and CTA text

### Fonts
The video uses system fonts by default (`Inter`, `-apple-system`, `sans-serif`). To use a custom font:

1. Add the font file to `public/fonts/`
2. Register it in a `staticFile()` call or import via `@font-face` in a CSS file
3. Update the `FONTS` object in `src/utils.ts`

## Adding Music (Post-Production)

The video renders without audio. Add a background music track using any video editor (e.g., Premiere, Final Cut, DaVinci Resolve, or even Canva).

**Recommended music style:**
- Low-key ambient electronic
- No lyrics
- Subtle build from sparse (hook/problem) to resolved (fix/CTA)
- Keep volume low — music supports the visuals, doesn't compete

## Project Structure

```
customer-proof-video/
├── src/
│   ├── index.ts              # Remotion entry point
│   ├── Root.tsx               # Composition registration
│   ├── CustomerProofVideo.tsx # Main composition (scene sequencing)
│   ├── utils.ts               # Colors, fonts, animation helpers
│   └── scenes/
│       ├── Scene1Hook.tsx
│       ├── Scene2Problem.tsx
│       ├── Scene3Data.tsx
│       ├── Scene4Fix.tsx
│       ├── Scene5BigPicture.tsx
│       └── Scene6CTA.tsx
├── package.json
├── tsconfig.json
└── README.md
```

## Requirements

- Node.js 18+
- Chrome/Chromium (Remotion will download one if needed)
- ffmpeg (for MP4 rendering — Remotion handles this automatically)
