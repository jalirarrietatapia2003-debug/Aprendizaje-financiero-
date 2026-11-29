import { DOUBTS } from "../data/doubts";
import { ENTITIES } from "../data/entities";
import {
  AppState,
  ComputedStats,
  GameModeId,
  ShuffledOption,
} from "../types/finance";

export const STORAGE_KEY = "finance_colombia_v1";

export function createDefaultState(): AppState {
  return {
    userName: "",
    entities: {},
    doubts: {},
    customQueries: [],
    games: {
      acronyms: { played: 0, bestPct: 0, mastered: false, lastScore: null },
      cases: { played: 0, bestPct: 0, mastered: false, lastScore: null },
      indicators: { played: 0, bestPct: 0, mastered: false, lastScore: null },
    },
    streak: 0,
    totalCorrect: 0,
    totalAttempts: 0,
  };
}

export function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw) as Partial<AppState>;
    const def = createDefaultState();
    return {
      ...def,
      ...parsed,
      games: {
        ...def.games,
        ...(parsed.games || {}),
      },
    };
  } catch {
    return createDefaultState();
  }
}

export function persistState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Graceful fallback if storage quota/mode restricts writing
  }
}

export function computeStats(state: AppState): ComputedStats {
  const totalEntities = ENTITIES.length;
  const exploredEntities = ENTITIES.filter(
    (e) => state.entities[e.id]?.explored
  ).length;
  const validatedEntities = ENTITIES.filter(
    (e) => state.entities[e.id]?.validated
  ).length;

  const totalDoubts = DOUBTS.length;
  const validatedDoubts = DOUBTS.filter(
    (d) => state.doubts[d.id]?.validated
  ).length;

  const gameKeys: GameModeId[] = ["acronyms", "cases", "indicators"];
  const masteredGames = gameKeys.filter(
    (k) => state.games[k]?.mastered
  ).length;

  // Weighted Genuine Mastery: 50% Entities Validated, 20% Doubts Micro-checked, 30% Games Mastered (>=80%)
  const entScore = (validatedEntities / totalEntities) * 50;
  const doubtScore = (validatedDoubts / totalDoubts) * 20;
  const gameScore = (masteredGames / gameKeys.length) * 30;
  const masteryPct = Math.round(entScore + doubtScore + gameScore);

  const precisionPct =
    state.totalAttempts > 0
      ? Math.round((state.totalCorrect / state.totalAttempts) * 100)
      : null;

  return {
    totalEntities,
    exploredEntities,
    validatedEntities,
    totalDoubts,
    validatedDoubts,
    masteredGames,
    masteryPct,
    precisionPct,
  };
}

export function shuffleWithIndices(
  options: string[],
  correctIdx: number
): ShuffledOption[] {
  const tagged: ShuffledOption[] = options.map((text, idx) => ({
    text,
    isCorrect: idx === correctIdx,
  }));
  for (let i = tagged.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [tagged[i], tagged[j]] = [tagged[j], tagged[i]];
  }
  return tagged;
}

export function normalizeText(str: string): string {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ");
}
