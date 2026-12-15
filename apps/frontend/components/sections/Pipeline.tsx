import { Reveal } from "@/components/motion/Reveal";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PIPELINE_STEPS } from "@/lib/content";

export function Pipeline() {
  return (
    <section id="pipeline" aria-labelledby="pipeline-title" className="scroll-mt-24">
      <Reveal>
        <SectionHeading id="pipeline-title" eyebrow="Comment ça marche" title="Du réseau à l'écran">
          Peu de machine learning : surtout de la qualité de données, de la statistique simple et une API propre.
        </SectionHeading>
      </Reveal>

      <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-6 lg:gap-4">
        {PIPELINE_STEPS.map((step, index) => (
          <li key={step.title} className="relative">
            {index < PIPELINE_STEPS.length - 1 && (
              <span
                aria-hidden
                className="absolute top-6 left-14 hidden h-px w-[calc(100%-2.5rem)] bg-linear-to-r from-light/60 to-line lg:block"
              />
            )}
            <Reveal order={index} className="flex flex-col gap-3">
              <span className="glass relative z-10 grid size-12 place-items-center rounded-full border text-light">
                <Icon name={step.icon} />
              </span>
              <div>
                <h3 className="font-display text-lg font-medium">{step.title}</h3>
                <p className="font-mono text-sm text-light">{step.tool}</p>
              </div>
              <p className="text-sm text-muted">{step.detail}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
