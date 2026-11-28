import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ExternalLink, Printer, X } from 'lucide-react';
import { ConceptCard, PrintInkMode, UnitId } from '../types/card';
import { UNIT_METADATA } from '../data/gugudanCards';
import { ConceptPhotocard } from './ConceptPhotocard';
import { UiLang } from '../utils/i18n';
import { buildHaebolMathUrl } from '../utils/haebolLinks';

/**
 * Automatically selects 6 core concept cards evenly distributed across a unit
 * (excluding guide cover, reward praise, and custom handwriting cards when regular cards exist).
 */
export function selectConcept6Cards(cards: ConceptCard[]): ConceptCard[] {
  const teachingPool = cards.filter(
    (c) =>
      !c.customHandwriting &&
      c.badgeLabel !== '도감' &&
      c.badgeLabel !== '칭찬'
  );
  const pool =
    teachingPool.length >= 6
      ? teachingPool
      : cards.filter((c) => !c.customHandwriting);

  if (pool.length <= 6) {
    return pool;
  }

  const chosenIndices = new Set<number>();
  const result: ConceptCard[] = [];
  for (let i = 0; i < 6; i++) {
    let idx = Math.round((i * (pool.length - 1)) / 5);
    while (chosenIndices.has(idx) && idx < pool.length - 1) {
      idx += 1;
    }
    chosenIndices.add(idx);
    result.push(pool[idx]);
  }
  return result;
}

interface A4Concept6SheetCanvasProps {
  cards: ConceptCard[];
  activeUnit?: UnitId;
  inkMode: PrintInkMode;
}

export const A4Concept6SheetCanvas: React.FC<A4Concept6SheetCanvasProps> = ({
  cards,
  activeUnit = '3-2-4',
  inkMode,
}) => {
  const unitMeta = UNIT_METADATA[activeUnit];
  const sixCards = useMemo(() => selectConcept6Cards(cards), [cards]);

  return (
    <div
      style={{
        width: '297mm',
        height: '210mm',
      }}
      className="a4-print-page-landscape bg-white relative flex flex-col justify-between px-[14mm] py-[6.5mm] box-border overflow-hidden"
    >
      {/* Top Header Strip */}
      <div className="flex items-center justify-between border-b border-slate-300 pb-[1.8mm] shrink-0">
        <div className="flex items-center gap-2">
          <img
            src="/assets/jollaman-logo.png"
            alt="J-man수학"
            className={`h-[14px] w-auto object-contain shrink-0 ${
              inkMode === 'bw_worksheet' ? 'grayscale' : ''
            }`}
          />
          <span className="font-game text-[11.5px] text-slate-900">
            J-man수학 · {unitMeta.shortLabel} 개념 1장 (핵심 6선)
          </span>
          <span className="font-body text-[8.5px] text-slate-500">
            선생님이 없어도 혼자 읽고 바로 이해하는 핵심 포카 요약표
          </span>
        </div>
        <span className="font-mono-num text-[8.5px] font-bold text-slate-400">
          jm.haebol.com
        </span>
      </div>

      {/* 3x2 Grid of 6 Core Concept Photocards (57.5mm x 88.9mm each) */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 57.5mm)',
          gridTemplateRows: 'repeat(2, 88.9mm)',
          gap: '4mm 14mm',
          justifyContent: 'center',
          alignContent: 'center',
        }}
        className="flex-1"
      >
        {sixCards.map((card) => (
          <ConceptPhotocard
            key={card.id}
            card={card}
            widthMm={57.5}
            heightMm={88.9}
            inkMode={inkMode}
          />
        ))}
      </div>

      {/* Bottom Promo Footer */}
      <div className="flex items-center justify-between border-t border-slate-200 pt-[1.5mm] text-[8px] text-slate-500 font-body shrink-0">
        <span>J-man수학 | 수학포카, 어디까지 모아봤니? (haebol.com)</span>
        <span className="font-bold text-slate-700">
          이 단원 연산 문제를 더 풀고 싶다면? 해볼수학 (math.haebol.com)
        </span>
      </div>
    </div>
  );
};

interface ConceptOnePageModalProps {
  cards: ConceptCard[];
  activeUnit: UnitId;
  unitLabel: string;
  uiLang: UiLang;
  inkMode: PrintInkMode;
  onChangeInkMode: (mode: PrintInkMode) => void;
  onPrint: () => void;
  onClose: () => void;
  titleLabel: string;
  descLabel: string;
  printBtnLabel: string;
  promoBtnLabel: string;
  closeLabel: string;
}

