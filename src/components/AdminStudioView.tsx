import React, { useEffect, useMemo, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Lock,
  Play,
  Search,
  SlidersHorizontal,
  Unlock,
  X,
} from 'lucide-react';
import { ConceptCard, UnitId } from '../types/card';
import { UNIT_METADATA } from '../data/gugudanCards';
import { ConceptPhotocard } from './ConceptPhotocard';
import { ActiveCardVideoModal, CardVideoShortsModal } from './CardVideoShortsModal';
import { getVideoLinkForCard } from '../data/videoCardLinks';

export type AdminUnitDomain = 'calc' | 'measure' | 'shape' | 'other';

interface AdminStudioViewProps {
  unitOrder: UnitId[];
  unitDomainMap: Record<UnitId, AdminUnitDomain>;
  publicUnitSet: Set<UnitId>;
  decks: Record<UnitId, ConceptCard[]>;
  activeUnit: UnitId;
  onSelectUnit: (uid: UnitId) => void;
}

const DOMAIN_LABEL: Record<AdminUnitDomain, string> = {
  calc: '연산',
  measure: '측정',
  shape: '도형',
  other: '기타',
};

type PublicFilter = 'ALL' | 'PUBLIC' | 'PRIVATE';
type GradeSearchFilter = 'ALL' | '1' | '2' | '3' | '4' | '5' | '6';
type DomainSearchFilter = 'ALL' | AdminUnitDomain;
type ScopeMode = 'unit' | 'cross';
type CardBadgeFilter =
  | 'ALL'
  | '도감'
  | '기본'
  | '필살'
  | '핵심'
  | '함정'
  | '보스·칭찬';
type ColMode = 2 | 3 | 4;

interface StageCardItem {
  unitId: UnitId;
  card: ConceptCard;
}

