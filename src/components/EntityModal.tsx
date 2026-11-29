import { CheckCircle2, X, AlertCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { CATEGORY_LABELS } from "../data/entities";
import {
  EntityProgress,
  FinancialEntity,
  ShuffledOption,
} from "../types/finance";
import { shuffleWithIndices } from "../utils/storage";

interface EntityModalProps {
  entity: FinancialEntity | null;
  progress: EntityProgress | undefined;
  onClose: () => void;
  onUnlockRead: (entityId: string) => void;
  onAttemptAnswer: (
    entityId: string,
    isCorrect: boolean,
    isFinalQuestion: boolean
  ) => void;
}

type ModalTab = "que" | "ejemplo" | "cuidado" | "validar";

const MODAL_TABS: { id: ModalTab; label: string }[] = [
  { id: "que", label: "1. Qué es y qué hace" },
  { id: "ejemplo", label: "2. Ejemplo cotidiano" },
  { id: "cuidado", label: "3. Ojo: Qué NO hace" },
  { id: "validar", label: "4. Validar comprensión" },
];

export function EntityModal({
  entity,
  progress,
  onClose,
  onUnlockRead,
  onAttemptAnswer,
}: EntityModalProps) {
  const [activeTab, setActiveTab] = useState<ModalTab>("que");
  const [viewedTabs, setViewedTabs] = useState<Set<ModalTab>>(new Set(["que"]));
  const [quizIndex, setQuizIndex] = useState(0);
  const [shuffledOpts, setShuffledOpts] = useState<ShuffledOption[]>([]);
  const [chosenIdx, setChosenIdx] = useState<number | null>(null);
  const [cooldownSecs, setCooldownSecs] = useState(0);
  const [retestMode, setRetestMode] = useState(false);

  // Initialize modal state when entity opens
  useEffect(() => {
    if (!entity) return;
    setActiveTab("que");
    setViewedTabs(new Set(["que"]));
    setQuizIndex(0);
    setChosenIdx(null);
    setCooldownSecs(0);
    setRetestMode(false);
    const firstCheck = entity.checks[0];
    setShuffledOpts(shuffleWithIndices(firstCheck.options, firstCheck.answer));
  }, [entity]);

  // Close on Escape
  useEffect(() => {
    if (!entity) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [entity, onClose]);

  // Cooldown timer on wrong answer
  useEffect(() => {
    if (cooldownSecs <= 0) return;
    const t = window.setTimeout(() => {
      setCooldownSecs((prev) => prev - 1);
    }, 1000);
    return () => window.clearTimeout(t);
  }, [cooldownSecs]);

  if (!entity) return null;

  const isReadUnlocked = !!progress?.readUnlocked || !!progress?.validated;
  const isValidated = !!progress?.validated;
  const currentCheck = entity.checks[quizIndex];

  const handleSelectTab = (tab: ModalTab) => {
    setActiveTab(tab);
    const nextViewed = new Set(viewedTabs);
    nextViewed.add(tab);
    setViewedTabs(nextViewed);

    if (
      nextViewed.has("que") &&
      nextViewed.has("ejemplo") &&
      nextViewed.has("cuidado")
    ) {
      onUnlockRead(entity.id);
    }
    if (tab === "validar") {
      prepareQuestion(0);
    }
  };

  const prepareQuestion = (idx: number) => {
    const check = entity.checks[idx];
    setQuizIndex(idx);
    setChosenIdx(null);
    setCooldownSecs(0);
    setShuffledOpts(shuffleWithIndices(check.options, check.answer));
  };

  const handleAnswer = (optIdx: number) => {
    if (chosenIdx !== null || cooldownSecs > 0) return;
    setChosenIdx(optIdx);
    const chosen = shuffledOpts[optIdx];
    const isFinal = quizIndex + 1 >= entity.checks.length;

    onAttemptAnswer(entity.id, chosen.isCorrect, isFinal);

    if (!chosen.isCorrect) {
      setCooldownSecs(3);
    }
  };

  const handleRetryQuestion = () => {
    if (cooldownSecs > 0) return;
    prepareQuestion(quizIndex);
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-entity-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 bg-[#0B2239] px-6 py-5 text-white">
          <div>
            <p className="text-xs font-medium text-slate-300">
              {CATEGORY_LABELS[entity.category]} · {entity.acronym}
            </p>
            <h2
              id="modal-entity-title"
              className="mt-1 font-display text-xl font-bold text-white"
            >
              {entity.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ficha"
            className="cursor-pointer rounded-full bg-white/10 p-2 text-white transition-colors hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Tabs */}
        <div className="flex overflow-x-auto border-b border-slate-200 bg-slate-50">
          {MODAL_TABS.map((t) => {
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => handleSelectTab(t.id)}
                className={`cursor-pointer border-b-2 px-4 py-3 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:text-sm ${
                  active
                    ? "border-blue-700 bg-white text-blue-700"
                    : "border-transparent text-slate-600 hover:text-slate-900"
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === "que" && (
            <div className="space-y-4">
              <p className="text-sm leading-relaxed text-slate-700 sm:text-base">
                <strong className="font-semibold text-[#0B2239]">
                  Resumen clave:{" "}
                </strong>
                {entity.shortDesc}
              </p>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                <h3 className="text-sm font-bold text-[#0B2239]">
                  ¿Qué hace en el sistema colombiano?
                </h3>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700">
                  {entity.whatItDoes.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="text-sm font-bold text-[#0B2239]">
                  ¿Quién la vigila o regula?
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-700">
                  {entity.supervisor}
                </p>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => handleSelectTab("ejemplo")}
                  className="cursor-pointer rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 whitespace-nowrap"
                >
                  Ver ejemplo cotidiano &rarr;
                </button>
              </div>
            </div>
          )}

          {activeTab === "ejemplo" && (
            <div className="space-y-4">
              <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-5">
                <h3 className="text-sm font-bold text-emerald-950">
                  Ejemplo cotidiano en Colombia
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-800 sm:text-base">
                  {entity.example}
                </p>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => handleSelectTab("que")}
                  className="cursor-pointer rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                >
                  &larr; Volver
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectTab("cuidado")}
                  className="cursor-pointer rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 whitespace-nowrap"
                >
                  Ver qué NO hace &rarr;
                </button>
              </div>
            </div>
          )}

          {activeTab === "cuidado" && (
            <div className="space-y-4">
              <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-5">
                <h3 className="text-sm font-bold text-amber-950">
                  ¡No te confundas! Lo que NO hace esta entidad
                </h3>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-800">
                  {entity.whatItDoesNot.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => handleSelectTab("ejemplo")}
                  className="cursor-pointer rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                >
                  &larr; Ejemplo
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectTab("validar")}
                  className="cursor-pointer rounded-lg bg-emerald-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 whitespace-nowrap"
                >
                  Ir a Validar Comprensión &rarr;
                </button>
              </div>
            </div>
          )}

          {activeTab === "validar" && (
            <div className="space-y-4">
              {!isReadUnlocked ? (
                <div className="space-y-4">
                  <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-5">
                    <h3 className="text-sm font-bold text-amber-950">
                      Aprendizaje Genuino: lee primero las 3 pestañas
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-700">
                      Para evitar respuestas al azar, revisa primero{" "}
                      <strong>Qué es</strong>,{" "}
                      <strong>Ejemplo cotidiano</strong> y{" "}
                      <strong>Qué NO hace</strong> antes de presentar la
                      validación.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      handleSelectTab(
                        viewedTabs.has("ejemplo") ? "cuidado" : "ejemplo"
                      )
                    }
                    className="cursor-pointer rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 whitespace-nowrap"
                  >
                    {viewedTabs.has("ejemplo")
                      ? "Ir a Qué NO hace"
                      : "Ir al Ejemplo cotidiano"}
                  </button>
                </div>
              ) : isValidated && !retestMode ? (
                <div className="space-y-4">
                  <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-950">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                      aria-hidden="true"
                    />
                    <div className="text-sm">
                      <strong className="font-bold">
                        ¡Tema validado genuinamente!
                      </strong>{" "}
                      Ya demostraste comprensión sobre{" "}
                      <strong>{entity.name}</strong>.
                    </div>
                  </div>
                  <p className="text-sm text-slate-600">
                    ¿Deseas practicar de nuevo las preguntas de verificación de
                    esta ficha?
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setRetestMode(true);
                      prepareQuestion(0);
                    }}
                    className="cursor-pointer rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-[#0B2239] hover:bg-slate-50 whitespace-nowrap"
                  >
                    Practicar preguntas nuevamente
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span className="font-semibold text-[#0B2239] tabular-nums">
                      Pregunta {quizIndex + 1} de {entity.checks.length}
                    </span>
                    <span>Responde sin adivinar para validar</span>
                  </div>

                  <p className="font-display text-base font-bold text-[#0B2239]">
                    {currentCheck.q}
                  </p>

                  <div className="space-y-2.5">
                    {shuffledOpts.map((opt, idx) => {
                      const isSelected = chosenIdx === idx;
                      const answered = chosenIdx !== null;
                      let style =
                        "border-slate-200 bg-white text-slate-700 hover:border-blue-600 hover:bg-blue-50/60";
                      if (answered) {
                        if (isSelected && opt.isCorrect) {
                          style =
                            "border-emerald-600 bg-emerald-50 text-emerald-950 font-semibold";
                        } else if (isSelected && !opt.isCorrect) {
                          style =
                            "border-red-600 bg-red-50 text-red-950 font-medium";
                        } else {
                          style =
                            "border-slate-200 bg-slate-50 text-slate-500";
                        }
                      }

                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={answered}
                          onClick={() => handleAnswer(idx)}
                          className={`block w-full cursor-pointer rounded-xl border px-4 py-3 text-left text-sm transition-colors duration-150 disabled:cursor-default ${style}`}
                        >
                          {opt.text}
                        </button>
                      );
                    })}
                  </div>

                  {chosenIdx !== null && (
                    <div className="space-y-3 pt-1">
                      {shuffledOpts[chosenIdx].isCorrect ? (
                        <>
                          <div className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-950">
                            <CheckCircle2
                              className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                              aria-hidden="true"
                            />
                            <div>
                              <strong>¡Correcto!</strong>{" "}
                              {currentCheck.explanation}
                              {quizIndex + 1 >= entity.checks.length && (
                                <p className="mt-1.5 font-semibold">
                                  Logro desbloqueado: "{entity.acronym}" ahora
                                  figura como Comprendido.
                                </p>
                              )}
                            </div>
                          </div>
                          <div className="flex justify-end">
                            {quizIndex + 1 < entity.checks.length ? (
                              <button
                                type="button"
                                onClick={() => prepareQuestion(quizIndex + 1)}
                                className="cursor-pointer rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 whitespace-nowrap"
                              >
                                Siguiente pregunta &rarr;
                              </button>
                            ) : (
                              <button
                                type="button"
                                onClick={onClose}
                                className="cursor-pointer rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-800 whitespace-nowrap"
                              >
                                Cerrar y seguir aprendiendo
                              </button>
                            )}
                          </div>
                        </>
                      ) : (
                        <>
                          <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-950">
                            <AlertCircle
                              className="mt-0.5 h-5 w-5 shrink-0 text-red-700"
                              aria-hidden="true"
                            />
                            <div>
                              <strong>Revisa este concepto:</strong>{" "}
                              {currentCheck.explanation}
                              <p className="mt-1 text-xs text-red-800">
                                Lee la explicación y en 3 segundos podrás
                                reintentar con opciones barajadas (o repasa la
                                ficha).
                              </p>
                            </div>
                          </div>
                          <div className="flex flex-wrap gap-2.5">
                            <button
                              type="button"
                              onClick={() => handleSelectTab("que")}
                              className="cursor-pointer rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                            >
                              Repasar ficha
                            </button>
                            <button
                              type="button"
                              disabled={cooldownSecs > 0}
                              onClick={handleRetryQuestion}
                              className="cursor-pointer rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-55 whitespace-nowrap"
                            >
                              {cooldownSecs > 0
                                ? `Reintentar pregunta (${cooldownSecs}s)`
                                : "Reintentar pregunta"}
                            </button>
                          </div>
                        </>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
