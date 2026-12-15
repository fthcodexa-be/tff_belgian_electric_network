"use client";

import { useState } from "react";

import { PulseLine } from "@/components/motion/PulseLine";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { Skeleton } from "@/components/ui/Skeleton";
import { useInfos } from "@/hooks/useInfos";
import { splitTitle } from "@/lib/format";

const rise = (order: number) => ({ animationDelay: `${order * 120}ms` });

export function Hero() {
  const { data, isPending, error, refetch, isFetching } = useInfos();
  const [paused, setPaused] = useState(false);

  if (isPending) {
    return (
      <section className="flex flex-col gap-5 pt-8" aria-busy="true" aria-label="Chargement du projet">
        <Skeleton className="h-4 w-64" />
        <Skeleton className="h-20 w-full max-w-2xl" />
        <Skeleton className="h-7 w-full max-w-lg" />
        <div className="flex gap-3">
          <Skeleton className="h-11 w-40" />
          <Skeleton className="h-11 w-48" />
        </div>
        <Skeleton className="h-16 w-full" />
      </section>
    );
  }

  if (error) {
    return (
      <section className="pt-8">
        <Card title="L'API ne répond pas" titleAs="h1" className="max-w-xl">
          <p className="mb-4 text-muted">
            Le back-end FastAPI est-il lancé sur le port 8000 ? (<code className="font-mono">npm run dev:back</code>)
          </p>
          <Button onClick={() => refetch()} disabled={isFetching}>
            {isFetching ? "Nouvelle tentative…" : "Réessayer"}
          </Button>
        </Card>
      </section>
    );
  }

  const { main, sub } = splitTitle(data.title);

  return (
    <section aria-labelledby="hero-title" className="flex flex-col gap-6 pt-8">
      <p
        className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-light motion-safe:animate-rise"
        style={rise(0)}
      >
        <Icon name="bolt" size={16} />
        Réseau électrique belge · données Elia
      </p>

      <h1
        id="hero-title"
        className="max-w-4xl text-balance font-display text-[clamp(2.5rem,6vw,4.75rem)] font-bold leading-[1.05] tracking-tight motion-safe:animate-rise"
        style={rise(1)}
      >
        {main}
      </h1>

      {sub && (
        <p className="max-w-2xl text-xl text-muted motion-safe:animate-rise" style={rise(2)}>
          {sub}
        </p>
      )}

      <div className="flex flex-wrap gap-3 motion-safe:animate-rise" style={rise(3)}>
        <Button href="#questions">Les six questions</Button>
        <Button variant="ghost" href="#pipeline">
          Comment ça marche
        </Button>
      </div>

      <div className="mt-2 flex items-center gap-3">
        <PulseLine paused={paused} className="flex-1" />
        <Button
          variant="ghost"
          className="w-11 shrink-0 px-0"
          aria-pressed={paused}
          aria-label={paused ? "Relancer l'animation du pouls" : "Mettre l'animation du pouls en pause"}
          onClick={() => setPaused((value) => !value)}
        >
          <Icon name={paused ? "play" : "pause"} size={18} />
        </Button>
      </div>

      <p className="text-sm text-muted motion-safe:animate-rise" style={rise(4)}>
        Projet de fin de formation · par <span className="text-ink">{data.author}</span>
      </p>
    </section>
  );
}
