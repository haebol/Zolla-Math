import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  Download,
  ExternalLink,
  FileDown,
  Image as ImageIcon,
  LayoutGrid,
  Loader2,
  Printer,
  RotateCcw,
  Upload,
} from 'lucide-react';
import { ConceptCard, UnitId } from '../types/card';
import {
  CURRICULUM_UNIT_SLOTS,
  CurriculumUnitSlot,
  DEFAULT_ENGLISH_PARTIAL_CODES,
  DEFAULT_PUBLISHED_BLOG_URLS,
  DEFAULT_VACATION_UNIT_CODES,
} from '../data/curriculumChecklist';
import { SUMMARY_UNIT_GROUPS } from '../data/summaryCards';
import { BLOG_POST_BUNDLES } from '../data/blogTemplates';
import { exportElementAsPng, exportPagesAsPdf } from '../utils/exportStudio';

type WorkStatus = 'auto' | 'none' | 'wip' | 'done';
type BlogWorkStatus = 'auto' | 'none' | 'draft' | 'published';

interface UnitChecklistManualEntry {
  summary?: WorkStatus;
  vacation?: WorkStatus;
  english?: WorkStatus;
  blog?: BlogWorkStatus;
  blogUrl?: string;
  note?: string;
}

type ChecklistStorageMap = Record<string, UnitChecklistManualEntry>;

interface UnitChecklistViewProps {
  decks: Record<UnitId, ConceptCard[]>;
  publicUnitSet: Set<UnitId>;
  publicPrintEnabled: boolean;
  onJumpToUnitTab: (
    unitId: UnitId,
    tab: 'admin_manager' | 'full_print' | 'blog'
  ) => void;
}

const STORAGE_KEY = 'haebol-jman-unit-checklist-v1';
const MM_TO_PX = 3.7795275591;
const A4_LANDSCAPE_W_PX = 297 * MM_TO_PX;
const A4_LANDSCAPE_H_PX = 210 * MM_TO_PX;

const SUMMARY_COUNT_BY_CODE = new Map<string, number>(
  SUMMARY_UNIT_GROUPS.map((g) => [g.unitId, g.cardCount])
);

const BLOG_BUNDLE_CODES = new Set<string>(
  Object.keys(BLOG_POST_BUNDLES).filter((k) => k !== 'intro')
);

function loadStoredChecklist(): ChecklistStorageMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    return parsed as ChecklistStorageMap;
  } catch {
    return {};
  }
}

type HighlightFilter = 'all' | 'missing_only' | 'active_only';

interface ResolvedUnitRow {
  slot: CurriculumUnitSlot;
  created: boolean;
  cardCount: number;
  summaryState: 'none' | 'wip' | 'done';
  summaryLabel: string;
  vacationState: 'none' | 'wip' | 'done';
  vacationLabel: string;
  englishState: 'none' | 'wip' | 'done';
  englishLabel: string;
  blogState: 'none' | 'draft' | 'published';
  blogLabel: string;
  blogUrl: string;
  note: string;
  isPublic: boolean;
  isPublicPrint: boolean;
  hasManualOverride: boolean;
}

