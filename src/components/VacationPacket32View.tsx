import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  FileDown,
  FileText,
  Grid3X3,
  Image as ImageIcon,
  Loader2,
  Printer,
  RotateCcw,
  Scissors,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  BinderSizeId,
  ConceptCard,
  PrintInkMode,
  UnitId,
  WorksheetDuplexMode,
} from '../types/card';
import { BINDER_PRESETS } from '../data/fractionCards';
import { UNIT_METADATA } from '../data/gugudanCards';
import { ConceptPhotocard } from './ConceptPhotocard';
import {
  VacationBackCoverCard,
  VacationCoverPhotocard,
  VacationUnitSummary,
} from './VacationCoverPhotocard';
import { exportElementAsPng, exportPagesAsPdf } from '../utils/exportStudio';

interface VacationPacket32ViewProps {
  decks: Record<UnitId, ConceptCard[]>;
  onBack: () => void;
}

type VacationLayoutMode = 'booklet' | 'grid_3x3';
type CoverPlacementMode = 'first_slot' | 'separate_page' | 'none';

const UNIT_32_SPECS: readonly {
  unitId: UnitId;
  orderNo: number;
  label: string;
  shortLabel: string;
  accentColor: string;
}[] = [
  {
    unitId: '3-2-1',
    orderNo: 1,
    label: '곱셈',
    shortLabel: '①곱셈',
    accentColor: '#2563EB',
  },
  {
    unitId: '3-2-2',
    orderNo: 2,
    label: '나눗셈',
    shortLabel: '②나눗셈',
    accentColor: '#059669',
  },
  {
    unitId: '3-2-3',
    orderNo: 3,
    label: '원',
    shortLabel: '③원',
    accentColor: '#4F46E5',
  },
  {
    unitId: '3-2-4',
    orderNo: 4,
    label: '분수',
    shortLabel: '④분수',
    accentColor: '#7C3AED',
  },
  {
    unitId: '3-2-5',
    orderNo: 5,
    label: '들이와 무게',
    shortLabel: '⑤들이·무게',
    accentColor: '#D97706',
  },
];

const STORAGE_KEY_CARDS = 'jollaman-vacation-32-custom-cards-v1';
const STORAGE_KEY_TITLE = 'jollaman-vacation-32-cover-title-v1';
const DEFAULT_COVER_TITLE = '3학년 2학기';

const GRADE_ACCENT_COLOR: Record<'1' | '2' | '3' | '4' | '5' | '6', string> = {
  '1': '#E11D48',
  '2': '#EA580C',
  '3': '#0284C7',
  '4': '#7C3AED',
  '5': '#059669',
  '6': '#1E293B',
};

const ALL_UNIT_ORDER = Object.keys(UNIT_METADATA) as UnitId[];

const EXCLUDED_BADGES = new Set([
  '도감',
  '도전',
  '퀴즈',
  '보스',
  '칭찬',
  '완주트로피',
  '트로피',
]);

function isCoreVacationCard(card: ConceptCard): boolean {
  const badge = (card.badgeLabel ?? '').trim();
  if (EXCLUDED_BADGES.has(badge)) return false;
  const title = card.title ?? '';
  if (
    title.includes('도감 설명서') ||
    title.includes('최종 보스') ||
    title.includes('완주') ||
    title.includes('트로피')
  ) {
    return false;
  }
  return true;
}

function makeCardKey(unitId: UnitId, cardId: string): string {
  return `${unitId}::${cardId}`;
}

function getDefault32Keys(decks: Record<UnitId, ConceptCard[]>): string[] {
  const keys: string[] = [];
  for (const spec of UNIT_32_SPECS) {
    const cards = (decks[spec.unitId] ?? []).filter(isCoreVacationCard);
    for (const c of cards) {
      keys.push(makeCardKey(spec.unitId, c.id));
    }
  }
  return keys;
}

function formatCardTitlePlain(raw: string): string {
  return raw
    .replace(/\[\[(\d+)\|(\d+)\/(\d+)\]\]/g, '$1과 $3분의 $2')
    .replace(/\[\[(\d+)\/(\d+)\]\]/g, '$2분의 $1');
}

type BookletHalfPage =
  | {
      kind: 'cover';
      pageNumber: number;
    }
  | {
      kind: 'card';
      pageNumber: number;
      card: ConceptCard;
      unitOrderNo: number;
      unitLabel: string;
      unitShortLabel: string;
      unitCardIdx: number;
      unitCardTotal: number;
    }
  | {
      kind: 'memo';
      pageNumber: number;
    }
  | {
      kind: 'back_cover';
      pageNumber: number;
    };

interface BookletSpread {
  spreadIndex: number;
  sideLabel: string;
  left: BookletHalfPage | null;
  right: BookletHalfPage | null;
}

type Grid3x3Item =
  | { kind: 'cover'; id: string }
  | { kind: 'card'; id: string; card: ConceptCard };

interface Grid3x3Page {
  globalPageIdx: number;
  kind: 'standalone_cover' | 'unit_cards';
  unitId?: UnitId;
  unitOrderNo?: number;
  unitLabel?: string;
  unitShortLabel?: string;
  unitPageIdx: number;
  unitPageTotal: number;
  items: Grid3x3Item[];
}

interface BookletHalfSlotProps {
  halfPage: BookletHalfPage | null;
  totalBookletPages: number;
  gradeSemesterLabel: string;
  isCustomDeck: boolean;
  unitSummaries: VacationUnitSummary[];
  totalConceptCards: number;
  schoolName: string;
  studentName: string;
  inkMode: PrintInkMode;
}

