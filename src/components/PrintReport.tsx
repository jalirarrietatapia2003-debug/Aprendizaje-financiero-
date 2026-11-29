import { DOUBTS } from "../data/doubts";
import { CATEGORY_LABELS, ENTITIES } from "../data/entities";
import { GAME_MODES } from "../data/games";
import { AppState, ComputedStats } from "../types/finance";

interface PrintReportProps {
  state: AppState;
  stats: ComputedStats;
}

export function PrintReport({ state, stats }: PrintReportProps) {
  const dateStr = new Date().toLocaleDateString("es-CO", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const participant = state.userName || "Estudiante / Ciudadano";
  const validatedDoubtsList = DOUBTS.filter(
    (d) => state.doubts[d.id]?.validated
  );

  return (
    <div id="print-report" className="p-4 text-slate-900">
      <div className="mb-5 flex items-end justify-between border-b-2 border-[#0B2239] pb-3">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#0B2239]">
            FINANCE — Reporte de Aprendizaje Financiero (Colombia)
          </h1>
          <p className="mt-1 text-xs text-slate-600">
            Participante: <strong>{participant}</strong> &nbsp;|&nbsp; Fecha de
            emisión: {dateStr}
          </p>
        </div>
        <div className="text-right text-xs text-slate-600">
          Sistema Financiero y Regulatorio
          <br />
          Reporte 100% Local
        </div>
      </div>

      {/* KPIs */}
      <div className="mb-5 grid grid-cols-4 gap-3">
        <div className="rounded-lg border border-slate-300 bg-slate-50 p-3">
          <div className="text-[10px] font-bold uppercase text-slate-600">
            Dominio Genuino
          </div>
          <div className="mt-1 font-mono text-xl font-bold text-[#0B2239] tabular-nums">
            {stats.masteryPct}%
          </div>
        </div>
        <div className="rounded-lg border border-slate-300 bg-slate-50 p-3">
          <div className="text-[10px] font-bold uppercase text-slate-600">
            Entidades Validadas
          </div>
          <div className="mt-1 font-mono text-xl font-bold text-[#0B2239] tabular-nums">
            {stats.validatedEntities} / {stats.totalEntities}
          </div>
        </div>
        <div className="rounded-lg border border-slate-300 bg-slate-50 p-3">
          <div className="text-[10px] font-bold uppercase text-slate-600">
            Dudas Comprobadas
          </div>
          <div className="mt-1 font-mono text-xl font-bold text-[#0B2239] tabular-nums">
            {stats.validatedDoubts} / {stats.totalDoubts}
          </div>
        </div>
        <div className="rounded-lg border border-slate-300 bg-slate-50 p-3">
          <div className="text-[10px] font-bold uppercase text-slate-600">
            Precisión Práctica
          </div>
          <div className="mt-1 font-mono text-xl font-bold text-[#0B2239] tabular-nums">
            {stats.precisionPct !== null ? `${stats.precisionPct}%` : "--"}
          </div>
        </div>
      </div>

      {/* 1. Games */}
      <div className="pr-section mb-5">
        <h2 className="mb-2 border-b border-slate-300 pb-1 font-display text-sm font-bold text-[#0B2239]">
          1. Desempeño en Juegos de Siglas, Casos e Indicadores
        </h2>
        <table className="w-full border-collapse text-xs">
          <thead>
            <tr className="bg-slate-100 text-left text-[#0B2239]">
              <th className="border border-slate-300 px-2.5 py-1.5">
                Modo de Juego
              </th>
              <th className="border border-slate-300 px-2.5 py-1.5">
                Partidas
              </th>
              <th className="border border-slate-300 px-2.5 py-1.5">
                Mejor Puntaje
              </th>
              <th className="border border-slate-300 px-2.5 py-1.5">Estado</th>
            </tr>
          </thead>
          <tbody>
            {GAME_MODES.map((gm) => {
              const gst = state.games[gm.id];
              return (
                <tr key={gm.id}>
                  <td className="border border-slate-300 px-2.5 py-1.5">
                    {gm.title}
                  </td>
                  <td className="border border-slate-300 px-2.5 py-1.5 tabular-nums">
                    {gst?.played || 0}
                  </td>
                  <td className="border border-slate-300 px-2.5 py-1.5 tabular-nums">
                    {gst?.bestPct || 0}%
                  </td>
                  <td className="border border-slate-300 px-2.5 py-1.5">
                    {gst?.mastered ? "Dominado (>=80%)" : "En proceso"}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* 2. Entities */}
      <div className="pr-section mb-5">
        <h2 className="mb-2 border-b border-slate-300 pb-1 font-display text-sm font-bold text-[#0B2239]">
          2. Mapa de Entidades y Conceptos del Sistema Colombiano
        </h2>
        <table className="w-full border-collapse text-xs">
          <thead>
            <tr className="bg-slate-100 text-left text-[#0B2239]">
              <th className="border border-slate-300 px-2.5 py-1.5">Sigla</th>
              <th className="border border-slate-300 px-2.5 py-1.5">
                Entidad / Tema
              </th>
              <th className="border border-slate-300 px-2.5 py-1.5">
                Categoría
              </th>
              <th className="border border-slate-300 px-2.5 py-1.5">
                Estado de Aprendizaje
              </th>
            </tr>
          </thead>
          <tbody>
            {ENTITIES.map((ent) => {
              const est = state.entities[ent.id];
              const status = est?.validated
                ? "Comprendido (Validado)"
                : est?.explored
                  ? "Explorado (Sin validar)"
                  : "Pendiente";
              return (
                <tr key={ent.id}>
                  <td className="border border-slate-300 px-2.5 py-1.5 font-bold">
                    {ent.acronym}
                  </td>
                  <td className="border border-slate-300 px-2.5 py-1.5">
                    {ent.name}
                  </td>
                  <td className="border border-slate-300 px-2.5 py-1.5">
                    {CATEGORY_LABELS[ent.category]}
                  </td>
                  <td className="border border-slate-300 px-2.5 py-1.5">
                    {status}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* 3. Doubts */}
      <div className="pr-section mb-5">
        <h2 className="mb-2 border-b border-slate-300 pb-1 font-display text-sm font-bold text-[#0B2239]">
          3. Dudas Frecuentes Resueltas y Comprobadas (
          {validatedDoubtsList.length}/{DOUBTS.length})
        </h2>
        {validatedDoubtsList.length > 0 ? (
          <ul className="list-disc space-y-1 pl-5 text-xs">
            {validatedDoubtsList.map((d) => (
              <li key={d.id}>
                <strong>{d.title}</strong> — {d.directAnswer}
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-xs text-slate-600">
            Aún no se han completado micro-comprobaciones en el módulo de dudas.
          </p>
        )}
      </div>

      {/* 4. Quick Reference */}
      <div className="pr-section mb-5">
        <h2 className="mb-2 border-b border-slate-300 pb-1 font-display text-sm font-bold text-[#0B2239]">
          4. Guía Rápida de Referencia (Colombia)
        </h2>
        <table className="w-full border-collapse text-xs">
          <thead>
            <tr className="bg-slate-100 text-left text-[#0B2239]">
              <th className="border border-slate-300 px-2.5 py-1.5">
                Concepto / Sigla
              </th>
              <th className="border border-slate-300 px-2.5 py-1.5">
                Resumen Clave para Recordar
              </th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-slate-300 px-2.5 py-1.5 font-bold">
                BanRep
              </td>
              <td className="border border-slate-300 px-2.5 py-1.5">
                Banca central: controla inflación (meta 3%), emite pesos y define
                tasa de política monetaria.
              </td>
            </tr>
            <tr>
              <td className="border border-slate-300 px-2.5 py-1.5 font-bold">
                SFC
              </td>
              <td className="border border-slate-300 px-2.5 py-1.5">
                Superintendencia Financiera: vigila bancos, CF, CFC, cooperativas
                financieras, SEDPE, AFP, fiduciarias, aseguradoras y bolsa;
                protege al consumidor financiero.
              </td>
            </tr>
            <tr>
              <td className="border border-slate-300 px-2.5 py-1.5 font-bold">
                Fogafín vs. Fogacoop
              </td>
              <td className="border border-slate-300 px-2.5 py-1.5">
                Fogafín protege depósitos hasta $50M por persona/entidad en
                bancos, CF, CFC y SEDPES inscritas. Fogacoop protege ahorros en
                cooperativas de ahorro y crédito vigiladas por Supersolidaria
                (no aportes sociales).
              </td>
            </tr>
            <tr>
              <td className="border border-slate-300 px-2.5 py-1.5 font-bold">
                BVC / nuam y AMV
              </td>
              <td className="border border-slate-300 px-2.5 py-1.5">
                La Bolsa de Colombia integra nuam (Colombia, Chile, Perú); se
                opera vía Sociedades Comisionistas de Bolsa. El AMV certifica
                profesionales del mercado de valores.
              </td>
            </tr>
            <tr>
              <td className="border border-slate-300 px-2.5 py-1.5 font-bold">
                Fiduciarias
              </td>
              <td className="border border-slate-300 px-2.5 py-1.5">
                Administran recursos en patrimonios autónomos (ej. fiducia
                inmobiliaria sobre planos) o FICs. No tienen seguro Fogafín.
              </td>
            </tr>
            <tr>
              <td className="border border-slate-300 px-2.5 py-1.5 font-bold">
                Cesantías
              </td>
              <td className="border border-slate-300 px-2.5 py-1.5">
                1 mes por año trabajado. Intereses (12%) hasta el 31 de enero
                directo al trabajador; consignación al fondo hasta el 14 de
                febrero. Usos: desempleo, vivienda y educación superior.
              </td>
            </tr>
            <tr>
              <td className="border border-slate-300 px-2.5 py-1.5 font-bold">
                IPC, TRM, UVR e IBR
              </td>
              <td className="border border-slate-300 px-2.5 py-1.5">
                IPC = inflación; TRM = pesos por 1 dólar; UVR = unidad ligada al
                IPC usada en vivienda; IBR = tasa interbancaria que reemplaza a
                la DTF.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-5 border-t border-slate-300 pt-2 text-center text-[10px] text-slate-500">
        Generado localmente desde FINANCE — Educación Financiera de Colombia.
        Para guardar en archivo, elige "Guardar como PDF" en la ventana de
        impresión.
      </div>
    </div>
  );
}
