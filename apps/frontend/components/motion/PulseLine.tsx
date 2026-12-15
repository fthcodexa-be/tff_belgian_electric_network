import type { PulseLineProps } from "@/types/ui";

const PULSE_PATH =
  "M0 40 H220 L232 40 L240 32 L248 40 L262 40 L270 52 L282 6 L296 64 L306 40 L322 40 L336 28 L352 40 H600";
export function PulseLine({ paused = false, className = "" }: PulseLineProps) {
  const playState = { animationPlayState: paused ? "paused" : "running" };

  return (
    <svg
      viewBox="0 0 600 70"
      preserveAspectRatio="none"
      className={`h-16 w-full overflow-visible ${className}`}
      aria-hidden
    >
      <path
        d={PULSE_PATH}
        pathLength={1}
        fill="none"
        stroke="var(--color-line)"
        strokeWidth={2}
        strokeDasharray="1"
        vectorEffect="non-scaling-stroke"
        className="motion-safe:animate-draw"
      />
      <path
        d={PULSE_PATH}
        pathLength={1}
        fill="none"
        stroke="var(--color-light)"
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeDasharray="0.12 2"
        vectorEffect="non-scaling-stroke"
        className="hidden drop-shadow-[0_0_6px_var(--color-light)] motion-safe:block motion-safe:animate-spark"
        style={playState}
      />
    </svg>
  );
}
