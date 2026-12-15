import { Reveal } from "@/components/motion/Reveal";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";

export function HeatmapTeaser() {
  return (
    <section id="heatmap" aria-labelledby="heatmap-title" className="scroll-mt-24">
      <Reveal>
        <Card className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <span className="grid size-12 shrink-0 place-items-center rounded-full bg-surface-2 text-night">
            <Icon name="moon" />
          </span>
          <div>
            <h2 id="heatmap-title" className="mb-1 font-display text-xl font-medium">
              La heatmap du pays arrive bientôt
            </h2>
            <p className="text-muted">
              Chaque jour de l&apos;année, chaque quart d&apos;heure : une fenêtre qui s&apos;allume. Elle sera branchée
              sur la route <code className="font-mono text-ink">GET /days</code>.
            </p>
          </div>
        </Card>
      </Reveal>
    </section>
  );
}
