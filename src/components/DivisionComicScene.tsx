import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';
import { HeroJMan, HeroJManVariant } from './HeroJManVariants';
import { analyzeDivBible } from '../utils/divBibleEngine';

interface DivisionComicSceneProps {
  sceneType: EpisodeSceneType;
  inkMode?: PrintInkMode;
}

const INK = '#141B29';
const BLUE_INK = '#2563EB';
const RED_2F = '#DC2626';
const GOLD_SUM = '#CA8A04';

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

type DivStageTone = 'blue' | 'emerald' | 'gold' | 'hazard';

interface DivJollaSpec {
  variant?: HeroJManVariant;
  pose?: StickPose;
  flip?: boolean;
  armL?: [number, number];
  armR?: [number, number];
  x?: number;
  y?: number;
  scale?: number;
  sweat?: boolean;
  speech?: string;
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
    railStroke: 'rgba(255, 255, 255, 0.55)',
    railLabel: '#1D4ED8',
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
    railStroke: 'rgba(255, 255, 255, 0.55)',
    railLabel: '#B45309',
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
    railLabel: '#C2410C',
    activeFill: '#EA580C',
    barStroke: '#EA580C',
    barText: '#9A3412',
  },
};

const DIV_VIDEO_COL_X = [72, 102, 132] as const;
const DIV_VIDEO_COL_STEP = 30;