export const AdminStudioView: React.FC<AdminStudioViewProps> = ({
  unitOrder,
  unitDomainMap,
  publicUnitSet,
  decks,
  activeUnit,
  onSelectUnit,
}) => {
  const [publicFilter, setPublicFilter] = useState<PublicFilter>('ALL');
  const [gradeFilter, setGradeFilter] = useState<GradeSearchFilter>('ALL');
  const [domainFilter, setDomainFilter] = useState<DomainSearchFilter>('ALL');
  const [scopeMode, setScopeMode] = useState<ScopeMode>('unit');
  const [badgeFilter, setBadgeFilter] = useState<CardBadgeFilter>('ALL');
  const [prereqOnly, setPrereqOnly] = useState<boolean>(false);
  const [cardSearch, setCardSearch] = useState<string>('');
  const [colMode, setColMode] = useState<ColMode>(() =>
    typeof window !== 'undefined' && window.innerWidth >= 768 ? 4 : 2
  );
  const [viewportSize, setViewportSize] = useState<{ w: number; h: number }>(() =>
    typeof window === 'undefined'
      ? { w: 1200, h: 800 }
      : { w: window.innerWidth, h: window.innerHeight }
  );
  const [zoomedItem, setZoomedItem] = useState<StageCardItem | null>(null);
  const [activeVideoModal, setActiveVideoModal] = useState<ActiveCardVideoModal | null>(null);
  const [showFilters, setShowFilters] = useState<boolean>(false);

  useEffect(() => {
    const onResize = () => {
      setViewportSize({ w: window.innerWidth, h: window.innerHeight });
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const publicCount = useMemo(
    () => unitOrder.filter((uid) => publicUnitSet.has(uid)).length,
    [unitOrder, publicUnitSet]
  );
  const privateCount = unitOrder.length - publicCount;

  const filteredUnits = useMemo(() => {
    return unitOrder.filter((uid) => {
      const isPublic = publicUnitSet.has(uid);
      if (publicFilter === 'PUBLIC' && !isPublic) return false;
      if (publicFilter === 'PRIVATE' && isPublic) return false;
      const meta = UNIT_METADATA[uid];
      if (gradeFilter !== 'ALL' && meta.grade !== gradeFilter) return false;
      const domain = unitDomainMap[uid] ?? 'other';
      if (domainFilter !== 'ALL' && domain !== domainFilter) return false;
      return true;
    });
  }, [unitOrder, publicUnitSet, publicFilter, gradeFilter, domainFilter, unitDomainMap]);

  useEffect(() => {
    if (
      scopeMode === 'unit' &&
      filteredUnits.length > 0 &&
      !filteredUnits.includes(activeUnit)
    ) {
      onSelectUnit(filteredUnits[0]);
    }
  }, [scopeMode, filteredUnits, activeUnit, onSelectUnit]);

  const activeUnitIdx = filteredUnits.indexOf(activeUnit);
  const prevUnit = activeUnitIdx > 0 ? filteredUnits[activeUnitIdx - 1] : null;
  const nextUnit =
    activeUnitIdx >= 0 && activeUnitIdx < filteredUnits.length - 1
      ? filteredUnits[activeUnitIdx + 1]
      : null;

  const stageItems = useMemo<StageCardItem[]>(() => {
    const q = cardSearch.trim().toLowerCase();
    const targetUnits = scopeMode === 'cross' ? filteredUnits : [activeUnit];
    const items: StageCardItem[] = [];

    for (const uid of targetUnits) {
      const cards = decks[uid] ?? [];
      for (const card of cards) {
        if (badgeFilter === '도감' && card.badgeLabel !== '도감') continue;
        if (badgeFilter === '기본' && card.badgeLabel !== '기본') continue;
        if (badgeFilter === '필살' && card.badgeLabel !== '필살') continue;
        if (badgeFilter === '핵심' && card.badgeLabel !== '핵심') continue;
        if (badgeFilter === '함정' && card.badgeLabel !== '함정') continue;
        if (
          badgeFilter === '보스·칭찬' &&
          !['보스', '칭찬', '도전', '스페셜'].includes(card.badgeLabel)
        ) {
          continue;
        }
        if (
          prereqOnly &&
          !card.title.includes('선수학습') &&
          !(card.memeStat ?? '').includes('선수학습')
        ) {
          continue;
        }
        if (q) {
          const meta = UNIT_METADATA[uid];
          const haystack = `${meta.shortLabel} ${card.cardCode} ${card.badgeLabel} ${card.title} ${card.memeStat ?? ''} ${card.easyTipText ?? ''} ${card.tipText}`.toLowerCase();
          if (!haystack.includes(q)) continue;
        }
        items.push({ unitId: uid, card });
      }
    }
    return items;
  }, [scopeMode, filteredUnits, activeUnit, decks, badgeFilter, prereqOnly, cardSearch]);

  const cardWidth = useMemo(() => {
    const { w } = viewportSize;
    if (colMode === 4) {
      if (w >= 1024) {
        const pad = 48;
        const gap = 60;
        const maxW = Math.floor((Math.min(w, 1200) - pad - gap) / 4);
        return Math.min(268, maxW);
      }
      if (w >= 768) {
        const pad = 48;
        const gap = 36;
        const maxW = Math.floor((w - pad - gap) / 4);
        return Math.max(148, Math.min(268, maxW));
      }
      const pad = w < 640 ? 24 : 48;
      const gap = w < 640 ? 8 : 20;
      const maxW = Math.floor((w - pad - gap) / 2);
      return Math.max(130, maxW);
    }
    if (colMode === 2) {
      const pad = w < 640 ? 24 : 48;
      const gap = w < 640 ? 8 : 20;
      const maxW = Math.floor((Math.min(w, 1200) - pad - gap) / 2);
      return w < 640 ? Math.max(130, maxW) : Math.min(268, maxW);
    }
    const pad = w < 640 ? 24 : 48;
    const gap = w < 640 ? 12 : 40;
    const maxW = Math.floor((Math.min(w, 1200) - pad - gap) / 3);
    return w < 640 ? Math.max(96, maxW) : Math.min(268, maxW);
  }, [viewportSize, colMode]);

  const zoomedCardWidth = useMemo(() => {
    const { w, h } = viewportSize;
    const availH = Math.max(330, h - 136);
    const maxWByHeight = (availH * 275) / 425;
    return Math.round(Math.max(240, Math.min(340, w - 40, maxWByHeight)));
  }, [viewportSize]);

  const zoomedIdx = zoomedItem
    ? stageItems.findIndex(
        (item) => item.unitId === zoomedItem.unitId && item.card.id === zoomedItem.card.id
      )
    : -1;
  const prevZoomItem = zoomedIdx > 0 ? stageItems[zoomedIdx - 1] : null;
  const nextZoomItem =
    zoomedIdx >= 0 && zoomedIdx < stageItems.length - 1
      ? stageItems[zoomedIdx + 1]
      : null;

  useEffect(() => {
    if (!zoomedItem || activeVideoModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setZoomedItem(null);
      } else if (e.key === 'ArrowLeft' && prevZoomItem) {
        setZoomedItem(prevZoomItem);
      } else if (e.key === 'ArrowRight' && nextZoomItem) {
        setZoomedItem(nextZoomItem);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomedItem, activeVideoModal, prevZoomItem, nextZoomItem]);

  const zoomedVideoLink = zoomedItem ? getVideoLinkForCard(zoomedItem.card.id) : null;

  const activeMeta = UNIT_METADATA[activeUnit];
  const isActivePublic = publicUnitSet.has(activeUnit);
  const activeDomain = unitDomainMap[activeUnit] ?? 'other';

  const activeFilterCount =
    (publicFilter !== 'ALL' ? 1 : 0) +
    (gradeFilter !== 'ALL' ? 1 : 0) +
    (domainFilter !== 'ALL' ? 1 : 0) +
    (scopeMode !== 'unit' ? 1 : 0) +
    (badgeFilter !== 'ALL' ? 1 : 0) +
    (prereqOnly ? 1 : 0) +
    (cardSearch.trim().length > 0 ? 1 : 0);

  const hasActiveFilter = activeFilterCount > 0;

  const resetFilters = () => {
    setPublicFilter('ALL');
    setGradeFilter('ALL');
    setDomainFilter('ALL');
    setScopeMode('unit');
    setBadgeFilter('ALL');
    setPrereqOnly(false);
    setCardSearch('');
  };

  return (
    <div className="w-full min-h-[calc(100vh-52px)] bg-white">
      {/* Compact Top Control Bar (1 primary row + collapsible filter drawer) */}
      <div className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-2.5 sm:px-6 py-2 space-y-2">
          {/* Primary Single Row: Unit Selector + Search (PC) + Filter Toggle + Column Mode */}
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
            {scopeMode === 'unit' ? (
              <div className="flex items-center gap-1 flex-1 min-w-0 md:max-w-[320px]">
                <button
                  type="button"
                  disabled={!prevUnit}
                  onClick={() => prevUnit && onSelectUnit(prevUnit)}
                  aria-label="이전 단원"
                  title="이전 단원"
                  className="w-7 h-7 border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 inline-flex items-center justify-center disabled:opacity-35 cursor-pointer disabled:cursor-default shrink-0"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <select
                  aria-label="단원 선택"
                  value={filteredUnits.includes(activeUnit) ? activeUnit : filteredUnits[0] ?? activeUnit}
                  onChange={(e) => onSelectUnit(e.target.value as UnitId)}
                  className="h-7 flex-1 min-w-0 w-full px-1.5 sm:px-2 border border-slate-900 bg-white text-xs font-bold text-slate-900 cursor-pointer truncate"
                >
                  {filteredUnits.length === 0 ? (
                    <option value={activeUnit}>일치하는 단원 없음</option>
                  ) : (
                    filteredUnits.map((uid) => {
                      const meta = UNIT_METADATA[uid];
                      const pubTag = publicUnitSet.has(uid) ? '[공개]' : '[비공개]';
                      return (
                        <option key={uid} value={uid}>
                          {pubTag} {meta.shortLabel} ({(decks[uid] ?? []).length}장)
                        </option>
                      );
                    })
                  )}
                </select>
                <button
                  type="button"
                  disabled={!nextUnit}
                  onClick={() => nextUnit && onSelectUnit(nextUnit)}
                  aria-label="다음 단원"
                  title="다음 단원"
                  className="w-7 h-7 border border-slate-300 bg-white hover:bg-slate-100 text-slate-700 inline-flex items-center justify-center disabled:opacity-35 cursor-pointer disabled:cursor-default shrink-0"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setScopeMode('unit')}
                className="h-7 px-2 border border-violet-400 bg-violet-50 text-violet-800 text-xs font-bold inline-flex items-center gap-1 flex-1 min-w-0 md:flex-initial truncate cursor-pointer"
              >
                <span className="truncate">횡단 검수 중 ({filteredUnits.length}단원) · 단원모드 복귀</span>
              </button>
            )}

            {/* Quick Search Input on Tablet/PC */}
            <div className="hidden md:block relative w-44 lg:w-56 ml-auto">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={cardSearch}
                onChange={(e) => setCardSearch(e.target.value)}
                placeholder="코드·제목·키워드..."
                className="w-full h-7 pl-7 pr-6 border border-slate-300 bg-white text-[11.5px] text-slate-900 focus:outline-none focus:border-violet-600"
              />
              {cardSearch && (
                <button
                  type="button"
                  aria-label="검색어 지우기"
                  onClick={() => setCardSearch('')}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Collapsible Filter Drawer Toggle */}
            <button
              type="button"
              aria-expanded={showFilters}
              onClick={() => setShowFilters((v) => !v)}
              className={`h-7 px-2 border text-[11px] font-bold inline-flex items-center gap-1 shrink-0 cursor-pointer transition-colors ${
                showFilters || hasActiveFilter
                  ? 'border-violet-500 bg-violet-50 text-violet-800'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
              }`}
            >
              <SlidersHorizontal className="w-3.5 h-3.5 shrink-0" />
              <span>필터</span>
              {activeFilterCount > 0 && (
                <span className="px-1 bg-violet-600 text-white text-[10px] leading-4 font-mono-num">
                  {activeFilterCount}
                </span>
              )}
              <ChevronDown
                className={`w-3 h-3 transition-transform ${showFilters ? 'rotate-180' : ''}`}
              />
            </button>

            {/* Column Mode Toggle */}
            <div className="inline-flex border border-slate-300 bg-white text-[11px] font-bold shrink-0">
              {([2, 3, 4] as ColMode[]).map((mode, idx) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setColMode(mode)}
                  className={`${mode === 4 ? 'hidden md:inline-block ' : ''}px-1.5 sm:px-2 py-1 cursor-pointer transition-colors ${
                    idx > 0 ? 'border-l border-slate-300' : ''
                  } ${
                    colMode === mode
                      ? 'bg-violet-600 text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {mode}열
                </button>
              ))}
            </div>
          </div>

          {/* Active filter reminder chip bar when drawer is collapsed */}
          {!showFilters && hasActiveFilter && (
            <div className="flex flex-wrap items-center justify-between gap-1.5 text-[11px] text-slate-600 pt-1 border-t border-slate-200/70">
              <div className="flex flex-wrap items-center gap-1 min-w-0">
                <span className="font-bold text-violet-700">적용됨:</span>
                {publicFilter !== 'ALL' && (
                  <span className="px-1.5 py-0.5 bg-white border border-slate-300">
                    {publicFilter === 'PUBLIC' ? '공개' : '비공개'}
                  </span>
                )}
                {gradeFilter !== 'ALL' && (
                  <span className="px-1.5 py-0.5 bg-white border border-slate-300">
                    {gradeFilter}학년
                  </span>
                )}
                {domainFilter !== 'ALL' && (
                  <span className="px-1.5 py-0.5 bg-white border border-slate-300">
                    {DOMAIN_LABEL[domainFilter]}
                  </span>
                )}
                {scopeMode === 'cross' && (
                  <span className="px-1.5 py-0.5 bg-violet-100 border border-violet-300 text-violet-800 font-bold">
                    횡단
                  </span>
                )}
                {badgeFilter !== 'ALL' && (
                  <span className="px-1.5 py-0.5 bg-white border border-slate-300">
                    {badgeFilter}
                  </span>
                )}
                {prereqOnly && (
                  <span className="px-1.5 py-0.5 bg-amber-50 border border-amber-300 text-amber-800">
                    선수학습
                  </span>
                )}
                {cardSearch.trim() && (
                  <span className="px-1.5 py-0.5 bg-white border border-slate-300 truncate max-w-[120px]">
                    &ldquo;{cardSearch.trim()}&rdquo;
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={resetFilters}
                className="px-2 py-0.5 border border-slate-300 bg-white hover:bg-slate-100 text-[11px] font-bold text-slate-700 cursor-pointer shrink-0"
              >
                초기화
              </button>
            </div>
          )}

          {/* Collapsible Filter Drawer */}
          {showFilters && (
            <div className="pt-2 border-t border-slate-200 space-y-2">
              <div className="flex flex-wrap items-center gap-1.5">
                {/* Public Status Filter */}
                <div className="inline-flex border border-slate-300 bg-white text-[11px] font-bold shrink-0">
                  {(
                    [
                      { id: 'ALL', label: `전체 ${unitOrder.length}` },
                      { id: 'PUBLIC', label: `공개 ${publicCount}` },
                      { id: 'PRIVATE', label: `비공개 ${privateCount}` },
                    ] as { id: PublicFilter; label: string }[]
                  ).map((opt, idx) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setPublicFilter(opt.id)}
                      className={`px-2 py-1 cursor-pointer whitespace-nowrap transition-colors ${
                        idx > 0 ? 'border-l border-slate-300' : ''
                      } ${
                        publicFilter === opt.id
                          ? 'bg-slate-900 text-white'
                          : 'text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                {/* Grade Selector */}
                <select
                  aria-label="학년 필터"
                  value={gradeFilter}
                  onChange={(e) => setGradeFilter(e.target.value as GradeSearchFilter)}
                  className="h-7 px-1.5 border border-slate-300 bg-white text-[11.5px] font-bold text-slate-800 cursor-pointer"
                >
                  <option value="ALL">전체 학년</option>
                  <option value="1">1학년</option>
                  <option value="2">2학년</option>
                  <option value="3">3학년</option>
                  <option value="4">4학년</option>
                  <option value="5">5학년</option>
                  <option value="6">6학년</option>
                </select>

                {/* Domain Selector */}
                <select
                  aria-label="계통 필터"
                  value={domainFilter}
                  onChange={(e) => setDomainFilter(e.target.value as DomainSearchFilter)}
                  className="h-7 px-1.5 border border-slate-300 bg-white text-[11.5px] font-bold text-slate-800 cursor-pointer"
                >
                  <option value="ALL">전체 계통</option>
                  <option value="calc">연산</option>
                  <option value="measure">측정</option>
                  <option value="shape">도형</option>
                  <option value="other">기타</option>
                </select>

                {/* Scope Toggle */}
                <div className="inline-flex border border-slate-300 bg-white text-[11px] font-bold shrink-0">
                  <button
                    type="button"
                    onClick={() => setScopeMode('unit')}
                    className={`px-2 py-1 cursor-pointer whitespace-nowrap transition-colors ${
                      scopeMode === 'unit'
                        ? 'bg-violet-700 text-white'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    선택 단원
                  </button>
                  <button
                    type="button"
                    onClick={() => setScopeMode('cross')}
                    className={`px-2 py-1 border-l border-slate-300 cursor-pointer whitespace-nowrap transition-colors ${
                      scopeMode === 'cross'
                        ? 'bg-violet-700 text-white'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    횡단 ({filteredUnits.length})
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {/* Mobile Badge Select */}
                <select
                  aria-label="배지 필터"
                  value={badgeFilter}
                  onChange={(e) => setBadgeFilter(e.target.value as CardBadgeFilter)}
                  className="sm:hidden h-7 px-1.5 border border-slate-300 bg-white text-[11.5px] font-bold text-slate-800 cursor-pointer"
                >
                  <option value="ALL">전체 배지</option>
                  <option value="도감">도감</option>
                  <option value="기본">기본</option>
                  <option value="필살">필살</option>
                  <option value="핵심">핵심</option>
                  <option value="함정">함정</option>
                  <option value="보스·칭찬">보스·칭찬</option>
                </select>

                {/* Desktop Badge Pills */}
                <div className="hidden sm:flex items-center gap-1 flex-wrap">
                  {(
                    ['ALL', '도감', '기본', '필살', '핵심', '함정', '보스·칭찬'] as CardBadgeFilter[]
                  ).map((badge) => (
                    <button
                      key={badge}
                      type="button"
                      onClick={() => setBadgeFilter(badge)}
                      className={`px-2 py-0.5 text-[11px] font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                        badgeFilter === badge
                          ? 'bg-violet-100 text-violet-800 border-violet-400'
                          : 'bg-white text-slate-600 border-slate-300 hover:text-slate-900'
                      }`}
                    >
                      {badge === 'ALL' ? '전체 배지' : badge}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setPrereqOnly((v) => !v)}
                  className={`h-7 sm:h-auto px-2 py-0.5 text-[11px] font-bold border transition-colors cursor-pointer whitespace-nowrap ${
                    prereqOnly
                      ? 'bg-amber-100 text-amber-800 border-amber-400'
                      : 'bg-white text-slate-600 border-slate-300 hover:text-slate-900'
                  }`}
                >
                  선수학습만
                </button>

                {/* Mobile Keyword Search */}
                <div className="md:hidden relative flex-1 min-w-[130px]">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={cardSearch}
                    onChange={(e) => setCardSearch(e.target.value)}
                    placeholder="코드·제목 검색..."
                    className="w-full h-7 pl-7 pr-6 border border-slate-300 bg-white text-[11.5px] text-slate-900 focus:outline-none focus:border-violet-600"
                  />
                  {cardSearch && (
                    <button
                      type="button"
                      aria-label="검색어 지우기"
                      onClick={() => setCardSearch('')}
                      className="absolute right-1.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>

                {hasActiveFilter && (
                  <button
                    type="button"
                    onClick={resetFilters}
                    className="h-7 px-2 border border-slate-300 bg-white hover:bg-slate-100 text-[11px] font-bold text-slate-600 cursor-pointer whitespace-nowrap ml-auto"
                  >
                    초기화
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Full-Width Student Stage Preview (max-w-[1200px] 1:1 with student gallery) */}
      <div className="max-w-[1200px] mx-auto px-2.5 sm:px-6 pt-2.5 sm:pt-3 pb-10">
        {/* Slim 1-Line Stage Status Header */}
        <div className="flex items-center justify-between gap-2 pb-2 border-b border-slate-200">
          {scopeMode === 'unit' ? (
            <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
              <span
                className={`inline-flex items-center gap-1 px-1.5 py-0.5 text-[10.5px] sm:text-[11px] font-bold border shrink-0 ${
                  isActivePublic
                    ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                    : 'bg-slate-100 text-slate-700 border-slate-300'
                }`}
              >
                {isActivePublic ? (
                  <>
                    <Unlock className="w-3 h-3" />
                    공개중
                  </>
                ) : (
                  <>
                    <Lock className="w-3 h-3" />
                    비공개
                  </>
                )}
              </span>
              <h2 className="font-game text-sm sm:text-lg text-slate-900 truncate">
                {activeMeta.fullLabel}
              </h2>
              <span className="hidden sm:inline-block px-1.5 py-0.5 bg-slate-100 text-slate-600 text-[11px] font-bold shrink-0">
                {DOMAIN_LABEL[activeDomain]}
              </span>
            </div>
          ) : (
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="px-1.5 py-0.5 bg-violet-100 text-violet-800 border border-violet-300 text-[11px] font-bold shrink-0">
                횡단 검수
              </span>
              <span className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                {filteredUnits.length}단원 · {stageItems.length}장
              </span>
            </div>
          )}

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[11px] sm:text-xs font-mono-num text-slate-500">
              {stageItems.length}/{(decks[activeUnit] ?? []).length}장
            </span>
            <span className="hidden lg:inline text-[11px] text-slate-400">
              영상 카드 클릭 시 바로 재생 · 일반 카드 클릭 시 1:1 확대
            </span>
          </div>
        </div>

        {/* 1:1 Student Photocard Grid */}
        {stageItems.length === 0 ? (
          <div className="mt-8 border border-dashed border-slate-300 bg-slate-50 py-14 text-center space-y-2">
            <p className="text-sm font-bold text-slate-700">
              필터 조건에 맞는 포토카드가 없습니다.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="px-3 py-1.5 bg-slate-900 text-white text-xs font-bold cursor-pointer"
            >
              필터 초기화
            </button>
          </div>
        ) : (
          <div
            className={`mt-6 grid justify-items-center ${
              colMode === 4
                ? 'grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4 md:gap-5'
                : colMode === 2
                ? 'grid-cols-2 gap-2 sm:gap-5'
                : 'grid-cols-3 gap-1.5 sm:gap-5'
            }`}
          >
            {stageItems.map((item) => {
              const videoLink = getVideoLinkForCard(item.card.id);
              return (
                <div
                  key={`${item.unitId}-${item.card.id}`}
                  onClick={() => {
                    if (videoLink) {
                      setActiveVideoModal({
                        target: videoLink.target,
                        title: videoLink.title,
                        bridgeNote: videoLink.bridgeNote,
                      });
                    } else {
                      setZoomedItem(item);
                    }
                  }}
                  className="relative group cursor-pointer"
                >
                  <ConceptPhotocard
                    card={item.card}
                    widthPx={cardWidth}
                    onVideoButtonClick={
                      videoLink
                        ? () =>
                            setActiveVideoModal({
                              target: videoLink.target,
                              title: videoLink.title,
                              bridgeNote: videoLink.bridgeNote,
                            })
                        : undefined
                    }
                  />
                  {scopeMode === 'cross' && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectUnit(item.unitId);
                        setScopeMode('unit');
                      }}
                      title="이 단원 무대로 이동"
                      className="absolute top-1.5 left-1.5 px-1.5 py-0.5 bg-slate-900/85 hover:bg-violet-700 text-white text-[10px] font-bold border border-white/60 shadow-sm z-10 cursor-pointer"
                    >
                      {UNIT_METADATA[item.unitId].shortLabel}
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* 1:1 Student Zoom Modal (No 쉬운말 vs 원래말 panel) */}
      {zoomedItem && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/65 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4"
          onClick={() => setZoomedItem(null)}
        >
          <div
            className="relative flex flex-col items-center gap-2"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="w-full flex items-center justify-between gap-2"
              style={{ width: zoomedCardWidth }}
            >
              <div className="flex items-center gap-1.5 min-w-0">
                <span className="px-2 py-1 border-2 border-slate-900 bg-white text-slate-900 text-xs font-bold font-mono-num shadow-md shrink-0">
                  {zoomedIdx >= 0 ? `${zoomedIdx + 1} / ${stageItems.length}` : ''}
                </span>
                <span className="px-2 py-1 border-2 border-slate-900 bg-white text-slate-700 text-[11px] font-bold truncate shadow-md">
                  {UNIT_METADATA[zoomedItem.unitId].shortLabel} · {zoomedItem.card.cardCode}
                </span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                {zoomedVideoLink && (
                  <button
                    type="button"
                    onClick={() =>
                      setActiveVideoModal({
                        target: zoomedVideoLink.target,
                        title: zoomedVideoLink.title,
                        bridgeNote: zoomedVideoLink.bridgeNote,
                      })
                    }
                    className={`h-8 px-2.5 border-2 border-slate-900 text-slate-900 text-xs font-bold inline-flex items-center gap-1 shadow-md cursor-pointer whitespace-nowrap ${
                      zoomedVideoLink.target.kind === 'div_lesson' ||
                      zoomedVideoLink.target.kind === 'div_bible'
                        ? 'bg-emerald-300 hover:bg-emerald-400'
                        : 'bg-amber-300 hover:bg-amber-400'
                    }`}
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>{zoomedVideoLink.badgeText}</span>
                  </button>
                )}
                <button
                  type="button"
                  aria-label="확대 닫기"
                  onClick={() => setZoomedItem(null)}
                  className="w-8 h-8 border-2 border-slate-900 bg-white hover:bg-slate-100 text-slate-900 inline-flex items-center justify-center shadow-md cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                disabled={!prevZoomItem}
                aria-label="이전 카드"
                onClick={() => prevZoomItem && setZoomedItem(prevZoomItem)}
                className="hidden sm:inline-flex w-10 h-10 border-2 border-slate-900 bg-white hover:bg-slate-100 disabled:opacity-30 text-slate-900 items-center justify-center shadow-md cursor-pointer disabled:cursor-default transition-colors shrink-0"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <div className="shadow-2xl select-none">
                <ConceptPhotocard card={zoomedItem.card} widthPx={zoomedCardWidth} />
              </div>

              <button
                type="button"
                disabled={!nextZoomItem}
                aria-label="다음 카드"
                onClick={() => nextZoomItem && setZoomedItem(nextZoomItem)}
                className="hidden sm:inline-flex w-10 h-10 border-2 border-slate-900 bg-white hover:bg-slate-100 disabled:opacity-30 text-slate-900 items-center justify-center shadow-md cursor-pointer disabled:cursor-default transition-colors shrink-0"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Mobile Prev/Next Strip */}
            <div
              className="sm:hidden flex items-center justify-between gap-2 w-full"
              style={{ width: zoomedCardWidth }}
            >
              <button
                type="button"
                disabled={!prevZoomItem}
                onClick={() => prevZoomItem && setZoomedItem(prevZoomItem)}
                className="flex-1 h-8 border-2 border-slate-900 bg-white disabled:opacity-35 text-xs font-bold text-slate-900 inline-flex items-center justify-center gap-1 shadow-md cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                이전
              </button>
              <button
                type="button"
                disabled={!nextZoomItem}
                onClick={() => nextZoomItem && setZoomedItem(nextZoomItem)}
                className="flex-1 h-8 border-2 border-slate-900 bg-white disabled:opacity-35 text-xs font-bold text-slate-900 inline-flex items-center justify-center gap-1 shadow-md cursor-pointer"
              >
                다음
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      <CardVideoShortsModal
        activeVideo={activeVideoModal}
        closeLabel="카드로"
        onClose={() => setActiveVideoModal(null)}
      />
    </div>
  );
};