const BookletHalfSlot: React.FC<BookletHalfSlotProps> = ({
  halfPage,
  totalBookletPages,
  gradeSemesterLabel,
  isCustomDeck,
  unitSummaries,
  totalConceptCards,
  schoolName,
  studentName,
  inkMode,
}) => {
  const titleLabel = gradeSemesterLabel.trim() || DEFAULT_COVER_TITLE;

  if (!halfPage || halfPage.kind === 'memo') {
    return (
      <div className="w-full h-full flex flex-col justify-between px-[10mm] py-[8.5mm] box-border bg-white">
        <div className="flex items-center justify-between border-b border-slate-400 pb-[1.5mm] shrink-0">
          <span className="font-game text-[10.5px] text-slate-800 whitespace-nowrap truncate">
            {titleLabel} 방학 총복습 · 핵심 메모 &amp; 오답노트
          </span>
          <span className="font-mono-num font-bold text-[9px] text-slate-600 whitespace-nowrap shrink-0">
            {halfPage ? `p.${halfPage.pageNumber}/${totalBookletPages}` : 'MEMO'}
          </span>
        </div>

        <div className="flex-1 my-[3.5mm] border border-dashed border-slate-300 rounded-[2px] px-[5mm] py-[4mm] flex flex-col justify-between bg-white">
          <div className="text-[9px] font-body font-bold text-slate-500">
            헷갈렸던 문제나 꼭 외울 공식·풀이 순서를 적어 보세요.
          </div>
          {Array.from({ length: 10 }, (_, idx) => (
            <div key={idx} className="w-full border-b border-slate-200 h-[10mm]" />
          ))}
        </div>

        <div className="flex items-center justify-between text-[8px] text-slate-500 font-body shrink-0">
          <span>J-man수학 | haebol.com</span>
          <span>{titleLabel} 방학용 개념카드 묶음</span>
        </div>
      </div>
    );
  }

  if (halfPage.kind === 'cover') {
    return (
      <div className="w-full h-full flex flex-col justify-between px-[10mm] py-[8.5mm] box-border bg-white">
        <div className="flex items-center justify-between border-b border-slate-400 pb-[1.5mm] shrink-0">
          <span className="font-game text-[10.5px] text-slate-900 whitespace-nowrap truncate">
            {titleLabel} 수학 개념 총복습
          </span>
          <span className="font-mono-num font-bold text-[9px] text-violet-700 whitespace-nowrap shrink-0">
            표지 · p.1/{totalBookletPages}
          </span>
        </div>

        <div className="flex-1 flex items-center justify-center py-[2.5mm]">
          <VacationCoverPhotocard
            gradeSemesterLabel={titleLabel}
            unitSummaries={unitSummaries}
            totalConceptCards={totalConceptCards}
            isCustomDeck={isCustomDeck}
            schoolName={schoolName}
            studentName={studentName}
            widthMm={108}
            heightMm={166.9}
            inkMode={inkMode}
          />
        </div>

        <div className="flex items-center justify-between text-[8px] text-slate-500 font-body shrink-0">
          <span>J-man수학 | jm.haebol.com</span>
          <span>유튜브 해볼클래스 · haebol.com</span>
        </div>
      </div>
    );
  }

  if (halfPage.kind === 'back_cover') {
    return (
      <div className="w-full h-full flex flex-col justify-between px-[10mm] py-[8.5mm] box-border bg-white">
        <div className="flex items-center justify-between border-b border-slate-400 pb-[1.5mm] shrink-0">
          <span className="font-game text-[10.5px] text-slate-900 whitespace-nowrap truncate">
            {titleLabel} 방학 총복습 · 완주 체크표
          </span>
          <span className="font-mono-num font-bold text-[9px] text-slate-600 whitespace-nowrap shrink-0">
            뒷표지 · p.{halfPage.pageNumber}/{totalBookletPages}
          </span>
        </div>

        <div className="flex-1 flex items-center justify-center py-[2.5mm]">
          <VacationBackCoverCard
            gradeSemesterLabel={titleLabel}
            unitSummaries={unitSummaries}
            schoolName={schoolName}
            studentName={studentName}
            widthMm={108}
            heightMm={166.9}
            inkMode={inkMode}
          />
        </div>

        <div className="flex items-center justify-between text-[8px] text-slate-500 font-body shrink-0">
          <span>J-man수학 | haebol.com</span>
          <span>방학용 개념카드 묶음</span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col justify-between px-[10mm] py-[8.5mm] box-border bg-white">
      <div className="flex items-center justify-between border-b border-slate-400 pb-[1.5mm] shrink-0 gap-2">
        <span className="font-game text-[10px] text-slate-900 truncate">
          {halfPage.unitOrderNo}단원 · {halfPage.unitShortLabel} ({halfPage.unitCardIdx}/
          {halfPage.unitCardTotal})
        </span>
        <span className="font-mono-num font-bold text-[9px] text-slate-700 whitespace-nowrap shrink-0">
          총복습 · p.{halfPage.pageNumber}/{totalBookletPages}
        </span>
      </div>

      <div className="flex-1 flex items-center justify-center py-[2.5mm]">
        <ConceptPhotocard
          card={halfPage.card}
          widthMm={104}
          heightMm={160.7}
          inkMode={inkMode}
        />
      </div>

      <div className="flex items-center justify-between text-[8px] text-slate-500 font-body shrink-0">
        <span>J-man수학 | haebol.com</span>
        <span>
          {schoolName || studentName
            ? `${schoolName ? schoolName + ' ' : ''}${studentName}`
            : `${titleLabel} 방학 개념 총복습`}
        </span>
      </div>
    </div>
  );
};

interface A4VacationBookletCanvasProps {
  spread: BookletSpread;
  duplexMode: WorksheetDuplexMode;
  totalBookletPages: number;
  gradeSemesterLabel: string;
  isCustomDeck: boolean;
  unitSummaries: VacationUnitSummary[];
  totalConceptCards: number;
  schoolName: string;
  studentName: string;
  inkMode: PrintInkMode;
}

const A4VacationBookletCanvas: React.FC<A4VacationBookletCanvasProps> = ({
  spread,
  duplexMode,
  totalBookletPages,
  gradeSemesterLabel,
  isCustomDeck,
  unitSummaries,
  totalConceptCards,
  schoolName,
  studentName,
  inkMode,
}) => {
  return (
    <div
      style={{
        width: '297mm',
        height: '210mm',
      }}
      className="a4-print-page-landscape bg-white relative grid grid-cols-2 box-border overflow-hidden"
    >
      <div className="h-full border-r border-dashed border-slate-400 relative">
        <BookletHalfSlot
          halfPage={spread.left}
          totalBookletPages={totalBookletPages}
          gradeSemesterLabel={gradeSemesterLabel}
          isCustomDeck={isCustomDeck}
          unitSummaries={unitSummaries}
          totalConceptCards={totalConceptCards}
          schoolName={schoolName}
          studentName={studentName}
          inkMode={inkMode}
        />
      </div>

      <div className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-[1.2mm] z-10 bg-white px-1.5 text-[7.5px] text-slate-500 font-body border border-slate-300 rounded-[2px] whitespace-nowrap">
        {duplexMode === 'booklet'
          ? `접는 선 · 가운데 스테이플 (${spread.sideLabel})`
          : `절취/접는 선 (${spread.sideLabel})`}
      </div>

      <div className="h-full relative">
        <BookletHalfSlot
          halfPage={spread.right}
          totalBookletPages={totalBookletPages}
          gradeSemesterLabel={gradeSemesterLabel}
          isCustomDeck={isCustomDeck}
          unitSummaries={unitSummaries}
          totalConceptCards={totalConceptCards}
          schoolName={schoolName}
          studentName={studentName}
          inkMode={inkMode}
        />
      </div>
    </div>
  );
};

interface A4Vacation3x3CanvasProps {
  page: Grid3x3Page;
  totalPages: number;
  gradeSemesterLabel: string;
  isCustomDeck: boolean;
  unitSummaries: VacationUnitSummary[];
  totalConceptCards: number;
  schoolName: string;
  studentName: string;
  widthMm: number;
  heightMm: number;
  showCropMarks: boolean;
  showCornerGuide: boolean;
  tightCut: boolean;
  inkMode: PrintInkMode;
}

const A4Vacation3x3Canvas: React.FC<A4Vacation3x3CanvasProps> = ({
  page,
  totalPages,
  gradeSemesterLabel,
  isCustomDeck,
  unitSummaries,
  totalConceptCards,
  schoolName,
  studentName,
  widthMm,
  heightMm,
  showCropMarks,
  showCornerGuide,
  tightCut,
  inkMode,
}) => {
  const titleLabel = gradeSemesterLabel.trim() || DEFAULT_COVER_TITLE;
  const inkLabel =
    inkMode === 'ink_saver'
      ? '잉크절약'
      : inkMode === 'bw_worksheet'
      ? '흑백'
      : '풀컬러';

  if (page.kind === 'standalone_cover') {
    return (
      <div
        style={{
          width: '210mm',
          height: '297mm',
        }}
        className="a4-print-page bg-white flex flex-col items-center justify-center relative box-border"
      >
        <div
          style={{ top: '7mm', left: '12mm', right: '12mm' }}
          className="absolute flex items-center justify-between text-[9px] text-slate-500 font-body border-b border-slate-200 pb-[1.5mm]"
        >
          <span className="font-game text-slate-800">
            {titleLabel} 수학 개념 총복습 · 방학용 개념카드 묶음 표지
          </span>
          <span className="font-mono-num font-bold">
            1/{totalPages}쪽
          </span>
        </div>

        <VacationCoverPhotocard
          gradeSemesterLabel={titleLabel}
          unitSummaries={unitSummaries}
          totalConceptCards={totalConceptCards}
          isCustomDeck={isCustomDeck}
          schoolName={schoolName}
          studentName={studentName}
          widthMm={152}
          heightMm={234.9}
          inkMode={inkMode}
        />

        <div
          style={{ bottom: '6mm' }}
          className="absolute left-0 right-0 text-center text-[8.5px] text-slate-500 font-body pointer-events-none"
        >
          J-man수학 | haebol.com · {inkLabel} · 1/{totalPages}쪽
        </div>
      </div>
    );
  }

  const gapMm = tightCut ? 0 : 3;
  const studentTag =
    schoolName.trim() || studentName.trim()
      ? `${schoolName.trim() || '____학교'} · ${studentName.trim() || '____'}`
      : '학교: ________  이름: ________';

  return (
    <div
      style={{
        width: '210mm',
        height: '297mm',
      }}
      className="a4-print-page bg-white flex flex-col items-center justify-center relative box-border"
    >
      <div
        style={{ top: '6mm', left: '11mm', right: '11mm' }}
        className="absolute flex items-center justify-between text-[9.5px] text-slate-700 font-body border-b border-slate-300 pb-[1.2mm] pointer-events-none"
      >
        <span className="font-game text-slate-900 truncate pr-2">
          {titleLabel} 수학 개념 총복습 · {page.unitOrderNo}단원 {page.unitShortLabel} (
          {page.unitPageIdx + 1}/{page.unitPageTotal})
        </span>
        <span className="font-body font-bold text-slate-600 shrink-0">
          {studentTag} ·{' '}
          <span className="font-mono-num">
            {page.globalPageIdx + 1}/{totalPages}쪽
          </span>
        </span>
      </div>

      <div className="relative">
        {showCropMarks && tightCut && (
          <div className="pointer-events-none absolute inset-0">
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
          {page.items.slice(0, 9).map((item) => (
            <div key={item.id} className="relative">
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
              {item.kind === 'cover' ? (
                <VacationCoverPhotocard
                  gradeSemesterLabel={titleLabel}
                  unitSummaries={unitSummaries}
                  totalConceptCards={totalConceptCards}
                  isCustomDeck={isCustomDeck}
                  schoolName={schoolName}
                  studentName={studentName}
                  widthMm={widthMm}
                  heightMm={heightMm}
                  showCornerGuide={!tightCut && showCornerGuide}
                  inkMode={inkMode}
                />
              ) : (
                <ConceptPhotocard
                  card={item.card}
                  widthMm={widthMm}
                  heightMm={heightMm}
                  showCornerGuide={!tightCut && showCornerGuide}
                  inkMode={inkMode}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      <div
        style={{ bottom: '5mm' }}
        className="absolute left-0 right-0 text-center text-[8.5px] text-slate-500 font-body pointer-events-none"
      >
        J-man수학 | haebol.com · {page.unitShortLabel} ({widthMm}×{heightMm}mm ·{' '}
        {inkLabel}) · {page.globalPageIdx + 1}/{totalPages}쪽
      </div>
    </div>
  );
};

export const VacationPacket32View: React.FC<VacationPacket32ViewProps> = ({
  decks,
  onBack,
}) => {
  const [layoutMode, setLayoutMode] = useState<VacationLayoutMode>('booklet');
  const [bookletDuplex, setBookletDuplex] = useState<WorksheetDuplexMode>('booklet');
  const [inkMode, setInkMode] = useState<PrintInkMode>('ink_saver');
  const [coverPlacement, setCoverPlacement] =
    useState<CoverPlacementMode>('first_slot');
  const [binderSize, setBinderSize] = useState<BinderSizeId>('daiso_55x85');
  const [tightCut, setTightCut] = useState<boolean>(false);
  const [showCropMarks, setShowCropMarks] = useState<boolean>(true);
  const [showCornerGuide, setShowCornerGuide] = useState<boolean>(false);
  const [schoolName, setSchoolName] = useState<string>('');
  const [studentName, setStudentName] = useState<string>('');
  const [coverTitle, setCoverTitle] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY_TITLE) || DEFAULT_COVER_TITLE;
    } catch {
      return DEFAULT_COVER_TITLE;
    }
  });
  const [customSelectedKeys, setCustomSelectedKeys] = useState<string[] | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_CARDS);
      if (!saved) return null;
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed.filter((v): v is string => typeof v === 'string') : null;
    } catch {
      return null;
    }
  });

  const [showCustomizer, setShowCustomizer] = useState<boolean>(false);
  const [pickerGrade, setPickerGrade] = useState<'all' | '1' | '2' | '3' | '4' | '5' | '6'>('3');
  const [pickerUnitId, setPickerUnitId] = useState<UnitId>('3-2-1');
  const [pickerSearch, setPickerSearch] = useState<string>('');
  const [searchAllUnits, setSearchAllUnits] = useState<boolean>(false);

  const [currentPageIdx, setCurrentPageIdx] = useState<number>(0);

  const [exportState, setExportState] = useState<{
    busy: boolean;
    label: string;
  }>({ busy: false, label: '' });

  const [stagingPageIdx, setStagingPageIdx] = useState<number | null>(null);
  const previewAreaRef = useRef<HTMLDivElement>(null);
  const previewTargetRef = useRef<HTMLDivElement>(null);
  const stagingRef = useRef<HTMLDivElement>(null);
  const resolveStagingRef = useRef<((el: HTMLDivElement | null) => void) | null>(null);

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
    try {
      if (customSelectedKeys === null) {
        localStorage.removeItem(STORAGE_KEY_CARDS);
      } else {
        localStorage.setItem(STORAGE_KEY_CARDS, JSON.stringify(customSelectedKeys));
      }
    } catch {
      // ignore storage quota errors
    }
  }, [customSelectedKeys]);

  useEffect(() => {
    try {
      if (coverTitle === DEFAULT_COVER_TITLE) {
        localStorage.removeItem(STORAGE_KEY_TITLE);
      } else {
        localStorage.setItem(STORAGE_KEY_TITLE, coverTitle);
      }
    } catch {
      // ignore storage quota errors
    }
  }, [coverTitle]);

  const default32Keys = useMemo(() => getDefault32Keys(decks), [decks]);
  const effectiveKeys = customSelectedKeys ?? default32Keys;
  const selectedKeySet = useMemo(() => new Set(effectiveKeys), [effectiveKeys]);

  const isCustomized = useMemo(() => {
    if (customSelectedKeys === null && coverTitle === DEFAULT_COVER_TITLE) {
      return false;
    }
    if (coverTitle !== DEFAULT_COVER_TITLE) return true;
    if (effectiveKeys.length !== default32Keys.length) return true;
    const defSet = new Set(default32Keys);
    return effectiveKeys.some((k) => !defSet.has(k));
  }, [customSelectedKeys, coverTitle, effectiveKeys, default32Keys]);

  const updateSelectedKeys = (updater: (prevSet: Set<string>) => Set<string>) => {
    const nextSet = updater(new Set(effectiveKeys));
    const ordered: string[] = [];
    for (const uid of ALL_UNIT_ORDER) {
      for (const c of decks[uid] ?? []) {
        const key = makeCardKey(uid, c.id);
        if (nextSet.has(key)) ordered.push(key);
      }
    }
    setCustomSelectedKeys(ordered);
    setCurrentPageIdx(0);
  };

  const handleToggleCard = (uid: UnitId, cardId: string) => {
    const key = makeCardKey(uid, cardId);
    updateSelectedKeys((s) => {
      if (s.has(key)) s.delete(key);
      else s.add(key);
      return s;
    });
  };

  const handleUnitSelectMode = (
    uid: UnitId,
    mode: 'core' | 'all' | 'clear'
  ) => {
    const cards = decks[uid] ?? [];
    updateSelectedKeys((s) => {
      for (const c of cards) {
        s.delete(makeCardKey(uid, c.id));
      }
      if (mode === 'core') {
        for (const c of cards) {
          if (isCoreVacationCard(c)) s.add(makeCardKey(uid, c.id));
        }
      } else if (mode === 'all') {
        for (const c of cards) {
          s.add(makeCardKey(uid, c.id));
        }
      }
      return s;
    });
  };

  const handleResetToDefault = () => {
    setCustomSelectedKeys(null);
    setCoverTitle(DEFAULT_COVER_TITLE);
    setCurrentPageIdx(0);
  };

  // 1. Group active selected cards across all 23 curriculum units in canonical order
  const unitData = useMemo(() => {
    const specMap = new Map(UNIT_32_SPECS.map((s) => [s.unitId, s]));
    const activeUnits: {
      unitId: UnitId;
      orderNo: number;
      label: string;
      shortLabel: string;
      accentColor: string;
      cards: ConceptCard[];
    }[] = [];

    for (const uid of ALL_UNIT_ORDER) {
      const cards = (decks[uid] ?? []).filter((c) =>
        selectedKeySet.has(makeCardKey(uid, c.id))
      );
      if (cards.length === 0) continue;
      const spec = specMap.get(uid);
      const meta = UNIT_METADATA[uid];
      activeUnits.push({
        unitId: uid,
        orderNo: activeUnits.length + 1,
        label: spec?.label ?? meta.worksheetSubject,
        shortLabel: meta.shortLabel,
        accentColor: spec?.accentColor ?? GRADE_ACCENT_COLOR[meta.grade],
        cards,
      });
    }
    return activeUnits;
  }, [decks, selectedKeySet]);

  const hasExtraGrades = useMemo(
    () => unitData.some((u) => !u.unitId.startsWith('3-2-')),
    [unitData]
  );

  const unitSummaries: VacationUnitSummary[] = useMemo(
    () =>
      unitData.map((u) => ({
        unitId: u.unitId,
        orderNo: u.orderNo,
        label: hasExtraGrades ? u.shortLabel : u.label,
        cardCount: u.cards.length,
        accentColor: u.accentColor,
      })),
    [unitData, hasExtraGrades]
  );

  const totalConceptCards = useMemo(
    () => unitData.reduce((sum, u) => sum + u.cards.length, 0),
    [unitData]
  );

  // 2. Build 1/2 A4 Booklet spreads (Cover p.1 + selected cards + Memo + Back Cover)
  const { bookletSpreads, totalBookletPages, bookletUnitStartSpread } = useMemo(() => {
    const rawHalfPages: BookletHalfPage[] = [{ kind: 'cover', pageNumber: 1 }];
    let pageNo = 2;
    const unitFirstPageNumber: Partial<Record<UnitId, number>> = {};

    for (const u of unitData) {
      unitFirstPageNumber[u.unitId] = pageNo;
      u.cards.forEach((card, idx) => {
        rawHalfPages.push({
          kind: 'card',
          pageNumber: pageNo,
          card,
          unitOrderNo: u.orderNo,
          unitLabel: u.label,
          unitShortLabel: u.shortLabel,
          unitCardIdx: idx + 1,
          unitCardTotal: u.cards.length,
        });
        pageNo += 1;
      });
    }

    if (bookletDuplex === 'single') {
      const spreads: BookletSpread[] = [];
      for (let i = 0; i < rawHalfPages.length; i += 2) {
        spreads.push({
          spreadIndex: spreads.length,
          sideLabel: `단면 ${spreads.length + 1}쪽`,
          left: rawHalfPages[i] ?? null,
          right: rawHalfPages[i + 1] ?? null,
        });
      }
      const startMap: Partial<Record<UnitId | 'cover' | 'back', number>> = {
        cover: 0,
        back: Math.max(0, spreads.length - 1),
      };
      for (const u of unitData) {
        const p = unitFirstPageNumber[u.unitId] ?? 1;
        startMap[u.unitId] = Math.floor((p - 1) / 2);
      }
      return {
        bookletSpreads: spreads,
        totalBookletPages: rawHalfPages.length,
        bookletUnitStartSpread: startMap,
      };
    }

    // Saddle-stitch duplex imposition (multiples of 4)
    const totalPadded = Math.max(4, Math.ceil((rawHalfPages.length + 1) / 4) * 4);
    const padded: (BookletHalfPage | null)[] = Array.from(
      { length: totalPadded },
      (_, idx) => {
        if (idx < rawHalfPages.length) return rawHalfPages[idx];
        if (idx === totalPadded - 1) {
          return { kind: 'back_cover', pageNumber: totalPadded };
        }
        return { kind: 'memo', pageNumber: idx + 1 };
      }
    );

    const numSheets = totalPadded / 4;
    const spreads: BookletSpread[] = [];
    for (let s = 0; s < numSheets; s++) {
      spreads.push({
        spreadIndex: spreads.length,
        sideLabel: `시트 ${s + 1} 앞면`,
        left: padded[totalPadded - 1 - 2 * s],
        right: padded[2 * s],
      });
      spreads.push({
        spreadIndex: spreads.length,
        sideLabel: `시트 ${s + 1} 뒷면`,
        left: padded[2 * s + 1],
        right: padded[totalPadded - 2 - 2 * s],
      });
    }

    const startMap: Partial<Record<UnitId | 'cover' | 'back', number>> = {
      cover: 0,
      back: 0,
    };
    for (const u of unitData) {
      const targetPage = unitFirstPageNumber[u.unitId];
      const foundIdx = spreads.findIndex(
        (sp) =>
          sp.left?.pageNumber === targetPage || sp.right?.pageNumber === targetPage
      );
      startMap[u.unitId] = foundIdx >= 0 ? foundIdx : 0;
    }

    return {
      bookletSpreads: spreads,
      totalBookletPages: totalPadded,
      bookletUnitStartSpread: startMap,
    };
  }, [unitData, bookletDuplex]);

  // 3. Build Portrait A4 3x3 pages (strictly breaking page per unit)
  const { gridPages, gridUnitStartPage } = useMemo(() => {
    const pages: Grid3x3Page[] = [];
    const startMap: Partial<Record<UnitId | 'cover', number>> = { cover: 0 };

    if (coverPlacement === 'separate_page' || unitData.length === 0) {
      pages.push({
        globalPageIdx: pages.length,
        kind: 'standalone_cover',
        unitPageIdx: 0,
        unitPageTotal: 1,
        items: [{ kind: 'cover', id: 'vacation-cover-standalone' }],
      });
    }

    unitData.forEach((u, uIdx) => {
      startMap[u.unitId] = pages.length;
      const items: Grid3x3Item[] = [];
      if (uIdx === 0 && coverPlacement === 'first_slot') {
        items.push({ kind: 'cover', id: 'vacation-cover-slot' });
      }
      u.cards.forEach((card) => {
        items.push({ kind: 'card', id: makeCardKey(u.unitId, card.id), card });
      });

      const unitChunkCount = Math.max(1, Math.ceil(items.length / 9));
      for (let c = 0; c < unitChunkCount; c++) {
        pages.push({
          globalPageIdx: pages.length,
          kind: 'unit_cards',
          unitId: u.unitId,
          unitOrderNo: u.orderNo,
          unitLabel: u.label,
          unitShortLabel: u.shortLabel,
          unitPageIdx: c,
          unitPageTotal: unitChunkCount,
          items: items.slice(c * 9, (c + 1) * 9),
        });
      }
    });

    return {
      gridPages: pages,
      gridUnitStartPage: startMap,
    };
  }, [unitData, coverPlacement]);

  const isBooklet = layoutMode === 'booklet';
  const totalPages = isBooklet ? bookletSpreads.length : gridPages.length;
  const safePageIdx = Math.min(currentPageIdx, Math.max(0, totalPages - 1));

  const preset =
    BINDER_PRESETS.find((p) => p.id === binderSize) ?? BINDER_PRESETS[0];

  const mmToPx = 3.7795275591;
  const basePreviewWidthPx = (isBooklet ? 297 : 210) * mmToPx;
  const basePreviewHeightPx = (isBooklet ? 210 : 297) * mmToPx;
  const previewScale = Math.min(
    0.72,
    Math.max(0.24, (previewWidth - 4) / basePreviewWidthPx)
  );

  const inkSuffix =
    inkMode === 'ink_saver' ? '잉크절약' : inkMode === 'full' ? '풀컬러' : '흑백';

  const renderStagingPage = (idx: number) =>
    new Promise<HTMLDivElement | null>((resolve) => {
      resolveStagingRef.current = resolve;
      setStagingPageIdx(idx);
    });

  const exportSlug = (coverTitle.trim() || DEFAULT_COVER_TITLE).replace(/\s+/g, '');

  const handleSaveCurrentPng = async () => {
    if (exportState.busy || !previewTargetRef.current) return;
    setExportState({ busy: true, label: 'PNG 저장 중...' });
    try {
      const modeSlug = isBooklet ? '중철소책자' : '세로3x3';
      await exportElementAsPng(
        previewTargetRef.current,
        `J-man수학_${exportSlug}_방학총복습_${modeSlug}_${safePageIdx + 1}쪽_${inkSuffix}.png`,
        3
      );
    } finally {
      setExportState({ busy: false, label: '' });
    }
  };

  const handleSaveCurrentPdf = async () => {
    if (exportState.busy || !previewTargetRef.current) return;
    setExportState({ busy: true, label: 'PDF 저장 중...' });
    try {
      const modeSlug = isBooklet ? '중철소책자' : '세로3x3';
      await exportPagesAsPdf(
        async () => previewTargetRef.current,
        1,
        isBooklet ? 'landscape' : 'portrait',
        `J-man수학_${exportSlug}_방학총복습_${modeSlug}_${safePageIdx + 1}쪽_${inkSuffix}.pdf`
      );
    } finally {
      setExportState({ busy: false, label: '' });
    }
  };

  const handleSaveAllPdf = async () => {
    if (exportState.busy || totalPages === 0) return;
    setExportState({
      busy: true,
      label: `전체 PDF 생성 중 (0/${totalPages})`,
    });
    try {
      const modeSlug = isBooklet
        ? bookletDuplex === 'booklet'
          ? '중철소책자_양면'
          : '소책자_단면'
        : '단면3x3_단원별';
      await exportPagesAsPdf(
        (idx) => renderStagingPage(idx),
        totalPages,
        isBooklet ? 'landscape' : 'portrait',
        `J-man수학_${exportSlug}_방학총복습_${modeSlug}_${inkSuffix}.pdf`,
        (cur, tot) =>
          setExportState({
            busy: true,
            label: `전체 PDF 생성 중 (${cur}/${tot})`,
          })
      );
    } finally {
      setStagingPageIdx(null);
      setExportState({ busy: false, label: '' });
    }
  };

  const shortBinderLabel = (
    id: BinderSizeId,
    widthMm: number,
    heightMm: number
  ) => {
    if (id === 'daiso_55x85') return `다이소 ${widthMm}×${heightMm}`;
    if (id === 'sleeve_58x88') return `슬리브 ${widthMm}×${heightMm}`;
    return `보드 ${widthMm}×${heightMm}`;
  };

  const renderPageCanvas = (idx: number) => {
    if (isBooklet) {
      const spread = bookletSpreads[idx] ?? bookletSpreads[0];
      return (
        <A4VacationBookletCanvas
          spread={spread}
          duplexMode={bookletDuplex}
          totalBookletPages={totalBookletPages}
          gradeSemesterLabel={coverTitle}
          isCustomDeck={isCustomized}
          unitSummaries={unitSummaries}
          totalConceptCards={totalConceptCards}
          schoolName={schoolName}
          studentName={studentName}
          inkMode={inkMode}
        />
      );
    }
    const page = gridPages[idx] ?? gridPages[0];
    return (
      <A4Vacation3x3Canvas
        page={page}
        totalPages={gridPages.length}
        gradeSemesterLabel={coverTitle}
        isCustomDeck={isCustomized}
        unitSummaries={unitSummaries}
        totalConceptCards={totalConceptCards}
        schoolName={schoolName}
        studentName={studentName}
        widthMm={preset.widthMm}
        heightMm={preset.heightMm}
        showCropMarks={showCropMarks}
        showCornerGuide={showCornerGuide}
        tightCut={tightCut}
        inkMode={inkMode}
      />
    );
  };

  // Filtered units & cards for the Card Customizer panel
  const filteredPickerUnits = useMemo(() => {
    return ALL_UNIT_ORDER.filter(
      (uid) => pickerGrade === 'all' || UNIT_METADATA[uid].grade === pickerGrade
    );
  }, [pickerGrade]);

  const pickerCardEntries = useMemo(() => {
    const query = pickerSearch.trim().toLowerCase();
    const targetUnits =
      searchAllUnits && query.length > 0 ? ALL_UNIT_ORDER : [pickerUnitId];

    const results: {
      unitId: UnitId;
      unitShortLabel: string;
      card: ConceptCard;
      plainTitle: string;
      isCore: boolean;
      selected: boolean;
    }[] = [];

    for (const uid of targetUnits) {
      const meta = UNIT_METADATA[uid];
      for (const card of decks[uid] ?? []) {
        const plainTitle = formatCardTitlePlain(card.title ?? '');
        if (query.length > 0) {
          const hay =
            `${card.cardCode} ${card.badgeLabel ?? ''} ${plainTitle} ${meta.shortLabel}`.toLowerCase();
          if (!hay.includes(query)) continue;
        }
        results.push({
          unitId: uid,
          unitShortLabel: meta.shortLabel,
          card,
          plainTitle,
          isCore: isCoreVacationCard(card),
          selected: selectedKeySet.has(makeCardKey(uid, card.id)),
        });
      }
    }
    return results;
  }, [decks, pickerUnitId, pickerSearch, searchAllUnits, selectedKeySet]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Screen Toolbar & Preview Area (hidden on print) */}
      <div className="no-print max-w-[1200px] mx-auto px-2.5 sm:px-6 pt-2.5 pb-10 space-y-2.5">
        {/* Top Header Bar */}
        <div className="bg-white border border-slate-300 px-3 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={onBack}
              className="h-8 px-2.5 border border-slate-900 bg-white hover:bg-slate-100 text-slate-900 text-xs font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
              <span>목록</span>
            </button>
            <div className="min-w-0">
              <h1 className="font-game text-sm sm:text-lg text-slate-900 truncate">
                {coverTitle.trim() || DEFAULT_COVER_TITLE} 방학용 개념카드 묶음
              </h1>
              <p className="text-[11px] font-body text-slate-500 truncate">
                {isCustomized
                  ? `커스텀 구성 (${unitData.length}개 단원 · 총 ${totalConceptCards}장) · 표지 포함`
                  : `기본 3-2 핵심 ${totalConceptCards}장 (도감·도전·퀴즈·보스·완주트로피 제외) · 표지 포함`}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1.5 ml-auto shrink-0">
            {exportState.busy && (
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-violet-700 mr-1 whitespace-nowrap">
                <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
                <span>{exportState.label}</span>
              </span>
            )}
            <button
              type="button"
              disabled={exportState.busy}
              onClick={handleSaveCurrentPng}
              className="h-8 px-2.5 border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-[11px] font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
            >
              <ImageIcon className="w-3.5 h-3.5 text-violet-600 shrink-0" />
              <span className="hidden sm:inline">현재쪽 PNG</span>
              <span className="sm:hidden">PNG</span>
            </button>
            <button
              type="button"
              disabled={exportState.busy}
              onClick={handleSaveCurrentPdf}
              className="h-8 px-2.5 border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-[11px] font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
            >
              <FileDown className="w-3.5 h-3.5 text-violet-600 shrink-0" />
              <span className="hidden sm:inline">현재쪽 PDF</span>
              <span className="sm:hidden">PDF</span>
            </button>
            <button
              type="button"
              disabled={exportState.busy}
              onClick={handleSaveAllPdf}
              className="h-8 px-2.5 border border-violet-700 bg-violet-600 hover:bg-violet-700 text-white text-[11px] font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
            >
              <FileDown className="w-3.5 h-3.5 shrink-0" />
              <span>전체 PDF ({totalPages}쪽)</span>
            </button>
            <button
              type="button"
              disabled={exportState.busy}
              onClick={() => window.print()}
              className="h-8 px-3 border border-slate-900 bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-bold inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
            >
              <Printer className="w-3.5 h-3.5 shrink-0" />
              <span>인쇄</span>
            </button>
          </div>
        </div>

        {/* Print Format, Ink Mode & Cover Input Strip */}
        <div className="bg-white border border-slate-300 px-3 py-2.5 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            {/* Layout Mode Switch */}
            <div className="inline-flex h-8 border border-slate-900 bg-white shrink-0">
              <button
                type="button"
                onClick={() => {
                  setLayoutMode('booklet');
                  setCurrentPageIdx(0);
                }}
                className={`px-2.5 text-[11.5px] font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                  isBooklet
                    ? 'bg-violet-600 text-white'
                    : 'bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5 shrink-0" />
                <span>1/2 A4 중철 소책자</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setLayoutMode('grid_3x3');
                  setCurrentPageIdx(0);
                }}
                className={`px-2.5 text-[11.5px] font-bold inline-flex items-center gap-1.5 border-l border-slate-900 whitespace-nowrap cursor-pointer ${
                  !isBooklet
                    ? 'bg-violet-600 text-white'
                    : 'bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <Grid3X3 className="w-3.5 h-3.5 shrink-0" />
                <span>세로 A4 3×3 (단원별)</span>
              </button>
            </div>

            {/* Ink Mode Toggle (Default: ink_saver) */}
            <div className="inline-flex h-8 border border-slate-300 bg-white shrink-0">
              {(
                [
                  { id: 'ink_saver', label: '절약 (기본)' },
                  { id: 'full', label: '풀컬러' },
                  { id: 'bw_worksheet', label: '흑백' },
                ] as const
              ).map((opt, idx) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setInkMode(opt.id)}
                  className={`px-2.5 text-[11px] font-bold whitespace-nowrap cursor-pointer ${
                    idx > 0 ? 'border-l border-slate-300' : ''
                  } ${
                    inkMode === opt.id
                      ? 'bg-slate-900 text-white'
                      : 'bg-white text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Mode-Specific Sub-Options */}
            {isBooklet ? (
              <div className="flex flex-wrap items-center gap-2 text-[11px]">
                <div className="inline-flex h-8 border border-slate-300 bg-white">
                  <button
                    type="button"
                    onClick={() => {
                      setBookletDuplex('booklet');
                      setCurrentPageIdx(0);
                    }}
                    className={`px-2 font-bold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer ${
                      bookletDuplex === 'booklet'
                        ? 'bg-slate-800 text-white'
                        : 'bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <BookOpen className="w-3 h-3 shrink-0" />
                    <span>양면 중철 제본</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setBookletDuplex('single');
                      setCurrentPageIdx(0);
                    }}
                    className={`px-2 font-bold inline-flex items-center gap-1 border-l border-slate-300 whitespace-nowrap cursor-pointer ${
                      bookletDuplex === 'single'
                        ? 'bg-slate-800 text-white'
                        : 'bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    <FileText className="w-3 h-3 shrink-0" />
                    <span>단면 1/2 순차</span>
                  </button>
                </div>
                {bookletDuplex === 'booklet' && (
                  <span className="text-slate-500 font-medium whitespace-nowrap">
                    양면 인쇄 · 짧은 쪽 넘김 · {totalBookletPages}p (A4 {totalBookletPages / 4}장)
                  </span>
                )}
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-2 text-[11px]">
                <div className="inline-flex h-8 border border-slate-300 bg-white">
                  {BINDER_PRESETS.map((p, idx) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setBinderSize(p.id)}
                      className={`px-2 font-bold whitespace-nowrap cursor-pointer ${
                        idx > 0 ? 'border-l border-slate-300' : ''
                      } ${
                        binderSize === p.id
                          ? 'bg-violet-100 text-violet-800'
                          : 'bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {shortBinderLabel(p.id, p.widthMm, p.heightMm)}
                    </button>
                  ))}
                </div>

                <select
                  aria-label="3x3 표지 위치"
                  value={coverPlacement}
                  onChange={(e) => {
                    setCoverPlacement(e.target.value as CoverPlacementMode);
                    setCurrentPageIdx(0);
                  }}
                  className="h-8 px-2 border border-slate-300 bg-white font-bold text-slate-800 cursor-pointer"
                >
                  <option value="first_slot">표지: 첫 단원 첫 칸 (카드형)</option>
                  <option value="separate_page">표지: 별도 1쪽 (대형)</option>
                  <option value="none">표지 제외 (개념카드만)</option>
                </select>

                <label className="inline-flex items-center gap-1 font-bold text-slate-700 cursor-pointer whitespace-nowrap">
                  <input
                    type="checkbox"
                    checked={tightCut}
                    onChange={() => setTightCut((v) => !v)}
                    className="accent-violet-600 w-3.5 h-3.5"
                  />
                  <Scissors className="w-3 h-3 text-violet-600" />
                  <span>0mm</span>
                </label>

                <label className="inline-flex items-center gap-1 font-medium text-slate-700 cursor-pointer whitespace-nowrap">
                  <input
                    type="checkbox"
                    checked={showCropMarks}
                    onChange={() => setShowCropMarks((v) => !v)}
                    className="accent-violet-600 w-3.5 h-3.5"
                  />
                  <span>재단선</span>
                </label>

                {!tightCut && (
                  <label className="inline-flex items-center gap-1 font-medium text-slate-700 cursor-pointer whitespace-nowrap">
                    <input
                      type="checkbox"
                      checked={showCornerGuide}
                      onChange={() => setShowCornerGuide((v) => !v)}
                      className="accent-violet-600 w-3.5 h-3.5"
                    />
                    <span>R3</span>
                  </label>
                )}
              </div>
            )}
          </div>

          {/* Row 2: Cover Info Inputs + Customizer Button + Unit Quick Jump + Page Stepper */}
          <div className="pt-2 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <div className="flex flex-wrap items-center gap-1.5">
              <input
                type="text"
                value={coverTitle}
                onChange={(e) => setCoverTitle(e.target.value)}
                placeholder="표지 학기/제목 (예: 3학년 2학기)"
                aria-label="표지 제목"
                className="h-7 w-32 sm:w-36 px-2 border border-slate-300 bg-white text-[11px] font-bold text-slate-900 focus:outline-none focus:border-violet-600"
              />
              <input
                type="text"
                value={schoolName}
                onChange={(e) => setSchoolName(e.target.value)}
                placeholder="표지 학교명 (비우면 밑줄)"
                aria-label="학교명"
                className="h-7 w-32 sm:w-36 px-2 border border-slate-300 bg-white text-[11px] font-bold text-slate-900 focus:outline-none focus:border-violet-600"
              />
              <input
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="표지 이름 (비우면 밑줄)"
                aria-label="학생 이름"
                className="h-7 w-32 sm:w-36 px-2 border border-slate-300 bg-white text-[11px] font-bold text-slate-900 focus:outline-none focus:border-violet-600"
              />

              <button
                type="button"
                onClick={() => setShowCustomizer((v) => !v)}
                className={`h-7 px-2.5 border text-[11px] font-bold inline-flex items-center gap-1.5 whitespace-nowrap cursor-pointer ${
                  showCustomizer
                    ? 'border-violet-700 bg-violet-600 text-white'
                    : isCustomized
                    ? 'border-violet-600 bg-violet-50 text-violet-800 hover:bg-violet-100'
                    : 'border-slate-900 bg-white text-slate-900 hover:bg-slate-100'
                }`}
              >
                <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
                <span>
                  카드 추가·빼기 ({totalConceptCards}장)
                </span>
              </button>

              {isCustomized && (
                <button
                  type="button"
                  onClick={handleResetToDefault}
                  className="h-7 px-2 border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-[11px] font-bold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
                  title="3학년 2학기 기본 64장 구성으로 되돌리기"
                >
                  <RotateCcw className="w-3 h-3 shrink-0" />
                  <span>기본(3-2) 복원</span>
                </button>
              )}
            </div>

            {/* Unit Quick Jump Strip */}
            <div className="flex flex-wrap items-center gap-1">
              <button
                type="button"
                onClick={() => setCurrentPageIdx(0)}
                className={`h-7 px-2 border text-[11px] font-bold whitespace-nowrap cursor-pointer ${
                  safePageIdx === 0
                    ? 'border-violet-600 bg-violet-50 text-violet-800'
                    : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                표지
              </button>
              {unitData.map((u) => {
                const targetIdx = isBooklet
                  ? bookletUnitStartSpread[u.unitId] ?? 0
                  : gridUnitStartPage[u.unitId] ?? 0;
                const active = isBooklet
                  ? bookletSpreads[safePageIdx]?.left?.pageNumber ===
                      bookletSpreads[targetIdx]?.left?.pageNumber &&
                    safePageIdx === targetIdx
                  : gridPages[safePageIdx]?.unitId === u.unitId;
                return (
                  <button
                    key={u.unitId}
                    type="button"
                    onClick={() => setCurrentPageIdx(targetIdx)}
                    className={`h-7 px-2 border text-[11px] font-bold whitespace-nowrap cursor-pointer ${
                      active
                        ? 'border-violet-600 bg-violet-50 text-violet-800'
                        : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {u.shortLabel} ({u.cards.length})
                  </button>
                );
              })}
            </div>

            {/* Page Stepper */}
            <div className="flex items-center gap-1 ml-auto shrink-0">
              <button
                type="button"
                disabled={safePageIdx <= 0}
                onClick={() => setCurrentPageIdx(Math.max(0, safePageIdx - 1))}
                aria-label="이전 페이지"
                className="w-7 h-7 border border-slate-300 bg-white text-slate-800 inline-flex items-center justify-center disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <select
                aria-label="페이지 선택"
                value={safePageIdx}
                onChange={(e) => setCurrentPageIdx(Number(e.target.value))}
                className="h-7 px-1.5 border border-slate-300 bg-white font-mono-num text-[11px] font-bold text-slate-900 cursor-pointer"
              >
                {Array.from({ length: totalPages }, (_, idx) => {
                  const detail = isBooklet
                    ? bookletSpreads[idx]?.sideLabel ?? ''
                    : gridPages[idx]?.kind === 'standalone_cover'
                    ? '표지'
                    : `${gridPages[idx]?.unitOrderNo}단원 ${gridPages[idx]?.unitShortLabel} (${
                        (gridPages[idx]?.unitPageIdx ?? 0) + 1
                      }/${gridPages[idx]?.unitPageTotal})`;
                  return (
                    <option key={idx} value={idx}>
                      {idx + 1}/{totalPages} ({detail})
                    </option>
                  );
                })}
              </select>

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
        </div>

        {/* Expandable Individual Card & Cross-Grade Customizer */}
        {showCustomizer && (
          <div className="bg-white border border-slate-900 p-3 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200">
              <div>
                <h2 className="font-game text-sm text-slate-900">
                  개별 카드 커스텀 · 다른 학년 카드 추가/제외
                </h2>
                <p className="text-[11px] font-body text-slate-500">
                  기본은 3-2 핵심 {default32Keys.length}장입니다. 원하는 단원의 개별 카드(도감·보스·타 학년 포함)를 자유롭게 넣거나 뺄 수 있어요.
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handleResetToDefault}
                  className="h-7 px-2.5 border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-[11px] font-bold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3 shrink-0" />
                  <span>기본 3-2 ({default32Keys.length}장) 복원</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowCustomizer(false)}
                  className="h-7 px-2.5 border border-slate-900 bg-slate-900 hover:bg-slate-800 text-white text-[11px] font-bold inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
                >
                  <X className="w-3.5 h-3.5 shrink-0" />
                  <span>닫기</span>
                </button>
              </div>
            </div>

            {/* Active Units Strip */}
            <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
              <span className="font-bold text-slate-700 whitespace-nowrap mr-1">
                현재 수록 ({unitData.length}개 단원 · {totalConceptCards}장):
              </span>
              {unitData.length === 0 ? (
                <span className="text-rose-600 font-bold">
                  선택된 카드가 없습니다. 아래에서 단원과 카드를 추가해 주세요.
                </span>
              ) : (
                unitData.map((u) => (
                  <span
                    key={u.unitId}
                    className="inline-flex items-center border border-slate-300 bg-slate-50 text-slate-900 font-bold"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setPickerGrade(UNIT_METADATA[u.unitId].grade);
                        setPickerUnitId(u.unitId);
                        setSearchAllUnits(false);
                      }}
                      className="px-2 py-0.5 hover:bg-violet-50 hover:text-violet-800 whitespace-nowrap cursor-pointer"
                    >
                      {u.shortLabel} ({u.cards.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => handleUnitSelectMode(u.unitId, 'clear')}
                      aria-label={`${u.shortLabel} 단원 전체 제외`}
                      title={`${u.shortLabel} 단원 전체 제외`}
                      className="px-1.5 py-0.5 border-l border-slate-300 text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                ))
              )}
            </div>

            {/* 2-Column Unit Browser + Card Picker */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3">
              {/* Left: Grade & Unit Browser (All 23 Units across Grades 1~6) */}
              <div className="lg:col-span-5 border border-slate-200 p-2.5 space-y-2 bg-slate-50/60">
                <div className="flex flex-wrap items-center gap-1">
                  {(
                    [
                      { id: 'all', label: '전체' },
                      { id: '1', label: '1학년' },
                      { id: '2', label: '2학년' },
                      { id: '3', label: '3학년' },
                      { id: '4', label: '4학년' },
                      { id: '5', label: '5학년' },
                      { id: '6', label: '6학년' },
                    ] as const
                  ).map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => {
                        setPickerGrade(g.id);
                        if (g.id !== 'all') {
                          const first = ALL_UNIT_ORDER.find(
                            (uid) => UNIT_METADATA[uid].grade === g.id
                          );
                          if (first) setPickerUnitId(first);
                        }
                      }}
                      className={`h-7 px-2 border text-[11px] font-bold whitespace-nowrap cursor-pointer ${
                        pickerGrade === g.id
                          ? 'border-slate-900 bg-slate-900 text-white'
                          : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>

                <div className="max-h-[270px] overflow-y-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-1 pr-0.5">
                  {filteredPickerUnits.map((uid) => {
                    const meta = UNIT_METADATA[uid];
                    const totalInUnit = (decks[uid] ?? []).length;
                    const selectedInUnit = (decks[uid] ?? []).filter((c) =>
                      selectedKeySet.has(makeCardKey(uid, c.id))
                    ).length;
                    const isFocused = pickerUnitId === uid && !searchAllUnits;
                    return (
                      <button
                        key={uid}
                        type="button"
                        onClick={() => {
                          setPickerUnitId(uid);
                          setSearchAllUnits(false);
                        }}
                        className={`w-full px-2.5 py-1.5 border text-left flex items-center justify-between gap-2 text-[11.5px] font-bold cursor-pointer ${
                          isFocused
                            ? 'border-violet-700 bg-violet-600 text-white'
                            : selectedInUnit > 0
                            ? 'border-violet-300 bg-violet-50 text-slate-900 hover:bg-violet-100/70'
                            : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <span className="truncate">{meta.shortLabel}</span>
                        <span
                          className={`font-mono-num text-[11px] shrink-0 ${
                            isFocused
                              ? 'text-violet-100'
                              : selectedInUnit > 0
                              ? 'text-violet-700'
                              : 'text-slate-400'
                          }`}
                        >
                          {selectedInUnit}/{totalInUnit}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Right: Individual Cards inside Focused Unit (or All-Unit Search) */}
              <div className="lg:col-span-7 border border-slate-200 p-2.5 space-y-2 bg-white">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="font-game text-xs text-slate-900 truncate">
                    {searchAllUnits && pickerSearch.trim()
                      ? `전체 단원 검색 결과 (${pickerCardEntries.length}장)`
                      : UNIT_METADATA[pickerUnitId].fullLabel}
                  </div>
                  <div className="flex flex-wrap items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleUnitSelectMode(pickerUnitId, 'core')}
                      className="h-7 px-2 border border-violet-600 bg-violet-50 hover:bg-violet-100 text-violet-800 text-[11px] font-bold whitespace-nowrap cursor-pointer"
                    >
                      핵심만 담기
                    </button>
                    <button
                      type="button"
                      onClick={() => handleUnitSelectMode(pickerUnitId, 'all')}
                      className="h-7 px-2 border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-[11px] font-bold whitespace-nowrap cursor-pointer"
                    >
                      도감·보스 포함 전체
                    </button>
                    <button
                      type="button"
                      onClick={() => handleUnitSelectMode(pickerUnitId, 'clear')}
                      className="h-7 px-2 border border-slate-300 bg-white hover:bg-rose-50 text-slate-700 hover:text-rose-700 text-[11px] font-bold whitespace-nowrap cursor-pointer"
                    >
                      단원 비우기
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative flex-1 min-w-[180px]">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={pickerSearch}
                      onChange={(e) => setPickerSearch(e.target.value)}
                      placeholder="카드 번호(예: 3-2-1-04), 제목, 배지 검색..."
                      aria-label="카드 검색"
                      className="h-7 w-full pl-7 pr-2 border border-slate-300 bg-white text-[11px] font-bold text-slate-900 focus:outline-none focus:border-violet-600"
                    />
                  </div>
                  <label className="inline-flex items-center gap-1 text-[11px] font-bold text-slate-700 cursor-pointer whitespace-nowrap">
                    <input
                      type="checkbox"
                      checked={searchAllUnits}
                      onChange={() => setSearchAllUnits((v) => !v)}
                      className="accent-violet-600 w-3.5 h-3.5"
                    />
                    <span>전체 학년 검색</span>
                  </label>
                </div>

                <div className="max-h-[235px] overflow-y-auto border border-slate-200 divide-y divide-slate-100">
                  {pickerCardEntries.length === 0 ? (
                    <div className="py-8 text-center text-xs font-body text-slate-500">
                      조건에 맞는 카드가 없습니다.
                    </div>
                  ) : (
                    pickerCardEntries.map(
                      ({ unitId, unitShortLabel, card, plainTitle, isCore, selected }) => (
                        <button
                          key={makeCardKey(unitId, card.id)}
                          type="button"
                          onClick={() => handleToggleCard(unitId, card.id)}
                          className={`w-full px-2.5 py-1.5 text-left flex items-center gap-2 text-[11.5px] transition-colors cursor-pointer ${
                            selected
                              ? 'bg-violet-50/70 hover:bg-violet-100/70'
                              : 'bg-white hover:bg-slate-50'
                          }`}
                        >
                          <span
                            className={`w-4 h-4 border flex items-center justify-center shrink-0 ${
                              selected
                                ? 'border-violet-600 bg-violet-600 text-white'
                                : 'border-slate-400 bg-white text-transparent'
                            }`}
                          >
                            <Check className="w-3 h-3" />
                          </span>
                          <span className="font-mono-num text-[10.5px] font-bold text-slate-500 whitespace-nowrap shrink-0">
                            {card.cardCode}
                          </span>
                          {searchAllUnits && pickerSearch.trim() && (
                            <span className="px-1 py-0.5 bg-slate-100 border border-slate-300 text-[10px] font-bold text-slate-700 whitespace-nowrap shrink-0">
                              {unitShortLabel}
                            </span>
                          )}
                          <span
                            className={`px-1.5 py-0.5 border text-[10px] font-bold whitespace-nowrap shrink-0 ${
                              isCore
                                ? 'border-slate-300 bg-white text-slate-700'
                                : 'border-amber-300 bg-amber-50 text-amber-800'
                            }`}
                          >
                            {card.badgeLabel || '개념'}
                            {!isCore ? '·기본제외' : ''}
                          </span>
                          <span className="font-body font-bold text-slate-900 truncate flex-1 min-w-0">
                            {plainTitle}
                          </span>
                        </button>
                      )
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Responsive Scaled WYSIWYG A4 Preview */}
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

      {/* Print-Only Exact Millimeter A4 Sheets */}
      <style>{`@media print { @page { size: A4 ${
        isBooklet ? 'landscape' : 'portrait'
      }; margin: 0; } }`}</style>
      <div className="hidden print-only-sheet">
        {Array.from({ length: totalPages }, (_, idx) => (
          <React.Fragment key={idx}>{renderPageCanvas(idx)}</React.Fragment>
        ))}
      </div>
    </div>
  );
};
