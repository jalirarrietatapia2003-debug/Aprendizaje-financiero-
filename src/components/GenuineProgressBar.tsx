import { CheckCircle2 } from "lucide-react";
import { ComputedStats } from "../types/finance";

interface GenuineProgressBarProps {
  stats: ComputedStats;
  streak: number;
}

export function GenuineProgressBar({ stats, streak }: GenuineProgressBarProps) {
  return (
    <div className="no-print border-b border-slate-200 bg-slate-100/75">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 sm:text-sm">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#0B2239]">
            <CheckCircle2
              className="h-4 w-4 text-emerald-700"
              aria-hidden="true"
            />
            Aprendizaje Genuino:
            <span className="font-mono tabular-nums font-semibold text-emerald-800">
              {stats.masteryPct}%
            </span>
          </span>
          <span aria-hidden="true" className="text-slate-400">
            ·
          </span>
          <span className="tabular-nums">
            {stats.validatedEntities}/{stats.totalEntities} entidades
          </span>
          <span aria-hidden="true" className="text-slate-400">
            ·
          </span>
          <span className="tabular-nums">
            {stats.validatedDoubts}/{stats.totalDoubts} dudas
          </span>
          <span aria-hidden="true" className="text-slate-400">
            ·
          </span>
          <span className="tabular-nums">
            Precisión:{" "}
            {stats.precisionPct !== null ? `${stats.precisionPct}%` : "--"}
          </span>
          <span aria-hidden="true" className="text-slate-400">
            ·
          </span>
          <span className="tabular-nums">Racha: {streak}</span>
        </div>

        <div
          className="h-2 w-full overflow-hidden rounded-full bg-slate-200 sm:w-56"
          role="progressbar"
          aria-valuenow={stats.masteryPct}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Porcentaje de aprendizaje genuino"
        >
          <div
            className="h-full rounded-full bg-emerald-700 transition-[width] duration-300 ease-out"
            style={{ width: `${stats.masteryPct}%` }}
          />
        </div>
      </div>
    </div>
  );
}
