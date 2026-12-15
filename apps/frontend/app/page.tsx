import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { HeatmapTeaser } from "@/components/sections/HeatmapTeaser";
import { Hero } from "@/components/sections/Hero";
import { Pipeline } from "@/components/sections/Pipeline";
import { Questions } from "@/components/sections/Questions";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="contenu" className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-24 px-6 py-16 sm:px-10">
        <Hero />
        <Questions />
        <Pipeline />
        <HeatmapTeaser />
      </main>
      <SiteFooter />
    </>
  );
}
