import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';
import { HeroJMan, HeroJManVariant } from './HeroJManVariants';

interface DecDivComicSceneProps {
  sceneType: EpisodeSceneType;
  inkMode?: PrintInkMode;
}

const INK = '#141B29';
const GOLD_SUM = '#FACC15';
const RED_WARN = '#DC2626';
const ORANGE = '#EA580C';

const LoopHair: React.FC<{ x?: number; y?: number; color?: string }> = ({
  x = 0,
  y = -13,
  color = INK,
}) => (
  <path
    d={`M ${x} ${y} C ${x - 2} ${y - 8}, ${x + 7} ${y - 8}, ${x + 4.5} ${y}`}
    fill="none"
    stroke={color}
    strokeWidth="2.2"
    strokeLinecap="round"
  />
);

type StickPose =
  | 'sunglasses'
  | 'happy'
  | 'headband'
  | 'hero'
  | 'panic'
  | 'crying'
  | 'strain'
  | 'punch'
  | 'thinking'
  | 'smug'
  | 'dizzy';

const Stickman: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  pose?: StickPose;
  armL?: [number, number];
  armR?: [number, number];
  legL?: [number, number];
  legR?: [number, number];
  sweat?: boolean;
  strokeColor?: string;
}> = ({
  x,
  y,
  scale = 1,
  rotate = 0,
  pose = 'sunglasses',
  armL,
  armR,
  legL,
  legR,
  sweat = false,
  strokeColor = INK,
}) => {
  const headR = 13.5;
  const isHero = pose === 'hero';
  const hasHeadband = pose === 'headband' || isHero || pose === 'punch';

  const resolvedArmL: [number, number] = armL ?? [-14, 24];
  const resolvedArmR: [number, number] = armR ?? [14, 10];
  const resolvedLegL: [number, number] = legL ?? [-9, 50];
  const resolvedLegR: [number, number] = legR ?? [9, 50];
  const shoeColor = isHero ? '#FACC15' : '#7C3AED';

  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      {isHero && (
        <polygon
          points="-2,16 -22,34 -13,44 -1,31"
          fill="#EF4444"
          stroke={INK}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}

      {hasHeadband && (
        <path
          d={`M ${-headR + 1} -6 L ${-headR - 8} -9 Q ${-headR - 11} -6 ${-headR - 9} -2`}
          fill="none"
          stroke="#EF4444"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      )}

      <circle
        cx="0"
        cy="0"
        r={headR}
        fill="#FFFFFF"
        stroke={strokeColor}
        strokeWidth="2.8"
      />
      <LoopHair x={0} y={-headR} color={strokeColor} />

      {hasHeadband && (
        <path
          d={`M ${-headR + 0.5} -5.5 Q 0 -3.5 ${headR - 0.5} -5.5`}
          fill="none"
          stroke="#EF4444"
          strokeWidth="3.6"
          strokeLinecap="round"
        />
      )}

      {sweat && (
        <path
          d="M 14 -10 Q 17 -6 15 -2 Q 12 -3 14 -10 Z"
          fill="#38BDF8"
          stroke={INK}
          strokeWidth="1.2"
        />
      )}

      {pose === 'sunglasses' && (
        <g>
          <rect x="-10" y="-4" width="9" height="6" rx="1" fill={INK} />
          <rect x="1" y="-4" width="9" height="6" rx="1" fill={INK} />
          <line x1="-1" y1="-1" x2="1" y2="-1" stroke={INK} strokeWidth="2" />
          <path d="M -5 6 Q 0 10 6 5" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      {pose === 'happy' && (
        <g>
          <path d="M -7 -2 Q -4.5 -5 -2 -2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M 2 -2 Q 4.5 -5 7 -2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M -5 4.5 Q 0 10 5 4.5 Z" fill="#EF4444" stroke={INK} strokeWidth="1.5" />
        </g>
      )}
      {pose === 'panic' && (
        <g>
          <circle cx="-4.8" cy="-2" r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
          <circle cx="-4.8" cy="-2" r="1" fill={INK} />
          <circle cx="4.8" cy="-2" r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
          <circle cx="4.8" cy="-2" r="1" fill={INK} />
          <ellipse cx="0" cy="6.2" rx="3.2" ry="4" fill="#EF4444" stroke={INK} strokeWidth="1.5" />
        </g>
      )}
      {pose === 'crying' && (
        <g>
          <path d="M -7 -3 L -3.5 -0.5 L -7 2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M 7 -3 L 3.5 -0.5 L 7 2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M -7 2.5 L -11 12" stroke="#38BDF8" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M 7 2.5 L 11 12" stroke="#38BDF8" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="-11.5" cy="15" r="1.6" fill="#38BDF8" />
          <circle cx="11.5" cy="15" r="1.6" fill="#38BDF8" />
          <ellipse cx="0" cy="7.5" rx="3" ry="2.2" fill="#EF4444" />
        </g>
      )}
      {pose === 'strain' && (
        <g>
          <polyline points="-8,-4 -3,-1 -8,2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="8,-4 3,-1 8,2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M -4 6 Q 0 3 4 6" fill="none" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
        </g>
      )}
      {pose === 'thinking' && (
        <g>
          <circle cx="-4.5" cy="-1.5" r="1.8" fill={INK} />
          <circle cx="4.5" cy="-1.5" r="1.8" fill={INK} />
          <line x1="-8" y1="-5" x2="-2" y2="-4" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
          <line x1="2" y1="-5.5" x2="8" y2="-6.5" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
          <circle cx="2" cy="5.8" r="1.6" fill={INK} />
        </g>
      )}
      {pose === 'smug' && (
        <g>
          <path d="M -8 -2 L -2 -0.5" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M 8 -2 L 2 -0.5" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <circle cx="-4.8" cy="1" r="1.6" fill={INK} />
          <circle cx="4.8" cy="1" r="1.6" fill={INK} />
          <path d="M -4 6.5 Q 1 9 6 4.5" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      {pose === 'dizzy' && (
        <g>
          <path d="M -7 -4 L -2 1 M -2 -4 L -7 1" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M 2 -4 L 7 1 M 7 -4 L 2 1" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M -4.5 6.5 Q 0 3.5 4.5 6.5" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}
      {(pose === 'headband' || isHero || pose === 'punch') && (
        <g>
          <line x1="-8" y1="-2" x2="-2" y2="-0.5" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <line x1="8" y1="-2" x2="2" y2="-0.5" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <circle cx="-4.8" cy="1" r="1.7" fill={INK} />
          <circle cx="4.8" cy="1" r="1.7" fill={INK} />
          <path d="M -3.5 7 Q 0 4.5 3.5 7" fill="none" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
        </g>
      )}

      <line x1="0" y1={headR} x2="0" y2="34" stroke={strokeColor} strokeWidth="3.2" strokeLinecap="round" />
      <line x1="0" y1="20" x2={resolvedArmL[0]} y2={resolvedArmL[1]} stroke={strokeColor} strokeWidth="2.6" strokeLinecap="round" />
      <line x1="0" y1="20" x2={resolvedArmR[0]} y2={resolvedArmR[1]} stroke={strokeColor} strokeWidth="2.6" strokeLinecap="round" />
      <circle cx={resolvedArmL[0]} cy={resolvedArmL[1]} r="2.6" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <circle cx={resolvedArmR[0]} cy={resolvedArmR[1]} r="2.6" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />

      <line x1="0" y1="34" x2={resolvedLegL[0]} y2={resolvedLegL[1]} stroke={strokeColor} strokeWidth="2.8" strokeLinecap="round" />
      <line x1="0" y1="34" x2={resolvedLegR[0]} y2={resolvedLegR[1]} stroke={strokeColor} strokeWidth="2.8" strokeLinecap="round" />
      <ellipse cx={resolvedLegL[0] - 2} cy={resolvedLegL[1] + 1.5} rx="4.6" ry="2.5" fill={shoeColor} stroke={INK} strokeWidth="1.3" />
      <ellipse cx={resolvedLegR[0] + 2} cy={resolvedLegR[1] + 1.5} rx="4.6" ry="2.5" fill={shoeColor} stroke={INK} strokeWidth="1.3" />
    </g>
  );
};

const Frac: React.FC<{
  x: number;
  y: number;
  num: number | string;
  den: number | string;
  scale?: number;
  numColor?: string;
  denColor?: string;
  barWidth?: number;
}> = ({ x, y, num, den, scale = 1, numColor = '#EA580C', denColor = '#1D4ED8', barWidth = 22 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <text x="0" y="-4" textAnchor="middle" className="font-game" fontSize="15" fill={numColor}>
      {num}
    </text>
    <line x1={-barWidth / 2} y1="0" x2={barWidth / 2} y2="0" stroke={INK} strokeWidth="2.3" strokeLinecap="round" />
    <text x="0" y="15" textAnchor="middle" className="font-game" fontSize="15" fill={denColor}>
      {den}
    </text>
  </g>
);

// ============================================================================
// [영상] 연동 6-2-2 소수의 나눗셈 카드 전용 — 종료 직전 세로셈 스튜디오 캡처
// ============================================================================
type DecDiv62StageTone = 'blue' | 'emerald' | 'gold' | 'hazard';

interface DecDiv62RoundRow {
  leftColIdx: 0 | 1 | 2 | 3;
  rightColIdx: 0 | 1 | 2 | 3;
  bringDigits?: { colIdx: 0 | 1 | 2 | 3; digit: string; isOrangeBrick?: boolean }[];
  prodDigits: string[];
  remCols?: { colIdx: 0 | 1 | 2 | 3; digit: string; isBrick?: boolean }[];
  remDotX?: number;
  dropOrigDotToRem?: boolean;
}

interface DecDiv62JollaSpec {
  variant?: HeroJManVariant;
  pose?: StickPose;
  flip?: boolean;
  armL?: [number, number];
  armR?: [number, number];
  sweat?: boolean;
}

const DD62_COL_X = [74, 102, 130, 158] as const;
const DD62_COL_STEP = 28;
const DD62_DOT_X = [88, 116, 144] as const; // midpoints between [0|1], [1|2], [2|3]

const DD62_PALETTE: Record<
  DecDiv62StageTone,
  {
    skyBg: string;
    rayFill: string;
    hillBack: string;
    hillFront: string;
    railStroke: string;
    activeFill: string;
    barStroke: string;
    barText: string;
  }
> = {
  blue: {
    skyBg: '#BAE6FD',
    rayFill: '#E0F2FE',
    hillBack: '#86EFAC',
    hillFront: '#4ADE80',
    railStroke: 'rgba(255, 255, 255, 0.72)',
    activeFill: '#2563EB',
    barStroke: '#2563EB',
    barText: '#1E40AF',
  },
  emerald: {
    skyBg: '#BAE6FD',
    rayFill: '#E0F2FE',
    hillBack: '#86EFAC',
    hillFront: '#4ADE80',
    railStroke: 'rgba(255, 255, 255, 0.72)',
    activeFill: '#059669',
    barStroke: '#059669',
    barText: '#065F46',
  },
  gold: {
    skyBg: '#BAE6FD',
    rayFill: '#E0F2FE',
    hillBack: '#86EFAC',
    hillFront: '#4ADE80',
    railStroke: 'rgba(255, 255, 255, 0.72)',
    activeFill: '#D97706',
    barStroke: '#D97706',
    barText: '#92400E',
  },
  hazard: {
    skyBg: '#FED7AA',
    rayFill: '#FFEDD5',
    hillBack: '#86EFAC',
    hillFront: '#4ADE80',
    railStroke: 'rgba(255, 255, 255, 0.72)',
    activeFill: '#DC2626',
    barStroke: '#EA580C',
    barText: '#9A3412',
  },
};

const DecDiv6_2VideoFinalCapture: React.FC<{
  inkMode: PrintInkMode;
  tone: DecDiv62StageTone;
  divisorFirst: string;
  divisorSecond: string;
  crossFirstZero?: boolean;
  dividendCols: (string | null)[];
  orangeBrickDividendCols?: number[];
  origDotIdx: 0 | 1 | 2;
  shiftedDotIdx: 0 | 1 | 2;
  overshiftDotIdx?: 0 | 1 | 2;
  quotientCols: (string | null)[];
  quotientDotIdx?: 0 | 1 | 2;
  highlightZeroQCol?: { colIdx: number; color: 'orange' | 'red' };
  roundCircleQCol?: { colIdx: number; label: string };
  rounds: DecDiv62RoundRow[];
  trapBanner?: string;
  ribbonStrip?: { pieces: number; pieceLabel: string; leftLabel: string };
  jollaman: DecDiv62JollaSpec;
  tipBar: string;
}> = ({
  inkMode,
  tone,
  divisorFirst,
  divisorSecond,
  crossFirstZero = false,
  dividendCols,
  orangeBrickDividendCols = [],
  origDotIdx,
  shiftedDotIdx,
  overshiftDotIdx,
  quotientCols,
  quotientDotIdx,
  highlightZeroQCol,
  roundCircleQCol,
  rounds,
  trapBanner,
  ribbonStrip,
  jollaman,
  tipBar,
}) => {
  const lightMode = inkMode !== 'full';
  const bwMode = inkMode === 'bw_worksheet';
  const pal = DD62_PALETTE[tone];
  const isThreeSteps = rounds.length >= 3;
  const isSingleStep = rounds.length === 1;

  const qY = isThreeSteps ? 32 : 42;
  const roofY = isThreeSteps ? 38 : 48;
  const divY = isThreeSteps ? 55 : 67;

  const slots = isThreeSteps
    ? [
        { prodY: 74, lineY: 79, remY: 97 },
        { prodY: 114, lineY: 119, remY: 137 },
        { prodY: 154, lineY: 159, remY: 177 },
      ]
    : isSingleStep
    ? [{ prodY: 98, lineY: 106, remY: 135 }]
    : [
        { prodY: 91, lineY: 97, remY: 121 },
        { prodY: 145, lineY: 151, remY: 175 },
      ];

  const bracketLeftX = 56;
  const bracketRightX = dividendCols[3] !== null ? 174 : 154;
  const activeFill = bwMode ? INK : pal.activeFill;
  const hillTop = 186;

  const origX = DD62_DOT_X[origDotIdx];
  const shiftedX = DD62_DOT_X[shiftedDotIdx];
  const qDotX = quotientDotIdx !== undefined ? DD62_DOT_X[quotientDotIdx] : null;
  const keepOrigDotRed = rounds.some((r) => r.dropOrigDotToRem);

  return (
    <svg viewBox="0 0 240 230" className="w-full h-full">
      <rect x="0" y="0" width="240" height="230" fill={lightMode ? '#FFFFFF' : pal.skyBg} />

      <g opacity={lightMode ? '0.5' : '0.68'}>
        <polygon points="120,104 0,0 44,0" fill={lightMode ? '#F8FAFC' : pal.rayFill} />
        <polygon points="120,104 88,0 144,0" fill={lightMode ? '#F8FAFC' : pal.rayFill} />
        <polygon points="120,104 190,0 240,0 240,34" fill={lightMode ? '#F8FAFC' : pal.rayFill} />
        <polygon points="120,104 240,68 240,122" fill={lightMode ? '#F8FAFC' : pal.rayFill} />
        <polygon points="120,104 0,68 0,122" fill={lightMode ? '#F8FAFC' : pal.rayFill} />
      </g>

      <path
        d={`M 0 ${hillTop} Q 72 ${hillTop - 7} 145 ${hillTop - 1} T 240 ${hillTop - 4} L 240 230 L 0 230 Z`}
        fill={lightMode ? '#F1F5F9' : pal.hillBack}
      />
      <path
        d={`M 0 ${hillTop + 10} Q 110 ${hillTop + 5} 240 ${hillTop + 9} L 240 230 L 0 230 Z`}
        fill={lightMode ? '#E2E8F0' : pal.hillFront}
      />

      {/* Subtle Column Alignment Rails */}
      {DD62_COL_X.map((cx, idx) => {
        if (idx === 3 && dividendCols[3] === null) return null;
        return (
          <line
            key={`dd62-rail-${idx}`}
            x1={cx}
            y1="16"
            x2={cx}
            y2={hillTop + 6}
            stroke={lightMode ? '#E2E8F0' : pal.railStroke}
            strokeWidth="1"
            strokeDasharray="3 3"
          />
        );
      })}

      {/* Optional Mini Ribbon Visual Strip (top-right for 8.5 ÷ 2.5) */}
      {ribbonStrip && (
        <g transform="translate(132, 8)">
          <rect
            x="0"
            y="0"
            width="102"
            height="28"
            rx="3"
            fill="#FFFFFF"
            stroke={bwMode ? INK : '#D97706'}
            strokeWidth="1.5"
          />
          {Array.from({ length: ribbonStrip.pieces }).map((_, p) => (
            <g key={`rb-${p}`} transform={`translate(${4 + p * 23}, 4)`}>
              <rect
                x="0"
                y="0"
                width="21"
                height="13"
                rx="1.5"
                fill={bwMode ? '#FFFFFF' : '#FDE047'}
                stroke={INK}
                strokeWidth="1.2"
              />
              <text x="10.5" y="9.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="6.8" fill={INK}>
                {ribbonStrip.pieceLabel}
              </text>
            </g>
          ))}
          <g transform={`translate(${4 + ribbonStrip.pieces * 23}, 4)`}>
            <rect
              x="0"
              y="0"
              width="24"
              height="13"
              rx="1.5"
              fill={bwMode ? '#F1F5F9' : '#FEE2E2'}
              stroke={bwMode ? INK : RED_WARN}
              strokeWidth="1.2"
            />
            <text x="12" y="9.5" textAnchor="middle" className="font-game" fontSize="6.8" fill={bwMode ? INK : RED_WARN}>
              {ribbonStrip.leftLabel}
            </text>
          </g>
          <text x="51" y="24.5" textAnchor="middle" className="font-game" fontSize="6.8" fill={bwMode ? INK : '#B45309'}>
            딱 3도막 + 남는 양 1m!
          </text>
        </g>
      )}

      {/* Optional Trap Alert Chip (clear of qY, 버림! badge & J-man) */}
      {trapBanner && (
        <g transform="translate(174, 48)">
          <rect
            x="0"
            y="0"
            width="62"
            height="22"
            rx="4"
            fill={bwMode ? '#FFFFFF' : tone === 'hazard' ? '#FEE2E2' : '#ECFDF5'}
            stroke={bwMode ? INK : tone === 'hazard' ? RED_WARN : '#059669'}
            strokeWidth="1.5"
          />
          <text
            x="31"
            y="14"
            textAnchor="middle"
            className="font-game"
            fontSize={trapBanner.length > 9 ? '6.6' : '7.4'}
            fill={bwMode ? INK : tone === 'hazard' ? RED_WARN : '#047857'}
          >
            {trapBanner}
          </text>
        </g>
      )}

      {/* Division Bracket ')' & Roof */}
      <path
        d={`M ${bracketLeftX - 5} ${roofY + 26} Q ${bracketLeftX + 7} ${roofY + 12} ${bracketLeftX + 1} ${roofY} L ${bracketRightX} ${roofY}`}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="4.6"
        strokeLinecap="round"
      />
      <path
        d={`M ${bracketLeftX - 5} ${roofY + 26} Q ${bracketLeftX + 7} ${roofY + 12} ${bracketLeftX + 1} ${roofY} L ${bracketRightX} ${roofY}`}
        fill="none"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Divisor with Dot Shift Arc */}
      <g>
        <text
          x="22"
          y={divY}
          textAnchor="middle"
          className="font-mono-num font-bold"
          fontSize="16.5"
          fill={crossFirstZero ? '#94A3B8' : INK}
          stroke="#FFFFFF"
          strokeWidth="2.8"
          paintOrder="stroke"
        >
          {divisorFirst}
        </text>
        {crossFirstZero && (
          <line x1="16" y1={divY - 1} x2="28" y2={divY - 11} stroke="#94A3B8" strokeWidth="1.8" strokeLinecap="round" />
        )}
        {/* Original divisor dot (crossed out) */}
        <circle cx="31" cy={divY - 1.5} r="2.1" fill="#94A3B8" />
        <line x1="28.5" y1={divY + 1} x2="33.5" y2={divY - 4} stroke={bwMode ? INK : ORANGE} strokeWidth="1.4" />
        <text
          x="41"
          y={divY}
          textAnchor="middle"
          className="font-mono-num font-bold"
          fontSize="19"
          fill={activeFill}
          stroke="#FFFFFF"
          strokeWidth="3"
          paintOrder="stroke"
        >
          {divisorSecond}
        </text>
        {/* Shifted divisor dot + curved jump */}
        <circle cx="49.5" cy={divY - 1.5} r="2.2" fill={bwMode ? INK : '#2563EB'} stroke="#FFFFFF" strokeWidth="0.7" />
        <path
          d={`M 31 ${divY + 3} Q 40 ${divY + 11} 49 ${divY + 3}`}
          fill="none"
          stroke={bwMode ? INK : '#2563EB'}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <text x="40" y={divY + 17} textAnchor="middle" className="font-game" fontSize="6.8" fill={bwMode ? INK : '#1D4ED8'}>
          1칸!
        </text>
      </g>

      {/* Dividend Digits (with optional orange 0 bricks) */}
      {dividendCols.map((d, idx) => {
        if (d === null) return null;
        if (orangeBrickDividendCols.includes(idx)) {
          return (
            <g key={`dd62-dd-${idx}`} transform={`translate(${DD62_COL_X[idx]}, ${divY - 6.5})`}>
              <rect
                x="-8.5"
                y="-8.5"
                width="17"
                height="17"
                rx="3"
                fill={bwMode ? '#FFFFFF' : '#FFEDD5'}
                stroke={bwMode ? INK : ORANGE}
                strokeWidth="1.6"
              />
              <text x="0" y="5.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="14.5" fill={bwMode ? INK : ORANGE}>
                {d}
              </text>
            </g>
          );
        }
        return (
          <text
            key={`dd62-dd-${idx}`}
            x={DD62_COL_X[idx]}
            y={divY}
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize={isThreeSteps ? 18.5 : 20.5}
            fill={INK}
            stroke="#FFFFFF"
            strokeWidth="3.2"
            paintOrder="stroke"
          >
            {d}
          </text>
        );
      })}

      {/* Dividend Original Dot + Curved Jump Arc + Shifted Dot */}
      <g>
        <circle
          cx={origX}
          cy={divY - 1.5}
          r={keepOrigDotRed ? 3 : 2.3}
          fill={keepOrigDotRed ? (bwMode ? INK : RED_WARN) : '#94A3B8'}
          stroke="#FFFFFF"
          strokeWidth="0.9"
        />
        {!keepOrigDotRed && (
          <line x1={origX - 2.6} y1={divY + 1.2} x2={origX + 2.6} y2={divY - 4.2} stroke={bwMode ? INK : ORANGE} strokeWidth="1.5" />
        )}
        <path
          d={`M ${origX} ${divY + 3} Q ${(origX + shiftedX) / 2} ${divY + 11.5} ${shiftedX} ${divY + 3}`}
          fill="none"
          stroke={bwMode ? INK : '#059669'}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle
          cx={shiftedX}
          cy={divY - 1.5}
          r="2.6"
          fill={bwMode ? INK : '#059669'}
          stroke="#FFFFFF"
          strokeWidth="0.9"
        />
        <text
          x={(origX + shiftedX) / 2}
          y={divY + 16.5}
          textAnchor="middle"
          className="font-game"
          fontSize="6.6"
          fill={bwMode ? INK : '#047857'}
        >
          1칸!
        </text>
        {overshiftDotIdx !== undefined && (
          <g opacity="0.72">
            <circle cx={DD62_DOT_X[overshiftDotIdx]} cy={divY - 1.5} r="2.4" fill="#FEE2E2" stroke={RED_WARN} strokeWidth="1.2" />
            <line
              x1={DD62_DOT_X[overshiftDotIdx] - 4}
              y1={divY + 2}
              x2={DD62_DOT_X[overshiftDotIdx] + 4}
              y2={divY - 6}
              stroke={RED_WARN}
              strokeWidth="1.6"
            />
            <line
              x1={DD62_DOT_X[overshiftDotIdx] - 4}
              y1={divY - 6}
              x2={DD62_DOT_X[overshiftDotIdx] + 4}
              y2={divY + 2}
              stroke={RED_WARN}
              strokeWidth="1.6"
            />
          </g>
        )}
      </g>

      {/* Shifted Quotient Dot + Vertical Lift Rail */}
      {qDotX !== null && (
        <g>
          <line
            x1={qDotX}
            y1={qY + 1}
            x2={qDotX}
            y2={divY - 4}
            stroke={bwMode ? INK : '#059669'}
            strokeWidth="1.3"
            strokeDasharray="2.5 2"
          />
          <circle cx={qDotX} cy={qY - 1.5} r="2.7" fill={bwMode ? INK : '#059669'} stroke="#FFFFFF" strokeWidth="0.9" />
        </g>
      )}

      {/* Quotient Digits */}
      {quotientCols.map((d, idx) => {
        if (d === null) return null;
        if (highlightZeroQCol && highlightZeroQCol.colIdx === idx) {
          const isRed = highlightZeroQCol.color === 'red';
          const boxFill = bwMode ? '#FFFFFF' : isRed ? '#FEE2E2' : '#FFEDD5';
          const boxStroke = bwMode ? INK : isRed ? RED_WARN : ORANGE;
          return (
            <g key={`dd62-q-${idx}`} transform={`translate(${DD62_COL_X[idx]}, ${qY - 6.5})`}>
              <rect x="-8.5" y="-8.5" width="17" height="17" rx="3" fill={boxFill} stroke={boxStroke} strokeWidth="1.7" />
              <text x="0" y="5.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="14.5" fill={boxStroke}>
                {d}
              </text>
            </g>
          );
        }
        const isCircled = roundCircleQCol && roundCircleQCol.colIdx === idx;
        return (
          <g key={`dd62-q-${idx}`}>
            {isCircled && (
              <g>
                <circle
                  cx={DD62_COL_X[idx]}
                  cy={qY - 6.5}
                  r="9.5"
                  fill={bwMode ? '#FFFFFF' : '#FEE2E2'}
                  stroke={bwMode ? INK : RED_WARN}
                  strokeWidth="1.6"
                />
                <text
                  x={DD62_COL_X[idx] + 13}
                  y={qY - 12}
                  textAnchor="start"
                  className="font-game"
                  fontSize="7"
                  fill={bwMode ? INK : RED_WARN}
                >
                  {roundCircleQCol.label}
                </text>
              </g>
            )}
            <text
              x={DD62_COL_X[idx]}
              y={qY}
              textAnchor="middle"
              className="font-mono-num font-bold"
              fontSize={isThreeSteps ? 18.5 : 20.5}
              fill={isCircled ? (bwMode ? INK : RED_WARN) : activeFill}
              stroke="#FFFFFF"
              strokeWidth="3.2"
              paintOrder="stroke"
            >
              {d}
            </text>
          </g>
        );
      })}

      {/* Subtraction Rounds + Yellow Minus Circles + Remainder */}
      {rounds.map((r, rIdx) => {
        const isLast = rIdx === rounds.length - 1;
        const slot = slots[Math.min(slots.length - 1, rIdx)];
        const prevSlot = rIdx > 0 ? slots[rIdx - 1] : null;
        const minusX = DD62_COL_X[r.leftColIdx] - 16;
        const barLeft = minusX - 9;
        const barRight = bracketRightX;
        const roundFill = isLast ? activeFill : INK;

        return (
          <g key={`dd62-round-${rIdx}`}>
            {rIdx > 0 &&
              prevSlot &&
              r.bringDigits?.map((b, bIdx) =>
                b.isOrangeBrick ? (
                  <g key={`dd62-b-${bIdx}`} transform={`translate(${DD62_COL_X[b.colIdx]}, ${prevSlot.remY - 5.5})`}>
                    <rect
                      x="-7.5"
                      y="-7.5"
                      width="15"
                      height="15"
                      rx="2.5"
                      fill={bwMode ? '#FFFFFF' : '#FFEDD5'}
                      stroke={bwMode ? INK : ORANGE}
                      strokeWidth="1.4"
                    />
                    <text x="0" y="5" textAnchor="middle" className="font-mono-num font-bold" fontSize="13.5" fill={bwMode ? INK : ORANGE}>
                      {b.digit}
                    </text>
                  </g>
                ) : (
                  <text
                    key={`dd62-b-${bIdx}`}
                    x={DD62_COL_X[b.colIdx]}
                    y={prevSlot.remY}
                    textAnchor="middle"
                    className="font-mono-num font-bold"
                    fontSize={isThreeSteps ? 16 : 17.5}
                    fill={INK}
                    stroke="#FFFFFF"
                    strokeWidth="2.8"
                    paintOrder="stroke"
                  >
                    {b.digit}
                  </text>
                )
              )}

            <circle
              cx={minusX - 2.5}
              cy={slot.prodY - 5.2}
              r="6.5"
              fill={bwMode ? '#FFFFFF' : 'rgba(250, 204, 21, 0.34)'}
              stroke={bwMode ? INK : GOLD_SUM}
              strokeWidth="1.3"
            />
            <text
              x={minusX}
              y={slot.prodY - 1}
              textAnchor="end"
              className="font-mono-num font-bold"
              fontSize="13"
              fill={bwMode ? INK : '#FDE047'}
              stroke={INK}
              strokeWidth="2"
              paintOrder="stroke"
            >
              −
            </text>

            {r.prodDigits.map((ch, pIdx) => {
              const offsetCols = r.prodDigits.length - 1 - pIdx;
              return (
                <text
                  key={`dd62-p-${rIdx}-${pIdx}`}
                  x={DD62_COL_X[r.rightColIdx] - offsetCols * DD62_COL_STEP}
                  y={slot.prodY}
                  textAnchor="middle"
                  className="font-mono-num font-bold"
                  fontSize={isThreeSteps ? 16 : 17.5}
                  fill={roundFill}
                  stroke="#FFFFFF"
                  strokeWidth="2.8"
                  paintOrder="stroke"
                >
                  {ch}
                </text>
              );
            })}

            <line x1={barLeft} y1={slot.lineY} x2={barRight} y2={slot.lineY} stroke="#FFFFFF" strokeWidth="3.8" strokeLinecap="round" />
            <line x1={barLeft} y1={slot.lineY} x2={barRight} y2={slot.lineY} stroke={INK} strokeWidth="1.9" strokeLinecap="round" />

            {/* Glowing vertical drop laser from original decimal dot straight down to remainder dot */}
            {r.dropOrigDotToRem && r.remDotX !== undefined && (
              <g>
                <line
                  x1={origX}
                  y1={divY + 2}
                  x2={r.remDotX}
                  y2={slot.remY - 5}
                  stroke={bwMode ? INK : RED_WARN}
                  strokeWidth="1.8"
                  strokeDasharray="3 2"
                />
                <circle
                  cx={r.remDotX}
                  cy={slot.remY - 1.5}
                  r="3"
                  fill={bwMode ? INK : RED_WARN}
                  stroke="#FFFFFF"
                  strokeWidth="1"
                />
              </g>
            )}

            {r.remCols?.map((rc, rcIdx) =>
              rc.isBrick ? (
                <g key={`dd62-rc-${rcIdx}`} transform={`translate(${DD62_COL_X[rc.colIdx]}, ${slot.remY - 6})`}>
                  <rect
                    x="-8"
                    y="-8"
                    width="16"
                    height="16"
                    rx="2.5"
                    fill={bwMode ? '#FFFFFF' : '#FEE2E2'}
                    stroke={bwMode ? INK : RED_WARN}
                    strokeWidth="1.5"
                  />
                  <text x="0" y="5" textAnchor="middle" className="font-mono-num font-bold" fontSize="14.5" fill={bwMode ? INK : RED_WARN}>
                    {rc.digit}
                  </text>
                </g>
              ) : (
                <text
                  key={`dd62-rc-${rcIdx}`}
                  x={DD62_COL_X[rc.colIdx]}
                  y={slot.remY}
                  textAnchor="middle"
                  className="font-mono-num font-bold"
                  fontSize={isThreeSteps ? 16 : 18}
                  fill={isLast ? (r.dropOrigDotToRem ? (bwMode ? INK : RED_WARN) : activeFill) : INK}
                  stroke="#FFFFFF"
                  strokeWidth="2.8"
                  paintOrder="stroke"
                >
                  {rc.digit}
                </text>
              )
            )}
          </g>
        );
      })}

      {/* Right-Side J-man / HeroJMan */}
      {jollaman.variant ? (
        <HeroJMan
          variant={jollaman.variant}
          x={208}
          y={136}
          scale={0.62}
          flip={jollaman.flip}
          bwMode={bwMode}
        />
      ) : (
        <Stickman
          x={208}
          y={136}
          scale={0.66}
          pose={jollaman.pose ?? 'sunglasses'}
          armL={jollaman.armL}
          armR={jollaman.armR}
          sweat={jollaman.sweat}
        />
      )}

      {/* Bottom Summary Bar */}
      <g transform="translate(10, 198)">
        <rect x="1.5" y="1.5" width="220" height="23" rx="4" fill={lightMode ? '#CBD5E1' : INK} />
        <rect
          x="0"
          y="0"
          width="220"
          height="23"
          rx="4"
          fill="#FFFFFF"
          stroke={bwMode ? INK : pal.barStroke}
          strokeWidth="2"
        />
        <text
          x="110"
          y="15.5"
          textAnchor="middle"
          className="font-game"
          fontSize={tipBar.length > 32 ? '8.0' : tipBar.length > 28 ? '8.5' : '9'}
          fill={bwMode ? INK : pal.barText}
        >
          {tipBar}
        </text>
      </g>
    </svg>
  );
};

export const DecDivComicScene: React.FC<DecDivComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isLightPrint = inkMode !== 'full';
  const isBw = inkMode === 'bw_worksheet';
  const softBg = (color: string) => (isLightPrint ? '#FFFFFF' : color);

  switch (sceneType) {
    /* 00: 소수의 나눗셈 도감 설명서 */
    case 'decdiv_guide': {
      const lightMode = inkMode !== 'full';
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        {
          color: '#2563EB',
          tag: '기본',
          rank: '★ N',
          desc: '뜻·분수변신 (2장)',
        },
        {
          color: '#059669',
          tag: '필살',
          rank: '★★ R',
          desc: '칸이동·자연수·반올림 (3장)',
        },
        {
          color: '#D97706',
          tag: '핵심',
          rank: '★★★ SR',
          desc: '몫0·남는양원점 (2장)',
        },
        {
          color: '#EA580C',
          tag: '함정·도전',
          rank: '★★★ SR',
          desc: '함정·크기·문장제 (5장)',
        },
        {
          color: '#0F172A',
          tag: '보스·칭찬',
          rank: '★★★★ SSR',
          desc: '최종보스·완주보상 (2장)',
        },
      ];
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={lightMode ? '#FFFFFF' : '#F8FAFC'} />

          {/* Header with Exact Bible Mini Mascot Jollaman */}
          <g transform="translate(28, 28) scale(0.7)">
            <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke={INK} strokeWidth="3" />
            <path d="M 0 -14 C -2 -23, 8 -23, 5 -14" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
            <rect x="-10" y="-4" width="9" height="5" rx="1.2" fill={INK} />
            <rect x="1" y="-4" width="9" height="5" rx="1.2" fill={INK} />
            <path d="M -4 6 Q 0 9 4 6" fill="none" stroke={INK} strokeWidth="2" />
            <line x1="0" y1="14" x2="0" y2="36" stroke={INK} strokeWidth="4.2" strokeLinecap="round" />
            <path d="M 0 20 L 16 10" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            <path d="M 0 20 L -14 26" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            <line x1="0" y1="36" x2="-7" y2="52" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
            <line x1="0" y1="36" x2="7" y2="52" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
            <ellipse cx="-9" cy="54" rx="5" ry="2.8" fill="#7C3AED" stroke={INK} strokeWidth="1.2" />
            <ellipse cx="9" cy="54" rx="5" ry="2.8" fill="#7C3AED" stroke={INK} strokeWidth="1.2" />
          </g>

          <text x="136" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            J-man 포카 도감!
          </text>
          <text x="136" y="40" textAnchor="middle" className="font-game" fontSize="9.8" fill="#EA580C">
            오늘도 숫자한테 당하는 J-man 모으기!
          </text>

          {/* 1. Order bar */}
          <rect x="12" y="54" width="220" height="30" rx="2" fill={guideShadow} />
          <rect x="10" y="52" width="220" height="30" rx="2" fill={lightMode ? '#FFFFFF' : '#FEF08A'} stroke={INK} strokeWidth="2.2" />
          <text x="120" y="71" textAnchor="middle" className="font-game" fontSize="9.4" fill={INK}>
            순서: 뜻·점이동 → 자연수·남는양 → 검산·완주
          </text>

          {/* 2. Role & Rarity Table */}
          <rect x="12" y="94" width="220" height="128" rx="2" fill={guideShadow} />
          <rect x="10" y="92" width="220" height="128" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="20" y="109" className="font-game" fontSize="10.5" fill={INK}>
            역할 &amp; 희귀도 피라미드 (표지 1 + 14장)
          </text>
          {legend.map((row, idx) => {
            const ry = 127 + idx * 20;
            return (
              <g key={row.tag}>
                <rect x="16" y={ry - 7.5} width="9" height="9" rx="1" fill={row.color} stroke={INK} strokeWidth="1.3" />
                <text x="29" y={ry} className="font-game" fontSize="8.8" fill={row.color}>
                  {row.tag}
                </text>
                <text x="76" y={ry} className="font-mono-num font-bold" fontSize="7.4" fill={INK}>
                  {row.rank}
                </text>
                <text x="127" y={ry} className="font-body font-bold" fontSize="8" fill="#475569">
                  {row.desc}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }



    /* 04: (소수) ÷ (소수) 뜻! 몇 컵 담을 수 있을까? */
    case 'decdiv_meaning_contain': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="13.5" fill="#1D4ED8">
            1.2L ÷ 0.4L = 0.4L씩 몇 컵?!
          </text>

          {/* 1.2L big pitcher bar split into three 0.4L cups + J-man pouring */}
          <rect x="14" y="34" width="212" height="78" rx="3" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.2" />
          {[0, 1, 2].map((cup) => (
            <g key={cup} transform={`translate(${22 + cup * 51}, 46)`}>
              <rect x="0" y="0" width="44" height="36" rx="3" fill={isBw ? '#F1F5F9' : '#BAE6FD'} stroke={isBw ? INK : '#0284C7'} strokeWidth="2" />
              <text x="22" y="23" textAnchor="middle" className="font-game" fontSize="12" fill={isBw ? INK : '#0369A1'}>
                0.4L
              </text>
              <text x="22" y="53" textAnchor="middle" className="font-game" fontSize="10.5" fill={isBw ? INK : '#EA580C'}>
                {cup + 1}컵
              </text>
            </g>
          ))}
          <Stickman
            x={198}
            y={56}
            scale={0.62}
            pose="happy"
            armL={[-18, 12]}
            armR={[14, 10]}
          />

          {/* Fraction proof */}
          <rect x="14" y="124" width="212" height="62" rx="3" fill="#FFFFFF" stroke="#059669" strokeWidth="2.2" />
          <text x="48" y="158" textAnchor="middle" className="font-game" fontSize="12.5" fill={INK}>
            1.2÷0.4 =
          </text>
          <Frac x={96} y={154} num={12} den={10} scale={0.74} />
          <text x={118} y="158" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>
            ÷
          </text>
          <Frac x={140} y={154} num={4} den={10} scale={0.74} />
          <text x={188} y="159" textAnchor="middle" className="font-game" fontSize="14.5" fill={isBw ? INK : '#059669'}>
            = 12÷4 = 3!
          </text>

          <text x="120" y="212" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E3A8A">
            소수 첫째 자리끼리는 그냥 자연수처럼 12÷4!
          </text>
        </svg>
      );
    }

    /* 02: [영상] 소수점 똑같이 옮기기 (1.25 ÷ 0.5 = 2.5) */
    case 'decdiv_shift_equal': {
      return (
        <DecDiv6_2VideoFinalCapture
          inkMode={inkMode}
          tone="emerald"
          divisorFirst="0"
          divisorSecond="5"
          crossFirstZero
          dividendCols={['1', '2', '5', null]}
          origDotIdx={0}
          shiftedDotIdx={1}
          quotientCols={[null, '2', '5', null]}
          quotientDotIdx={1}
          rounds={[
            {
              leftColIdx: 0,
              rightColIdx: 1,
              prodDigits: ['1', '0'],
              remCols: [{ colIdx: 1, digit: '2' }],
            },
            {
              leftColIdx: 1,
              rightColIdx: 2,
              bringDigits: [{ colIdx: 2, digit: '5' }],
              prodDigits: ['2', '5'],
              remCols: [{ colIdx: 2, digit: '0' }],
            },
          ]}
          jollaman={{ variant: 'super_stand', flip: true }}
          tipBar="0.5→5 (1칸!) · 1.25→12.5 (똑같이 1칸!) = 2.5"
        />
      );
    }

    /* 03: [영상] 소수점 이동 함정! 기준은 무조건 나누는 수! */
    case 'decdiv_shift_mismatch_trap': {
      return (
        <DecDiv6_2VideoFinalCapture
          inkMode={inkMode}
          tone="hazard"
          divisorFirst="0"
          divisorSecond="5"
          crossFirstZero
          dividendCols={['1', '2', '5', null]}
          origDotIdx={0}
          shiftedDotIdx={1}
          overshiftDotIdx={2}
          quotientCols={[null, '2', '5', null]}
          quotientDotIdx={1}
          rounds={[
            {
              leftColIdx: 0,
              rightColIdx: 1,
              prodDigits: ['1', '0'],
              remCols: [{ colIdx: 1, digit: '2' }],
            },
            {
              leftColIdx: 1,
              rightColIdx: 2,
              bringDigits: [{ colIdx: 2, digit: '5' }],
              prodDigits: ['2', '5'],
              remCols: [{ colIdx: 2, digit: '0' }],
            },
          ]}
          trapBanner="25 ❌ → 2.5 ⭕"
          jollaman={{ pose: 'panic', sweat: true, armL: [-14, 6], armR: [15, -4] }}
          tipBar="뒤(0.5)가 1칸 가면 앞(1.25)도 딱 1칸만! (25 땡!)"
        />
      );
    }

    /* 04: [영상] (자연수) ÷ (소수) 빈칸에 0 붙이기 마법! (6 ÷ 0.4 = 15) */
    case 'decdiv_nat_div_dec': {
      return (
        <DecDiv6_2VideoFinalCapture
          inkMode={inkMode}
          tone="blue"
          divisorFirst="0"
          divisorSecond="4"
          crossFirstZero
          dividendCols={['6', '0', null, null]}
          orangeBrickDividendCols={[1]}
          origDotIdx={0}
          shiftedDotIdx={1}
          quotientCols={['1', '5', null, null]}
          rounds={[
            {
              leftColIdx: 0,
              rightColIdx: 0,
              prodDigits: ['4'],
              remCols: [{ colIdx: 0, digit: '2' }],
            },
            {
              leftColIdx: 0,
              rightColIdx: 1,
              bringDigits: [{ colIdx: 1, digit: '0', isOrangeBrick: true }],
              prodDigits: ['2', '0'],
              remCols: [{ colIdx: 1, digit: '0' }],
            },
          ]}
          jollaman={{ variant: 'strange_shield', flip: true }}
          tipBar="자연수 6 뒤 숨은 .0 깨워 1칸 → 60 ÷ 4 = 15!"
        />
      );
    }

    /* 05: [영상] 몫 중간에 0 빼먹지 마!! (8.24 ÷ 0.4 = 20.6) */
    case 'decdiv_quotient_zero_trap': {
      return (
        <DecDiv6_2VideoFinalCapture
          inkMode={inkMode}
          tone="hazard"
          divisorFirst="0"
          divisorSecond="4"
          crossFirstZero
          dividendCols={['8', '2', '4', null]}
          origDotIdx={0}
          shiftedDotIdx={1}
          quotientCols={['2', '0', '6', null]}
          quotientDotIdx={1}
          highlightZeroQCol={{ colIdx: 1, color: 'red' }}
          rounds={[
            {
              leftColIdx: 0,
              rightColIdx: 0,
              prodDigits: ['8'],
              remCols: [{ colIdx: 1, digit: '2' }],
            },
            {
              leftColIdx: 1,
              rightColIdx: 2,
              bringDigits: [{ colIdx: 2, digit: '4' }],
              prodDigits: ['2', '4'],
              remCols: [{ colIdx: 2, digit: '0' }],
            },
          ]}
          trapBanner="2.6 ❌ → 20.6 ⭕"
          jollaman={{ variant: 'karate_kick', flip: true }}
          tipBar="2÷4 못 나누면 일의 자리 0 벽돌 쿵! (20.6 ⭕)"
        />
      );
    }

    /* 09: 1보다 작은 소수로 나누면 오히려 커진다! */
    case 'decdiv_size_compare': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#B45309">
            1보다 작은 소수로 나누면 커진다!!
          </text>

          <rect x="14" y="34" width="212" height="44" rx="3" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
          <text x="24" y="53" className="font-game" fontSize="10.2" fill="#2563EB">
            1보다 큰 수로 ÷
          </text>
          <text x="24" y="69" className="font-game" fontSize="12.5" fill={INK}>
            6 ÷ 1.5 = <tspan fill="#2563EB">4 ↓</tspan>
          </text>
          <text x="144" y="60" textAnchor="middle" className="font-game" fontSize="12" fill="#2563EB">
            작아짐
          </text>
          <Stickman x={198} y={50} scale={0.44} pose="panic" armL={[-12, 12]} armR={[12, 12]} />

          <rect x="14" y="84" width="212" height="44" rx="3" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
          <text x="24" y="103" className="font-game" fontSize="10.2" fill="#475569">
            딱 1로 ÷
          </text>
          <text x="24" y="119" className="font-game" fontSize="12.5" fill={INK}>
            6 ÷ 1 = 6
          </text>
          <text x="144" y="110" textAnchor="middle" className="font-game" fontSize="12" fill="#475569">
            그대로! (=)
          </text>
          <Stickman x={198} y={96} scale={0.56} pose="sunglasses" />

          <rect x="14" y="134" width="212" height="48" rx="3" fill="#FFFFFF" stroke="#059669" strokeWidth="2.4" />
          <text x="24" y="153" className="font-game" fontSize="10.2" fill="#059669">
            1보다 작은 소수로 ÷
          </text>
          <text x="24" y="170" className="font-game" fontSize="13" fill={INK}>
            6 ÷ 0.5 = <tspan fill="#059669">12 ↑</tspan>
          </text>
          <text x="142" y="162" textAnchor="middle" className="font-game" fontSize="12.5" fill="#059669">
            커진다!
          </text>
          <Stickman x={198} y={145} scale={0.72} pose="hero" armL={[-15, 6]} armR={[15, 6]} />

          <text x="120" y="210" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            작게 쪼갤수록 조각 개수는 오히려 늘어나!
          </text>
        </svg>
      );
    }

    /* 10: 분수로 바꿔서 푸는 또 하나의 치트키 */
    case 'decdiv_diff_denom_frac': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="13.5" fill="#047857">
            헷갈릴 땐 분모 100 분수 변신!
          </text>

          <rect x="14" y="34" width="212" height="148" rx="3" fill="#FFFFFF" stroke="#059669" strokeWidth="2.2" />

          <text x="104" y="59" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>
            0.75 ÷ 0.5 = ?
          </text>

          <text x="104" y="80" textAnchor="middle" className="font-game" fontSize="10.5" fill="#2563EB">
            ↓ 분모 100으로 통분! ↓
          </text>

          <Frac x={54} y={114} num={75} den={100} scale={0.85} barWidth={28} />
          <line x1="40" y1="128" x2="68" y2="120" stroke={isBw ? INK : RED_WARN} strokeWidth="2.2" strokeLinecap="round" />
          <text x="86" y="118" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
            ÷
          </text>
          <Frac x={118} y={114} num={50} den={100} scale={0.85} barWidth={28} />
          <line x1="104" y1="128" x2="132" y2="120" stroke={isBw ? INK : RED_WARN} strokeWidth="2.2" strokeLinecap="round" />
          <text x="160" y="118" textAnchor="middle" className="font-game" fontSize="10.5" fill={isBw ? INK : '#DC2626'}>
            분모 삭제!
          </text>
          <Stickman x={198} y={96} scale={0.62} pose="punch" armL={[-24, 16]} armR={[10, 12]} />

          <line x1="26" y1="146" x2="214" y2="146" stroke="#D1FAE5" strokeWidth="1.8" />
          <text x="120" y="170" textAnchor="middle" className="font-game" fontSize="16" fill="#047857">
            = 75 ÷ 50 = 1.5!
          </text>

          <text x="120" y="208" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            분모 100 맞추면 분자끼리 자연수 나눗셈!
          </text>
        </svg>
      );
    }

    /* 08: [영상] 나누어 주고 남는 양 구하기 (8.5 ÷ 2.5 = 3 … 1) */
    case 'decdiv_remainder_rule': {
      return (
        <DecDiv6_2VideoFinalCapture
          inkMode={inkMode}
          tone="gold"
          divisorFirst="2"
          divisorSecond="5"
          dividendCols={['8', '5', null, null]}
          origDotIdx={0}
          shiftedDotIdx={1}
          quotientCols={[null, '3', null, null]}
          rounds={[
            {
              leftColIdx: 0,
              rightColIdx: 1,
              prodDigits: ['7', '5'],
              remDotX: DD62_DOT_X[0],
              dropOrigDotToRem: true,
              remCols: [
                { colIdx: 0, digit: '1' },
                { colIdx: 1, digit: '0' },
              ],
            },
          ]}
          ribbonStrip={{ pieces: 3, pieceLabel: '2.5', leftLabel: '1m' }}
          jollaman={{ variant: 'iron_fly', flip: true }}
          tipBar="자연수 몫 3도막! 남은 양은 원래 점 내려 1.0m = 1m!"
        />
      );
    }

    /* 09: [영상] 나머지 소수점은 ‘옮기기 전 원래 점’!! (4.7 ÷ 0.8 = 5 … 0.7) */
    case 'decdiv_remainder_dot_trap': {
      return (
        <DecDiv6_2VideoFinalCapture
          inkMode={inkMode}
          tone="hazard"
          divisorFirst="0"
          divisorSecond="8"
          crossFirstZero
          dividendCols={['4', '7', null, null]}
          origDotIdx={0}
          shiftedDotIdx={1}
          quotientCols={[null, '5', null, null]}
          rounds={[
            {
              leftColIdx: 0,
              rightColIdx: 1,
              prodDigits: ['4', '0'],
              remDotX: DD62_DOT_X[0],
              dropOrigDotToRem: true,
              remCols: [
                { colIdx: 0, digit: '0', isBrick: true },
                { colIdx: 1, digit: '7' },
              ],
            },
          ]}
          trapBanner="7 ❌ → 0.7 ⭕"
          jollaman={{ pose: 'panic', sweat: true, armL: [-14, 6], armR: [15, -4] }}
          tipBar="나머지는 옮기기 전 ‘원래 소수점’ 뚝! → 0.7"
        />
      );
    }

    /* 10: [영상] 안 나눠 떨어지는 몫, 반올림해서 구하기 (5 ÷ 0.7 ≈ 7.1) */
    case 'decdiv_quotient_round': {
      return (
        <DecDiv6_2VideoFinalCapture
          inkMode={inkMode}
          tone="emerald"
          divisorFirst="0"
          divisorSecond="7"
          crossFirstZero
          dividendCols={['5', '0', '0', '0']}
          orangeBrickDividendCols={[1, 2, 3]}
          origDotIdx={0}
          shiftedDotIdx={1}
          quotientCols={[null, '7', '1', '4']}
          quotientDotIdx={1}
          roundCircleQCol={{ colIdx: 3, label: '버림!' }}
          rounds={[
            {
              leftColIdx: 0,
              rightColIdx: 1,
              prodDigits: ['4', '9'],
              remCols: [{ colIdx: 1, digit: '1' }],
            },
            {
              leftColIdx: 1,
              rightColIdx: 2,
              bringDigits: [{ colIdx: 2, digit: '0', isOrangeBrick: true }],
              prodDigits: ['7'],
              remCols: [{ colIdx: 2, digit: '3' }],
            },
            {
              leftColIdx: 2,
              rightColIdx: 3,
              bringDigits: [{ colIdx: 3, digit: '0', isOrangeBrick: true }],
              prodDigits: ['2', '8'],
              remCols: [{ colIdx: 3, digit: '2' }],
            },
          ]}
          trapBanner="반올림 → 약 7.1"
          jollaman={{ variant: 'super_fly', flip: true }}
          tipBar="50 ÷ 7 = 7.14… 둘째 자리 4 버림 → 약 7.1!"
        />
      );
    }

    /* 14: 나머지 맞는지 1초 검산 치트키! */
    case 'decdiv_verify_check': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="13.5" fill="#5B21B6">
            검산식 넣으면 나머지 실수 1초 적발!
          </text>

          <rect x="14" y="34" width="212" height="72" rx="3" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2.2" />
          <text x="100" y="56" textAnchor="middle" className="font-game" fontSize="11" fill="#5B21B6">
            4.7 ÷ 0.8 = 몫 5, 나머지 0.7 맞나?
          </text>
          <text x="100" y="84" textAnchor="middle" className="font-game" fontSize="13.5" fill="#059669">
            0.8 × 5 + 0.7 = 4.7 (⭕!)
          </text>
          <Stickman x={198} y={56} scale={0.58} pose="happy" armL={[-13, 4]} armR={[13, 4]} />

          <rect x="14" y="116" width="212" height="68" rx="3" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.2" />
          <text x="100" y="138" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            만약 나머지를 7로 잘못 썼다면?
          </text>
          <text x="100" y="164" textAnchor="middle" className="font-game" fontSize="13.5" fill="#DC2626">
            0.8 × 5 + 7 = 11 ≠ 4.7 (❌!)
          </text>
          <Stickman x={198} y={136} scale={0.58} pose="panic" sweat armL={[-15, 2]} armR={[15, 2]} />

          <text x="120" y="210" textAnchor="middle" className="font-game" fontSize="11.5" fill="#5B21B6">
            (나누는 수)×(몫)+(나머지) = 처음 수!
          </text>
        </svg>
      );
    }

    /* 15: 문장제 필살기! ‘무엇으로 나눌지’ 1초 구별 */
    case 'decdiv_unit_rate_word': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="13" fill="#5B21B6">
            1로 만들고 싶은 단위가 ÷ 뒤로!!
          </text>

          <rect x="14" y="34" width="212" height="64" rx="3" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2.2" />
          <text x="120" y="56" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            “사과 <tspan fill="#DC2626">0.6kg</tspan>에 2.4만 원! <tspan fill="#DC2626">1kg</tspan> 가격은?”
          </text>
          <text x="120" y="80" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            0.6kg → 1kg 만들고 싶으니 0.6이 ÷ 뒤!
          </text>

          <rect x="14" y="110" width="212" height="72" rx="3" fill="#FFFFFF" stroke="#059669" strokeWidth="2.4" />
          <text x="98" y="138" textAnchor="middle" className="font-game" fontSize="16.5" fill={INK}>
            2.4 ÷ <tspan fill="#DC2626">0.6</tspan> = 24 ÷ 6
          </text>
          <text x="98" y="166" textAnchor="middle" className="font-game" fontSize="17" fill="#059669">
            = 4만 원!!
          </text>
          <Stickman x={196} y={132} scale={0.62} pose="headband" armL={[-16, 12]} armR={[12, 10]} />

          <text x="120" y="208" textAnchor="middle" className="font-game" fontSize="11.5" fill="#5B21B6">
            1kg·1시간·1L ← ‘1’ 붙는 단위가 나누는 수!
          </text>
        </svg>
      );
    }

    /* 16: 최종 보스! 소수의 나눗셈 3관문 */
    case 'decdiv_boss': {
      const lightMode = inkMode !== 'full';
      const bwMode = inkMode === 'bw_worksheet';
      const bossStroke = lightMode ? INK : '#FFFFFF';
      const bossTextColor = bwMode ? INK : lightMode ? '#B45309' : '#FDE047';
      const bossShadow = lightMode ? '#CBD5E1' : '#FACC15';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={lightMode ? '#FFFFFF' : '#0F172A'} />
          <polygon points="0,0 50,0 120,120 0,90" fill={lightMode ? '#F8FAFC' : '#1E293B'} opacity="0.65" />
          <polygon points="240,0 190,0 120,120 240,90" fill={lightMode ? '#F8FAFC' : '#1E293B'} opacity="0.65" />
          <path d="M 16 18 L 26 30 L 18 32 L 28 45" fill="none" stroke={bwMode ? INK : lightMode ? '#D97706' : '#FACC15'} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 224 18 L 214 30 L 222 32 L 212 45" fill="none" stroke={bwMode ? INK : lightMode ? '#D97706' : '#FACC15'} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="12.2" fill={bwMode ? INK : lightMode ? '#B45309' : '#FACC15'}>
            최종 보스! 소수 나눗셈 3관문
          </text>

          {/* 3 Gold-shadowed Boss Challenge Podiums */}
          <g transform="translate(46, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              1관문
            </text>
            <text x="-1" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              6 ÷ 0.4
            </text>
            <text x="-1" y="19" textAnchor="middle" className="font-game" fontSize="8.6" fill="#2563EB">
              = 60 ÷ 4?
            </text>
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              2관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="8.6" fill={INK}>
              4.7 ÷ 0.8
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              몫과 나머지?
            </text>
          </g>
          <g transform="translate(194, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              3관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="8.6" fill={INK}>
              8 ÷ 0.5 ○ 8
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              크기 비교!
            </text>
          </g>

          {/* Exact Bible Hero Jollaman with yellow face outline & red headband */}
          <g transform="translate(36, 134) scale(0.76)">
            <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke={lightMode ? INK : '#FACC15'} strokeWidth="3" />
            <path d="M 0 -14 C -2 -23, 8 -23, 5 -14" fill="none" stroke={lightMode ? INK : '#FACC15'} strokeWidth="2.4" strokeLinecap="round" />
            <rect x="-13" y="-7" width="26" height="4" rx="1" fill="#EF4444" />
            <path d="M -13 -5 L -22 -9 M -13 -3 L -21 -2" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="-4" cy="0" r="1.8" fill={INK} />
            <circle cx="4" cy="0" r="1.8" fill={INK} />
            <path d="M -4 6 Q 0 9 4 6" fill="none" stroke={INK} strokeWidth="1.8" />
            <line x1="0" y1="14" x2="0" y2="38" stroke={bossStroke} strokeWidth="4.4" strokeLinecap="round" />
            <path d="M 0 21 L 24 16" stroke={bossStroke} strokeWidth="3.2" strokeLinecap="round" />
            <path d="M 0 21 L -14 29" stroke={bossStroke} strokeWidth="3.2" strokeLinecap="round" />
            <line x1="0" y1="38" x2="-9" y2="55" stroke={bossStroke} strokeWidth="3.4" strokeLinecap="round" />
            <line x1="0" y1="38" x2="9" y2="55" stroke={bossStroke} strokeWidth="3.4" strokeLinecap="round" />
            <ellipse cx="-11" cy="57" rx="5.5" ry="3.2" fill="#7C3AED" stroke={lightMode ? INK : '#FFFFFF'} strokeWidth="1.2" />
            <ellipse cx="11" cy="57" rx="5.5" ry="3.2" fill="#7C3AED" stroke={lightMode ? INK : '#FFFFFF'} strokeWidth="1.2" />
          </g>

          <text x="144" y="120" textAnchor="middle" className="font-game" fontSize="10.2" fill={bossTextColor}>
            “같은 칸 점프 &amp; 나머지 원래 점!”
          </text>

          {/* Crisp white podium for blank boxes */}
          <rect x="64" y="132" width="164" height="60" rx="2" fill={bossShadow} />
          <rect x="61" y="129" width="164" height="60" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <g transform="translate(91, 159)">
            <rect x="-18" y="-14" width="36" height="28" rx="2" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2" strokeDasharray="3 2" />
            <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="14" fill="#DC2626">
              ?
            </text>
          </g>
          <g transform="translate(143, 159)">
            <rect x="-18" y="-14" width="36" height="28" rx="2" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2" strokeDasharray="3 2" />
            <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="14" fill="#DC2626">
              ?
            </text>
          </g>
          <g transform="translate(195, 159)">
            <circle cx="0" cy="0" r="14" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2" strokeDasharray="3 2" />
            <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="13.5" fill="#DC2626">
              ?
            </text>
          </g>

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="12" fill={bossTextColor}>
            빈칸 3개 정답을 머릿속으로 외쳐 보자!
          </text>
        </svg>
      );
    }

    case 'decdiv_praise':
    default: {
      const lightMode = inkMode !== 'full';
      const bwMode = inkMode === 'bw_worksheet';
      const goldAccent = bwMode ? INK : lightMode ? '#B45309' : '#FACC15';
      const goldText = bwMode ? INK : lightMode ? '#B45309' : '#FDE047';
      const rayFill = lightMode ? '#F8FAFC' : '#332C14';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={lightMode ? '#FFFFFF' : '#0F172A'} />

          <g opacity={lightMode ? '0.6' : '0.45'}>
            <polygon points="120,96 0,0 38,0" fill={rayFill} />
            <polygon points="120,96 76,0 112,0" fill={rayFill} />
            <polygon points="120,96 142,0 176,0" fill={rayFill} />
            <polygon points="120,96 208,0 240,0 240,34" fill={rayFill} />
            <polygon points="120,96 240,70 240,115" fill={rayFill} />
            <polygon points="120,96 0,68 0,112" fill={rayFill} />
          </g>

          <path d="M 8 20 L 8 8 L 20 8" fill="none" stroke={goldAccent} strokeWidth="2.4" />
          <path d="M 220 8 L 232 8 L 232 20" fill="none" stroke={goldAccent} strokeWidth="2.4" />
          <path d="M 8 210 L 8 222 L 20 222" fill="none" stroke={goldAccent} strokeWidth="2.4" />
          <path d="M 220 222 L 232 222 L 232 210" fill="none" stroke={goldAccent} strokeWidth="2.4" />

          <polygon
            points="103,28 106,14 114,22 120,12 126,22 134,14 137,28"
            fill={goldAccent}
            stroke={lightMode ? INK : '#FACC15'}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <text x="120" y="46" textAnchor="middle" className="font-game" fontSize="14.5" fill={goldText}>
            6학년 2학기 2단원 완주!!
          </text>

          {/* Exact Bible Champion Sunglasses Jollaman with gold halo & red hero cape */}
          <g transform="translate(64, 90)">
            <path d="M -16 24 Q 0 14 16 24 L 22 36 L -22 36 Z" fill="#EF4444" stroke={INK} strokeWidth="1.8" />
            <circle cx="0" cy="0" r="17" fill="#FFFFFF" stroke={goldAccent} strokeWidth="3.2" />
            <path d="M 0 -17 C -2 -26, 8 -26, 5 -17" fill="none" stroke={goldAccent} strokeWidth="2.4" strokeLinecap="round" />
            <rect x="-11" y="-5" width="9.5" height="5.5" rx="1.5" fill={INK} />
            <rect x="1.5" y="-5" width="9.5" height="5.5" rx="1.5" fill={INK} />
            <line x1="-1.5" y1="-2.2" x2="1.5" y2="-2.2" stroke={INK} strokeWidth="1.6" />
            <path d="M -5 6 Q 0 11 5 6" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
            <path d="M 14 21 L 26 8" stroke={goldAccent} strokeWidth="3.4" strokeLinecap="round" />
            <circle cx="27" cy="7" r="3.6" fill="#FFFFFF" stroke={goldAccent} strokeWidth="1.8" />
          </g>

          {/* Exact Bible Golden SSR Champion Trophy */}
          <g transform="translate(174, 88)">
            <path d="M -18 -14 C -30 -14, -30 4, -15 4" fill="none" stroke={goldAccent} strokeWidth="3" strokeLinecap="round" />
            <path d="M 18 -14 C 30 -14, 30 4, 15 4" fill="none" stroke={goldAccent} strokeWidth="3" strokeLinecap="round" />
            <path
              d="M -20 -18 L 20 -18 L 15 8 C 12 16, -12 16, -15 8 Z"
              fill={lightMode ? '#FEF08A' : '#FACC15'}
              stroke={INK}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <text x="0" y="-2" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
              SSR!
            </text>
            <rect x="-4" y="13" width="8" height="10" fill={goldAccent} stroke={INK} strokeWidth="1.6" />
            <rect x="-14" y="23" width="28" height="8" rx="1.5" fill={goldAccent} stroke={INK} strokeWidth="1.8" />
          </g>

          {/* Center-lower Master Certificate Box */}
          <rect x="23" y="121" width="198" height="68" rx="4" fill={lightMode ? '#CBD5E1' : '#000000'} />
          <rect x="20" y="118" width="198" height="68" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="119" y="138" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">
            멋진 도전자, 소수의 나눗셈 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10.2" fill="#334155">
            6-2 소수의 나눗셈 개념 완전 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 소수 나눗셈 챔피언 등극!!
          </text>
        </svg>
      );
    }
  }
};
