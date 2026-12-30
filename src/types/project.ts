
export type Caption = {
  text: string;
  startFrame: number;
  endFrame: number;
};

export type VideoScene = {
  id: string;
  durationInFrames: number;
  title: string;
  description?: string;
  backgroundColor?: string;
  imageSrc?: string;
};

export type VideoProject = {
  title: string;
  fps: number;
  width: number;
  height: number;
  voiceoverSrc?: string;
  scenes: VideoScene[];
  captions: Caption[];
};

export const getProjectDuration = (
  project: VideoProject
): number =>
  project.scenes.reduce(
    (total, scene) => total + scene.durationInFrames,
    0
  );
