import { AbsoluteFill, Sequence } from "remotion";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2Problem } from "./scenes/Scene2Problem";
import { Scene3Data } from "./scenes/Scene3Data";
import { Scene4Fix } from "./scenes/Scene4Fix";
import { Scene5BigPicture } from "./scenes/Scene5BigPicture";
import { Scene6CTA } from "./scenes/Scene6CTA";

// 30fps × 60 seconds = 1800 frames total
// Scene timing (in frames at 30fps):
// Scene 1: Hook        0:00-0:05  = frames 0-149     (150 frames)
// Scene 2: Problem     0:05-0:18  = frames 150-539   (390 frames)
// Scene 3: Data        0:18-0:32  = frames 540-959   (420 frames)
// Scene 4: Fix         0:32-0:48  = frames 960-1439  (480 frames)
// Scene 5: Big Picture 0:48-0:55  = frames 1440-1649 (210 frames)
// Scene 6: CTA         0:55-1:00  = frames 1650-1799 (150 frames)

export const CustomerProofVideo: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0a0a0f" }}>
      <Sequence from={0} durationInFrames={150}>
        <Scene1Hook />
      </Sequence>

      <Sequence from={150} durationInFrames={390}>
        <Scene2Problem />
      </Sequence>

      <Sequence from={540} durationInFrames={420}>
        <Scene3Data />
      </Sequence>

      <Sequence from={960} durationInFrames={480}>
        <Scene4Fix />
      </Sequence>

      <Sequence from={1440} durationInFrames={210}>
        <Scene5BigPicture />
      </Sequence>

      <Sequence from={1650} durationInFrames={150}>
        <Scene6CTA />
      </Sequence>
    </AbsoluteFill>
  );
};
