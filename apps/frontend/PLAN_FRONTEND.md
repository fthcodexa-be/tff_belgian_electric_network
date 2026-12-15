# Front-end : charte graphique et plan

> Périmètre : `apps/frontend` uniquement (Next.js 16 + TanStack Query + Tailwind 4).
> Les étapes suivent les dates de `ROADMAP.md`.

## 1. Concept

**« Le pays, la nuit, vu par ses ampoules ».** Chaque quart d'heure de consommation est une fenêtre qui s'allume. La consommation est de la **lumière** (ambre chaud) sur un fond de **nuit** (bleu très sombre). Le « pouls » du titre devient une ligne d'électrocardiogramme qui bat en tête de page.

Trois idées guident tout le reste :

- **La lumière = la donnée.** Seules les données vivantes brillent. Le décor reste sobre.
- **Le mouvement a un sens.** Une animation montre que quelque chose s'allume, se calcule ou change, jamais pour décorer.
- **Lisible d'abord.** Contrastes AA minimum, chiffres alignés, la couleur n'est jamais la seule information.

## 2. Couleurs

Thème sombre par défaut. Les valeurs vont dans `app/globals.css` (bloc `@theme`), jamais en dur dans les composants.

| Token (classe Tailwind : `bg-canvas`, `text-ink`…) | Valeur | Rôle | Contraste sur `canvas` |
|---|---|---|---|
| `--color-canvas` | `#0B1020` | Fond « nuit » | — |
| `--color-surface` | `#141B2E` | Cartes, panneaux | — |
| `--color-surface-2` | `#1B2440` | Survol, cellules vides | — |
| `--color-line` | `#2A3556` | Bordures fines | — |
| `--color-ink` | `#F1F5FB` | Texte principal | 17,3 : 1 |
| `--color-muted` | `#94A3B8` | Texte secondaire | 7,4 : 1 |
| `--color-light` | `#FFB020` | **Consommation réelle** (la lumière), accent principal | 10,4 : 1 |
| `--color-forecast` | `#38BDF8` | **Prévision Elia**, liens, focus (renommé : `current` entrait en conflit avec la classe Tailwind `text-current`) | 8,8 : 1 |
| `--color-calm` | `#34D399` | Sous la normale, économie | 9,8 : 1 |
| `--color-peak` | `#FB7A3C` | Au-dessus de la normale, pic, jour remarquable | 7,2 : 1 |
| `--color-night` | `#A78BFA` | Talon nocturne, « quand le pays dort » | 7,0 : 1 |

Texte posé sur l'ambre : `#0B1020` (10,4 : 1).

**Échelles pour les graphiques**

- *Heatmap (intensité, séquentielle)* : `#18213A` → `#3B3357` → `#8A4B4A` → `#E08A2E` → `#FFD27A`. Du noir à la lumière, la luminosité monte à chaque cran, donc l'échelle reste lisible en niveaux de gris.
- *Écarts au jour type (divergente)* : `#38BDF8` (sous) ← `#2A3556` (normal) → `#FB7A3C` (au-dessus). Le couple bleu/orange reste distinguable pour les daltoniens.
- Toujours une légende et une infobulle avec la valeur en MW ou en %.

**Thème clair « projecteur »** (étape 4) : un projecteur délave les fonds sombres. Prévoir un thème clair à tester sur le vrai matériel avant la soutenance.

## 3. Typographie

Les trois polices viennent de Google Fonts via `next/font/google` (auto-hébergées au build, aucune requête externe au chargement).

| Usage | Police | Graisses | Pourquoi |
|---|---|---|---|
| Titres | **Space Grotesk** | 500, 700 | Géométrique et technique, une touche « ingénieur » |
| Texte | **DM Sans** | 400, 500 | Très lisible en petite taille, neutre |
| Chiffres, heures, MW | **JetBrains Mono** | 500 | Chiffres à chasse fixe : les valeurs restent alignées et ne « sautent » pas pendant un compteur animé |

Échelle (px) : 12 · 14 · 16 (texte) · 20 · 24 · 32 · 48, et un titre d'accueil en `clamp(2.5rem, 6vw, 4.5rem)`. Interligne 1,5 pour le texte, 1,1 pour les grands titres.

## 4. Style

