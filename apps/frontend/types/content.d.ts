import type { IconName, Tone } from "./ui";

export interface StoryQuestion {
  id: string;
  label: string;
  question: string;
  icon: IconName;
  tone: Tone;
}

export interface PipelineStep {
  title: string;
  tool: string;
  detail: string;
  icon: IconName;
}
