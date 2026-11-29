import { FileDown, RotateCcw } from "lucide-react";
import { FormEvent, useEffect, useState } from "react";
import { CATEGORY_LABELS, ENTITIES } from "../data/entities";
import { AppState, ComputedStats, EntityCategory } from "../types/finance";

interface ProgressSectionProps {
  state: AppState;
  stats: ComputedStats;
  onSaveName: (name: string) => void;
  onExportPdf: () => void;
  onRequestReset: () => void;
}

export function ProgressSection({
  state,
  stats,
  onSaveName,
  onExportPdf,
  onRequestReset,
}: ProgressSectionProps) {
  const [nameInput, setNameInput] = useState(state.userName || "");

  useEffect(() => {
    setNameInput(state.userName || "");
  }, [state.userName]);

  const handleSaveName = (e: FormEvent) => {
    e.preventDefault();
    onSaveName(nameInput.trim());
  };

  const categories = Object.keys(CATEGORY_LABELS) as EntityCategory[];
  const validatedEntities = ENTITIES.filter(
    (e) => state.entities[e.id]?.validated
  );
  const pendingEntities = ENTITIES.filter(
    (e) => !state.entities[e.id]?.validated
  );

  return (
    <section aria-labelledby="progress-heading" className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-2">
            <p className="text-xs font-medium text-slate-500">
              Seguimiento local · Guardado automático en este navegador
            </p>
            <h1
              id="progress-heading"
              className="font-display text-2xl font-bold tracking-tight text-[#0B2239] sm:text-3xl"
            >
              Mi Progreso de Aprendizaje Genuino y Reporte PDF
            </h1>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Aquí ves la diferencia entre lo que apenas abriste y lo que
              realmente validaste respondiendo sin adivinar. Personaliza tu
              nombre y exporta tu resumen ejecutivo en PDF.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (nameInput.trim() !== state.userName) {
                  onSaveName(nameInput.trim());
                }
                onExportPdf();
              }}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              <span>Exportar Reporte / Resumen en PDF</span>
            </button>
            <button
              type="button"
              onClick={onRequestReset}
              className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-semibold text-red-700 transition-colors hover:bg-red-100 whitespace-nowrap"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              <span>Reiniciar Progreso</span>
            </button>
          </div>
        </div>
      </div>

      {/* Learner Name Input */}
      <form
        onSubmit={handleSaveName}
        className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:flex-row sm:items-center"
      >
        <div>
          <label
            htmlFor="learner-name-input"
            className="block text-sm font-bold text-[#0B2239]"
          >
            Nombre del participante (aparecerá en el reporte PDF)
          </label>
          <p className="text-xs text-slate-500">
            Se guarda localmente en tu navegador (localStorage).
          </p>
        </div>
        <div className="flex w-full max-w-md gap-2">
          <input
            id="learner-name-input"
            type="text"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            placeholder="Escribe tu nombre completo..."
            className="flex-1 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
          />
          <button
            type="submit"
            className="cursor-pointer rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[#0B2239] hover:bg-slate-50 whitespace-nowrap"
          >
            Guardar
          </button>
        </div>
      </form>

      {/* 4-column KPI Strip */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-semibold text-slate-500">
            Dominio Genuino Total
          </p>
          <p className="mt-1 font-mono text-3xl font-bold tabular-nums text-emerald-700">
            {stats.masteryPct}%
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Calculado solo con temas validados y retos aprobados (&ge;80%).
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-semibold text-slate-500">
            Fichas Exploradas vs. Validadas
          </p>
          <p className="mt-1 font-mono text-3xl font-bold tabular-nums text-[#0B2239]">
            {stats.validatedEntities} / {stats.totalEntities}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 tabular-nums">
            {stats.exploredEntities} abiertas; {stats.validatedEntities}{" "}
            realmente validadas.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-semibold text-slate-500">
            Dudas Micro-comprobadas
          </p>
          <p className="mt-1 font-mono text-3xl font-bold tabular-nums text-[#0B2239]">
            {stats.validatedDoubts} / {stats.totalDoubts}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Con ejemplo real y verificación de entendimiento.
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <p className="text-xs font-semibold text-slate-500">
            Precisión en Práctica
          </p>
          <p className="mt-1 font-mono text-3xl font-bold tabular-nums text-[#0B2239]">
            {stats.precisionPct !== null ? `${stats.precisionPct}%` : "--"}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-slate-600 tabular-nums">
            {state.totalCorrect} aciertos de {state.totalAttempts} intentos
            totales.
          </p>
        </div>
      </div>

      {/* Category Breakdown */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="font-display text-lg font-bold text-[#0B2239]">
          Avance Real por Categoría
        </h2>
        <div className="mt-4 space-y-4">
          {categories.map((cat) => {
            const items = ENTITIES.filter((e) => e.category === cat);
            const done = items.filter(
              (e) => state.entities[e.id]?.validated
            ).length;
            const pct = Math.round((done / items.length) * 100);
            return (
              <div key={cat}>
                <div className="mb-1.5 flex items-center justify-between text-sm font-semibold">
                  <span className="text-slate-800">{CATEGORY_LABELS[cat]}</span>
                  <span className="font-mono text-xs text-slate-600 tabular-nums">
                    {done} / {items.length} ({pct}%)
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-emerald-700 transition-[width] duration-300"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Strengths & Pending */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="font-display text-lg font-bold text-emerald-800">
            Fortalezas Validadas
          </h2>
          {validatedEntities.length > 0 ? (
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-700">
              {validatedEntities.map((e) => (
                <li key={e.id}>
                  <strong className="font-semibold text-[#0B2239]">
                    {e.acronym}
                  </strong>{" "}
                  — {e.name}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-slate-500">
              Aún no has validado fichas. Abre una tarjeta en "Entidades" y
              supera su validación.
            </p>
          )}
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="font-display text-lg font-bold text-amber-800">
            Temas Pendientes por Reforzar
          </h2>
          {pendingEntities.length > 0 ? (
            <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-slate-700">
              {pendingEntities.map((e) => (
                <li key={e.id}>
                  <strong className="font-semibold text-[#0B2239]">
                    {e.acronym}
                  </strong>{" "}
                  — {e.name}{" "}
                  {state.entities[e.id]?.explored && (
                    <em className="text-xs text-amber-800">
                      (explorada, falta validar)
                    </em>
                  )}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm font-semibold text-emerald-800">
              ¡Felicitaciones! Validaste todas las entidades del sistema
              financiero.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
