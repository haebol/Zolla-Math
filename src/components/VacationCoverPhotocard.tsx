import React from 'react';
import { PrintInkMode, UnitId } from '../types/card';

export interface VacationUnitSummary {
  unitId: UnitId;
  orderNo: number;
  label: string;
  cardCount: number;
  accentColor: string;
}

interface VacationCoverPhotocardProps {
  gradeSemesterLabel?: string;
  unitSummaries: VacationUnitSummary[];
  totalConceptCards: number;
  isCustomDeck?: boolean;
  schoolName?: string;
  studentName?: string;
  widthPx?: number;
  widthMm?: number;
  heightMm?: number;
  showCornerGuide?: boolean;
  inkMode?: PrintInkMode;
}

const VIRTUAL_W = 275;
const VIRTUAL_H = 425;
const MM_TO_PX = 3.7795275591;
const INK = '#141B29';

/**
 * Vector J-man Stickman matching CircleComicScene / GugudanComicScene
 * (Headband hero pose + sunglasses + brand purple/gold shoes).
 */
const CoverJmanHero: React.FC<{
  x: number;
  y: number;
  scale?: number;
  isBw?: boolean;
}> = ({ x, y, scale = 0.78, isBw = false }) => {
  const bandColor = isBw ? '#334155' : '#DC2626';
  const shoeColor = isBw ? '#1E293B' : '#7C3AED';
  const badgeGold = isBw ? '#E2E8F0' : '#FACC15';

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {/* Loop hair */}
      <path
        d="M -2 -13 C -4 -21, 5 -21, 2.5 -13"
        fill="none"
        stroke={INK}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Head */}
      <circle cx="0" cy="0" r="13.5" fill="#FFFFFF" stroke={INK} strokeWidth="2.5" />
      {/* Hero Headband */}
      <path
        d="M -13.2 -4 Q 0 -7 13.2 -4"
        fill="none"
        stroke={bandColor}
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <path
        d="M 13 -4 L 22 -9 M 13 -3 L 21 -1"
        fill="none"
        stroke={bandColor}
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Sunglasses */}
      <rect x="-10" y="-3.5" width="8.5" height="6" rx="1.4" fill={INK} />
      <rect x="1.5" y="-3.5" width="8.5" height="6" rx="1.4" fill={INK} />
      <line x1="-1.5" y1="-1" x2="1.5" y2="-1" stroke={INK} strokeWidth="2" />
      <line x1="-8" y1="-2" x2="-5" y2="-2" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="3.5" y1="-2" x2="6.5" y2="-2" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" />
      {/* Confident grin */}
      <path d="M -4.5 6.5 Q 0 10.5 5 6.5" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      {/* Body */}
      <line x1="0" y1="13.5" x2="0" y2="34" stroke={INK} strokeWidth="2.7" strokeLinecap="round" />
      {/* Arms: left fist, right cheering up */}
      <line x1="0" y1="19" x2="-15" y2="26" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <line x1="0" y1="19" x2="17" y2="8" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <circle cx="-15" cy="26" r="2.2" fill={badgeGold} stroke={INK} strokeWidth="1.3" />
      <circle cx="17" cy="8" r="2.4" fill={badgeGold} stroke={INK} strokeWidth="1.3" />
      {/* Legs + Brand Shoes */}
      <line x1="0" y1="34" x2="-9" y2="50" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <line x1="0" y1="34" x2="9" y2="50" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx="-10.5" cy="51.5" rx="4.5" ry="2.6" fill={shoeColor} stroke={INK} strokeWidth="1.4" />
      <ellipse cx="10.5" cy="51.5" rx="4.5" ry="2.6" fill={shoeColor} stroke={INK} strokeWidth="1.4" />
    </g>
  );
};

