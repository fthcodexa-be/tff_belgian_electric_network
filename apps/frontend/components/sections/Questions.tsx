import { Reveal } from "@/components/motion/Reveal";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { STORY_QUESTIONS } from "@/lib/content";
import { TONE_HOVER_BORDER, TONE_TEXT } from "@/lib/tones";

export function Questions() {
  return (
    <section id="questions" aria-labelledby="questions-title" className="scroll-mt-24">
      <Reveal>
        <SectionHeading id="questions-title" eyebrow="Le fil rouge" title="Six questions posées au réseau">
          Chaque écran de l&apos;application répond à l&apos;une d&apos;elles, à partir des données réelles d&apos;Elia.
        </SectionHeading>
      </Reveal>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {STORY_QUESTIONS.map((item, index) => (
          <li key={item.id}>
            <Reveal order={index} className="h-full">
              <Card
                title={item.label}
                className={`h-full transition duration-200 motion-safe:hover:-translate-y-1 ${TONE_HOVER_BORDER[item.tone]}`}
                eyebrow={
                  <div className="flex items-center justify-between">
                    <span className={`rounded-lg bg-surface-2 p-2 ${TONE_TEXT[item.tone]}`}>
                      <Icon name={item.icon} />
                    </span>
                    <span className="font-mono text-xs text-muted">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                }
              >
                <p className="text-muted">{item.question}</p>
              </Card>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
