import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';
import { HeroJMan, HeroJManVariant } from './HeroJManVariants';
import { analyzeDivBible } from '../utils/divBibleEngine';

interface DivisionComicSceneProps {
  sceneType: EpisodeSceneType;
  inkMode?: PrintInkMode;
}

const INK = '#141B29';
const GOLD_SUM = '#FACC15';

const LoopHair: React.FC<{ x?: number; y?: number; color?: string }> = ({
  x = 0,
  y = -13,
  color = INK,
}) => (
  <path
    d={`M ${x} ${y} C ${x - 2} ${y - 8}, ${x + 7} ${y - 8}, ${x + 4.5} ${y}`}
    fill="none"
    stroke={color}
    strokeWidth="2.3"
    strokeLinecap="round"
  />
);

type StickPose =
  | 'sunglasses'
  | 'happy'
  | 'headband'
  | 'hero'
  | 'panic'
  | 'dizzy'
  | 'crying'
  | 'thinking'
  | 'smug';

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
  const hasHeadband = pose === 'headband' || isHero;

  const resolvedArmL: [number, number] = armL ?? [-15, 22];
  const resolvedArmR: [number, number] = armR ?? [16, 10];
  const resolvedLegL: [number, number] = legL ?? [-9, 50];
  const resolvedLegR: [number, number] = legR ?? [9, 50];
  const shoeColor = isHero ? '#FACC15' : '#7C3AED';

  // Route raised arms outward from the shoulder before going up so they never overlap the face circle or outline
  const resolveArmShape = (pt: [number, number], defaultSign: -1 | 1) => {
    const [rawX, ay] = pt;
    const sign = rawX === 0 ? defaultSign : rawX > 0 ? 1 : -1;
    const isRaised = ay < 16;
    const ax = ay < 14 ? sign * Math.max(Math.abs(rawX), 17.5) : rawX;
    const d = isRaised ? `M 0 20 Q ${sign * 17} 17 ${ax} ${ay}` : `M 0 20 L ${ax} ${ay}`;
    return { ax, ay, d };
  };

  const leftArm = resolveArmShape(resolvedArmL, -1);
  const rightArm = resolveArmShape(resolvedArmR, 1);

  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      {isHero && (
        <polygon
          points="-2,16 -24,34 -14,45 -1,31"
          fill="#EF4444"
          stroke={INK}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}

      {/* Draw torso, arms, hands, legs & shoes BEFORE the head circle so limbs never cut over the face outline */}
      <line x1="0" y1={headR} x2="0" y2="34" stroke={strokeColor} strokeWidth="3.6" strokeLinecap="round" />
      <path d={leftArm.d} fill="none" stroke={strokeColor} strokeWidth="2.8" strokeLinecap="round" />
      <path d={rightArm.d} fill="none" stroke={strokeColor} strokeWidth="2.8" strokeLinecap="round" />
      <circle cx={leftArm.ax} cy={leftArm.ay} r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <circle cx={rightArm.ax} cy={rightArm.ay} r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />

      <line x1="0" y1="34" x2={resolvedLegL[0]} y2={resolvedLegL[1]} stroke={strokeColor} strokeWidth="3" strokeLinecap="round" />
      <line x1="0" y1="34" x2={resolvedLegR[0]} y2={resolvedLegR[1]} stroke={strokeColor} strokeWidth="3" strokeLinecap="round" />
      <ellipse cx={resolvedLegL[0] - 2} cy={resolvedLegL[1] + 1.5} rx="4.8" ry="2.6" fill={shoeColor} stroke={INK} strokeWidth="1.3" />
      <ellipse cx={resolvedLegR[0] + 2} cy={resolvedLegR[1] + 1.5} rx="4.8" ry="2.6" fill={shoeColor} stroke={INK} strokeWidth="1.3" />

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
          d="M 15 -11 Q 18 -6 16 -2 Q 13 -3 15 -11 Z"
          fill="#38BDF8"
          stroke={INK}
          strokeWidth="1.2"
        />
      )}

      {pose === 'sunglasses' && (
        <g>
          <rect x="-10" y="-4" width="9" height="5.8" rx="1.2" fill={INK} />
          <rect x="1" y="-4" width="9" height="5.8" rx="1.2" fill={INK} />
          <line x1="-1" y1="-1" x2="1" y2="-1" stroke={INK} strokeWidth="2" />
          <path d="M -5 6 Q 0 10 6 5" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      {pose === 'smug' && (
        <g>
          <rect x="-10" y="-4" width="9" height="5.5" rx="1.2" fill={INK} />
          <rect x="1" y="-4" width="9" height="5.5" rx="1.2" fill={INK} />
          <line x1="-1" y1="-1" x2="1" y2="-1" stroke={INK} strokeWidth="2" />
          <path d="M -4 6.5 Q 2 8 7 3.5" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      {pose === 'happy' && (
        <g>
          <path d="M -7 -2 Q -4.5 -5.5 -2 -2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M 2 -2 Q 4.5 -5.5 7 -2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M -5 4.5 Q 0 10 5 4.5 Z" fill="#EF4444" stroke={INK} strokeWidth="1.5" />
        </g>
      )}
      {pose === 'panic' && (
        <g>
          <circle cx="-5" cy="-2" r="3" fill="#FFFFFF" stroke={INK} strokeWidth="1.7" />
          <circle cx="-5" cy="-2" r="1.1" fill={INK} />
          <circle cx="5" cy="-2" r="3" fill="#FFFFFF" stroke={INK} strokeWidth="1.7" />
          <circle cx="5" cy="-2" r="1.1" fill={INK} />
          <ellipse cx="0" cy="6.2" rx="3.4" ry="4.2" fill="#EF4444" stroke={INK} strokeWidth="1.5" />
        </g>
      )}
      {pose === 'crying' && (
        <g>
          <path d="M -7.5 -3 L -3.5 -0.5 L -7.5 2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M 7.5 -3 L 3.5 -0.5 L 7.5 2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M -7 2.5 L -11 10.5" stroke="#38BDF8" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M 7 2.5 L 11 10.5" stroke="#38BDF8" strokeWidth="2.6" strokeLinecap="round" />
          <ellipse cx="0" cy="6.5" rx="3.2" ry="2.2" fill="#EF4444" />
        </g>
      )}
      {pose === 'thinking' && (
        <g>
          <line x1="-8" y1="-5.5" x2="-3" y2="-7" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
          <line x1="3" y1="-4.5" x2="8" y2="-3.5" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="-4.5" cy="-1.5" r="1.7" fill={INK} />
          <circle cx="4.5" cy="-1.5" r="1.7" fill={INK} />
          <path d="M -3 5.5 Q 1 4.5 4 6.5" fill="none" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
        </g>
      )}
      {pose === 'dizzy' && (
        <g>
          <line x1="-7" y1="-4" x2="-3" y2="0" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="-3" y1="-4" x2="-7" y2="0" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="3" y1="-4" x2="7" y2="0" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="7" y1="-4" x2="3" y2="0" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M -4 6 Q -2 4 0 6 Q 2 8 4 6" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}
      {(pose === 'headband' || isHero) && (
        <g>
          <line x1="-8" y1="-2" x2="-2" y2="-0.5" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <line x1="8" y1="-2" x2="2" y2="-0.5" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <circle cx="-4.8" cy="1" r="1.7" fill={INK} />
          <circle cx="4.8" cy="1" r="1.7" fill={INK} />
          <path d="M -3.5 7 Q 0 4.5 3.5 7" fill="none" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

/* 감전 뼈다귀 J-man */
const SkeletonJollaman: React.FC<{ x: number; y: number; scale?: number; strokeColor?: string }> = ({
  x,
  y,
  scale = 1,
  strokeColor = '#FFFFFF',
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <path d="M -10 -14 L -6 -22 L 0 -15 L 6 -22 L 10 -14" fill="none" stroke={strokeColor} strokeWidth="2.2" />
    <circle cx="0" cy="0" r="13.5" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
    <circle cx="-5" cy="-2" r="2.2" fill={INK} />
    <circle cx="5" cy="-2" r="2.2" fill={INK} />
    <line x1="0" y1="13.5" x2="0" y2="37" stroke={strokeColor} strokeWidth="3.8" strokeLinecap="round" />
    <line x1="-7" y1="21" x2="7" y2="21" stroke={strokeColor} strokeWidth="2.2" strokeLinecap="round" />
    <line x1="-6" y1="27" x2="6" y2="27" stroke={strokeColor} strokeWidth="2.2" strokeLinecap="round" />
    <line x1="-5" y1="33" x2="5" y2="33" stroke={strokeColor} strokeWidth="2.2" strokeLinecap="round" />
    <path d="M 0 18 L -17 10" stroke={strokeColor} strokeWidth="3.2" strokeLinecap="round" />
    <path d="M 0 18 L 17 10" stroke={strokeColor} strokeWidth="3.2" strokeLinecap="round" />
    <circle cx="-18" cy="10" r="3.2" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
    <circle cx="18" cy="10" r="3.2" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
    <line x1="0" y1="37" x2="-9" y2="52" stroke={strokeColor} strokeWidth="3.2" strokeLinecap="round" />
    <line x1="0" y1="37" x2="9" y2="52" stroke={strokeColor} strokeWidth="3.2" strokeLinecap="round" />
    <ellipse cx="-11" cy="54" rx="5.5" ry="3" fill="#7C3AED" stroke={INK} strokeWidth="1.3" />
    <ellipse cx="11" cy="54" rx="5.5" ry="3" fill="#7C3AED" stroke={INK} strokeWidth="1.3" />
  </g>
);

const Coin10: React.FC<{ x: number; y: number; r?: number; fill?: string }> = ({
  x,
  y,
  r = 9.5,
  fill = '#FDE047',
}) => (
  <g transform={`translate(${x}, ${y})`}>
    <circle cx="0" cy="0" r={r} fill={fill} stroke={INK} strokeWidth="1.8" />
    <text x="0" y="3.5" textAnchor="middle" className="font-mono-num font-bold" fontSize={r * 0.9} fill={INK}>
      10
    </text>
  </g>
);

const Coin1: React.FC<{ x: number; y: number; r?: number; fill?: string }> = ({
  x,
  y,
  r = 6.2,
  fill = '#FED7AA',
}) => (
  <g transform={`translate(${x}, ${y})`}>
    <circle cx="0" cy="0" r={r} fill={fill} stroke={INK} strokeWidth="1.4" />
    <text x="0" y="2.5" textAnchor="middle" className="font-mono-num font-bold" fontSize={r * 1.05} fill={INK}>
      1
    </text>
  </g>
);

type DivStageTone = 'blue' | 'emerald' | 'gold';

interface DivJollaSpec {
  variant?: HeroJManVariant;
  pose?: StickPose;
  flip?: boolean;
  armL?: [number, number];
  armR?: [number, number];
}

const DIV_STAGE_PALETTE: Record<
  DivStageTone,
  {
    skyBg: string;
    rayFill: string;
    hillBack: string;
    hillFront: string;
    railStroke: string;
    railLabel: string;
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
    railLabel: '#1D4ED8',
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
    railLabel: '#047857',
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
    railLabel: '#B45309',
    activeFill: '#D97706',
    barStroke: '#D97706',
    barText: '#92400E',
  },
};

const DIV_VIDEO_COL_X = [76, 112, 148] as const;
const DIV_VIDEO_COL_STEP = 36;

const DivVideoFinalCapture: React.FC<{
  inkMode: PrintInkMode;
  tone: DivStageTone;
  dividend: number;
  divisor: number;
  jollaman: DivJollaSpec;
  tipBar: string;
}> = ({ inkMode, tone, dividend, divisor, jollaman, tipBar }) => {
  const lightMode = inkMode !== 'full';
  const bwMode = inkMode === 'bw_worksheet';
  const palette = DIV_STAGE_PALETTE[tone];
  const math = analyzeDivBible(dividend, divisor, { suppressUnderQTrap: true });
  const isThreeSteps = math.rounds.length >= 3;

  const qY = isThreeSteps ? 33 : 40;
  const roofY = isThreeSteps ? 37 : 45;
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

  const divX = math.isThreeDigit ? 36 : 70;
  const bracketLeftX = math.isThreeDigit ? 56 : 90;
  const bracketRightX = 165;
  const activeColIdx = math.rounds[math.rounds.length - 1]?.colIdx ?? 2;
  const activeFill = bwMode ? INK : palette.activeFill;
  const hillTop = 186;

  return (
    <svg viewBox="0 0 240 230" className="w-full h-full">
      <rect x="0" y="0" width="240" height="230" fill={lightMode ? '#FFFFFF' : palette.skyBg} />

      {/* Bright Pre-Finale Studio Sky Rays */}
      <g opacity={lightMode ? '0.5' : '0.68'}>
        <polygon points="120,104 0,0 44,0" fill={lightMode ? '#F8FAFC' : palette.rayFill} />
        <polygon points="120,104 88,0 144,0" fill={lightMode ? '#F8FAFC' : palette.rayFill} />
        <polygon points="120,104 190,0 240,0 240,34" fill={lightMode ? '#F8FAFC' : palette.rayFill} />
        <polygon points="120,104 240,68 240,122" fill={lightMode ? '#F8FAFC' : palette.rayFill} />
        <polygon points="120,104 0,68 0,122" fill={lightMode ? '#F8FAFC' : palette.rayFill} />
      </g>

      {/* Rolling Green Hill */}
      <path
        d={`M 0 ${hillTop} Q 72 ${hillTop - 7} 145 ${hillTop - 1} T 240 ${hillTop - 4} L 240 230 L 0 230 Z`}
        fill={lightMode ? '#F1F5F9' : palette.hillBack}
      />
      <path
        d={`M 0 ${hillTop + 10} Q 110 ${hillTop + 5} 240 ${hillTop + 9} L 240 230 L 0 230 Z`}
        fill={lightMode ? '#E2E8F0' : palette.hillFront}
      />

      {/* Place-Value Rails (백 · 십 · 일) */}
      {(['백', '십', '일'] as const).map((label, idx) => {
        if (idx === 0 && !math.isThreeDigit) return null;
        const isLastCol = idx === activeColIdx;
        return (
          <g key={`dvc-rail-${label}`}>
            <line
              x1={DIV_VIDEO_COL_X[idx]}
              y1="21"
              x2={DIV_VIDEO_COL_X[idx]}
              y2={hillTop + 8}
              stroke={lightMode ? '#CBD5E1' : palette.railStroke}
              strokeWidth="1.1"
              strokeDasharray="3 3"
            />
            <text
              x={DIV_VIDEO_COL_X[idx]}
              y={isThreeSteps ? 14 : 16}
              textAnchor="middle"
              className="font-game"
              fontSize="8.5"
              fill={bwMode ? INK : isLastCol ? activeFill : '#334155'}
            >
              {label}
            </text>
          </g>
        );
      })}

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
        fontSize={isThreeSteps ? 20 : 22}
        fill={activeFill}
        stroke="#FFFFFF"
        strokeWidth="3.4"
        paintOrder="stroke"
      >
        {math.divisor}
      </text>
      <text
        x={divX + 9}
        y={divY}
        textAnchor="start"
        className="font-game"
        fontSize="7"
        fill={bwMode ? INK : '#334155'}
        stroke="#FFFFFF"
        strokeWidth="1.6"
        paintOrder="stroke"
      >
        단
      </text>

      {/* Dividend Digits */}
      {math.digitsDividend.map((d, idx) =>
        d !== null ? (
          <text
            key={`dvc-dd-${idx}`}
            x={DIV_VIDEO_COL_X[idx]}
            y={divY}
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize={isThreeSteps ? 20 : 22}
            fill={INK}
            stroke="#FFFFFF"
            strokeWidth="3.4"
            paintOrder="stroke"
          >
            {d}
          </text>
        ) : null
      )}

      {/* Completed Quotient Digits */}
      {math.rounds.map((r, rIdx) => {
        const isLast = rIdx === math.rounds.length - 1;
        return (
          <text
            key={`dvc-q-${r.colIdx}`}
            x={DIV_VIDEO_COL_X[r.colIdx]}
            y={qY}
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize={isThreeSteps ? 19 : 21}
            fill={isLast ? activeFill : INK}
            stroke="#FFFFFF"
            strokeWidth="3.2"
            paintOrder="stroke"
          >
            {r.quotientDigit}
          </text>
        );
      })}

      {/* Subtraction Rounds + Yellow Minus Circles + Final Remainder */}
      {math.rounds.map((r, rIdx) => {
        const isLast = rIdx === math.rounds.length - 1;
        const slot = slots[Math.min(slots.length - 1, rIdx)];
        const prevSlot = rIdx > 0 ? slots[rIdx - 1] : null;
        const prodDigits = String(r.product).split('');
        const effectiveLeftCol =
          prodDigits.length > 1 || r.prevRemainder > 0 || r.includesSkippedLeading
            ? Math.max(0, r.colIdx - 1)
            : r.colIdx;
        const minusX = DIV_VIDEO_COL_X[effectiveLeftCol] - 20;
        const barLeft = minusX - 10;
        const barRight = bracketRightX;
        const roundFill = isLast ? activeFill : INK;

        return (
          <g key={`dvc-round-${rIdx}`}>
            {rIdx > 0 && prevSlot && (
              <text
                x={DIV_VIDEO_COL_X[r.colIdx]}
                y={prevSlot.remY}
                textAnchor="middle"
                className="font-mono-num font-bold"
                fontSize={isThreeSteps ? 17.5 : 19}
                fill={roundFill}
                stroke="#FFFFFF"
                strokeWidth="3"
                paintOrder="stroke"
              >
                {r.topDigit}
              </text>
            )}

            {/* Yellow Glowing Minus Circle */}
            <circle
              cx={minusX - 3}
              cy={slot.prodY - 5.5}
              r="7.2"
              fill={bwMode ? '#FFFFFF' : 'rgba(250, 204, 21, 0.34)'}
              stroke={bwMode ? INK : GOLD_SUM}
              strokeWidth="1.4"
            />
            <text
              x={minusX}
              y={slot.prodY - 1}
              textAnchor="end"
              className="font-mono-num font-bold"
              fontSize="14.5"
              fill={bwMode ? INK : '#FDE047'}
              stroke={INK}
              strokeWidth="2.2"
              paintOrder="stroke"
            >
              −
            </text>

            {/* Product */}
            {prodDigits.map((ch, pIdx) => {
              const offsetCols = prodDigits.length - 1 - pIdx;
              return (
                <text
                  key={`dvc-p-${rIdx}-${pIdx}`}
                  x={DIV_VIDEO_COL_X[r.colIdx] - offsetCols * DIV_VIDEO_COL_STEP}
                  y={slot.prodY}
                  textAnchor="middle"
                  className="font-mono-num font-bold"
                  fontSize={isThreeSteps ? 17.5 : 19}
                  fill={roundFill}
                  stroke="#FFFFFF"
                  strokeWidth="3"
                  paintOrder="stroke"
                >
                  {ch}
                </text>
              );
            })}

            {/* Subtraction Line */}
            <line
              x1={barLeft}
              y1={slot.lineY}
              x2={barRight}
              y2={slot.lineY}
              stroke="#FFFFFF"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <line
              x1={barLeft}
              y1={slot.lineY}
              x2={barRight}
              y2={slot.lineY}
              stroke={INK}
              strokeWidth="1.9"
              strokeLinecap="round"
            />

            {/* Remainder */}
            {(r.remainderAfter > 0 || isLast) && (
              <text
                x={DIV_VIDEO_COL_X[r.colIdx]}
                y={slot.remY}
                textAnchor="middle"
                className="font-mono-num font-bold"
                fontSize={isThreeSteps ? 17.5 : 19}
                fill={isLast ? activeFill : INK}
                stroke="#FFFFFF"
                strokeWidth="3"
                paintOrder="stroke"
              >
                {r.remainderAfter}
              </text>
            )}
          </g>
        );
      })}

      {/* Right-Side J-man / HeroJMan */}
      {jollaman.variant ? (
        <HeroJMan
          variant={jollaman.variant}
          x={206}
          y={136}
          scale={0.62}
          flip={jollaman.flip}
          bwMode={bwMode}
        />
      ) : (
        <Stickman
          x={206}
          y={136}
          scale={0.66}
          pose={jollaman.pose ?? 'sunglasses'}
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
          fontSize="9.5"
          fill={bwMode ? INK : palette.barText}
        >
          {tipBar}
        </text>
      </g>
    </svg>
  );
};

export const DivisionComicScene: React.FC<DivisionComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isLightPrint = inkMode !== 'full';
  const isBw = inkMode === 'bw_worksheet';
  const softBg = (hex: string) => (isLightPrint ? '#FFFFFF' : hex);
  const shadowInk = isLightPrint ? '#CBD5E1' : INK;

  switch (sceneType) {
    /* 00. 나눗셈 도감 설명서 */
    case 'division_guide': {
      const lightMode = inkMode !== 'full';
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        {
          color: "#2563EB",
          tag: "기본",
          rank: "★ N",
          desc: "나머지개념·몇십·두÷한 (4장)"
        },
        {
          color: "#059669",
          tag: "필살",
          rank: "★★ R",
          desc: "내림○·세÷한·검산 (3장)"
        },
        {
          color: "#D97706",
          tag: "핵심",
          rank: "★★★ SR",
          desc: "세÷한 끝판왕 (1장)"
        },
        {
          color: "#EA580C",
          tag: "함정",
          rank: "★★★ SR",
          desc: "두자리·0함정·나머지 (4장)"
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
          <text x="120" y="71" textAnchor="middle" className="font-game" fontSize="9.4" fill={INK}>
            순서: 나머지개념 → 두·세÷한 → 함정4종 → 검산!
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
                <text x="129" y={ry} className="font-body font-bold" fontSize="8.2" fill="#475569">
                  {row.desc}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    case 'division_tens_exact': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="196" x2="240" y2="196" stroke={INK} strokeWidth="2.4" />

          {/* Clean floating headline */}
          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="13.5" fill="#1D4ED8">
            10원 동전 6개를 3명이 나누면?
          </text>

          {/* Big equation with curved arrow swooping the 0 over */}
          <text x="58" y="68" textAnchor="middle" className="font-game" fontSize="24" fill={INK}>
            <tspan fill="#2563EB">6</tspan>
            <tspan fill="#DC2626">0</tspan> ÷ 3 ={' '}
          </text>
          <text x="150" y="68" textAnchor="middle" className="font-game" fontSize="28" fill="#059669">
            2
          </text>
          <text x="172" y="68" textAnchor="middle" className="font-game" fontSize="28" fill="#DC2626">
            0
          </text>

          {/* Red arch arrow carrying 0 to the end */}
          <path d="M 39 46 Q 105 23 170 43" fill="none" stroke="#DC2626" strokeWidth="2.3" strokeLinecap="round" />
          <path d="M 164 38 L 172 44 L 164 47" fill="none" stroke="#DC2626" strokeWidth="2.3" strokeLinecap="round" />
          <text x="106" y="34" textAnchor="middle" className="font-game" fontSize="9.8" fill="#DC2626">
            0 하나 떼고 다시 쏙!
          </text>

          {/* Mix of Super, Classic & Iron J-man catching 2x 10-won coins each */}
          {[0, 1, 2].map((i) => {
            const sx = 46 + i * 74;
            return (
              <g key={i}>
                <Coin10 x={sx - 11} y={102} r={9.5} fill={isLightPrint ? '#FFFFFF' : '#FDE047'} />
                <Coin10 x={sx + 11} y={102} r={9.5} fill={isLightPrint ? '#FFFFFF' : '#FDE047'} />
                {i === 0 ? (
                  <HeroJMan variant="super_stand" x={sx} y={142} scale={0.72} bwMode={isBw} />
                ) : i === 2 ? (
                  <HeroJMan variant="iron_fly" x={sx} y={141} scale={0.68} bwMode={isBw} />
                ) : (
                  <Stickman
                    x={sx}
                    y={142}
                    scale={0.76}
                    pose="sunglasses"
                    armL={[-13, 1]}
                    armR={[13, 1]}
                    legL={[-8, 46]}
                    legR={[8, 46]}
                  />
                )}
                <text x={sx} y={127} textAnchor="middle" className="font-game" fontSize="9.5" fill="#1D4ED8">
                  20원!
                </text>
              </g>
            );
          })}

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.8" fill="#1E40AF">
            6 ÷ 3 = 2  →  60 ÷ 3 = 20원씩!
          </text>
        </svg>
      );
    }

    /* 02. 남은 10원은 1원 10개로 쪼개! 50 ÷ 2 = 25 */
    case 'division_tens_split': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill="#047857">
            50 ÷ 2! 남은 10원 쪼개기 변신!
          </text>

          {/* Left: 40 split + 1 leftover 10-won coin getting karate-chopped */}
          <Coin10 x={26} y={54} r={8.5} fill={isLightPrint ? '#FFFFFF' : '#FDE047'} />
          <Coin10 x={46} y={54} r={8.5} fill={isLightPrint ? '#FFFFFF' : '#FDE047'} />
          <Coin10 x={26} y={76} r={8.5} fill={isLightPrint ? '#FFFFFF' : '#FDE047'} />
          <Coin10 x={46} y={76} r={8.5} fill={isLightPrint ? '#FFFFFF' : '#FDE047'} />
          <text x="36" y="99" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">
            20원씩!
          </text>

          {/* Karate Kick J-man kicking the leftover 10-won coin */}
          <HeroJMan variant="karate_kick" x={36} y={134} scale={0.76} bwMode={isBw} />
          <text x="72" y="114" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            이얍!!
          </text>
          {/* Cracked 10-won coin */}
          <g transform="translate(86, 134)">
            <circle cx="0" cy="0" r="14" fill={isLightPrint ? '#FFFFFF' : '#FCA5A5'} stroke="#DC2626" strokeWidth="2.2" />
            <text x="0" y="4.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="11" fill={INK}>
              10
            </text>
            <path d="M -3 -14 L 2 -4 L -4 3 L 2 14" fill="none" stroke="#DC2626" strokeWidth="2.2" />
          </g>

          {/* Red curved arrow bursting into 10 x 1-won coins */}
          <path d="M 103 128 Q 124 106 146 116" fill="none" stroke="#EA580C" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M 140 112 L 148 117 L 139 120" fill="none" stroke="#EA580C" strokeWidth="2.4" strokeLinecap="round" />

          {/* 10 x 1-won coins split into 5 + 5 */}
          <text x="184" y="99" textAnchor="middle" className="font-game" fontSize="10" fill="#EA580C">
            1원 10개로 변신!
          </text>
          {[0, 1, 2, 3, 4].map((i) => (
            <Coin1 key={`t-${i}`} x={152 + i * 16} y={118} r={6.5} fill={isLightPrint ? '#FFFFFF' : '#FED7AA'} />
          ))}
          {[0, 1, 2, 3, 4].map((i) => (
            <Coin1 key={`b-${i}`} x={152 + i * 16} y={136} r={6.5} fill={isLightPrint ? '#FFFFFF' : '#FED7AA'} />
          ))}
          <text x="184" y="156" textAnchor="middle" className="font-game" fontSize="10.5" fill="#059669">
            5원씩 더!
          </text>

          {/* Clean result card at top-right */}
          <rect x="131" y="38" width="96" height="40" rx="2" fill={shadowInk} />
          <rect x="128" y="35" width="96" height="40" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="176" y="61" textAnchor="middle" className="font-game" fontSize="15.5" fill={INK}>
            <tspan fill="#059669">20</tspan> + <tspan fill="#EA580C">5</tspan> = <tspan fill="#DC2626">25!</tspan>
          </text>

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            남은 10원 1개 → 1원 10개로 쪼개서 나누자!
          </text>
        </svg>
      );
    }

    /* 04. 내림 없는 세로셈 (48 ÷ 2 = 24) — 영상 캡처(금빛 검산 직전 계산 완료 단계) */
    case 'division_2by1_exact': {
      return (
        <DivVideoFinalCapture
          inkMode={inkMode}
          tone="blue"
          dividend={48}
          divisor={2}
          jollaman={{ variant: 'super_stand' }}
          tipBar="4÷2=2 먼저 쓰고, 8 내려 8÷2=4 → 몫 24!"
        />
      );
    }

    /* 05. 두÷한 끝판왕! 내림○ · 나머지○ (74 ÷ 3 = 24 … 2) — 영상 캡처 */
    case 'division_2by1_regroup': {
      return (
        <DivVideoFinalCapture
          inkMode={inkMode}
          tone="emerald"
          dividend={74}
          divisor={3}
          jollaman={{ variant: 'strange_shield' }}
          tipBar="남은 1과 4 합체→14! 14÷3=4 … 나머지 2!"
        />
      );
    }

    /* 09차시 함정. 몫의 끝에 0이 들어가는 경우! 641 ÷ 2 = 320 … 1 */
    case 'division_vertical_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF7ED')} />

          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="12.8" fill="#DC2626">
            끝에 0 빼먹으면 320원이 32원?!
          </text>

          {/* Left: WRONG (stopping at 32 ... 1, missing trailing 0) */}
          <g transform="translate(18, 42)">
            <text x="30" y="14" textAnchor="middle" className="font-game" fontSize="15.5" fill="#DC2626">
              3
            </text>
            <text x="48" y="14" textAnchor="middle" className="font-game" fontSize="15.5" fill="#DC2626">
              2
            </text>
            <text x="66" y="14" textAnchor="middle" className="font-game" fontSize="14" fill="#94A3B8">
              ?
            </text>
            <path d="M 16 39 Q 20 29 18 19 L 78 19" fill="none" stroke={INK} strokeWidth="2.2" />
            <text x="7" y="37" className="font-game" fontSize="15" fill={INK}>
              2
            </text>
            <text x="30" y="37" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
              6
            </text>
            <text x="48" y="37" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
              4
            </text>
            <text x="66" y="37" textAnchor="middle" className="font-game" fontSize="15" fill="#DC2626">
              1
            </text>
            <text x="30" y="54" textAnchor="middle" className="font-mono-num font-bold" fontSize="13" fill="#64748B">
              6
            </text>
            <line x1="20" y1="58" x2="76" y2="58" stroke={INK} strokeWidth="1.4" />
            <text x="48" y="72" textAnchor="middle" className="font-mono-num font-bold" fontSize="13" fill="#64748B">
              4 / 4
            </text>
            <line x1="20" y1="77" x2="76" y2="77" stroke={INK} strokeWidth="1.4" />
            <text x="66" y="92" textAnchor="middle" className="font-mono-num font-bold" fontSize="14" fill="#DC2626">
              1
            </text>
            {/* Big red X */}
            <line x1="16" y1="2" x2="76" y2="48" stroke="#EF4444" strokeWidth="3.4" strokeLinecap="round" />
            <line x1="76" y1="2" x2="16" y2="48" stroke="#EF4444" strokeWidth="3.4" strokeLinecap="round" />
          </g>

          <Stickman
            x={42}
            y={148}
            scale={0.72}
            pose="crying"
            armL={[-15, 8]}
            armR={[14, 14]}
            legL={[-9, 44]}
            legR={[9, 44]}
          />
          <text x="80" y="166" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
            “32…1은 땡ㅠ”
          </text>

          <line x1="118" y1="34" x2="118" y2="192" stroke="#FED7AA" strokeWidth="2.2" strokeDasharray="4 3" />

          {/* Right: RIGHT (320 ... 1!) */}
          <g transform="translate(132, 42)">
            <rect x="57" y="-3" width="20" height="22" rx="3" fill="#FEF08A" stroke="#DC2626" strokeWidth="2" />
            <text x="31" y="14" textAnchor="middle" className="font-game" fontSize="16" fill="#059669">
              3
            </text>
            <text x="49" y="14" textAnchor="middle" className="font-game" fontSize="16" fill="#059669">
              2
            </text>
            <text x="67" y="14" textAnchor="middle" className="font-game" fontSize="17" fill="#DC2626">
              0
            </text>
            <path d="M 16 39 Q 20 29 18 19 L 82 19" fill="none" stroke={INK} strokeWidth="2.2" />
            <text x="7" y="37" className="font-game" fontSize="15" fill={INK}>
              2
            </text>
            <text x="31" y="37" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
              6
            </text>
            <text x="49" y="37" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
              4
            </text>
            <text x="67" y="37" textAnchor="middle" className="font-game" fontSize="15" fill="#DC2626">
              1
            </text>
            <text x="31" y="54" textAnchor="middle" className="font-mono-num font-bold" fontSize="13" fill="#64748B">
              6
            </text>
            <line x1="20" y1="58" x2="80" y2="58" stroke={INK} strokeWidth="1.4" />
            <text x="49" y="72" textAnchor="middle" className="font-mono-num font-bold" fontSize="13" fill="#64748B">
              4 / 4
            </text>
            <line x1="20" y1="77" x2="80" y2="77" stroke={INK} strokeWidth="1.4" />
            <text x="67" y="92" textAnchor="middle" className="font-mono-num font-bold" fontSize="14" fill="#DC2626">
              1
            </text>
          </g>

          {/* Arrow emphasizing trailing 0 */}
          <path d="M 218 78 Q 229 56 212 49" fill="none" stroke="#DC2626" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 217 45 L 210 49 L 217 53" fill="none" stroke="#DC2626" strokeWidth="2.2" strokeLinecap="round" />

          <Stickman
            x={158}
            y={150}
            scale={0.7}
            pose="smug"
            armL={[-15, 16]}
            armR={[16, 4]}
            legL={[-8, 44]}
            legR={[8, 44]}
          />
          <text x="202" y="162" textAnchor="middle" className="font-game" fontSize="12" fill="#059669">
            320 … <tspan fill="#DC2626">1!</tspan>
          </text>

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.2" fill="#9A3412">
            1÷2 못 나눠도 일의 자리 몫 ‘0’ 꼭 쓰고 끝!
          </text>
        </svg>
      );
    }

    /* 1차시 ①. 교과서 개념: 몫과 나머지 & 세로로 쓰기! 13 ÷ 4 = 3 … 1 */
    case 'division_remainder_basic': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          {/* Top Textbook Horizontal Equation with Quotient & Remainder Labels */}
          <rect x="14" y="10" width="214" height="44" rx="4" fill={shadowInk} />
          <rect x="12" y="8" width="214" height="44" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="118" y="30" textAnchor="middle" className="font-game" fontSize="18.5" fill={INK}>
            13 ÷ 4 = <tspan fill="#2563EB">3</tspan> … <tspan fill="#DC2626">1</tspan>
          </text>
          <text x="132" y="45" textAnchor="middle" className="font-game" fontSize="9.8" fill="#2563EB">
            ↑ 몫
          </text>
          <text x="172" y="45" textAnchor="middle" className="font-game" fontSize="9.8" fill="#DC2626">
            ↑ 나머지
          </text>

          {/* Left: 4 equal shares of 3 + 1 leftover candy */}
          {[0, 1, 2, 3].map((i) => {
            const col = i % 2;
            const row = Math.floor(i / 2);
            const cx = 30 + col * 36;
            const cy = 80 + row * 34;
            return (
              <g key={i} transform={`translate(${cx}, ${cy})`}>
                <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.8" />
                <text x="0" y="4" textAnchor="middle" className="font-game" fontSize="10.5" fill="#2563EB">
                  3개
                </text>
              </g>
            );
          })}
          {/* 1 lonely leftover */}
          <g transform="translate(36, 156)">
            <circle cx="0" cy="0" r="10.5" fill="#FCA5A5" stroke={INK} strokeWidth="1.8" />
            <circle cx="-3" cy="-2" r="1.4" fill={INK} />
            <circle cx="3" cy="-2" r="1.4" fill={INK} />
            <path d="M -3 4 Q 0 1 3 4" fill="none" stroke={INK} strokeWidth="1.4" />
          </g>
          <text x="72" y="160" textAnchor="middle" className="font-game" fontSize="10.8" fill="#DC2626">
            남는 1!
          </text>

          {/* Middle Blue Badge Arrow: 세로로 쓰기 */}
          <path d="M 96 106 L 122 106" stroke="#2563EB" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M 116 100 L 124 106 L 116 112" fill="none" stroke="#2563EB" strokeWidth="2.8" strokeLinecap="round" />
          <text x="109" y="96" textAnchor="middle" className="font-game" fontSize="9.5" fill="#1D4ED8">
            세로!
          </text>

          {/* Right: Textbook Vertical Division 4 ) 13 */}
          <rect x="131" y="64" width="97" height="122" rx="4" fill={shadowInk} />
          <rect x="128" y="61" width="97" height="122" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />

          <text x="176" y="82" textAnchor="middle" className="font-game" fontSize="16" fill="#2563EB">
            3
          </text>
          <text x="204" y="80" textAnchor="middle" className="font-game" fontSize="9.5" fill="#2563EB">
            ←몫
          </text>

          <path d="M 152 88 Q 154 103 147 112" fill="none" stroke={INK} strokeWidth="2.2" />
          <line x1="152" y1="88" x2="191" y2="88" stroke={INK} strokeWidth="2.2" />
          <text x="139" y="108" textAnchor="middle" className="font-game" fontSize="15.5" fill={INK}>
            4
          </text>
          <text x="163" y="108" textAnchor="middle" className="font-game" fontSize="15.5" fill={INK}>
            1
          </text>
          <text x="177" y="108" textAnchor="middle" className="font-game" fontSize="15.5" fill={INK}>
            3
          </text>

          <text x="163" y="128" textAnchor="middle" className="font-mono-num font-bold" fontSize="14" fill="#475569">
            1
          </text>
          <text x="177" y="128" textAnchor="middle" className="font-mono-num font-bold" fontSize="14" fill="#475569">
            2
          </text>
          <line x1="152" y1="133" x2="191" y2="133" stroke={INK} strokeWidth="1.6" />

          <circle cx="177" cy="151" r="10.5" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.9" />
          <text x="177" y="156" textAnchor="middle" className="font-game" fontSize="15" fill="#DC2626">
            1
          </text>
          <text x="204" y="154" textAnchor="middle" className="font-game" fontSize="9" fill="#DC2626">
            ←나머지
          </text>

          <text x="176" y="176" textAnchor="middle" className="font-body font-bold" fontSize="8.5" fill="#059669">
            나머지 1 &lt; 나누는 수 4
          </text>

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.2" fill="#92400E">
            13을 4로 나누면 몫은 3, 남는 1이 ‘나머지’!
          </text>
        </svg>
      );
    }

    /* 07. 나머지 < 나누는 수 철칙! (감전 뼈다귀 스타일!) */
    case 'division_remainder_rule_trap': {
      const skelStroke = isLightPrint ? INK : '#FFFFFF';
      const yellowText = isBw ? INK : isLightPrint ? '#B45309' : '#FEF08A';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={isLightPrint ? '#FFFFFF' : '#1E293B'} />
          <rect x="0" y="188" width="240" height="42" fill={isLightPrint ? '#F8FAFC' : '#334155'} />
          <line x1="0" y1="188" x2="240" y2="188" stroke={isLightPrint ? INK : '#94A3B8'} strokeWidth="2" />

          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="12.5" fill={yellowText}>
            “23 ÷ 4 = 4 … 7 이라구?!”
          </text>

          {/* Giant 7 zapping Jollaman */}
          <g transform="translate(52, 74)">
            <text x="0" y="0" textAnchor="middle" className="font-game" fontSize="48" fill={isLightPrint ? '#E2E8F0' : '#64748B'} stroke="#EF4444" strokeWidth="1.5">
              7
            </text>
            <line x1="-18" y1="-34" x2="18" y2="4" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />
            <line x1="18" y1="-34" x2="-18" y2="4" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />
            <text x="0" y="20" textAnchor="middle" className="font-game" fontSize="10" fill="#FCA5A5">
              4보다 크잖아!!
            </text>
          </g>

          <path d="M 52 98 L 42 112 L 54 114 L 44 126" fill="none" stroke={isBw ? INK : '#FACC15'} strokeWidth="3" strokeLinecap="round" />
          <text x="86" y="118" textAnchor="middle" className="font-game" fontSize="12.5" fill={isBw ? INK : '#FACC15'}>
            찌릿!! 퍽!
          </text>

          <SkeletonJollaman x={46} y={142} scale={0.86} strokeColor={skelStroke} />

          {/* Sharp white answer card on right */}
          <rect x="131" y="54" width="96" height="114" rx="2" fill={isLightPrint ? '#E2E8F0' : '#FACC15'} />
          <rect x="128" y="51" width="96" height="114" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
          <text x="176" y="72" textAnchor="middle" className="font-game" fontSize="11.5" fill="#059669">
            한 번 더 나눠!
          </text>
          <text x="176" y="102" textAnchor="middle" className="font-game" fontSize="16.5" fill={INK}>
            23 ÷ 4
          </text>
          <text x="176" y="128" textAnchor="middle" className="font-game" fontSize="18.5" fill="#2563EB">
            = 5 … <tspan fill="#DC2626">3</tspan>
          </text>
          <text x="176" y="152" textAnchor="middle" className="font-game" fontSize="11.5" fill="#059669">
            3 &lt; 4 합격!
          </text>

          <text x="120" y="213" textAnchor="middle" className="font-game" fontSize="12" fill={yellowText}>
            “으악! 나머지는 나누는 수보다 작아야지!!”
          </text>
        </svg>
      );
    }

    /* 08. 나머지 0 = 나누어떨어진다! 24 ÷ 4 = 6 */
    case 'division_exact_zero': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>
            24 ÷ 4 = 6  (나머지 <tspan fill="#059669">0!</tspan>)
          </text>

          {/* 4 floating groups of 6 */}
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(${36 + i * 56}, 54)`}>
              <circle cx="0" cy="0" r="19" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
              <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="14" fill="#2563EB">
                6개
              </text>
            </g>
          ))}

          {/* Flying Super J-man presenting sparkling clean empty plate showing 0! */}
          <HeroJMan variant="super_fly" x={58} y={136} scale={0.76} flip bwMode={isBw} />

          {/* Sparkling clean empty plate */}
          <ellipse cx="146" cy="134" rx="44" ry="18" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <ellipse cx="146" cy="134" rx="31" ry="11" fill="none" stroke="#CBD5E1" strokeWidth="1.6" />
          <text x="146" y="139" textAnchor="middle" className="font-game" fontSize="17" fill="#059669">
            0!
          </text>
          {/* Sparkles around plate */}
          <path d="M 108 106 L 110 111 L 115 113 L 110 115 L 108 120 L 106 115 L 101 113 L 106 111 Z" fill="#FACC15" />
          <path d="M 188 104 L 190 109 L 195 111 L 190 113 L 188 118 L 186 113 L 181 111 L 186 109 Z" fill="#FACC15" />
          <text x="150" y="102" textAnchor="middle" className="font-game" fontSize="11.5" fill="#059669">
            남은 게 하나도 없어!
          </text>

          <text x="150" y="176" textAnchor="middle" className="font-game" fontSize="15.5" fill="#047857">
            “나누어떨어진다!”
          </text>

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            나머지가 0으로 남는 게 없으면 ‘나누어떨어진다’!
          </text>
        </svg>
      );
    }

    /* 06. 세÷한 · 세 자리 몫 (내림×·나머지×) 486 ÷ 2 = 243 — 영상 캡처 */
    case 'division_3by1_basic': {
      return (
        <DivVideoFinalCapture
          inkMode={inkMode}
          tone="emerald"
          dividend={486}
          divisor={2}
          jollaman={{ pose: 'sunglasses', armL: [-15, 20], armR: [15, 8] }}
          tipBar="백(4÷2=2)→십(8÷2=4)→일(6÷2=3) = 243!"
        />
      );
    }

    /* 07. 세÷한 · 세 자리 몫 (내림○·나머지○) 746 ÷ 3 = 248 … 2 — 영상 캡처 */
    case 'division_3by1_full': {
      return (
        <DivVideoFinalCapture
          inkMode={inkMode}
          tone="gold"
          dividend={746}
          divisor={3}
          jollaman={{ variant: 'iron_fly' }}
          tipBar="백→십(14)→일(26) 연속 내림! 몫 248 … 2!"
        />
      );
    }

    /* 07차시 함정. 두 자리 몫 함정! 246 ÷ 3 = 82 */
    case 'division_3by1_two_digit_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF7ED')} />

          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="12.5" fill="#DC2626">
            백의 자리 못 나누면 한 칸 옆(십)부터!!
          </text>

          {/* Left: WRONG! Writing 8 above 2 (hundreds column) */}
          <g transform="translate(16, 44)">
            <rect x="23" y="-2" width="18" height="20" rx="2" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.5" />
            <text x="32" y="13" textAnchor="middle" className="font-game" fontSize="15.5" fill="#DC2626">
              8
            </text>
            <text x="50" y="13" textAnchor="middle" className="font-game" fontSize="15.5" fill="#DC2626">
              2
            </text>
            <text x="68" y="13" textAnchor="middle" className="font-game" fontSize="13" fill="#94A3B8">
              ?
            </text>
            <path d="M 16 38 Q 20 28 18 19 L 80 19" fill="none" stroke={INK} strokeWidth="2.2" />
            <text x="7" y="36" className="font-game" fontSize="15" fill={INK}>
              3
            </text>
            <text x="32" y="36" textAnchor="middle" className="font-game" fontSize="15" fill="#DC2626">
              2
            </text>
            <text x="50" y="36" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
              4
            </text>
            <text x="68" y="36" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
              6
            </text>
            <text x="41" y="54" textAnchor="middle" className="font-mono-num font-bold" fontSize="13" fill="#64748B">
              2 4
            </text>
            <line x1="20" y1="59" x2="78" y2="59" stroke={INK} strokeWidth="1.4" />
            <line x1="18" y1="2" x2="76" y2="48" stroke="#EF4444" strokeWidth="3.2" strokeLinecap="round" />
            <line x1="76" y1="2" x2="18" y2="48" stroke="#EF4444" strokeWidth="3.2" strokeLinecap="round" />
          </g>

          <Stickman
            x={44}
            y={146}
            scale={0.7}
            pose="dizzy"
            armL={[-15, 6]}
            armR={[15, 6]}
            legL={[-9, 44]}
            legR={[9, 44]}
          />
          <text x="78" y="164" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
            “자리가 밀렸어ㅠ”
          </text>

          <line x1="118" y1="34" x2="118" y2="192" stroke="#FED7AA" strokeWidth="2.2" strokeDasharray="4 3" />

          {/* Right: RIGHT! Empty above 2, write 8 above 4 (tens)! */}
          <g transform="translate(132, 44)">
            <text x="32" y="13" textAnchor="middle" className="font-game" fontSize="11.5" fill="#94A3B8">
              ×
            </text>
            <rect x="41" y="-2" width="18" height="20" rx="2" fill="#DCFCE7" stroke="#059669" strokeWidth="1.8" />
            <text x="50" y="13" textAnchor="middle" className="font-game" fontSize="16" fill="#059669">
              8
            </text>
            <text x="69" y="13" textAnchor="middle" className="font-game" fontSize="16" fill="#2563EB">
              2
            </text>
            <path d="M 16 38 Q 20 28 18 19 L 82 19" fill="none" stroke={INK} strokeWidth="2.2" />
            <text x="7" y="36" className="font-game" fontSize="15" fill={INK}>
              3
            </text>
            <rect x="22" y="22" width="37" height="18" rx="3" fill="#FEF08A" stroke="#EA580C" strokeWidth="1.5" />
            <text x="32" y="36" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
              2
            </text>
            <text x="50" y="36" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
              4
            </text>
            <text x="69" y="36" textAnchor="middle" className="font-game" fontSize="15" fill="#2563EB">
              6
            </text>
            <text x="41" y="55" textAnchor="middle" className="font-mono-num font-bold" fontSize="13" fill="#059669">
              2 4
            </text>
            <line x1="20" y1="59" x2="80" y2="59" stroke={INK} strokeWidth="1.4" />
            <text x="69" y="73" textAnchor="middle" className="font-mono-num font-bold" fontSize="13" fill="#2563EB">
              6 / 6
            </text>
            <line x1="20" y1="77" x2="80" y2="77" stroke={INK} strokeWidth="1.4" />
            <text x="69" y="90" textAnchor="middle" className="font-mono-num font-bold" fontSize="12.5" fill="#059669">
              0
            </text>
          </g>

          <Stickman
            x={156}
            y={150}
            scale={0.68}
            pose="sunglasses"
            armL={[-15, 16]}
            armR={[16, 4]}
            legL={[-8, 44]}
            legR={[8, 44]}
          />
          <text x="200" y="158" textAnchor="middle" className="font-game" fontSize="11.5" fill="#059669">
            십 위 8!
          </text>
          <text x="200" y="175" textAnchor="middle" className="font-game" fontSize="13.5" fill="#2563EB">
            몫 = 82!
          </text>

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11" fill="#9A3412">
            2 &lt; 3이면 24÷3=8을 십의 자리 위에 적자!
          </text>
        </svg>
      );
    }

    /* 08차시 함정. 몫의 중간에 0이 들어가는 경우! 612 ÷ 3 = 204 */
    case 'division_3by1_zero_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF7ED')} />

          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill="#DC2626">
            중간 0 빼먹으면 구멍에 풍덩!!
          </text>

          {/* Left: Missing 0 pitfall where Jollaman falls head-first into a pit */}
          <g transform="translate(18, 44)">
            <text x="34" y="14" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
              2
            </text>
            {/* Black pit where 0 should be */}
            <ellipse cx="52" cy="11" rx="8" ry="5" fill={INK} />
            <text x="70" y="14" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
              4
            </text>
            <path d="M 18 39 Q 22 29 20 19 L 82 19" fill="none" stroke={INK} strokeWidth="2.2" />
            <text x="8" y="36" className="font-game" fontSize="15" fill={INK}>
              3
            </text>
            <text x="34" y="36" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
              6
            </text>
            <text x="52" y="36" textAnchor="middle" className="font-game" fontSize="15" fill="#DC2626">
              1
            </text>
            <text x="70" y="36" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
              2
            </text>
            <text x="34" y="54" textAnchor="middle" className="font-mono-num font-bold" fontSize="13" fill="#64748B">
              6
            </text>
            <line x1="22" y1="59" x2="78" y2="59" stroke={INK} strokeWidth="1.4" />
            <text x="61" y="73" textAnchor="middle" className="font-mono-num font-bold" fontSize="13" fill="#DC2626">
              12
            </text>
          </g>

          {/* Panicked Jollaman falling upside-down! */}
          <Stickman
            x={54}
            y={156}
            scale={0.68}
            rotate={155}
            pose="panic"
            sweat
            armL={[-16, 4]}
            armR={[16, 4]}
            legL={[-10, 40]}
            legR={[10, 40]}
          />
          <text x="62" y="182" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            “으악 24가 됐어!!”
          </text>

          {/* Rescue arrow bridging left to right */}
          <path d="M 96 68 Q 118 44 148 56" fill="none" stroke="#059669" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M 142 51 L 150 57 L 141 60" fill="none" stroke="#059669" strokeWidth="2.6" strokeLinecap="round" />

          {/* Right: Rescued 204! */}
          <g transform="translate(142, 44)">
            <text x="32" y="14" textAnchor="middle" className="font-game" fontSize="18" fill="#059669">
              2
            </text>
            <circle cx="52" cy="8" r="11" fill="#FEF08A" stroke="#DC2626" strokeWidth="2.2" />
            <text x="52" y="14" textAnchor="middle" className="font-game" fontSize="18" fill="#DC2626">
              0
            </text>
            <text x="72" y="14" textAnchor="middle" className="font-game" fontSize="18" fill="#059669">
              4
            </text>
            <path d="M 16 39 Q 20 29 18 19 L 84 19" fill="none" stroke={INK} strokeWidth="2.2" />
            <text x="6" y="36" className="font-game" fontSize="15" fill={INK}>
              3
            </text>
            <text x="32" y="36" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
              6
            </text>
            <text x="52" y="36" textAnchor="middle" className="font-game" fontSize="15" fill="#DC2626">
              1
            </text>
            <text x="72" y="36" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
              2
            </text>
          </g>
          <text x="180" y="108" textAnchor="middle" className="font-game" fontSize="10.5" fill="#059669">
            1÷3 못 나눠? 0 쓰고 2 내려!
          </text>
          <HeroJMan variant="super_stand" x={156} y={148} scale={0.68} bwMode={isBw} />
          <text x="204" y="156" textAnchor="middle" className="font-game" fontSize="15" fill="#059669">
            204!
          </text>

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.5" fill="#9A3412">
            중간을 못 나눌 땐 ‘0’을 채워 자릿값을 지키자!
          </text>
        </svg>
      );
    }

    /* 11. 역돌리기 검산 치트키! 19 ÷ 4 = 4 ... 3 — 영상 캡처 (금빛 검산 직전 계산 완료 단계) */
    case 'division_check_verify': {
      return (
        <DivVideoFinalCapture
          inkMode={inkMode}
          tone="emerald"
          dividend={19}
          divisor={4}
          jollaman={{ variant: 'strange_dual' }}
          tipBar="19÷4 = 4 … 3! 검산: 4×4+3 = 19 ✓"
        />
      );
    }

    /* 12. 최종 보스! 나눗셈 3관문 (다크&골드 보스 스테이지!) */
    case 'division_boss': {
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

          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="13.5" fill={bwMode ? INK : lightMode ? '#B45309' : '#FACC15'}>
            최종 보스! 나눗셈 3관문
          </text>

          {/* 3 Gold-shadowed Boss Challenge Podiums */}
          <g transform="translate(46, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              1관문
            </text>
            <text x="-1" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              612 ÷ 3
            </text>
            <text x="-1" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              중간 0!
            </text>
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              2관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              □÷5=14…3
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              검산 □=?
            </text>
          </g>
          <g transform="translate(194, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              3관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              나머지 5
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              최소 나눈수?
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
            “중간 0 · 검산 · 나머지&lt;수!”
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

    case 'division_praise':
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
            3학년 2학기 2단원 완주!!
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
            멋진 도전자, 나눗셈 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10.2" fill="#334155">
            3-2 나눗셈 개념 포카 완전 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 나눗셈 챔피언 등극!!
          </text>
        </svg>
      );
    }
  }
};
