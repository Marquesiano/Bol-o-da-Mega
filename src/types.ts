export type BetGroupId = 'grupo-1' | 'grupo-2';

export type SectionTabId = 'apostas' | 'comprovante';

export type VisualThemeId = 'classico' | 'editorial' | 'minimal' | 'esmeralda';

export interface BetLine {
  id: string;
  label: string;
  numbers: number[];
}

export interface BetCategory {
  id: string;
  dezenasCount: number;
  bets: BetLine[];
}

export interface GroupFinancialSummary {
  collected: number;
  spent: number;
  refundTotal: number;
  refundPerPerson: number;
  refundDeadline: string;
  memberCount: number;
}

export interface GroupDocumentPage {
  id: string;
  pageNumber: number;
  title: string;
  subtitle: string;
  url: string;
  downloadName: string;
  alt: string;
}

export interface GroupDocumentsInfo {
  organizerName: string;
  organizerShortName: string;
  quotaValue: number;
  shareFraction: string;
  sharePercent: string;
  channel: string;
  totalCollectedText: string;
  pages: GroupDocumentPage[];
}

export interface BetGroup {
  id: BetGroupId;
  label: string;
  memberCount: number;
  participants: string[];
  categories: BetCategory[];
}

export interface ThemeViewProps {
  activeGroupId: BetGroupId;
  activeGroup: BetGroup;
  activeTab: SectionTabId;
  markedNumbers: number[];
  totalGames: number;
  bestHits: number;
  onSelectGroup: (id: BetGroupId) => void;
  onSelectTab: (tab: SectionTabId) => void;
  onToggleNumber: (num: number) => void;
  onClearNumbers: () => void;
  onOpenWelcome: () => void;
}
