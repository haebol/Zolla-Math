import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Download,
  FileDown,
  Grid3X3,
  Image as ImageIcon,
  Layers,
  Loader2,
  Printer,
  Scissors,
  Square,
} from 'lucide-react';
import { BinderSizeId, PrintInkMode } from '../types/card';
import { BINDER_PRESETS } from '../data/fractionCards';
import {
  SUMMARY_CARD_ENTRIES,
  SUMMARY_UNIT_GROUPS,
  SummaryCardEntry,
  SummaryUnitId,
} from '../data/summaryCards';
import { ConceptPhotocard } from './ConceptPhotocard';
import { exportElementAsPng, exportPagesAsPdf } from '../utils/exportStudio';

export type { SummaryUnitId };

interface UnitSummarySheetViewProps {
  onBack: () => void;
  initialUnit?: SummaryUnitId;
}

type SummaryFilterId = 'all' | SummaryUnitId;
type SummaryLayoutMode = 'grid_3x3' | 'half_a4_2up' | 'single_a4';

const MM_TO_PX = 96 / 25.4;

const INK_LABELS: Record<PrintInkMode, string> = {
  full: '풀컬러 포카',
  ink_saver: '잉크절약',
  bw_worksheet: '흑백',
};

interface A4Grid3x3SummaryPageProps {
  entries: SummaryCardEntry[];
  widthMm: number;
  heightMm: number;
  tightCut: boolean;
  showCropMarks: boolean;
  showCornerGuide: boolean;
  inkMode: PrintInkMode;
  pageLabel: string;
}

