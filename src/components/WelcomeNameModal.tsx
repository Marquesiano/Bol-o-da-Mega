import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Minus, Search, X } from 'lucide-react';
import { BetGroupId, VisualThemeId } from '../types';
import { BET_GROUPS } from '../data/betsGroups';

interface WelcomeNameModalProps {
  isOpen: boolean;
  theme: VisualThemeId;
  onClose: () => void;
  onSelectParticipant: (name: string, groupId: BetGroupId) => void;
}

interface IndexedParticipant {
  displayName: string;
  normalized: string;
  groups: { id: BetGroupId; label: string }[];
}

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

function buildParticipantIndex(): IndexedParticipant[] {
  const map = new Map<string, IndexedParticipant>();

  for (const group of BET_GROUPS) {
    for (const rawName of group.participants) {
      const normalized = normalizeText(rawName);
      const existing = map.get(normalized);
      if (existing) {
        if (!existing.groups.some((g) => g.id === group.id)) {
          existing.groups.push({ id: group.id, label: group.label });
        }
      } else {
        map.set(normalized, {
          displayName: rawName,
          normalized,
          groups: [{ id: group.id, label: group.label }],
        });
      }
    }
  }

  return Array.from(map.values()).sort((a, b) =>
    a.displayName.localeCompare(b.displayName, 'pt-BR', { sensitivity: 'base' })
  );
}

const ALL_PARTICIPANTS = buildParticipantIndex();

const THEME_TOKENS: Record<
  VisualThemeId,
  {
    backdrop: string;
    card: string;
    heading: string;
    muted: string;
    input: string;
    accentText: string;
    accentBtn: string;
    secondaryBtn: string;
    divider: string;
    rowHover: string;
    titleFont: string;
  }
> = {
  classico: {
    backdrop: 'bg-[#091426]/80 backdrop-blur-sm',
    card: 'bg-[#f3efe6] text-[#142844] border-[#b8904a]/45 shadow-2xl',
    heading: 'text-[#142844]',
    muted: 'text-[#142844]/68',
    input:
      'bg-white text-[#142844] placeholder:text-[#142844]/40 border-[#142844]/18 focus:border-[#b8904a] focus:ring-2 focus:ring-[#b8904a]/25',
    accentText: 'text-[#9e7834]',
    accentBtn: 'bg-[#142844] text-[#f3efe6] hover:bg-[#1c3558]',
    secondaryBtn:
      'text-[#142844]/65 hover:text-[#142844] hover:bg-[#142844]/[0.06]',
    divider: 'divide-[#142844]/10 border-[#142844]/12',
    rowHover: 'hover:bg-[#b8904a]/14',
    titleFont: 'font-bold',
  },
  editorial: {
    backdrop: 'bg-[#1C1917]/60 backdrop-blur-sm',
    card: 'bg-[#F7F4EE] text-[#1C1917] border-[#1C1917]/18 shadow-2xl',
    heading: 'text-[#1C1917]',
    muted: 'text-[#1C1917]/65',
    input:
      'bg-white text-[#1C1917] placeholder:text-[#1C1917]/40 border-[#1C1917]/18 focus:border-[#14532D] focus:ring-2 focus:ring-[#14532D]/18',
    accentText: 'text-[#14532D]',
    accentBtn: 'bg-[#14532D] text-[#F7F4EE] hover:bg-[#166534]',
    secondaryBtn:
      'text-[#1C1917]/60 hover:text-[#1C1917] hover:bg-[#1C1917]/[0.06]',
    divider: 'divide-[#1C1917]/10 border-[#1C1917]/12',
    rowHover: 'hover:bg-[#EFECE4]',
    titleFont: 'font-display font-semibold',
  },
  minimal: {
    backdrop: 'bg-slate-900/50 backdrop-blur-sm',
    card: 'bg-white text-slate-900 border-slate-200 shadow-2xl',
    heading: 'text-slate-900',
    muted: 'text-slate-500',
    input:
      'bg-slate-50 text-slate-900 placeholder:text-slate-400 border-slate-200 focus:bg-white focus:border-[#1D4ED8] focus:ring-2 focus:ring-[#1D4ED8]/15',
    accentText: 'text-[#1D4ED8]',
    accentBtn: 'bg-[#1D4ED8] text-white hover:bg-[#1E40AF]',
    secondaryBtn: 'text-slate-500 hover:text-slate-900 hover:bg-slate-100',
    divider: 'divide-slate-100 border-slate-200',
    rowHover: 'hover:bg-blue-50/70',
    titleFont: 'font-bold',
  },
  esmeralda: {
    backdrop: 'bg-[#050B09]/82 backdrop-blur-sm',
    card: 'bg-[#12231D] text-[#F0ECE3] border-[#C9A96E]/35 shadow-2xl',
    heading: 'text-[#F0ECE3]',
    muted: 'text-[#F0ECE3]/65',
    input:
      'bg-[#0B1612] text-[#F0ECE3] placeholder:text-[#F0ECE3]/38 border-[#C9A96E]/25 focus:border-[#C9A96E] focus:ring-2 focus:ring-[#C9A96E]/20',
    accentText: 'text-[#C9A96E]',
    accentBtn: 'bg-[#C9A96E] text-[#0B1612] hover:bg-[#b89659]',
    secondaryBtn:
      'text-[#F0ECE3]/60 hover:text-[#F0ECE3] hover:bg-white/[0.06]',
    divider: 'divide-[#F0ECE3]/10 border-[#F0ECE3]/12',
    rowHover: 'hover:bg-[#C9A96E]/12',
    titleFont: 'font-display font-semibold',
  },
};

