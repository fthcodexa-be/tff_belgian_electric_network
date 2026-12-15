import type { CardProps } from "@/types/ui";

export function Card({ eyebrow, title, titleAs: Title = "h3", children, className = "" }: CardProps) {
  return (
    <section className={`glass rounded-card border p-6 ${className}`}>
      {eyebrow && <div className="mb-4">{eyebrow}</div>}
      {title && <Title className="mb-2 font-display text-xl font-medium">{title}</Title>}
      {children}
    </section>
  );
}
