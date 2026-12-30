
import React from "react";
import { Composition } from "remotion";

import { ProjectVideo } from "./components/ProjectVideo";
import { sampleProject } from "./data/sampleProject";
import { getProjectDuration } from "./types/project";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="MainVideo"
      component={ProjectVideo}
      durationInFrames={getProjectDuration(sampleProject)}
      fps={sampleProject.fps}
      width={sampleProject.width}
      height={sampleProject.height}
      defaultProps={{
        project: sampleProject,
      }}
    />
  );
};
