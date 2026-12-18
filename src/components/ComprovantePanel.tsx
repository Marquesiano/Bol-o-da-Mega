import { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  ShieldCheck,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { BetGroup, GroupDocumentPage, VisualThemeId } from '../types';
import {
  formatBRL,
  GROUP_DOCUMENTS,
  GROUP_FINANCIALS,
} from '../data/betsGroups';

interface ComprovantePanelProps {
  theme: VisualThemeId;
  group: BetGroup;
  onBackToBets: () => void;
}

const PANEL_TOKENS: Record<
  VisualThemeId,
  {
    card: string;
    divider: string;
    heading: string;
    text: string;
    muted: string;
    accent: string;
    accentBg: string;
    primaryBtn: string;
    secondaryBtn: string;
    frameBg: string;
    frameBorder: string;
    subtleSurface: string;
    refundValue: string;
    positiveIcon: string;
    backBtn: string;
    titleFont: string;
    focusRing: string;
  }
> = {
  classico: {
    card: 'bg-[#f3efe6] text-[#142844] border-[#b8904a]/40 shadow-xl shadow-black/20',
    divider: 'border-[#142844]/12',
    heading: 'text-[#142844]',
    text: 'text-[#142844]/82',
    muted: 'text-[#142844]/58',
    accent: 'text-[#9e7834]',
    accentBg: 'bg-[#142844] text-[#d6b36a]',
    primaryBtn:
      'bg-[#142844] hover:bg-[#1c3558] text-[#f3efe6] border border-[#142844]',
    secondaryBtn:
      'bg-white/75 hover:bg-white text-[#142844] border border-[#142844]/20',
    frameBg: 'bg-[#e6dfd1]',
    frameBorder: 'border-[#142844]/15',
    subtleSurface: 'bg-[#142844]/[0.04]',
    refundValue: 'text-emerald-800',
    positiveIcon: 'text-emerald-800',
    backBtn:
      'text-[#142844]/80 hover:text-[#142844] hover:bg-[#142844]/[0.06]',
    titleFont: 'font-bold',
    focusRing: 'focus-visible:ring-2 focus-visible:ring-[#b8904a] focus-visible:outline-none',
  },
  editorial: {
    card: 'bg-white text-[#1C1917] border-[#1C1917]/15 shadow-sm',
    divider: 'border-[#1C1917]/12',
    heading: 'text-[#1C1917]',
    text: 'text-[#1C1917]/80',
    muted: 'text-[#1C1917]/55',
    accent: 'text-[#14532D]',
    accentBg: 'bg-[#F7F4EE] text-[#14532D] border border-[#1C1917]/15',
    primaryBtn:
      'bg-[#14532D] hover:bg-[#166534] text-[#F7F4EE] border border-[#14532D]',
    secondaryBtn:
      'bg-[#F7F4EE] hover:bg-[#EFEAE0] text-[#1C1917] border border-[#1C1917]/15',
    frameBg: 'bg-[#F3EFE6]',
    frameBorder: 'border-[#1C1917]/14',
    subtleSurface: 'bg-[#F7F4EE]',
    refundValue: 'text-[#14532D]',
    positiveIcon: 'text-[#14532D]',
    backBtn:
      'text-[#1C1917]/75 hover:text-[#1C1917] hover:bg-[#F7F4EE]',
    titleFont: 'font-display font-semibold',
    focusRing: 'focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:outline-none',
  },
  minimal: {
    card: 'bg-white text-slate-900 border-slate-200 shadow-[0_1px_3px_rgba(15,23,42,0.04)]',
    divider: 'border-slate-200/85',
    heading: 'text-slate-900',
    text: 'text-slate-600',
    muted: 'text-slate-500',
    accent: 'text-[#1D4ED8]',
    accentBg: 'bg-blue-50 text-[#1D4ED8] border border-blue-100',
    primaryBtn:
      'bg-[#1D4ED8] hover:bg-[#1E40AF] text-white border border-[#1D4ED8]',
    secondaryBtn:
      'bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200',
    frameBg: 'bg-slate-100',
    frameBorder: 'border-slate-200',
    subtleSurface: 'bg-slate-50',
    refundValue: 'text-emerald-700',
    positiveIcon: 'text-emerald-700',
    backBtn:
      'text-slate-600 hover:text-slate-900 hover:bg-slate-100',
    titleFont: 'font-bold',
    focusRing: 'focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:outline-none',
  },
  esmeralda: {
    card: 'bg-[#12231D] text-[#F0ECE3] border-[#C9A96E]/25 shadow-xl shadow-black/30',
    divider: 'border-[#F0ECE3]/12',
    heading: 'text-[#F0ECE3]',
    text: 'text-[#F0ECE3]/82',
    muted: 'text-[#F0ECE3]/58',
    accent: 'text-[#C9A96E]',
    accentBg: 'bg-[#0B1612] text-[#C9A96E] border border-[#C9A96E]/35',
    primaryBtn:
      'bg-[#C9A96E] hover:bg-[#d6b87f] text-[#0B1612] border border-[#C9A96E]',
    secondaryBtn:
      'bg-[#0B1612]/70 hover:bg-[#0B1612] text-[#F0ECE3] border border-[#F0ECE3]/18',
    frameBg: 'bg-[#0B1612]',
    frameBorder: 'border-[#C9A96E]/22',
    subtleSurface: 'bg-[#0B1612]/55',
    refundValue: 'text-emerald-300',
    positiveIcon: 'text-emerald-300',
    backBtn:
      'text-[#F0ECE3]/80 hover:text-[#F0ECE3] hover:bg-white/[0.06]',
    titleFont: 'font-display font-semibold',
    focusRing: 'focus-visible:ring-2 focus-visible:ring-[#C9A96E] focus-visible:outline-none',
  },
};

function triggerSingleDownload(url: string, filename: string) {
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export function ComprovantePanel({
  theme,
  group,
  onBackToBets,
}: ComprovantePanelProps) {
  const tokens = PANEL_TOKENS[theme];
  const fin = GROUP_FINANCIALS[group.id];
  const docInfo = GROUP_DOCUMENTS[group.id];

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [downloadNotice, setDownloadNotice] = useState<string | null>(null);

  const selectedPage: GroupDocumentPage | null =
    selectedIndex !== null ? docInfo.pages[selectedIndex] ?? null : null;

  useEffect(() => {
    setSelectedIndex(null);
    setIsZoomed(false);
    setDownloadNotice(null);
  }, [group.id]);

  const closeLightbox = useCallback(() => {
    setSelectedIndex(null);
    setIsZoomed(false);
  }, []);

  const showPrev = useCallback(() => {
    setIsZoomed(false);
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + docInfo.pages.length) % docInfo.pages.length
    );
  }, [docInfo.pages.length]);

  const showNext = useCallback(() => {
    setIsZoomed(false);
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % docInfo.pages.length
    );
  }, [docInfo.pages.length]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        showPrev();
      } else if (event.key === 'ArrowRight') {
        showNext();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedIndex, closeLightbox, showPrev, showNext]);

  const handleDownloadAll = () => {
    docInfo.pages.forEach((page, index) => {
      window.setTimeout(() => {
        triggerSingleDownload(page.url, page.downloadName);
      }, index * 250);
    });
    setDownloadNotice('As 2 páginas da declaração foram enviadas para download.');
    window.setTimeout(() => setDownloadNotice(null), 4500);
  };

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="space-y-6">
      {/* Main Institutional Transparency & Signed Declaration Panel */}
      <section
        aria-label={`Documentos e transparência do ${group.label}`}
        className={`rounded-2xl border p-5 sm:p-8 space-y-7 ${tokens.card}`}
      >
        {/* Header & Verification Identity */}
        <header className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${tokens.accentBg}`}
              >
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <p className={`text-xs font-mono tabular-nums font-semibold ${tokens.accent}`}>
                  {group.label} · {fin.memberCount} participantes · Documento assinado
                </p>
                <h2
                  className={`text-xl sm:text-2xl tracking-tight text-balance ${tokens.titleFont} ${tokens.heading}`}
                >
                  Declaração de Compra em Conjunto
                </h2>
              </div>
            </div>

            <div className="flex flex-col sm:items-end gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleDownloadAll}
                className={`min-h-[42px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${tokens.primaryBtn} ${tokens.focusRing}`}
              >
                <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Baixar as 2 páginas</span>
              </button>
              {downloadNotice && (
                <p
                  role="status"
                  className={`text-xs font-medium ${tokens.positiveIcon}`}
                >
                  {downloadNotice}
                </p>
              )}
            </div>
          </div>

          {/* Unboxed Institutional Metadata Strip */}
          <dl
            className={`grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4 py-4 border-y text-xs sm:text-sm ${tokens.divider}`}
          >
            <div className="space-y-0.5">
              <dt className={`text-xs font-medium ${tokens.muted}`}>Responsável</dt>
              <dd className={`font-semibold leading-snug ${tokens.heading}`}>
                {docInfo.organizerName}
              </dd>
            </div>
            <div className="space-y-0.5">
              <dt className={`text-xs font-medium ${tokens.muted}`}>Cota individual</dt>
              <dd className={`font-mono tabular-nums font-semibold ${tokens.heading}`}>
                {formatBRL(docInfo.quotaValue)}
              </dd>
            </div>
            <div className="space-y-0.5">
              <dt className={`text-xs font-medium ${tokens.muted}`}>Participação</dt>
              <dd className={`font-mono tabular-nums font-semibold ${tokens.heading}`}>
                {docInfo.shareFraction} ({docInfo.sharePercent}) por pessoa
              </dd>
            </div>
            <div className="space-y-0.5">
              <dt className={`text-xs font-medium ${tokens.muted}`}>Canal da aposta</dt>
              <dd className={`font-semibold leading-snug ${tokens.heading}`}>
                {docInfo.channel}
              </dd>
            </div>
          </dl>

          {/* Formal Explanation */}
          <p className={`text-sm sm:text-[15px] leading-relaxed max-w-[70ch] ${tokens.text}`}>
            Como a compra das apostas foi realizada online, o sistema de Loterias CAIXA
            não permite registrar o nome de todos os participantes em um único canhoto
            eletrônico. Abaixo está a{' '}
            <strong className={tokens.heading}>
              Declaração de Responsabilidade assinada
            </strong>{' '}
            pelo organizador, formalizando a participação e o direito igualitário de cada
            integrante do <strong className={tokens.heading}>{group.label}</strong> ao
            rateio de eventual prêmio.
          </p>
        </header>

        {/* Signed Document Pages Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {docInfo.pages.map((page, index) => {
            const hasFailed = Boolean(failedImages[page.id]);
            return (
              <figure key={page.id} className="flex flex-col space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    setIsZoomed(false);
                    setSelectedIndex(index);
                  }}
                  aria-label={`Ampliar ${page.title} da declaração do ${group.label}`}
                  className={`group relative block w-full overflow-hidden rounded-xl border p-2.5 sm:p-3 transition-transform duration-200 cursor-zoom-in text-left ${tokens.frameBg} ${tokens.frameBorder} ${tokens.focusRing}`}
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-white">
                    {hasFailed ? (
                      <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-6 text-center bg-slate-100 text-slate-700">
                        <FileText className="w-10 h-10 text-slate-400" aria-hidden="true" />
                        <div className="space-y-1">
                          <p className="text-sm font-semibold">
                            Declaração · {page.title}
                          </p>
                          <p className="text-xs text-slate-500">
                            Visualização indisponível. Use o botão de download abaixo.
                          </p>
                        </div>
                      </div>
                    ) : (
                      <>
                        <img
                          src={page.url}
                          alt={page.alt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          onError={() => handleImageError(page.id)}
                          className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent px-3.5 py-3 flex items-center justify-between text-white opacity-95 group-hover:opacity-100 transition-opacity">
                          <span className="text-xs font-medium">{page.title}</span>
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
                            <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Ampliar</span>
                          </span>
                        </div>
                      </>
                    )}
                  </div>
                </button>

                <figcaption className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 px-0.5 mt-auto">
                  <div className="min-w-0">
                    <p className={`text-sm font-semibold ${tokens.heading}`}>
                      {page.title}
                    </p>
                    <p className={`text-xs leading-snug ${tokens.muted}`}>
                      {page.subtitle}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setIsZoomed(false);
                        setSelectedIndex(index);
                      }}
                      className={`min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${tokens.secondaryBtn} ${tokens.focusRing}`}
                    >
                      <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Ver</span>
                    </button>
                    <a
                      href={page.url}
                      download={page.downloadName}
                      className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${tokens.primaryBtn} ${tokens.focusRing}`}
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Baixar</span>
                    </a>
                  </div>
                </figcaption>
              </figure>
            );
          })}
        </div>

        {/* Summary of Signed Guarantees */}
        <div className={`pt-5 border-t space-y-3 ${tokens.divider}`}>
          <h3 className={`text-sm font-semibold ${tokens.heading}`}>
            O que este documento registra
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
            <li className="flex items-start gap-2.5">
              <CheckCircle2
                className={`w-4 h-4 shrink-0 mt-0.5 ${tokens.positiveIcon}`}
                aria-hidden="true"
              />
              <span className={`leading-relaxed ${tokens.text}`}>
                Divisão igualitária de eventual prêmio líquido:{' '}
                <strong className={`font-mono tabular-nums ${tokens.heading}`}>
                  {docInfo.sharePercent}
                </strong>{' '}
                para cada um dos {fin.memberCount} integrantes.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2
                className={`w-4 h-4 shrink-0 mt-0.5 ${tokens.positiveIcon}`}
                aria-hidden="true"
              />
              <span className={`leading-relaxed ${tokens.text}`}>
                Lista nominal completa dos {fin.memberCount} participantes vinculada aos
                comprovantes individuais sob guarda do responsável.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2
                className={`w-4 h-4 shrink-0 mt-0.5 ${tokens.positiveIcon}`}
                aria-hidden="true"
              />
              <span className={`leading-relaxed ${tokens.text}`}>
                Compromisso formal de preservar e compartilhar cópia legível do recibo
                oficial assim que liberado pelo sistema.
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Financial Summary & Refund Breakdown */}
      <section
        aria-label={`Prestação de contas e reembolso do ${group.label}`}
        className={`rounded-2xl border p-5 sm:p-8 space-y-6 ${tokens.card}`}
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="space-y-1">
            <p className={`text-xs font-mono tabular-nums font-semibold ${tokens.accent}`}>
              Prestação de contas · {group.label}
            </p>
            <h2
              className={`text-xl sm:text-2xl tracking-tight ${tokens.titleFont} ${tokens.heading}`}
            >
              Fechamento Financeiro e Reembolso
            </h2>
          </div>
          <span className={`text-xs font-mono tabular-nums font-semibold ${tokens.muted}`}>
            Devolução via PIX até {fin.refundDeadline}
          </span>
        </div>

        {/* Accounting Equation Strip */}
        <div
          className={`grid grid-cols-2 lg:grid-cols-4 gap-5 py-5 border-y ${tokens.divider}`}
        >
          <div className="space-y-1">
            <p className={`text-xs font-medium ${tokens.muted}`}>Valor arrecadado</p>
            <p className={`text-lg sm:text-xl font-mono tabular-nums font-bold ${tokens.heading}`}>
              {formatBRL(fin.collected)}
            </p>
          </div>
          <div className="space-y-1">
            <p className={`text-xs font-medium ${tokens.muted}`}>Valor utilizado</p>
            <p className={`text-lg sm:text-xl font-mono tabular-nums font-bold ${tokens.heading}`}>
              {formatBRL(fin.spent)}
            </p>
          </div>
          <div className="space-y-1">
            <p className={`text-xs font-medium ${tokens.muted}`}>Saldo remanescente</p>
            <p className={`text-lg sm:text-xl font-mono tabular-nums font-bold ${tokens.heading}`}>
              {formatBRL(fin.refundTotal)}
            </p>
          </div>
          <div className="space-y-1">
            <p className={`text-xs font-medium ${tokens.muted}`}>
              Reembolso por pessoa
            </p>
            <p className={`text-lg sm:text-xl font-mono tabular-nums font-bold ${tokens.refundValue}`}>
              {formatBRL(fin.refundPerPerson)}
            </p>
          </div>
        </div>

        <div className={`rounded-xl p-4 sm:p-5 space-y-2 ${tokens.subtleSurface}`}>
          <p className={`text-sm leading-relaxed max-w-[72ch] ${tokens.text}`}>
            Em razão do atraso no fechamento dos pagamentos, algumas cotas inicialmente
            previstas sofreram alteração por indisponibilidade no momento da compra. Com
            isso, o valor efetivamente utilizado foi ajustado de{' '}
            <strong className={`font-mono tabular-nums ${tokens.heading}`}>
              {formatBRL(fin.collected)}
            </strong>{' '}
            para{' '}
            <strong className={`font-mono tabular-nums ${tokens.heading}`}>
              {formatBRL(fin.spent)}
            </strong>
            , resultando em um saldo de{' '}
            <strong className={`font-mono tabular-nums ${tokens.heading}`}>
              {formatBRL(fin.refundTotal)}
            </strong>{' '}
            a ser rateado igualmente entre os {fin.memberCount} participantes.
          </p>
          <p className={`text-sm font-semibold leading-relaxed ${tokens.heading}`}>
            Cada participante receberá{' '}
            <span className={`font-mono tabular-nums ${tokens.refundValue}`}>
              {formatBRL(fin.refundPerPerson)}
            </span>{' '}
            via PIX até o dia{' '}
            <span className="font-mono tabular-nums">{fin.refundDeadline}</span>.
          </p>
        </div>

        <div className={`pt-4 border-t flex items-center justify-between ${tokens.divider}`}>
          <button
            type="button"
            onClick={onBackToBets}
            className={`min-h-[40px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer ${tokens.backBtn} ${tokens.focusRing}`}
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Voltar para apostas</span>
          </button>
        </div>
      </section>

      {/* Fullscreen Document Viewer Lightbox */}
      {selectedPage && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${selectedPage.title} — Declaração do ${group.label}`}
          className="fixed inset-0 z-50 flex flex-col bg-black/90 text-white"
          onClick={closeLightbox}
        >
          {/* Top Viewer Toolbar */}
          <div
            className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 border-b border-white/15 bg-black/60 shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="text-sm font-semibold truncate">
                {group.label} · {selectedPage.title}
              </p>
              <p className="text-xs text-white/65 truncate">
                {selectedPage.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setIsZoomed((z) => !z)}
                className="min-h-[38px] px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
              >
                {isZoomed ? (
                  <>
                    <ZoomOut className="w-4 h-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Ajustar</span>
                  </>
                ) : (
                  <>
                    <ZoomIn className="w-4 h-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Aproximar</span>
                  </>
                )}
              </button>

              <a
                href={selectedPage.url}
                download={selectedPage.downloadName}
                className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-white text-slate-900 hover:bg-slate-200 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>Baixar</span>
              </a>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Fechar visualização"
                className="min-h-[38px] min-w-[38px] rounded-lg bg-white/10 hover:bg-white/20 inline-flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Image Canvas */}
          <div
            className={`relative flex-1 overflow-auto flex items-start justify-center p-4 sm:p-6 ${
              isZoomed ? 'cursor-zoom-out' : 'items-center'
            }`}
            onClick={closeLightbox}
          >
            <img
              src={selectedPage.url}
              alt={selectedPage.alt}
              referrerPolicy="no-referrer"
              onClick={(e) => {
                e.stopPropagation();
                setIsZoomed((z) => !z);
              }}
              className={
                isZoomed
                  ? 'w-[160%] max-w-[1400px] h-auto rounded-lg shadow-2xl transition-all duration-200 cursor-zoom-out'
                  : 'max-h-[calc(100vh-140px)] max-w-full w-auto object-contain rounded-lg shadow-2xl transition-all duration-200 cursor-zoom-in'
              }
            />
          </div>

          {/* Bottom Page Switcher */}
          <div
            className="flex items-center justify-center gap-4 px-4 py-3 border-t border-white/15 bg-black/60 shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={showPrev}
              className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              <span>Anterior</span>
            </button>
            <span className="text-xs font-mono tabular-nums text-white/80">
              {selectedIndex + 1} / {docInfo.pages.length}
            </span>
            <button
              type="button"
              onClick={showNext}
              className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <span>Próxima</span>
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
