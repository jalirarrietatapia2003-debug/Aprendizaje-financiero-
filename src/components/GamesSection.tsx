import { AlertCircle, CheckCircle2, Circle, Trophy } from "lucide-react";
import { useRef, useState } from "react";
import { GAME_MODES } from "../data/games";
import {
  GameModeConfig,
  GameModeId,
  GameProgress,
  GameQuestion,
  ShuffledOption,
} from "../types/finance";
import { shuffleWithIndices } from "../utils/storage";

interface GamesSectionProps {
  gameProgress: Record<GameModeId, GameProgress>;
  masteredCount: number;
  onRecordAnswer: (isCorrect: boolean) => void;
  onCompleteGame: (modeId: GameModeId, score: number, total: number) => void;
}

interface ActiveGameSession {
  mode: GameModeConfig;
  questions: GameQuestion[];
  index: number;
  score: number;
  shuffledOpts: ShuffledOption[];
  chosenIdx: number | null;
  mistakes: { label: string; explain: string }[];
}

export function GamesSection({
  gameProgress,
  masteredCount,
  onRecordAnswer,
  onCompleteGame,
}: GamesSectionProps) {
  const [session, setSession] = useState<ActiveGameSession | null>(null);
  const arenaRef = useRef<HTMLDivElement | null>(null);

  const startGame = (mode: GameModeConfig) => {
    const pool = [...mode.bank];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const picked = pool.slice(0, mode.roundSize);
    const first = picked[0];

    setSession({
      mode,
      questions: picked,
      index: 0,
      score: 0,
      shuffledOpts: shuffleWithIndices(first.options, first.answer),
      chosenIdx: null,
      mistakes: [],
    });

    window.setTimeout(() => {
      arenaRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 60);
  };

  const handleAnswer = (optIdx: number) => {
    if (!session || session.chosenIdx !== null) return;
    const currentQ = session.questions[session.index];
    const chosen = session.shuffledOpts[optIdx];

    onRecordAnswer(chosen.isCorrect);

    const nextScore = chosen.isCorrect ? session.score + 1 : session.score;
    const nextMistakes = chosen.isCorrect
      ? session.mistakes
      : [
          ...session.mistakes,
          {
            label: currentQ.acronym || `Pregunta ${session.index + 1}`,
            explain: currentQ.explain,
          },
        ];

    setSession({
      ...session,
      score: nextScore,
      chosenIdx: optIdx,
      mistakes: nextMistakes,
    });
  };

  const handleNext = () => {
    if (!session) return;
    const nextIndex = session.index + 1;
    if (nextIndex >= session.questions.length) {
      onCompleteGame(
        session.mode.id,
        session.score,
        session.questions.length
      );
      setSession({
        ...session,
        index: nextIndex,
        chosenIdx: null,
      });
      return;
    }

    const nextQ = session.questions[nextIndex];
    setSession({
      ...session,
      index: nextIndex,
      shuffledOpts: shuffleWithIndices(nextQ.options, nextQ.answer),
      chosenIdx: null,
    });
  };

  const isFinished = session && session.index >= session.questions.length;
  const finalPct =
    session && isFinished
      ? Math.round((session.score / session.questions.length) * 100)
      : 0;
  const passed = finalPct >= 80;

  return (
    <section aria-labelledby="games-heading" className="space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-medium text-slate-500">
              Evaluación práctica · Meta de dominio 80%
            </p>
            <h1
              id="games-heading"
              className="font-display text-2xl font-bold tracking-tight text-[#0B2239] sm:text-3xl"
            >
              Centro de Juegos y Retos Prácticos
            </h1>
            <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
              Pon a prueba lo aprendido con retroalimentación inmediata. Para
              obtener el sello de{" "}
              <strong className="font-semibold text-emerald-800">
                Dominado
              </strong>{" "}
              en cada modo debes completar la ronda con al menos{" "}
              <strong className="font-semibold text-slate-800">
                80% de aciertos
              </strong>
              .
            </p>
          </div>
          <div className="shrink-0 text-sm font-semibold tabular-nums text-[#0B2239]">
            {masteredCount} de 3 modos dominados
          </div>
        </div>
      </div>

      {/* 3 Game Modes */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {GAME_MODES.map((gm) => {
          const gst = gameProgress[gm.id];
          const isMastered = !!gst?.mastered;
          const hasPlayed = (gst?.played || 0) > 0;

          return (
            <article
              key={gm.id}
              className={`flex flex-col justify-between gap-5 rounded-xl border p-5 ${
                isMastered
                  ? "border-emerald-200 bg-emerald-50/35"
                  : "border-slate-200 bg-white"
              }`}
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-mono font-medium text-slate-500 tabular-nums">
                    {gm.roundSize} preguntas
                  </span>
                  {isMastered ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-emerald-800 tabular-nums">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Dominado ({gst.bestPct}%)
                    </span>
                  ) : hasPlayed ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-amber-800 tabular-nums">
                      <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                      Mejor: {gst.bestPct}% (meta 80%)
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-medium text-slate-500">
                      <Circle className="h-3 w-3" aria-hidden="true" />
                      Sin jugar
                    </span>
                  )}
                </div>

                <h2 className="font-display text-lg font-bold leading-snug text-[#0B2239]">
                  {gm.title}
                </h2>
                <p className="text-sm leading-relaxed text-slate-600">
                  {gm.desc}
                </p>
              </div>

              <button
                type="button"
                onClick={() => startGame(gm)}
                className={`w-full cursor-pointer rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap ${
                  isMastered
                    ? "border border-slate-200 bg-white text-[#0B2239] hover:bg-slate-50"
                    : "bg-blue-700 text-white hover:bg-blue-800"
                }`}
              >
                {hasPlayed ? "Jugar nueva ronda" : "Comenzar reto"}
              </button>
            </article>
          );
        })}
      </div>

      {/* Game Arena */}
      {session && (
        <div
          ref={arenaRef}
          className="mx-auto max-w-3xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        >
          {isFinished ? (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <h3 className="font-display text-lg font-bold text-[#0B2239]">
                  Resultado: {session.mode.title}
                </h3>
                <span
                  className={`inline-flex items-center gap-1.5 text-sm font-semibold ${
                    passed ? "text-emerald-800" : "text-amber-800"
                  }`}
                >
                  {passed ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      Modo Dominado
                    </>
                  ) : (
                    <>
                      <AlertCircle className="h-4 w-4" aria-hidden="true" />
                      Falta reforzar (&lt; 80%)
                    </>
                  )}
                </span>
              </div>

              <div className="py-3 text-center">
                <div
                  className={`font-mono text-4xl font-bold tabular-nums ${
                    passed ? "text-emerald-700" : "text-amber-700"
                  }`}
                >
                  {session.score} / {session.questions.length} ({finalPct}%)
                </div>
                <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-slate-600">
                  {passed
                    ? "Excelente comprensión práctica. Superaste el umbral del 80% de Aprendizaje Genuino."
                    : "Buen intento. Para asegurar aprendizaje genuino se requiere al menos 80%. Revisa tus errores abajo y vuelve a intentarlo."}
                </p>
              </div>

              {session.mistakes.length > 0 && (
                <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4">
                  <h4 className="text-sm font-bold text-amber-950">
                    Conceptos para repasar de esta ronda:
                  </h4>
                  <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-slate-800">
                    {session.mistakes.map((m, idx) => (
                      <li key={idx}>
                        <strong>{m.label}:</strong> {m.explain}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-wrap justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => startGame(session.mode)}
                  className="cursor-pointer rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 whitespace-nowrap"
                >
                  Jugar otra ronda
                </button>
                <button
                  type="button"
                  onClick={() => setSession(null)}
                  className="cursor-pointer rounded-lg border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-[#0B2239] hover:bg-slate-50 whitespace-nowrap"
                >
                  Cerrar tablero
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div>
                  <p className="text-xs font-semibold text-blue-700">
                    {session.mode.title}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500 tabular-nums">
                    Pregunta {session.index + 1} de {session.questions.length}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs font-semibold text-emerald-800 tabular-nums">
                    Aciertos: {session.score}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSession(null)}
                    className="cursor-pointer rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 whitespace-nowrap"
                  >
                    Salir
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-5">
                {session.questions[session.index].acronym && (
                  <div className="mb-2.5">
                    <span className="inline-block rounded-md bg-[#0B2239] px-3 py-1 font-mono text-sm font-semibold text-white">
                      {session.questions[session.index].acronym}
                    </span>
                  </div>
                )}
                <p className="font-display text-base font-bold leading-snug text-[#0B2239] sm:text-lg">
                  {session.questions[session.index].prompt}
                </p>
              </div>

              <div className="space-y-2.5">
                {session.shuffledOpts.map((opt, idx) => {
                  const answered = session.chosenIdx !== null;
                  const isChosen = session.chosenIdx === idx;
                  let style =
                    "border-slate-200 bg-white text-slate-700 hover:border-blue-600 hover:bg-blue-50/60";
                  if (answered) {
                    if (opt.isCorrect) {
                      style =
                        "border-emerald-600 bg-emerald-50 text-emerald-950 font-semibold";
                    } else if (isChosen && !opt.isCorrect) {
                      style = "border-red-600 bg-red-50 text-red-950";
                    } else {
                      style = "border-slate-200 bg-slate-50 text-slate-500";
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

              {session.chosenIdx !== null && (
                <div className="space-y-3">
                  <div
                    className={`flex items-start gap-2.5 rounded-xl border p-4 text-sm ${
                      session.shuffledOpts[session.chosenIdx].isCorrect
                        ? "border-emerald-200 bg-emerald-50 text-emerald-950"
                        : "border-red-200 bg-red-50 text-red-950"
                    }`}
                  >
                    {session.shuffledOpts[session.chosenIdx].isCorrect ? (
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700"
                        aria-hidden="true"
                      />
                    ) : (
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-red-700"
                        aria-hidden="true"
                      />
                    )}
                    <div>
                      <strong>
                        {session.shuffledOpts[session.chosenIdx].isCorrect
                          ? "¡Correcto!"
                          : "Incorrecto."}
                      </strong>{" "}
                      {session.questions[session.index].explain}
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={handleNext}
                      className="cursor-pointer rounded-lg bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 whitespace-nowrap"
                    >
                      {session.index + 1 < session.questions.length
                        ? "Siguiente pregunta →"
                        : "Ver resultado final →"}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
