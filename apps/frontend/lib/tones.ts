import type { Tone } from "@/types/ui";

export const TONE_TEXT: Record<Tone, string> = {
  light: "text-light",
  forecast: "text-forecast",
  calm: "text-calm",
  peak: "text-peak",
  night: "text-night",
};

export const TONE_HOVER_BORDER: Record<Tone, string> = {
  light: "hover:border-light/50",
  forecast: "hover:border-forecast/50",
  calm: "hover:border-calm/50",
  peak: "hover:border-peak/50",
  night: "hover:border-night/50",
};
