export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-2 px-6 py-8 text-sm text-muted sm:flex-row sm:justify-between sm:px-10">
        <p>Projet de fin de formation Développeur IA · Technofutur</p>
        <p>
          Données :{" "}
          <a
            href="https://opendata.elia.be"
            className="text-forecast underline-offset-4 hover:underline"
            target="_blank"
            rel="noreferrer"
          >
            Elia Open Data
          </a>{" "}
          · Belgique, quarts d&apos;heure depuis 2015
        </p>
      </div>
    </footer>
  );
}
