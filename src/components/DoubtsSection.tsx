import { AlertCircle, CheckCircle2, Circle, HelpCircle } from "lucide-react";
import { FormEvent, useMemo, useRef, useState } from "react";
import { DOUBT_CATEGORY_LABELS, DOUBTS } from "../data/doubts";
import {
  DoubtCategory,
  DoubtProgress,
  FinancialDoubt,
  ShuffledOption,
} from "../types/finance";
import { normalizeText, shuffleWithIndices } from "../utils/storage";

interface DoubtsSectionProps {
  doubtProgress: Record<string, DoubtProgress>;
  validatedCount: number;
  onOpenDoubt: (doubtId: string) => void;
  onRecordQuery: (title: string) => void;
  onMicroCheckAnswer: (doubtId: string, isCorrect: boolean) => void;
}

type DoubtFilter = "all" | DoubtCategory;

const FILTER_OPTIONS: { id: DoubtFilter; label: string }[] = [
  { id: "all", label: "Todas las dudas (12)" },
  { id: "proteccion", label: "Protección y Quejas" },
  { id: "productos", label: "Bancos, Fiducia y Bolsa" },
  { id: "laboral", label: "AFP y Cesantías" },
  { id: "economia", label: "Tasas e Indicadores" },
];

const QUICK_PROMPTS: { label: string; query: string }[] = [
  { label: "Banco vs. Fiduciaria", query: "diferencia banco fiduciaria" },
  {
    label: "Cobro raro en banco (SFC)",
    query: "cobro raro queja superintendencia financiera",
  },
  {
    label: "Uso y plazo de cesantías",
    query: "en que puedo usar mis cesantias plazo 14 febrero",
  },
  {
    label: "BanRep sube o baja tasas",
    query: "banco de la republica tasas inflacion",
  },
  {
    label: "Cómo invertir en la BVC",
    query: "como funciona bolsa de colombia bvc nuam acciones",
  },
  {
    label: "Si quiebra un banco (Fogafín)",
    query: "quiebra banco fogafin 50 millones",
  },
];

function matchDoubtsByQuery(rawQuery: string): FinancialDoubt[] {
  const clean = normalizeText(rawQuery).trim();
  if (!clean) return [];
  const tokens = clean.split(/\s+/).filter((t) => t.length >= 2);

  const scored = DOUBTS.map((d) => {
    let score = 0;
    const hay = normalizeText(
      `${d.title} ${d.keywords.join(" ")} ${d.directAnswer} ${d.entity}`
    );
    tokens.forEach((tok) => {
      if (d.keywords.some((k) => normalizeText(k).includes(tok))) score += 4;
      else if (hay.includes(tok)) score += 2;
    });
    return { doubt: d, score };
  }).filter((item) => item.score > 0);

  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 3).map((item) => item.doubt);
}

