import { Palette } from 'lucide-react';
import { VisualThemeId } from '../types';

interface ThemeOption {
  id: VisualThemeId;
  label: string;
  swatchPrimary: string;
  swatchAccent: string;
}

const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'classico',
    label: 'Clássico',
    swatchPrimary: '#142844',
    swatchAccent: '#b8904a',
  },
  {
    id: 'editorial',
    label: 'Editorial',
    swatchPrimary: '#F7F4EE',
    swatchAccent: '#14532D',
  },
  {
    id: 'minimal',
    label: 'Minimal',
    swatchPrimary: '#FFFFFF',
    swatchAccent: '#1D4ED8',
  },
  {
    id: 'esmeralda',
    label: 'Esmeralda',
    swatchPrimary: '#0C1814',
    swatchAccent: '#C9A96E',
  },
];

interface ThemeSwitcherProps {
  activeTheme: VisualThemeId;
  onSelectTheme: (theme: VisualThemeId) => void;
}

export function ThemeSwitcher({
  activeTheme,
  onSelectTheme,
}: ThemeSwitcherProps) {
  const isLight = activeTheme === 'editorial' || activeTheme === 'minimal';

  const containerClass = isLight
    ? 'bg-white/92 border-stone-900/12 shadow-[0_8px_28px_rgba(15,23,42,0.14)] text-stone-800'
    : activeTheme === 'esmeralda'
      ? 'bg-[#10201A]/94 border-[#C9A96E]/35 shadow-[0_10px_32px_rgba(0,0,0,0.45)] text-[#F0ECE3]'
      : 'bg-[#0e1e34]/94 border-[#b8904a]/40 shadow-[0_10px_32px_rgba(0,0,0,0.45)] text-[#f3efe6]';

  const activeButtonClass = isLight
    ? activeTheme === 'editorial'
      ? 'bg-[#1C1917] text-[#F7F4EE] font-semibold'
      : 'bg-[#1D4ED8] text-white font-semibold'
    : activeTheme === 'esmeralda'
      ? 'bg-[#C9A96E] text-[#0C1814] font-bold'
      : 'bg-[#b8904a] text-[#142844] font-bold';

  const inactiveButtonClass = isLight
    ? 'text-stone-600 hover:text-stone-900 hover:bg-stone-900/5 font-medium'
    : 'text-[#f3efe6]/75 hover:text-[#f3efe6] hover:bg-white/8 font-medium';

  return (
    <nav
      aria-label="Escolher visual do portal"
      className="fixed bottom-3.5 sm:bottom-4 left-1/2 -translate-x-1/2 z-40 max-w-[calc(100vw-1.5rem)]"
    >
      <div
        role="radiogroup"
        aria-label="Modelos visuais"
        className={`flex items-center gap-1 p-1.5 rounded-2xl border backdrop-blur-xl overflow-x-auto ${containerClass}`}
      >
        <span
          aria-hidden="true"
          className={`hidden sm:inline-flex items-center gap-1.5 pl-2.5 pr-1.5 text-[11px] font-semibold whitespace-nowrap shrink-0 ${
            isLight ? 'text-stone-400' : 'text-[#f3efe6]/50'
          }`}
        >
          <Palette className="w-3.5 h-3.5" />
          <span>Visual</span>
        </span>

        {THEME_OPTIONS.map((option) => {
          const isActive = option.id === activeTheme;
          return (
            <button
              key={option.id}
              type="button"
              role="radio"
              aria-checked={isActive}
              onClick={() => onSelectTheme(option.id)}
              className={`min-h-[36px] px-2.5 sm:px-3 py-1.5 rounded-xl text-xs inline-flex items-center gap-1.5 transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                isActive ? activeButtonClass : inactiveButtonClass
              }`}
            >
              <span
                aria-hidden="true"
                className="w-3 h-3 rounded-full shrink-0 border border-black/20 overflow-hidden grid grid-cols-2"
              >
                <span style={{ backgroundColor: option.swatchPrimary }} />
                <span style={{ backgroundColor: option.swatchAccent }} />
              </span>
              <span>{option.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