- **« Dark data » à lueur mesurée** : surfaces sombres, bordures de 1 px, une lueur (`box-shadow` ambre) uniquement sur les données vivantes, comme le point « maintenant ».
- Grille de 8 px. Rayons : 12 px pour les cartes, 8 px pour les contrôles, cellules de heatmap à 2 px.
- Icônes en SVG fait-maison (éclair, lune, soleil, maison, thermomètre). Pas d'emoji.
- Mise en page : un en-tête avec le pouls, puis une grande zone de visualisation. Le chiffre clé est toujours visible en haut à gauche de chaque vue.

## 5. Animations

**Règles**

- Micro-interactions (survol, clic) : 150 à 200 ms. Entrées et dessins : 400 à 700 ms. Courbe `ease-out` pour entrer, `ease-in` pour sortir.
- On anime `transform` et `opacity`, pas `width`/`height` (fluidité).
- `prefers-reduced-motion` : tout est remplacé par un simple fondu, et le pouls s'arrête.

**Animations signatures**

1. **Le pouls** (`PulseLine`) : une ligne d'électrocardiogramme en SVG se dessine sous le titre (`stroke-dashoffset`), puis un battement lent toutes les 1,2 s environ.
2. **L'allumage de la heatmap** : les cellules apparaissent colonne par colonne, comme des fenêtres qui s'allument dans la nuit.
3. **Les compteurs** (`CountUp`) : les MW et les % montent jusqu'à leur valeur à l'arrivée sur une vue.
4. **La courbe du jour** : le tracé se dessine de gauche à droite, puis le point « maintenant » pulse.
5. **Les transitions entre vues** : un fondu et un léger glissement entre la heatmap et la fiche d'un jour.

**Outils** : CSS et Web Animations API d'abord, sans dépendance. Motion (motion.dev) seulement si la chorégraphie devient trop lourde, à décider à l'étape 3.

## 6. Architecture

```text
frontend/
├── app/
│   ├── layout.tsx         → polices, Providers, métadonnées
│   ├── providers.tsx      → QueryClientProvider
│   ├── page.tsx           → accueil (heatmap du pays)
│   └── globals.css        → tokens de la charte (@theme)
├── components/
│   ├── layout/            → SiteHeader (collant, verre), SiteFooter
│   ├── sections/          → Hero, Questions, Pipeline, HeatmapTeaser
│   ├── ui/                → Card, Button, Skeleton, Tooltip, Icon, SectionHeading
│   ├── charts/            → Heatmap, DayCurve, ProfileChart, Sparkline (SVG maison)
│   └── motion/            → PulseLine, Reveal, CountUp
├── hooks/                 → useInfos, useDays, useDay, useProfiles, useNight
├── lib/
│   ├── api.ts             → apiFetch<T>() : un seul point d'appel à l'API
│   ├── content.ts         → textes fixes : questions du fil rouge, étapes du pipeline
│   ├── format.ts          → splitTitle()
│   └── tones.ts           → classes Tailwind par couleur de sens
└── types/
    ├── api.d.ts           → DTO renvoyés par FastAPI
    ├── content.d.ts       → StoryQuestion, PipelineStep
    └── ui.d.ts            → props des composants
```

Les appels passent par `/api/...` : `next.config.ts` redirige vers FastAPI (`http://127.0.0.1:8000`). Le navigateur ne voit qu'une seule origine, donc il n'y a pas de configuration CORS à faire côté back pendant le développement.

Un hook par route de l'API, qui renvoie toujours `{ data, isPending, error }` de TanStack Query. Les composants de graphique ne font jamais d'appel réseau : ils reçoivent des données en paramètres et sont réutilisables (épilogue bâtiment compris).

## 7. Recommandations du skill ui-ux-pro-max

Design system généré avec « energy data storytelling dashboard dark » (variance 6, mouvement 6, densité 5).

**Appliqué**

