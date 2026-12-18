import { useState } from 'react';
import { Check, ChevronDown, ChevronUp, RotateCcw } from 'lucide-react';
import { ThemeViewProps } from '../../types';
import { BET_GROUPS, formatDezena } from '../../data/betsGroups';
import { getPrizeTier } from '../../utils/prizeTier';
import { SectionTabs } from '../SectionTabs';
import { ComprovantePanel } from '../ComprovantePanel';

export function EditorialView({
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
    <div className="min-h-screen bg-[#F7F4EE] text-[#1C1917] flex flex-col">
      {/* Clean Broadsheet Top Bar */}
      <header className="sticky top-0 z-30 h-15 bg-[#F7F4EE]/92 backdrop-blur-md border-b border-[#1C1917]/12">
        <div className="max-w-5xl mx-auto h-full px-5 sm:px-8 flex items-center justify-between gap-4">
          <span className="font-display text-sm sm:text-xl font-semibold tracking-tight text-[#1C1917] leading-tight truncate min-w-0">
            Fique Rico ou Trabalhe Tentando
          </span>

          <div
            role="tablist"
            aria-label="Selecionar grupo"
            className="inline-flex items-center gap-5 sm:gap-7 shrink-0"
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
                  className={`relative py-2 text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'font-semibold text-[#1C1917]'
                      : 'font-medium text-[#1C1917]/50 hover:text-[#1C1917]/85'
                  }`}
                >
                  <span>{group.label}</span>
                  {selected && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-[15px] h-[2px] bg-[#14532D]"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto px-5 sm:px-8 pt-6 sm:pt-7 pb-24 space-y-8 sm:space-y-10">
        <SectionTabs
          theme="editorial"
          activeTab={activeTab}
          onSelectTab={onSelectTab}
          onOpenWelcome={onOpenWelcome}
        />

        {activeTab === 'comprovante' ? (
          <ComprovantePanel
            theme="editorial"
            group={activeGroup}
            onBackToBets={() => onSelectTab('apostas')}
          />
        ) : (
          <>

        {/* Editorial Hero Header */}
        <section className="space-y-4 pb-6 border-b border-[#1C1917]/15">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <p className="text-xs font-mono tabular-nums text-[#7C5A2C] font-semibold">
                {activeGroup.label} · {activeGroup.memberCount} pessoas · {totalGames}{' '}
                {totalGames === 1 ? 'jogo' : 'jogos'}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#1C1917] text-balance">
                Números Apostados
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {markedNumbers.length > 0 && (
                <div className="text-right space-y-0.5">
                  <p className="text-xs font-mono tabular-nums text-[#1C1917]/55">
                    Melhor jogo
                  </p>
                  <p
                    className={`font-display text-lg font-semibold tabular-nums ${
                      bestHits > 0 ? 'text-[#14532D]' : 'text-[#1C1917]'
                    }`}
                  >
                    {bestHits} {bestHits === 1 ? 'acerto' : 'acertos'}
                  </p>
                </div>
              )}

              {sortedMarked.length > 0 && (
                <button
                  type="button"
                  onClick={onClearNumbers}
                  className="min-h-[40px] px-4 py-2 rounded-lg border border-[#1C1917]/20 bg-white hover:bg-[#1C1917] text-[#1C1917] hover:text-[#F7F4EE] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Limpar ({sortedMarked.length})</span>
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#1C1917]/70">
            <p className="font-medium">
              Toque nos números sorteados para marcar os acertos.
            </p>
            {sortedMarked.length > 0 && (
              <p className="font-mono tabular-nums text-xs">
                <span className="text-[#1C1917]/50">Marcados: </span>
                <span className="text-[#14532D] font-bold">
                  {sortedMarked.map(formatDezena).join(' · ')}
                </span>
              </p>
            )}
          </div>
        </section>

        {/* Clean Archival Bet Sections */}
        <div className="space-y-10">
          {activeGroup.categories.map((category) => (
            <section
              key={category.id}
              aria-label={`Jogos de ${category.dezenasCount} dezenas`}
              className="grid grid-cols-1 md:grid-cols-[160px_minmax(0,1fr)] gap-4 md:gap-8"
            >
              {/* Left Editorial Index Column */}
              <div className="md:pt-1 space-y-1">
                <p className="font-display text-2xl sm:text-3xl font-semibold text-[#1C1917] tabular-nums leading-none whitespace-nowrap">
                  {category.dezenasCount} dezenas
                </p>
                <p className="text-xs font-mono tabular-nums text-[#7C5A2C] font-medium">
                  {category.bets.length}{' '}
                  {category.bets.length === 1 ? 'jogo registrado' : 'jogos registrados'}
                </p>
              </div>

              {/* Right Ticket Rows */}
              <div className="min-w-0 divide-y divide-[#1C1917]/12 border-t md:border-t-0 border-[#1C1917]/12">
                {category.bets.map((bet) => {
                  const hits = bet.numbers.filter((n) => markedSet.has(n)).length;
                  const prizeTier = getPrizeTier(hits);
                  const isWinning = hits >= 4;

                  return (
                    <div
                      key={bet.id}
                      className={`py-5 first:pt-4 md:first:pt-0 space-y-3.5 transition-colors ${
                        isWinning ? 'bg-[#14532D]/[0.06] -mx-3 px-3 rounded-xl' : ''
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <span className="text-sm font-semibold tracking-tight text-[#1C1917]">
                          {bet.label}
                          <span className="ml-2 text-xs font-mono font-normal text-[#1C1917]/45 tabular-nums">
                            · {category.dezenasCount} números
                          </span>
                        </span>

                        {markedNumbers.length > 0 && (
                          hits > 0 ? (
                            <span className="inline-flex items-center gap-1 text-xs font-mono tabular-nums font-bold text-[#14532D]">
                              <Check className="w-3.5 h-3.5" aria-hidden="true" />
                              <span>
                                {hits} {hits === 1 ? 'acerto' : 'acertos'}
                                {prizeTier ? ` · ${prizeTier}` : ''}
                              </span>
                            </span>
                          ) : (
                            <span className="text-xs font-mono tabular-nums text-[#1C1917]/35">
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
                              className={`w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-xl font-mono text-xs sm:text-sm tabular-nums font-semibold inline-flex items-center justify-center transition-all duration-150 active:scale-95 cursor-pointer select-none border ${
                                matched
                                  ? 'bg-[#14532D] text-[#F7F4EE] border-[#14532D] shadow-[0_4px_12px_rgba(20,83,45,0.28)] scale-[1.04]'
                                  : 'bg-white text-[#1C1917] border-[#1C1917]/14 hover:border-[#7C5A2C] hover:bg-[#EFECE4]'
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

        {/* Collapsible Editorial Participants Index */}
        <section
          aria-label={`Participantes do ${activeGroup.label} em ordem alfabética`}
          className="pt-4 border-t border-[#1C1917]/15"
        >
          <button
            type="button"
            onClick={() => setIsListOpen((prev) => !prev)}
            aria-expanded={isListOpen}
            className="w-full py-3 flex items-center justify-between gap-4 text-left cursor-pointer group"
          >
            <div className="space-y-0.5">
              <h2 className="font-display text-lg sm:text-xl font-semibold text-[#1C1917] group-hover:text-[#14532D] transition-colors">
                Participantes · {activeGroup.label}
              </h2>
              <p className="text-xs font-mono tabular-nums text-[#1C1917]/55">
                {activeGroup.memberCount} pessoas · Ordem alfabética
              </p>
            </div>

            <span className="min-h-[36px] px-3.5 py-1.5 rounded-lg border border-[#1C1917]/18 bg-white group-hover:border-[#1C1917]/40 text-xs font-semibold text-[#1C1917] inline-flex items-center gap-1.5 transition-colors shrink-0">
              <span>{isListOpen ? 'Recolher' : 'Expandir'}</span>
              {isListOpen ? (
                <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </span>
          </button>

          {isListOpen && (
            <div className="mt-3 pt-2 grid grid-cols-1 sm:grid-cols-2 sm:gap-x-12 divide-y sm:divide-y-0 divide-[#1C1917]/10">
              <ol className="divide-y divide-[#1C1917]/10">
                {leftColumn.map((name, idx) => (
                  <li
                    key={`ed-l-${idx}-${name}`}
                    className="py-2.5 flex items-baseline gap-3 text-sm text-[#1C1917]"
                  >
                    <span className="font-mono text-[11px] tabular-nums text-[#7C5A2C] w-5 shrink-0">
                      {(idx + 1).toString().padStart(2, '0')}
                    </span>
                    <span className="font-medium truncate">{name}</span>
                  </li>
                ))}
              </ol>
              {rightColumn.length > 0 && (
                <ol className="divide-y divide-[#1C1917]/10">
                  {rightColumn.map((name, idx) => (
                    <li
                      key={`ed-r-${mid + idx}-${name}`}
                      className="py-2.5 flex items-baseline gap-3 text-sm text-[#1C1917]"
                    >
                      <span className="font-mono text-[11px] tabular-nums text-[#7C5A2C] w-5 shrink-0">
                        {(mid + idx + 1).toString().padStart(2, '0')}
                      </span>
                      <span className="font-medium truncate">{name}</span>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          )}
        </section>
          </>
        )}
      </main>
    </div>
  );
}