export const UnitChecklistView: React.FC<UnitChecklistViewProps> = ({
  decks,
  publicUnitSet,
  publicPrintEnabled,
  onJumpToUnitTab,
}) => {
  const [manualMap, setManualMap] = useState<ChecklistStorageMap>(() =>
    loadStoredChecklist()
  );
  const [selectedCode, setSelectedCode] = useState<string>('3-2-4');
  const [highlightFilter, setHighlightFilter] = useState<HighlightFilter>('all');
  const [exportState, setExportState] = useState<{
    busy: boolean;
    label: string;
  }>({ busy: false, label: '' });

  const previewAreaRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const restoreInputRef = useRef<HTMLInputElement>(null);
  const [previewWidth, setPreviewWidth] = useState<number>(() =>
    typeof window === 'undefined'
      ? 1120
      : Math.min(1200, Math.max(280, window.innerWidth - 24))
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(manualMap));
    } catch {
      // Ignore storage error
    }
  }, [manualMap]);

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

  const resolvedRows = useMemo<ResolvedUnitRow[]>(() => {
    return CURRICULUM_UNIT_SLOTS.map((slot) => {
      const manual = manualMap[slot.code] ?? {};
      const cards = slot.unitId ? decks[slot.unitId] ?? [] : [];
      const created = Boolean(slot.unitId && cards.length > 0);
      const cardCount = cards.length;

      // 1. 개념한장 (총정리 포카)
      const autoSummaryCount = SUMMARY_COUNT_BY_CODE.get(slot.code) ?? 0;
      const summaryMode = manual.summary ?? 'auto';
      let summaryState: 'none' | 'wip' | 'done' = 'none';
      let summaryLabel = '-';
      if (summaryMode === 'done') {
        summaryState = 'done';
        summaryLabel = autoSummaryCount > 0 ? `${autoSummaryCount}장` : '완료';
      } else if (summaryMode === 'wip') {
        summaryState = 'wip';
        summaryLabel = '중';
      } else if (summaryMode === 'none') {
        summaryState = 'none';
        summaryLabel = '-';
      } else if (autoSummaryCount > 0) {
        summaryState = 'done';
        summaryLabel = `${autoSummaryCount}장`;
      }

      // 2. 방학용
      const autoVacation = DEFAULT_VACATION_UNIT_CODES.has(slot.code);
      const vacationMode = manual.vacation ?? 'auto';
      let vacationState: 'none' | 'wip' | 'done' = 'none';
      let vacationLabel = '-';
      if (vacationMode === 'done') {
        vacationState = 'done';
        vacationLabel = '완료';
      } else if (vacationMode === 'wip') {
        vacationState = 'wip';
        vacationLabel = '중';
      } else if (vacationMode === 'none') {
        vacationState = 'none';
        vacationLabel = '-';
      } else if (autoVacation) {
        vacationState = 'done';
        vacationLabel = '수록';
      }

      // 3. 영어판
      const autoEnglishPartial = DEFAULT_ENGLISH_PARTIAL_CODES.has(slot.code);
      const englishMode = manual.english ?? 'auto';
      let englishState: 'none' | 'wip' | 'done' = 'none';
      let englishLabel = '-';
      if (englishMode === 'done') {
        englishState = 'done';
        englishLabel = '완료';
      } else if (englishMode === 'wip') {
        englishState = 'wip';
        englishLabel = '중';
      } else if (englishMode === 'none') {
        englishState = 'none';
        englishLabel = '-';
      } else if (autoEnglishPartial) {
        englishState = 'wip';
        englishLabel = '영상';
      }

      // 4. 블로그
      const autoPublishedBlogUrl = DEFAULT_PUBLISHED_BLOG_URLS[slot.code] ?? '';
      const autoHasBlogTemplate = BLOG_BUNDLE_CODES.has(slot.code);
      const blogMode = manual.blog ?? 'auto';
      let blogState: 'none' | 'draft' | 'published' = 'none';
      let blogLabel = '-';
      if (blogMode === 'published') {
        blogState = 'published';
        blogLabel = '완결';
      } else if (blogMode === 'draft') {
        blogState = 'draft';
        blogLabel = '연재';
      } else if (blogMode === 'none') {
        blogState = 'none';
        blogLabel = '-';
      } else if (autoPublishedBlogUrl) {
        blogState = 'published';
        blogLabel = '완결';
      } else if (autoHasBlogTemplate) {
        blogState = 'draft';
        blogLabel = '초안';
      }

      const isPublic = Boolean(slot.unitId && publicUnitSet.has(slot.unitId));
      const isPublicPrint = isPublic && publicPrintEnabled;

      return {
        slot,
        created,
        cardCount,
        summaryState,
        summaryLabel,
        vacationState,
        vacationLabel,
        englishState,
        englishLabel,
        blogState,
        blogLabel,
        blogUrl: manual.blogUrl || autoPublishedBlogUrl,
        note: manual.note ?? '',
        isPublic,
        isPublicPrint,
        hasManualOverride: Boolean(
          (manual.summary && manual.summary !== 'auto') ||
            (manual.vacation && manual.vacation !== 'auto') ||
            (manual.english && manual.english !== 'auto') ||
            (manual.blog && manual.blog !== 'auto') ||
            manual.blogUrl ||
            manual.note
        ),
      };
    });
  }, [manualMap, decks, publicUnitSet, publicPrintEnabled]);

  const stats = useMemo(() => {
    const total = resolvedRows.length;
    return {
      total,
      created: resolvedRows.filter((r) => r.created).length,
      summary: resolvedRows.filter((r) => r.summaryState === 'done').length,
      vacation: resolvedRows.filter((r) => r.vacationState === 'done').length,
      english: resolvedRows.filter((r) => r.englishState === 'done').length,
      englishWip: resolvedRows.filter((r) => r.englishState === 'wip').length,
      blogDone: resolvedRows.filter((r) => r.blogState === 'published').length,
      blogDraft: resolvedRows.filter((r) => r.blogState === 'draft').length,
      publicOpen: resolvedRows.filter((r) => r.isPublic).length,
      publicPrint: resolvedRows.filter((r) => r.isPublicPrint).length,
    };
  }, [resolvedRows]);

  const leftRows = useMemo(
    () => resolvedRows.filter((r) => r.slot.side === 'left'),
    [resolvedRows]
  );
  const rightRows = useMemo(
    () => resolvedRows.filter((r) => r.slot.side === 'right'),
    [resolvedRows]
  );

  const selectedRow =
    resolvedRows.find((r) => r.slot.code === selectedCode) ?? resolvedRows[0];

  const updateManualEntry = (
    code: string,
    patch: Partial<UnitChecklistManualEntry>
  ) => {
    setManualMap((prev) => ({
      ...prev,
      [code]: {
        ...(prev[code] ?? {}),
        ...patch,
      },
    }));
  };

  const cycleWorkField = (
    code: string,
    field: 'summary' | 'vacation' | 'english'
  ) => {
    const current: WorkStatus = manualMap[code]?.[field] ?? 'auto';
    const order: WorkStatus[] = ['auto', 'wip', 'done', 'none'];
    const next = order[(order.indexOf(current) + 1) % order.length];
    updateManualEntry(code, { [field]: next });
  };

  const cycleBlogField = (code: string) => {
    const current: BlogWorkStatus = manualMap[code]?.blog ?? 'auto';
    const order: BlogWorkStatus[] = ['auto', 'draft', 'published', 'none'];
    const next = order[(order.indexOf(current) + 1) % order.length];
    updateManualEntry(code, { blog: next });
  };

  const handleSavePdf = async () => {
    if (!sheetRef.current || exportState.busy) return;
    setExportState({ busy: true, label: 'A4 체크리스트 PDF 저장 중...' });
    try {
      const today = new Date().toISOString().slice(0, 10);
      await exportPagesAsPdf(
        async () => sheetRef.current,
        1,
        'landscape',
        `J-man수학_전단원_마스터체크리스트_${today}.pdf`
      );
    } finally {
      setExportState({ busy: false, label: '' });
    }
  };

  const handleSavePng = async () => {
    if (!sheetRef.current || exportState.busy) return;
    setExportState({ busy: true, label: 'A4 체크리스트 PNG 저장 중...' });
    try {
      const today = new Date().toISOString().slice(0, 10);
      await exportElementAsPng(
        sheetRef.current,
        `J-man수학_전단원_마스터체크리스트_${today}.png`,
        3
      );
    } finally {
      setExportState({ busy: false, label: '' });
    }
  };

  const handleExportJsonBackup = () => {
    const blob = new Blob([JSON.stringify(manualMap, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `jman-checklist-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJsonBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as unknown;
        if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
          setManualMap(parsed as ChecklistStorageMap);
        }
      } catch {
        // Ignore invalid JSON file
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const previewScale = Math.min(
    1,
    Math.max(0.25, (previewWidth - 8) / A4_LANDSCAPE_W_PX)
  );

  const getNextWorkflowHint = (row: ResolvedUnitRow): string => {
    if (!row.created) {
      return '① 단원 생성 대기 — 교과과정에 맞춰 18장 내외 카드 모듈 생성 필요';
    }
    if (!row.isPublic && row.blogState === 'none') {
      return '② 연재 시작 대기 — 블로그 템플릿 작성 및 웹 미리보기 해금(PUBLIC_UNIT_IDS)';
    }
    if (row.blogState === 'draft' && !row.blogUrl) {
      return '③ 마무리 글 합본 대기 — 풀컬러 3×3 + 잉크절약 1/2 PDF 발행 후 글 URL 등록';
    }
    if (!row.isPublicPrint) {
      return '④ 웹 해금·인쇄 연동 대기 — PUBLIC_UNIT_IDS 추가 + 배너 링크 교체';
    }
    if (!row.blogUrl) {
      return '⑤ 배너 링크 확인 — 마무리 합본 글 URL 입력 후 인쇄 배너와 연결';
    }
    return '✅ 웹 미리보기·인쇄·합본 블로그 연동 완료! (추후 개념1장·영어판 확장 가능)';
  };

  const renderStatusCellClass = (
    kind: 'done' | 'wip' | 'none'
  ): string => {
    if (kind === 'done') return 'bg-emerald-50 text-emerald-800 font-bold';
    if (kind === 'wip') return 'bg-amber-50 text-amber-800 font-bold';
    return 'text-slate-300';
  };

  const renderChecklistTable = (
    rows: ResolvedUnitRow[],
    tableLabel: string,
    isPrintSheet: boolean
  ) => (
    <div className="w-full">
      <div className="flex items-center justify-between border-x border-t border-slate-900 bg-slate-900 text-white px-2 py-[0.8mm]">
        <span className="font-game text-[9.5px] tracking-tight">{tableLabel}</span>
        <span className="font-mono-num text-[8.5px] text-slate-300">
          생성 {rows.filter((r) => r.created).length}/{rows.length}
        </span>
      </div>
      <table className="w-full border-collapse border border-slate-900 table-fixed text-[8.7px] leading-tight">
        <colgroup>
          <col style={{ width: '9mm' }} />
          <col />
          <col style={{ width: '11.5mm' }} />
          <col style={{ width: '10.5mm' }} />
          <col style={{ width: '10.5mm' }} />
          <col style={{ width: '10.5mm' }} />
          <col style={{ width: '12mm' }} />
          <col style={{ width: '10.5mm' }} />
          <col style={{ width: '10.5mm' }} />
        </colgroup>
        <thead>
          <tr className="bg-slate-100 border-b border-slate-900 font-bold text-slate-800 text-[8.2px] h-[5mm]">
            <th className="border-r border-slate-300 text-center">학기</th>
            <th className="border-r border-slate-300 text-left px-1.5">단원 (코드)</th>
            <th className="border-r border-slate-300 text-center">생성</th>
            <th className="border-r border-slate-300 text-center">개념1장</th>
            <th className="border-r border-slate-300 text-center">방학용</th>
            <th className="border-r border-slate-300 text-center">영어판</th>
            <th className="border-r border-slate-300 text-center">블로그</th>
            <th className="border-r border-slate-300 text-center">해금</th>
            <th className="text-center">인쇄</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, idx) => {
            const prev = rows[idx - 1];
            const isSemesterStart =
              !prev || prev.slot.semesterLabel !== row.slot.semesterLabel;
            const semesterCount = rows.filter(
              (r) => r.slot.semesterLabel === row.slot.semesterLabel
            ).length;
            const isSelected = !isPrintSheet && selectedCode === row.slot.code;

            let dimRow = false;
            if (!isPrintSheet) {
              if (highlightFilter === 'missing_only' && row.created) dimRow = true;
              if (
                highlightFilter === 'active_only' &&
                !row.isPublic &&
                row.blogState === 'none' &&
                row.summaryState === 'none' &&
                row.vacationState === 'none' &&
                row.englishState === 'none'
              ) {
                dimRow = true;
              }
            }

            return (
              <tr
                key={row.slot.code}
                onClick={
                  isPrintSheet ? undefined : () => setSelectedCode(row.slot.code)
                }
                className={`h-[4.62mm] ${
                  isSemesterStart && idx > 0
                    ? 'border-t border-slate-700'
                    : 'border-t border-slate-200'
                } ${
                  isSelected
                    ? 'bg-violet-50 ring-1 ring-inset ring-violet-500'
                    : !row.created
                    ? 'bg-slate-50/70'
                    : 'bg-white'
                } ${dimRow ? 'opacity-35' : ''} ${
                  isPrintSheet ? '' : 'cursor-pointer hover:bg-violet-50/60'
                }`}
              >
                {isSemesterStart && (
                  <td
                    rowSpan={semesterCount}
                    className="border-r border-slate-400 bg-slate-100/80 text-center font-mono-num font-bold text-slate-800 align-middle text-[8.5px]"
                  >
                    {row.slot.semesterLabel}
                  </td>
                )}

                <td className="border-r border-slate-300 px-1 truncate">
                  <span className="font-mono-num text-[7.8px] text-slate-500 mr-1">
                    {row.slot.code}
                  </span>
                  <span
                    className={`font-body ${
                      row.created ? 'text-slate-900 font-bold' : 'text-slate-400'
                    }`}
                  >
                    {row.slot.title}
                  </span>
                  {row.note && (
                    <span className="ml-1 text-[7.5px] text-violet-700 font-bold">
                      · {row.note}
                    </span>
                  )}
                </td>

                <td
                  className={`border-r border-slate-300 text-center font-mono-num ${
                    row.created
                      ? 'bg-slate-800 text-white font-bold'
                      : 'text-rose-500 font-bold text-[7.8px]'
                  }`}
                >
                  {row.created ? `${row.cardCount}장` : '미생성'}
                </td>

                <td
                  onClick={
                    isPrintSheet
                      ? undefined
                      : (e) => {
                          e.stopPropagation();
                          setSelectedCode(row.slot.code);
                          cycleWorkField(row.slot.code, 'summary');
                        }
                  }
                  title={isPrintSheet ? undefined : '클릭하여 개념1장 상태 변경'}
                  className={`border-r border-slate-300 text-center ${renderStatusCellClass(
                    row.summaryState
                  )}`}
                >
                  {row.summaryLabel}
                </td>

                <td
                  onClick={
                    isPrintSheet
                      ? undefined
                      : (e) => {
                          e.stopPropagation();
                          setSelectedCode(row.slot.code);
                          cycleWorkField(row.slot.code, 'vacation');
                        }
                  }
                  title={isPrintSheet ? undefined : '클릭하여 방학용 상태 변경'}
                  className={`border-r border-slate-300 text-center ${renderStatusCellClass(
                    row.vacationState
                  )}`}
                >
                  {row.vacationLabel}
                </td>

                <td
                  onClick={
                    isPrintSheet
                      ? undefined
                      : (e) => {
                          e.stopPropagation();
                          setSelectedCode(row.slot.code);
                          cycleWorkField(row.slot.code, 'english');
                        }
                  }
                  title={isPrintSheet ? undefined : '클릭하여 영어판 상태 변경'}
                  className={`border-r border-slate-300 text-center ${renderStatusCellClass(
                    row.englishState
                  )}`}
                >
                  {row.englishLabel}
                </td>

                <td
                  onClick={
                    isPrintSheet
                      ? undefined
                      : (e) => {
                          e.stopPropagation();
                          setSelectedCode(row.slot.code);
                          cycleBlogField(row.slot.code);
                        }
                  }
                  title={isPrintSheet ? undefined : '클릭하여 블로그 상태 변경'}
                  className={`border-r border-slate-300 text-center ${
                    row.blogState === 'published'
                      ? 'bg-violet-100 text-violet-900 font-bold'
                      : row.blogState === 'draft'
                      ? 'bg-amber-50 text-amber-800 font-bold'
                      : 'text-slate-300'
                  }`}
                >
                  {row.blogLabel}
                  {row.blogUrl ? '↗' : ''}
                </td>

                <td
                  className={`border-r border-slate-300 text-center ${
                    row.isPublic
                      ? 'bg-sky-100 text-sky-900 font-bold'
                      : 'text-slate-300'
                  }`}
                >
                  {row.isPublic ? '공개' : '-'}
                </td>

                <td
                  className={`text-center ${
                    row.isPublicPrint
                      ? 'bg-sky-600 text-white font-bold'
                      : 'text-slate-300'
                  }`}
                >
                  {row.isPublicPrint ? '3×3' : '-'}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );

  const renderA4Sheet = (isPrintSheet: boolean) => {
    const todayLabel = new Date().toISOString().slice(0, 10);
    return (
      <div
        ref={isPrintSheet ? undefined : sheetRef}
        style={{ width: '297mm', height: '210mm' }}
        className="bg-white text-slate-900 px-[6mm] py-[5mm] box-border flex flex-col justify-between select-none"
      >
        {/* Top Sheet Header */}
        <div className="flex items-end justify-between border-b-2 border-slate-900 pb-[1.8mm] shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <span className="px-1.5 py-0.5 bg-slate-900 text-white font-mono-num text-[8.5px] font-bold">
                J-man수학
              </span>
              <h2 className="font-game text-[15px] leading-none text-slate-900">
                초등수학 전단원 제작·발행 마스터 체크리스트 (1~6학년 · {stats.total}단원)
              </h2>
            </div>
            <p className="text-[8.5px] text-slate-500 font-body mt-[1mm]">
              코드 실데이터(단원생성·총정리·방학용·블로그템플릿·웹해금·학습자인쇄) 자동 반영 · 셀 클릭 시 진행 상태 수동 체크
            </p>
          </div>

          <div className="flex items-center gap-1.5 font-mono-num text-[8.5px] shrink-0">
            <span className="px-1.5 py-0.5 border border-slate-900 bg-slate-900 text-white font-bold">
              생성 {stats.created}/{stats.total}
            </span>
            <span className="px-1.5 py-0.5 border border-slate-400 bg-emerald-50 text-emerald-900 font-bold">
              개념1장 {stats.summary}
            </span>
            <span className="px-1.5 py-0.5 border border-slate-400 bg-emerald-50 text-emerald-900 font-bold">
              방학 {stats.vacation}
            </span>
            <span className="px-1.5 py-0.5 border border-slate-400 bg-amber-50 text-amber-900 font-bold">
              영어 {stats.english}
              {stats.englishWip > 0 ? `(+${stats.englishWip})` : ''}
            </span>
            <span className="px-1.5 py-0.5 border border-slate-400 bg-violet-50 text-violet-900 font-bold">
              블로그 {stats.blogDone}완·{stats.blogDraft}중
            </span>
            <span className="px-1.5 py-0.5 border border-slate-400 bg-sky-50 text-sky-900 font-bold">
              해금 {stats.publicOpen} · 인쇄 {stats.publicPrint}
            </span>
            <span className="text-slate-400 pl-1">{todayLabel}</span>
          </div>
        </div>

        {/* 2-Column 36 + 36 Tables */}
        <div className="grid grid-cols-2 gap-[4mm] my-[1.5mm] flex-1 items-start">
          {renderChecklistTable(leftRows, '1~3학년 (1-1 ~ 3-2 · 36단원)', isPrintSheet)}
          {renderChecklistTable(rightRows, '4~6학년 (4-1 ~ 6-2 · 36단원)', isPrintSheet)}
        </div>

        {/* Bottom Workflow Footer */}
        <div className="flex items-center justify-between border-t border-slate-300 pt-[1mm] text-[8px] font-body text-slate-600 shrink-0">
          <span>
            발행 순서: ① 단원 생성 → ② 웹 미리보기 해금 &amp; 블로그 연재 시작 → ③ 마무리 글 합본 PDF(3×3 풀컬러 + 1/2 절약) 공개 → ④ 학습자 인쇄 해금 &amp; 배너 URL 연결
          </span>
          <span className="font-mono-num font-bold text-slate-700">
            haebol.com · A4 1장 마스터표
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="no-print max-w-[1240px] mx-auto px-2.5 sm:px-6 py-3 space-y-2.5">
        {/* Top Admin Action Toolbar */}
        <div className="bg-white border border-slate-300 p-2.5 sm:p-3 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="space-y-0.5">
              <h1 className="font-game text-base sm:text-lg text-slate-900">
                전단원 작업 마스터 체크리스트 (A4 가로 1장)
              </h1>
              <p className="text-[11px] text-slate-500 font-body">
                표 안의 셀(개념1장·방학용·영어판·블로그)을 누르면 상태가 바로 바뀝니다. 미생성 단원은 <strong className="text-rose-600">빨간 글씨(미생성)</strong>로 표시됩니다.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {exportState.busy && (
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-violet-700 mr-1">
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>{exportState.label}</span>
                </span>
              )}

              <div className="inline-flex h-8 border border-slate-300 bg-white text-[11px] font-bold">
                {(
                  [
                    { id: 'all', label: '전체 보기' },
                    { id: 'missing_only', label: '미생성 강조' },
                    { id: 'active_only', label: '진행·해금만' },
                  ] as const
                ).map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setHighlightFilter(item.id)}
                    className={`px-2.5 whitespace-nowrap cursor-pointer transition-colors ${
                      idx > 0 ? 'border-l border-slate-300' : ''
                    } ${
                      highlightFilter === item.id
                        ? 'bg-slate-900 text-white'
                        : 'bg-white text-slate-700 hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                disabled={exportState.busy}
                onClick={handleSavePng}
                className="h-8 px-2.5 border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
              >
                <ImageIcon className="w-3.5 h-3.5 text-violet-600" />
                <span>PNG</span>
              </button>

              <button
                type="button"
                disabled={exportState.busy}
                onClick={handleSavePdf}
                className="h-8 px-2.5 border border-slate-300 bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold inline-flex items-center gap-1 cursor-pointer disabled:opacity-50"
              >
                <FileDown className="w-3.5 h-3.5 text-violet-600" />
                <span>PDF</span>
              </button>

              <button
                type="button"
                onClick={() => window.print()}
                className="h-8 px-3 border border-slate-900 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>A4 1장 인쇄</span>
              </button>

              <button
                type="button"
                onClick={handleExportJsonBackup}
                title="수동 체크·블로그 URL 백업 파일 저장"
                className="h-8 px-2 border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">백업</span>
              </button>

              <button
                type="button"
                onClick={() => restoreInputRef.current?.click()}
                title="백업 JSON 불러오기"
                className="h-8 px-2 border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">복원</span>
              </button>
              <input
                ref={restoreInputRef}
                type="file"
                accept="application/json"
                onChange={handleImportJsonBackup}
                className="hidden"
              />

              <button
                type="button"
                onClick={() => setManualMap({})}
                title="수동 체크 내역을 코드 기본값으로 초기화"
                className="h-8 px-2 border border-slate-300 bg-white hover:bg-rose-50 text-slate-600 hover:text-rose-700 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">초기화</span>
              </button>
            </div>
          </div>

          {/* Selected Unit Quick Editor & Workflow Guidance Bar */}
          {selectedRow && (
            <div className="pt-2 border-t border-slate-200 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2 text-xs">
              <div className="flex flex-wrap items-center gap-2 min-w-0">
                <span className="px-2 py-0.5 bg-violet-100 border border-violet-300 font-mono-num font-bold text-violet-900">
                  {selectedRow.slot.code}
                </span>
                <span className="font-game text-sm text-slate-900">
                  {selectedRow.slot.title}
                </span>
                <span className="text-[11px] text-slate-600 font-body">
                  {getNextWorkflowHint(selectedRow)}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => cycleWorkField(selectedRow.slot.code, 'summary')}
                  className="h-7 px-2 border border-slate-300 bg-white hover:bg-slate-50 text-[11px] font-bold cursor-pointer"
                >
                  개념1장: {selectedRow.summaryLabel}
                </button>
                <button
                  type="button"
                  onClick={() => cycleWorkField(selectedRow.slot.code, 'vacation')}
                  className="h-7 px-2 border border-slate-300 bg-white hover:bg-slate-50 text-[11px] font-bold cursor-pointer"
                >
                  방학용: {selectedRow.vacationLabel}
                </button>
                <button
                  type="button"
                  onClick={() => cycleWorkField(selectedRow.slot.code, 'english')}
                  className="h-7 px-2 border border-slate-300 bg-white hover:bg-slate-50 text-[11px] font-bold cursor-pointer"
                >
                  영어판: {selectedRow.englishLabel}
                </button>
                <button
                  type="button"
                  onClick={() => cycleBlogField(selectedRow.slot.code)}
                  className="h-7 px-2 border border-slate-300 bg-white hover:bg-slate-50 text-[11px] font-bold cursor-pointer"
                >
                  블로그: {selectedRow.blogLabel}
                </button>

                <input
                  type="text"
                  value={selectedRow.note}
                  onChange={(e) =>
                    updateManualEntry(selectedRow.slot.code, { note: e.target.value })
                  }
                  placeholder="짧은 메모 (예: 6편 중 3편)"
                  className="h-7 px-2 border border-slate-300 bg-white text-[11px] w-36 focus:outline-none focus:border-slate-900"
                />

                <input
                  type="url"
                  value={selectedRow.blogUrl}
                  onChange={(e) =>
                    updateManualEntry(selectedRow.slot.code, {
                      blogUrl: e.target.value,
                    })
                  }
                  placeholder="마무리 합본 블로그 URL"
                  className="h-7 px-2 border border-slate-300 bg-white text-[11px] w-48 focus:outline-none focus:border-slate-900"
                />

                {selectedRow.blogUrl && (
                  <a
                    href={selectedRow.blogUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="저장된 블로그 글 열기"
                    className="h-7 px-2 border border-slate-900 bg-white hover:bg-slate-100 text-slate-900 text-[11px] font-bold inline-flex items-center gap-1"
                  >
                    <ExternalLink className="w-3 h-3" />
                    <span>열기</span>
                  </a>
                )}

                {selectedRow.slot.unitId && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        onJumpToUnitTab(selectedRow.slot.unitId!, 'admin_manager')
                      }
                      className="h-7 px-2 border border-slate-300 bg-slate-50 hover:bg-slate-200 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <LayoutGrid className="w-3 h-3" />
                      <span>단원</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        onJumpToUnitTab(selectedRow.slot.unitId!, 'full_print')
                      }
                      className="h-7 px-2 border border-slate-300 bg-slate-50 hover:bg-slate-200 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Printer className="w-3 h-3" />
                      <span>인쇄</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onJumpToUnitTab(selectedRow.slot.unitId!, 'blog')}
                      className="h-7 px-2 border border-slate-300 bg-slate-50 hover:bg-slate-200 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
                    >
                      <BookOpen className="w-3 h-3" />
                      <span>블로그</span>
                    </button>
                  </>
                )}

                {selectedRow.hasManualOverride && (
                  <span className="inline-flex items-center gap-0.5 text-[10px] font-bold text-emerald-700">
                    <Check className="w-3 h-3" />
                    <span>저장됨</span>
                  </span>
                )}
              </div>
            </div>
          )}
        </div>

        {/* WYSIWYG A4 Landscape 1-Page Preview */}
        <div ref={previewAreaRef} className="w-full flex justify-center pt-1">
          <div
            style={{
              width: `${Math.round(A4_LANDSCAPE_W_PX * previewScale)}px`,
              height: `${Math.round(A4_LANDSCAPE_H_PX * previewScale)}px`,
            }}
            className="relative border border-slate-300 shadow-sm bg-white overflow-hidden shrink-0"
          >
            <div
              style={{
                transform: `scale(${previewScale})`,
                transformOrigin: 'top left',
              }}
            >
              {renderA4Sheet(false)}
            </div>
          </div>
        </div>
      </div>

      {/* Print-Only Exact A4 Landscape 1-Page Output */}
      <style>{`@media print { @page { size: A4 landscape; margin: 0; } }`}</style>
      <div className="hidden print-only-sheet">{renderA4Sheet(true)}</div>
    </div>
  );
};
