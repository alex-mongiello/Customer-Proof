import { Composition, registerRoot } from "remotion";
import { CustomerProofVideo } from "./CustomerProofVideo";

const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="CustomerProofVideo"
        component={CustomerProofVideo}
        durationInFrames={1800}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};

registerRoot(RemotionRoot);
