import { FileDown } from "lucide-react";
import { TabId } from "../types/finance";

interface HeaderProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  onExportPdf: () => void;
}

const NAV_ITEMS: { id: TabId; label: string }[] = [
  { id: "explore", label: "Entidades" },
  { id: "doubts", label: "Aclarar Dudas" },
  { id: "games", label: "Juegos" },
  { id: "progress", label: "Mi Progreso" },
];

export function Header({ activeTab, onSelectTab, onExportPdf }: HeaderProps) {
  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:gap-8 sm:px-6">
        {/* Zone 1: Single-element Brand Wordmark */}
        <button
          type="button"
          onClick={() => onSelectTab("explore")}
          className="cursor-pointer font-display text-lg font-extrabold tracking-tight text-[#0B2239] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-600"
        >
          FINANCE
        </button>

        {/* Zone 2: 4 Single-line Navigation Links */}
        <nav
          aria-label="Navegación principal"
          className="flex items-center gap-4 overflow-x-auto sm:gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`cursor-pointer border-b-2 py-1.5 text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                  isActive
                    ? "border-emerald-700 text-[#0B2239]"
                    : "border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-900"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="hidden sm:flex items-center shrink-0">
          <button
            type="button"
            onClick={onExportPdf}
            className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#0B2239] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#133554] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Exportar PDF</span>
          </button>
        </div>
      </div>
    </header>
  );
}
