import type { SectionHeadingProps } from "@/types/ui";

export function SectionHeading({ id, eyebrow, title, children }: SectionHeadingProps) {
  return (
    <div className="mb-8 flex max-w-2xl flex-col gap-3">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-light">{eyebrow}</p>
      <h2 id={id} className="font-display text-3xl font-bold tracking-tight sm:text-4xl">
        {title}
      </h2>
      {children && <p className="text-lg text-muted">{children}</p>}
    </div>
  );
}
