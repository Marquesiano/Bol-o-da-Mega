import { useState } from 'react';
import { Check, ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import { ThemeViewProps } from '../../types';
import { BET_GROUPS, formatDezena } from '../../data/betsGroups';
import { getPrizeTier } from '../../utils/prizeTier';
import { SectionTabs } from '../SectionTabs';
import { ComprovantePanel } from '../ComprovantePanel';

export function EmeraldView({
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
  const [isListOpen, setIsListOpen] = useState(true);

  const markedSet = new Set(markedNumbers);
  const sortedMarked = [...markedNumbers].sort((a, b) => a - b);
  const mid = Math.ceil(activeGroup.participants.length / 2);
  const leftColumn = activeGroup.participants.slice(0, mid);
  const rightColumn = activeGroup.participants.slice(mid);

  return (
    <div className="min-h-screen bg-[#0B1612] text-[#F0ECE3] flex flex-col bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.12),transparent_55%)]">
      {/* Luxury Dark Pine Top Bar */}
      <header className="sticky top-0 z-30 h-15 bg-[#0B1612]/90 backdrop-blur-xl border-b border-[#C9A96E]/18">
        <div className="max-w-5xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
          <span className="font-display text-sm sm:text-xl font-semibold tracking-tight text-[#F0ECE3] leading-tight truncate min-w-0">
            Fique Rico ou Trabalhe Tentando
          </span>

          <div
            role="tablist"
            aria-label="Selecionar grupo"
            className="inline-flex items-center gap-1 p-1 rounded-full bg-[#12231D] border border-[#C9A96E]/25 shrink-0"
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
                  className={`min-h-[34px] px-3.5 sm:px-4 py-1 text-xs rounded-full transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-[#C9A96E] text-[#0B1612] font-bold shadow-xs'
                      : 'text-[#F0ECE3]/75 hover:text-[#F0ECE3] font-medium'
                  }`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 pt-5 sm:pt-6 pb-24 space-y-6 sm:space-y-8">
        <SectionTabs
          theme="esmeralda"
          activeTab={activeTab}
          onSelectTab={onSelectTab}
          onOpenWelcome={onOpenWelcome}
        />

        {activeTab === 'comprovante' ? (
          <ComprovantePanel
            theme="esmeralda"
            group={activeGroup}
            onBackToBets={() => onSelectTab('apostas')}
          />
        ) : (
          <>

        {/* Clean Atmospheric Group Summary */}
        <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#F0ECE3]/10">
          <div className="space-y-1.5">
            <h1 className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-[#F0ECE3]">
              Números Apostados
            </h1>
            <p className="text-xs sm:text-sm text-[#F0ECE3]/70">
              Toque nos números sorteados para marcar os acertos.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="font-mono tabular-nums text-xs sm:text-sm font-semibold text-[#F0ECE3] flex items-center gap-2">
              <span>{activeGroup.label}</span>
              <span aria-hidden="true" className="text-[#C9A96E]">
                ·
              </span>
              <span>{activeGroup.memberCount} pessoas</span>
              <span aria-hidden="true" className="text-[#C9A96E]">
                ·
              </span>
              <span className="text-[#C9A96E]">{totalGames} jogos</span>
            </div>

            {sortedMarked.length > 0 && (
              <button
                type="button"
                onClick={onClearNumbers}
                className="min-h-[36px] px-3.5 py-1.5 rounded-full bg-[#C9A96E] hover:bg-[#b79558] text-[#0B1612] text-xs font-bold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Limpar ({sortedMarked.length})</span>
              </button>
            )}
          </div>
        </section>

        {/* Active Draw Readout */}
        {sortedMarked.length > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-5 py-3 rounded-2xl bg-[#12231D] border border-emerald-500/25 text-xs font-mono tabular-nums">
            <p className="text-[#F0ECE3]/75">
              Marcados:{' '}
              <span className="text-emerald-300 font-bold">
                {sortedMarked.map(formatDezena).join(' · ')}
              </span>
            </p>
            <span
              className={`font-bold ${
                bestHits > 0 ? 'text-emerald-300' : 'text-[#F0ECE3]/65'
              }`}
            >
              Melhor jogo: {bestHits} {bestHits === 1 ? 'acerto' : 'acertos'}
            </span>
          </div>
        )}

        {/* Tonal Dark Pine Bet Panels with Oversized Tabular Modality Count */}
        <div className="space-y-6">
          {activeGroup.categories.map((category) => (
            <section
              key={category.id}
              aria-label={`Jogos de ${category.dezenasCount} dezenas`}
              className="rounded-2xl bg-[#12231D] border border-[#C9A96E]/20 overflow-hidden"
            >
              <div className="px-5 py-3.5 border-b border-[#F0ECE3]/8 flex items-baseline justify-between gap-3">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-2xl font-bold tabular-nums text-[#C9A96E] leading-none">
                    {formatDezena(category.dezenasCount)}
                  </span>
                  <h2 className="text-sm font-semibold text-[#F0ECE3]">
                    dezenas
                  </h2>
                </div>
                <span className="text-xs font-mono tabular-nums text-[#F0ECE3]/55">
                  {category.bets.length}{' '}
                  {category.bets.length === 1 ? 'jogo' : 'jogos'}
                </span>
              </div>

              <div className="divide-y divide-[#F0ECE3]/8">
                {category.bets.map((bet) => {
                  const hits = bet.numbers.filter((n) => markedSet.has(n)).length;
                  const prizeTier = getPrizeTier(hits);
                  const isWinning = hits >= 4;

                  return (
                    <div
                      key={bet.id}
                      className={`px-5 py-4 space-y-3 transition-colors ${
                        isWinning ? 'bg-emerald-500/[0.1]' : ''
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="text-xs sm:text-sm font-semibold text-[#F0ECE3]/90">
                          {bet.label}
                        </span>

                        {markedNumbers.length > 0 && (
                          hits > 0 ? (
                            <span className="inline-flex items-center gap-1 text-xs font-mono tabular-nums font-bold text-emerald-300">
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>
                                {hits} {hits === 1 ? 'acerto' : 'acertos'}
                                {prizeTier ? ` · ${prizeTier}` : ''}
                              </span>
                            </span>
                          ) : (
                            <span className="text-xs font-mono tabular-nums text-[#F0ECE3]/35">
                              0 acertos
                            </span>
                          )
                        )}
                      </div>

                      <div className="flex flex-nowrap items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar py-1 -mx-0.5 px-0.5">
                        {bet.numbers.map((num) => {
                          const matched = markedSet.has(num);
                          return (
                            <button
                              key={num}
                              type="button"
                              onClick={() => onToggleNumber(num)}
                              aria-pressed={matched}
                              className={`w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-full font-mono text-xs sm:text-sm tabular-nums font-bold inline-flex items-center justify-center transition-all duration-150 active:scale-95 cursor-pointer select-none border ${
                                matched
                                  ? 'bg-emerald-500 text-[#0B1612] border-emerald-300 shadow-[0_0_18px_rgba(16,185,129,0.5)] scale-105'
                                  : 'bg-[#0B1612]/70 text-[#F0ECE3] border-[#C9A96E]/28 hover:border-[#C9A96E] hover:bg-[#C9A96E]/15'
                              }`}
                            >
                              {formatDezena(num)}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        {/* Collapsible Participants Panel */}
        <section aria-label={`Participantes do ${activeGroup.label} em ordem alfabética`}>
          <div className="rounded-2xl bg-[#12231D] border border-[#C9A96E]/20 overflow-hidden">
            <button
              type="button"
              onClick={() => setIsListOpen((prev) => !prev)}
              aria-expanded={isListOpen}
              className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-white/[0.03] transition-colors cursor-pointer"
            >
              <div className="space-y-0.5">
                <h2 className="text-sm sm:text-base font-bold text-[#F0ECE3]">
                  Participantes · {activeGroup.label}
                </h2>
                <p className="text-xs font-mono tabular-nums text-[#F0ECE3]/55">
                  {activeGroup.memberCount} pessoas · Ordem alfabética
                </p>
              </div>

              <span className="min-h-[34px] px-3 py-1 rounded-full border border-[#C9A96E]/35 text-[#C9A96E] text-xs font-semibold inline-flex items-center gap-1.5 shrink-0">
                <span>{isListOpen ? 'Recolher' : 'Expandir'}</span>
                {isListOpen ? (
                  <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </span>
            </button>

            {isListOpen && (
              <div className="px-5 py-3 border-t border-[#F0ECE3]/8 grid grid-cols-1 sm:grid-cols-2 sm:gap-x-10 divide-y sm:divide-y-0 divide-[#F0ECE3]/8">
                <ol className="divide-y divide-[#F0ECE3]/8">
                  {leftColumn.map((name, idx) => (
                    <li
                      key={`em-l-${idx}-${name}`}
                      className="py-2.5 flex items-baseline gap-3 text-sm text-[#F0ECE3]/90"
                    >
                      <span className="font-mono text-[11px] tabular-nums text-[#C9A96E]/70 w-5 shrink-0">
                        {(idx + 1).toString().padStart(2, '0')}
                      </span>
                      <span className="font-medium truncate">{name}</span>
                    </li>
                  ))}
                </ol>
                {rightColumn.length > 0 && (
                  <ol className="divide-y divide-[#F0ECE3]/8">
                    {rightColumn.map((name, idx) => (
                      <li
                        key={`em-r-${mid + idx}-${name}`}
                        className="py-2.5 flex items-baseline gap-3 text-sm text-[#F0ECE3]/90"
                      >
                        <span className="font-mono text-[11px] tabular-nums text-[#C9A96E]/70 w-5 shrink-0">
                          {(mid + idx + 1).toString().padStart(2, '0')}
                        </span>
                        <span className="font-medium truncate">{name}</span>
                      </li>
                    ))}
                  </ol>
                )}
              </div>
            )}
          </div>
        </section>
          </>
        )}
      </main>
    </div>
  );
}
