import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { DoubtsSection } from "./components/DoubtsSection";
import { EntityModal } from "./components/EntityModal";
import { ExplorerSection } from "./components/ExplorerSection";
import { GamesSection } from "./components/GamesSection";
import { GenuineProgressBar } from "./components/GenuineProgressBar";
import { Header } from "./components/Header";
import { PrintReport } from "./components/PrintReport";
import { ProgressSection } from "./components/ProgressSection";
import { ResetModal } from "./components/ResetModal";
import { ENTITIES } from "./data/entities";
import { AppState, FinancialEntity, GameModeId, TabId } from "./types/finance";
import {
  computeStats,
  createDefaultState,
  loadState,
  persistState,
} from "./utils/storage";

export default function App() {
  const [state, setState] = useState<AppState>(() => loadState());
  const [activeTab, setActiveTab] = useState<TabId>("explore");
  const [selectedEntityId, setSelectedEntityId] = useState<string | null>(null);
  const [resetOpen, setResetOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    persistState(state);
  }, [state]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  }, []);

  const stats = useMemo(() => computeStats(state), [state]);

  const selectedEntity = useMemo(
    () => ENTITIES.find((e) => e.id === selectedEntityId) || null,
    [selectedEntityId]
  );

  // Handlers for Entities Explorer
  const handleOpenEntity = useCallback((entity: FinancialEntity) => {
    setState((prev) => {
      const existing = prev.entities[entity.id];
      return {
        ...prev,
        entities: {
          ...prev.entities,
          [entity.id]: existing
            ? { ...existing, explored: true }
            : {
                explored: true,
                readUnlocked: false,
                validated: false,
                attempts: 0,
                firstTry: true,
              },
        },
      };
    });
    setSelectedEntityId(entity.id);
  }, []);

  const handleUnlockRead = useCallback((entityId: string) => {
    setState((prev) => {
      const existing = prev.entities[entityId] || {
        explored: true,
        readUnlocked: false,
        validated: false,
        attempts: 0,
        firstTry: true,
      };
      if (existing.readUnlocked) return prev;
      return {
        ...prev,
        entities: {
          ...prev.entities,
          [entityId]: { ...existing, readUnlocked: true },
        },
      };
    });
  }, []);

  const handleEntityAttempt = useCallback(
    (entityId: string, isCorrect: boolean, isFinalQuestion: boolean) => {
      const ent = ENTITIES.find((e) => e.id === entityId);
      setState((prev) => {
        const existing = prev.entities[entityId] || {
          explored: true,
          readUnlocked: true,
          validated: false,
          attempts: 0,
          firstTry: true,
        };

        return {
          ...prev,
          totalAttempts: prev.totalAttempts + 1,
          totalCorrect: isCorrect ? prev.totalCorrect + 1 : prev.totalCorrect,
          streak: isCorrect ? prev.streak + 1 : 0,
          entities: {
            ...prev.entities,
            [entityId]: {
              ...existing,
              attempts: existing.attempts + 1,
              firstTry: isCorrect ? existing.firstTry : false,
              validated:
                existing.validated || (isCorrect && isFinalQuestion),
            },
          },
        };
      });

      if (isCorrect && isFinalQuestion && ent) {
        showToast(`¡${ent.acronym} validado genuinamente!`);
      }
    },
    [showToast]
  );

  // Handlers for Doubts
  const handleOpenDoubt = useCallback((doubtId: string) => {
    setState((prev) => {
      if (prev.doubts[doubtId]) return prev;
      return {
        ...prev,
        doubts: {
          ...prev.doubts,
          [doubtId]: {
            opened: true,
            validated: false,
            attempts: 0,
            firstTry: true,
          },
        },
      };
    });
  }, []);

  const handleRecordQuery = useCallback((title: string) => {
    setState((prev) => {
      if (prev.customQueries.includes(title)) return prev;
      const updated = [title, ...prev.customQueries].slice(0, 8);
      return { ...prev, customQueries: updated };
    });
  }, []);

  const handleDoubtMicroCheck = useCallback(
    (doubtId: string, isCorrect: boolean) => {
      setState((prev) => {
        const existing = prev.doubts[doubtId] || {
          opened: true,
          validated: false,
          attempts: 0,
          firstTry: true,
        };
        return {
          ...prev,
          totalAttempts: prev.totalAttempts + 1,
          totalCorrect: isCorrect ? prev.totalCorrect + 1 : prev.totalCorrect,
          streak: isCorrect ? prev.streak + 1 : 0,
          doubts: {
            ...prev.doubts,
            [doubtId]: {
              ...existing,
              attempts: existing.attempts + 1,
              firstTry: isCorrect ? existing.firstTry : false,
              validated: existing.validated || isCorrect,
            },
          },
        };
      });
      if (isCorrect) {
        showToast("¡Duda aclarada y comprobada!");
      }
    },
    [showToast]
  );

  // Handlers for Games
  const handleRecordGameAnswer = useCallback((isCorrect: boolean) => {
    setState((prev) => ({
      ...prev,
      totalAttempts: prev.totalAttempts + 1,
      totalCorrect: isCorrect ? prev.totalCorrect + 1 : prev.totalCorrect,
      streak: isCorrect ? prev.streak + 1 : 0,
    }));
  }, []);

  const handleCompleteGame = useCallback(
    (modeId: GameModeId, score: number, total: number) => {
      const pct = Math.round((score / total) * 100);
      const passed = pct >= 80;
      setState((prev) => {
        const cur = prev.games[modeId];
        return {
          ...prev,
          games: {
            ...prev.games,
            [modeId]: {
              played: cur.played + 1,
              bestPct: Math.max(cur.bestPct, pct),
              mastered: cur.mastered || passed,
              lastScore: `${score}/${total} (${pct}%)`,
            },
          },
        };
      });
      if (passed) {
        showToast("¡Modo de juego dominado con éxito!");
      }
    },
    [showToast]
  );

  // Progress & PDF handlers
  const handleSaveName = useCallback(
    (name: string) => {
      setState((prev) => ({ ...prev, userName: name }));
      showToast("Nombre guardado para tu reporte PDF");
    },
    [showToast]
  );

  const handleExportPdf = useCallback(() => {
    showToast('En el diálogo que se abre, selecciona "Guardar como PDF".');
    window.setTimeout(() => {
      window.print();
    }, 150);
  }, [showToast]);

  const handleConfirmReset = useCallback(() => {
    setState(createDefaultState());
    setResetOpen(false);
    showToast("Progreso reiniciado desde cero");
  }, [showToast]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <Header
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        onExportPdf={handleExportPdf}
      />

      <GenuineProgressBar stats={stats} streak={state.streak} />

      <main className="no-print mx-auto max-w-6xl px-4 py-6 pb-16 sm:px-6">
        {activeTab === "explore" && (
          <ExplorerSection
            entityProgress={state.entities}
            validatedCount={stats.validatedEntities}
            onOpenEntity={handleOpenEntity}
          />
        )}

        {activeTab === "doubts" && (
          <DoubtsSection
            doubtProgress={state.doubts}
            validatedCount={stats.validatedDoubts}
            onOpenDoubt={handleOpenDoubt}
            onRecordQuery={handleRecordQuery}
            onMicroCheckAnswer={handleDoubtMicroCheck}
          />
        )}

        {activeTab === "games" && (
          <GamesSection
            gameProgress={state.games}
            masteredCount={stats.masteredGames}
            onRecordAnswer={handleRecordGameAnswer}
            onCompleteGame={handleCompleteGame}
          />
        )}

        {activeTab === "progress" && (
          <ProgressSection
            state={state}
            stats={stats}
            onSaveName={handleSaveName}
            onExportPdf={handleExportPdf}
            onRequestReset={() => setResetOpen(true)}
          />
        )}
      </main>

      <EntityModal
        entity={selectedEntity}
        progress={selectedEntity ? state.entities[selectedEntity.id] : undefined}
        onClose={() => setSelectedEntityId(null)}
        onUnlockRead={handleUnlockRead}
        onAttemptAnswer={handleEntityAttempt}
      />

      <ResetModal
        open={resetOpen}
        onCancel={() => setResetOpen(false)}
        onConfirm={handleConfirmReset}
      />

      <PrintReport state={state} stats={stats} />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed right-5 bottom-5 z-50 rounded-xl bg-[#0B2239] px-4 py-3 text-sm font-semibold text-white shadow-lg"
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}
