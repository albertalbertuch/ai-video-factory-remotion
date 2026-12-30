
import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { Subtitles } from "./components/Subtitles";

export const Video: React.FC = () => {
  const frame = useCurrentFrame();

  const opacity = interpolate(
    frame,
    [0, 25],
    [0, 1],
    { extrapolateRight: "clamp" }
  );

  const scale = interpolate(
    frame,
    [0, 150],
    [0.8, 1],
    { extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(145deg, #101827, #164e63)",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial",
      }}
    >
      <div
        style={{
          color: "white",
          fontSize: 76,
          fontWeight: 900,
          opacity,
          transform: `scale(${scale})`,
          textAlign: "center",
        }}
      >
        AI VIDEO FACTORY
      </div>

      <div
        style={{
          position: "absolute",
          top: "58%",
          color: "#38BDF8",
          fontSize: 30,
          fontWeight: 700,
        }}
      >
        POWERED BY REMOTION
      </div>

      <Subtitles
        captions={[
          {
            text: "WELCOME TO AI VIDEO FACTORY",
            startFrame: 0,
            endFrame: 75,
          },
          {
            text: "CREATE VIDEOS AUTOMATICALLY",
            startFrame: 75,
            endFrame: 150,
          },
        ]}
      />
    </AbsoluteFill>
  );
};
