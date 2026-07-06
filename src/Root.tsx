import { Composition } from "remotion";
import { PrismaticIntro } from "./PrismaticIntro";
import { MarketingVideo } from "./MarketingVideo";
import { InstaReelAd } from "./InstaReelAd";

// Register every video ("Composition") here. Each one shows up in the
// Remotion Studio sidebar and can be rendered by its `id`.
export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="PrismaticIntro"
        component={PrismaticIntro}
        durationInFrames={150} // 5 seconds at 30fps
        fps={30}
        width={1920}
        height={1080}
        defaultProps={{
          title: "PrismaticWorks",
          tagline: "Where Ideas Take Form",
        }}
      />
      <Composition
        id="MarketingVideo"
        component={MarketingVideo}
        durationInFrames={540} // 18 seconds at 30fps
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="InstaReelAd"
        component={InstaReelAd}
        durationInFrames={450} // 15 seconds at 30fps
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
