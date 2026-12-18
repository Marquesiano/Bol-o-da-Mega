import { RotateCcw, Ticket } from 'lucide-react';
import { ThemeViewProps } from '../../types';
import { BET_GROUPS, formatDezena } from '../../data/betsGroups';
import { NumbersTracker } from '../NumbersTracker';
import { ParticipantsDirectory } from '../ParticipantsDirectory';
import { SectionTabs } from '../SectionTabs';
import { ComprovantePanel } from '../ComprovantePanel';

export function ClassicView({
  activeGroupId,
  activeGroup,
  activeTab,
  markedNumbers,
  totalGames,
  bestHits,
  onSelectGroup,
  onSelectTab,
  onToggleNumber,
  onClearNumbers,
  onOpenWelcome,
}: ThemeViewProps) {
  const sortedMarked = [...markedNumbers].sort((a, b) => a - b);

  return (
    <div className="min-h-screen bg-[#142844] text-[#f3efe6] flex flex-col bg-[radial-gradient(ellipse_at_top_right,rgba(184,144,74,0.14),transparent_55%)]">
      {/* Portal Top Bar with Group Switcher */}
      <header className="sticky top-0 z-30 h-14 sm:h-15 bg-[#142844]/92 backdrop-blur-xl border-b border-[#f3efe6]/10">
        <div className="max-w-5xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-xl bg-[#b8904a] text-[#142844] flex items-center justify-center shrink-0">
              <Ticket className="w-4 h-4" aria-hidden="true" />
            </span>
            <span className="text-xs sm:text-base font-bold tracking-tight text-[#f3efe6] leading-tight truncate">
              Fique Rico ou Trabalhe Tentando
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Selecionar grupo"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#0e1e34] border border-[#f3efe6]/12 shrink-0"
          >
            {BET_GROUPS.map((group) => {
              const selected = group.id === activeGroupId;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => onSelectGroup(group.id)}
                  className={`min-h-[36px] px-3 sm:px-4 py-1.5 text-xs rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center justify-center ${
                    selected
                      ? 'bg-[#b8904a] text-[#142844] font-bold shadow-xs'
                      : 'text-[#f3efe6]/80 hover:text-[#f3efe6] font-medium'
                  }`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Fixed Left-Edge Vertical Title (Apostas tab) */}
      {activeTab === 'apostas' && (
        <h1 className="fixed left-2 sm:left-4 top-20 sm:top-24 z-20 text-sm sm:text-lg font-bold tracking-[0.14em] text-[#b8904a] [writing-mode:vertical-rl] rotate-180 whitespace-nowrap select-none pl-1.5 sm:pl-2 border-l border-[#b8904a]/30 pointer-events-none">
          Números Apostados
        </h1>
      )}

      {/* Main Portal Container */}
      <main className="flex-1 w-full max-w-5xl mx-auto pl-10 pr-4 sm:pl-14 sm:pr-6 xl:px-6 pt-4 sm:pt-5 pb-24 space-y-5 sm:space-y-6">
        <SectionTabs
          theme="classico"
          activeTab={activeTab}
          onSelectTab={onSelectTab}
          onOpenWelcome={onOpenWelcome}
        />

        {activeTab === 'comprovante' ? (
          <ComprovantePanel
            theme="classico"
            group={activeGroup}
            onBackToBets={() => onSelectTab('apostas')}
          />
        ) : (
          <>

        {/* Highlighted Group Summary & Concise Tap Instruction */}
        <section
          aria-label="Resumo do grupo ativo"
          className="rounded-2xl bg-[#0e1e34]/90 border border-[#b8904a]/40 px-4 sm:px-5 py-3.5 sm:py-4 space-y-2.5 shadow-lg shadow-black/15"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
              <span className="text-base sm:text-lg font-bold tracking-tight text-[#f3efe6]">
                {activeGroup.label}
              </span>
              <span aria-hidden="true" className="text-[#b8904a] font-bold">
                ·
              </span>
              <span className="text-sm sm:text-base font-mono tabular-nums font-bold text-[#f3efe6]">
                {activeGroup.memberCount} pessoas
              </span>
              {totalGames > 0 && (
                <>
                  <span aria-hidden="true" className="text-[#b8904a] font-bold">
                    ·
                  </span>
                  <span className="text-sm sm:text-base font-mono tabular-nums font-bold text-[#f3efe6]">
                    {totalGames} {totalGames === 1 ? 'jogo' : 'jogos'}
                  </span>
                </>
              )}
            </div>

            {markedNumbers.length > 0 && totalGames > 0 && (
              <span
                className={`text-xs sm:text-sm font-mono tabular-nums font-bold ${
                  bestHits > 0 ? 'text-emerald-300' : 'text-[#f3efe6]/75'
                }`}
              >
                Melhor jogo: {bestHits} {bestHits === 1 ? 'acerto' : 'acertos'}
              </span>
            )}
          </div>

          <div className="pt-2 border-t border-[#f3efe6]/10 flex flex-wrap items-center justify-between gap-2.5">
            <p className="text-xs sm:text-sm font-semibold text-[#f3efe6]/95">
              Toque nos números sorteados para marcar os acertos.
            </p>

            {sortedMarked.length > 0 && (
              <div className="flex flex-wrap items-center gap-2.5">
                <p className="text-xs font-mono tabular-nums text-[#f3efe6]/75">
                  Marcados:{' '}
                  <span className="text-emerald-300 font-bold">
                    {sortedMarked.map(formatDezena).join(' · ')}
                  </span>
                </p>
                <button
                  type="button"
                  onClick={onClearNumbers}
                  className="min-h-[34px] px-3 py-1 rounded-lg bg-[#b8904a] hover:bg-[#a6803e] text-[#142844] text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Limpar ({sortedMarked.length})</span>
                </button>
              </div>
            )}
          </div>
        </section>

        <NumbersTracker
          group={activeGroup}
          markedNumbers={markedNumbers}
          onToggleNumber={onToggleNumber}
        />

        <ParticipantsDirectory group={activeGroup} />
          </>
        )}
      </main>
    </div>
  );
}
