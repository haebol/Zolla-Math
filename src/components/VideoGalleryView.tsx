import React, { useMemo, useState } from 'react';
import { Play } from 'lucide-react';
import { VIDEO_CATALOG, VideoCatalogItem } from '../data/videoCardLinks';
import { ActiveCardVideoModal } from './CardVideoShortsModal';

type VideoUnitFilter = 'ALL' | '1-1-3' | '1-2-2' | '1-2-4' | '1-2-6' | '2-1-3' | '3-1-1' | '3-1-6' | '3-2-1' | '3-2-2' | '3-1' | '4-1-3' | '4-2-1' | '4-2-3' | '5-1-1' | '5-1-2' | '5-1-4' | '5-1-5' | '5-2-2' | '5-2-4' | '6-1-1' | '6-1-3' | '6-1-4' | '6-2-1' | '6-2-2' | '6-2-4';
type VideoCategoryFilter = 'ALL' | 'lesson' | 'bible' | 'card';
export type GalleryColMode = 'auto' | 2 | 3 | 4;

interface VideoGalleryViewProps {
  colMode: GalleryColMode;
  onChangeColMode: (mode: GalleryColMode) => void;
  cardWidthPx: number;
  onSelectVideo: (modal: ActiveCardVideoModal) => void;
}

const UNIT_LABELS: Record<VideoUnitFilter, string> = {
  ALL: '전체',
  '1-1-3': '1-1 덧뺄',
  '1-2-2': '1-2 세로셈',
  '1-2-4': '1-2 덧뺄(2)',
  '1-2-6': '1-2 받아올림',
  '2-1-3': '2-1 덧뺄',
  '3-1-1': '3-1 덧뺄',
  '3-1-6': '3-1 분수소수',
  '3-2-1': '3-2 곱셈',
  '3-2-2': '3-2 나눗셈',
  '3-1': '3-1 기초',
  '4-1-3': '4-1 곱셈나눗',
  '4-2-1': '4-2 분수덧뺄',
  '4-2-3': '4-2 소수덧뺄',
  '5-1-1': '5-1 혼합계산',
  '5-1-2': '5-1 약수배수',
  '5-1-4': '5-1 약분통분',
  '5-1-5': '5-1 분수덧뺄',
  '5-2-2': '5-2 분수곱',
  '5-2-4': '5-2 소수곱',
  '6-1-1': '6-1 분수나눗',
  '6-1-3': '6-1 소수나눗',
  '6-1-4': '6-1 비와비율',
  '6-2-1': '6-2 분수나눗',
  '6-2-2': '6-2 소수나눗',
  '6-2-4': '6-2 비례식',
};

const CARD_BASE_W = 275;
const CARD_BASE_H = 425;

interface VideoCardPalette {
  outerBg: string;
  outerPattern: string;
  headerBg: string;
  headerText: string;
  badgeBg: string;
  badgeText: string;
  tagBg: string;
  tagText: string;
  unitText: string;
  eqColor: string;
  skyTop: string;
  skyBot: string;
  hillBack: string;
  hillFront: string;
  playBg: string;
}