export const ConceptOnePageModal: React.FC<ConceptOnePageModalProps> = ({
  cards,
  activeUnit,
  unitLabel,
  uiLang,
  inkMode,
  onChangeInkMode,
  onPrint,
  onClose,
  titleLabel,
  descLabel,
  printBtnLabel,
  promoBtnLabel,
  closeLabel,
}) => {
  const previewWrapRef = useRef<HTMLDivElement>(null);
  const [previewWidth, setPreviewWidth] = useState<number>(() =>
    typeof window === 'undefined'
      ? 720
      : Math.min(820, Math.max(260, window.innerWidth - 48))
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  useEffect(() => {
    const el = previewWrapRef.current;
    if (!el) return;
    const update = () => {
      if (el.clientWidth > 0) setPreviewWidth(el.clientWidth);
    };
    update();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(update);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  const mmToPx = 3.7795275591;
  const baseW = 297 * mmToPx;
  const baseH = 210 * mmToPx;
  const maxH =
    typeof window !== 'undefined' ? Math.max(220, window.innerHeight - 210) : 520;
  const scaleByW = Math.max(0.2, (previewWidth - 4) / baseW);
  const scaleByH = maxH / baseH;
  const scale = Math.min(0.74, scaleByW, scaleByH);

  const haebolMathHref = buildHaebolMathUrl(activeUnit, uiLang);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${unitLabel} ${titleLabel}`}
      className="no-print fixed inset-0 z-50 bg-slate-900/75 flex items-center justify-center p-2 sm:p-4"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[900px] bg-white border-2 border-slate-900 shadow-2xl flex flex-col max-h-[94vh]"
      >
        {/* Top Control Bar */}
        <div className="px-3 sm:px-5 py-2.5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2 bg-slate-50">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="px-1.5 py-0.5 bg-violet-600 text-white text-[10px] font-bold shrink-0">
                A4 1장
              </span>
              <h2 className="font-game text-base sm:text-lg text-slate-900 truncate">
                {unitLabel} · {titleLabel}
              </h2>
            </div>
            <p className="text-[11px] text-slate-500 font-body truncate">
              {descLabel}
            </p>
          </div>

          <div className="flex items-center gap-1.5 ml-auto shrink-0">
            <div className="inline-flex h-7 border border-slate-300 bg-white">
              {(
                [
                  { id: 'full', label: '컬러' },
                  { id: 'ink_saver', label: '절약' },
                  { id: 'bw_worksheet', label: '흑백' },
                ] as const
              ).map((opt, idx) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onChangeInkMode(opt.id)}
                  className={`px-2 text-[11px] font-bold cursor-pointer transition-colors ${
                    idx > 0 ? 'border-l border-slate-300' : ''
                  } ${
                    inkMode === opt.id
                      ? 'bg-slate-900 text-white'
                      : 'bg-white text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onPrint}
              className="h-7 px-2.5 sm:px-3 bg-violet-600 hover:bg-violet-700 text-white border border-slate-900 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <Printer className="w-3.5 h-3.5 shrink-0" />
              <span>{printBtnLabel}</span>
            </button>

            <button
              type="button"
              aria-label={closeLabel}
              onClick={onClose}
              className="w-7 h-7 border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 inline-flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scaled A4 Landscape Preview */}
        <div
          ref={previewWrapRef}
          className="flex-1 overflow-auto p-3 sm:p-4 bg-slate-100 flex items-center justify-center"
        >
          <div
            style={{
              width: `${Math.round(baseW * scale)}px`,
              height: `${Math.round(baseH * scale)}px`,
            }}
            className="border border-slate-300 bg-white shadow-md overflow-hidden shrink-0"
          >
            <div
              style={{
                transform: `scale(${scale})`,
                transformOrigin: 'top left',
              }}
            >
              <A4Concept6SheetCanvas
                cards={cards}
                activeUnit={activeUnit}
                inkMode={inkMode}
              />
            </div>
          </div>
        </div>

        {/* Bottom Cross-Link to math.haebol.com */}
        <div className="px-3 sm:px-5 py-2.5 border-t border-slate-200 bg-white flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs text-slate-600 font-body">
            개념 정리가 끝났다면, 이 단원 연산 문제를 무료로 풀어 보세요!
          </span>
          <a
            href={haebolMathHref}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
          >
            <span>{promoBtnLabel}</span>
            <span className="font-mono-num text-[10px] opacity-75">
              (math.haebol.com)
            </span>
            <ExternalLink className="w-3.5 h-3.5 shrink-0" />
          </a>
        </div>
      </div>
    </div>
  );
};
