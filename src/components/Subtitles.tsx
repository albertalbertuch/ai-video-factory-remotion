
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";

export type Caption = {
  text: string;
  startFrame: number;
  endFrame: number;
};

type SubtitlesProps = {
  captions: Caption[];
};

export const Subtitles: React.FC<SubtitlesProps> = ({
  captions,
}) => {
  const frame = useCurrentFrame();

  const activeCaption = captions.find(
    (caption) =>
      frame >= caption.startFrame &&
      frame < caption.endFrame
  );

  if (!activeCaption) return null;

  return (
    <AbsoluteFill
      style={{
        justifyContent: "flex-end",
        alignItems: "center",
        padding: "0 60px 260px",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          color: "#FFFFFF",
          fontSize: 64,
          fontWeight: 900,
          textAlign: "center",
          textTransform: "uppercase",
          textShadow: "0 4px 12px rgba(0,0,0,0.9)",
          backgroundColor: "rgba(0,0,0,0.65)",
          padding: "12px 24px",
          borderRadius: 12,
        }}
      >
        {activeCaption.text}
      </div>
    </AbsoluteFill>
  );
};