function getCardPalette(item: VideoCatalogItem): VideoCardPalette {
  if (item.category === 'bible') {
    return {
      outerBg: '#FEF08A',
      outerPattern:
        'repeating-linear-gradient(45deg, rgba(217,119,6,0.18) 0px, rgba(217,119,6,0.18) 5px, transparent 5px, transparent 11px)',
      headerBg: '#141B29',
      headerText: '#FACC15',
      badgeBg: '#FACC15',
      badgeText: '#141B29',
      tagBg: '#D97706',
      tagText: '#FFFFFF',
      unitText: '#92400E',
      eqColor: '#0F172A',
      skyTop: '#BAE6FD',
      skyBot: '#FEF9C3',
      hillBack: '#4ADE80',
      hillFront: '#16A34A',
      playBg: '#D97706',
    };
  }
  if (item.opType === 'div') {
    return {
      outerBg: '#D1FAE5',
      outerPattern:
        'repeating-linear-gradient(-45deg, rgba(5,150,105,0.16) 0px, rgba(5,150,105,0.16) 4px, transparent 4px, transparent 10px)',
      headerBg: '#059669',
      headerText: '#FFFFFF',
      badgeBg: '#A7F3D0',
      badgeText: '#064E3B',
      tagBg: '#059669',
      tagText: '#FFFFFF',
      unitText: '#065F46',
      eqColor: '#064E3B',
      skyTop: '#BAE6FD',
      skyBot: '#ECFDF5',
      hillBack: '#4ADE80',
      hillFront: '#16A34A',
      playBg: '#059669',
    };
  }
  if (item.opType === 'add') {
    return {
      outerBg: '#DBEAFE',
      outerPattern:
        'repeating-linear-gradient(45deg, rgba(37,99,235,0.14) 0px, rgba(37,99,235,0.14) 4px, transparent 4px, transparent 10px)',
      headerBg: '#1D4ED8',
      headerText: '#FFFFFF',
      badgeBg: '#FEF08A',
      badgeText: '#141B29',
      tagBg: '#2563EB',
      tagText: '#FFFFFF',
      unitText: '#1E3A8A',
      eqColor: '#1E3A8A',
      skyTop: '#BAE6FD',
      skyBot: '#EFF6FF',
      hillBack: '#4ADE80',
      hillFront: '#16A34A',
      playBg: '#2563EB',
    };
  }
  if (item.opType === 'sub') {
    return {
      outerBg: '#FFEDD5',
      outerPattern:
        'repeating-linear-gradient(-45deg, rgba(234,88,12,0.15) 0px, rgba(234,88,12,0.15) 4px, transparent 4px, transparent 10px)',
      headerBg: '#C2410C',
      headerText: '#FFFFFF',
      badgeBg: '#FEF08A',
      badgeText: '#141B29',
      tagBg: '#EA580C',
      tagText: '#FFFFFF',
      unitText: '#9A3412',
      eqColor: '#7C2D12',
      skyTop: '#BAE6FD',
      skyBot: '#FFF7ED',
      hillBack: '#4ADE80',
      hillFront: '#16A34A',
      playBg: '#EA580C',
    };
  }
  return {
    outerBg: '#EDE9FE',
    outerPattern: 'radial-gradient(rgba(109,40,217,0.22) 1.6px, transparent 1.6px)',
    headerBg: '#5B21B6',
    headerText: '#FFFFFF',
    badgeBg: '#FEF08A',
    badgeText: '#141B29',
    tagBg: '#6D28D9',
    tagText: '#FFFFFF',
    unitText: '#4C1D95',
    eqColor: '#1E1B4B',
    skyTop: '#BAE6FD',
    skyBot: '#EEF2FF',
    hillBack: '#4ADE80',
    hillFront: '#22C55E',
    playBg: '#6D28D9',
  };
}

