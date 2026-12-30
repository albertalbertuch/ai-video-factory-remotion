
import React from "react";
import {
  AbsoluteFill,
  Audio,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";

import type {
  VideoProject,
  VideoScene,
} from "../types/project";

import { Subtitles } from "./Subtitles";

type ProjectVideoProps = {
  project: VideoProject;
};

const Scene: React.FC<{ scene: VideoScene }> = ({
  scene,
}) => {
  const frame = useCurrentFrame();

  const scale = interpolate(
    frame,
    [0, scene.durationInFrames],
    [1, 1.08],
    { extrapolateRight: "clamp" }
  );

  const opacity = interpolate(
    frame,
    [0, 15],
    [0, 1],
    { extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: scene.backgroundColor ?? "#101827",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial",
      }}
    >
      {scene.imageSrc ? (
        <Img
          src={staticFile(scene.imageSrc)}
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${scale})`,
          }}
        />
      ) : null}

      <AbsoluteFill
        style={{
          backgroundColor: scene.imageSrc
            ? "rgba(0,0,0,0.35)"
            : "transparent",
        }}
      />

      <div
        style={{
          opacity,
          padding: 60,
          textAlign: "center",
          transform: `scale(${interpolate(
            frame,
            [0, scene.durationInFrames],
            [0.94, 1],
            { extrapolateRight: "clamp" }
          )})`,
        }}
      >
        <div
          style={{
            color: "white",
            fontSize: 76,
            fontWeight: 900,
          }}
        >
          {scene.title}
        </div>

        {scene.description ? (
          <div
            style={{
              color: "#dbeafe",
              fontSize: 32,
              marginTop: 28,
            }}
          >
            {scene.description}
          </div>
        ) : null}
      </div>
    </AbsoluteFill>
  );
};

export const ProjectVideo: React.FC<ProjectVideoProps> = ({
  project,
}) => {
  let nextFrom = 0;

  const sequences = project.scenes.map((scene) => {
    const from = nextFrom;
    nextFrom += scene.durationInFrames;

    return (
      <Sequence
        key={scene.id}
        from={from}
        durationInFrames={scene.durationInFrames}
      >
        <Scene scene={scene} />
      </Sequence>
    );
  });

  return (
    <AbsoluteFill>
      {sequences}

      {project.voiceoverSrc ? (
        <Audio src={staticFile(project.voiceoverSrc)} />
      ) : null}

      <Subtitles captions={project.captions} />
    </AbsoluteFill>
  );
};
