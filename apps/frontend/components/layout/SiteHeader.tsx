import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

const LINKS = [
  { href: "#questions", label: "Les questions" },
  { href: "#pipeline", label: "Comment ça marche" },
];

export function SiteHeader() {
  return (
    <header className="glass sticky top-0 z-20 border-b">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-6 sm:px-10">
        <a href="#contenu" className="flex items-center gap-2 font-display font-bold">
          <Icon name="bolt" className="text-light" />
          Le pouls d&apos;un pays
        </a>

        <nav aria-label="Navigation principale" className="flex items-center gap-6">
          <ul className="hidden items-center gap-6 text-sm text-muted md:flex">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="transition-colors duration-200 hover:text-ink">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Button variant="ghost" href="#heatmap" className="text-sm">
            La heatmap
          </Button>
        </nav>
      </div>
    </header>
  );
}
