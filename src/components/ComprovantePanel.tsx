import { useCallback, useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Loader2,
  ShieldCheck,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { BetGroup, GroupDocumentPage } from '../types';
import {
  formatBRL,
  GROUP_DOCUMENTS,
  GROUP_FINANCIALS,
} from '../data/betsGroups';

interface ComprovantePanelProps {
  group: BetGroup;
  onBackToBets: () => void;
}

const WATERMARK_TEXT = 'Sorteio Número 3100 dia 01 de Jan às 11h de 2027';

// Repeating diagonal SVG watermark overlay so the text is visible on screen & screenshots
const WATERMARK_SVG_DATA_URI = (() => {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="520" height="240" viewBox="0 0 520 240">
    <g transform="rotate(-24 260 120)">
      <text x="260" y="72" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="rgba(20, 83, 45, 0.22)" letter-spacing="0.4">${WATERMARK_TEXT}</text>
      <text x="260" y="180" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="rgba(20, 83, 45, 0.22)" letter-spacing="0.4">${WATERMARK_TEXT}</text>
    </g>
  </svg>`;
  return `url("data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}")`;
})();

function triggerAnchorDownload(href: string, filename: string, revokeAfter = false) {
  const link = document.createElement('a');
  link.href = href;
  link.download = filename;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  if (revokeAfter) {
    window.setTimeout(() => URL.revokeObjectURL(href), 5000);
  }
}

async function downloadWatermarkedImage(url: string, filename: string): Promise<void> {
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.crossOrigin = 'anonymous';
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('Falha ao carregar imagem'));
      image.src = url;
    });

    const canvas = document.createElement('canvas');
    const width = img.naturalWidth || img.width;
    const height = img.naturalHeight || img.height;
    canvas.width = width;
    canvas.height = height;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Contexto 2D indisponível');
    }

    // Draw original document photo at full resolution
    ctx.drawImage(img, 0, 0, width, height);

    // Tile diagonal watermark proportionally to image resolution
    const fontSize = Math.max(18, Math.round(width * 0.025));
    const angle = (-24 * Math.PI) / 180;

    ctx.save();
    ctx.font = `700 ${fontSize}px "Plus Jakarta Sans", Arial, sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const measuredWidth = ctx.measureText(WATERMARK_TEXT).width;
    const stepX = Math.max(measuredWidth + fontSize * 4, width * 0.65);
    const stepY = Math.max(fontSize * 9, height * 0.16);

    ctx.translate(width / 2, height / 2);
    ctx.rotate(angle);

    const span = Math.hypot(width, height);
    for (let y = -span; y <= span; y += stepY) {
      const rowOffset = Math.abs(Math.round(y / stepY)) % 2 === 0 ? 0 : stepX / 2;
      for (let x = -span; x <= span; x += stepX) {
        ctx.lineWidth = Math.max(2, fontSize * 0.14);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.30)';
        ctx.strokeText(WATERMARK_TEXT, x + rowOffset, y);

        ctx.fillStyle = 'rgba(20, 83, 45, 0.24)';
        ctx.fillText(WATERMARK_TEXT, x + rowOffset, y);
      }
    }
    ctx.restore();

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob((result) => resolve(result), 'image/jpeg', 0.92)
    );

    if (!blob) {
      throw new Error('Falha ao gerar arquivo');
    }

    const blobUrl = URL.createObjectURL(blob);
    triggerAnchorDownload(blobUrl, filename, true);
  } catch {
    // Graceful fallback if canvas export is unavailable
    triggerAnchorDownload(url, filename);
  }
}

