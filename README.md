# « Le pouls d'un pays » : nos journées vues par le réseau électrique.

→ Ingestion API Elia + météo IRM (httpx)  
→ MongoDB (brut)  
→ Nettoyage Pandas (changement d'heure, trous, doublons, mesure/prévision)  
→ Variables (calendrier, jours fériés, vacances, température)  
→ PostgreSQL (jours types, écarts, jours remarquables, talon nocturne)  
→ FastAPI + Pydantic (DTO)  
→ Next.js + TanStack Query (heatmap du pays, courbe du jour, épilogue bâtiment)  


## Sources de données (API appelées par le back-end)

| Source | Adresse | Statut |
|---|---|---|
| Elia, charge totale belge (`ods001`), requêtes ponctuelles | `https://opendata.elia.be/api/explore/v2.1/catalog/datasets/ods001/records` | Testée, sans clé |
| Elia, export en masse (historique) | `https://opendata.elia.be/api/explore/v2.1/catalog/datasets/ods001/exports/csv` (ou `parquet`, `json`) | À tester (limites) |
| Elia, portail et licence | `https://opendata.elia.be` et `https://www.elia.be/en/grid-data/elia-open-data-license` | À relire avant usage |
| Météo IRM | À confirmer (accès aux températures pas encore testé) | À vérifier |
| Jours fériés et calendriers scolaires | À confirmer (FWB et Flandre) | À vérifier |

Exemple testé : `https://opendata.elia.be/api/explore/v2.1/catalog/datasets/ods001/records?limit=3&order_by=datetime%20desc`

## API du projet (FastAPI, prévue)

Adresse de développement : `http://localhost:8000`

`GET /days` · `GET /days/{date}` · `GET /profiles` · `GET /events` · `GET /night`
