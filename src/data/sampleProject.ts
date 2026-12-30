
import type { VideoProject } from "../types/project";

export const sampleProject: VideoProject = {
  title: "AI Video Factory Demo",
  fps: 30,
  width: 1080,
  height: 1920,

  // Add an audio file to public/audio/
  // and set this to "audio/voiceover.mp3".
  voiceoverSrc: undefined,

  scenes: [
    {
      id: "intro",
      durationInFrames: 150,
      title: "AI VIDEO FACTORY",
      description:
        "Turn your script, voiceover and images into a video.",
      backgroundColor: "#101827",
    },
    {
      id: "workflow",
      durationInFrames: 150,
      title: "YOUR MATERIALS. ONE VIDEO.",
      description:
        "Import audio, images and a script.",
      backgroundColor: "#164e63",
    },
  ],

  captions: [
    {
      text: "WELCOME TO AI VIDEO FACTORY",
      startFrame: 0,
      endFrame: 75,
    },
    {
      text: "IMPORT YOUR MATERIALS",
      startFrame: 75,
      endFrame: 150,
    },
    {
      text: "LET THE VIDEO ENGINE DO THE REST",
      startFrame: 150,
      endFrame: 300,
    },
  ],
};
