
import React from "react";
import { Audio as RemotionAudio } from "remotion";

type AudioProps = {
  src: string;
  volume?: number;
};

export const Voiceover: React.FC<AudioProps> = ({
  src,
  volume = 1,
}) => {
  return (
    <RemotionAudio
      src={src}
      volume={volume}
    />
  );
};