const VideoPosterCard: React.FC<{
  item: VideoCatalogItem;
  widthPx: number;
  onSelect: () => void;
}> = ({ item, widthPx, onSelect }) => {
  const heightPx = Math.round((widthPx * CARD_BASE_H) / CARD_BASE_W);
  const scale = widthPx / CARD_BASE_W;
  const pal = getCardPalette(item);
  const isBoss = item.category === 'bible';
  const unitName = UNIT_LABELS[item.unitTag];
  const categoryName =
    item.category === 'bible'
      ? '끝판왕'
      : item.category === 'lesson'
      ? '차시 쇼츠'
      : '개념 연동';

  return (
    <button
      type="button"
      onClick={onSelect}
      style={{ width: widthPx, height: heightPx }}
      aria-label={`${item.title} 영상 재생`}
      className="relative block text-left select-none cursor-pointer group focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-600"
    >
      <div
        style={{
          width: CARD_BASE_W,
          height: CARD_BASE_H,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
          backgroundColor: pal.outerBg,
          borderColor: '#141B29',
          backgroundImage: pal.outerPattern,
          backgroundSize: item.opType === 'mul' && !isBoss ? '8px 8px' : 'auto',
        }}
        className="relative flex flex-col gap-[5px] p-[8px] border-[4px] rounded-[3px] box-border group-hover:-translate-y-0.5 transition-transform"
      >
        {/* 0. 상단 TCG 스탯 바 */}
        <div
          style={{ backgroundColor: isBoss ? '#FFFBEB' : '#FFFFFF', borderColor: '#141B29' }}
          className="flex items-center justify-between px-[6px] h-[18px] border-[2px] rounded-[2px] shrink-0 leading-none"
        >
          <span style={{ color: pal.unitText }} className="font-mono-num font-bold text-[8.8px] tracking-tight">
            {unitName}
          </span>
          <span className="font-game text-[9.5px] tracking-tight text-amber-700 truncate px-1">
            [{categoryName}]
          </span>
          <span className="font-mono-num font-bold text-[8.8px] tracking-tight text-slate-900">
            {item.opType === 'mul'
              ? '× 세로셈'
              : item.opType === 'div'
              ? '÷ 세로셈'
              : item.opType === 'add'
              ? '+ 세로셈'
              : '− 세로셈'}
          </span>
        </div>

        {/* 1. 제목 헤더 바 */}
        <div
          style={{
            backgroundColor: pal.headerBg,
            borderColor: '#141B29',
            boxShadow: '3px 3px 0px #141B29',
          }}
          className="h-[42px] w-full rounded-[2px] border-[2.5px] px-[6px] flex items-center gap-[6px] shrink-0 overflow-hidden"
        >
          <span
            style={{ backgroundColor: pal.badgeBg, color: pal.badgeText, borderColor: '#141B29' }}
            className="font-game text-[10.5px] px-[6px] py-[2.5px] rounded-[2px] border-[2px] leading-none shrink-0 -skew-x-10"
          >
            <span className="inline-block skew-x-10">{item.badge}</span>
          </span>
          <h2
            style={{
              color: pal.headerText,
              textShadow: isBoss ? '1.5px 1.5px 0px #000000' : '1.5px 1.5px 0px rgba(20,27,41,0.55)',
            }}
            className="font-game flex-1 min-w-0 text-[12.2px] leading-[1.15] tracking-tight break-keep line-clamp-2"
          >
            {item.title}
          </h2>
        </div>

        {/* 2. 메인 쇼츠 포스터 컷 (하늘·구름·초원·졸라맨·대표 수식·재생 배지) */}
        <div
          style={{ borderColor: '#141B29', boxShadow: '3px 3px 0px #141B29' }}
          className="relative flex-1 w-full rounded-[2px] border-[3px] bg-white overflow-hidden"
        >
          <svg
            viewBox="0 0 240 220"
            className="w-full h-full block"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id={`vid-sky-${item.id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={pal.skyTop} />
                <stop offset="100%" stopColor={pal.skyBot} />
              </linearGradient>
            </defs>
            <rect x="0" y="0" width="240" height="220" fill={`url(#vid-sky-${item.id})`} />
            {/* Clouds */}
            <ellipse cx="48" cy="36" rx="22" ry="9" fill="#FFFFFF" opacity="0.88" />
            <ellipse cx="62" cy="34" rx="14" ry="8" fill="#FFFFFF" opacity="0.88" />
            <ellipse cx="192" cy="48" rx="24" ry="10" fill="#FFFFFF" opacity="0.82" />
            <ellipse cx="176" cy="46" rx="14" ry="8" fill="#FFFFFF" opacity="0.82" />
            {/* Green Hills */}
            <path d="M0,180 Q70,152 150,174 T240,164 L240,220 L0,220 Z" fill={pal.hillBack} />
            <path d="M0,192 Q120,168 240,190 L240,220 L0,220 Z" fill={pal.hillFront} />

            {/* White board card in sky */}
            <rect
              x="22"
              y="58"
              width="196"
              height="92"
              rx="10"
              fill="#FFFFFF"
              fillOpacity="0.95"
              stroke="#141B29"
              strokeWidth="2.5"
            />
            <text
              x="120"
              y="108"
              textAnchor="middle"
              fill={pal.eqColor}
              fontSize={
                item.equation.length >= 13
                  ? '19'
                  : item.equation.length >= 10
                  ? '23'
                  : item.equation.length >= 7
                  ? '28'
                  : '32'
              }
              fontWeight="900"
              className="font-mono-num"
            >
              {item.equation}
            </text>
            {item.answerHint && (
              <text
                x="120"
                y="134"
                textAnchor="middle"
                fill="#475569"
                fontSize="14"
                fontWeight="800"
                className="font-mono-num"
              >
                {item.answerHint}
              </text>
            )}

            {/* Mini Jollaman stick hero on hill */}
            <g transform="translate(184, 152)">
              {/* Body & limbs */}
              <line x1="0" y1="14" x2="0" y2="31" stroke="#0F172A" strokeWidth="2.6" strokeLinecap="round" />
              <line x1="0" y1="19" x2="-10" y2="12" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="0" y1="19" x2="10" y2="13" stroke="#0F172A" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="0" y1="31" x2="-7" y2="43" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="0" y1="31" x2="8" y2="43" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />
              {/* Head & red headband */}
              <circle cx="0" cy="7" r="9.5" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2.3" />
              <line x1="-8.5" y1="3.5" x2="8.5" y2="3.5" stroke="#EF4444" strokeWidth="3.2" strokeLinecap="round" />
              <path d="M8.5,3.5 L15,0.5 L13,5.5 Z" fill="#EF4444" />
              <circle cx="-3" cy="7.5" r="1.3" fill="#0F172A" />
              <circle cx="3" cy="7.5" r="1.3" fill="#0F172A" />
              <path d="M-2.5,11 Q0,13 2.5,11" fill="none" stroke="#0F172A" strokeWidth="1.2" strokeLinecap="round" />
            </g>
          </svg>

          {/* Bottom-left crisp Play badge */}
          <div
            style={{ backgroundColor: pal.playBg }}
            className="absolute bottom-[8px] left-[8px] h-[26px] px-[9px] rounded-[2px] border-[2px] border-slate-900 text-white inline-flex items-center gap-[4px] shadow-[2px_2px_0px_#141B29]"
          >
            <Play className="w-[11px] h-[11px] fill-current" />
            <span className="font-game text-[11px] leading-none">영상 보기</span>
          </div>
        </div>

        {/* 3. 하단 코멘트 창 */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderColor: '#141B29',
            boxShadow: '3px 3px 0px #141B29',
          }}
          className="relative h-[86px] w-full rounded-[2px] border-[2.5px] px-[9px] pt-[5px] pb-[12px] shrink-0 flex items-center overflow-hidden"
        >
          <div className="w-full flex items-start gap-[7px]">
            <span
              style={{ backgroundColor: pal.tagBg, color: pal.tagText, borderColor: '#141B29' }}
              className="font-game text-[9.8px] px-[6px] py-[2.5px] rounded-[2px] border-[1.5px] -skew-x-10 shrink-0 mt-[2px] leading-none tracking-wide"
            >
              <span className="inline-block skew-x-10">쇼츠</span>
            </span>
            <p className="flex-1 min-w-0 font-body font-bold text-[10.4px] leading-[1.33] text-slate-900 break-keep line-clamp-3">
              {item.summary}
            </p>
          </div>
          <span className="absolute bottom-[2.5px] right-[6px] font-mono-num text-[7px] font-normal leading-none tracking-tight text-slate-400 pointer-events-none select-none">
            J-man수학 | haebol.com
          </span>
        </div>
      </div>
    </button>
  );
};

export const VideoGalleryView: React.FC<VideoGalleryViewProps> = ({
  colMode,
  onChangeColMode,
  cardWidthPx,
  onSelectVideo,
}) => {
  const [unitFilter, setUnitFilter] = useState<VideoUnitFilter>('ALL');
  const [categoryFilter, setCategoryFilter] = useState<VideoCategoryFilter>('ALL');

  const unitPool = useMemo(() => {
    if (unitFilter === 'ALL') return VIDEO_CATALOG;
    return VIDEO_CATALOG.filter((v) => v.unitTag === unitFilter);
  }, [unitFilter]);

  const lessonCount = useMemo(
    () => unitPool.filter((v) => v.category === 'lesson').length,
    [unitPool]
  );
  const bibleCount = useMemo(
    () => unitPool.filter((v) => v.category === 'bible').length,
    [unitPool]
  );
  const cardCount = useMemo(
    () => unitPool.filter((v) => v.category === 'card').length,
    [unitPool]
  );

  const visibleVideos = useMemo(() => {
    if (categoryFilter === 'ALL') return unitPool;
    return unitPool.filter((v) => v.category === categoryFilter);
  }, [unitPool, categoryFilter]);

  return (
    <div className="max-w-[1200px] mx-auto px-3 sm:px-6 pt-4">
      {/* Unit Filter Strip matching 도감 Grade Bar */}
      <div className="pb-4 border-b border-slate-200">
        <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-2 text-xs sm:text-sm font-bold tracking-tight">
          {(['ALL', '1-1-3', '1-2-2', '1-2-4', '1-2-6', '2-1-3', '3-1-1', '3-2-1', '3-2-2', '3-1', '4-1-3', '4-2-1', '4-2-3', '5-1-1', '5-1-2', '5-1-4', '5-1-5', '5-2-2', '5-2-4', '6-1-1', '6-1-3', '6-2-1', '6-2-2'] as const).map((uf) => {
            const active = unitFilter === uf;
            return (
              <button
                key={uf}
                type="button"
                onClick={() => {
                  setUnitFilter(uf);
                  setCategoryFilter('ALL');
                }}
                className={`pb-0.5 whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer ${
                  active
                    ? 'text-violet-700 border-violet-600'
                    : 'text-slate-700 border-transparent hover:text-violet-700'
                }`}
              >
                {UNIT_LABELS[uf]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Heading + Category Tabs + Column Switcher (matching 도감 Sub-header) */}
      <div className="pt-4 pb-3 border-b-2 border-slate-900 flex flex-col md:flex-row md:items-center md:justify-between gap-2.5">
        <div className="flex flex-wrap items-center justify-between md:justify-start gap-x-4 gap-y-2">
          <div className="flex items-baseline gap-1.5 shrink-0">
            <h1 className="font-game text-xl sm:text-2xl text-slate-900 tracking-tight">
              제이맨 영상
            </h1>
            <span className="font-game text-base sm:text-lg text-violet-700 tabular-nums">
              ({unitPool.length})
            </span>
          </div>

          <div className="flex flex-nowrap items-center justify-between md:justify-start gap-2 sm:gap-4 text-[11px] sm:text-sm font-bold">
            {(
              [
                { id: 'ALL', label: `전체 ${unitPool.length}` },
                { id: 'lesson', label: `차시 ${lessonCount}` },
                { id: 'bible', label: `끝판왕 ${bibleCount}` },
                { id: 'card', label: `카드연동 ${cardCount}` },
              ] as { id: VideoCategoryFilter; label: string }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategoryFilter(tab.id)}
                className={`pb-0.5 transition-colors whitespace-nowrap shrink-0 border-b-2 cursor-pointer ${
                  categoryFilter === tab.id
                    ? 'text-violet-700 border-violet-600'
                    : 'text-slate-500 border-transparent hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-end gap-1.5 shrink-0">
          <div
            role="group"
            aria-label="영상 열 보기 선택"
            className="inline-flex items-center border border-slate-900 bg-white text-[11px] sm:text-xs font-bold whitespace-nowrap shrink-0"
          >
            {(
              [
                { mode: 'auto', label: '1열', pcOnly: false },
                { mode: 2, label: '2열', pcOnly: false },
                { mode: 3, label: '3열', pcOnly: false },
                { mode: 4, label: '4열', pcOnly: true },
              ] as const
            ).map((opt) => {
              const active = colMode === opt.mode;
              const borderRightClass =
                opt.mode === 'auto' || opt.mode === 2
                  ? 'border-r border-slate-900'
                  : opt.mode === 3
                  ? 'md:border-r md:border-slate-900'
                  : '';
              return (
                <button
                  key={String(opt.mode)}
                  type="button"
                  onClick={() => onChangeColMode(opt.mode)}
                  className={`${opt.pcOnly ? 'hidden md:inline-block ' : ''}px-1.5 sm:px-2 py-1 leading-4 cursor-pointer transition-colors ${borderRightClass} ${
                    active
                      ? 'bg-violet-100 text-violet-700'
                      : 'bg-white text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Collectible Video Poster Grid (matching 도감 Grid) */}
      {visibleVideos.length === 0 ? (
        <div className="mt-8 border-2 border-slate-900 bg-slate-50 px-6 py-10 text-center space-y-2">
          <p className="font-game text-lg text-slate-900">조건에 맞는 영상이 없습니다.</p>
          <button
            type="button"
            onClick={() => setCategoryFilter('ALL')}
            className="px-4 py-2 bg-slate-900 text-white text-xs font-bold border-2 border-slate-900 cursor-pointer"
          >
            전체 보기
          </button>
        </div>
      ) : (
        <div
          className={`mt-6 grid justify-items-center ${
            colMode === 4
              ? 'grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4 md:gap-5'
              : colMode === 2
              ? 'grid-cols-2 gap-2 sm:gap-5'
              : colMode === 3
              ? 'grid-cols-3 gap-1.5 sm:gap-5'
              : 'grid-cols-1 gap-4 sm:gap-5'
          }`}
        >
          {visibleVideos.map((item) => (
            <VideoPosterCard
              key={item.id}
              item={item}
              widthPx={cardWidthPx}
              onSelect={() =>
                onSelectVideo({
                  target: item.target,
                  title: item.title,
                  bridgeNote: item.summary,
                })
              }
            />
          ))}
        </div>
      )}
    </div>
  );
};