const JManThoughtBubble: React.FC<{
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

const DivVideoFinalCapture: React.FC<{
  inkMode: PrintInkMode;
  tone: DivStageTone;
  dividend: number;
  divisor: number;
  jollaman: DivJollaSpec;
  rightPanel?: React.ReactNode;
  verifyBar?: { expr: string; accent?: string };
  tipBar?: string;
}> = ({ inkMode, tone, dividend, divisor, jollaman, rightPanel, verifyBar, tipBar }) => {
  const lightMode = inkMode !== 'full';
  const bwMode = inkMode === 'bw_worksheet';
  const palette = DIV_STAGE_PALETTE[tone];
  const math = analyzeDivBible(dividend, divisor, { suppressUnderQTrap: true });
  const subRoundIndexByRound = math.rounds.map((r, idx) =>
    r.isEndingZero || r.isMiddleZero
      ? -1
      : math.rounds.slice(0, idx).filter((prev) => !prev.isEndingZero && !prev.isMiddleZero).length
  );
  const subRoundsCount = math.rounds.filter((r) => !r.isEndingZero && !r.isMiddleZero).length;
  const isThreeSteps = subRoundsCount >= 3;
  const hasBottomBar = Boolean(tipBar || verifyBar);
  const expanded = !hasBottomBar;
  const isOneRound = subRoundsCount === 1;

  const qY = isThreeSteps ? (expanded ? 35 : 33) : expanded ? (isOneRound ? 48 : 39) : isOneRound ? 39 : 33;
  const roofY = isThreeSteps ? (expanded ? 40 : 37) : expanded ? (isOneRound ? 55 : 45) : isOneRound ? 45 : 39;
  const divY = isThreeSteps ? (expanded ? 59 : 54) : expanded ? (isOneRound ? 82 : 67) : isOneRound ? 70 : 60;
  const slots = isThreeSteps
    ? expanded
      ? [
          { prodY: 82, lineY: 88, remY: 109 },
          { prodY: 132, lineY: 138, remY: 159 },
          { prodY: 182, lineY: 188, remY: 210 },
        ]
      : [
          { prodY: 73, lineY: 77, remY: 95 },
          { prodY: 112, lineY: 116, remY: 134 },
          { prodY: 151, lineY: 155, remY: 174 },
        ]
    : expanded
    ? isOneRound
      ? [
          { prodY: 118, lineY: 128, remY: 166 },
          { prodY: 168, lineY: 176, remY: 204 },
        ]
      : [
          { prodY: 95, lineY: 102, remY: 131 },
          { prodY: 160, lineY: 167, remY: 196 },
        ]
    : isOneRound
    ? [
        { prodY: 103, lineY: 112, remY: 144 },
        { prodY: 148, lineY: 156, remY: 178 },
      ]
    : [
        { prodY: 86, lineY: 93, remY: 119 },
        { prodY: 145, lineY: 152, remY: 176 },
      ];

  const divX = math.isThreeDigit ? 33 : 63;
  const bracketLeftX = math.isThreeDigit ? 50 : 80;
  const bracketRightX = 148;
  const bracketDrop = expanded ? (isOneRound ? 33 : 29) : isOneRound ? 28 : 25;
  const activeColIdx = math.rounds[math.rounds.length - 1]?.colIdx ?? 2;
  const activeFill = bwMode ? INK : palette.activeFill;
  const hillTop = expanded ? 200 : 182;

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

      {/* Rolling Hill */}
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
              y1="19"
              x2={DIV_VIDEO_COL_X[idx]}
              y2={hillTop + 8}
              stroke={lightMode ? '#CBD5E1' : palette.railStroke}
              strokeWidth="1.1"
              strokeDasharray="3 3"
            />
            <text
              x={DIV_VIDEO_COL_X[idx]}
              y={expanded ? (isThreeSteps ? 14 : 16) : 12}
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
        d={`M ${bracketLeftX - 5} ${roofY + bracketDrop} Q ${bracketLeftX + 7} ${roofY + Math.round(bracketDrop * 0.46)} ${bracketLeftX + 1} ${roofY} L ${bracketRightX} ${roofY}`}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="4.6"
        strokeLinecap="round"
      />
      <path
        d={`M ${bracketLeftX - 5} ${roofY + bracketDrop} Q ${bracketLeftX + 7} ${roofY + Math.round(bracketDrop * 0.46)} ${bracketLeftX + 1} ${roofY} L ${bracketRightX} ${roofY}`}
        fill="none"
        stroke={INK}
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Divisor */}
      <text
        x={divX}
        y={divY}
        textAnchor="middle"
        className="font-mono-num font-bold"
        fontSize={isThreeSteps ? 19 : 21}
        fill={activeFill}
        stroke="#FFFFFF"
        strokeWidth="3.4"
        paintOrder="stroke"
      >
        {math.divisor}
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

      {/* Completed Quotient Digits (with red 0-brick for middle/ending zero) */}
      {math.rounds.map((r, rIdx) => {
        const isLast = rIdx === math.rounds.length - 1;
        if (r.isEndingZero || r.isMiddleZero) {
          return (
            <g key={`dvc-qb-${r.colIdx}`} transform={`translate(${DIV_VIDEO_COL_X[r.colIdx]}, ${qY - 6})`}>
              <rect
                x="-11.5"
                y="-10"
                width="23"
                height="20"
                rx="3.5"
                fill={bwMode ? '#FFFFFF' : '#FEE2E2'}
                stroke={bwMode ? INK : RED_2F}
                strokeWidth="2"
              />
              <text
                x="0"
                y="6"
                textAnchor="middle"
                className="font-mono-num font-bold"
                fontSize="16.5"
                fill={bwMode ? INK : RED_2F}
              >
                0
              </text>
            </g>
          );
        }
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
        const prevSubIdx = rIdx > 0 ? math.rounds.slice(0, rIdx).filter((prev) => !prev.isEndingZero && !prev.isMiddleZero).length - 1 : -1;
        const prevSlot = prevSubIdx >= 0 ? slots[prevSubIdx] : null;
        const prevRound = rIdx > 0 ? math.rounds[rIdx - 1] : null;

        if (r.isMiddleZero) {
          return null;
        }

        const subIdx = subRoundIndexByRound[rIdx];
        const slot = slots[Math.min(slots.length - 1, Math.max(0, subIdx))];
        const prodDigits = String(r.product).split('');
        const prodSpanCols = Math.max(
          prodDigits.length - 1,
          r.prevRemainder >= 10
            ? 2
            : r.prevRemainder > 0 || (r.includesSkippedLeading && math.isThreeDigit) || Boolean(prevRound?.isMiddleZero)
            ? 1
            : 0
        );
        const effectiveLeftCol = Math.max(0, r.colIdx - prodSpanCols);
        const minusX = DIV_VIDEO_COL_X[effectiveLeftCol] - 16;
        const barLeft = minusX - 10;
        const barRight = bracketRightX;
        const roundFill = isLast ? activeFill : INK;
        const remDigits = String(r.remainderAfter).split('');

        return (
          <g key={`dvc-round-${rIdx}`}>
            {rIdx > 0 && prevSlot && (
              <g>
                {prevRound?.isMiddleZero && (
                  <text
                    x={DIV_VIDEO_COL_X[prevRound.colIdx]}
                    y={prevSlot.remY}
                    textAnchor="middle"
                    className="font-mono-num font-bold"
                    fontSize={isThreeSteps ? 17.5 : 19}
                    fill={roundFill}
                    stroke="#FFFFFF"
                    strokeWidth="3"
                    paintOrder="stroke"
                  >
                    {prevRound.topDigit}
                  </text>
                )}
                {r.isEndingZero && r.remainderAfter > 0 && !bwMode && (
                  <circle
                    cx={DIV_VIDEO_COL_X[r.colIdx]}
                    cy={prevSlot.remY - 6}
                    r="11.5"
                    fill="rgba(250, 204, 21, 0.28)"
                    stroke={GOLD_SUM}
                    strokeWidth="1.6"
                  />
                )}
                <text
                  x={DIV_VIDEO_COL_X[r.colIdx]}
                  y={prevSlot.remY}
                  textAnchor="middle"
                  className="font-mono-num font-bold"
                  fontSize={isThreeSteps ? 17.5 : 19}
                  fill={r.isEndingZero ? activeFill : roundFill}
                  stroke="#FFFFFF"
                  strokeWidth="3"
                  paintOrder="stroke"
                >
                  {r.topDigit}
                </text>
              </g>
            )}

            {!r.isEndingZero && (
              <>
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
                {(r.remainderAfter > 0 || isLast) &&
                  remDigits.map((rch, remIdx) => {
                    const offsetCols = remDigits.length - 1 - remIdx;
                    return (
                      <text
                        key={`dvc-rem-${rIdx}-${remIdx}`}
                        x={DIV_VIDEO_COL_X[r.colIdx] - offsetCols * DIV_VIDEO_COL_STEP}
                        y={slot.remY}
                        textAnchor="middle"
                        className="font-mono-num font-bold"
                        fontSize={isThreeSteps ? 17.5 : 19}
                        fill={isLast ? activeFill : INK}
                        stroke="#FFFFFF"
                        strokeWidth="3"
                        paintOrder="stroke"
                      >
                        {rch}
                      </text>
                    );
                  })}
              </>
            )}
          </g>
        );
      })}

      {rightPanel}

      {/* Right-Side J-man / HeroJMan */}
      {(() => {
        const jx = jollaman.x ?? 205;
        const jy = (jollaman.y ?? 144) + (expanded ? 14 : 0);
        const speechCx = Math.min(204, Math.max(40, jx - 4));
        return (
          <>
            {jollaman.speech && (
              <g transform={`translate(${speechCx}, ${jy - 28})`}>
                <rect
                  x="-26"
                  y="-10"
                  width="52"
                  height="16"
                  rx="4"
                  fill="#FFFFFF"
                  stroke={bwMode ? INK : palette.barStroke}
                  strokeWidth="1.6"
                />
                <polygon
                  points="0,6 5,11 8,6"
                  fill="#FFFFFF"
                  stroke={bwMode ? INK : palette.barStroke}
                  strokeWidth="1.3"
                />
                <line x1="1" y1="6" x2="7.5" y2="6" stroke="#FFFFFF" strokeWidth="2.2" />
                <text
                  x="0"
                  y="1.2"
                  textAnchor="middle"
                  className="font-game"
                  fontSize="8.4"
                  fill={bwMode ? INK : palette.barText}
                >
                  {jollaman.speech}
                </text>
              </g>
            )}
            {jollaman.variant ? (
              <HeroJMan
                variant={jollaman.variant}
                x={jx}
                y={jy}
                scale={jollaman.scale ?? 0.60}
                flip={jollaman.flip}
                bwMode={bwMode}
              />
            ) : (
              <Stickman
                x={jx}
                y={jy}
                scale={jollaman.scale ?? 0.62}
                pose={jollaman.pose ?? 'sunglasses'}
                armL={jollaman.armL}
                armR={jollaman.armR}
                sweat={jollaman.sweat ?? false}
              />
            )}
          </>
        );
      })()}

      {/* Large Bottom Verification Bar */}
      {verifyBar && (
        <g transform="translate(8, 191)">
          <rect x="1.5" y="1.5" width="224" height="31" rx="5" fill={lightMode ? '#CBD5E1' : INK} />
          <rect
            x="0"
            y="0"
            width="224"
            height="31"
            rx="5"
            fill="#FFFFFF"
            stroke={bwMode ? INK : verifyBar.accent ?? '#D97706'}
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
            확인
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
      )}

      {/* Bottom Summary Bar */}
      {tipBar && (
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
      )}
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
          <rect x="0" y="0" width="240" height="230" fill={softBg('#BAE6FD')} />
          <g opacity={isLightPrint ? '0.45' : '0.68'}>
            <polygon points="120,104 0,0 44,0" fill={softBg('#E0F2FE')} />
            <polygon points="120,104 88,0 144,0" fill={softBg('#E0F2FE')} />
            <polygon points="120,104 190,0 240,0 240,34" fill={softBg('#E0F2FE')} />
          </g>
          <path d="M 0 182 Q 72 175 145 181 T 240 178 L 240 230 L 0 230 Z" fill={softBg('#86EFAC')} />
          <path d="M 0 192 Q 110 187 240 191 L 240 230 L 0 230 Z" fill={softBg('#4ADE80')} />

          {/* Clean floating headline */}
          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.2" fill={isBw ? INK : '#1D4ED8'}>
            10원 동전 6개를 3명이 나누면?
          </text>

          {/* Big equation with curved arrow swooping the 0 over */}
          <text x="58" y="68" textAnchor="middle" className="font-game" fontSize="24" fill={INK}>
            <tspan fill={isBw ? INK : BLUE_INK}>6</tspan>
            <tspan fill={isBw ? INK : RED_2F}>0</tspan> ÷ 3 ={' '}
          </text>
          <text x="150" y="68" textAnchor="middle" className="font-game" fontSize="28" fill={isBw ? INK : '#059669'}>
            2
          </text>
          <text x="172" y="68" textAnchor="middle" className="font-game" fontSize="28" fill={isBw ? INK : RED_2F}>
            0
          </text>

          {/* Red arch arrow carrying 0 to the end */}
          <path d="M 39 46 Q 105 23 170 43" fill="none" stroke={isBw ? INK : RED_2F} strokeWidth="2.3" strokeLinecap="round" />
          <path d="M 164 38 L 172 44 L 164 47" fill="none" stroke={isBw ? INK : RED_2F} strokeWidth="2.3" strokeLinecap="round" />
          <text x="106" y="34" textAnchor="middle" className="font-game" fontSize="9.8" fill={isBw ? INK : RED_2F}>
            0 하나 떼고 다시 쏙!
          </text>

          {/* Mix of Super, Classic & Iron J-man catching 2x 10-won coins each */}
          {[0, 1, 2].map((i) => {
            const sx = 46 + i * 74;
            return (
              <g key={i}>
                <Coin10 x={sx - 11} y={100} r={9.5} fill={isLightPrint ? '#FFFFFF' : '#FDE047'} />
                <Coin10 x={sx + 11} y={100} r={9.5} fill={isLightPrint ? '#FFFFFF' : '#FDE047'} />
                {i === 0 ? (
                  <HeroJMan variant="super_stand" x={sx} y={139} scale={0.7} bwMode={isBw} />
                ) : i === 2 ? (
                  <HeroJMan variant="iron_fly" x={sx} y={138} scale={0.66} bwMode={isBw} />
                ) : (
                  <Stickman
                    x={sx}
                    y={139}
                    scale={0.74}
                    pose="sunglasses"
                    armL={[-13, 1]}
                    armR={[13, 1]}
                    legL={[-8, 46]}
                    legR={[8, 46]}
                  />
                )}
                <text x={sx} y={124} textAnchor="middle" className="font-game" fontSize="9.5" fill={isBw ? INK : '#1D4ED8'}>
                  20원!
                </text>
              </g>
            );
          })}

          {/* Bottom Verify Bar */}
          <g transform="translate(8, 191)">
            <rect x="1.5" y="1.5" width="224" height="31" rx="5" fill={shadowInk} />
            <rect x="0" y="0" width="224" height="31" rx="5" fill="#FFFFFF" stroke={isBw ? INK : BLUE_INK} strokeWidth="2.2" />
            <rect x="7" y="5.5" width="36" height="20" rx="4" fill={isBw ? '#FFFFFF' : '#DBEAFE'} stroke={isBw ? INK : BLUE_INK} strokeWidth="1.6" />
            <text x="25" y="19.5" textAnchor="middle" className="font-game" fontSize="10.8" fill={isBw ? INK : '#1E40AF'}>
              원리
            </text>
            <text x="133" y="20" textAnchor="middle" className="font-mono-num font-bold" fontSize="12.6" fill={isBw ? INK : '#1E40AF'}>
              6÷3=2 → 60÷3=20
            </text>
          </g>
        </svg>
      );
    }

    /* 02. 남은 10원은 1원 10개로 쪼개! 50 ÷ 2 = 25 */
    case 'division_tens_split': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#BAE6FD')} />
          <g opacity={isLightPrint ? '0.45' : '0.68'}>
            <polygon points="120,104 0,0 44,0" fill={softBg('#E0F2FE')} />
            <polygon points="120,104 88,0 144,0" fill={softBg('#E0F2FE')} />
            <polygon points="120,104 190,0 240,0 240,34" fill={softBg('#E0F2FE')} />
          </g>
          <path d="M 0 182 Q 72 175 145 181 T 240 178 L 240 230 L 0 230 Z" fill={softBg('#86EFAC')} />
          <path d="M 0 192 Q 110 187 240 191 L 240 230 L 0 230 Z" fill={softBg('#4ADE80')} />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="13.2" fill={isBw ? INK : '#047857'}>
            50 ÷ 2! 남은 10원 쪼개기 변신!
          </text>

          {/* Left: 40 split + 1 leftover 10-won coin getting karate-chopped */}
          <Coin10 x={26} y={52} r={8.5} fill={isLightPrint ? '#FFFFFF' : '#FDE047'} />
          <Coin10 x={46} y={52} r={8.5} fill={isLightPrint ? '#FFFFFF' : '#FDE047'} />
          <Coin10 x={26} y={74} r={8.5} fill={isLightPrint ? '#FFFFFF' : '#FDE047'} />
          <Coin10 x={46} y={74} r={8.5} fill={isLightPrint ? '#FFFFFF' : '#FDE047'} />
          <text x="36" y="96" textAnchor="middle" className="font-game" fontSize="9.5" fill={isBw ? INK : '#047857'}>
            20원씩!
          </text>

          {/* Karate Kick J-man kicking the leftover 10-won coin */}
          <HeroJMan variant="karate_kick" x={36} y={132} scale={0.74} bwMode={isBw} />
          <text x="72" y="112" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : RED_2F}>
            이얍!!
          </text>
          {/* Cracked 10-won coin */}
          <g transform="translate(86, 132)">
            <circle cx="0" cy="0" r="14" fill={isLightPrint ? '#FFFFFF' : '#FCA5A5'} stroke={isBw ? INK : RED_2F} strokeWidth="2.2" />
            <text x="0" y="4.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="11" fill={INK}>
              10
            </text>
            <path d="M -3 -14 L 2 -4 L -4 3 L 2 14" fill="none" stroke={isBw ? INK : RED_2F} strokeWidth="2.2" />
          </g>

          {/* Red curved arrow bursting into 10 x 1-won coins */}
          <path d="M 103 126 Q 124 104 146 114" fill="none" stroke={isBw ? INK : '#EA580C'} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M 140 110 L 148 115 L 139 118" fill="none" stroke={isBw ? INK : '#EA580C'} strokeWidth="2.4" strokeLinecap="round" />

          {/* 10 x 1-won coins split into 5 + 5 */}
          <text x="184" y="98" textAnchor="middle" className="font-game" fontSize="10" fill={isBw ? INK : '#EA580C'}>
            1원 10개로 변신!
          </text>
          {[0, 1, 2, 3, 4].map((i) => (
            <Coin1 key={`t-${i}`} x={152 + i * 16} y={116} r={6.5} fill={isLightPrint ? '#FFFFFF' : '#FED7AA'} />
          ))}
          {[0, 1, 2, 3, 4].map((i) => (
            <Coin1 key={`b-${i}`} x={152 + i * 16} y={134} r={6.5} fill={isLightPrint ? '#FFFFFF' : '#FED7AA'} />
          ))}
          <text x="184" y="154" textAnchor="middle" className="font-game" fontSize="10.5" fill={isBw ? INK : '#059669'}>
            5원씩 더!
          </text>

          {/* Clean result card at top-right */}
          <rect x="131" y="36" width="96" height="40" rx="4" fill={shadowInk} />
          <rect x="128" y="33" width="96" height="40" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="176" y="59" textAnchor="middle" className="font-game" fontSize="15.5" fill={INK}>
            <tspan fill={isBw ? INK : '#059669'}>20</tspan> + <tspan fill={isBw ? INK : '#EA580C'}>5</tspan> = <tspan fill={isBw ? INK : RED_2F}>25!</tspan>
          </text>

          {/* Bottom Verify Bar */}
          <g transform="translate(8, 191)">
            <rect x="1.5" y="1.5" width="224" height="31" rx="5" fill={shadowInk} />
            <rect x="0" y="0" width="224" height="31" rx="5" fill="#FFFFFF" stroke={isBw ? INK : '#059669'} strokeWidth="2.2" />
            <rect x="7" y="5.5" width="36" height="20" rx="4" fill={isBw ? '#FFFFFF' : '#D1FAE5'} stroke={isBw ? INK : '#059669'} strokeWidth="1.6" />
            <text x="25" y="19.5" textAnchor="middle" className="font-game" fontSize="10.8" fill={isBw ? INK : '#065F46'}>
              확인
            </text>
            <text x="133" y="20" textAnchor="middle" className="font-mono-num font-bold" fontSize="12.6" fill={isBw ? INK : '#065F46'}>
              2 × 25 = 50 (10→1×10)
            </text>
          </g>
        </svg>
      );
    }

    /* 04. 내림 없는 세로셈 (48 ÷ 2 = 24) — 4-1-3 통일 레이아웃 */
    case 'division_2by1_exact': {
      return (
        <DivVideoFinalCapture
          inkMode={inkMode}
          tone="blue"
          dividend={48}
          divisor={2}
          rightPanel={
            <JManThoughtBubble bwMode={isBw} strokeColor={BLUE_INK} x={166} y={38} w={68} h={74} dotX={202}>
              <text x="200" y="56" textAnchor="middle" className="font-game" fontSize="9" letterSpacing="-0.55" fill={isBw ? INK : '#475569'}>
                십→일 순서!
              </text>
              <line x1="171" y1="63" x2="229" y2="63" stroke={isBw ? '#CBD5E1' : '#DBEAFE'} strokeWidth="1.2" strokeDasharray="2 2" />
              <text x="200" y="80" textAnchor="middle" className="font-mono-num font-bold" fontSize="10.8" letterSpacing="-0.5" fill={isBw ? INK : '#1E40AF'}>
                4÷2=2
              </text>
              <text x="200" y="100" textAnchor="middle" className="font-mono-num font-bold" fontSize="10.8" letterSpacing="-0.5" fill={isBw ? INK : '#047857'}>
                8÷2=4
              </text>
            </JManThoughtBubble>
          }
          verifyBar={{ expr: '2 × 24 = 48', accent: BLUE_INK }}
          jollaman={{ variant: 'super_stand', x: 205, y: 144, scale: 0.6 }}
        />
      );
    }

    /* 05. 두÷한 끝판왕! 내림○ · 나머지○ (74 ÷ 3 = 24 … 2) — 4-1-3 통일 레이아웃 */
    case 'division_2by1_regroup': {
      return (
        <DivVideoFinalCapture
          inkMode={inkMode}
          tone="emerald"
          dividend={74}
          divisor={3}
          rightPanel={
            <JManThoughtBubble bwMode={isBw} strokeColor="#059669" x={166} y={38} w={68} h={74} dotX={202}>
              <text x="200" y="56" textAnchor="middle" className="font-game" fontSize="8.8" letterSpacing="-0.55" fill={isBw ? INK : '#475569'}>
                남은1+4→14
              </text>
              <line x1="171" y1="63" x2="229" y2="63" stroke={isBw ? '#CBD5E1' : '#D1FAE5'} strokeWidth="1.2" strokeDasharray="2 2" />
              <text x="200" y="80" textAnchor="middle" className="font-mono-num font-bold" fontSize="10.2" letterSpacing="-0.55" fill={isBw ? INK : '#047857'}>
                3×4=12⭕
              </text>
              <text x="200" y="100" textAnchor="middle" className="font-mono-num font-bold" fontSize="10.2" letterSpacing="-0.55" fill={isBw ? INK : RED_2F}>
                3×5=15❌
              </text>
            </JManThoughtBubble>
          }
          verifyBar={{ expr: '3×24=72, 72+2=74', accent: '#059669' }}
          jollaman={{ variant: 'strange_shield', x: 205, y: 144, scale: 0.58 }}
        />
      );
    }

    /* 09차시 함정. 몫의 끝에 0이 들어가는 경우! 641 ÷ 2 = 320 … 1 — 4-1-3 통일 레이아웃 */
    case 'division_vertical_trap': {
      return (
        <DivVideoFinalCapture
          inkMode={inkMode}
          tone="hazard"
          dividend={641}
          divisor={2}
          rightPanel={
            <JManThoughtBubble bwMode={isBw} strokeColor="#EA580C" x={166} y={50} w={68} h={62} dotX={202}>
              <text x="200" y="73" textAnchor="middle" className="font-mono-num font-bold" fontSize="10.4" letterSpacing="-0.55" fill={isBw ? INK : RED_2F}>
                1&lt;2→일0!
              </text>
              <line x1="171" y1="81" x2="229" y2="81" stroke={isBw ? '#CBD5E1' : '#FED7AA'} strokeWidth="1.2" strokeDasharray="2 2" />
              <text x="200" y="99" textAnchor="middle" className="font-game" fontSize="9.8" letterSpacing="-0.55" fill={isBw ? INK : '#B45309'}>
                32❌→320⭕
              </text>
            </JManThoughtBubble>
          }
          verifyBar={{ expr: '2×320=640, 640+1=641', accent: '#EA580C' }}
          jollaman={{ variant: 'strange_dual', x: 205, y: 144, scale: 0.58 }}
        />
      );
    }

    /* 1차시 ①. 교과서 개념: 몫과 나머지 & 세로로 쓰기! 13 ÷ 4 = 3 … 1 */
    case 'division_remainder_basic': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#BAE6FD')} />
          <g opacity={isLightPrint ? '0.45' : '0.68'}>
            <polygon points="120,104 0,0 44,0" fill={softBg('#E0F2FE')} />
            <polygon points="120,104 88,0 144,0" fill={softBg('#E0F2FE')} />
            <polygon points="120,104 190,0 240,0 240,34" fill={softBg('#E0F2FE')} />
          </g>
          <path d="M 0 182 Q 72 175 145 181 T 240 178 L 240 230 L 0 230 Z" fill={softBg('#86EFAC')} />
          <path d="M 0 192 Q 110 187 240 191 L 240 230 L 0 230 Z" fill={softBg('#4ADE80')} />

          {/* Top Textbook Horizontal Equation with Quotient & Remainder Labels */}
          <rect x="14" y="10" width="214" height="44" rx="5" fill={shadowInk} />
          <rect x="12" y="8" width="214" height="44" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="118" y="30" textAnchor="middle" className="font-game" fontSize="18.5" fill={INK}>
            13 ÷ 4 = <tspan fill={isBw ? INK : BLUE_INK}>3</tspan> … <tspan fill={isBw ? INK : RED_2F}>1</tspan>
          </text>
          <text x="132" y="45" textAnchor="middle" className="font-game" fontSize="9.8" fill={isBw ? INK : BLUE_INK}>
            ↑ 몫
          </text>
          <text x="172" y="45" textAnchor="middle" className="font-game" fontSize="9.8" fill={isBw ? INK : RED_2F}>
            ↑ 나머지
          </text>

          {/* Left: 4 equal shares of 3 + 1 leftover candy */}
          {[0, 1, 2, 3].map((i) => {
            const col = i % 2;
            const row = Math.floor(i / 2);
            const cx = 30 + col * 36;
            const cy = 78 + row * 34;
            return (
              <g key={i} transform={`translate(${cx}, ${cy})`}>
                <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke={isBw ? INK : BLUE_INK} strokeWidth="1.8" />
                <text x="0" y="4" textAnchor="middle" className="font-game" fontSize="10.5" fill={isBw ? INK : BLUE_INK}>
                  3개
                </text>
              </g>
            );
          })}
          {/* 1 lonely leftover */}
          <g transform="translate(36, 154)">
            <circle cx="0" cy="0" r="10.5" fill={isBw ? '#FFFFFF' : '#FCA5A5'} stroke={INK} strokeWidth="1.8" />
            <circle cx="-3" cy="-2" r="1.4" fill={INK} />
            <circle cx="3" cy="-2" r="1.4" fill={INK} />
            <path d="M -3 4 Q 0 1 3 4" fill="none" stroke={INK} strokeWidth="1.4" />
          </g>
          <text x="72" y="158" textAnchor="middle" className="font-game" fontSize="10.8" fill={isBw ? INK : RED_2F}>
            남는 1!
          </text>

          {/* Middle Blue Badge Arrow: 세로로 쓰기 */}
          <path d="M 96 106 L 122 106" stroke={isBw ? INK : BLUE_INK} strokeWidth="3.2" strokeLinecap="round" />
          <path d="M 116 100 L 124 106 L 116 112" fill="none" stroke={isBw ? INK : BLUE_INK} strokeWidth="2.8" strokeLinecap="round" />
          <text x="109" y="96" textAnchor="middle" className="font-game" fontSize="9.5" fill={isBw ? INK : '#1D4ED8'}>
            세로!
          </text>

          {/* Right: Textbook Vertical Division 4 ) 13 */}
          <rect x="131" y="64" width="97" height="120" rx="5" fill={shadowInk} />
          <rect x="128" y="61" width="97" height="120" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />

          <text x="176" y="82" textAnchor="middle" className="font-game" fontSize="16" fill={isBw ? INK : BLUE_INK}>
            3
          </text>
          <text x="204" y="80" textAnchor="middle" className="font-game" fontSize="9.5" fill={isBw ? INK : BLUE_INK}>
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

          <circle cx="177" cy="151" r="10.5" fill={isBw ? '#FFFFFF' : '#FEE2E2'} stroke={isBw ? INK : RED_2F} strokeWidth="1.9" />
          <text x="177" y="156" textAnchor="middle" className="font-game" fontSize="15" fill={isBw ? INK : RED_2F}>
            1
          </text>
          <text x="204" y="154" textAnchor="middle" className="font-game" fontSize="9" fill={isBw ? INK : RED_2F}>
            ←나머지
          </text>

          <text x="176" y="175" textAnchor="middle" className="font-body font-bold" fontSize="8.5" fill={isBw ? INK : '#059669'}>
            나머지 1 &lt; 나누는 수 4
          </text>

          {/* Bottom Verify Bar */}
          <g transform="translate(8, 191)">
            <rect x="1.5" y="1.5" width="224" height="31" rx="5" fill={shadowInk} />
            <rect x="0" y="0" width="224" height="31" rx="5" fill="#FFFFFF" stroke={isBw ? INK : BLUE_INK} strokeWidth="2.2" />
            <rect x="7" y="5.5" width="36" height="20" rx="4" fill={isBw ? '#FFFFFF' : '#FEF3C7'} stroke={isBw ? INK : '#D97706'} strokeWidth="1.6" />
            <text x="25" y="19.5" textAnchor="middle" className="font-game" fontSize="10.8" fill={isBw ? INK : '#B45309'}>
              확인
            </text>
            <text x="133" y="20" textAnchor="middle" className="font-mono-num font-bold" fontSize="12.6" fill={isBw ? INK : '#1E40AF'}>
              4×3=12, 12+1=13
            </text>
          </g>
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
          <rect x="0" y="184" width="240" height="46" fill={isLightPrint ? '#F8FAFC' : '#334155'} />
          <line x1="0" y1="184" x2="240" y2="184" stroke={isLightPrint ? INK : '#94A3B8'} strokeWidth="2" />

          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="12.5" fill={yellowText}>
            “23 ÷ 4 = 4 … 7 이라구?!”
          </text>

          {/* Giant 7 zapping Jollaman */}
          <g transform="translate(52, 70)">
            <text x="0" y="0" textAnchor="middle" className="font-game" fontSize="48" fill={isLightPrint ? '#E2E8F0' : '#64748B'} stroke="#EF4444" strokeWidth="1.5">
              7
            </text>
            <line x1="-18" y1="-34" x2="18" y2="4" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />
            <line x1="18" y1="-34" x2="-18" y2="4" stroke="#EF4444" strokeWidth="4" strokeLinecap="round" />
            <text x="0" y="20" textAnchor="middle" className="font-game" fontSize="10" fill={isLightPrint ? RED_2F : '#FCA5A5'}>
              4보다 크잖아!!
            </text>
          </g>

          <path d="M 52 94 L 42 108 L 54 110 L 44 122" fill="none" stroke={isBw ? INK : '#FACC15'} strokeWidth="3" strokeLinecap="round" />
          <text x="86" y="114" textAnchor="middle" className="font-game" fontSize="12.5" fill={isBw ? INK : '#FACC15'}>
            찌릿!! 퍽!
          </text>

          <SkeletonJollaman x={46} y={136} scale={0.84} strokeColor={skelStroke} />

          {/* Sharp white answer card on right */}
          <rect x="131" y="52" width="96" height="114" rx="4" fill={isLightPrint ? '#E2E8F0' : '#FACC15'} />
          <rect x="128" y="49" width="96" height="114" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
          <text x="176" y="70" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : '#059669'}>
            한 번 더 나눠!
          </text>
          <text x="176" y="100" textAnchor="middle" className="font-game" fontSize="16.5" fill={INK}>
            23 ÷ 4
          </text>
          <text x="176" y="126" textAnchor="middle" className="font-game" fontSize="18.5" fill={isBw ? INK : BLUE_INK}>
            = 5 … <tspan fill={isBw ? INK : RED_2F}>3</tspan>
          </text>
          <text x="176" y="150" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : '#059669'}>
            3 &lt; 4 합격!
          </text>

          {/* Bottom Verify Bar */}
          <g transform="translate(8, 191)">
            <rect x="1.5" y="1.5" width="224" height="31" rx="5" fill={isLightPrint ? '#CBD5E1' : '#000000'} />
            <rect x="0" y="0" width="224" height="31" rx="5" fill="#FFFFFF" stroke={isBw ? INK : '#EA580C'} strokeWidth="2.2" />
            <rect x="7" y="5.5" width="36" height="20" rx="4" fill={isBw ? '#FFFFFF' : '#FEF3C7'} stroke={isBw ? INK : '#EA580C'} strokeWidth="1.6" />
            <text x="25" y="19.5" textAnchor="middle" className="font-game" fontSize="10.8" fill={isBw ? INK : '#B45309'}>
              확인
            </text>
            <text x="133" y="20" textAnchor="middle" className="font-mono-num font-bold" fontSize="12" fill={isBw ? INK : '#9A3412'}>
              4×5=20, +3=23 (3&lt;4)
            </text>
          </g>
        </svg>
      );
    }

    /* 08. 나머지 0 = 나누어떨어진다! 24 ÷ 4 = 6 */
    case 'division_exact_zero': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#BAE6FD')} />
          <g opacity={isLightPrint ? '0.45' : '0.68'}>
            <polygon points="120,104 0,0 44,0" fill={softBg('#E0F2FE')} />
            <polygon points="120,104 88,0 144,0" fill={softBg('#E0F2FE')} />
            <polygon points="120,104 190,0 240,0 240,34" fill={softBg('#E0F2FE')} />
          </g>
          <path d="M 0 182 Q 72 175 145 181 T 240 178 L 240 230 L 0 230 Z" fill={softBg('#86EFAC')} />
          <path d="M 0 192 Q 110 187 240 191 L 240 230 L 0 230 Z" fill={softBg('#4ADE80')} />

          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>
            24 ÷ 4 = 6  (나머지 <tspan fill={isBw ? INK : '#059669'}>0!</tspan>)
          </text>

          {/* 4 floating groups of 6 */}
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(${36 + i * 56}, 54)`}>
              <circle cx="0" cy="0" r="19" fill="#FFFFFF" stroke={isBw ? INK : BLUE_INK} strokeWidth="2" />
              <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="14" fill={isBw ? INK : BLUE_INK}>
                6개
              </text>
            </g>
          ))}

          {/* Flying Super J-man presenting sparkling clean empty plate showing 0! */}
          <HeroJMan variant="super_fly" x={58} y={136} scale={0.76} flip bwMode={isBw} />

          {/* Sparkling clean empty plate */}
          <ellipse cx="146" cy="134" rx="44" ry="18" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <ellipse cx="146" cy="134" rx="31" ry="11" fill="none" stroke="#CBD5E1" strokeWidth="1.6" />
          <text x="146" y="139" textAnchor="middle" className="font-game" fontSize="17" fill={isBw ? INK : '#059669'}>
            0!
          </text>
          {/* Sparkles around plate */}
          <path d="M 108 106 L 110 111 L 115 113 L 110 115 L 108 120 L 106 115 L 101 113 L 106 111 Z" fill="#FACC15" />
          <path d="M 188 104 L 190 109 L 195 111 L 190 113 L 188 118 L 186 113 L 181 111 L 186 109 Z" fill="#FACC15" />
          <text x="150" y="102" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : '#059669'}>
            남은 게 하나도 없어!
          </text>

          <text x="150" y="174" textAnchor="middle" className="font-game" fontSize="15.5" fill={isBw ? INK : '#047857'}>
            “나누어떨어진다!”
          </text>

          {/* Bottom Verify Bar */}
          <g transform="translate(8, 191)">
            <rect x="1.5" y="1.5" width="224" height="31" rx="5" fill={shadowInk} />
            <rect x="0" y="0" width="224" height="31" rx="5" fill="#FFFFFF" stroke={isBw ? INK : '#059669'} strokeWidth="2.2" />
            <rect x="7" y="5.5" width="36" height="20" rx="4" fill={isBw ? '#FFFFFF' : '#FEF3C7'} stroke={isBw ? INK : '#059669'} strokeWidth="1.6" />
            <text x="25" y="19.5" textAnchor="middle" className="font-game" fontSize="10.8" fill={isBw ? INK : '#065F46'}>
              확인
            </text>
            <text x="133" y="20" textAnchor="middle" className="font-mono-num font-bold" fontSize="12.6" fill={isBw ? INK : '#065F46'}>
              4 × 6 = 24 (나머지 0!)
            </text>
          </g>
        </svg>
      );
    }

    /* 06. 세÷한 · 세 자리 몫 (내림×·나머지×) 486 ÷ 2 = 243 — 4-1-3 통일 레이아웃 */
    case 'division_3by1_basic': {
      return (
        <DivVideoFinalCapture
          inkMode={inkMode}
          tone="emerald"
          dividend={486}
          divisor={2}
          rightPanel={
            <JManThoughtBubble bwMode={isBw} strokeColor="#059669" x={166} y={38} w={68} h={74} dotX={202}>
              <text x="200" y="56" textAnchor="middle" className="font-game" fontSize="9" letterSpacing="-0.55" fill={isBw ? INK : '#475569'}>
                백→십→일!
              </text>
              <line x1="171" y1="63" x2="229" y2="63" stroke={isBw ? '#CBD5E1' : '#D1FAE5'} strokeWidth="1.2" strokeDasharray="2 2" />
              <text x="200" y="80" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.8" letterSpacing="-0.55" fill={isBw ? INK : '#047857'}>
                4÷2=2, 8÷2=4
              </text>
              <text x="200" y="100" textAnchor="middle" className="font-mono-num font-bold" fontSize="10.2" letterSpacing="-0.5" fill={isBw ? INK : '#1E40AF'}>
                6÷2=3 ⭕
              </text>
            </JManThoughtBubble>
          }
          verifyBar={{ expr: '2 × 243 = 486', accent: '#059669' }}
          jollaman={{ pose: 'sunglasses', armL: [-15, 20], armR: [15, 8], x: 205, y: 144, scale: 0.62 }}
        />
      );
    }

    /* 07. 세÷한 · 세 자리 몫 (내림○·나머지○) 746 ÷ 3 = 248 … 2 — 4-1-3 통일 레이아웃 */
    case 'division_3by1_full': {
      return (
        <DivVideoFinalCapture
          inkMode={inkMode}
          tone="gold"
          dividend={746}
          divisor={3}
          rightPanel={
            <JManThoughtBubble bwMode={isBw} strokeColor="#D97706" x={166} y={38} w={68} h={74} dotX={202}>
              <text x="200" y="56" textAnchor="middle" className="font-game" fontSize="8.6" letterSpacing="-0.6" fill={isBw ? INK : '#475569'}>
                백→십→일 내림
              </text>
              <line x1="171" y1="63" x2="229" y2="63" stroke={isBw ? '#CBD5E1' : '#FDE68A'} strokeWidth="1.2" strokeDasharray="2 2" />
              <text x="200" y="80" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.6" letterSpacing="-0.6" fill={isBw ? INK : '#B45309'}>
                3×4=12(남2)
              </text>
              <text x="200" y="100" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.6" letterSpacing="-0.6" fill={isBw ? INK : '#1E40AF'}>
                3×8=24(남2)
              </text>
            </JManThoughtBubble>
          }
          verifyBar={{ expr: '3×248=744, +2=746', accent: '#D97706' }}
          jollaman={{ variant: 'iron_fly', x: 205, y: 144, scale: 0.58 }}
        />
      );
    }

    /* 07차시 함정. 두 자리 몫 함정! 246 ÷ 3 = 82 — 4-1-3 통일 레이아웃 */
    case 'division_3by1_two_digit_trap': {
      return (
        <DivVideoFinalCapture
          inkMode={inkMode}
          tone="hazard"
          dividend={246}
          divisor={3}
          rightPanel={
            <JManThoughtBubble bwMode={isBw} strokeColor="#EA580C" x={166} y={38} w={68} h={74} dotX={202}>
              <text x="200" y="56" textAnchor="middle" className="font-game" fontSize="8.6" letterSpacing="-0.6" fill={isBw ? INK : RED_2F}>
                2&lt;3→십부터!
              </text>
              <line x1="171" y1="63" x2="229" y2="63" stroke={isBw ? '#CBD5E1' : '#FED7AA'} strokeWidth="1.2" strokeDasharray="2 2" />
              <text x="200" y="80" textAnchor="middle" className="font-mono-num font-bold" fontSize="10" letterSpacing="-0.55" fill={isBw ? INK : '#047857'}>
                24÷3=8⭕
              </text>
              <text x="200" y="100" textAnchor="middle" className="font-game" fontSize="9.4" letterSpacing="-0.55" fill={isBw ? INK : '#B45309'}>
                백 위 빈칸!
              </text>
            </JManThoughtBubble>
          }
          verifyBar={{ expr: '3 × 82 = 246', accent: '#EA580C' }}
          jollaman={{ pose: 'dizzy', armL: [-15, 6], armR: [15, 6], x: 205, y: 144, scale: 0.6 }}
        />
      );
    }

    /* 08차시 함정. 몫의 중간에 0이 들어가는 경우! 612 ÷ 3 = 204 — 4-1-3 통일 레이아웃 */
    case 'division_3by1_zero_trap': {
      return (
        <DivVideoFinalCapture
          inkMode={inkMode}
          tone="hazard"
          dividend={612}
          divisor={3}
          rightPanel={
            <JManThoughtBubble bwMode={isBw} strokeColor="#EA580C" x={166} y={50} w={68} h={62} dotX={202}>
              <text x="200" y="73" textAnchor="middle" className="font-mono-num font-bold" fontSize="10.4" letterSpacing="-0.55" fill={isBw ? INK : RED_2F}>
                1&lt;3→십0!
              </text>
              <line x1="171" y1="81" x2="229" y2="81" stroke={isBw ? '#CBD5E1' : '#FED7AA'} strokeWidth="1.2" strokeDasharray="2 2" />
              <text x="200" y="99" textAnchor="middle" className="font-game" fontSize="9.8" letterSpacing="-0.55" fill={isBw ? INK : '#B45309'}>
                24❌→204⭕
              </text>
            </JManThoughtBubble>
          }
          verifyBar={{ expr: '3 × 204 = 612', accent: '#EA580C' }}
          jollaman={{ variant: 'super_stand', x: 205, y: 144, scale: 0.6 }}
        />
      );
    }

    /* 11. 역돌리기 검산 치트키! 19 ÷ 4 = 4 ... 3 — 4-1-3 통일 레이아웃 */
    case 'division_check_verify': {
      return (
        <DivVideoFinalCapture
          inkMode={inkMode}
          tone="emerald"
          dividend={19}
          divisor={4}
          rightPanel={
            <JManThoughtBubble bwMode={isBw} strokeColor="#059669" x={166} y={38} w={68} h={74} dotX={202}>
              <text x="200" y="56" textAnchor="middle" className="font-game" fontSize="8.2" letterSpacing="-0.65" fill={isBw ? INK : '#475569'}>
                나눈수×몫+나머지
              </text>
              <line x1="171" y1="63" x2="229" y2="63" stroke={isBw ? '#CBD5E1' : '#D1FAE5'} strokeWidth="1.2" strokeDasharray="2 2" />
              <text x="200" y="80" textAnchor="middle" className="font-mono-num font-bold" fontSize="10.8" letterSpacing="-0.5" fill={isBw ? INK : '#047857'}>
                4×4=16
              </text>
              <text x="200" y="100" textAnchor="middle" className="font-mono-num font-bold" fontSize="10.4" letterSpacing="-0.55" fill={isBw ? INK : BLUE_INK}>
                16+3=19⭕
              </text>
            </JManThoughtBubble>
          }
          verifyBar={{ expr: '4×4=16, 16+3=19 ✓', accent: '#059669' }}
          jollaman={{ variant: 'strange_dual', x: 205, y: 144, scale: 0.58 }}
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
