import React from 'react';
import { Heart } from 'lucide-react';
import { ConceptCard } from '../types/card';
import { VacationUnitGroup } from '../data/vacation32Cards';
import { ConceptPhotocard } from './ConceptPhotocard';
import { UiTranslations } from '../utils/i18n';

type GalleryColMode = 'auto' | 2 | 3 | 4;
export type VacationSemesterId = '1-2' | '2-2' | '3-2' | '4-2' | '5-2' | '6-2';

interface VacationGalleryViewProps {
  semester: VacationSemesterId;
  onChangeSemester: (next: VacationSemesterId) => void;
  units: VacationUnitGroup[];
  cards: ConceptCard[];
  unitFilter: 'ALL' | string;
  onChangeUnitFilter: (next: 'ALL' | string) => void;
  colMode: GalleryColMode;
  onChangeColMode: (mode: GalleryColMode) => void;
  cardWidthPx: number;
  favoriteIdSet: Set<string>;
  onToggleFavorite: (cardId: string) => void;
  onOpenCard: (card: ConceptCard) => void;
  t: UiTranslations;
}

export const VacationGalleryView: React.FC<VacationGalleryViewProps> = ({
  semester,
  onChangeSemester,
  units,
  cards,
  unitFilter,
  onChangeUnitFilter,
  colMode,
  onChangeColMode,
  cardWidthPx,
  favoriteIdSet,
  onToggleFavorite,
  onOpenCard,
  t,
}) => {
  const canZoom = colMode === 2 || colMode === 3 || colMode === 4;

  return (
    <div className="max-w-[1200px] mx-auto px-2.5 sm:px-6 pt-3 pb-10">
      {/* Top Banner + Controls */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-200">
        <div className="flex flex-wrap items-center gap-2 min-w-0">
          <h1 className="font-game text-base sm:text-xl text-slate-900 tracking-tight whitespace-nowrap">
            {semester} 방학 압축 개념카드
          </h1>
          <div
            role="group"
            aria-label="방학 학기 선택"
            className="inline-flex items-center border border-slate-900 bg-white text-[11px] sm:text-xs font-bold whitespace-nowrap shrink-0"
          >
            {(['1-2', '2-2', '3-2', '4-2', '5-2', '6-2'] as const).map((sem, idx, arr) => {
              const active = semester === sem;
              return (
                <button
                  key={sem}
                  type="button"
                  onClick={() => onChangeSemester(sem)}
                  className={`px-2 py-0.5 leading-4 cursor-pointer transition-colors ${
                    idx < arr.length - 1 ? 'border-r border-slate-900' : ''
                  } ${
                    active
                      ? 'bg-[#133158] text-white'
                      : 'bg-white text-slate-800 hover:bg-[#EFF6FF]'
                  }`}
                >
                  {sem}
                </button>
              );
            })}
          </div>
          <span className="px-2 py-0.5 text-[11px] font-bold bg-[#EFF6FF] text-[#133158] border border-[#BFDBFE] rounded-sm whitespace-nowrap">
            단원당 2장 · 총 12장
          </span>
        </div>

        {/* Column Switcher (identical to 도감) */}
        <div
          role="group"
          aria-label={t.colGroupAria}
          className="inline-flex items-center border border-slate-900 bg-white text-[11px] sm:text-xs font-bold whitespace-nowrap shrink-0"
        >
          {(
            [
              { mode: 'auto', label: t.colLabel('auto'), pcOnly: false },
              { mode: 2, label: t.colLabel(2), pcOnly: false },
              { mode: 3, label: t.colLabel(3), pcOnly: false },
              { mode: 4, label: t.colLabel(4), pcOnly: true },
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
                    ? 'bg-[#DBEAFE] text-[#0F2948]'
                    : 'bg-white text-slate-800 hover:bg-slate-50'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Unit Filter Chips */}
      <div className="flex items-center gap-1.5 overflow-x-auto py-2.5 no-scrollbar">
        <button
          type="button"
          onClick={() => onChangeUnitFilter('ALL')}
          className={`px-2.5 py-1 text-xs font-bold border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
            unitFilter === 'ALL'
              ? 'border-slate-900 bg-slate-900 text-white'
              : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          전체 12
        </button>
        {units.map((u) => {
          const active = unitFilter === u.unitId;
          return (
            <button
              key={u.unitId}
              type="button"
              onClick={() => onChangeUnitFilter(u.unitId)}
              className={`px-2.5 py-1 text-xs font-bold border whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                active
                  ? 'border-[#133158] bg-[#133158] text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:bg-slate-50'
              }`}
            >
              {u.orderNo}. {u.label} (2)
            </button>
          );
        })}
      </div>

      {/* Cards Grid */}
      <div
        className={`mt-4 grid justify-items-center ${
          colMode === 4
            ? 'grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4 md:gap-5'
            : colMode === 2
            ? 'grid-cols-2 gap-2 sm:gap-5'
            : colMode === 3
            ? 'grid-cols-3 gap-1.5 sm:gap-5'
            : 'grid-cols-1 gap-4 sm:gap-5'
        }`}
      >
        {cards.map((card) => {
          const isFav = favoriteIdSet.has(card.id);
          return (
            <div
              key={card.id}
              onClick={canZoom ? () => onOpenCard(card) : undefined}
              className={`relative group ${canZoom ? 'cursor-pointer' : ''}`}
            >
              <ConceptPhotocard card={card} widthPx={cardWidthPx} />
              <button
                type="button"
                aria-label={isFav ? t.favoriteRemoveAria : t.favoriteAddAria}
                aria-pressed={isFav}
                title={isFav ? t.favoriteRemoveAria : t.favoriteAddAria}
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleFavorite(card.id);
                }}
                className={`absolute bottom-1.5 right-1.5 w-6 h-6 sm:w-7 sm:h-7 border border-slate-300 bg-white/60 hover:bg-white/80 items-center justify-center cursor-pointer transition-colors z-10 ${
                  colMode === 3 ? 'hidden md:inline-flex' : 'inline-flex'
                } ${
                  isFav
                    ? 'text-rose-500'
                    : 'text-slate-400 hover:text-rose-500'
                }`}
              >
                <Heart
                  className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${
                    isFav ? 'fill-current' : ''
                  }`}
                />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};
