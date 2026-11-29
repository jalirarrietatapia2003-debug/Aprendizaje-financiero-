import { CheckCircle2, Clock, Circle, Search } from "lucide-react";
import { useMemo, useState } from "react";
import { CATEGORY_LABELS, ENTITIES } from "../data/entities";
import {
  EntityCategory,
  EntityProgress,
  FinancialEntity,
} from "../types/finance";

interface ExplorerSectionProps {
  entityProgress: Record<string, EntityProgress>;
  validatedCount: number;
  onOpenEntity: (entity: FinancialEntity) => void;
}

type CategoryFilter = "all" | EntityCategory;

const FILTER_OPTIONS: { id: CategoryFilter; label: string }[] = [
  { id: "all", label: "Todas (13)" },
  { id: "regulacion", label: "Control y Vigilancia" },
  { id: "valores", label: "Bolsa y Fiduciarias" },
  { id: "credito", label: "Establecimientos de Crédito" },
  { id: "prevision", label: "AFP y Cesantías" },
];

export function ExplorerSection({
  entityProgress,
  validatedCount,
  onOpenEntity,
}: ExplorerSectionProps) {
  const [catFilter, setCatFilter] = useState<CategoryFilter>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ENTITIES.filter((ent) => {
      const catOk = catFilter === "all" || ent.category === catFilter;
      const searchOk =
        !q ||
        ent.name.toLowerCase().includes(q) ||
        ent.acronym.toLowerCase().includes(q) ||
        ent.shortDesc.toLowerCase().includes(q) ||
        ent.whatItDoes.join(" ").toLowerCase().includes(q);
      return catOk && searchOk;
    });
  }, [catFilter, searchQuery]);

  return (
    <section aria-labelledby="explore-heading" className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-medium text-slate-500">
              Sistema Financiero de Colombia · 13 pilares institucionales
            </p>
            <h1
              id="explore-heading"
              className="font-display text-2xl font-bold tracking-tight text-[#0B2239] sm:text-3xl"
            >
              Entidades, Establecimientos y Previsión
            </h1>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Descubre sin enredos qué hace cada entidad, quién la vigila, cómo
              protege tu dinero y qué no hace. Para pasar de{" "}
              <strong className="font-semibold text-slate-800">Explorado</strong>{" "}
              a{" "}
              <strong className="font-semibold text-emerald-800">
                Comprendido
              </strong>{" "}
              debes leer la ficha y aprobar su validación práctica.
            </p>
          </div>
          <div className="shrink-0 text-sm font-semibold tabular-nums text-[#0B2239]">
            {validatedCount} de {ENTITIES.length} temas validados
          </div>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div
          className="flex flex-wrap items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-100 p-1"
          role="group"
          aria-label="Filtrar por categoría"
        >
          {FILTER_OPTIONS.map((opt) => {
            const active = catFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setCatFilter(opt.id)}
                className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 sm:text-sm ${
                  active
                    ? "bg-[#0B2239] text-white"
                    : "text-slate-600 hover:bg-white/80 hover:text-slate-900"
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:max-w-xs">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar entidad, sigla o tema (SFC, fiducia...)"
            aria-label="Buscar entidad o tema financiero"
            className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pr-4 pl-10 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
          />
        </div>
      </div>

      {/* Entities Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-sm text-slate-600">
            No encontramos entidades con ese filtro. Prueba buscando "SFC",
            "fiducia", "cesantías" o "Fogafín".
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((ent) => {
            const st = entityProgress[ent.id];
            const isValid = !!st?.validated;
            const isExplored = !!st?.explored;

            return (
              <article
                key={ent.id}
                className={`flex flex-col justify-between gap-5 rounded-xl border p-5 transition-colors duration-150 ${
                  isValid
                    ? "border-emerald-200 bg-emerald-50/30 hover:border-emerald-300"
                    : isExplored
                      ? "border-amber-200 bg-white hover:border-amber-300"
                      : "border-slate-200 bg-white hover:border-slate-300"
                }`}
              >
                <div className="space-y-3">
                  {/* Quiet 1-line unboxed metadata */}
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="truncate font-medium text-slate-500">
                      {CATEGORY_LABELS[ent.category]}
                    </span>
                    <span className="text-slate-300" aria-hidden="true">
                      ·
                    </span>
                    {isValid ? (
                      <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-emerald-800">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Comprendido
                      </span>
                    ) : isExplored ? (
                      <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-amber-800">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        Explorado
                      </span>
                    ) : (
                      <span className="inline-flex shrink-0 items-center gap-1 font-medium text-slate-500">
                        <Circle className="h-3 w-3" aria-hidden="true" />
                        Sin explorar
                      </span>
                    )}
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 shrink-0 rounded-md bg-[#0B2239] px-2.5 py-1 font-mono text-xs font-semibold text-white">
                      {ent.acronym}
                    </span>
                    <h2 className="font-display text-lg font-bold leading-snug text-[#0B2239]">
                      {ent.name}
                    </h2>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-600">
                    {ent.shortDesc}
                  </p>
                </div>

                <div className="space-y-3 border-t border-slate-100 pt-3">
                  <p className="text-xs leading-relaxed text-slate-600">
                    <strong className="font-semibold text-slate-800">
                      Vigilancia / Marco:{" "}
                    </strong>
                    {ent.supervisor}
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenEntity(ent)}
                    className={`w-full cursor-pointer rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors duration-150 whitespace-nowrap ${
                      isValid
                        ? "border border-slate-200 bg-white text-[#0B2239] hover:bg-slate-50"
                        : "bg-blue-700 text-white hover:bg-blue-800"
                    }`}
                  >
                    {isValid
                      ? "Repasar ficha validada"
                      : isExplored
                        ? "Continuar y validar comprensión"
                        : "Explorar y aprender"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
