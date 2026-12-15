import type { PipelineStep, StoryQuestion } from "@/types/content";

export const STORY_QUESTIONS: StoryQuestion[] = [
  {
    id: "normal",
    label: "Le jour type",
    question: "À quoi ressemble une journée « normale » en Belgique, selon la saison et le jour de la semaine ?",
    icon: "sun",
    tone: "light",
  },
  {
    id: "remarkable",
    label: "Les jours remarquables",
    question: "Quels jours s'écartent de la normale, et que racontent-ils : Noël, confinement, canicule, match ?",
    icon: "chart",
    tone: "peak",
  },
  {
    id: "night",
    label: "Quand le pays dort",
    question: "Quand la Belgique dort-elle vraiment, et son sommeil change-t-il avec les années ?",
    icon: "moon",
    tone: "night",
  },
  {
    id: "weather",
    label: "La part de la météo",
    question: "La température explique-t-elle l'écart, ou reste-t-il une part d'humain ?",
    icon: "thermometer",
    tone: "forecast",
  },
  {
    id: "forecast",
    label: "Les prévisions",
    question: "Les prévisions d'Elia se trompent-elles, et quand ?",
    icon: "trend",
    tone: "forecast",
  },
  {
    id: "building",
    label: "Épilogue : un bâtiment",
    question: "Et dans un seul bâtiment, où va l'énergie quand personne n'est là ?",
    icon: "house",
    tone: "calm",
  },
];

export const PIPELINE_STEPS: PipelineStep[] = [
  { title: "Collecter", tool: "httpx", detail: "API Elia, un relevé tous les quarts d'heure depuis 2015", icon: "download" },
  { title: "Stocker le brut", tool: "MongoDB", detail: "Les données telles qu'elles arrivent, sans perte", icon: "database" },
  { title: "Nettoyer", tool: "pandas", detail: "Changement d'heure, trous, doublons, mesure et prévision", icon: "filter" },
  { title: "Calculer", tool: "PostgreSQL", detail: "Jours types, écarts, jours remarquables, talon nocturne", icon: "table" },
  { title: "Exposer", tool: "FastAPI", detail: "Des DTO propres et validés par Pydantic", icon: "plug" },
  { title: "Raconter", tool: "Next.js", detail: "Heatmap, courbes et animations : vous êtes ici", icon: "monitor" },
];