export function WelcomeNameModal({
  isOpen,
  theme,
  onClose,
  onSelectParticipant,
}: WelcomeNameModalProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 60);

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const normalizedQuery = normalizeText(query);

  const suggestions = useMemo(() => {
    if (!normalizedQuery) return [];
    const tokens = normalizedQuery.split(/\s+/).filter(Boolean);

    return ALL_PARTICIPANTS.map((entry) => {
      const allTokensMatch = tokens.every((token) =>
        entry.normalized.includes(token)
      );
      if (!allTokensMatch) return null;

      let score = 3;
      if (entry.normalized === normalizedQuery) {
        score = 0;
      } else if (entry.normalized.startsWith(normalizedQuery)) {
        score = 1;
      } else if (
        entry.normalized
          .split(/\s+/)
          .some((word) => word.startsWith(tokens[0]))
      ) {
        score = 2;
      }

      return { entry, score };
    })
      .filter((item): item is { entry: IndexedParticipant; score: number } => item !== null)
      .sort(
        (a, b) =>
          a.score - b.score ||
          a.entry.displayName.localeCompare(b.entry.displayName, 'pt-BR', {
            sensitivity: 'base',
          })
      )
      .slice(0, 8)
      .map((item) => item.entry);
  }, [normalizedQuery]);

  useEffect(() => {
    setActiveIndex(0);
  }, [normalizedQuery]);

  if (!isOpen) return null;

  const tokens = THEME_TOKENS[theme];

  function handleInputKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (suggestions.length === 0) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((prev) => (prev + 1) % suggestions.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((prev) => (prev - 1 + suggestions.length) % suggestions.length);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      const chosen = suggestions[activeIndex];
      if (chosen && chosen.groups.length === 1) {
        onSelectParticipant(chosen.displayName, chosen.groups[0].id);
      }
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-name-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* Click outside backdrop to dismiss */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className={`fixed inset-0 transition-opacity ${tokens.backdrop}`}
      />

      {/* Compact Welcoming Card */}
      <div
        className={`relative z-10 w-full max-w-md rounded-2xl border overflow-hidden ${tokens.card}`}
      >
        <div className="p-5 sm:p-6 space-y-5">
          {/* Header with Minimize Button */}
          <div className="flex items-start justify-between gap-3">
            <div className="space-y-1">
              <h2
                id="welcome-name-title"
                className={`text-xl sm:text-2xl tracking-tight ${tokens.titleFont} ${tokens.heading}`}
              >
                Qual o seu nome?
              </h2>
              <p className={`text-sm leading-relaxed ${tokens.muted}`}>
                Irei te ajudar a localizar seu grupo.
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Minimizar e ver os grupos"
              title="Minimizar"
              className={`min-h-[36px] px-2.5 py-1.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1 transition-colors shrink-0 cursor-pointer ${tokens.secondaryBtn}`}
            >
              <Minus className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">Minimizar</span>
            </button>
          </div>

          {/* Search Input with Clear Trigger */}
          <div className="space-y-2.5">
            <div className="relative">
              <Search
                className={`w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none ${tokens.muted}`}
                aria-hidden="true"
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleInputKeyDown}
                placeholder="Digite seu nome..."
                autoComplete="off"
                aria-label="Seu nome"
                aria-autocomplete="list"
                className={`w-full h-12 pl-10 pr-10 rounded-xl border text-sm font-medium outline-none transition-all ${tokens.input}`}
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    inputRef.current?.focus();
                  }}
                  aria-label="Limpar busca"
                  className={`w-8 h-8 rounded-lg absolute right-2 top-1/2 -translate-y-1/2 flex items-center justify-center transition-colors cursor-pointer ${tokens.secondaryBtn}`}
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            {/* Autocomplete Suggestions List */}
            {normalizedQuery.length > 0 && (
              <div
                role="listbox"
                aria-label="Nomes semelhantes encontrados"
                className={`max-h-64 overflow-y-auto rounded-xl border divide-y ${tokens.divider}`}
              >
                {suggestions.length > 0 ? (
                  suggestions.map((entry, idx) => {
                    const hasMultipleGroups = entry.groups.length > 1;
                    const isHighlighted = idx === activeIndex;

                    return (
                      <div
                        key={entry.normalized}
                        role="option"
                        aria-selected={isHighlighted}
                        onMouseEnter={() => setActiveIndex(idx)}
                        className={`px-3.5 py-2.5 transition-colors ${tokens.rowHover}`}
                      >
                        {hasMultipleGroups ? (
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                            <span className={`text-sm font-semibold truncate ${tokens.heading}`}>
                              {entry.displayName}
                            </span>
                            <div className="flex items-center gap-1.5 shrink-0">
                              {entry.groups.map((grp) => (
                                <button
                                  key={grp.id}
                                  type="button"
                                  onClick={() => onSelectParticipant(entry.displayName, grp.id)}
                                  className={`min-h-[30px] px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap ${tokens.accentBtn}`}
                                >
                                  {grp.label}
                                </button>
                              ))}
                            </div>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              onSelectParticipant(entry.displayName, entry.groups[0].id)
                            }
                            className="w-full flex items-center justify-between gap-3 text-left cursor-pointer"
                          >
                            <span className={`text-sm font-semibold truncate ${tokens.heading}`}>
                              {entry.displayName}
                            </span>
                            <span
                              className={`text-xs font-mono font-bold inline-flex items-center gap-1 shrink-0 whitespace-nowrap ${tokens.accentText}`}
                            >
                              <span>{entry.groups[0].label}</span>
                              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                            </span>
                          </button>
                        )}
                      </div>
                    );
                  })
                ) : (
                  <p className={`px-4 py-4 text-xs text-center leading-relaxed ${tokens.muted}`}>
                    Nenhum nome parecido com <strong className={tokens.heading}>&ldquo;{query}&rdquo;</strong> encontrado.
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Optional Skip Footer */}
          <div className={`pt-3 border-t flex items-center justify-between gap-3 ${tokens.divider}`}>
            <span className={`text-xs ${tokens.muted}`}>
              Opcional — clique fora para fechar
            </span>
            <button
              type="button"
              onClick={onClose}
              className={`text-xs font-semibold underline-offset-4 hover:underline cursor-pointer whitespace-nowrap shrink-0 ${tokens.accentText}`}
            >
              Continuar sem informar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
