import { Search } from 'lucide-react';
import { SectionTabId } from '../types';

interface SectionTabsProps {
  activeTab: SectionTabId;
  onSelectTab: (tab: SectionTabId) => void;
  onOpenWelcome?: () => void;
}

export function SectionTabs({
  activeTab,
  onSelectTab,
  onOpenWelcome,
}: SectionTabsProps) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-[#1C1917]/12">
      <div
        role="tablist"
        aria-label="Seções do portal"
        className="flex items-center gap-5 sm:gap-6 min-w-0"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'apostas'}
          onClick={() => onSelectTab('apostas')}
          className={`relative pb-2.5 text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
            activeTab === 'apostas'
              ? 'text-[#1C1917] font-semibold'
              : 'text-[#1C1917]/50 hover:text-[#1C1917]/85 font-medium'
          }`}
        >
          <span>Apostas</span>
          {activeTab === 'apostas' && (
            <span
              aria-hidden="true"
              className="absolute left-0 right-0 -bottom-px h-[2px] bg-[#14532D]"
            />
          )}
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'comprovante'}
          onClick={() => onSelectTab('comprovante')}
          className={`relative pb-2.5 text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
            activeTab === 'comprovante'
              ? 'text-[#1C1917] font-semibold'
              : 'text-[#1C1917]/50 hover:text-[#1C1917]/85 font-medium'
          }`}
        >
          <span>Pagamento e Declaração</span>
          {activeTab === 'comprovante' && (
            <span
              aria-hidden="true"
              className="absolute left-0 right-0 -bottom-px h-[2px] bg-[#14532D]"
            />
          )}
        </button>
      </div>

      {onOpenWelcome && (
        <button
          type="button"
          onClick={onOpenWelcome}
          className="pb-2.5 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer text-[#7C5A2C] hover:text-[#14532D]"
          title="Buscar seu nome para localizar seu grupo"
          aria-label="Buscar meu grupo pelo nome"
        >
          <Search className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span className="hidden sm:inline">Achar meu grupo</span>
        </button>
      )}
    </div>
  );
}
