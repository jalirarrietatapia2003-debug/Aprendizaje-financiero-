export type TabId = "explore" | "doubts" | "games" | "progress";

export type EntityCategory = "regulacion" | "valores" | "credito" | "prevision";

export type DoubtCategory = "proteccion" | "productos" | "laboral" | "economia";

export type GameModeId = "acronyms" | "cases" | "indicators";

export interface CheckQuestion {
  q: string;
  options: string[];
  answer: number;
  explanation: string;
}

export interface FinancialEntity {
  id: string;
  acronym: string;
  name: string;
  category: EntityCategory;
  shortDesc: string;
  supervisor: string;
  whatItDoes: string[];
  example: string;
  whatItDoesNot: string[];
  checks: CheckQuestion[];
}

export interface FinancialDoubt {
  id: string;
  cat: DoubtCategory;
  title: string;
  keywords: string[];
  directAnswer: string;
  example: string;
  entity: string;
  microCheck: CheckQuestion;
}

export interface GameQuestion {
  acronym?: string;
  prompt: string;
  options: string[];
  answer: number;
  explain: string;
}

export interface GameModeConfig {
  id: GameModeId;
  title: string;
  desc: string;
  roundSize: number;
  bank: GameQuestion[];
}

export interface EntityProgress {
  explored: boolean;
  readUnlocked: boolean;
  validated: boolean;
  attempts: number;
  firstTry: boolean;
}

export interface DoubtProgress {
  opened: boolean;
  validated: boolean;
  attempts: number;
  firstTry: boolean;
}

export interface GameProgress {
  played: number;
  bestPct: number;
  mastered: boolean;
  lastScore: string | null;
}

export interface AppState {
  userName: string;
  entities: Record<string, EntityProgress>;
  doubts: Record<string, DoubtProgress>;
  customQueries: string[];
  games: Record<GameModeId, GameProgress>;
  streak: number;
  totalCorrect: number;
  totalAttempts: number;
}

export interface ShuffledOption {
  text: string;
  isCorrect: boolean;
}

export interface ComputedStats {
  totalEntities: number;
  exploredEntities: number;
  validatedEntities: number;
  totalDoubts: number;
  validatedDoubts: number;
  masteredGames: number;
  masteryPct: number;
  precisionPct: number | null;
}