export const VacationCoverPhotocard: React.FC<VacationCoverPhotocardProps> = ({
  gradeSemesterLabel = '3학년 2학기',
  unitSummaries,
  totalConceptCards,
  isCustomDeck = false,
  schoolName = '',
  studentName = '',
  widthPx,
  widthMm,
  heightMm,
  showCornerGuide = false,
  inkMode = 'ink_saver',
}) => {
  const isBw = inkMode === 'bw_worksheet';
  const isInkSaver = inkMode === 'ink_saver';
  const isLightPrint = inkMode !== 'full';

  // Exact THEME_PALETTES.comic tokens from ConceptPhotocard.tsx
  const resolvedOuterBg = isLightPrint ? '#FFFFFF' : '#F8FAFC';
  const resolvedOuterPattern = isLightPrint
    ? 'none'
    : 'linear-gradient(to right, rgba(20,27,41,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(20,27,41,0.08) 1px, transparent 1px)';
  const resolvedOuterBorder = isBw ? '#475569' : isInkSaver ? '#CBD5E1' : '#141B29';
  const resolvedPanelBorder = isBw ? '#334155' : isInkSaver ? '#334155' : '#141B29';
  const resolvedHeaderBg = isLightPrint ? '#FFFFFF' : '#1E293B';
  const resolvedHeaderText = isBw ? '#0F172A' : isInkSaver ? '#142D52' : '#FFFFFF';
  const resolvedBadgeBg = isBw ? '#F1F5F9' : isInkSaver ? '#FFFFFF' : '#FACC15';
  const resolvedBadgeText = isBw ? '#0F172A' : isInkSaver ? '#7C3AED' : '#141B29';
  const resolvedBadgeBorder = isBw ? '#334155' : isInkSaver ? '#7C3AED' : '#141B29';
  const resolvedStatusBg = '#FFFFFF';
  const resolvedCodeText = isBw ? '#334155' : isInkSaver ? '#142D52' : '#334155';
  const resolvedMemeText = isBw ? '#0F172A' : '#7C3AED';
  const resolvedRarityText = isBw ? '#0F172A' : isInkSaver ? '#334155' : '#141B29';
  const resolvedTipTagBg = isLightPrint ? '#FFFFFF' : '#1E293B';
  const resolvedTipTagText = isBw ? '#0F172A' : isInkSaver ? '#7C3AED' : '#FACC15';
  const resolvedTipTagBorder = isBw ? '#334155' : isInkSaver ? '#7C3AED' : '#141B29';

  const softSceneBg = isLightPrint ? '#FFFFFF' : '#FFFDF2';
  const hlYellow = isLightPrint ? '#FFFFFF' : '#FEF08A';
  const hlSoft = isLightPrint ? '#FFFFFF' : '#F5F3FF';
  const shadowInk = isLightPrint ? '#E2E8F0' : INK;
  const violetAccent = isBw ? '#0F172A' : '#7C3AED';
  const navyAccent = isBw ? '#0F172A' : '#142D52';
  const redAccent = isBw ? '#0F172A' : '#DC2626';

  const isOnly32 =
    unitSummaries.length > 0 &&
    unitSummaries.every((u) => u.unitId.startsWith('3-2-'));
  const coverCodeText = isOnly32 && !isCustomDeck ? '3-2-COVER' : 'VAC-COVER';
  const trimmedTitle = gradeSemesterLabel.trim() || '3학년 2학기';
  const titleText = `${trimmedTitle} 수학 개념 총복습`;
  const titleSizeClass =
    titleText.length >= 22
      ? 'text-[11.2px] leading-[1.15]'
      : titleText.length >= 16
      ? 'text-[12.6px] leading-[1.14]'
      : 'text-[14.8px] leading-[1.12]';

  // Unit table pagination inside SVG box (y=91..183)
  const useCompactTwoCol = unitSummaries.length > 5;
  const maxVisibleUnits = useCompactTwoCol ? 10 : 5;
  const visibleSummaries = unitSummaries.slice(0, maxVisibleUnits);
  const hiddenUnitCount = Math.max(0, unitSummaries.length - visibleSummaries.length);

  let containerStyle: React.CSSProperties;
  let scaleX: number;
  let scaleY: number;

  if (widthMm !== undefined && heightMm !== undefined) {
    containerStyle = {
      width: `${widthMm}mm`,
      height: `${heightMm}mm`,
    };
    scaleX = (widthMm * MM_TO_PX) / VIRTUAL_W;
    scaleY = (heightMm * MM_TO_PX) / VIRTUAL_H;
  } else {
    const targetW = widthPx ?? VIRTUAL_W;
    const targetH = Math.round((targetW * VIRTUAL_H) / VIRTUAL_W);
    containerStyle = {
      width: `${targetW}px`,
      height: `${targetH}px`,
    };
    scaleX = targetW / VIRTUAL_W;
    scaleY = targetH / VIRTUAL_H;
  }

  return (
    <div
      style={containerStyle}
      className={`relative overflow-hidden select-none shrink-0 bg-white ${
        isBw ? 'grayscale contrast-105' : ''
      }`}
    >
      <div
        style={{
          width: `${VIRTUAL_W}px`,
          height: `${VIRTUAL_H}px`,
          transform: `scale(${scaleX}, ${scaleY})`,
          transformOrigin: 'top left',
          backgroundColor: resolvedOuterBg,
          borderColor: resolvedOuterBorder,
          backgroundImage: resolvedOuterPattern,
          backgroundSize: '12px 12px',
        }}
        className={`relative flex flex-col gap-[5px] p-[8px] ${
          isLightPrint ? 'border-[1.5px]' : 'border-[4px]'
        } ${showCornerGuide ? 'rounded-[12px]' : 'rounded-[3px]'} box-border`}
      >
        {/* 0. 상단 TCG 스탯 바 (ConceptPhotocard 동일 규격) */}
        <div
          style={{
            backgroundColor: resolvedStatusBg,
            borderColor: isLightPrint ? '#CBD5E1' : resolvedPanelBorder,
          }}
          className={`flex items-center justify-between px-[6px] h-[18px] ${
            isLightPrint ? 'border-[1.2px]' : 'border-[2px]'
          } rounded-[2px] shrink-0 leading-none`}
        >
          <span
            style={{ color: resolvedCodeText }}
            className="font-mono-num font-bold text-[8.8px] tracking-tight whitespace-nowrap"
          >
            {coverCodeText}
          </span>
          <span
            style={{ color: resolvedMemeText }}
            className="font-game text-[9.8px] tracking-tight truncate px-1"
          >
            [방학총복습 · {totalConceptCards}장]
          </span>
          <span
            style={{ color: resolvedRarityText }}
            className="font-mono-num font-bold text-[8.8px] tracking-tight whitespace-nowrap"
          >
            GUIDE
          </span>
        </div>

        {/* 1 & 2. 각진 코믹 제목 바 + 기울어진 역할 스탬프 (기존 도감 카드와 완전 통일) */}
        <div
          style={{
            backgroundColor: resolvedHeaderBg,
            borderColor: resolvedPanelBorder,
            boxShadow: isLightPrint ? 'none' : `3px 3px 0px ${INK}`,
          }}
          className={`h-[42px] w-full rounded-[2px] ${
            isLightPrint ? 'border-[1.6px]' : 'border-[2.5px]'
          } px-[6px] flex items-center gap-[6px] shrink-0 overflow-hidden`}
        >
          <span
            style={{
              backgroundColor: resolvedBadgeBg,
              color: resolvedBadgeText,
              borderColor: resolvedBadgeBorder,
            }}
            className={`font-game text-[11px] px-[6px] py-[2.5px] rounded-[2px] ${
              isLightPrint ? 'border-[1.4px]' : 'border-[2px]'
            } leading-none shrink-0 -skew-x-10`}
          >
            <span className="inline-block skew-x-10">도감</span>
          </span>
          <h2
            style={{
              color: resolvedHeaderText,
              textShadow: isLightPrint ? 'none' : '1.5px 1.5px 0px rgba(20,27,41,0.55)',
            }}
            className={`font-game flex-1 min-w-0 ${titleSizeClass} tracking-tight break-keep line-clamp-2`}
          >
            {titleText}
          </h2>
        </div>

        {/* 3. 메인 만화 컷 (SVG 240×230 — 기존 도감설명서 만화 패널 그대로 계승) */}
        <div
          style={{
            borderColor: isLightPrint ? '#CBD5E1' : resolvedPanelBorder,
            boxShadow: isLightPrint ? 'none' : `3px 3px 0px ${INK}`,
          }}
          className={`relative flex-1 w-full rounded-[2px] ${
            isLightPrint ? 'border-[1.6px]' : 'border-[3px]'
          } bg-white overflow-hidden flex items-center justify-center`}
        >
          <svg viewBox="0 0 240 230" className="w-full h-full">
            <rect x="0" y="0" width="240" height="230" fill={softSceneBg} />

            {/* Hero Starburst + Vector J-man Stickman */}
            <g transform="translate(35, 34)">
              <polygon
                points="0,-24 6,-10 22,-16 12,-2 24,8 8,8 10,22 0,11 -11,22 -9,8 -24,8 -12,-2 -22,-16 -6,-10"
                fill={isLightPrint ? '#F1F5F9' : '#FEF08A'}
                stroke={isLightPrint ? '#CBD5E1' : 'none'}
                strokeWidth="0.8"
              />
              <CoverJmanHero x={0} y={-9} scale={0.74} isBw={isBw} />
            </g>

            {/* Diagonal Punch Badges (Gugudan/Circle 도감 감성) */}
            <g transform="translate(76, 8) rotate(-6)">
              <rect
                x="0"
                y="0"
                width="48"
                height="18"
                rx="1.5"
                fill={hlYellow}
                stroke={INK}
                strokeWidth="1.6"
              />
              <text
                x="24"
                y="12.5"
                textAnchor="middle"
                className="font-game"
                fontSize="9.5"
                fill={redAccent}
              >
                총복습!
              </text>
            </g>

            <g transform="translate(129, 7) rotate(3)">
              <rect
                x="0"
                y="0"
                width="96"
                height="18"
                rx="1.5"
                fill="#FFFFFF"
                stroke={violetAccent}
                strokeWidth="1.6"
              />
              <text
                x="48"
                y="12.5"
                textAnchor="middle"
                className="font-game"
                fontSize="9.2"
                fill={navyAccent}
              >
                J-man수학 도감
              </text>
            </g>

            <text
              x="151"
              y="43"
              textAnchor="middle"
              className="font-game"
              fontSize="14.5"
              fill={INK}
            >
              방학 개념포카 도감!
            </text>
            <text
              x="151"
              y="57"
              textAnchor="middle"
              className="font-body font-bold"
              fontSize="8.6"
              fill={violetAccent}
            >
              {trimmedTitle} · 핵심 카드 {totalConceptCards}장
            </text>

            {/* Order / Highlight Ribbon with comic drop shadow */}
            <rect x="11" y="66" width="220" height="19" rx="2" fill={shadowInk} />
            <rect
              x="9"
              y="64"
              width="220"
              height="19"
              rx="2"
              fill={hlYellow}
              stroke={INK}
              strokeWidth="1.8"
            />
            <text
              x="119"
              y="77"
              textAnchor="middle"
              className="font-game"
              fontSize="9.1"
              fill={INK}
            >
              {isCustomDeck
                ? `맞춤 선별 개념카드 ${totalConceptCards}장 (${unitSummaries.length}개 단원)`
                : `도감·보스 제외 핵심 개념카드 ${totalConceptCards}장 엄선!`}
            </text>

            {/* Unit Index Box (카드 등급표 스타일) */}
            <rect x="11" y="91" width="220" height="94" rx="2" fill={shadowInk} />
            <rect
              x="9"
              y="89"
              width="220"
              height="94"
              rx="2"
              fill="#FFFFFF"
              stroke={INK}
              strokeWidth="2"
            />
            <text x="17" y="102.5" className="font-game" fontSize="9.2" fill={INK}>
              수록 단원 목차 ({unitSummaries.length}단원)
            </text>
            <text
              x="221"
              y="102.5"
              textAnchor="end"
              className="font-mono-num font-bold"
              fontSize="8.4"
              fill={violetAccent}
            >
              총 {totalConceptCards}장
            </text>
            <line x1="15" y1="107" x2="223" y2="107" stroke="#E2E8F0" strokeWidth="1.2" />

            {unitSummaries.length === 0 ? (
              <text
                x="119"
                y="146"
                textAnchor="middle"
                className="font-body font-bold"
                fontSize="9"
                fill="#64748B"
              >
                선택된 개념카드가 없습니다.
              </text>
            ) : useCompactTwoCol ? (
              visibleSummaries.map((u, idx) => {
                const col = idx % 2;
                const row = Math.floor(idx / 2);
                const bx = col === 0 ? 16 : 124;
                const ry = 120 + row * 12.2;
                return (
                  <g key={u.unitId}>
                    <rect
                      x={bx}
                      y={ry - 6.5}
                      width="6.5"
                      height="6.5"
                      rx="1"
                      fill={isLightPrint ? '#FFFFFF' : isBw ? '#334155' : u.accentColor}
                      stroke={isBw ? '#334155' : u.accentColor}
                      strokeWidth="1.3"
                    />
                    <text
                      x={bx + 10}
                      y={ry}
                      className="font-game"
                      fontSize="7.6"
                      fill={INK}
                    >
                      {u.label.length > 10 ? `${u.label.slice(0, 9)}…` : u.label}
                    </text>
                    <text
                      x={col === 0 ? 116 : 222}
                      y={ry}
                      textAnchor="end"
                      className="font-mono-num font-bold"
                      fontSize="7.2"
                      fill="#475569"
                    >
                      {u.cardCount}장
                    </text>
                  </g>
                );
              })
            ) : (
              visibleSummaries.map((u, idx) => {
                const ry = 121 + idx * 13.6;
                return (
                  <g key={u.unitId}>
                    <rect
                      x="17"
                      y={ry - 7}
                      width="7.8"
                      height="7.8"
                      rx="1"
                      fill={isLightPrint ? '#FFFFFF' : isBw ? '#334155' : u.accentColor}
                      stroke={isBw ? '#334155' : u.accentColor}
                      strokeWidth="1.5"
                    />
                    <text
                      x="29"
                      y={ry}
                      className="font-game"
                      fontSize="8.8"
                      fill={isBw ? INK : navyAccent}
                    >
                      {u.orderNo}단원
                    </text>
                    <text
                      x="60"
                      y={ry}
                      className="font-body font-bold"
                      fontSize="8.6"
                      fill="#1E293B"
                    >
                      {u.label}
                    </text>
                    <text
                      x="221"
                      y={ry}
                      textAnchor="end"
                      className="font-mono-num font-bold"
                      fontSize="8.2"
                      fill="#475569"
                    >
                      {u.cardCount}장
                    </text>
                  </g>
                );
              })
            )}

            {hiddenUnitCount > 0 && (
              <text
                x="221"
                y="180"
                textAnchor="end"
                className="font-mono-num font-bold"
                fontSize="7"
                fill="#64748B"
              >
                + 외 {hiddenUnitCount}개 단원
              </text>
            )}

            {/* 학교 · 이름 쓰는 곳 (코믹 네임플레이트) */}
            <rect
              x="9"
              y="189"
              width="220"
              height="35"
              rx="2"
              fill={hlSoft}
              stroke={violetAccent}
              strokeWidth="1.8"
            />
            <text x="17" y="203" className="font-game" fontSize="9.4" fill={navyAccent}>
              학교
            </text>
            <line x1="42" y1="204.5" x2="220" y2="204.5" stroke="#64748B" strokeWidth="1.2" />
            {schoolName.trim() && (
              <text
                x="45"
                y="202.5"
                className="font-body font-bold"
                fontSize="9.2"
                fill={INK}
              >
                {schoolName.trim().slice(0, 22)}
              </text>
            )}

            <text x="17" y="218.5" className="font-game" fontSize="9.4" fill={navyAccent}>
              이름
            </text>
            <line x1="42" y1="220" x2="220" y2="220" stroke="#64748B" strokeWidth="1.2" />
            {studentName.trim() && (
              <text
                x="45"
                y="218"
                className="font-body font-bold"
                fontSize="9.2"
                fill={INK}
              >
                {studentName.trim().slice(0, 22)}
              </text>
            )}
          </svg>
        </div>

        {/* 4. 하단 만화 코멘트 창 (ConceptPhotocard 동일 규격 · 홈피 정보) */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderColor: isLightPrint ? '#CBD5E1' : resolvedPanelBorder,
            boxShadow: isLightPrint ? 'none' : `3px 3px 0px ${INK}`,
          }}
          className={`relative h-[86px] w-full rounded-[2px] ${
            isLightPrint ? 'border-[1.6px]' : 'border-[2.5px]'
          } px-[9px] pt-[5px] pb-[12px] shrink-0 flex items-center overflow-hidden`}
        >
          <div className="w-full flex items-start gap-[7px]">
            <span
              style={{
                backgroundColor: resolvedTipTagBg,
                color: resolvedTipTagText,
                borderColor: resolvedTipTagBorder,
              }}
              className="font-game text-[9.8px] px-[6px] py-[2.5px] rounded-[2px] border-[1.5px] -skew-x-10 shrink-0 mt-[2px] leading-none tracking-wide"
            >
              <span className="inline-block skew-x-10">홈피</span>
            </span>
            <div className="flex-1 min-w-0 font-body font-bold text-[9.3px] leading-[1.36] text-slate-900 space-y-[1px]">
              <div className="truncate">
                웹사이트: <span style={{ color: navyAccent }}>jm.haebol.com</span> · haebol.com
              </div>
              <div className="truncate">
                유튜브: <span style={{ color: violetAccent }}>해볼클래스 (@haebolclass)</span>
              </div>
              <div className="truncate">
                블로그: blog.naver.com/do_mandu
              </div>
            </div>
          </div>
          <span
            style={{ color: '#94A3B8' }}
            className="absolute bottom-[2.5px] right-[6px] font-mono-num text-[7px] font-normal leading-none tracking-tight pointer-events-none select-none"
          >
            J-man수학 | haebol.com
          </span>
        </div>
      </div>
    </div>
  );
};

