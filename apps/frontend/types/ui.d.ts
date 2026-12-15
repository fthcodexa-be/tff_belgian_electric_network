import type { ButtonHTMLAttributes, ReactNode } from "react";

export type IconName =
  | "bolt"
  | "moon"
  | "sun"
  | "house"
  | "thermometer"
  | "chart"
  | "trend"
  | "download"
  | "database"
  | "filter"
  | "table"
  | "plug"
  | "monitor"
  | "pause"
  | "play";

export type Tone = "light" | "forecast" | "calm" | "peak" | "night";

export interface IconProps {
  name: IconName;
  size?: number;
  label?: string;
  className?: string;
}

export interface CardProps {
  eyebrow?: ReactNode;
  title?: string;
  titleAs?: "h1" | "h2" | "h3";
  children: ReactNode;
  className?: string;
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "ghost";
  href?: string;
}

export interface SkeletonProps {
  className?: string;
}

export interface TooltipProps {
  label: string;
  children: ReactNode;
}

export interface PulseLineProps {
  paused?: boolean;
  className?: string;
}

export interface RevealProps {
  children: ReactNode;
  order?: number;
  className?: string;
}

export interface SectionHeadingProps {
  id: string;
  eyebrow: string;
  title: string;
  children?: ReactNode;
}