export function DoubtsSection({
  doubtProgress,
  validatedCount,
  onOpenDoubt,
  onRecordQuery,
  onMicroCheckAnswer,
}: DoubtsSectionProps) {
  const [catFilter, setCatFilter] = useState<DoubtFilter>("all");
  const [queryInput, setQueryInput] = useState("");
  const [assistantBanner, setAssistantBanner] = useState<{
    type: "empty" | "none" | "found";
    query?: string;
    top?: FinancialDoubt;
    others?: FinancialDoubt[];
  } | null>(null);

  const [activeDoubtId, setActiveDoubtId] = useState<string | null>(null);
  const [shuffledOpts, setShuffledOpts] = useState<ShuffledOption[]>([]);
  const [disabledWrongIdxs, setDisabledWrongIdxs] = useState<number[]>([]);
  const [solvedCorrectIdx, setSolvedCorrectIdx] = useState<number | null>(null);

  const detailPanelRef = useRef<HTMLDivElement | null>(null);

  const activeDoubt = useMemo(
    () => DOUBTS.find((d) => d.id === activeDoubtId) || null,
    [activeDoubtId]
  );

  const filteredDoubts = useMemo(
    () =>
      DOUBTS.filter((d) => catFilter === "all" || d.cat === catFilter),
    [catFilter]
  );

  const selectDoubt = (doubtId: string) => {
    const found = DOUBTS.find((d) => d.id === doubtId);
    if (!found) return;
    setActiveDoubtId(doubtId);
    setShuffledOpts(
      shuffleWithIndices(found.microCheck.options, found.microCheck.answer)
    );
    setDisabledWrongIdxs([]);
    setSolvedCorrectIdx(null);
    onOpenDoubt(doubtId);
    window.setTimeout(() => {
      detailPanelRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }, 50);
  };

  const runAssistantQuery = (raw: string) => {
    const q = raw.trim();
    if (!q) {
      setAssistantBanner({ type: "empty" });
      return;
    }

    const matches = matchDoubtsByQuery(q);
    if (matches.length === 0) {
      setAssistantBanner({ type: "none", query: q });
      return;
    }

    const top = matches[0];
    onRecordQuery(top.title);
    selectDoubt(top.id);
    setAssistantBanner({
      type: "found",
      top,
      others: matches.slice(1),
    });
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    runAssistantQuery(queryInput);
  };

  const handleMicroCheckClick = (idx: number) => {
    if (!activeDoubt || solvedCorrectIdx !== null) return;
    if (disabledWrongIdxs.includes(idx)) return;

    const opt = shuffledOpts[idx];
    onMicroCheckAnswer(activeDoubt.id, opt.isCorrect);

    if (opt.isCorrect) {
      setSolvedCorrectIdx(idx);
    } else {
      setDisabledWrongIdxs((prev) => [...prev, idx]);
    }
  };

  return (
    <section aria-labelledby="doubts-heading" className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-medium text-slate-500">
              Consultas cotidianas · 100% local sin conexión externa
            </p>
            <h1
              id="doubts-heading"
              className="font-display text-2xl font-bold tracking-tight text-[#0B2239] sm:text-3xl"
            >
              Aclara tus Dudas Financieras en Colombia
            </h1>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Escribe tu inquietud en el asistente local o elige una pregunta
              frecuente. Cada respuesta incluye un{" "}
              <strong className="font-semibold text-slate-800">
                ejemplo real
              </strong>
              , la{" "}
              <strong className="font-semibold text-slate-800">
                entidad o herramienta
              </strong>{" "}
              que aplica y una{" "}
              <strong className="font-semibold text-slate-800">
                micro-comprobación
              </strong>
              .
            </p>
          </div>
          <div className="shrink-0 text-sm font-semibold tabular-nums text-[#0B2239]">
            {validatedCount} de {DOUBTS.length} dudas comprobadas
          </div>
        </div>
      </div>

      {/* Local Assistant Box */}
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="font-display text-lg font-bold text-[#0B2239]">
          Asistente Local de Preguntas y Casos Cotidianos
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Pregunta sobre bancos, fiduciarias, cesantías, Fogafín, inflación,
          bolsa, IBR/DTF o quejas ante la SFC.
        </p>

        <form
          onSubmit={handleFormSubmit}
          className="mt-4 flex flex-col gap-2.5 sm:flex-row"
        >
          <input
            type="text"
            value={queryInput}
            onChange={(e) => setQueryInput(e.target.value)}
            placeholder="Ej: ¿Qué diferencia hay entre un banco y una fiduciaria? o ¿En qué puedo usar mis cesantías?"
            aria-label="Consulta financiera local"
            className="flex-1 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-800 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15"
          />
          <button
            type="submit"
            className="cursor-pointer rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap shrink-0"
          >
            Consultar respuesta
          </button>
        </form>

        <div className="mt-3 flex flex-wrap gap-2">
          {QUICK_PROMPTS.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => {
                setQueryInput(item.label);
                runAssistantQuery(item.query);
              }}
              className="cursor-pointer rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-[#0B2239] transition-colors hover:border-blue-600 hover:bg-blue-50 whitespace-nowrap"
            >
              {item.label}
            </button>
          ))}
        </div>

        {assistantBanner && (
          <div className="mt-4">
            {assistantBanner.type === "empty" && (
              <p className="text-sm font-medium text-amber-800">
                Escribe una pregunta o palabra clave (por ejemplo: cesantías,
                Fogafín, fiduciaria, IBR, queja).
              </p>
            )}
            {assistantBanner.type === "none" && (
              <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-sm text-slate-800">
                <strong className="font-semibold text-amber-950">
                  No encontré una coincidencia exacta para "
                  {assistantBanner.query}".
                </strong>
                <p className="mt-1">
                  Prueba palabras clave como{" "}
                  <strong>
                    banco, fiduciaria, cesantías, Fogafín, BanRep, SFC, BVC,
                    UVR, IBR, cooperativa o SEDPE
                  </strong>
                  , o selecciona una de las tarjetas de abajo.
                </p>
              </div>
            )}
            {assistantBanner.type === "found" && assistantBanner.top && (
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-4 text-sm text-emerald-950">
                <div>
                  <strong>Respuesta encontrada:</strong> Abrimos la ficha
                  interactiva{" "}
                  <em>"{assistantBanner.top.title}"</em> justo debajo para que
                  revises el ejemplo y completes su micro-comprobación.
                </div>
                {assistantBanner.others &&
                  assistantBanner.others.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap items-center gap-2 text-xs">
                      <span className="font-medium text-slate-700">
                        También te puede servir:
                      </span>
                      {assistantBanner.others.map((other) => (
                        <button
                          key={other.id}
                          type="button"
                          onClick={() => selectDoubt(other.id)}
                          className="cursor-pointer rounded-md border border-emerald-300 bg-white px-2.5 py-1 font-medium text-[#0B2239] hover:bg-emerald-100"
                        >
                          {other.title}
                        </button>
                      ))}
                    </div>
                  )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Active Doubt Interactive Panel */}
      {activeDoubt && (
        <div
          ref={detailPanelRef}
          className="rounded-xl border-2 border-blue-700 bg-white p-6 shadow-sm"
        >
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-medium text-blue-700">
                {DOUBT_CATEGORY_LABELS[activeDoubt.cat]} · Duda seleccionada
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-[#0B2239]">
                {activeDoubt.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setActiveDoubtId(null)}
              className="cursor-pointer rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
            >
              Cerrar
            </button>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <h4 className="text-xs font-semibold text-slate-500">
                Respuesta directa
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
                {activeDoubt.directAnswer}
              </p>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50/60 p-4">
              <h4 className="text-xs font-semibold text-emerald-800">
                Ejemplo cotidiano
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
                {activeDoubt.example}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
              <h4 className="text-xs font-semibold text-slate-500">
                Entidad o herramienta
              </h4>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
                {activeDoubt.entity}
              </p>
            </div>
          </div>

          <div className="mt-5 border-t border-slate-200 pt-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-bold text-[#0B2239]">
                Micro-comprobación de comprensión
              </span>
              {doubtProgress[activeDoubt.id]?.validated ? (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  Ya comprobada
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-800">
                  <HelpCircle className="h-4 w-4" aria-hidden="true" />
                  Responde para validar
                </span>
              )}
            </div>

            <p className="mt-2 text-sm font-semibold text-slate-800 sm:text-base">
              {activeDoubt.microCheck.q}
            </p>

            <div className="mt-3 space-y-2">
              {shuffledOpts.map((opt, idx) => {
                const isSolvedHere = solvedCorrectIdx === idx;
                const isWrongTried = disabledWrongIdxs.includes(idx);
                const isDisabled = solvedCorrectIdx !== null || isWrongTried;

                let style =
                  "border-slate-200 bg-white text-slate-700 hover:border-blue-600 hover:bg-blue-50/60";
                if (isSolvedHere) {
                  style =
                    "border-emerald-600 bg-emerald-50 text-emerald-950 font-semibold";
                } else if (isWrongTried) {
                  style = "border-red-600 bg-red-50 text-red-900";
                }

                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={isDisabled}
                    onClick={() => handleMicroCheckClick(idx)}
                    className={`block w-full cursor-pointer rounded-xl border px-4 py-3 text-left text-sm transition-colors duration-150 disabled:cursor-default ${style}`}
                  >
                    {opt.text}
                  </button>
                );
              })}
            </div>

            {solvedCorrectIdx !== null && (
              <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                  aria-hidden="true"
                />
                <div>
                  <strong>¡Muy bien!</strong>{" "}
                  {activeDoubt.microCheck.explanation}
                </div>
              </div>
            )}

            {solvedCorrectIdx === null && disabledWrongIdxs.length > 0 && (
              <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-950">
                <AlertCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-red-700"
                  aria-hidden="true"
                />
                <div>
                  <strong>Pista:</strong> {activeDoubt.microCheck.explanation}{" "}
                  Relee la respuesta directa e intenta otra opción.
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Filter Bar */}
      <div
        className="inline-flex flex-wrap items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-100 p-1"
        role="group"
        aria-label="Filtrar dudas por categoría"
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

      {/* Doubts Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filteredDoubts.map((d) => {
          const dst = doubtProgress[d.id];
          const isValid = !!dst?.validated;

          return (
            <article
              key={d.id}
              className={`flex flex-col justify-between gap-4 rounded-xl border p-5 transition-colors duration-150 ${
                isValid
                  ? "border-emerald-200 bg-emerald-50/30 hover:border-emerald-300"
                  : "border-slate-200 bg-white hover:border-slate-300"
              }`}
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-slate-500">
                    {DOUBT_CATEGORY_LABELS[d.cat]}
                  </span>
                  {isValid ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-800">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Comprobada
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-medium text-slate-500">
                      <Circle className="h-3 w-3" aria-hidden="true" />
                      Pendiente
                    </span>
                  )}
                </div>

                <h3 className="font-display text-base font-bold leading-snug text-[#0B2239]">
                  {d.title}
                </h3>

                <p className="text-sm leading-relaxed text-slate-600">
                  {d.directAnswer.slice(0, 130)}...
                </p>
              </div>

              <button
                type="button"
                onClick={() => selectDoubt(d.id)}
                className={`w-full cursor-pointer rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap ${
                  isValid
                    ? "border border-slate-200 bg-white text-[#0B2239] hover:bg-slate-50"
                    : "bg-blue-700 text-white hover:bg-blue-800"
                }`}
              >
                {isValid
                  ? "Ver respuesta y repasar"
                  : "Ver respuesta, ejemplo y comprobar"}
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}
