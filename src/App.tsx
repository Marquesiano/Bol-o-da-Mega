import { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { BetGroupId, SectionTabId, ThemeViewProps } from './types';
import { BET_GROUPS } from './data/betsGroups';
import { WelcomeNameModal } from './components/WelcomeNameModal';
import { EditorialView } from './components/themes/EditorialView';
import { ErrorBoundary } from './components/ErrorBoundary';

const NUMBERS_STORAGE_KEY = 'bolao_marked_numbers_v1';
const EDITORIAL_SURFACE = { bg: '#F7F4EE', color: '#1C1917' };

function loadSavedNumbers(): number[] {
  try {
    const raw = localStorage.getItem(NUMBERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const unique: number[] = [];
    for (const item of parsed) {
      if (
        typeof item === 'number' &&
        Number.isInteger(item) &&
        item >= 1 &&
        item <= 60 &&
        !unique.includes(item)
      ) {
        unique.push(item);
      }
    }
    return unique;
  } catch {
    return [];
  }
}

function TrackerApp() {
  const [activeGroupId, setActiveGroupId] = useState<BetGroupId>('grupo-1');
  const [activeTab, setActiveTab] = useState<SectionTabId>('apostas');
  const [markedNumbers, setMarkedNumbers] = useState<number[]>(loadSavedNumbers);
  const [isWelcomeOpen, setIsWelcomeOpen] = useState(true);
  const [greeting, setGreeting] = useState<{
    name: string;
    groupId: BetGroupId;
    groupLabel: string;
  } | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(NUMBERS_STORAGE_KEY, JSON.stringify(markedNumbers));
    } catch {
      // Ignore storage errors
    }
  }, [markedNumbers]);

  useEffect(() => {
    document.documentElement.style.backgroundColor = EDITORIAL_SURFACE.bg;
    document.documentElement.style.color = EDITORIAL_SURFACE.color;
    document.body.style.backgroundColor = EDITORIAL_SURFACE.bg;
    document.body.style.color = EDITORIAL_SURFACE.color;
  }, []);

  function handleToggleNumber(num: number) {
    setMarkedNumbers((prev) =>
      prev.includes(num) ? prev.filter((n) => n !== num) : [...prev, num]
    );
  }

  function handleClearNumbers() {
    setMarkedNumbers([]);
  }

  function handleSelectParticipant(fullName: string, groupId: BetGroupId) {
    const matchedGroup = BET_GROUPS.find((g) => g.id === groupId) ?? BET_GROUPS[0];
    const firstName = fullName.trim().split(/\s+/)[0] || fullName;
    setActiveGroupId(groupId);
    setActiveTab('apostas');
    setIsWelcomeOpen(false);
    setGreeting({ name: firstName, groupId, groupLabel: matchedGroup.label });
  }

  const activeGroup = BET_GROUPS.find((g) => g.id === activeGroupId) ?? BET_GROUPS[0];
  const markedSet = new Set(markedNumbers);

  const totalGames = activeGroup.categories.reduce(
    (sum, cat) => sum + cat.bets.length,
    0
  );
  const bestHits = activeGroup.categories.reduce((maxHits, cat) => {
    for (const bet of cat.bets) {
      const hits = bet.numbers.filter((n) => markedSet.has(n)).length;
      if (hits > maxHits) maxHits = hits;
    }
    return maxHits;
  }, 0);

  const viewProps: ThemeViewProps = {
    activeGroupId,
    activeGroup,
    activeTab,
    markedNumbers,
    totalGames,
    bestHits,
    onSelectGroup: setActiveGroupId,
    onSelectTab: setActiveTab,
    onToggleNumber: handleToggleNumber,
    onClearNumbers: handleClearNumbers,
    onOpenWelcome: () => setIsWelcomeOpen(true),
  };

  return (
    <>
      <EditorialView {...viewProps} />

      {greeting && activeGroupId === greeting.groupId && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-16 left-1/2 -translate-x-1/2 z-40 w-[calc(100vw-2rem)] sm:w-auto max-w-md"
        >
          <div className="px-4 py-2.5 rounded-xl bg-emerald-700 text-white border border-emerald-400/45 shadow-xl flex items-center justify-between gap-3 text-xs sm:text-sm font-medium">
            <div className="flex items-center gap-2 min-w-0">
              <Check className="w-4 h-4 shrink-0 text-emerald-200" aria-hidden="true" />
              <span className="leading-snug">
                Olá, <strong className="font-bold">{greeting.name}</strong>! Você está neste grupo:{' '}
                <strong className="font-bold text-emerald-100 underline underline-offset-2">
                  {greeting.groupLabel}
                </strong>
              </span>
            </div>
            <button
              type="button"
              onClick={() => setGreeting(null)}
              aria-label="Fechar aviso"
              className="p-1 rounded-lg hover:bg-white/15 cursor-pointer shrink-0"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <WelcomeNameModal
        isOpen={isWelcomeOpen}
        theme="editorial"
        onClose={() => setIsWelcomeOpen(false)}
        onSelectParticipant={handleSelectParticipant}
      />
    </>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <TrackerApp />
    </ErrorBoundary>
  );
}
