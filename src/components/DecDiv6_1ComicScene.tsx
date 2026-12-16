import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';
import { HeroJMan, HeroJManVariant } from './HeroJManVariants';

interface DecDiv6_1ComicSceneProps {
  sceneType: EpisodeSceneType;
  inkMode?: PrintInkMode;
}

const INK = '#141B29';
const BLUE_INK = '#2563EB';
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
  | 'thinking'
  | 'smug'
  | 'dizzy';

const Stickman: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  pose?: StickPose;
  sweat?: boolean;
  armL?: [number, number];
  armR?: [number, number];
  legL?: [number, number];
  legR?: [number, number];
}> = ({
  x,
  y,
  scale = 1,
  rotate = 0,
  pose = 'sunglasses',
  sweat = false,
  armL = [-14, 24],
  armR = [14, 10],
  legL = [-8, 51],
  legR = [8, 51],
}) => {
  const headR = 13.5;
  const isHero = pose === 'hero';
  const hasHeadband = pose === 'headband' || isHero || pose === 'strain';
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
      <circle cx="0" cy="0" r={headR} fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
      <LoopHair x={0} y={-headR} />
      {hasHeadband && (
        <path
          d={`M ${-headR + 0.5} -5.5 Q 0 -3.5 ${headR - 0.5} -5.5`}
          fill="none"
          stroke="#EF4444"
          strokeWidth="3.6"
          strokeLinecap="round"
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
          <path d="M -7 -3 Q -4.5 -6 -2 -3" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M 2 -3 Q 4.5 -6 7 -3" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M -5 3 Q 0 10 5 3 Z" fill="#FCA5A5" stroke={INK} strokeWidth="1.6" />
        </g>
      )}
      {(pose === 'headband' || pose === 'hero') && (
        <g>
          <line x1="-8" y1="-3" x2="-2" y2="-1" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="8" y1="-3" x2="2" y2="-1" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="-5" cy="1" r="1.6" fill={INK} />
          <circle cx="5" cy="1" r="1.6" fill={INK} />
          <path d="M -4 6 L 4 6" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      {pose === 'strain' && (
        <g>
          <path d="M -8 -2 L -3 0 L -8 2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M 8 -2 L 3 0 L 8 2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <rect x="-5" y="4.5" width="10" height="4" rx="1" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
          <line x1="-1.8" y1="4.5" x2="-1.8" y2="8.5" stroke={INK} strokeWidth="1.2" />
          <line x1="1.8" y1="4.5" x2="1.8" y2="8.5" stroke={INK} strokeWidth="1.2" />
        </g>
      )}
      {pose === 'thinking' && (
        <g>
          <path d="M -7 -4 L -2 -3" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M 2 -5 Q 5 -7 7 -4" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="-4.5" cy="0" r="1.7" fill={INK} />
          <circle cx="4.5" cy="-1" r="1.7" fill={INK} />
          <path d="M -3 6 Q 1 5 4 7" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}
      {pose === 'smug' && (
        <g>
          <path d="M -7 -3 Q -4.5 -5 -2 -3" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M 2 -3 Q 4.5 -5 7 -3" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M -5 5 Q 1 9 6 3" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      {pose === 'dizzy' && (
        <g>
          <path d="M -7 -4 L -3 0 M -3 -4 L -7 0" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M 3 -4 L 7 0 M 7 -4 L 3 0" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M -5 6 Q -2 4 0 6 Q 2 8 5 6" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}
      {pose === 'panic' && (
        <g>
          <circle cx="-5" cy="-2" r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <circle cx="5" cy="-2" r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <circle cx="-5" cy="-2" r="1" fill={INK} />
          <circle cx="5" cy="-2" r="1" fill={INK} />
          <ellipse cx="0" cy="6" rx="3.5" ry="4" fill="#FCA5A5" stroke={INK} strokeWidth="1.6" />
        </g>
      )}
      {pose === 'crying' && (
        <g>
          <path d="M -7 -2 L -3 0 L -7 2" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M 7 -2 L 3 0 L 7 2" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M -5 3 L -6 11" stroke="#38BDF8" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 5 3 L 6 11" stroke="#38BDF8" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M -4 7 Q 0 4 4 7" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}
      {sweat && (
        <path
          d="M 15 -9 Q 19.5 -3.5 15 1 Q 10.5 -3.5 15 -9 Z"
          fill="#38BDF8"
          stroke={INK}
          strokeWidth="1.3"
        />
      )}
      <line x1="0" y1={headR} x2="0" y2="33" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <line x1="0" y1="19" x2={armL[0]} y2={armL[1]} stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <line x1="0" y1="19" x2={armR[0]} y2={armR[1]} stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <circle cx={armL[0]} cy={armL[1]} r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <circle cx={armR[0]} cy={armR[1]} r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <line x1="0" y1="33" x2={legL[0]} y2={legL[1]} stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <line x1="0" y1="33" x2={legR[0]} y2={legR[1]} stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <ellipse cx={legL[0] - 1.5} cy={legL[1] + 1.5} rx="5.2" ry="3" fill={shoeColor} stroke={INK} strokeWidth="1.4" />
      <ellipse cx={legR[0] + 1.5} cy={legR[1] + 1.5} rx="5.2" ry="3" fill={shoeColor} stroke={INK} strokeWidth="1.4" />
    </g>
  );
};

const Frac: React.FC<{
  x: number;
  y: number;
  num: string;
  den: string;
  color?: string;
  denColor?: string;
  size?: number;
  barWidth?: number;
}> = ({
  x,
  y,
  num,
  den,
  color = INK,
  denColor = color,
  size = 13,
  barWidth = 22,
}) => (
  <g transform={`translate(${x}, ${y})`}>
    <text x="0" y={-size * 0.34} textAnchor="middle" className="font-mono-num font-bold" fontSize={size} fill={color}>
      {num}
    </text>
    <line x1={-barWidth / 2} y1="0" x2={barWidth / 2} y2="0" stroke={INK} strokeWidth="2" strokeLinecap="round" />
    <text x="0" y={size * 0.96} textAnchor="middle" className="font-mono-num font-bold" fontSize={size} fill={denColor}>
      {den}
    </text>
  </g>
);

// ============================================================================
// [4-1-3 바이블 통일] 6-1-3 소수의 나눗셈 — 세로셈 + 제이맨 생각 말풍선 + 대형 확인 바
// ============================================================================
type DecDivStageTone = 'blue' | 'emerald' | 'gold' | 'hazard';

interface DecDivRoundRow {
  leftColIdx: 0 | 1 | 2 | 3;
  rightColIdx: 0 | 1 | 2 | 3;
  bringDigit?: string;
  bringIsOrangeBrick?: boolean;
  prodDigits: string[];
  remDigit?: string;
  remColIdx?: 0 | 1 | 2 | 3;
}

interface DecDivJollaSpec {
  variant?: HeroJManVariant;
  pose?: StickPose;
  sweat?: boolean;
  flip?: boolean;
  armL?: [number, number];
  armR?: [number, number];
  x?: number;
  y?: number;
  scale?: number;
}

// Compact left-aligned 4-column grid [십(0), 일(1), .1(2), .01(3)]
// Leaves x=166..234 completely clear for JManThoughtBubble (exact 4-1-3 Bible coordinates!)
const DECDIV_COL_X = [48, 77, 106, 135] as const;
const DECDIV_COL_STEP = 29;
const DECDIV_DOT_X = (DECDIV_COL_X[1] + DECDIV_COL_X[2]) / 2; // 91.5

const DECDIV_STAGE_PALETTE: Record<
  DecDivStageTone,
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
    railStroke: 'rgba(255, 255, 255, 0.55)',
    activeFill: BLUE_INK,
    barStroke: BLUE_INK,
    barText: '#1E40AF',
  },
  emerald: {
    skyBg: '#BAE6FD',
    rayFill: '#E0F2FE',
    hillBack: '#86EFAC',
    hillFront: '#4ADE80',
    railStroke: 'rgba(255, 255, 255, 0.55)',
    activeFill: '#059669',
    barStroke: '#059669',
    barText: '#065F46',
  },
  gold: {
    skyBg: '#BAE6FD',
    rayFill: '#E0F2FE',
    hillBack: '#86EFAC',
    hillFront: '#4ADE80',
    railStroke: 'rgba(255, 255, 255, 0.55)',
    activeFill: '#D97706',
    barStroke: '#D97706',
    barText: '#92400E',
  },
  hazard: {
    skyBg: '#FFF7ED',
    rayFill: '#FFEDD5',
    hillBack: '#FED7AA',
    hillFront: '#FDBA74',
    railStroke: 'rgba(234, 88, 12, 0.17)',
    activeFill: ORANGE,
    barStroke: ORANGE,
    barText: '#9A3412',
  },
};

const DecDivJManThoughtBubble: React.FC<{
  bwMode: boolean;
  strokeColor: string;
  x?: number;
  y?: number;
  w?: number;
  h?: number;
  dotX?: number;
  children: React.ReactNode;
}> = ({ bwMode, strokeColor, x = 166, y = 38, w = 68, h = 74, dotX = 202, children }) => {
  const stroke = bwMode ? INK : strokeColor;
  return (
    <g>
      <rect
        x={x + 1.5}
        y={y + 1.5}
        width={w}
        height={h}
        rx="11"
        fill={bwMode ? '#E2E8F0' : 'rgba(15, 23, 42, 0.14)'}
      />
      <rect x={x} y={y} width={w} height={h} rx="11" fill="#FFFFFF" stroke={stroke} strokeWidth="1.9" />
      <circle cx={dotX - 2} cy={y + h + 6.5} r="4" fill="#FFFFFF" stroke={stroke} strokeWidth="1.6" />
      <circle cx={dotX} cy={y + h + 14.5} r="2.5" fill="#FFFFFF" stroke={stroke} strokeWidth="1.5" />
      {children}
    </g>
  );
};

const DecDivVideoFinalCapture: React.FC<{
  inkMode: PrintInkMode;
  tone: DecDivStageTone;
  hasTensCol?: boolean;
  hasHunCol?: boolean;
  divisor: number;
  dividendCols: (string | null)[]; // [십(0), 일(1), .1(2), .01(3)]
  hiddenDividendZeroCols?: number[];
  quotientCols: (string | null)[];
  highlightZeroQCol?: { colIdx: number; color: 'orange' | 'red' };
  rounds: DecDivRoundRow[];
  rightPanel?: React.ReactNode;
  verifyBar: { label?: string; expr: string; accent?: string };
  jollaman: DecDivJollaSpec;
}> = ({
  inkMode,
  tone,
  hasTensCol = false,
  hasHunCol = true,
  divisor,
  dividendCols,
  hiddenDividendZeroCols = [],
  quotientCols,
  highlightZeroQCol,
  rounds,
  rightPanel,
  verifyBar,
  jollaman,
}) => {
  const lightMode = inkMode !== 'full';
  const bwMode = inkMode === 'bw_worksheet';
  const palette = DECDIV_STAGE_PALETTE[tone];
  const isThreeSteps = rounds.length >= 3;

  const qY = isThreeSteps ? 33 : 39;
  const roofY = isThreeSteps ? 37 : 44;
  const divY = isThreeSteps ? 54 : 64;
  const slots = isThreeSteps
    ? [
        { prodY: 73, lineY: 77, remY: 95 },
        { prodY: 112, lineY: 116, remY: 134 },
        { prodY: 151, lineY: 155, remY: 174 },
      ]
    : [
        { prodY: 86, lineY: 93, remY: 119 },
        { prodY: 145, lineY: 152, remY: 176 },
      ];

  const divX = hasTensCol ? 19 : 43;
  const bracketLeftX = hasTensCol ? 33 : 59;
  const bracketRightX = hasHunCol ? 152 : 126;
  const activeFill = bwMode ? INK : palette.activeFill;
  const hillTop = 182;

  return (
    <svg viewBox="0 0 240 230" className="w-full h-full">
      <rect x="0" y="0" width="240" height="230" fill={lightMode ? '#FFFFFF' : palette.skyBg} />

      {/* Studio Sky Rays */}
      <g opacity={lightMode ? '0.5' : '0.68'}>
        <polygon points="120,104 0,0 44,0" fill={lightMode ? '#F8FAFC' : palette.rayFill} />
        <polygon points="120,104 88,0 144,0" fill={lightMode ? '#F8FAFC' : palette.rayFill} />
        <polygon points="120,104 190,0 240,0 240,34" fill={lightMode ? '#F8FAFC' : palette.rayFill} />
        <polygon points="120,104 240,68 240,122" fill={lightMode ? '#F8FAFC' : palette.rayFill} />
        <polygon points="120,104 0,68 0,122" fill={lightMode ? '#F8FAFC' : palette.rayFill} />
      </g>

      {/* Rolling Hill */}
      <path
        d={`M 0 ${hillTop} Q 72 ${hillTop - 7} 145 ${hillTop - 1} T 240 ${hillTop - 4} L 240 230 L 0 230 Z`}
        fill={lightMode ? '#F1F5F9' : palette.hillBack}
      />
      <path
        d={`M 0 ${hillTop + 10} Q 110 ${hillTop + 5} 240 ${hillTop + 9} L 240 230 L 0 230 Z`}
        fill={lightMode ? '#E2E8F0' : palette.hillFront}
      />

      {/* Place-Value Rails (십, 일, .1, .01) */}
      {(['십', '일', '.1', '.01'] as const).map((label, idx) => {
        if (idx === 0 && !hasTensCol) return null;
        if (idx === 3 && !hasHunCol) return null;
        const isLastCol = idx === (hasHunCol ? 3 : 2);
        return (
          <g key={`ddv-rail-${label}`}>
            <line
              x1={DECDIV_COL_X[idx]}
              y1="19"
              x2={DECDIV_COL_X[idx]}
              y2={hillTop + 8}
              stroke={lightMode ? '#CBD5E1' : palette.railStroke}
              strokeWidth="1.05"
              strokeDasharray="3 3"
            />
            <text
              x={DECDIV_COL_X[idx]}
              y="12"
              textAnchor="middle"
              className="font-game"
              fontSize="8.2"
              fill={bwMode ? INK : isLastCol ? activeFill : '#334155'}
            >
              {label}
            </text>
          </g>
        );
      })}

      {/* Vertical Decimal Dot Align Rail */}
      <line
        x1={DECDIV_DOT_X}
        y1={qY + 2}
        x2={DECDIV_DOT_X}
        y2={divY + 2}
        stroke={bwMode ? INK : RED_WARN}
        strokeWidth="1.4"
        strokeDasharray="2.5 2"
      />
      <circle cx={DECDIV_DOT_X} cy={divY - 1.5} r="2.6" fill={bwMode ? INK : RED_WARN} stroke="#FFFFFF" strokeWidth="0.9" />
      <circle cx={DECDIV_DOT_X} cy={qY - 1.5} r="2.7" fill={bwMode ? INK : RED_WARN} stroke="#FFFFFF" strokeWidth="0.9" />

      {/* Division Bracket ')' & Roof */}
      <path
        d={`M ${bracketLeftX - 5} ${roofY + 25} Q ${bracketLeftX + 7} ${roofY + 11} ${bracketLeftX + 1} ${roofY} L ${bracketRightX} ${roofY}`}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="4.6"
        strokeLinecap="round"
      />
      <path
        d={`M ${bracketLeftX - 5} ${roofY + 25} Q ${bracketLeftX + 7} ${roofY + 11} ${bracketLeftX + 1} ${roofY} L ${bracketRightX} ${roofY}`}
        fill="none"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Divisor (no '단' suffix, matching 4-1-3 Bible) */}
      <text
        x={divX}
        y={divY}
        textAnchor="middle"
        className="font-mono-num font-bold"
        fontSize={isThreeSteps ? 19 : 21}
        fill={activeFill}
        stroke="#FFFFFF"
        strokeWidth="3.2"
        paintOrder="stroke"
      >
        {divisor}
      </text>

      {/* Dividend Digits (including glowing orange hidden 0 bricks) */}
      {dividendCols.map((d, idx) => {
        if (d === null) return null;
        if (hiddenDividendZeroCols.includes(idx)) {
          return (
            <g key={`ddv-dd-${idx}`} transform={`translate(${DECDIV_COL_X[idx]}, ${divY - 6.5})`}>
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
            key={`ddv-dd-${idx}`}
            x={DECDIV_COL_X[idx]}
            y={divY}
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize={isThreeSteps ? 19 : 21}
            fill={INK}
            stroke="#FFFFFF"
            strokeWidth="3.2"
            paintOrder="stroke"
          >
            {d}
          </text>
        );
      })}

      {/* Completed Quotient Digits */}
      {quotientCols.map((d, idx) => {
        if (d === null) return null;
        if (highlightZeroQCol && highlightZeroQCol.colIdx === idx) {
          const isRed = highlightZeroQCol.color === 'red';
          const boxFill = bwMode ? '#FFFFFF' : isRed ? '#FEE2E2' : '#FFEDD5';
          const boxStroke = bwMode ? INK : isRed ? RED_WARN : ORANGE;
          return (
            <g key={`ddv-q-${idx}`} transform={`translate(${DECDIV_COL_X[idx]}, ${qY - 6.5})`}>
              <rect x="-9" y="-9" width="18" height="18" rx="3" fill={boxFill} stroke={boxStroke} strokeWidth="1.7" />
              <text x="0" y="6" textAnchor="middle" className="font-mono-num font-bold" fontSize="15.5" fill={boxStroke}>
                {d}
              </text>
            </g>
          );
        }
        const isLastQ = idx === quotientCols.length - 1 || quotientCols[idx + 1] === null;
        return (
          <text
            key={`ddv-q-${idx}`}
            x={DECDIV_COL_X[idx]}
            y={qY}
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize={isThreeSteps ? 19 : 21}
            fill={isLastQ ? activeFill : INK}
            stroke="#FFFFFF"
            strokeWidth="3.2"
            paintOrder="stroke"
          >
            {d}
          </text>
        );
      })}

      {/* Subtraction Rounds + Yellow Minus Circles + Final 0 */}
      {rounds.map((r, rIdx) => {
        const isLast = rIdx === rounds.length - 1;
        const slot = slots[Math.min(slots.length - 1, rIdx)];
        const prevSlot = rIdx > 0 ? slots[rIdx - 1] : null;
        const minusX = DECDIV_COL_X[r.leftColIdx] - 15;
        const barLeft = minusX - 9;
        const barRight = bracketRightX;
        const roundFill = isLast ? activeFill : INK;

        return (
          <g key={`ddv-round-${rIdx}`}>
            {rIdx > 0 && prevSlot && r.bringDigit !== undefined && (
              <text
                x={DECDIV_COL_X[r.rightColIdx]}
                y={prevSlot.remY}
                textAnchor="middle"
                className="font-mono-num font-bold"
                fontSize={isThreeSteps ? 17 : 18.5}
                fill={r.bringIsOrangeBrick && !bwMode ? ORANGE : roundFill}
                stroke="#FFFFFF"
                strokeWidth="3"
                paintOrder="stroke"
              >
                {r.bringDigit}
              </text>
            )}

            <circle
              cx={minusX - 3}
              cy={slot.prodY - 5.5}
              r="7"
              fill={bwMode ? '#FFFFFF' : 'rgba(250, 204, 21, 0.34)'}
              stroke={bwMode ? INK : GOLD_SUM}
              strokeWidth="1.4"
            />
            <text
              x={minusX}
              y={slot.prodY - 1}
              textAnchor="end"
              className="font-mono-num font-bold"
              fontSize="14"
              fill={bwMode ? INK : '#FDE047'}
              stroke={INK}
              strokeWidth="2.1"
              paintOrder="stroke"
            >
              −
            </text>

            {r.prodDigits.map((ch, pIdx) => {
              const offsetCols = r.prodDigits.length - 1 - pIdx;
              return (
                <text
                  key={`ddv-p-${rIdx}-${pIdx}`}
                  x={DECDIV_COL_X[r.rightColIdx] - offsetCols * DECDIV_COL_STEP}
                  y={slot.prodY}
                  textAnchor="middle"
                  className="font-mono-num font-bold"
                  fontSize={isThreeSteps ? 17 : 18.5}
                  fill={roundFill}
                  stroke="#FFFFFF"
                  strokeWidth="3"
                  paintOrder="stroke"
                >
                  {ch}
                </text>
              );
            })}

            <line x1={barLeft} y1={slot.lineY} x2={barRight} y2={slot.lineY} stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
            <line x1={barLeft} y1={slot.lineY} x2={barRight} y2={slot.lineY} stroke={INK} strokeWidth="1.9" strokeLinecap="round" />

            {r.remDigit !== undefined && (
              <text
                x={DECDIV_COL_X[r.remColIdx ?? r.rightColIdx]}
                y={slot.remY}
                textAnchor="middle"
                className="font-mono-num font-bold"
                fontSize={isThreeSteps ? 17 : 18.5}
                fill={isLast ? activeFill : INK}
                stroke="#FFFFFF"
                strokeWidth="3"
                paintOrder="stroke"
              >
                {r.remDigit}
              </text>
            )}
          </g>
        );
      })}

      {/* Right-Side J-man Thought Bubble + Leader Lines */}
      {rightPanel}

      {/* Right-Side J-man / HeroJMan */}
      {(() => {
        const jx = jollaman.x ?? 205;
        const jy = jollaman.y ?? 144;
        return jollaman.variant ? (
          <HeroJMan
            variant={jollaman.variant}
            x={jx}
            y={jy}
            scale={jollaman.scale ?? 0.6}
            flip={jollaman.flip}
            bwMode={bwMode}
          />
        ) : (
          <Stickman
            x={jx}
            y={jy}
            scale={jollaman.scale ?? 0.6}
            pose={jollaman.pose ?? 'sunglasses'}
            sweat={jollaman.sweat}
            armL={jollaman.armL}
            armR={jollaman.armR}
          />
        );
      })()}

      {/* Large Bottom Verification Bar (4-1-3 Bible standard) */}
      <g transform="translate(8, 191)">
        <rect x="1.5" y="1.5" width="224" height="31" rx="5" fill={lightMode ? '#CBD5E1' : INK} />
        <rect
          x="0"
          y="0"
          width="224"
          height="31"
          rx="5"
          fill="#FFFFFF"
          stroke={bwMode ? INK : verifyBar.accent ?? palette.barStroke}
          strokeWidth="2.2"
        />
        <rect
          x="7"
          y="5.5"
          width="36"
          height="20"
          rx="4"
          fill={bwMode ? '#FFFFFF' : '#FEF3C7'}
          stroke={bwMode ? INK : verifyBar.accent ?? '#D97706'}
          strokeWidth="1.6"
        />
        <text
          x="25"
          y="19.5"
          textAnchor="middle"
          className="font-game"
          fontSize="10.8"
          fill={bwMode ? INK : '#B45309'}
        >
          {verifyBar.label ?? '확인'}
        </text>
        <text
          x="133"
          y="20"
          textAnchor="middle"
          className="font-mono-num font-bold"
          fontSize={verifyBar.expr.length > 16 ? '11.6' : verifyBar.expr.length > 12 ? '12.6' : '14'}
          fill={bwMode ? INK : palette.barText}
        >
          {verifyBar.expr}
        </text>
      </g>
    </svg>
  );
};

export const DecDiv6_1ComicScene: React.FC<DecDiv6_1ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const bwMode = inkMode === 'bw_worksheet';
  const softBg = (fullColor: string) => (isInkSaving ? '#FFFFFF' : fullColor);

  switch (sceneType) {
    /* 00: 도감 설명서 */
    case 'decdiv6_1_guide': {
      const lightMode = inkMode !== 'full';
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        {
          color: '#2563EB',
          tag: '원리·기본',
          rank: '★ N',
          desc: '분수·1/10·점올림·어림 (4장)',
        },
        {
          color: '#059669',
          tag: '필살',
          rank: '★★ R',
          desc: '0.몫 · 몫 크기 비교 (2장)',
        },
        {
          color: '#D97706',
          tag: '핵심',
          rank: '★★★ SR',
          desc: '숨은 0 · 자연수÷자연수 (2장)',
        },
        {
          color: '#EA580C',
          tag: '함정·도전',
          rank: '★★★ SR',
          desc: '가운데 0 함정 · 문장제 (2장)',
        },
        {
          color: '#0F172A',
          tag: '보스·칭찬',
          rank: '★★★★ SSR',
          desc: '최종보스 · 완주보상 (2장)',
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
          <text x="120" y="71" textAnchor="middle" className="font-game" fontSize="9.6" fill={INK}>
            순서: 1~8차시(원리·함정·어림) → 보스·칭찬
          </text>

          {/* 2. Role & Rarity Table */}
          <rect x="12" y="94" width="220" height="128" rx="2" fill={guideShadow} />
          <rect x="10" y="92" width="220" height="128" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="20" y="109" className="font-game" fontSize="10.2" fill={INK}>
            역할 &amp; 희귀도 피라미드 (표지 1 + 12장)
          </text>
          {legend.map((row, idx) => {
            const ry = 128 + idx * 19.5;
            return (
              <g key={row.tag}>
                <rect x="16" y={ry - 7.5} width="8.5" height="8.5" rx="1" fill={row.color} stroke={INK} strokeWidth="1.3" />
                <text x="28" y={ry} className="font-game" fontSize="8.2" fill={row.color}>
                  {row.tag}
                </text>
                <text x="72" y={ry} className="font-mono-num font-bold" fontSize="7.2" fill={INK}>
                  {row.rank}
                </text>
                <text x="124" y={ry} className="font-body font-bold" fontSize="7.9" fill="#475569">
                  {row.desc}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    case 'decdiv6_1_prereq_div_frac': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <rect x="14" y="44" width="212" height="90" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="94" textAnchor="middle" className="font-game" fontSize="13" fill="#1D4ED8">
            소수 = 분모 10·100 분수!
          </text>
        </svg>
      );
    }

    /* 01: [원리] 1차시 · 분수의 나눗셈으로 소수 ÷ 자연수 (6.8 ÷ 2 = 3.4) */
    case 'decdiv6_1_frac_method': {
      const blueC = bwMode ? INK : BLUE_INK;
      const blueDark = bwMode ? INK : '#1E40AF';
      const redC = bwMode ? INK : RED_WARN;
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#BAE6FD')} />
          <g opacity={isInkSaving ? '0.45' : '0.68'}>
            <polygon points="120,104 0,0 44,0" fill={softBg('#E0F2FE')} />
            <polygon points="120,104 88,0 144,0" fill={softBg('#E0F2FE')} />
            <polygon points="120,104 190,0 240,0 240,34" fill={softBg('#E0F2FE')} />
          </g>
          <path d="M 0 182 Q 72 175 145 181 T 240 178 L 240 230 L 0 230 Z" fill={softBg('#86EFAC')} />
          <path d="M 0 192 Q 110 187 240 191 L 240 230 L 0 230 Z" fill={softBg('#4ADE80')} />

          {/* Main Textbook Conversion Box */}
          <rect x="11" y="13" width="220" height="96" rx="6" fill={isInkSaving ? '#CBD5E1' : '#93C5FD'} />
          <rect x="9" y="11" width="220" height="96" rx="6" fill="#FFFFFF" stroke={blueC} strokeWidth="2" />

          <text x="52" y="40" textAnchor="middle" className="font-mono-num font-bold" fontSize="15" fill={INK}>
            6.8 ÷ 2 =
          </text>
          <Frac x={108} y={36} num="68" den="10" color={blueC} denColor={blueC} size={13.5} barWidth={26} />
          <text x="142" y="40" textAnchor="middle" className="font-mono-num font-bold" fontSize="15" fill={INK}>
            ÷ 2
          </text>

          <text x="34" y="84" textAnchor="middle" className="font-mono-num font-bold" fontSize="14.5" fill={redC}>
            =
          </text>
          <Frac x={70} y={80} num="68÷2" den="10" color={redC} denColor={blueC} size={12.5} barWidth={40} />
          <text x="106" y="84" textAnchor="middle" className="font-mono-num font-bold" fontSize="14.5" fill={INK}>
            =
          </text>
          <Frac x={134} y={80} num="34" den="10" color={bwMode ? INK : '#059669'} denColor={blueC} size={13.5} barWidth={26} />
          <text x="182" y="85" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill={bwMode ? INK : '#059669'}>
            = 3.4
          </text>

          {/* Lower tip box + Hero J-man */}
          <rect x="11" y="118" width="164" height="62" rx="6" fill={isInkSaving ? '#CBD5E1' : INK} />
          <rect x="9" y="116" width="164" height="62" rx="6" fill="#FFFFFF" stroke={blueC} strokeWidth="2" />
          <text x="91" y="137" textAnchor="middle" className="font-game" fontSize="10.2" fill={blueDark}>
            분자가 안 나눠떨어지면?
          </text>
          <rect x="29" y="146" width="124" height="22" rx="4" fill={bwMode ? '#FFFFFF' : '#DBEAFE'} stroke={blueC} strokeWidth="1.3" />
          <text x="91" y="160.5" textAnchor="middle" className="font-game" fontSize="9.8" fill={redC}>
            분모 100으로 키워 나누기!
          </text>

          <HeroJMan variant="super_stand" x={205} y={142} scale={0.58} bwMode={bwMode} />

          {/* Bottom Principle Bar */}
          <g transform="translate(8, 191)">
            <rect x="1.5" y="1.5" width="224" height="31" rx="5" fill={isInkSaving ? '#CBD5E1' : INK} />
            <rect x="0" y="0" width="224" height="31" rx="5" fill="#FFFFFF" stroke={blueC} strokeWidth="2.2" />
            <rect x="7" y="5.5" width="36" height="20" rx="4" fill={bwMode ? '#FFFFFF' : '#DBEAFE'} stroke={blueC} strokeWidth="1.5" />
            <text x="25" y="19.5" textAnchor="middle" className="font-game" fontSize="10.5" fill={blueDark}>
              원리
            </text>
            <text x="133" y="20" textAnchor="middle" className="font-game" fontSize="11.2" fill={blueDark}>
              분모 10·100 분수로 고쳐 분자만 ÷!
            </text>
          </g>
        </svg>
      );
    }

    /* 02: [원리] 2차시 · 자연수 나눗셈 1/10 · 1/100 규칙 (366 ÷ 3 → 3.66 ÷ 3) */
    case 'decdiv6_1_nat_shift': {
      const blueC = bwMode ? INK : BLUE_INK;
      const blueDark = bwMode ? INK : '#1E40AF';
      const redC = bwMode ? INK : RED_WARN;
      const emC = bwMode ? INK : '#059669';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#BAE6FD')} />
          <g opacity={isInkSaving ? '0.45' : '0.68'}>
            <polygon points="120,104 0,0 44,0" fill={softBg('#E0F2FE')} />
            <polygon points="120,104 88,0 144,0" fill={softBg('#E0F2FE')} />
            <polygon points="120,104 190,0 240,0 240,34" fill={softBg('#E0F2FE')} />
          </g>
          <path d="M 0 182 Q 72 175 145 181 T 240 178 L 240 230 L 0 230 Z" fill={softBg('#86EFAC')} />
          <path d="M 0 192 Q 110 187 240 191 L 240 230 L 0 230 Z" fill={softBg('#4ADE80')} />

          {/* Main Pattern Table */}
          <rect x="11" y="13" width="220" height="106" rx="6" fill={isInkSaving ? '#CBD5E1' : '#93C5FD'} />
          <rect x="9" y="11" width="220" height="106" rx="6" fill="#FFFFFF" stroke={blueC} strokeWidth="2" />

          <text x="98" y="36" textAnchor="middle" className="font-mono-num font-bold" fontSize="15.5" fill={INK}>
            366 ÷ 3 = <tspan fill={blueC}>122</tspan>
          </text>

          <line x1="20" y1="45" x2="218" y2="45" stroke={bwMode ? '#CBD5E1' : '#DBEAFE'} strokeWidth="1.2" strokeDasharray="3 3" />

          <text x="98" y="69" textAnchor="middle" className="font-mono-num font-bold" fontSize="15.5" fill={emC}>
            36.<tspan fill={redC}>6</tspan> ÷ 3 = 12.<tspan fill={redC}>2</tspan>
          </text>
          <rect x="178" y="51" width="38" height="22" rx="4" fill={bwMode ? '#FFFFFF' : '#D1FAE5'} stroke={emC} strokeWidth="1.4" />
          <text x="197" y="65.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="10.5" fill={emC}>
            1/10
          </text>

          <text x="98" y="101" textAnchor="middle" className="font-mono-num font-bold" fontSize="15.5" fill={bwMode ? INK : ORANGE}>
            3.<tspan fill={redC}>66</tspan> ÷ 3 = 1.<tspan fill={redC}>22</tspan>
          </text>
          <rect x="178" y="83" width="38" height="22" rx="4" fill={bwMode ? '#FFFFFF' : '#FFEDD5'} stroke={bwMode ? INK : ORANGE} strokeWidth="1.4" />
          <text x="197" y="97.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="10.5" fill={bwMode ? INK : ORANGE}>
            1/100
          </text>

          {/* J-man straining to pull decimal dot + speech box */}
          <rect x="11" y="128" width="164" height="52" rx="6" fill={isInkSaving ? '#CBD5E1' : INK} />
          <rect x="9" y="126" width="164" height="52" rx="6" fill="#FFFFFF" stroke={blueC} strokeWidth="2" />
          <text x="91" y="147" textAnchor="middle" className="font-game" fontSize="10.4" fill={blueDark}>
            나누어지는 수 점 왼쪽 1·2칸
          </text>
          <text x="91" y="166" textAnchor="middle" className="font-game" fontSize="10.4" fill={redC}>
            → 몫의 소수점도 똑같이 이동!
          </text>

          <Stickman x={205} y={142} scale={0.62} pose="strain" sweat armL={[-16, 12]} armR={[14, 14]} />

          {/* Bottom Verify Bar */}
          <g transform="translate(8, 191)">
            <rect x="1.5" y="1.5" width="224" height="31" rx="5" fill={isInkSaving ? '#CBD5E1' : INK} />
            <rect x="0" y="0" width="224" height="31" rx="5" fill="#FFFFFF" stroke={blueC} strokeWidth="2.2" />
            <rect x="7" y="5.5" width="36" height="20" rx="4" fill={bwMode ? '#FFFFFF' : '#DBEAFE'} stroke={blueC} strokeWidth="1.5" />
            <text x="25" y="19.5" textAnchor="middle" className="font-game" fontSize="10.5" fill={blueDark}>
              원리
            </text>
            <text x="133" y="20" textAnchor="middle" className="font-mono-num font-bold" fontSize="12.5" fill={blueDark}>
              366÷3=122 → 3.66÷3=1.22
            </text>
          </g>
        </svg>
      );
    }

    /* 03: 3차시 · 세로셈 소수점 그대로 위로 쏙 (25.2 ÷ 4 = 6.3) */
    case 'decdiv6_1_vertical_dot_up': {
      return (
        <DecDivVideoFinalCapture
          inkMode={inkMode}
          tone="blue"
          hasTensCol
          hasHunCol={false}
          divisor={4}
          dividendCols={['2', '5', '2', null]}
          quotientCols={[null, '6', '3', null]}
          rounds={[
            { leftColIdx: 0, rightColIdx: 1, prodDigits: ['2', '4'], remDigit: '1', remColIdx: 1 },
            { leftColIdx: 1, rightColIdx: 2, bringDigit: '2', prodDigits: ['1', '2'], remDigit: '0', remColIdx: 2 },
          ]}
          rightPanel={
            <DecDivJManThoughtBubble bwMode={bwMode} strokeColor={BLUE_INK} x={166} y={38} w={68} h={74} dotX={202}>
              <text x="200" y="56" textAnchor="middle" className="font-game" fontSize="8.8" letterSpacing="-0.55" fill={bwMode ? INK : '#475569'}>
                소수점 위로!
              </text>
              <line x1="171" y1="63" x2="229" y2="63" stroke={bwMode ? '#CBD5E1' : '#DBEAFE'} strokeWidth="1.2" strokeDasharray="2 2" />
              <text x="200" y="80" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.8" letterSpacing="-0.55" fill={bwMode ? INK : '#1E40AF'}>
                4×6=24(남1)
              </text>
              <text x="200" y="100" textAnchor="middle" className="font-game" fontSize="9.5" letterSpacing="-0.55" fill={bwMode ? INK : RED_WARN}>
                63❌→6.3⭕
              </text>
            </DecDivJManThoughtBubble>
          }
          verifyBar={{ expr: '4 × 6.3 = 25.2', accent: BLUE_INK }}
          jollaman={{ variant: 'super_stand', x: 205, y: 144, scale: 0.6 }}
        />
      );
    }

    /* 04: 4차시 · 몫이 1보다 작은 소수 (1.32 ÷ 4 = 0.33) */
    case 'decdiv6_1_lt1_quotient': {
      return (
        <DecDivVideoFinalCapture
          inkMode={inkMode}
          tone="emerald"
          divisor={4}
          dividendCols={[null, '1', '3', '2']}
          quotientCols={[null, '0', '3', '3']}
          highlightZeroQCol={{ colIdx: 1, color: 'orange' }}
          rounds={[
            { leftColIdx: 1, rightColIdx: 2, prodDigits: ['1', '2'], remDigit: '1', remColIdx: 2 },
            { leftColIdx: 2, rightColIdx: 3, bringDigit: '2', prodDigits: ['1', '2'], remDigit: '0', remColIdx: 3 },
          ]}
          rightPanel={
            <DecDivJManThoughtBubble bwMode={bwMode} strokeColor="#059669" x={166} y={48} w={68} h={64} dotX={202}>
              <text x="200" y="70" textAnchor="middle" className="font-mono-num font-bold" fontSize="10.2" letterSpacing="-0.55" fill={bwMode ? INK : '#047857'}>
                1&lt;4 → 0.!
              </text>
              <line x1="171" y1="79" x2="229" y2="79" stroke={bwMode ? '#CBD5E1' : '#D1FAE5'} strokeWidth="1.2" strokeDasharray="2 2" />
              <text x="200" y="98" textAnchor="middle" className="font-game" fontSize="9.4" letterSpacing="-0.6" fill={bwMode ? INK : RED_WARN}>
                3.3❌→0.33⭕
              </text>
            </DecDivJManThoughtBubble>
          }
          verifyBar={{ expr: '4 × 0.33 = 1.32', accent: '#059669' }}
          jollaman={{ variant: 'strange_shield', x: 205, y: 144, scale: 0.58 }}
        />
      );
    }

    /* 05: [함정] 5차시 · 6.24 ÷ 3 = 2.08 (가운데 0 사수) */
    case 'decdiv6_1_middle_zero': {
      return (
        <DecDivVideoFinalCapture
          inkMode={inkMode}
          tone="hazard"
          divisor={3}
          dividendCols={[null, '6', '2', '4']}
          quotientCols={[null, '2', '0', '8']}
          highlightZeroQCol={{ colIdx: 2, color: 'red' }}
          rounds={[
            { leftColIdx: 1, rightColIdx: 1, prodDigits: ['6'] },
            { leftColIdx: 2, rightColIdx: 3, bringDigit: '4', prodDigits: ['2', '4'], remDigit: '0', remColIdx: 3 },
          ]}
          rightPanel={
            <DecDivJManThoughtBubble bwMode={bwMode} strokeColor={ORANGE} x={166} y={48} w={68} h={64} dotX={202}>
              <text x="200" y="70" textAnchor="middle" className="font-mono-num font-bold" fontSize="10.2" letterSpacing="-0.55" fill={bwMode ? INK : RED_WARN}>
                2&lt;3 → 0!
              </text>
              <line x1="171" y1="79" x2="229" y2="79" stroke={bwMode ? '#CBD5E1' : '#FED7AA'} strokeWidth="1.2" strokeDasharray="2 2" />
              <text x="200" y="98" textAnchor="middle" className="font-game" fontSize="9.4" letterSpacing="-0.6" fill={bwMode ? INK : '#B45309'}>
                2.8❌→2.08⭕
              </text>
            </DecDivJManThoughtBubble>
          }
          verifyBar={{ expr: '3 × 2.08 = 6.24', accent: ORANGE }}
          jollaman={{ variant: 'strange_dual', x: 205, y: 144, scale: 0.58 }}
        />
      );
    }

    /* 06: 6차시 · 숨은 0 내려 끝까지 (8.6 ÷ 4 = 2.15) */
    case 'decdiv6_1_append_zero': {
      return (
        <DecDivVideoFinalCapture
          inkMode={inkMode}
          tone="gold"
          divisor={4}
          dividendCols={[null, '8', '6', '0']}
          hiddenDividendZeroCols={[3]}
          quotientCols={[null, '2', '1', '5']}
          rounds={[
            { leftColIdx: 1, rightColIdx: 1, prodDigits: ['8'] },
            { leftColIdx: 2, rightColIdx: 2, bringDigit: '6', prodDigits: ['4'], remDigit: '2', remColIdx: 2 },
            { leftColIdx: 2, rightColIdx: 3, bringDigit: '0', bringIsOrangeBrick: true, prodDigits: ['2', '0'], remDigit: '0', remColIdx: 3 },
          ]}
          rightPanel={
            <g>
              <polyline
                points="146,151 158,151 158,95 166,95"
                fill="none"
                stroke={bwMode ? INK : '#D97706'}
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="146" cy="151" r="2.1" fill={bwMode ? INK : '#D97706'} />
              <DecDivJManThoughtBubble bwMode={bwMode} strokeColor="#D97706" x={166} y={48} w={68} h={64} dotX={202}>
                <text x="200" y="70" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.8" letterSpacing="-0.6" fill={bwMode ? INK : '#B45309'}>
                  8.6→8.60!
                </text>
                <line x1="171" y1="79" x2="229" y2="79" stroke={bwMode ? '#CBD5E1' : '#FDE68A'} strokeWidth="1.2" strokeDasharray="2 2" />
                <text x="200" y="98" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.8" letterSpacing="-0.55" fill={bwMode ? INK : '#059669'}>
                  4×5=20 ⭕
                </text>
              </DecDivJManThoughtBubble>
            </g>
          }
          verifyBar={{ expr: '4 × 2.15 = 8.6', accent: '#D97706' }}
          jollaman={{ variant: 'super_fly', flip: true, x: 205, y: 144, scale: 0.58 }}
        />
      );
    }

    /* 07: 7차시 · (자연수) ÷ (자연수) 소수 몫 (3 ÷ 4 = 0.75) */
    case 'decdiv6_1_nat_div_nat': {
      return (
        <DecDivVideoFinalCapture
          inkMode={inkMode}
          tone="gold"
          divisor={4}
          dividendCols={[null, '3', '0', '0']}
          hiddenDividendZeroCols={[2, 3]}
          quotientCols={[null, '0', '7', '5']}
          highlightZeroQCol={{ colIdx: 1, color: 'orange' }}
          rounds={[
            { leftColIdx: 1, rightColIdx: 2, prodDigits: ['2', '8'], remDigit: '2', remColIdx: 2 },
            { leftColIdx: 2, rightColIdx: 3, bringDigit: '0', bringIsOrangeBrick: true, prodDigits: ['2', '0'], remDigit: '0', remColIdx: 3 },
          ]}
          rightPanel={
            <DecDivJManThoughtBubble bwMode={bwMode} strokeColor="#D97706" x={166} y={48} w={68} h={64} dotX={202}>
              <text x="200" y="70" textAnchor="middle" className="font-mono-num font-bold" fontSize="10.2" letterSpacing="-0.55" fill={bwMode ? INK : '#B45309'}>
                3→3.00!
              </text>
              <line x1="171" y1="79" x2="229" y2="79" stroke={bwMode ? '#CBD5E1' : '#FDE68A'} strokeWidth="1.2" strokeDasharray="2 2" />
              <text x="200" y="98" textAnchor="middle" className="font-game" fontSize="9.2" letterSpacing="-0.6" fill={bwMode ? INK : RED_WARN}>
                7.5❌→0.75⭕
              </text>
            </DecDivJManThoughtBubble>
          }
          verifyBar={{ expr: '4 × 0.75 = 3', accent: '#D97706' }}
          jollaman={{ variant: 'iron_fly', x: 205, y: 144, scale: 0.58 }}
        />
      );
    }

    /* 08: 8차시 · 몫 어림으로 소수점 위치 확인 (15.6 ÷ 3 = 5.2) */
    case 'decdiv6_1_estimate_dot': {
      return (
        <DecDivVideoFinalCapture
          inkMode={inkMode}
          tone="blue"
          hasTensCol
          hasHunCol={false}
          divisor={3}
          dividendCols={['1', '5', '6', null]}
          quotientCols={[null, '5', '2', null]}
          rounds={[
            { leftColIdx: 0, rightColIdx: 1, prodDigits: ['1', '5'] },
            { leftColIdx: 2, rightColIdx: 2, bringDigit: '6', prodDigits: ['6'], remDigit: '0', remColIdx: 2 },
          ]}
          rightPanel={
            <DecDivJManThoughtBubble bwMode={bwMode} strokeColor={BLUE_INK} x={166} y={38} w={68} h={74} dotX={202}>
              <text x="200" y="56" textAnchor="middle" className="font-game" fontSize="8.8" letterSpacing="-0.55" fill={bwMode ? INK : '#1E40AF'}>
                어림 15÷3=5
              </text>
              <line x1="171" y1="63" x2="229" y2="63" stroke={bwMode ? '#CBD5E1' : '#DBEAFE'} strokeWidth="1.2" strokeDasharray="2 2" />
              <text x="200" y="80" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.4" letterSpacing="-0.6" fill={bwMode ? INK : RED_WARN}>
                52❌ · 0.52❌
              </text>
              <text x="200" y="100" textAnchor="middle" className="font-game" fontSize="10.2" letterSpacing="-0.45" fill={bwMode ? INK : '#059669'}>
                5.2 ⭕!
              </text>
            </DecDivJManThoughtBubble>
          }
          verifyBar={{ expr: '3 × 5.2 = 15.6 (≈5)', accent: BLUE_INK }}
          jollaman={{ pose: 'hero', x: 205, y: 144, scale: 0.6 }}
        />
      );
    }

    /* 09: 실전 · 몫 크기 비교 (12.6 ÷ 2 vs 12.6 ÷ 3) */
    case 'decdiv6_1_compare_size': {
      const emC = bwMode ? INK : '#059669';
      const emDark = bwMode ? INK : '#065F46';
      const redC = bwMode ? INK : RED_WARN;
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#BAE6FD')} />
          <g opacity={isInkSaving ? '0.45' : '0.68'}>
            <polygon points="120,104 0,0 44,0" fill={softBg('#E0F2FE')} />
            <polygon points="120,104 88,0 144,0" fill={softBg('#E0F2FE')} />
            <polygon points="120,104 190,0 240,0 240,34" fill={softBg('#E0F2FE')} />
          </g>
          <path d="M 0 182 Q 72 175 145 181 T 240 178 L 240 230 L 0 230 Z" fill={softBg('#86EFAC')} />
          <path d="M 0 192 Q 110 187 240 191 L 240 230 L 0 230 Z" fill={softBg('#4ADE80')} />

          {/* Left Box: 12.6 ÷ 2 */}
          <rect x="12" y="16" width="102" height="162" rx="6" fill={isInkSaving ? '#CBD5E1' : '#A7F3D0'} />
          <rect x="10" y="14" width="102" height="162" rx="6" fill="#FFFFFF" stroke={emC} strokeWidth="2.2" />
          <text x="61" y="38" textAnchor="middle" className="font-mono-num font-bold" fontSize="14.5" fill={INK}>
            12.6 ÷ <tspan fill={bwMode ? INK : BLUE_INK}>2</tspan>
          </text>
          <text x="61" y="64" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill={emC}>
            = 6.3 ↑
          </text>
          <Stickman x={61} y={102} scale={0.76} pose="happy" armL={[-18, -4]} armR={[18, -4]} />
          <text x="61" y="164" textAnchor="middle" className="font-game" fontSize="10" fill={emDark}>
            적게 나누면 크다!
          </text>

          {/* Right Box: 12.6 ÷ 3 */}
          <rect x="130" y="16" width="102" height="162" rx="6" fill={isInkSaving ? '#CBD5E1' : '#FECACA'} />
          <rect x="128" y="14" width="102" height="162" rx="6" fill="#FFFFFF" stroke={redC} strokeWidth="2.2" />
          <text x="179" y="38" textAnchor="middle" className="font-mono-num font-bold" fontSize="14.5" fill={INK}>
            12.6 ÷ <tspan fill={redC}>3</tspan>
          </text>
          <text x="179" y="64" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill={redC}>
            = 4.2 ↓
          </text>
          <Stickman x={179} y={114} scale={0.56} pose="panic" sweat armL={[-12, 22]} armR={[12, 22]} />
          <text x="179" y="164" textAnchor="middle" className="font-game" fontSize="10" fill={redC}>
            많이 나누면 작다!
          </text>

          {/* Bottom Summary Bar */}
          <g transform="translate(8, 191)">
            <rect x="1.5" y="1.5" width="224" height="31" rx="5" fill={isInkSaving ? '#CBD5E1' : INK} />
            <rect x="0" y="0" width="224" height="31" rx="5" fill="#FFFFFF" stroke={emC} strokeWidth="2.2" />
            <rect x="7" y="5.5" width="36" height="20" rx="4" fill={bwMode ? '#FFFFFF' : '#D1FAE5'} stroke={emC} strokeWidth="1.5" />
            <text x="25" y="19.5" textAnchor="middle" className="font-game" fontSize="10.5" fill={emDark}>
              원리
            </text>
            <text x="133" y="20" textAnchor="middle" className="font-game" fontSize="10.8" fill={emDark}>
              나누는 수 ↑ → 몫 ↓ (6.3 &gt; 4.2)
            </text>
          </g>
        </svg>
      );
    }

    /* 10: 응용 · 1명당·1m당 값 문장제 (7.5 ÷ 6 = 1.25) */
    case 'decdiv6_1_word_rate': {
      const vioC = bwMode ? INK : '#7C3AED';
      const vioDark = bwMode ? INK : '#5B21B6';
      const redC = bwMode ? INK : RED_WARN;
      const emC = bwMode ? INK : '#059669';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EDE9FE')} />
          <g opacity={isInkSaving ? '0.45' : '0.68'}>
            <polygon points="120,104 0,0 44,0" fill={softBg('#F5F3FF')} />
            <polygon points="120,104 88,0 144,0" fill={softBg('#F5F3FF')} />
            <polygon points="120,104 190,0 240,0 240,34" fill={softBg('#F5F3FF')} />
          </g>
          <path d="M 0 182 Q 72 175 145 181 T 240 178 L 240 230 L 0 230 Z" fill={softBg('#DDD6FE')} />
          <path d="M 0 192 Q 110 187 240 191 L 240 230 L 0 230 Z" fill={softBg('#C4B5FD')} />

          {/* Problem Box */}
          <rect x="11" y="13" width="220" height="92" rx="6" fill={isInkSaving ? '#CBD5E1' : '#C4B5FD'} />
          <rect x="9" y="11" width="220" height="92" rx="6" fill="#FFFFFF" stroke={vioC} strokeWidth="2" />
          <text x="119" y="34" textAnchor="middle" className="font-game" fontSize="11" fill="#475569">
            “끈 7.5m 를 <tspan fill={redC}>6명</tspan>이 똑같이 나누면?”
          </text>
          <text x="119" y="66" textAnchor="middle" className="font-mono-num font-bold" fontSize="18" fill={INK}>
            7.5 ÷ <tspan fill={redC}>6</tspan> = <tspan fill={emC}>1.25 m</tspan>
          </text>
          <text x="119" y="90" textAnchor="middle" className="font-game" fontSize="10.2" fill={bwMode ? INK : BLUE_INK}>
            기준 수(6명)를 ÷ 뒤로 쏙!
          </text>

          {/* Rule box + J-man dragging ÷6 */}
          <rect x="11" y="116" width="154" height="62" rx="6" fill={isInkSaving ? '#CBD5E1' : INK} />
          <rect x="9" y="114" width="154" height="62" rx="6" fill="#FFFFFF" stroke={vioC} strokeWidth="2" />
          <text x="86" y="138" textAnchor="middle" className="font-game" fontSize="10.2" fill={vioDark}>
            ‘1명당 · 1m당 · 1분당’
          </text>
          <text x="86" y="159" textAnchor="middle" className="font-game" fontSize="10.2" fill={redC}>
            구하려는 단위가 ÷ 뒤로!
          </text>

          <Stickman x={204} y={142} scale={0.62} pose="headband" armL={[-16, 12]} armR={[14, 14]} />
          <circle cx="177" cy="142" r="10" fill={softBg('#FEE2E2')} stroke={redC} strokeWidth="1.8" />
          <text x="177" y="146" textAnchor="middle" className="font-mono-num font-bold" fontSize="10.5" fill={redC}>
            ÷6
          </text>

          {/* Bottom Verify Bar */}
          <g transform="translate(8, 191)">
            <rect x="1.5" y="1.5" width="224" height="31" rx="5" fill={isInkSaving ? '#CBD5E1' : INK} />
            <rect x="0" y="0" width="224" height="31" rx="5" fill="#FFFFFF" stroke={vioC} strokeWidth="2.2" />
            <rect x="7" y="5.5" width="36" height="20" rx="4" fill={bwMode ? '#FFFFFF' : '#FEF3C7'} stroke={bwMode ? INK : '#D97706'} strokeWidth="1.6" />
            <text x="25" y="19.5" textAnchor="middle" className="font-game" fontSize="10.8" fill={bwMode ? INK : '#B45309'}>
              확인
            </text>
            <text x="133" y="20" textAnchor="middle" className="font-mono-num font-bold" fontSize="13.5" fill={vioDark}>
              6 × 1.25 = 7.5 m
            </text>
          </g>
        </svg>
      );
    }

    /* 11: 최종 보스! 소수 나눗셈 2관문 (4-1-3-12 바이블 통일) */
    case 'decdiv6_1_boss': {
      const lightMode = inkMode !== 'full';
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

          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="12.5" fill={bwMode ? INK : lightMode ? '#B45309' : '#FACC15'}>
            최종 보스! 소수 나눗셈 2관문
          </text>

          {/* Left Boss Portal: 가운데0·숨은0 */}
          <g transform="translate(65, 70)">
            <rect x="-52" y="-26" width="106" height="60" rx="3" fill={bossShadow} />
            <rect x="-55" y="-29" width="106" height="60" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-2" y="-12" textAnchor="middle" className="font-game" fontSize="9.6" fill="#EA580C">
              1관문 · 가운데 0
            </text>
            <text x="-2" y="7" textAnchor="middle" className="font-mono-num font-bold" fontSize="13.5" fill={INK}>
              12.18 ÷ 6
            </text>
            <text x="-2" y="23" textAnchor="middle" className="font-game" fontSize="9.8" fill="#2563EB">
              몫 = ?
            </text>
          </g>

          {/* Right Boss Portal: 거꾸로 역산 */}
          <g transform="translate(177, 70)">
            <rect x="-52" y="-26" width="106" height="60" rx="3" fill={bossShadow} />
            <rect x="-55" y="-29" width="106" height="60" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-2" y="-12" textAnchor="middle" className="font-game" fontSize="9.6" fill="#059669">
              2관문 · 거꾸로 역산
            </text>
            <text x="-2" y="7" textAnchor="middle" className="font-mono-num font-bold" fontSize="12.5" fill={INK}>
              □÷4=1.35 → □×4
            </text>
            <text x="-2" y="23" textAnchor="middle" className="font-game" fontSize="9.8" fill="#059669">
              바른 답 = ?
            </text>
          </g>

          {/* Exact Bible Hero Jollaman */}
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

          <text x="144" y="124" textAnchor="middle" className="font-game" fontSize="10.2" fill={bossTextColor}>
            ‘가운데 0 · 역산’ 2문제 도전!
          </text>

          {/* Crisp white podium for 2 blank boxes */}
          <rect x="64" y="136" width="164" height="56" rx="3" fill={bossShadow} />
          <rect x="61" y="133" width="164" height="56" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <g transform="translate(105, 161)">
            <rect x="-32" y="-15" width="64" height="30" rx="3" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2" strokeDasharray="3 2" />
            <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="14" fill="#DC2626">
              ?
            </text>
          </g>
          <g transform="translate(181, 161)">
            <rect x="-32" y="-15" width="64" height="30" rx="3" fill="#ECFDF5" stroke="#059669" strokeWidth="2" strokeDasharray="3 2" />
            <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="14" fill="#059669">
              ?
            </text>
          </g>

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="12" fill={bossTextColor}>
            빈칸 2개 정답을 머릿속으로 외쳐 보자!
          </text>
        </svg>
      );
    }

    case 'decdiv6_1_praise':
    default: {
      const lightMode = inkMode !== 'full';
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
            6학년 1학기 3단원 완주!!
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
            6-1 소수의 나눗셈 13장 완전 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 소수점 사수 챔피언 등극!!
          </text>
        </svg>
      );
    }
  }
};
