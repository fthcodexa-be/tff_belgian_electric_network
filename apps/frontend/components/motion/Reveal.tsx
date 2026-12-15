"use client";

import { useEffect, useRef, useState } from "react";

import type { RevealProps } from "@/types/ui";

export function Reveal({ children, order = 0, className = "" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`${visible ? "motion-safe:animate-rise" : "motion-safe:opacity-0"} ${className}`}
      style={{ animationDelay: `${order * 80}ms` }}
    >
      {children}
    </div>
  );
}
