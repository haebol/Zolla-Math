import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';
import { HeroJMan, HeroJManVariant } from './HeroJManVariants';

interface DecDiv6_1ComicSceneProps {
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
// [영상] 연동 6-1-3 소수의 나눗셈 카드 전용 — 종료 직전 세로셈 스튜디오 캡처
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
}

const DECDIV_COL_X = [60, 94, 128, 162] as const;
const DECDIV_COL_STEP = 34;
const DECDIV_DOT_X = (DECDIV_COL_X[1] + DECDIV_COL_X[2]) / 2; // 111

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

const DecDivVideoFinalCapture: React.FC<{
  inkMode: PrintInkMode;
  tone: DecDivStageTone;
  hasTensCol?: boolean;
  divisor: number;
  dividendCols: (string | null)[]; // [십(0), 일(1), .1(2), .01(3)]
  hiddenDividendZeroCols?: number[];
  quotientCols: (string | null)[];
  highlightZeroQCol?: { colIdx: number; color: 'orange' | 'red' };
  rounds: DecDivRoundRow[];
  trapBanner?: string;
  jollaman: DecDivJollaSpec;
  tipBar: string;
}> = ({
  inkMode,
  tone,
  hasTensCol = false,
  divisor,
  dividendCols,
  hiddenDividendZeroCols = [],
  quotientCols,
  highlightZeroQCol,
  rounds,
  trapBanner,
  jollaman,
  tipBar,
}) => {
  const lightMode = inkMode !== 'full';
  const bwMode = inkMode === 'bw_worksheet';
  const palette = DECDIV_STAGE_PALETTE[tone];
  const isThreeSteps = rounds.length >= 3;

  const qY = isThreeSteps ? 33 : 40;
  const roofY = isThreeSteps ? 38 : 45;
  const divY = isThreeSteps ? 54 : 64;
  const slots = isThreeSteps
    ? [
        { prodY: 73, lineY: 77, remY: 95 },
        { prodY: 112, lineY: 116, remY: 134 },
        { prodY: 151, lineY: 155, remY: 174 },
      ]
    : [
        { prodY: 88, lineY: 94, remY: 118 },
        { prodY: 142, lineY: 148, remY: 173 },
      ];

  const divX = hasTensCol ? 28 : 56;
  const bracketLeftX = hasTensCol ? 44 : 74;
  const bracketRightX = 176;
  const activeFill = bwMode ? INK : palette.activeFill;
  const hillTop = 186;

  return (
    <svg viewBox="0 0 240 230" className="w-full h-full">
      <rect x="0" y="0" width="240" height="230" fill={lightMode ? '#FFFFFF' : palette.skyBg} />

      <g opacity={lightMode ? '0.5' : '0.68'}>
        <polygon points="120,104 0,0 44,0" fill={lightMode ? '#F8FAFC' : palette.rayFill} />
        <polygon points="120,104 88,0 144,0" fill={lightMode ? '#F8FAFC' : palette.rayFill} />
        <polygon points="120,104 190,0 240,0 240,34" fill={lightMode ? '#F8FAFC' : palette.rayFill} />
        <polygon points="120,104 240,68 240,122" fill={lightMode ? '#F8FAFC' : palette.rayFill} />
        <polygon points="120,104 0,68 0,122" fill={lightMode ? '#F8FAFC' : palette.rayFill} />
      </g>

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
        return (
          <g key={`ddv-rail-${label}`}>
            <line
              x1={DECDIV_COL_X[idx]}
              y1="20"
              x2={DECDIV_COL_X[idx]}
              y2={hillTop + 8}
              stroke={lightMode ? '#CBD5E1' : palette.railStroke}
              strokeWidth="1.05"
              strokeDasharray="3 3"
            />
            <text
              x={DECDIV_COL_X[idx]}
              y={isThreeSteps ? 13 : 15}
              textAnchor="middle"
              className="font-game"
              fontSize="8"
              fill={bwMode ? INK : '#334155'}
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

      {/* Optional Trap Alert Chip (clear sky right of roof & above J-man) */}
      {trapBanner && (
        <g transform="translate(172, 48)">
          <rect
            x="0"
            y="0"
            width="64"
            height="24"
            rx="4"
            fill={bwMode ? '#FFFFFF' : '#FEE2E2'}
            stroke={bwMode ? INK : RED_WARN}
            strokeWidth="1.6"
          />
          <text x="32" y="15" textAnchor="middle" className="font-game" fontSize="7.4" fill={bwMode ? INK : RED_WARN}>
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

      {/* Divisor + '단' */}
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
      <text
        x={divX + 9}
        y={divY}
        textAnchor="start"
        className="font-game"
        fontSize="6.8"
        fill={bwMode ? INK : '#334155'}
        stroke="#FFFFFF"
        strokeWidth="1.5"
        paintOrder="stroke"
      >
        단
      </text>

      {/* Dividend Digits (including optional glowing orange hidden 0 bricks) */}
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
        const minusX = DECDIV_COL_X[r.leftColIdx] - 18;
        const barLeft = minusX - 10;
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
          sweat={jollaman.sweat}
          armL={jollaman.armL}
          armR={jollaman.armR}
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
          stroke={bwMode ? INK : palette.barStroke}
          strokeWidth="2"
        />
        <text
          x="110"
          y="15.5"
          textAnchor="middle"
          className="font-game"
          fontSize="9.2"
          fill={bwMode ? INK : palette.barText}
        >
          {tipBar}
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
  const softBg = (fullColor: string) => (isInkSaving ? '#FFFFFF' : fullColor);

  switch (sceneType) {
    /* 00: 도감 설명서 */
    case 'decdiv6_1_guide': {
      const lightMode = inkMode !== 'full';
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        {
          color: "#2563EB",
          tag: "기본",
          rank: "★ N",
          desc: "분수나눗셈변환 (1장)"
        },
        {
          color: "#059669",
          tag: "필살",
          rank: "★★ R",
          desc: "1/10·0.몫·끝0·어림 (4장)"
        },
        {
          color: "#D97706",
          tag: "핵심",
          rank: "★★★ SR",
          desc: "점올림·중간0·자÷자 (3장)"
        },
        {
          color: "#EA580C",
          tag: "함정·도전",
          rank: "★★★ SR",
          desc: "0함정4종·크기·문장제 (6장)"
        },
        {
          color: "#0F172A",
          tag: "보스·칭찬",
          rank: "★★★★ SSR",
          desc: "최종보스·완주보상 (2장)"
        }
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
            순서: 점위로쏙 → 0자리사수 → 역산·완주
          </text>

          {/* 2. Role & Rarity Table */}
          <rect x="12" y="94" width="220" height="128" rx="2" fill={guideShadow} />
          <rect x="10" y="92" width="220" height="128" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="20" y="109" className="font-game" fontSize="10.5" fill={INK}>
            역할 &amp; 희귀도 피라미드 (표지 1 + 16장)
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
                <text x="129" y={ry} className="font-body font-bold" fontSize="8.2" fill="#475569">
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
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#DBEAFE')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">
            소수 = 분모가 10, 100인 분수!
          </text>

          <rect x="14" y="44" width="212" height="90" rx="2" fill={INK} />
          <rect x="11" y="41" width="212" height="90" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="72" y="70" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>
            6.<tspan fill="#EA580C">8</tspan> =
          </text>
          <Frac x={126} y={66} num="68" den="10" color="#EA580C" denColor="#1D4ED8" size={14} barWidth={26} />
          <text x="72" y="114" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>
            3.<tspan fill="#EA580C">66</tspan> =
          </text>
          <Frac x={126} y={110} num="366" den="100" color="#EA580C" denColor="#1D4ED8" size={14} barWidth={34} />

          <Stickman x={190} y={76} scale={0.78} pose="thinking" armL={[-20, 14]} armR={[14, 18]} />
          <rect x="20" y="144" width="200" height="38" rx="2" fill={softBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <text x="120" y="160" textAnchor="middle" className="font-game" fontSize="10.8" fill="#B45309">
            소수점 아래 자릿수 = 분모 0 개수!
          </text>
          <text x="120" y="176" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            분자로 고치면 자연수 나눗셈!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E40AF">
            소수를 분수로 바꾸면 모든 계산 원리가 보여!
          </text>
        </svg>
      );
    }

    /* 02: 분수의 나눗셈 방법 */
    case 'decdiv6_1_frac_method': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#DBEAFE')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">
            분수로 변신해 분자만 나누기! (6.8 ÷ 2)
          </text>

          <rect x="14" y="42" width="212" height="94" rx="2" fill={INK} />
          <rect x="11" y="39" width="212" height="94" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />

          <text x="50" y="68" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>
            6.8 ÷ 2 =
          </text>
          <Frac x={100} y={64} num="68" den="10" color="#1D4ED8" denColor="#1D4ED8" size={13} barWidth={26} />
          <text x="129" y="68" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>
            ÷ 2
          </text>

          <text x="34" y="112" textAnchor="middle" className="font-game" fontSize="14" fill="#EA580C">
            =
          </text>
          <Frac x={68} y={108} num="68÷2" den="10" color="#EA580C" denColor="#1D4ED8" size={12} barWidth={38} />
          <text x="99" y="112" textAnchor="middle" className="font-game" fontSize="14" fill="#047857">
            =
          </text>
          <Frac x={125} y={108} num="34" den="10" color="#047857" denColor="#1D4ED8" size={13} barWidth={24} />
          <text x="169" y="113" textAnchor="middle" className="font-game" fontSize="16.5" fill="#047857">
            = 3.4!
          </text>

          {/* Active J-man karate-chopping the numerator 68÷2! */}
          <Stickman
            x={204}
            y={82}
            scale={0.72}
            rotate={-8}
            pose="headband"
            armL={[-24, 6]}
            armR={[12, 14]}
            legL={[-10, 48]}
            legR={[8, 48]}
          />
          <text x="178" y="55" textAnchor="middle" className="font-game" fontSize="9.5" fill="#EA580C">
            분자만 싹뚝!
          </text>

          <rect x="20" y="144" width="200" height="38" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="160" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            분자가 2로 바로 안 나눠떨어지면?
          </text>
          <text x="120" y="176" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            분모·분자 ×10 해서 분모 100으로 키우기!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E40AF">
            분모는 그대로 두고 분자만 나누면 뚝딱!
          </text>
        </svg>
      );
    }

    /* 03: 자연수 나눗셈 1/10, 1/100 */
    case 'decdiv6_1_nat_shift': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#D1FAE5')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#065F46">
            나누어지는 수 1/10 → 몫도 1/10!
          </text>

          <rect x="14" y="42" width="212" height="94" rx="2" fill={INK} />
          <rect x="11" y="39" width="212" height="94" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />

          <text x="104" y="64" textAnchor="middle" className="font-game" fontSize="15.5" fill={INK}>
            366 ÷ 3 = <tspan fill="#1D4ED8">122</tspan>
          </text>
          <text x="104" y="92" textAnchor="middle" className="font-game" fontSize="15.5" fill="#047857">
            36.<tspan fill="#DC2626">6</tspan> ÷ 3 = 12.<tspan fill="#DC2626">2</tspan>
          </text>
          <text x="104" y="120" textAnchor="middle" className="font-game" fontSize="15.5" fill="#EA580C">
            3.<tspan fill="#DC2626">66</tspan> ÷ 3 = 1.<tspan fill="#DC2626">22</tspan>
          </text>
          <Frac x={182} y={88} num="1" den="10" color="#047857" size={10} barWidth={18} />
          <Frac x={182} y={118} num="1" den="100" color="#EA580C" size={10} barWidth={24} />

          {/* J-man straining to pull the red decimal dot left! */}
          <Stickman
            x={42}
            y={144}
            scale={0.82}
            rotate={-10}
            pose="strain"
            sweat
            armL={[-16, 12]}
            armR={[18, 6]}
            legL={[-10, 48]}
            legR={[10, 48]}
          />
          <circle cx="64" cy="148" r="5" fill="#DC2626" stroke={INK} strokeWidth="1.4" />
          <path d="M 78 148 L 69 148" stroke="#DC2626" strokeWidth="2.2" markerEnd="none" />
          <polygon points="69,144 63,148 69,152" fill="#DC2626" />

          <rect x="86" y="144" width="142" height="38" rx="2" fill={softBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="10.5" fill="#B45309">
            점 왼쪽으로 1칸·2칸 영차!
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            몫의 소수점도 똑같이 당겨!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            나누는 수가 같으면 소수점 위치가 그대로 따라가!
          </text>
        </svg>
      );
    }

    /* 03: 세로셈 점 위로 올리기 (25.2 ÷ 4 = 6.3) — 영상 종료직전 캡처 */
    case 'decdiv6_1_vertical_dot_up': {
      return (
        <DecDivVideoFinalCapture
          inkMode={inkMode}
          tone="gold"
          hasTensCol
          divisor={4}
          dividendCols={['2', '5', '2', null]}
          quotientCols={[null, '6', '3', null]}
          rounds={[
            { leftColIdx: 0, rightColIdx: 1, prodDigits: ['2', '4'], remDigit: '1', remColIdx: 1 },
            { leftColIdx: 1, rightColIdx: 2, bringDigit: '2', prodDigits: ['1', '2'], remDigit: '0', remColIdx: 2 },
          ]}
          jollaman={{ variant: 'super_stand' }}
          tipBar="소수점(.) 수직 위로 쏙! 25.2 ÷ 4 = 6.3!"
        />
      );
    }

    /* 04: 소수점 빼먹기 함정 (25.2 ÷ 4 = 63 ❌ → 6.3 ⭕) — 영상 종료직전 캡처 */
    case 'decdiv6_1_dot_drop_trap': {
      return (
        <DecDivVideoFinalCapture
          inkMode={inkMode}
          tone="hazard"
          hasTensCol
          divisor={4}
          dividendCols={['2', '5', '2', null]}
          quotientCols={[null, '6', '3', null]}
          rounds={[
            { leftColIdx: 0, rightColIdx: 1, prodDigits: ['2', '4'], remDigit: '1', remColIdx: 1 },
            { leftColIdx: 1, rightColIdx: 2, bringDigit: '2', prodDigits: ['1', '2'], remDigit: '0', remColIdx: 2 },
          ]}
          trapBanner="63 ❌→6.3"
          jollaman={{ pose: 'hero', armL: [-22, -6], armR: [12, 8] }}
          tipBar="점 까먹고 63 쓰면 경광등! 몫 위 소수점 사수!"
        />
      );
    }

    /* 05: 몫이 1보다 작은 경우 (1.32 ÷ 4 = 0.33) — 영상 종료직전 캡처 */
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
          jollaman={{ variant: 'strange_shield' }}
          tipBar="1<4 못 나누니 0. 으로 출발 → 0.33 완성!"
        />
      );
    }

    /* 06: 앞 0. 실종 함정 (1.32 ÷ 4 = 3.3 ❌ → 0.33 ⭕) — 영상 종료직전 캡처 */
    case 'decdiv6_1_zero_front_trap': {
      return (
        <DecDivVideoFinalCapture
          inkMode={inkMode}
          tone="hazard"
          divisor={4}
          dividendCols={[null, '1', '3', '2']}
          quotientCols={[null, '0', '3', '3']}
          highlightZeroQCol={{ colIdx: 1, color: 'orange' }}
          rounds={[
            { leftColIdx: 1, rightColIdx: 2, prodDigits: ['1', '2'], remDigit: '1', remColIdx: 2 },
            { leftColIdx: 2, rightColIdx: 3, bringDigit: '2', prodDigits: ['1', '2'], remDigit: '0', remColIdx: 3 },
          ]}
          trapBanner="3.3 ❌→0.33"
          jollaman={{ pose: 'panic', sweat: true, armL: [-22, -4], armR: [12, 16] }}
          tipBar="일의 자리 비우면 3.3 ❌! 빈 자리에 0. 사수!"
        />
      );
    }

    /* 07: 가운데 0이 들어가는 나눗셈 (6.24 ÷ 3 = 2.08) — 영상 종료직전 캡처 */
    case 'decdiv6_1_middle_zero': {
      return (
        <DecDivVideoFinalCapture
          inkMode={inkMode}
          tone="gold"
          divisor={3}
          dividendCols={[null, '6', '2', '4']}
          quotientCols={[null, '2', '0', '8']}
          highlightZeroQCol={{ colIdx: 2, color: 'red' }}
          rounds={[
            { leftColIdx: 1, rightColIdx: 1, prodDigits: ['6'] },
            { leftColIdx: 2, rightColIdx: 3, bringDigit: '4', prodDigits: ['2', '4'], remDigit: '0', remColIdx: 3 },
          ]}
          jollaman={{ variant: 'iron_fly' }}
          tipBar="2<3 못 나눌 땐 소수 첫째 자리 0 → 2.08!"
        />
      );
    }

    /* 08: 가운데 0 실종 함정 (6.24 ÷ 3 = 2.8 ❌ → 2.08 ⭕) — 영상 종료직전 캡처 */
    case 'decdiv6_1_middle_zero_trap': {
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
          trapBanner="오답1위 2.8❌"
          jollaman={{ pose: 'crying', sweat: true, armL: [-20, -6], armR: [10, 14] }}
          tipBar="2·4 함께 내릴 때 2.8 ❌ 주의! 0 써서 2.08!"
        />
      );
    }

    /* 09: 뒤에 0 내려 끝까지 나누기 (8.6 ÷ 4 = 2.15) — 영상 종료직전 캡처 */
    case 'decdiv6_1_append_zero': {
      return (
        <DecDivVideoFinalCapture
          inkMode={inkMode}
          tone="emerald"
          divisor={4}
          dividendCols={[null, '8', '6', '0']}
          hiddenDividendZeroCols={[3]}
          quotientCols={[null, '2', '1', '5']}
          rounds={[
            { leftColIdx: 1, rightColIdx: 1, prodDigits: ['8'] },
            { leftColIdx: 2, rightColIdx: 2, bringDigit: '6', prodDigits: ['4'], remDigit: '2', remColIdx: 2 },
            { leftColIdx: 2, rightColIdx: 3, bringDigit: '0', bringIsOrangeBrick: true, prodDigits: ['2', '0'], remDigit: '0', remColIdx: 3 },
          ]}
          jollaman={{ variant: 'super_fly', flip: true }}
          tipBar="8.6 = 8.60! 끝 0 내려 20÷4=5 → 2.15!"
        />
      );
    }

    /* 10: 나머지 2 남기고 멈춤 함정 (8.6 ÷ 4 = 2.1…2 ❌ → 2.15 ⭕) — 영상 종료직전 캡처 */
    case 'decdiv6_1_append_zero_trap': {
      return (
        <DecDivVideoFinalCapture
          inkMode={inkMode}
          tone="hazard"
          divisor={4}
          dividendCols={[null, '8', '6', '0']}
          hiddenDividendZeroCols={[3]}
          quotientCols={[null, '2', '1', '5']}
          rounds={[
            { leftColIdx: 1, rightColIdx: 1, prodDigits: ['8'] },
            { leftColIdx: 2, rightColIdx: 2, bringDigit: '6', prodDigits: ['4'], remDigit: '2', remColIdx: 2 },
            { leftColIdx: 2, rightColIdx: 3, bringDigit: '0', bringIsOrangeBrick: true, prodDigits: ['2', '0'], remDigit: '0', remColIdx: 3 },
          ]}
          trapBanner="2.1…2 ❌!"
          jollaman={{ pose: 'panic', sweat: true, armL: [-22, -2], armR: [12, 16] }}
          tipBar="나머지 2 남기면 땡! 숨은 0 내려 2.15 끝장!"
        />
      );
    }

    /* 11: 자연수 ÷ 자연수 소수 몫 (3 ÷ 4 = 0.75) — 영상 종료직전 캡처 */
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
          jollaman={{ variant: 'strange_dual' }}
          tipBar="3 = 3.00 변신! 30÷4=7, 20÷4=5 → 0.75!"
        />
      );
    }

    /* 13: 어림으로 소수점 위치 검산 */
    case 'decdiv6_1_estimate_dot': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#D1FAE5')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#065F46">
            [필살] 어림 1초 컷으로 소수점 검산!
          </text>

          <rect x="14" y="42" width="212" height="94" rx="2" fill={INK} />
          <rect x="11" y="39" width="212" height="94" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />

          <text x="117" y="62" textAnchor="middle" className="font-game" fontSize="15.5" fill={INK}>
            15.6 ÷ 3 ≈ <tspan fill="#1D4ED8">15 ÷ 3 = 5</tspan> 근처!
          </text>
          <text x="48" y="96" textAnchor="middle" className="font-game" fontSize="13.5" fill="#DC2626" transform="rotate(-14 48 96)">
            0.52 ❌
          </text>
          <rect x="86" y="75" width="62" height="30" rx="4" fill={softBg('#FEF9C3')} stroke="#059669" strokeWidth="2" />
          <text x="117" y="96" textAnchor="middle" className="font-game" fontSize="16.5" fill="#047857">
            5.2 🏆
          </text>
          <text x="186" y="96" textAnchor="middle" className="font-game" fontSize="13.5" fill="#DC2626" transform="rotate(14 186 96)">
            52 ❌
          </text>
          <text x="117" y="124" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            어림값 5와 가장 가까운 5.2 만 진짜 정답!
          </text>

          {/* Hero J-man kicking wrong 0.52 / pointing to 5.2 🏆 */}
          <Stickman
            x={48}
            y={146}
            scale={0.82}
            rotate={6}
            pose="hero"
            armL={[-16, 4]}
            armR={[20, -6]}
            legL={[-14, 42]}
            legR={[10, 50]}
          />
          <rect x="86" y="144" width="142" height="38" rx="2" fill={softBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="10.8" fill="#B45309">
            0.52 · 52 오답 발로 뻥!
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            어림값 5로 점 위치 1초 확정!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            답 쓴 뒤 1초만 어림하면 소수점 실수 0%!
          </text>
        </svg>
      );
    }

    /* 14: 몫 크기 비교 */
    case 'decdiv6_1_compare_size': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#EDE9FE')} stroke="#7C3AED" strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#5B21B6">
            [도전] 계산 안 하고 몫 크기 비교하기!
          </text>

          <rect x="12" y="45" width="102" height="136" rx="3" fill="#FFFFFF" stroke="#059669" strokeWidth="2.2" />
          <text x="63" y="65" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            12.6 ÷ <tspan fill="#1D4ED8">2</tspan>
          </text>
          <text x="63" y="88" textAnchor="middle" className="font-game" fontSize="16" fill="#047857">
            = 6.3 ↑
          </text>
          <Stickman x={63} y={118} scale={0.78} pose="happy" armL={[-18, -4]} armR={[18, -4]} />
          <text x="63" y="173" textAnchor="middle" className="font-game" fontSize="9.8" fill="#047857">
            적게 나누니 많이!
          </text>

          <rect x="126" y="45" width="102" height="136" rx="3" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.2" />
          <text x="177" y="65" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            12.6 ÷ <tspan fill="#DC2626">3</tspan>
          </text>
          <text x="177" y="88" textAnchor="middle" className="font-game" fontSize="16" fill="#DC2626">
            = 4.2 ↓
          </text>
          <Stickman x={177} y={128} scale={0.56} pose="panic" sweat armL={[-12, 22]} armR={[12, 22]} />
          <text x="177" y="173" textAnchor="middle" className="font-game" fontSize="9.8" fill="#DC2626">
            많이 나누니 적게!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#5B21B6">
            나누는 수가 클수록 한 사람 몫은 작아져!
          </text>
        </svg>
      );
    }

    /* 15: 문장제 1인당 */
    case 'decdiv6_1_word_rate': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#EDE9FE')} stroke="#7C3AED" strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#5B21B6">
            [도전] 1명당·1m당 값 = 기준 수로 ÷!
          </text>

          <rect x="14" y="44" width="212" height="92" rx="2" fill={INK} />
          <rect x="11" y="41" width="212" height="92" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="117" y="62" textAnchor="middle" className="font-game" fontSize="11.2" fill="#475569">
            “끈 7.5m 를 <tspan fill="#DC2626" fontWeight="bold">6명</tspan>에게 똑같이 나누면?”
          </text>
          <text x="117" y="92" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>
            7.5 ÷ <tspan fill="#DC2626">6</tspan> = <tspan fill="#047857">1.25 m</tspan>
          </text>
          <text x="117" y="119" textAnchor="middle" className="font-game" fontSize="10.8" fill="#1D4ED8">
            (6을 ÷ 뒤로 쏙! 1명당 1.25 m!)
          </text>

          {/* J-man holding a pair of scissors / dragging the divisor 6 */}
          <Stickman
            x={46}
            y={145}
            scale={0.82}
            pose="headband"
            armL={[-14, 18]}
            armR={[22, -4]}
          />
          <circle cx="70" cy="142" r="9.5" fill={softBg('#FEE2E2')} stroke="#DC2626" strokeWidth="1.8" />
          <text x="70" y="146" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            ÷6
          </text>
          <rect x="86" y="144" width="142" height="38" rx="2" fill={softBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="10.8" fill="#B45309">
            구하려는 ‘1명·1분·1m’
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.8" fill="#DC2626">
            앞 숫자가 ÷ 뒤로 들어간다!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#5B21B6">
            1개당 값 구할 땐 나눗셈 순서가 헷갈리지 않게!
          </text>
        </svg>
      );
    }

    /* 16: 최종 보스 */
    case 'decdiv6_1_boss': {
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
              □÷4=1.35
            </text>
            <text x="-1" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              거꾸로 식?
            </text>
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              2관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              1.35 × 4
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              어떤 수 □?
            </text>
          </g>
          <g transform="translate(194, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              3관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              바른 답은
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="8.6" fill="#2563EB">
              □ × 4 = ?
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
            “어떤 수 □ 찾고 원래 ×4까지!”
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
            <rect x="-18" y="-14" width="36" height="28" rx="2" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2" strokeDasharray="3 2" />
            <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="14" fill="#DC2626">
              ?
            </text>
          </g>

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="12" fill={bossTextColor}>
            빈칸 3개 정답을 머릿속으로 외쳐 보자!
          </text>
        </svg>
      );
    }

    case 'decdiv6_1_praise':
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
            6-1 소수의 나눗셈 개념 완전 정복!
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
