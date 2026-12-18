import { Check, Clock } from 'lucide-react';
import { BetGroup } from '../types';
import { formatDezena } from '../data/betsGroups';

interface NumbersTrackerProps {
  group: BetGroup;
  markedNumbers: number[];
  onToggleNumber: (num: number) => void;
}

function getPrizeTier(hits: number): string | null {
  if (hits >= 6) return 'Sena';
  if (hits === 5) return 'Quina';
  if (hits === 4) return 'Quadra';
  return null;
}

export function NumbersTracker({
  group,
  markedNumbers,
  onToggleNumber,
}: NumbersTrackerProps) {
  const markedSet = new Set(markedNumbers);

  if (group.categories.length === 0) {
    return (
      <section
        aria-label={`${group.label} em breve`}
        className="py-14 sm:py-16 border-y border-[#f3efe6]/12 text-center space-y-3"
      >
        <div className="w-12 h-12 rounded-2xl bg-[#f3efe6]/8 text-[#b8904a] flex items-center justify-center mx-auto border border-[#b8904a]/30">
          <Clock className="w-5 h-5" aria-hidden="true" />
        </div>
        <div className="space-y-1 max-w-sm mx-auto">
          <h2 className="text-lg font-bold tracking-tight text-[#f3efe6]">
            {group.label} — Em breve disponível
          </h2>
          <p className="text-sm text-[#f3efe6]/65 leading-relaxed">
            Os jogos deste grupo serão publicados aqui em breve.
          </p>
        </div>
      </section>
    );
  }

  return (
    <div className="divide-y divide-[#f3efe6]/12">
      {group.categories.map((category) => (
        <section
          key={category.id}
          aria-label={`Jogos de ${category.dezenasCount} dezenas`}
          className="py-5 first:pt-0 last:pb-0 flex items-stretch gap-3 sm:gap-4"
        >
          {/* Minimalist Vertical Modality Label in Front of the Bets */}
          <div className="w-5 sm:w-6 shrink-0 flex items-center justify-center border-r border-[#b8904a]/25 pr-2 sm:pr-2.5">
            <h2 className="text-xs sm:text-sm font-bold tracking-[0.14em] text-[#b8904a] [writing-mode:vertical-rl] rotate-180 whitespace-nowrap select-none">
              {category.dezenasCount} dezenas
            </h2>
          </div>

          {/* Bet Rows for this Modality */}
          <div className="flex-1 min-w-0 divide-y divide-[#f3efe6]/10">
            {category.bets.map((bet) => {
              const hits = bet.numbers.filter((n) => markedSet.has(n)).length;
              const prizeTier = getPrizeTier(hits);
              const isWinningTier = hits >= 4;

              return (
                <div
                  key={bet.id}
                  className={`py-3.5 first:pt-0.5 last:pb-0.5 space-y-2.5 transition-colors ${
                    isWinningTier
                      ? 'bg-emerald-500/[0.08] px-3 sm:-mx-2 sm:px-3 rounded-2xl'
                      : ''
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-baseline gap-2.5">
                      <span className="text-sm sm:text-base font-bold text-[#f3efe6]">
                        {bet.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className="text-xs text-[#f3efe6]/30"
                      >
                        ·
                      </span>
                      <span className="text-xs font-mono tabular-nums text-[#f3efe6]/55">
                        {category.dezenasCount} números
                      </span>
                    </div>

                    {markedNumbers.length > 0 && (
                      hits > 0 ? (
                        <span className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold font-mono tabular-nums text-emerald-300">
                          <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                          <span>
                            {hits} {hits === 1 ? 'acerto' : 'acertos'}
                            {prizeTier ? ` · ${prizeTier}` : ''}
                          </span>
                        </span>
                      ) : (
                        <span className="text-xs font-mono tabular-nums text-[#f3efe6]/40">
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
                          aria-label={
                            matched
                              ? `Número ${formatDezena(num)} acertado — toque para desmarcar`
                              : `Marcar número ${formatDezena(num)}`
                          }
                          className={`w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded-full font-mono text-xs sm:text-sm tabular-nums inline-flex items-center justify-center transition-all duration-150 active:scale-95 cursor-pointer select-none border font-bold ${
                            matched
                              ? 'bg-emerald-500 border-emerald-300 text-white shadow-[0_0_16px_rgba(16,185,129,0.45)] scale-105'
                              : markedNumbers.length > 0
                                ? 'bg-[#f3efe6]/85 text-[#142844] border-[#f3efe6]/25 hover:bg-[#f3efe6] hover:border-[#b8904a] hover:-translate-y-0.5'
                                : 'bg-[#f3efe6] text-[#142844] border-[#b8904a]/45 shadow-[0_2px_8px_rgba(0,0,0,0.22)] hover:bg-white hover:border-[#b8904a] hover:-translate-y-0.5'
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
  );
}
