import { useState } from 'react';
import { ChevronDown, ChevronUp, Users } from 'lucide-react';
import { BetGroup } from '../types';

interface ParticipantsDirectoryProps {
  group: BetGroup;
}

function ParticipantRows({
  names,
  startIndex,
}: {
  names: string[];
  startIndex: number;
}) {
  return (
    <ol className="divide-y divide-[#142844]/10">
      {names.map((name, idx) => (
        <li
          key={`${startIndex + idx}-${name}`}
          className="py-2.5 flex items-baseline gap-3 text-sm text-[#142844]"
        >
          <span className="font-mono text-[11px] tabular-nums text-[#142844]/45 w-5 shrink-0">
            {(startIndex + idx + 1).toString().padStart(2, '0')}
          </span>
          <span className="font-medium leading-snug truncate">{name}</span>
        </li>
      ))}
    </ol>
  );
}

export function ParticipantsDirectory({ group }: ParticipantsDirectoryProps) {
  const [isExpanded, setIsExpanded] = useState(true);

  const mid = Math.ceil(group.participants.length / 2);
  const leftColumn = group.participants.slice(0, mid);
  const rightColumn = group.participants.slice(mid);

  return (
    <section
      aria-label={`Participantes do ${group.label} em ordem alfabética`}
      className="pt-2"
    >
      <div className="bg-[#f3efe6] text-[#142844] rounded-2xl border border-[#b8904a]/40 shadow-lg shadow-black/15 overflow-hidden">
        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          aria-expanded={isExpanded}
          className="w-full px-4 sm:px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-[#142844]/[0.03] transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-9 h-9 rounded-xl bg-[#142844] text-[#b8904a] flex items-center justify-center shrink-0">
              <Users className="w-4 h-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <h2 className="text-sm sm:text-base font-bold tracking-tight text-[#142844] truncate">
                Participantes · {group.label}
              </h2>
              <p className="text-xs font-mono tabular-nums text-[#142844]/65">
                {group.memberCount} pessoas · Ordem alfabética
              </p>
            </div>
          </div>

          <span className="min-h-[36px] px-3 py-1.5 rounded-xl border border-[#142844]/15 bg-white/75 text-[#142844] text-xs font-bold inline-flex items-center gap-1.5 shrink-0 whitespace-nowrap">
            <span>{isExpanded ? 'Recolher' : 'Expandir'}</span>
            {isExpanded ? (
              <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </span>
        </button>

        {isExpanded && (
          <div className="px-4 sm:px-6 py-3 border-t border-[#142844]/12 grid grid-cols-1 sm:grid-cols-2 sm:gap-x-10 divide-y sm:divide-y-0 divide-[#142844]/10">
            <ParticipantRows names={leftColumn} startIndex={0} />
            {rightColumn.length > 0 && (
              <ParticipantRows names={rightColumn} startIndex={mid} />
            )}
          </div>
        )}
      </div>
    </section>
  );
}