const A4Grid3x3SummaryPage: React.FC<A4Grid3x3SummaryPageProps> = ({
  entries,
  widthMm,
  heightMm,
  tightCut,
  showCropMarks,
  showCornerGuide,
  inkMode,
  pageLabel,
}) => {
  const gapMm = tightCut ? 0 : 4;
  const gridWidthMm = widthMm * 3 + gapMm * 2;
  const gridHeightMm = heightMm * 3 + gapMm * 2;

  return (
    <div
      style={{ width: '210mm', height: '297mm' }}
      className="a4-print-page bg-white flex flex-col items-center justify-center relative box-border select-none"
    >
      <div
        style={{ top: '6.5mm' }}
        className="absolute left-0 right-0 text-center text-[8.5px] text-slate-500 font-body pointer-events-none"
      >
        J-man수학 · 단원별 핵심 총정리 포카 ({widthMm}×{heightMm}mm · {INK_LABELS[inkMode]}) · {pageLabel}
      </div>

      <div
        style={{
          width: `${gridWidthMm}mm`,
          height: `${gridHeightMm}mm`,
        }}
        className="relative"
      >
        {showCropMarks && tightCut && (
          <div className="absolute inset-0 pointer-events-none">
            {[0, 1, 2, 3].map((col) => (
              <React.Fragment key={`v-${col}`}>
                <span
                  style={{ left: `${col * widthMm}mm` }}
                  className="absolute -top-[4mm] w-[0.8px] h-[3.2mm] bg-slate-500"
                />
                <span
                  style={{ left: `${col * widthMm}mm` }}
                  className="absolute -bottom-[4mm] w-[0.8px] h-[3.2mm] bg-slate-500"
                />
              </React.Fragment>
            ))}
            {[0, 1, 2, 3].map((row) => (
              <React.Fragment key={`h-${row}`}>
                <span
                  style={{ top: `${row * heightMm}mm` }}
                  className="absolute -left-[4mm] h-[0.8px] w-[3.2mm] bg-slate-500"
                />
                <span
                  style={{ top: `${row * heightMm}mm` }}
                  className="absolute -right-[4mm] h-[0.8px] w-[3.2mm] bg-slate-500"
                />
              </React.Fragment>
            ))}
          </div>
        )}

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(3, ${widthMm}mm)`,
            gridTemplateRows: `repeat(3, ${heightMm}mm)`,
            gap: `${gapMm}mm`,
          }}
        >
          {entries.slice(0, 9).map((entry, idx) => (
            <div key={`${entry.card.id}-${idx}`} className="relative">
              {showCropMarks && !tightCut && (
                <>
                  <span className="absolute -top-[2mm] left-0 w-[1px] h-[1.5mm] bg-slate-400" />
                  <span className="absolute -top-[2mm] right-0 w-[1px] h-[1.5mm] bg-slate-400" />
                  <span className="absolute -bottom-[2mm] left-0 w-[1px] h-[1.5mm] bg-slate-400" />
                  <span className="absolute -bottom-[2mm] right-0 w-[1px] h-[1.5mm] bg-slate-400" />
                  <span className="absolute top-0 -left-[2mm] h-[1px] w-[1.5mm] bg-slate-400" />
                  <span className="absolute bottom-0 -left-[2mm] h-[1px] w-[1.5mm] bg-slate-400" />
                  <span className="absolute top-0 -right-[2mm] h-[1px] w-[1.5mm] bg-slate-400" />
                  <span className="absolute bottom-0 -right-[2mm] h-[1px] w-[1.5mm] bg-slate-400" />
                </>
              )}
              <ConceptPhotocard
                card={entry.card}
                widthMm={widthMm}
                heightMm={heightMm}
                showCornerGuide={!tightCut && showCornerGuide}
                inkMode={inkMode}
              />
            </div>
          ))}
        </div>
      </div>

      <div
        style={{ bottom: '5mm' }}
        className="absolute left-0 right-0 text-center text-[8.5px] text-slate-500 font-body pointer-events-none"
      >
        J-man수학 | haebol.com · 단원별 총정리 개념포카
      </div>
    </div>
  );
};

interface A4Half2UpSummaryPageProps {
  leftEntry: SummaryCardEntry;
  rightEntry?: SummaryCardEntry;
  inkMode: PrintInkMode;
  pageLabel: string;
}

const A4Half2UpSummaryPage: React.FC<A4Half2UpSummaryPageProps> = ({
  leftEntry,
  rightEntry,
  inkMode,
  pageLabel,
}) => {
  // Exact 275:425 ratio large photocard sized for 1/2 A4 landscape slot (148.5mm × 210mm)
  const cardWidthMm = 104;
  const cardHeightMm = 160.73;

  const renderSlot = (entry: SummaryCardEntry | undefined) => {
    if (!entry) {
      return (
        <div
          style={{ width: '148.5mm', height: '210mm' }}
          className="flex flex-col items-center justify-center p-[8mm] box-border bg-white"
        >
          <div
            style={{ width: `${cardWidthMm}mm`, height: `${cardHeightMm}mm` }}
            className="border-2 border-dashed border-slate-300 flex flex-col items-center justify-center px-6 text-center gap-2"
          >
            <span className="font-game text-sm text-slate-400">총정리 메모 &amp; 나만의 팁</span>
            <div className="w-full space-y-5 mt-4">
              {Array.from({ length: 7 }, (_, i) => (
                <div key={i} className="w-full border-b border-slate-200 h-4" />
              ))}
            </div>
          </div>
        </div>
      );
    }

    return (
      <div
        style={{ width: '148.5mm', height: '210mm' }}
        className="flex flex-col items-center justify-between py-[8.5mm] px-[8mm] box-border bg-white"
      >
        <div className="w-full flex items-center justify-between text-[9px] font-body font-bold text-slate-600 border-b border-slate-300 pb-1">
          <span>
            {entry.gradeTag} · {entry.partLabel}
          </span>
          <span className="font-mono-num">{entry.card.cardCode}</span>
        </div>

        <ConceptPhotocard
          card={entry.card}
          widthMm={cardWidthMm}
          heightMm={cardHeightMm}
          inkMode={inkMode}
        />

        <div className="w-full flex items-center justify-between text-[8.5px] font-body text-slate-500">
          <span>J-man수학 | haebol.com</span>
          <span>1/2 A4 큰 포카 · {INK_LABELS[inkMode]}</span>
        </div>
      </div>
    );
  };

  return (
    <div
      style={{ width: '297mm', height: '210mm' }}
      className="a4-print-page bg-white relative flex box-border select-none"
    >
      {renderSlot(leftEntry)}

      {/* Center Fold / Cut Dashed Line */}
      <div className="absolute top-[5mm] bottom-[5mm] left-1/2 -translate-x-1/2 border-l border-dashed border-slate-400 pointer-events-none" />

      {renderSlot(rightEntry)}

      <div className="absolute bottom-[2mm] left-1/2 -translate-x-1/2 bg-white px-2 text-[8px] text-slate-400 font-mono-num pointer-events-none">
        {pageLabel}
      </div>
    </div>
  );
};

interface A4SingleSummaryPageProps {
  entry: SummaryCardEntry;
  inkMode: PrintInkMode;
  pageLabel: string;
}

const A4SingleSummaryPage: React.FC<A4SingleSummaryPageProps> = ({
  entry,
  inkMode,
  pageLabel,
}) => {
  return (
    <div
      style={{ width: '210mm', height: '297mm' }}
      className="a4-print-page bg-white flex flex-col items-center justify-center relative box-border select-none"
    >
      <div
        style={{ top: '7mm' }}
        className="absolute left-0 right-0 text-center text-[9px] text-slate-500 font-body pointer-events-none"
      >
        J-man수학 · {entry.gradeTag} ({entry.partLabel} · {entry.card.cardCode}) · {INK_LABELS[inkMode]} · {pageLabel}
      </div>

      <ConceptPhotocard
        card={entry.card}
        widthMm={168}
        heightMm={259.6}
        inkMode={inkMode}
      />

      <div
        style={{ bottom: '5mm' }}
        className="absolute left-0 right-0 text-center text-[8.5px] text-slate-500 font-body pointer-events-none"
      >
        J-man수학 | haebol.com · 원본 크기 총정리 포카
      </div>
    </div>
  );
};

export const UnitSummarySheetView: React.FC<UnitSummarySheetViewProps> = ({
  onBack,
  initialUnit,
}) => {
  const [unitFilter, setUnitFilter] = useState<SummaryFilterId>(initialUnit ?? 'all');
  const [layoutMode, setLayoutMode] = useState<SummaryLayoutMode>('grid_3x3');
  const [inkMode, setInkMode] = useState<PrintInkMode>('full');
  const [binderSize, setBinderSize] = useState<BinderSizeId>('daiso_55x85');
  const [tightCut, setTightCut] = useState<boolean>(false);
  const [showCropMarks, setShowCropMarks] = useState<boolean>(true);
  const [showCornerGuide, setShowCornerGuide] = useState<boolean>(false);
  const [fill9Copies, setFill9Copies] = useState<boolean>(false);
  const [currentPageIdx, setCurrentPageIdx] = useState<number>(0);

  const [exportState, setExportState] = useState<{
    busy: boolean;
    label: string;
  }>({ busy: false, label: '' });

  const [stagingPageIdx, setStagingPageIdx] = useState<number | null>(null);
  const [stagingSingleCardIdx, setStagingSingleCardIdx] = useState<number | null>(null);
  const previewAreaRef = useRef<HTMLDivElement>(null);
  const previewTargetRef = useRef<HTMLDivElement>(null);
  const stagingRef = useRef<HTMLDivElement>(null);
  const resolveStagingRef = useRef<((el: HTMLDivElement | null) => void) | null>(null);
  const singleCardRef = useRef<HTMLDivElement>(null);
  const resolveSingleCardRef = useRef<((el: HTMLDivElement | null) => void) | null>(null);

  const [previewWidth, setPreviewWidth] = useState<number>(() =>
    typeof window === 'undefined'
      ? 960
      : Math.min(1152, Math.max(280, window.innerWidth - 24))
  );

  useEffect(() => {
    const el = previewAreaRef.current;
    if (!el) return;
    const updateWidth = () => {
      if (el.clientWidth > 0) setPreviewWidth(el.clientWidth);
    };
    updateWidth();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(updateWidth);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  useEffect(() => {
    if (stagingPageIdx !== null && resolveStagingRef.current) {
      const resolveFn = resolveStagingRef.current;
      resolveStagingRef.current = null;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTimeout(() => {
            resolveFn(stagingRef.current);
          }, 45);
        });
      });
    }
  }, [stagingPageIdx]);

  useEffect(() => {
    if (stagingSingleCardIdx !== null && resolveSingleCardRef.current) {
      const resolveFn = resolveSingleCardRef.current;
      resolveSingleCardRef.current = null;
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setTimeout(() => {
            resolveFn(singleCardRef.current);
          }, 45);
        });
      });
    }
  }, [stagingSingleCardIdx]);

  const filteredEntries = useMemo(() => {
    if (unitFilter === 'all') return [...SUMMARY_CARD_ENTRIES];
    return SUMMARY_CARD_ENTRIES.filter((e) => e.unitId === unitFilter);
  }, [unitFilter]);

  const activePreset =
    BINDER_PRESETS.find((p) => p.id === binderSize) ?? BINDER_PRESETS[0];

  // Build printable pages according to layoutMode
  const pages = useMemo(() => {
    if (layoutMode === 'grid_3x3') {
      const list =
        fill9Copies && filteredEntries.length > 0 && filteredEntries.length < 9
          ? Array.from(
              { length: 9 },
              (_, i) => filteredEntries[i % filteredEntries.length]
            )
          : filteredEntries;
      const chunks: SummaryCardEntry[][] = [];
      for (let i = 0; i < list.length; i += 9) {
        chunks.push(list.slice(i, i + 9));
      }
      return chunks.map((chunk, idx) => ({
        kind: 'grid_3x3' as const,
        entries: chunk,
        label: `3×3 포카 (${idx + 1}/${chunks.length}쪽)`,
      }));
    }

    if (layoutMode === 'half_a4_2up') {
      const pairs: { left: SummaryCardEntry; right?: SummaryCardEntry }[] = [];
      for (let i = 0; i < filteredEntries.length; i += 2) {
        pairs.push({
          left: filteredEntries[i],
          right: filteredEntries[i + 1],
        });
      }
      return pairs.map((pair, idx) => ({
        kind: 'half_a4_2up' as const,
        left: pair.left,
        right: pair.right,
        label: `1/2 A4 큰 포카 (${idx + 1}/${pairs.length}쪽)`,
      }));
    }

    return filteredEntries.map((entry, idx) => ({
      kind: 'single_a4' as const,
      entry,
      label: `원본 포카 ${entry.card.cardCode} (${idx + 1}/${filteredEntries.length}쪽)`,
    }));
  }, [layoutMode, filteredEntries, fill9Copies]);

  const totalPages = Math.max(1, pages.length);
  const safePageIdx = Math.min(currentPageIdx, totalPages - 1);

  useEffect(() => {
    setCurrentPageIdx(0);
  }, [unitFilter, layoutMode, fill9Copies]);

  const isLandscape = layoutMode === 'half_a4_2up';
  const baseWidthMm = isLandscape ? 297 : 210;
  const baseHeightMm = isLandscape ? 210 : 297;
  const basePreviewWidthPx = baseWidthMm * MM_TO_PX;
  const basePreviewHeightPx = baseHeightMm * MM_TO_PX;
  const availableW = Math.max(280, previewWidth - 8);
  const previewScale = Math.min(1, availableW / basePreviewWidthPx);

  const renderPageCanvas = (pageIdx: number) => {
    const page = pages[pageIdx] ?? pages[0];
    if (!page) return null;

    if (page.kind === 'grid_3x3') {
      return (
        <A4Grid3x3SummaryPage
          entries={page.entries}
          widthMm={activePreset.widthMm}
          heightMm={activePreset.heightMm}
          tightCut={tightCut}
          showCropMarks={showCropMarks}
          showCornerGuide={showCornerGuide}
          inkMode={inkMode}
          pageLabel={`${pageIdx + 1}/${totalPages}쪽`}
        />
      );
    }

    if (page.kind === 'half_a4_2up') {
      return (
        <A4Half2UpSummaryPage
          leftEntry={page.left}
          rightEntry={page.right}
          inkMode={inkMode}
          pageLabel={`${pageIdx + 1}/${totalPages}쪽`}
        />
      );
    }

    return (
      <A4SingleSummaryPage
        entry={page.entry}
        inkMode={inkMode}
        pageLabel={`${pageIdx + 1}/${totalPages}쪽`}
      />
    );
  };

  const getStagingElementAt = (idx: number): Promise<HTMLDivElement | null> => {
    return new Promise((resolve) => {
      resolveStagingRef.current = resolve;
      setStagingPageIdx(idx);
    });
  };

  const handleSaveCurrentPng = async () => {
    if (!previewTargetRef.current || exportState.busy) return;
    setExportState({ busy: true, label: '현재 쪽 PNG 생성 중...' });
    try {
      await exportElementAsPng(
        previewTargetRef.current,
        `Jman_총정리포카_${unitFilter}_${layoutMode}_p${safePageIdx + 1}.png`
      );
    } finally {
      setExportState({ busy: false, label: '' });
    }
  };

  const handleSaveSingleCardPng = async (entryIdx: number) => {
    if (exportState.busy) return;
    const entry = filteredEntries[entryIdx];
    if (!entry) return;
    setExportState({
      busy: true,
      label: `${entry.card.cardCode} 포카 PNG 저장 중...`,
    });
    try {
      const el = await new Promise<HTMLDivElement | null>((resolve) => {
        resolveSingleCardRef.current = resolve;
        setStagingSingleCardIdx(entryIdx);
      });
      if (el) {
        await exportElementAsPng(
          el,
          `Jman_총정리_${entry.card.cardCode}_${entry.unitLabel}.png`,
          4
        );
      }
    } finally {
      setStagingSingleCardIdx(null);
      setExportState({ busy: false, label: '' });
    }
  };

  const handleSaveCurrentPdf = async () => {
    if (!previewTargetRef.current || exportState.busy) return;
    setExportState({ busy: true, label: '현재 쪽 PDF 생성 중...' });
    try {
      await exportPagesAsPdf(
        async () => previewTargetRef.current,
        1,
        isLandscape ? 'landscape' : 'portrait',
        `Jman_총정리포카_${unitFilter}_${layoutMode}_p${safePageIdx + 1}.pdf`
      );
    } finally {
      setExportState({ busy: false, label: '' });
    }
  };

  const handleSaveAllPdf = async () => {
    if (exportState.busy) return;
    setExportState({
      busy: true,
      label: `전체 PDF 준비 중 (0/${totalPages})...`,
    });
    try {
      await exportPagesAsPdf(
        getStagingElementAt,
        totalPages,
        isLandscape ? 'landscape' : 'portrait',
        `Jman_총정리포카_${unitFilter}_${layoutMode}_전체.pdf`,
        (cur, tot) =>
          setExportState({ busy: true, label: `전체 PDF 생성 중 (${cur}/${tot})...` })
      );
    } finally {
      setStagingPageIdx(null);
      setExportState({ busy: false, label: '' });
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="no-print max-w-[1280px] mx-auto px-3 sm:px-5 py-3 space-y-3">
        {/* Top Toolbar */}
        <div className="bg-white border border-slate-300 p-3 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <button
                type="button"
                onClick={onBack}
                className="h-8 px-2.5 border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
                <span>목록</span>
              </button>
              <div className="min-w-0">
                <h1 className="font-game text-base sm:text-lg text-slate-900 truncate">
                  실험실 · 총정리 개념포카 (2-2 구구단 · 3-2 전 단원 8장)
                </h1>
                <p className="text-[11px] font-body text-slate-500 truncate">
                  기존 J-man 수학 개념카드 규격·만화 레이아웃 그대로 핵심만 압축했습니다. (2-2 곱셈구구 · 3-2 분수는 가독성을 위해 2장 분할)
                </p>
              </div>
            </div>

            {/* Export & Print Buttons */}
            <div className="flex flex-wrap items-center gap-1.5 shrink-0">
              {exportState.busy && (
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-violet-700 px-2">
                  <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
                  <span>{exportState.label}</span>
                </span>
              )}
              <button
                type="button"
                disabled={exportState.busy}
                onClick={handleSaveCurrentPng}
                className="h-8 px-2.5 border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
              >
                <ImageIcon className="w-3.5 h-3.5 shrink-0" />
                <span>현재쪽 PNG</span>
              </button>
              <button
                type="button"
                disabled={exportState.busy}
                onClick={handleSaveCurrentPdf}
                className="h-8 px-2.5 border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
              >
                <FileDown className="w-3.5 h-3.5 shrink-0" />
                <span>현재쪽 PDF</span>
              </button>
              <button
                type="button"
                disabled={exportState.busy}
                onClick={handleSaveAllPdf}
                className="h-8 px-2.5 border border-slate-900 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
              >
                <FileDown className="w-3.5 h-3.5 shrink-0" />
                <span>전체 PDF ({totalPages}쪽)</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="h-8 px-3 border border-violet-700 bg-violet-600 hover:bg-violet-700 text-white text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5 shrink-0" />
                <span>인쇄</span>
              </button>
            </div>
          </div>

          {/* Unit Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-slate-200">
            <button
              type="button"
              onClick={() => setUnitFilter('all')}
              className={`h-8 px-2.5 border text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                unitFilter === 'all'
                  ? 'border-slate-900 bg-slate-900 text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              전체 ({SUMMARY_CARD_ENTRIES.length}장)
            </button>
            {SUMMARY_UNIT_GROUPS.map((u) => {
              const active = unitFilter === u.unitId;
              return (
                <button
                  key={u.unitId}
                  type="button"
                  onClick={() => setUnitFilter(u.unitId)}
                  className={`h-8 px-2.5 border text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    active
                      ? 'border-violet-700 bg-violet-600 text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {u.tabLabel}
                </button>
              );
            })}
          </div>

          {/* Print Layout & Ink Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-slate-200 text-xs">
            <div className="flex flex-wrap items-center gap-1.5">
              {/* Layout Mode */}
              <div className="inline-flex border border-slate-300 bg-slate-50">
                <button
                  type="button"
                  onClick={() => setLayoutMode('grid_3x3')}
                  className={`h-7 px-2.5 font-bold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer ${
                    layoutMode === 'grid_3x3'
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-700 hover:bg-white'
                  }`}
                >
                  <Grid3X3 className="w-3.5 h-3.5 shrink-0" />
                  <span>3×3 포카 (세로 A4)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLayoutMode('half_a4_2up')}
                  className={`h-7 px-2.5 font-bold inline-flex items-center gap-1 whitespace-nowrap border-l border-slate-300 cursor-pointer ${
                    layoutMode === 'half_a4_2up'
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-700 hover:bg-white'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5 shrink-0" />
                  <span>큰 포카 2장씩 (1/2 A4)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLayoutMode('single_a4')}
                  className={`h-7 px-2.5 font-bold inline-flex items-center gap-1 whitespace-nowrap border-l border-slate-300 cursor-pointer ${
                    layoutMode === 'single_a4'
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-700 hover:bg-white'
                  }`}
                >
                  <Square className="w-3.5 h-3.5 shrink-0" />
                  <span>원본 1장 (세로 A4)</span>
                </button>
              </div>

              {/* Ink Mode */}
              <div className="inline-flex border border-slate-300 bg-slate-50">
                {(
                  [
                    { id: 'full', label: '풀컬러 (포카)' },
                    { id: 'ink_saver', label: '잉크절약' },
                    { id: 'bw_worksheet', label: '흑백' },
                  ] as const
                ).map((opt, idx) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setInkMode(opt.id)}
                    className={`h-7 px-2.5 font-bold whitespace-nowrap cursor-pointer ${
                      idx > 0 ? 'border-l border-slate-300' : ''
                    } ${
                      inkMode === opt.id
                        ? 'bg-violet-600 text-white'
                        : 'text-slate-700 hover:bg-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              {/* Grid 3x3 Options */}
              {layoutMode === 'grid_3x3' && (
                <>
                  <select
                    aria-label="포카 규격 선택"
                    value={binderSize}
                    onChange={(e) => setBinderSize(e.target.value as BinderSizeId)}
                    className="h-7 px-2 border border-slate-300 bg-white font-bold text-slate-800 cursor-pointer"
                  >
                    {BINDER_PRESETS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.label} ({p.widthMm}×{p.heightMm})
                      </option>
                    ))}
                  </select>

                  <button
                    type="button"
                    onClick={() => setTightCut((v) => !v)}
                    className={`h-7 px-2 border font-bold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer ${
                      tightCut
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <Scissors className="w-3 h-3 shrink-0" />
                    <span>0mm</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowCropMarks((v) => !v)}
                    className={`h-7 px-2 border font-bold whitespace-nowrap cursor-pointer ${
                      showCropMarks
                        ? 'border-slate-900 bg-slate-900 text-white'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    재단선
                  </button>

                  {!tightCut && (
                    <button
                      type="button"
                      onClick={() => setShowCornerGuide((v) => !v)}
                      className={`h-7 px-2 border font-bold whitespace-nowrap cursor-pointer ${
                        showCornerGuide
                          ? 'border-slate-900 bg-slate-900 text-white'
                          : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      R3
                    </button>
                  )}

                  {filteredEntries.length < 9 && (
                    <button
                      type="button"
                      onClick={() => setFill9Copies((v) => !v)}
                      title="선택한 단원 카드를 반복해서 9칸(A4 1장) 가득 채웁니다"
                      className={`h-7 px-2 border font-bold whitespace-nowrap cursor-pointer ${
                        fill9Copies
                          ? 'border-violet-700 bg-violet-600 text-white'
                          : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      9칸 채우기(반복)
                    </button>
                  )}
                </>
              )}
            </div>

            {/* Pagination */}
            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                disabled={safePageIdx <= 0}
                onClick={() => setCurrentPageIdx(Math.max(0, safePageIdx - 1))}
                aria-label="이전 페이지"
                className="w-7 h-7 border border-slate-300 bg-white text-slate-800 inline-flex items-center justify-center disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <span className="px-2 font-mono-num font-bold text-slate-800 whitespace-nowrap">
                {safePageIdx + 1} / {totalPages} 쪽
              </span>
              <button
                type="button"
                disabled={safePageIdx >= totalPages - 1}
                onClick={() =>
                  setCurrentPageIdx(Math.min(totalPages - 1, safePageIdx + 1))
                }
                aria-label="다음 페이지"
                className="w-7 h-7 border border-slate-300 bg-white text-slate-800 inline-flex items-center justify-center disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Individual Card Strip (Direct Card Preview & 1-Card PNG Export) */}
          <div className="pt-2 border-t border-slate-200">
            <div className="flex items-center justify-between gap-2 mb-2">
              <span className="font-game text-xs text-slate-800">
                수록된 총정리 포카 ({filteredEntries.length}장) — 개별 포카 PNG 바로 저장 가능
              </span>
              <span className="text-[11px] font-body text-slate-500 hidden sm:inline">
                아래 A4 인쇄 시트 미리보기와 별개로 개별 포카 1장만 고화질 PNG로 저장할 수 있습니다.
              </span>
            </div>
            <div className="flex gap-2.5 overflow-x-auto pb-1.5">
              {filteredEntries.map((entry, idx) => (
                <div
                  key={entry.card.id}
                  className="shrink-0 bg-slate-50 border border-slate-300 p-1.5 flex flex-col items-center gap-1.5"
                >
                  <ConceptPhotocard
                    card={entry.card}
                    widthPx={156}
                    inkMode={inkMode}
                  />
                  <div className="w-full flex items-center justify-between gap-1">
                    <span className="font-mono-num text-[10px] font-bold text-slate-700 truncate">
                      {entry.card.cardCode}
                    </span>
                    <button
                      type="button"
                      disabled={exportState.busy}
                      onClick={() => handleSaveSingleCardPng(idx)}
                      className="h-6 px-1.5 border border-slate-900 bg-white hover:bg-slate-900 hover:text-white text-slate-900 text-[10px] font-bold inline-flex items-center gap-0.5 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-40 transition-colors"
                    >
                      <Download className="w-2.5 h-2.5 shrink-0" />
                      <span>PNG</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Responsive Scaled WYSIWYG A4 Sheet Preview */}
        <div ref={previewAreaRef} className="w-full pt-1 flex justify-center">
          <div
            style={{
              width: `${Math.round(basePreviewWidthPx * previewScale)}px`,
              height: `${Math.round(basePreviewHeightPx * previewScale)}px`,
            }}
            className="relative border border-slate-300 shadow-sm bg-white overflow-hidden shrink-0"
          >
            <div
              style={{
                transform: `scale(${previewScale})`,
                transformOrigin: 'top left',
              }}
            >
              <div ref={previewTargetRef} className="inline-block">
                {renderPageCanvas(safePageIdx)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Off-screen Staging Target for Multi-Page PDF Export */}
      {stagingPageIdx !== null && (
        <div
          aria-hidden="true"
          className="fixed -left-[99999px] top-0 pointer-events-none bg-white"
        >
          <div ref={stagingRef}>{renderPageCanvas(stagingPageIdx)}</div>
        </div>
      )}

      {/* Off-screen Staging Target for High-Res Single Card PNG */}
      {stagingSingleCardIdx !== null && filteredEntries[stagingSingleCardIdx] && (
        <div
          aria-hidden="true"
          className="fixed -left-[99999px] top-0 pointer-events-none bg-white"
        >
          <div ref={singleCardRef} className="inline-block bg-white">
            <ConceptPhotocard
              card={filteredEntries[stagingSingleCardIdx].card}
              widthPx={275}
              inkMode={inkMode}
            />
          </div>
        </div>
      )}

      {/* Print-Only Exact Millimeter A4 Sheets */}
      <style>{`@media print { @page { size: A4 ${
        isLandscape ? 'landscape' : 'portrait'
      }; margin: 0; } }`}</style>
      <div className="hidden print-only-sheet">
        {Array.from({ length: totalPages }, (_, idx) => (
          <React.Fragment key={idx}>{renderPageCanvas(idx)}</React.Fragment>
        ))}
      </div>
    </div>
  );
};
