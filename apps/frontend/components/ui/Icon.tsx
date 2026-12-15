import type { IconName, IconProps } from "@/types/ui";

const PATHS: Record<IconName, string> = {
  bolt: "M13 2 4 14h7l-1 8 9-12h-7l1-8z",
  moon: "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z",
  sun: "M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4",
  house: "M3 10.5 12 3l9 7.5M5 9.5V21h14V9.5M10 21v-6h4v6",
  thermometer: "M14 14.8V4a2 2 0 1 0-4 0v10.8a4 4 0 1 0 4 0z",
  chart: "M4 20V10M10 20V4M16 20v-8M2 20h20",
  trend: "M3 17l6-6 4 4 8-8M15 7h6v6",
  download: "M12 3v12M7 10l5 5 5-5M5 21h14",
  database: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3zM4 6v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  filter: "M3 5h18l-7 8v6l-4 2v-8L3 5z",
  table: "M3 5h18v14H3zM3 10h18M9 10v9",
  plug: "M9 2v6M15 2v6M6 8h12v4a6 6 0 0 1-12 0V8zM12 18v4",
  monitor: "M3 4h18v12H3zM8 20h8M12 16v4",
  pause: "M8 5v14M16 5v14",
  play: "M7 4l13 8-13 8z",
};

export function Icon({ name, size = 20, label, className = "" }: IconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      <path d={PATHS[name]} />
    </svg>
  );
}