- Structure « Real-Time / Operations Landing » : en-tête collant avec appel à l'action, hero, contenu, « comment ça marche ».
- Surfaces « verre » discrètes (utilitaire `glass`) et fond nuit éclairé par deux halos.
- Apparition en cascade au défilement (300 à 600 ms), sans rebond sur les éléments de données.
- Bouton pause sur l'animation en boucle du pouls (`auto-rotation-controls`).
- Lien « Aller au contenu », titres h1 → h2 → h3 dans l'ordre, curseur main, cibles de 44 px, boutons désactivés à 45 %.
- Polices via `next/font` (aucune requête externe), chiffres à chasse fixe.
- Heatmap : légende chiffrée obligatoire, valeurs au focus clavier, tableau de repli accessible (à faire à l'étape 2).
- Ne qualifier une donnée de « en direct » que si elle l'est vraiment, avec son heure de mise à jour.

**Écarté, et pourquoi**

- Palette « Smart Home / IoT » (ardoise et vert de statut) : trop générique, elle effaçait l'idée « la consommation est de la lumière ».
- Polices Fira Code (titres) et Fira Sans : pensées pour un tableau de bord technique ; des titres en monospace se lisent moins bien dans un site qui raconte une histoire.
- GSAP pour les cascades : CSS et `IntersectionObserver` suffisent, sans dépendance.

## 8. Plan par étapes

### Étape 0 — Branchement à l'API (15 → 20 déc.)

- [x] Proxy `/api` → FastAPI dans `next.config.ts`
- [x] `Providers` (TanStack Query) dans `app/providers.tsx`
- [x] `types/api.d.ts` : `MainInfos`
- [x] `lib/api.ts` : `apiFetch<T>()`
- [x] `hooks/useInfos.ts` : route `/`, ne garde que le titre et l'auteur
- [x] `components/ProjectInfos.tsx` affiché sur l'accueil, avec chargement et erreur
- [x] Installer TanStack Query
- [x] Tester avec `npm run dev`

**Fait quand :** le titre et l'auteur venant de FastAPI s'affichent sur `localhost:3000`.

### Étape 1 — Charte en place (21 déc. → 3 janv.)

- [x] Tokens de couleurs, échelle de heatmap, animations et polices dans `globals.css` et `layout.tsx`
- [x] Composants `ui/` de base : `Card`, `Button`, `Skeleton`, `Tooltip`, `Icon` (types dans `types/ui.d.ts`)
- [x] `PulseLine` dans l'en-tête, avec `prefers-reduced-motion`
- [x] En-tête : apparition en cascade, squelettes au chargement, carte d'erreur avec « Réessayer »
- [x] Accueil refait avec le skill : en-tête collant, hero, six questions, pipeline, emplacement de la heatmap, pied de page
- [ ] Maquettes des 3 écrans (heatmap, fiche d'un jour, épilogue)

**Fait quand :** l'accueil a son en-tête animé et tous les états (chargement, erreur, vide) existent.

### Étape 2 — Heatmap (4 → 24 janv., tranche verticale)

- [ ] `useDays(year)` sur `GET /days?year=` et son type dans `api.d.ts`
- [ ] `Heatmap` en SVG : 365 jours × 96 quarts d'heure (ou 24 heures), échelle séquentielle, légende, infobulle
- [ ] Animation d'allumage

**Fait quand :** une année réelle s'affiche, venant de PostgreSQL. Dépend de la tranche verticale du back.

### Étape 3 — Les vues du récit (22 févr. → 7 mars)

- [ ] Clic sur un jour → fiche du jour : `DayCurve` (réel, jour type, prévision), météo, événement
- [ ] Vue « Quand le pays dort » (talon nocturne, couleur `night`)
- [ ] Comparateur de profils (`ProfileChart`)
- [ ] `CountUp`, dessin des courbes, transitions entre vues
- [ ] Décision Motion : oui ou non

**Fait quand :** les questions 1 à 5 du fil rouge ont chacune leur écran.

### Étape 4 — Finitions (8 → 21 mars)

- [ ] Épilogue bâtiment (optionnel), en réutilisant `Heatmap` et `DayCurve`
- [ ] Thème clair « projecteur », testé sur le vrai matériel
- [ ] Mobile, clavier, lecteur d'écran, `prefers-reduced-motion`
- [ ] Contrôle avec le skill `ui-ux-pro-max` (liste de vérification avant livraison)

## 9. Liste de vérification (à chaque écran)

- [ ] Contraste du texte ≥ 4,5 : 1
- [ ] Focus visible au clavier, cibles de 44 × 44 px minimum
- [ ] La couleur n'est jamais la seule information (légende, valeurs)
- [ ] Place réservée pendant le chargement (pas de saut de mise en page)
- [ ] Animations désactivées avec `prefers-reduced-motion`
- [ ] Aucune couleur en dur dans les composants : uniquement des tokens
