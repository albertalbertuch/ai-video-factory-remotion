
import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

export const Video: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(
    frame,
    [0, 30],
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
        backgroundColor: "#101827",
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
          color: "#38BDF8",
          fontSize: 30,
          marginTop: 30,
        }}
      >
        Powered by Remotion
      </div>
    </AbsoluteFill>
  );
};
