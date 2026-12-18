import { Search } from 'lucide-react';
import { SectionTabId, VisualThemeId } from '../types';

interface SectionTabsProps {
  theme: VisualThemeId;
  activeTab: SectionTabId;
  onSelectTab: (tab: SectionTabId) => void;
  onOpenWelcome?: () => void;
}

const THEME_STYLES: Record<
  VisualThemeId,
  {
    wrapper: string;
    active: string;
    inactive: string;
    activeBar: string;
    finder: string;
  }
> = {
  classico: {
    wrapper: 'border-b border-[#f3efe6]/12',
    active: 'text-[#f3efe6] font-bold',
    inactive: 'text-[#f3efe6]/60 hover:text-[#f3efe6]/90 font-medium',
    activeBar: 'bg-[#b8904a]',
    finder: 'text-[#b8904a] hover:text-[#f3efe6]',
  },
  editorial: {
    wrapper: 'border-b border-[#1C1917]/12',
    active: 'text-[#1C1917] font-semibold',
    inactive: 'text-[#1C1917]/50 hover:text-[#1C1917]/85 font-medium',
    activeBar: 'bg-[#14532D]',
    finder: 'text-[#7C5A2C] hover:text-[#14532D]',
  },
  minimal: {
    wrapper: 'border-b border-slate-200',
    active: 'text-[#1D4ED8] font-bold',
    inactive: 'text-slate-500 hover:text-slate-900 font-medium',
    activeBar: 'bg-[#1D4ED8]',
    finder: 'text-slate-500 hover:text-[#1D4ED8]',
  },
  esmeralda: {
    wrapper: 'border-b border-[#F0ECE3]/10',
    active: 'text-[#F0ECE3] font-semibold',
    inactive: 'text-[#F0ECE3]/55 hover:text-[#F0ECE3]/90 font-medium',
    activeBar: 'bg-[#C9A96E]',
    finder: 'text-[#C9A96E] hover:text-[#F0ECE3]',
  },
};

export function SectionTabs({
  theme,
  activeTab,
  onSelectTab,
  onOpenWelcome,
}: SectionTabsProps) {
  const styles = THEME_STYLES[theme];

  return (
    <div className={`flex items-center justify-between gap-4 ${styles.wrapper}`}>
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
            activeTab === 'apostas' ? styles.active : styles.inactive
          }`}
        >
          <span>Apostas</span>
          {activeTab === 'apostas' && (
            <span
              aria-hidden="true"
              className={`absolute left-0 right-0 -bottom-px h-[2px] ${styles.activeBar}`}
            />
          )}
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'comprovante'}
          onClick={() => onSelectTab('comprovante')}
          className={`relative pb-2.5 text-xs sm:text-sm whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
            activeTab === 'comprovante' ? styles.active : styles.inactive
          }`}
        >
          <span>Pagamento e Declaração</span>
          {activeTab === 'comprovante' && (
            <span
              aria-hidden="true"
              className={`absolute left-0 right-0 -bottom-px h-[2px] ${styles.activeBar}`}
            />
          )}
        </button>
      </div>

      {onOpenWelcome && (
        <button
          type="button"
          onClick={onOpenWelcome}
          className={`pb-2.5 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${styles.finder}`}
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
