import { useState } from 'react';
import { Check, ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import { ThemeViewProps } from '../../types';
import { BET_GROUPS, formatDezena } from '../../data/betsGroups';
import { getPrizeTier } from '../../utils/prizeTier';
import { SectionTabs } from '../SectionTabs';
import { ComprovantePanel } from '../ComprovantePanel';

export function MinimalView({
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
    <div className="min-h-screen bg-[#F4F6FA] text-[#0F172A] flex flex-col">
      {/* Crisp Minimal Top Bar */}
      <header className="sticky top-0 z-30 h-15 bg-white/90 backdrop-blur-lg border-b border-slate-200/90">
        <div className="max-w-5xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-7 h-7 rounded-lg bg-[#1D4ED8] text-white text-xs font-mono font-bold flex items-center justify-center shrink-0">
              F
            </span>
            <span className="text-xs sm:text-base font-bold tracking-tight text-slate-900 leading-tight truncate">
              Fique Rico ou Trabalhe Tentando
            </span>
          </div>

          <div
            role="tablist"
            aria-label="Selecionar grupo"
            className="inline-flex items-center gap-1 p-1 rounded-xl bg-slate-100 border border-slate-200/80 shrink-0"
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
                  className={`min-h-[34px] px-3 sm:px-4 py-1 text-xs rounded-lg transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-white text-[#1D4ED8] font-bold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 font-medium'
                  }`}
                >
                  {group.label}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 sm:px-6 pt-5 sm:pt-6 pb-24 space-y-5 sm:space-y-6">
        <SectionTabs
          theme="minimal"
          activeTab={activeTab}
          onSelectTab={onSelectTab}
          onOpenWelcome={onOpenWelcome}
        />

        {activeTab === 'comprovante' ? (
          <ComprovantePanel
            theme="minimal"
            group={activeGroup}
            onBackToBets={() => onSelectTab('apostas')}
          />
        ) : (
          <>

        {/* Clean Modern Summary Header */}
        <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              Números Apostados
            </h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Toque nos números sorteados para marcar os acertos.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-sm">
            <div className="flex items-center gap-2 font-mono tabular-nums text-xs sm:text-sm font-semibold text-slate-700">
              <span>{activeGroup.label}</span>
              <span aria-hidden="true" className="text-slate-300">
                /
              </span>
              <span>{activeGroup.memberCount} pessoas</span>
              <span aria-hidden="true" className="text-slate-300">
                /
              </span>
              <span className="text-[#1D4ED8]">{totalGames} jogos</span>
            </div>

            {sortedMarked.length > 0 && (
              <button
                type="button"
                onClick={onClearNumbers}
                className="min-h-[36px] px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Limpar ({sortedMarked.length})</span>
              </button>
            )}
          </div>
        </section>

        {/* Live Marked Numbers Strip (Shown Only When Active) */}
        {sortedMarked.length > 0 && (
          <div className="bg-white rounded-2xl border border-slate-200 px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs font-mono tabular-nums text-slate-500">
              Marcados:{' '}
              <span className="text-emerald-700 font-bold">
                {sortedMarked.map(formatDezena).join(' · ')}
              </span>
            </p>
            <span
              className={`text-xs font-mono tabular-nums font-bold ${
                bestHits > 0 ? 'text-emerald-700' : 'text-slate-500'
              }`}
            >
              Melhor jogo: {bestHits} {bestHits === 1 ? 'acerto' : 'acertos'}
            </span>
          </div>
        )}

        {/* Clean Category Sections with Modern 2-Column Bet Cards */}
        <div className="space-y-6">
          {activeGroup.categories.map((category) => (
            <section
              key={category.id}
              aria-label={`Jogos de ${category.dezenasCount} dezenas`}
              className="space-y-3"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="text-sm sm:text-base font-bold text-slate-900 tabular-nums">
                  {category.dezenasCount} dezenas
                </h2>
                <span className="text-xs font-mono tabular-nums text-slate-400 font-medium">
                  {category.bets.length}{' '}
                  {category.bets.length === 1 ? 'jogo' : 'jogos'}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3.5">
                {category.bets.map((bet) => {
                  const hits = bet.numbers.filter((n) => markedSet.has(n)).length;
                  const prizeTier = getPrizeTier(hits);
                  const isWinning = hits >= 4;

                  return (
                    <div
                      key={bet.id}
                      className={`rounded-2xl p-4 sm:p-5 space-y-4 transition-all border ${
                        isWinning
                          ? 'bg-emerald-50/70 border-emerald-300 shadow-xs'
                          : 'bg-white border-slate-200/90 shadow-[0_1px_3px_rgba(15,23,42,0.04)]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-baseline gap-2">
                          <span className="text-sm font-bold text-slate-900">
                            {bet.label}
                          </span>
                          <span className="text-xs font-mono tabular-nums text-slate-400">
                            {category.dezenasCount} números
                          </span>
                        </div>

                        {markedNumbers.length > 0 && (
                          hits > 0 ? (
                            <span className="inline-flex items-center gap-1 text-xs font-mono tabular-nums font-bold text-emerald-700">
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>
                                {hits} {hits === 1 ? 'acerto' : 'acertos'}
                                {prizeTier ? ` · ${prizeTier}` : ''}
                              </span>
                            </span>
                          ) : (
                            <span className="text-xs font-mono tabular-nums text-slate-400">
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
                              className={`w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-full font-mono text-xs sm:text-sm tabular-nums font-semibold inline-flex items-center justify-center transition-all duration-150 active:scale-95 cursor-pointer select-none border ${
                                matched
                                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-[0_3px_10px_rgba(5,150,105,0.3)] scale-105'
                                  : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-[#1D4ED8]/50 hover:bg-blue-50/70 hover:text-[#1D4ED8]'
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

        {/* Collapsible Participants Card */}
        <section
          aria-label={`Participantes do ${activeGroup.label} em ordem alfabética`}
          className="pt-2"
        >
          <div className="bg-white rounded-2xl border border-slate-200/90 overflow-hidden shadow-[0_1px_3px_rgba(15,23,42,0.04)]">
            <button
              type="button"
              onClick={() => setIsListOpen((prev) => !prev)}
              aria-expanded={isListOpen}
              className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-slate-50/80 transition-colors cursor-pointer"
            >
              <div className="space-y-0.5">
                <h2 className="text-sm sm:text-base font-bold text-slate-900">
                  Participantes · {activeGroup.label}
                </h2>
                <p className="text-xs font-mono tabular-nums text-slate-500">
                  {activeGroup.memberCount} pessoas · Ordem alfabética
                </p>
              </div>

              <span className="min-h-[34px] px-3 py-1 rounded-lg bg-slate-100 text-slate-700 text-xs font-semibold inline-flex items-center gap-1.5 shrink-0">
                <span>{isListOpen ? 'Recolher' : 'Expandir'}</span>
                {isListOpen ? (
                  <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                ) : (
                  <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                )}
              </span>
            </button>

            {isListOpen && (
              <div className="px-5 py-3 border-t border-slate-100 grid grid-cols-1 sm:grid-cols-2 sm:gap-x-10 divide-y sm:divide-y-0 divide-slate-100">
                <ol className="divide-y divide-slate-100">
                  {leftColumn.map((name, idx) => (
                    <li
                      key={`min-l-${idx}-${name}`}
                      className="py-2.5 flex items-baseline gap-3 text-sm text-slate-800"
                    >
                      <span className="font-mono text-[11px] tabular-nums text-slate-400 w-5 shrink-0">
                        {(idx + 1).toString().padStart(2, '0')}
                      </span>
                      <span className="font-medium truncate">{name}</span>
                    </li>
                  ))}
                </ol>
                {rightColumn.length > 0 && (
                  <ol className="divide-y divide-slate-100">
                    {rightColumn.map((name, idx) => (
                      <li
                        key={`min-r-${mid + idx}-${name}`}
                        className="py-2.5 flex items-baseline gap-3 text-sm text-slate-800"
                      >
                        <span className="font-mono text-[11px] tabular-nums text-slate-400 w-5 shrink-0">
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
