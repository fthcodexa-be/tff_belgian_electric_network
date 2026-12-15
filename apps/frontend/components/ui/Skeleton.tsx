import type { SkeletonProps } from "@/types/ui";

export function Skeleton({ className = "" }: SkeletonProps) {
  return <span aria-hidden className={`skeleton block rounded-md motion-safe:animate-shimmer ${className}`} />;
}