interface VacationBackCoverCardProps {
  gradeSemesterLabel?: string;
  unitSummaries: VacationUnitSummary[];
  schoolName?: string;
  studentName?: string;
  widthMm?: number;
  heightMm?: number;
  inkMode?: PrintInkMode;
}

export const VacationBackCoverCard: React.FC<VacationBackCoverCardProps> = ({
  gradeSemesterLabel = '3학년 2학기',
  unitSummaries,
  schoolName = '',
  studentName = '',
  widthMm = 108,
  heightMm = 166.9,
  inkMode = 'ink_saver',
}) => {
  const isBw = inkMode === 'bw_worksheet';
  const isLightPrint = inkMode !== 'full';
  const violetAccent = isBw ? '#0F172A' : '#7C3AED';
  const navyAccent = isBw ? '#0F172A' : '#142D52';
  const trimmedTitle = gradeSemesterLabel.trim() || '3학년 2학기';

  const useCompactTwoCol = unitSummaries.length > 6;
  const visibleRows = unitSummaries.slice(0, useCompactTwoCol ? 14 : 6);
  const hiddenCount = Math.max(0, unitSummaries.length - visibleRows.length);

  return (
    <div
      style={{
        width: `${widthMm}mm`,
        height: `${heightMm}mm`,
        boxShadow: isLightPrint ? 'none' : `2.5px 2.5px 0px ${INK}`,
      }}
      className={`border-[2px] border-slate-900 rounded-[3px] bg-white p-[4.5mm] flex flex-col justify-between box-border select-none overflow-hidden ${
        isBw ? 'grayscale' : ''
      }`}
    >
      <div
        style={{
          backgroundColor: isLightPrint ? '#FFFFFF' : '#1E293B',
          color: isLightPrint ? navyAccent : '#FFFFFF',
        }}
        className="border-[1.6px] border-slate-900 px-[3mm] py-[2mm] rounded-[2px] flex items-center justify-between gap-2 shrink-0"
      >
        <div className="flex items-center gap-[2mm] min-w-0">
          <span
            style={{
              backgroundColor: isLightPrint ? '#FFFFFF' : '#FACC15',
              color: isLightPrint ? violetAccent : '#141B29',
              borderColor: isLightPrint ? violetAccent : '#141B29',
            }}
            className="font-game text-[8.5px] px-[1.5mm] py-[0.5mm] border rounded-[1.5px] -skew-x-10 shrink-0"
          >
            <span className="inline-block skew-x-10">완주</span>
          </span>
          <span className="font-game text-[11px] truncate">
            {trimmedTitle} 방학 완주 기록표
          </span>
        </div>
        <span className="font-mono-num font-bold text-[8px] opacity-80 shrink-0">
          BACK
        </span>
      </div>

      <div className="space-y-[2mm] my-auto py-[1.5mm]">
        <div className="text-[9.2px] font-body font-bold text-slate-700 mb-[1mm]">
          단원별 개념카드를 다 읽고 이해했으면 체크해 보세요!
        </div>

        <div
          className={
            useCompactTwoCol ? 'grid grid-cols-2 gap-[1.5mm]' : 'space-y-[2mm]'
          }
        >
          {visibleRows.map((u) => (
            <div
              key={u.unitId}
              className={`flex items-center justify-between border-[1.4px] border-slate-800 rounded-[2px] bg-white gap-[1.5mm] ${
                useCompactTwoCol ? 'px-[2mm] py-[1.4mm]' : 'px-[3mm] py-[2.1mm]'
              }`}
            >
              <div className="flex items-center gap-[1.5mm] min-w-0">
                <span
                  className={`inline-block border-[1.4px] border-slate-800 rounded-[1px] shrink-0 ${
                    useCompactTwoCol ? 'w-[3mm] h-[3mm]' : 'w-[3.8mm] h-[3.8mm]'
                  }`}
                />
                <span
                  className={`font-game text-slate-900 truncate ${
                    useCompactTwoCol ? 'text-[8.5px]' : 'text-[10.5px]'
                  }`}
                >
                  {useCompactTwoCol ? u.label : `${u.orderNo}단원 · ${u.label}`}
                </span>
              </div>
              <span
                className={`font-mono-num font-bold text-slate-600 shrink-0 ${
                  useCompactTwoCol ? 'text-[7.2px]' : 'text-[8.5px]'
                }`}
              >
                {useCompactTwoCol ? `${u.cardCount}장` : `${u.cardCount}장 [ /${u.cardCount} ]`}
              </span>
            </div>
          ))}
        </div>

        {hiddenCount > 0 && (
          <div className="text-right font-mono-num font-bold text-[8px] text-slate-500">
            + 외 {hiddenCount}개 단원 추가 완주 체크
          </div>
        )}

        <div
          style={{
            borderColor: isLightPrint ? '#64748B' : violetAccent,
          }}
          className="mt-[2mm] border-[1.6px] rounded-[2px] p-[2.6mm] space-y-[1.6mm] bg-white"
        >
          <div className="font-game text-[10px]" style={{ color: violetAccent }}>
            완주 확인 도장 / 한마디
          </div>
          <div className="text-[9px] font-body text-slate-700 flex items-center justify-between gap-2">
            <span className="truncate">
              학생: {studentName || '____________'} ({schoolName || '________학교'})
            </span>
            <span className="shrink-0">확인 날짜: 202__. __. __.</span>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-300 pt-[2mm] text-[8px] font-body text-slate-600 space-y-[0.8mm] shrink-0">
        <div className="flex items-center justify-between font-bold text-slate-800">
          <span>HAEBOL 해볼 패밀리 · J-man수학</span>
          <span>jm.haebol.com</span>
        </div>
        <div className="flex items-center justify-between">
          <span>유튜브: 해볼클래스 (@haebolclass)</span>
          <span>블로그: blog.naver.com/do_mandu</span>
        </div>
      </div>
    </div>
  );
};