export function ComprovantePanel({
  group,
  onBackToBets,
}: ComprovantePanelProps) {
  const fin = GROUP_FINANCIALS[group.id];
  const docInfo = GROUP_DOCUMENTS[group.id];

  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isZoomed, setIsZoomed] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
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

  const handleDownloadOne = async (page: GroupDocumentPage) => {
    if (downloadingId) return;
    setDownloadingId(page.id);
    try {
      await downloadWatermarkedImage(page.url, page.downloadName);
      setDownloadNotice(`${page.title} baixada com marca d'água.`);
      window.setTimeout(() => setDownloadNotice(null), 4000);
    } finally {
      setDownloadingId(null);
    }
  };

  const handleDownloadAll = async () => {
    if (downloadingId) return;
    setDownloadingId('all');
    try {
      for (let i = 0; i < docInfo.pages.length; i += 1) {
        const page = docInfo.pages[i];
        await downloadWatermarkedImage(page.url, page.downloadName);
        if (i < docInfo.pages.length - 1) {
          await new Promise((resolve) => window.setTimeout(resolve, 300));
        }
      }
      setDownloadNotice("As 2 páginas foram baixadas com marca d'água.");
      window.setTimeout(() => setDownloadNotice(null), 4500);
    } finally {
      setDownloadingId(null);
    }
  };

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="space-y-6">
      {/* Main Institutional Transparency & Signed Declaration Panel */}
      <section
        aria-label={`Documentos e transparência do ${group.label}`}
        className="rounded-2xl border p-5 sm:p-8 space-y-7 bg-white text-[#1C1917] border-[#1C1917]/15 shadow-sm"
      >
        {/* Header & Verification Identity */}
        <header className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 bg-[#F7F4EE] text-[#14532D] border border-[#1C1917]/15">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-mono tabular-nums font-semibold text-[#14532D]">
                  {group.label} · {fin.memberCount} participantes · Documento assinado
                </p>
                <h2 className="text-xl sm:text-2xl tracking-tight text-balance font-display font-semibold text-[#1C1917]">
                  Declaração de Compra em Conjunto
                </h2>
              </div>
            </div>

            <div className="flex flex-col sm:items-end gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleDownloadAll}
                disabled={downloadingId !== null}
                className="min-h-[42px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-70 disabled:cursor-wait whitespace-nowrap bg-[#14532D] hover:bg-[#166534] text-[#F7F4EE] border border-[#14532D] focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:outline-none"
              >
                {downloadingId === 'all' ? (
                  <Loader2 className="w-4 h-4 shrink-0 animate-spin" aria-hidden="true" />
                ) : (
                  <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
                )}
                <span>
                  {downloadingId === 'all' ? 'Preparando...' : 'Baixar as 2 páginas'}
                </span>
              </button>
              {downloadNotice && (
                <p
                  role="status"
                  className="text-xs font-medium text-[#14532D]"
                >
                  {downloadNotice}
                </p>
              )}
            </div>
          </div>

          {/* Unboxed Institutional Metadata Strip */}
          <dl className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4 py-4 border-y text-xs sm:text-sm border-[#1C1917]/12">
            <div className="space-y-0.5">
              <dt className="text-xs font-medium text-[#1C1917]/55">Responsável</dt>
              <dd className="font-semibold leading-snug text-[#1C1917]">
                {docInfo.organizerName}
              </dd>
            </div>
            <div className="space-y-0.5">
              <dt className="text-xs font-medium text-[#1C1917]/55">Cota individual</dt>
              <dd className="font-mono tabular-nums font-semibold text-[#1C1917]">
                {formatBRL(docInfo.quotaValue)}
              </dd>
            </div>
            <div className="space-y-0.5">
              <dt className="text-xs font-medium text-[#1C1917]/55">Participação</dt>
              <dd className="font-mono tabular-nums font-semibold text-[#1C1917]">
                {docInfo.shareFraction} ({docInfo.sharePercent}) por pessoa
              </dd>
            </div>
            <div className="space-y-0.5">
              <dt className="text-xs font-medium text-[#1C1917]/55">Canal da aposta</dt>
              <dd className="font-semibold leading-snug text-[#1C1917]">
                {docInfo.channel}
              </dd>
            </div>
          </dl>

          {/* Formal Explanation */}
          <div className="space-y-2 max-w-[70ch]">
            <p className="text-sm sm:text-[15px] leading-relaxed text-[#1C1917]/80">
              Como a compra das apostas foi realizada online, o sistema de Loterias CAIXA
              não permite registrar o nome de todos os participantes em um único canhoto
              eletrônico. Abaixo está a{' '}
              <strong className="text-[#1C1917]">
                Declaração de Responsabilidade assinada
              </strong>{' '}
              pelo organizador, formalizando a participação e o direito igualitário de cada
              integrante do <strong className="text-[#1C1917]">{group.label}</strong> ao
              rateio de eventual prêmio.
            </p>
            <p className="text-xs font-mono tabular-nums font-semibold text-[#7C5A2C]">
              {WATERMARK_TEXT}
            </p>
          </div>
        </header>

        {/* Signed Document Pages Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {docInfo.pages.map((page, index) => {
            const hasFailed = Boolean(failedImages[page.id]);
            const isDownloading = downloadingId === page.id;

            return (
              <figure key={page.id} className="flex flex-col space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    setIsZoomed(false);
                    setSelectedIndex(index);
                  }}
                  aria-label={`Ampliar ${page.title} da declaração do ${group.label}`}
                  className="group relative block w-full overflow-hidden rounded-xl border p-2.5 sm:p-3 transition-transform duration-200 cursor-zoom-in text-left bg-[#F3EFE6] border-[#1C1917]/14 focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:outline-none"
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
                        {/* Diagonal Watermark Overlay */}
                        <div
                          aria-hidden="true"
                          className="pointer-events-none select-none absolute inset-0"
                          style={{
                            backgroundImage: WATERMARK_SVG_DATA_URI,
                            backgroundRepeat: 'repeat',
                            backgroundSize: '360px auto',
                          }}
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
                    <p className="text-sm font-semibold text-[#1C1917]">
                      {page.title}
                    </p>
                    <p className="text-xs leading-snug text-[#1C1917]/55">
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
                      className="min-h-[38px] px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap bg-[#F7F4EE] hover:bg-[#EFEAE0] text-[#1C1917] border border-[#1C1917]/15 focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:outline-none"
                    >
                      <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Ver</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownloadOne(page)}
                      disabled={downloadingId !== null}
                      className="min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-70 disabled:cursor-wait whitespace-nowrap bg-[#14532D] hover:bg-[#166534] text-[#F7F4EE] border border-[#14532D] focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:outline-none"
                    >
                      {isDownloading ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                      ) : (
                        <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      <span>{isDownloading ? 'Baixando...' : 'Baixar'}</span>
                    </button>
                  </div>
                </figcaption>
              </figure>
            );
          })}
        </div>

        {/* Summary of Signed Guarantees */}
        <div className="pt-5 border-t space-y-3 border-[#1C1917]/12">
          <h3 className="text-sm font-semibold text-[#1C1917]">
            O que este documento registra
          </h3>
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
            <li className="flex items-start gap-2.5">
              <CheckCircle2
                className="w-4 h-4 shrink-0 mt-0.5 text-[#14532D]"
                aria-hidden="true"
              />
              <span className="leading-relaxed text-[#1C1917]/80">
                Divisão igualitária de eventual prêmio líquido:{' '}
                <strong className="font-mono tabular-nums text-[#1C1917]">
                  {docInfo.sharePercent}
                </strong>{' '}
                para cada um dos {fin.memberCount} integrantes.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2
                className="w-4 h-4 shrink-0 mt-0.5 text-[#14532D]"
                aria-hidden="true"
              />
              <span className="leading-relaxed text-[#1C1917]/80">
                Lista nominal completa dos {fin.memberCount} participantes vinculada aos
                comprovantes individuais sob guarda do responsável.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2
                className="w-4 h-4 shrink-0 mt-0.5 text-[#14532D]"
                aria-hidden="true"
              />
              <span className="leading-relaxed text-[#1C1917]/80">
                Documento identificado com marca d&apos;água referente ao{' '}
                <strong className="text-[#1C1917]">
                  Sorteio 3100 · 01/01/2027 às 11h
                </strong>
                .
              </span>
            </li>
          </ul>
        </div>
      </section>

      {/* Financial Summary & Refund Breakdown */}
      <section
        aria-label={`Prestação de contas e reembolso do ${group.label}`}
        className="rounded-2xl border p-5 sm:p-8 space-y-6 bg-white text-[#1C1917] border-[#1C1917]/15 shadow-sm"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="space-y-1">
            <p className="text-xs font-mono tabular-nums font-semibold text-[#14532D]">
              Prestação de contas · {group.label}
            </p>
            <h2 className="text-xl sm:text-2xl tracking-tight font-display font-semibold text-[#1C1917]">
              Fechamento Financeiro e Reembolso
            </h2>
          </div>
          <span className="text-xs font-mono tabular-nums font-semibold text-[#1C1917]/55">
            Devolução via PIX até {fin.refundDeadline}
          </span>
        </div>

        {/* Accounting Equation Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 py-5 border-y border-[#1C1917]/12">
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#1C1917]/55">Valor arrecadado</p>
            <p className="text-lg sm:text-xl font-mono tabular-nums font-bold text-[#1C1917]">
              {formatBRL(fin.collected)}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#1C1917]/55">Valor utilizado</p>
            <p className="text-lg sm:text-xl font-mono tabular-nums font-bold text-[#1C1917]">
              {formatBRL(fin.spent)}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#1C1917]/55">Saldo remanescente</p>
            <p className="text-lg sm:text-xl font-mono tabular-nums font-bold text-[#1C1917]">
              {formatBRL(fin.refundTotal)}
            </p>
          </div>
          <div className="space-y-1">
            <p className="text-xs font-medium text-[#1C1917]/55">
              Reembolso por pessoa
            </p>
            <p className="text-lg sm:text-xl font-mono tabular-nums font-bold text-[#14532D]">
              {formatBRL(fin.refundPerPerson)}
            </p>
          </div>
        </div>

        <div className="rounded-xl p-4 sm:p-5 space-y-2 bg-[#F7F4EE]">
          <p className="text-sm leading-relaxed max-w-[72ch] text-[#1C1917]/80">
            Em razão do atraso no fechamento dos pagamentos, algumas cotas inicialmente
            previstas sofreram alteração por indisponibilidade no momento da compra. Com
            isso, o valor efetivamente utilizado foi ajustado de{' '}
            <strong className="font-mono tabular-nums text-[#1C1917]">
              {formatBRL(fin.collected)}
            </strong>{' '}
            para{' '}
            <strong className="font-mono tabular-nums text-[#1C1917]">
              {formatBRL(fin.spent)}
            </strong>
            , resultando em um saldo de{' '}
            <strong className="font-mono tabular-nums text-[#1C1917]">
              {formatBRL(fin.refundTotal)}
            </strong>{' '}
            a ser rateado igualmente entre os {fin.memberCount} participantes.
          </p>
          <p className="text-sm font-semibold leading-relaxed text-[#1C1917]">
            Cada participante receberá{' '}
            <span className="font-mono tabular-nums text-[#14532D]">
              {formatBRL(fin.refundPerPerson)}
            </span>{' '}
            via PIX até o dia{' '}
            <span className="font-mono tabular-nums">{fin.refundDeadline}</span>.
          </p>
        </div>

        <div className="pt-4 border-t flex items-center justify-between border-[#1C1917]/12">
          <button
            type="button"
            onClick={onBackToBets}
            className="min-h-[40px] px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer text-[#1C1917]/75 hover:text-[#1C1917] hover:bg-[#F7F4EE] focus-visible:ring-2 focus-visible:ring-[#14532D] focus-visible:outline-none"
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

              <button
                type="button"
                onClick={() => handleDownloadOne(selectedPage)}
                disabled={downloadingId !== null}
                className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-white text-slate-900 hover:bg-slate-200 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer disabled:opacity-70 disabled:cursor-wait whitespace-nowrap"
              >
                {downloadingId === selectedPage.id ? (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Download className="w-4 h-4" aria-hidden="true" />
                )}
                <span>
                  {downloadingId === selectedPage.id ? 'Baixando...' : 'Baixar'}
                </span>
              </button>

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

          {/* Image Canvas with aligned watermark overlay */}
          <div
            className={`relative flex-1 overflow-auto flex justify-center p-4 sm:p-6 ${
              isZoomed ? 'items-start cursor-zoom-out' : 'items-center'
            }`}
            onClick={closeLightbox}
          >
            <div
              onClick={(e) => {
                e.stopPropagation();
                setIsZoomed((z) => !z);
              }}
              className={`relative inline-block overflow-hidden rounded-lg shadow-2xl ${
                isZoomed ? 'w-[160%] max-w-[1400px] cursor-zoom-out' : 'cursor-zoom-in'
              }`}
            >
              <img
                src={selectedPage.url}
                alt={selectedPage.alt}
                referrerPolicy="no-referrer"
                className={
                  isZoomed
                    ? 'block w-full h-auto'
                    : 'block max-h-[calc(100vh-140px)] max-w-full w-auto object-contain'
                }
              />
              <div
                aria-hidden="true"
                className="pointer-events-none select-none absolute inset-0"
                style={{
                  backgroundImage: WATERMARK_SVG_DATA_URI,
                  backgroundRepeat: 'repeat',
                  backgroundSize: isZoomed ? '560px auto' : '380px auto',
                }}
              />
            </div>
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
