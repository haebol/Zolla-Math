import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';
import { HeroJMan, HeroJManVariant } from './HeroJManVariants';
import { analyzeDivBible } from '../utils/divBibleEngine';

interface MulDiv4ComicSceneProps {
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
  | 'strain';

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
}> = ({
  x,
  y,
  scale = 1,
  rotate = 0,
  pose = 'sunglasses',
  armL = [-14, 24],
  armR = [14, 10],
  legL = [-8, 51],
  legR = [8, 51],
  sweat = false,
}) => {
  const headR = 13.5;
  const isHero = pose === 'hero';
  const hasHeadband = pose === 'headband' || isHero;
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
      {sweat && (
        <path
          d="M 14 -10 Q 17 -6 15 -2 Q 12 -3 14 -10 Z"
          fill="#38BDF8"
          stroke={INK}
          strokeWidth="1.2"
        />
      )}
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
      {pose === 'strain' && (
        <g>
          <path d="M -8 -3 L -3 -1 L -8 1" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M 8 -3 L 3 -1 L 8 1" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M -5 6 L -2 5 L 1 7 L 4 5 L 6 6" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}
      <line x1="0" y1={headR} x2="0" y2="33" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <line x1="0" y1="19" x2={armL[0]} y2={armL[1]} stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <line x1="0" y1="19" x2={armR[0]} y2={armR[1]} stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <circle cx={armL[0]} cy={armL[1]} r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <circle cx={armR[0]} cy={armR[1]} r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <line x1="0" y1="33" x2={legL[0]} y2={legL[1]} stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <line x1="0" y1="33" x2={legR[0]} y2={legR[1]} stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <ellipse cx={legL[0] - 2} cy={legL[1] + 1} rx="5.2" ry="3" fill={shoeColor} stroke={INK} strokeWidth="1.4" />
      <ellipse cx={legR[0] + 2} cy={legR[1] + 1} rx="5.2" ry="3" fill={shoeColor} stroke={INK} strokeWidth="1.4" />
    </g>
  );
};

// ============================================================================
// [영상] 연동 4-1 곱셈·나눗셈 카드 전용 — 3-2 곱셈·나눗셈 바이블 최종직전 스튜디오 캡처
// ============================================================================
const VIDEO_COL_X_4 = [60, 96, 132, 168] as const; // 천, 백, 십, 일
const VIDEO_COL_X_5 = [44, 77, 110, 143, 176] as const; // 만, 천, 백, 십, 일

type LessonThemeTone = 'blue' | 'emerald' | 'gold' | 'hazard';

interface VideoCarrySpec {
  colIdx: number;
  digit: number;
  floor?: 1 | 2 | 'sum';
  dx?: number;
  dy?: number;
}

interface JollamanPoseSpec {
  pose?: StickPose;
  variant?: HeroJManVariant;
  flip?: boolean;
  armL?: [number, number];
  armR?: [number, number];
  legL?: [number, number];
  legR?: [number, number];
  rotate?: number;
  sweat?: boolean;
  x?: number;
  y?: number;
  scale?: number;
  speech?: string;
}

const LESSON_THEME_PALETTE: Record<
  LessonThemeTone,
  {
    skyBg: string;
    rayFill: string;
    hillBack: string;
    hillFront: string;
    railStroke: string;
    railLabel: string;
    ansFill: string;
    barStroke: string;
    barText: string;
  }
> = {
  blue: {
    skyBg: '#EFF6FF',
    rayFill: '#DBEAFE',
    hillBack: '#BFDBFE',
    hillFront: '#93C5FD',
    railStroke: 'rgba(37, 99, 235, 0.16)',
    railLabel: '#1D4ED8',
    ansFill: '#1D4ED8',
    barStroke: '#2563EB',
    barText: '#1E40AF',
  },
  emerald: {
    skyBg: '#ECFDF5',
    rayFill: '#D1FAE5',
    hillBack: '#A7F3D0',
    hillFront: '#6EE7B7',
    railStroke: 'rgba(5, 150, 105, 0.16)',
    railLabel: '#047857',
    ansFill: '#047857',
    barStroke: '#059669',
    barText: '#065F46',
  },
  gold: {
    skyBg: '#FEFCE8',
    rayFill: '#FEF08A',
    hillBack: '#FDE68A',
    hillFront: '#FCD34D',
    railStroke: 'rgba(217, 119, 6, 0.18)',
    railLabel: '#B45309',
    ansFill: '#B45309',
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
    ansFill: '#C2410C',
    barStroke: '#EA580C',
    barText: '#9A3412',
  },
};

const LessonStageFrame: React.FC<{
  inkMode: PrintInkMode;
  tone: LessonThemeTone;
  tipBar?: string;
  jollaman: JollamanPoseSpec;
  compactHill?: boolean;
  cols?: 4 | 5;
  colShiftX?: number;
  colLabelY?: number;
  children: React.ReactNode;
}> = ({
  inkMode,
  tone,
  tipBar,
  jollaman,
  compactHill = false,
  cols = 4,
  colShiftX = 0,
  colLabelY = 19,
  children,
}) => {
  const lightMode = inkMode !== 'full';
  const bwMode = inkMode === 'bw_worksheet';
  const palette = LESSON_THEME_PALETTE[tone];
  const hillTop = compactHill ? 186 : 178;
  const colLabels = cols === 5 ? (['만', '천', '백', '십', '일'] as const) : (['천', '백', '십', '일'] as const);
  const colXs = (cols === 5 ? VIDEO_COL_X_5 : VIDEO_COL_X_4).map((x) => x + colShiftX);

  return (
    <svg viewBox="0 0 240 230" className="w-full h-full">
      <rect x="0" y="0" width="240" height="230" fill={lightMode ? '#FFFFFF' : palette.skyBg} />

      {/* Soft Pastel Studio Rays */}
      <g opacity={lightMode ? '0.5' : '0.78'}>
        <polygon points="120,104 0,0 44,0" fill={lightMode ? '#F8FAFC' : palette.rayFill} />
        <polygon points="120,104 88,0 144,0" fill={lightMode ? '#F8FAFC' : palette.rayFill} />
        <polygon points="120,104 190,0 240,0 240,34" fill={lightMode ? '#F8FAFC' : palette.rayFill} />
        <polygon points="120,104 240,68 240,122" fill={lightMode ? '#F8FAFC' : palette.rayFill} />
        <polygon points="120,104 0,68 0,122" fill={lightMode ? '#F8FAFC' : palette.rayFill} />
      </g>

      {/* Soft Rolling Hill */}
      <path
        d={`M 0 ${hillTop} Q 72 ${hillTop - 7} 145 ${hillTop - 1} T 240 ${hillTop - 4} L 240 230 L 0 230 Z`}
        fill={lightMode ? '#F1F5F9' : palette.hillBack}
      />
      <path
        d={`M 0 ${hillTop + 10} Q 110 ${hillTop + 5} 240 ${hillTop + 9} L 240 230 L 0 230 Z`}
        fill={lightMode ? '#E2E8F0' : palette.hillFront}
      />

      {/* Place-Value Rails */}
      {colLabels.map((label, idx) => (
        <g key={label}>
          <line
            x1={colXs[idx]}
            y1={colLabelY + 6}
            x2={colXs[idx]}
            y2={hillTop + 12}
            stroke={lightMode ? '#CBD5E1' : palette.railStroke}
            strokeWidth="1.1"
            strokeDasharray="3 3"
          />
          <text
            x={colXs[idx]}
            y={colLabelY}
            textAnchor="middle"
            className="font-game"
            fontSize="8.8"
            fill={bwMode ? INK : palette.railLabel}
          >
            {label}
          </text>
        </g>
      ))}

      {children}

      {/* Jollaman or Varied Hero J-man Variant */}
      {(() => {
        const jx = jollaman.x ?? 211;
        const jy = jollaman.y ?? 140;
        const speechCx = Math.min(204, Math.max(38, jx - 2));
        const speechW = jollaman.speech ? Math.max(56, Math.min(82, jollaman.speech.length * 6.8 + 10)) : 56;
        const speechHalfW = speechW / 2;
        return (
          <>
            {jollaman.speech && (
              <g transform={`translate(${speechCx}, ${jy - 28})`}>
                <rect
                  x={-speechHalfW}
                  y="-10"
                  width={speechW}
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
                  fontSize="8.2"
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
                scale={jollaman.scale ?? 0.63}
                flip={jollaman.flip}
                bwMode={bwMode}
              />
            ) : (
              <Stickman
                x={jx}
                y={jy}
                scale={jollaman.scale ?? 0.66}
                pose={jollaman.pose ?? 'sunglasses'}
                armL={jollaman.armL}
                armR={jollaman.armR}
                legL={jollaman.legL}
                legR={jollaman.legR}
                rotate={jollaman.rotate ?? 0}
                sweat={jollaman.sweat ?? false}
              />
            )}
          </>
        );
      })()}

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
            fontSize="9.6"
            fill={bwMode ? INK : palette.barText}
          >
            {tipBar}
          </text>
        </g>
      )}
    </svg>
  );
};

const MulSingleFloorVideoFinal: React.FC<{
  inkMode: PrintInkMode;
  tone: LessonThemeTone;
  cols?: 4 | 5;
  topDigits: (string | null)[];
  multDigits: (string | null)[];
  answerDigits: (string | null)[];
  zeroBricksAt?: number[];
  bonusZerosAt?: number[];
  trapStamp?: { wrong: string; sub: string };
  timesTenBadge?: { baseExpr: string; baseResult: string; shiftedExpr: string; shiftedResult: string };
  zeroGroupLabels?: { bonusLabel: string; origLabel: string };
  carries?: VideoCarrySpec[];
  jollaman: JollamanPoseSpec;
  tipBar?: string;
}> = ({
  inkMode,
  tone,
  cols = 4,
  topDigits,
  multDigits,
  answerDigits,
  zeroBricksAt = [],
  bonusZerosAt = [],
  trapStamp,
  timesTenBadge,
  zeroGroupLabels,
  carries = [],
  jollaman,
  tipBar,
}) => {
  const bwMode = inkMode === 'bw_worksheet';
  const palette = LESSON_THEME_PALETTE[tone];
  const multFill = bwMode ? INK : BLUE_INK;
  const ansFill = bwMode ? INK : palette.ansFill;
  const colXs = cols === 5 ? VIDEO_COL_X_5 : VIDEO_COL_X_4;
  const zeroBrickSet = new Set(zeroBricksAt);
  const bonusZeroSet = new Set(bonusZerosAt);
  const digitFontSize = cols === 5 ? 25 : 27;
  const ansFontSize = cols === 5 ? 26 : 28;
  const barX1 = cols === 5 ? 14 : 16;
  const barX2 = cols === 5 ? 192 : 188;

  return (
    <LessonStageFrame inkMode={inkMode} tone={tone} cols={cols} tipBar={tipBar} jollaman={jollaman}>
      {timesTenBadge && (
        <g transform="translate(8, 29)">
          <rect
            x="0"
            y="0"
            width="72"
            height="58"
            rx="4"
            fill="#FFFFFF"
            stroke={bwMode ? INK : palette.barStroke}
            strokeWidth="1.7"
          />
          <text x="36" y="14.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.2" fill={INK}>
            {timesTenBadge.baseExpr}={timesTenBadge.baseResult}
          </text>
          <rect
            x="14"
            y="21"
            width="44"
            height="14"
            rx="3"
            fill={bwMode ? '#FFFFFF' : '#DBEAFE'}
            stroke={bwMode ? INK : BLUE_INK}
            strokeWidth="1.2"
          />
          <text x="36" y="31" textAnchor="middle" className="font-game" fontSize="8.4" fill={bwMode ? INK : '#1D4ED8'}>
            ↓ ×10배
          </text>
          <text x="36" y="49" textAnchor="middle" className="font-mono-num font-bold" fontSize="9" fill={bwMode ? INK : palette.ansFill}>
            {timesTenBadge.shiftedExpr}=
            <tspan fill={bwMode ? INK : RED_2F}>{timesTenBadge.shiftedResult}</tspan>
          </text>
        </g>
      )}
      {trapStamp && (
        <g transform="translate(12, 34)">
          <rect
            x="0"
            y="0"
            width="74"
            height="40"
            rx="4"
            fill="#FFFFFF"
            stroke={bwMode ? INK : RED_2F}
            strokeWidth="1.8"
          />
          <text
            x="37"
            y="17"
            textAnchor="middle"
            className="font-game"
            fontSize="10.5"
            fill={bwMode ? INK : RED_2F}
          >
            {trapStamp.wrong}
          </text>
          <text
            x="37"
            y="32"
            textAnchor="middle"
            className="font-game"
            fontSize="8.8"
            fill={bwMode ? INK : '#B45309'}
          >
            {trapStamp.sub}
          </text>
        </g>
      )}
      {/* Clean Carry Circles */}
      {carries.map((c, idx) => (
        <g key={`vc-${c.colIdx}-${idx}`} transform={`translate(${colXs[c.colIdx] + (c.dx ?? 0)}, 42)`}>
          <circle
            cx="0"
            cy="0"
            r="8.5"
            fill={bwMode ? '#FFFFFF' : '#DBEAFE'}
            stroke={bwMode ? INK : BLUE_INK}
            strokeWidth="1.9"
          />
          <text
            x="0"
            y="3.5"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="10.5"
            fill={bwMode ? INK : '#1E40AF'}
          >
            {c.digit}
          </text>
        </g>
      ))}

      {/* Top Number */}
      {topDigits.map((d, idx) =>
        d !== null ? (
          <text
            key={`vt-${idx}`}
            x={colXs[idx]}
            y="76"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize={digitFontSize}
            fill={INK}
            stroke="#FFFFFF"
            strokeWidth="4"
            paintOrder="stroke"
          >
            {d}
          </text>
        ) : null
      )}

      {/* × and Bottom Number */}
      <text
        x={cols === 5 ? 22 : 26}
        y="112"
        textAnchor="middle"
        className="font-mono-num font-bold"
        fontSize="20"
        fill={INK}
        stroke="#FFFFFF"
        strokeWidth="3.5"
        paintOrder="stroke"
      >
        ×
      </text>
      {multDigits.map((d, idx) =>
        d !== null ? (
          <text
            key={`vm-${idx}`}
            x={colXs[idx]}
            y="114"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize={digitFontSize}
            fill={multFill}
            stroke="#FFFFFF"
            strokeWidth="4"
            paintOrder="stroke"
          >
            {d}
          </text>
        ) : null
      )}

      {/* Horizontal Bar */}
      <line x1={barX1} y1="125" x2={barX2} y2="125" stroke="#FFFFFF" strokeWidth="5.4" strokeLinecap="round" />
      <line x1={barX1} y1="125" x2={barX2} y2="125" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />

      {/* Completed Answer */}
      {answerDigits.map((d, idx) => {
        if (d === null) return null;
        if (zeroBrickSet.has(idx) && d === '0') {
          return (
            <g key={`va-brick-${idx}`} transform={`translate(${colXs[idx]}, 154)`}>
              <rect
                x="-12"
                y="-11"
                width="24"
                height="22"
                rx="3.5"
                fill={bwMode ? '#FFFFFF' : '#FEE2E2'}
                stroke={bwMode ? INK : RED_2F}
                strokeWidth="2"
              />
              <text x="0" y="6.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill={bwMode ? INK : RED_2F}>
                0
              </text>
            </g>
          );
        }
        if (bonusZeroSet.has(idx) && d === '0') {
          return (
            <g key={`va-bonus-${idx}`} transform={`translate(${colXs[idx]}, 154)`}>
              <rect
                x="-12"
                y="-11"
                width="24"
                height="22"
                rx="3.5"
                fill={bwMode ? '#FFFFFF' : '#FEF3C7'}
                stroke={bwMode ? INK : '#D97706'}
                strokeWidth="1.9"
                strokeDasharray="3 2"
              />
              <text x="0" y="6.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill={bwMode ? INK : '#B45309'}>
                0
              </text>
            </g>
          );
        }
        return (
          <text
            key={`va-${idx}`}
            x={colXs[idx]}
            y="163"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize={ansFontSize}
            fill={ansFill}
            stroke="#FFFFFF"
            strokeWidth="4.5"
            paintOrder="stroke"
          >
            {d}
          </text>
        );
      })}
      {zeroGroupLabels && (
        <g>
          <path
            d="M 35 169 L 35 173 L 120 173 L 120 169"
            fill="none"
            stroke={bwMode ? INK : '#D97706'}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="45.5"
            y="176"
            width="64"
            height="15"
            rx="3"
            fill="#FFFFFF"
            stroke={bwMode ? INK : '#D97706'}
            strokeWidth="1.5"
          />
          <text x="77.5" y="186.5" textAnchor="middle" className="font-game" fontSize="8.2" fill={bwMode ? INK : '#B45309'}>
            {zeroGroupLabels.bonusLabel}
          </text>

          <path
            d="M 132 169 L 132 173 L 187 173 L 187 169"
            fill="none"
            stroke={bwMode ? INK : RED_2F}
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="133.5"
            y="176"
            width="52"
            height="16"
            rx="3"
            fill="#FFFFFF"
            stroke={bwMode ? INK : RED_2F}
            strokeWidth="1.5"
          />
          <text x="159.5" y="187" textAnchor="middle" className="font-game" fontSize="8.8" fill={bwMode ? INK : RED_2F}>
            {zeroGroupLabels.origLabel}
          </text>
        </g>
      )}
    </LessonStageFrame>
  );
};

const MulTwoFloorVideoFinal: React.FC<{
  inkMode: PrintInkMode;
  tone: LessonThemeTone;
  topDigits: (string | null)[];
  multDigits: (string | null)[];
  floor1Digits: (string | null)[];
  floor2Digits: (string | null)[];
  answerDigits: (string | null)[];
  carries?: VideoCarrySpec[];
  midZeroCarryHighlight?: boolean;
  twoRowCarries?: boolean;
  partialTags?: { floor1: string; floor2: string };
  jollaman: JollamanPoseSpec;
  tipBar?: string;
}> = ({
  inkMode,
  tone,
  topDigits,
  multDigits,
  floor1Digits,
  floor2Digits,
  answerDigits,
  carries = [],
  midZeroCarryHighlight = false,
  twoRowCarries = false,
  partialTags,
  jollaman,
  tipBar,
}) => {
  const bwMode = inkMode === 'bw_worksheet';
  const palette = LESSON_THEME_PALETTE[tone];
  const f1Fill = bwMode ? INK : BLUE_INK;
  const f2Fill = bwMode ? INK : RED_2F;
  const ansFill = bwMode ? INK : palette.ansFill;
  const colShiftX = partialTags ? -12 : 0;
  const colXs = VIDEO_COL_X_4.map((x) => x + colShiftX);
  const signX = 28 + colShiftX;
  const barX1 = 18 + colShiftX;
  const barX2 = 188 + colShiftX;

  const topY = twoRowCarries ? 66 : 58;
  const multSignY = twoRowCarries ? 89 : 83;
  const multY = twoRowCarries ? 90 : 84;
  const bar1Y = twoRowCarries ? 98 : 92;
  const f1Y = twoRowCarries ? 119 : 114;
  const plusY = twoRowCarries ? 142 : 139;
  const f2BrickY = twoRowCarries ? 135 : 132;
  const f2Y = twoRowCarries ? 143 : 140;
  const tag1LineY = twoRowCarries ? 112 : 107;
  const tag1RectY = twoRowCarries ? 103.5 : 98.5;
  const tag1TextY = twoRowCarries ? 115.5 : 110.5;
  const tag2LineY = twoRowCarries ? 135 : 132;
  const tag2RectY = twoRowCarries ? 126.5 : 123.5;
  const tag2TextY = twoRowCarries ? 138.5 : 135.5;
  const bar2Y = twoRowCarries ? 153 : 150;
  const sumCarryY = twoRowCarries ? 166 : 161;
  const ansY = twoRowCarries ? 181 : 178;

  return (
    <LessonStageFrame
      inkMode={inkMode}
      tone={tone}
      tipBar={tipBar}
      jollaman={jollaman}
      compactHill
      colShiftX={colShiftX}
      colLabelY={twoRowCarries ? 11 : 19}
    >
      {midZeroCarryHighlight && (
        <g>
          {/* 1F tens survived carry */}
          <rect
            x={colXs[2] - 10}
            y="97"
            width="20"
            height="19"
            rx="3"
            fill={bwMode ? 'none' : 'rgba(250, 204, 21, 0.24)'}
            stroke={bwMode ? INK : '#D97706'}
            strokeWidth="1.7"
            strokeDasharray="3 2"
          />
          {/* 2F hundreds zero kept place */}
          <rect
            x={colXs[1] - 10}
            y="123"
            width="20"
            height="19"
            rx="3"
            fill={bwMode ? 'none' : 'rgba(59, 130, 246, 0.14)'}
            stroke={bwMode ? INK : BLUE_INK}
            strokeWidth="1.7"
            strokeDasharray="3 2"
          />
        </g>
      )}
      {/* Clean Carry Circles (1F blue, 2F red, addition sum gold) */}
      {carries.map((c, idx) => {
        if (c.floor === 'sum') {
          return (
            <g
              key={`vc2-sum-${c.colIdx}-${idx}`}
              transform={`translate(${colXs[c.colIdx] + (c.dx ?? -15)}, ${sumCarryY + (c.dy ?? 0)})`}
            >
              <circle
                cx="0"
                cy="0"
                r="6.5"
                fill={bwMode ? '#FFFFFF' : '#FEF08A'}
                stroke={bwMode ? INK : '#B45309'}
                strokeWidth="1.6"
              />
              <text
                x="0"
                y="3"
                textAnchor="middle"
                className="font-mono-num font-bold"
                fontSize="8.8"
                fill={bwMode ? INK : '#92400E'}
              >
                {c.digit}
              </text>
            </g>
          );
        }
        const isSecondFloor = c.floor === 2;
        const cy = twoRowCarries ? (isSecondFloor ? 24 : 38) : 32;
        const radius = twoRowCarries ? 6.2 : c.dx ? 6.6 : 7.5;
        return (
          <g
            key={`vc2-${c.colIdx}-${idx}`}
            transform={`translate(${colXs[c.colIdx] + (c.dx ?? 0)}, ${cy + (c.dy ?? 0)})`}
          >
            <circle
              cx="0"
              cy="0"
              r={radius}
              fill={bwMode ? '#FFFFFF' : isSecondFloor ? '#FEE2E2' : '#DBEAFE'}
              stroke={bwMode ? INK : isSecondFloor ? RED_2F : BLUE_INK}
              strokeWidth="1.7"
            />
            <text
              x="0"
              y="3"
              textAnchor="middle"
              className="font-mono-num font-bold"
              fontSize={twoRowCarries || c.dx ? '8.8' : '9.5'}
              fill={bwMode ? INK : isSecondFloor ? RED_2F : '#1E40AF'}
            >
              {c.digit}
            </text>
          </g>
        );
      })}

      {/* Top Number */}
      {topDigits.map((d, idx) =>
        d !== null ? (
          <text
            key={`v2t-${idx}`}
            x={colXs[idx]}
            y={topY}
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="24"
            fill={INK}
            stroke="#FFFFFF"
            strokeWidth="3.6"
            paintOrder="stroke"
          >
            {d}
          </text>
        ) : null
      )}

      {/* × and Bottom Multiplier */}
      <text
        x={signX}
        y={multSignY}
        textAnchor="middle"
        className="font-mono-num font-bold"
        fontSize="18"
        fill={INK}
        stroke="#FFFFFF"
        strokeWidth="3"
        paintOrder="stroke"
      >
        ×
      </text>
      {multDigits.map((d, idx) =>
        d !== null ? (
          <text
            key={`v2m-${idx}`}
            x={colXs[idx]}
            y={multY}
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="24"
            fill={idx === 2 ? f2Fill : f1Fill}
            stroke="#FFFFFF"
            strokeWidth="3.6"
            paintOrder="stroke"
          >
            {d}
          </text>
        ) : null
      )}

      {/* Bar 1 */}
      <line x1={barX1} y1={bar1Y} x2={barX2} y2={bar1Y} stroke="#FFFFFF" strokeWidth="4.8" strokeLinecap="round" />
      <line x1={barX1} y1={bar1Y} x2={barX2} y2={bar1Y} stroke={INK} strokeWidth="2.4" strokeLinecap="round" />

      {/* 1F Product */}
      {floor1Digits.map((d, idx) =>
        d !== null ? (
          <text
            key={`v2f1-${idx}`}
            x={colXs[idx]}
            y={f1Y}
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="22"
            fill={f1Fill}
            stroke="#FFFFFF"
            strokeWidth="3.4"
            paintOrder="stroke"
          >
            {d}
          </text>
        ) : null
      )}

      {/* 2F Product + 0 Brick */}
      <text
        x={signX}
        y={plusY}
        textAnchor="middle"
        className="font-mono-num font-bold"
        fontSize="19"
        fill={ansFill}
        stroke="#FFFFFF"
        strokeWidth="3"
        paintOrder="stroke"
      >
        +
      </text>
      {floor2Digits.map((d, idx) => {
        if (d === null) return null;
        if (idx === 3 && d === '0') {
          return (
            <g key="v2f2-brick" transform={`translate(${colXs[3]}, ${f2BrickY})`}>
              <rect
                x="-12.5"
                y="-10"
                width="25"
                height="20"
                rx="3.5"
                fill={bwMode ? '#FFFFFF' : '#FEE2E2'}
                stroke={bwMode ? INK : RED_2F}
                strokeWidth="2"
              />
              <text x="0" y="6" textAnchor="middle" className="font-mono-num font-bold" fontSize="16.5" fill={f2Fill}>
                0
              </text>
            </g>
          );
        }
        return (
          <text
            key={`v2f2-${idx}`}
            x={colXs[idx]}
            y={f2Y}
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="22"
            fill={f2Fill}
            stroke="#FFFFFF"
            strokeWidth="3.4"
            paintOrder="stroke"
          >
            {d}
          </text>
        );
      })}

      {partialTags && (
        <g>
          <line x1={colXs[3] + 13} y1={tag1LineY} x2="177" y2={tag1LineY} stroke={bwMode ? INK : BLUE_INK} strokeWidth="1.5" />
          <rect
            x="177"
            y={tag1RectY}
            width="58"
            height="17"
            rx="3.5"
            fill={bwMode ? '#FFFFFF' : '#EFF6FF'}
            stroke={bwMode ? INK : BLUE_INK}
            strokeWidth="1.6"
          />
          <text x="206" y={tag1TextY} textAnchor="middle" className="font-mono-num font-bold" fontSize="9.3" fill={bwMode ? INK : '#1E40AF'}>
            {partialTags.floor1}
          </text>

          <line x1={colXs[3] + 15} y1={tag2LineY} x2="177" y2={tag2LineY} stroke={bwMode ? INK : RED_2F} strokeWidth="1.5" />
          <rect
            x="177"
            y={tag2RectY}
            width="58"
            height="17"
            rx="3.5"
            fill={bwMode ? '#FFFFFF' : '#FEF2F2'}
            stroke={bwMode ? INK : RED_2F}
            strokeWidth="1.6"
          />
          <text x="206" y={tag2TextY} textAnchor="middle" className="font-mono-num font-bold" fontSize="9.3" fill={bwMode ? INK : RED_2F}>
            {partialTags.floor2}
          </text>
        </g>
      )}

      {/* Bar 2 */}
      <line x1={barX1} y1={bar2Y} x2={barX2} y2={bar2Y} stroke="#FFFFFF" strokeWidth="4.8" strokeLinecap="round" />
      <line x1={barX1} y1={bar2Y} x2={barX2} y2={bar2Y} stroke={INK} strokeWidth="2.4" strokeLinecap="round" />

      {/* Completed Final Answer */}
      {answerDigits.map((d, idx) =>
        d !== null ? (
          <text
            key={`v2a-${idx}`}
            x={colXs[idx]}
            y={ansY}
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="26"
            fill={ansFill}
            stroke="#FFFFFF"
            strokeWidth="4.2"
            paintOrder="stroke"
          >
            {d}
          </text>
        ) : null
      )}
    </LessonStageFrame>
  );
};

// ============================================================================
// [영상] 4-1 나눗셈(두 자리 수로 나누기) 카드 전용 — 바이블 최종직전 스튜디오 캡처
// ============================================================================
const DIV_VIDEO_COL_X = [72, 102, 132] as const; // 백, 십, 일
const DIV_VIDEO_COL_STEP = 30;

type DivStageTone = 'blue' | 'emerald' | 'gold' | 'hazard';

const DIV_STAGE_PALETTE: Record<
  DivStageTone,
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
    railStroke: 'rgba(255,255,255,0.55)',
    activeFill: BLUE_INK,
    barStroke: BLUE_INK,
    barText: '#1E40AF',
  },
  emerald: {
    skyBg: '#BAE6FD',
    rayFill: '#E0F2FE',
    hillBack: '#86EFAC',
    hillFront: '#4ADE80',
    railStroke: 'rgba(255,255,255,0.55)',
    activeFill: '#059669',
    barStroke: '#059669',
    barText: '#065F46',
  },
  gold: {
    skyBg: '#BAE6FD',
    rayFill: '#E0F2FE',
    hillBack: '#86EFAC',
    hillFront: '#4ADE80',
    railStroke: 'rgba(255,255,255,0.55)',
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
    activeFill: '#EA580C',
    barStroke: '#EA580C',
    barText: '#9A3412',
  },
};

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
  jollaman: {
    variant?: HeroJManVariant;
    pose?: StickPose;
    armL?: [number, number];
    armR?: [number, number];
    flip?: boolean;
    x?: number;
    y?: number;
    scale?: number;
    sweat?: boolean;
    speech?: string;
  };
  rightPanel?: React.ReactNode;
  verifyBar?: { expr: string; accent?: string };
  tipBar?: string;
  highlightDivisorAndTopTwo?: boolean;
  showRound0TrailingZero?: boolean;
}> = ({
  inkMode,
  tone,
  dividend,
  divisor,
  jollaman,
  rightPanel,
  verifyBar,
  tipBar,
  highlightDivisorAndTopTwo = false,
  showRound0TrailingZero = false,
}) => {
  const lightMode = inkMode !== 'full';
  const bwMode = inkMode === 'bw_worksheet';
  const palette = DIV_STAGE_PALETTE[tone];
  const math = analyzeDivBible(dividend, divisor, { suppressUnderQTrap: true });
  const isThreeSteps = math.rounds.length >= 3;
  const hasBottomBar = Boolean(tipBar || verifyBar);
  const expanded = !hasBottomBar;
  const isOneRound = math.rounds.length === 1;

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

  const divX = math.isThreeDigit ? 23 : 51;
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
          <g key={`dvc4-rail-${label}`}>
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

      {/* Optional Shading Behind Divisor & First Two Dividend Digits (e.g. 25 and 60 in 600÷25) */}
      {highlightDivisorAndTopTwo && math.isThreeDigit && (
        <g>
          <rect
            x={divX - 13}
            y={divY - 18}
            width="26"
            height="22"
            rx="3.5"
            fill={bwMode ? '#E2E8F0' : '#DBEAFE'}
            stroke={bwMode ? '#94A3B8' : '#93C5FD'}
            strokeWidth="1"
          />
          <rect
            x={DIV_VIDEO_COL_X[0] - 13}
            y={divY - 18}
            width={DIV_VIDEO_COL_STEP + 26}
            height="22"
            rx="3.5"
            fill={bwMode ? '#E2E8F0' : '#DBEAFE'}
            stroke={bwMode ? '#94A3B8' : '#93C5FD'}
            strokeWidth="1"
          />
        </g>
      )}

      {/* Divisor (2-digit) */}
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
            key={`dvc4-dd-${idx}`}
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

      {/* Completed Quotient Digits (including red 0-brick for ending zero!) */}
      {math.rounds.map((r, rIdx) => {
        const isLast = rIdx === math.rounds.length - 1;
        if (r.isEndingZero) {
          return (
            <g key={`dvc4-qb-${r.colIdx}`} transform={`translate(${DIV_VIDEO_COL_X[r.colIdx]}, ${qY - 6})`}>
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
            key={`dvc4-q-${r.colIdx}`}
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
        const prodSpanCols = Math.max(
          prodDigits.length - 1,
          r.prevRemainder >= 10
            ? 2
            : r.prevRemainder > 0 || (r.includesSkippedLeading && math.isThreeDigit)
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
          <g key={`dvc4-round-${rIdx}`}>
            {rIdx > 0 && prevSlot && (
              <g>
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

                {/* Product (right-aligned to colIdx, with optional trailing 0 in Round 0 e.g. 500) */}
                {prodDigits.map((ch, pIdx) => {
                  const offsetCols = prodDigits.length - 1 - pIdx;
                  return (
                    <text
                      key={`dvc4-p-${rIdx}-${pIdx}`}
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
                {showRound0TrailingZero && rIdx === 0 && r.colIdx === 1 && (
                  <text
                    x={DIV_VIDEO_COL_X[2]}
                    y={slot.prodY}
                    textAnchor="middle"
                    className="font-mono-num font-bold"
                    fontSize={isThreeSteps ? 17.5 : 19}
                    fill={roundFill}
                    stroke="#FFFFFF"
                    strokeWidth="3"
                    paintOrder="stroke"
                  >
                    0
                  </text>
                )}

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

                {/* Remainder (supports multi-digit right-aligned to colIdx!) */}
                {(r.remainderAfter > 0 || isLast) &&
                  remDigits.map((rch, remIdx) => {
                    const offsetCols = remDigits.length - 1 - remIdx;
                    return (
                      <text
                        key={`dvc4-rem-${rIdx}-${remIdx}`}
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
        const jx = jollaman.x ?? 208;
        const jy = (jollaman.y ?? 136) + (expanded ? 14 : 0);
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
                scale={jollaman.scale ?? 0.62}
                flip={jollaman.flip}
                bwMode={bwMode}
              />
            ) : (
              <Stickman
                x={jx}
                y={jy}
                scale={jollaman.scale ?? 0.66}
                pose={jollaman.pose ?? 'sunglasses'}
                armL={jollaman.armL}
                armR={jollaman.armR}
                sweat={jollaman.sweat ?? false}
              />
            )}
          </>
        );
      })()}

      {/* Large Bottom Verification Bar (placed in deleted tipBar zone below J-man) */}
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

export const MulDiv4ComicScene: React.FC<MulDiv4ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const softBg = (fullColor: string) => (isInkSaving ? '#FFFFFF' : fullColor);

  switch (sceneType) {
    /* 00: 도감 설명서 */
    case 'muldiv4_guide': {
      const lightMode = inkMode !== 'full';
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        {
          color: "#2563EB",
          tag: "원리·기본",
          rank: "★ N",
          desc: "10배·몇십·어림나눗셈 (4장)"
        },
        {
          color: "#059669",
          tag: "필살",
          rank: "★★ R",
          desc: "올림×·한자리몫 (2장)"
        },
        {
          color: "#D97706",
          tag: "핵심",
          rank: "★★★ SR",
          desc: "연속올림·두자리몫 (2장)"
        },
        {
          color: "#EA580C",
          tag: "함정",
          rank: "★★★ SR",
          desc: "0 자리·끝 0 함정 (3장)"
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
            순서: 1~7차시·함정(곱·나) → 보스·칭찬
          </text>

          {/* 2. Role & Rarity Table */}
          <rect x="12" y="94" width="220" height="128" rx="2" fill={guideShadow} />
          <rect x="10" y="92" width="220" height="128" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="20" y="109" className="font-game" fontSize="10.2" fill={INK}>
            역할 &amp; 희귀도 피라미드 (표지 1 + 13장)
          </text>
          {legend.map((row, idx) => {
            const ry = 130 + idx * 19;
            return (
              <g key={row.tag}>
                <rect x="16" y={ry - 7.5} width="8.5" height="8.5" rx="1" fill={row.color} stroke={INK} strokeWidth="1.3" />
                <text x="27" y={ry} className="font-game" fontSize="8.2" fill={row.color}>
                  {row.tag}
                </text>
                <text x="72" y={ry} className="font-mono-num font-bold" fontSize="7" fill={INK}>
                  {row.rank}
                </text>
                <text x="125" y={ry} className="font-body font-bold" fontSize="7.8" fill="#475569">
                  {row.desc}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    case 'muldiv4_prereq_3by1_div': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="12" width="218" height="28" rx="2" fill={INK} />
          <rect x="10" y="9" width="218" height="28" rx="2" fill={softBg('#DBEAFE')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="28" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">
            3학년 기본기 그대로 업그레이드!
          </text>

          {/* Left: 214 x 3 */}
          <rect x="12" y="48" width="102" height="92" rx="2" fill={INK} />
          <rect x="9" y="45" width="102" height="92" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="60" y="61" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            오른쪽부터 ×!
          </text>
          <text x="78" y="82" textAnchor="end" className="font-game" fontSize="16" fill={INK}>
            2 1 4
          </text>
          <text x="78" y="101" textAnchor="end" className="font-game" fontSize="16" fill={INK}>
            ×    3
          </text>
          <line x1="25" y1="107" x2="86" y2="107" stroke={INK} strokeWidth="2" />
          <text x="78" y="126" textAnchor="end" className="font-game" fontSize="17" fill="#EA580C">
            6 4 2
          </text>

          {/* Right: 84 / 4 */}
          <rect x="130" y="48" width="102" height="92" rx="2" fill={INK} />
          <rect x="127" y="45" width="102" height="92" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="178" y="61" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            왼쪽부터 ÷!
          </text>
          <text x="184" y="82" textAnchor="middle" className="font-game" fontSize="15" fill="#047857">
            2 1
          </text>
          <path d="M 164 87 L 204 87 M 164 87 Q 160 99 164 111" fill="none" stroke={INK} strokeWidth="2.2" />
          <text x="150" y="106" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
            4
          </text>
          <text x="184" y="106" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
            8 4
          </text>
          <text x="184" y="126" textAnchor="middle" className="font-game" fontSize="13" fill="#64748B">
            나머지 0
          </text>

          <Stickman x={54} y={145} scale={0.88} pose="sunglasses" armL={[-12, 20]} armR={[16, 12]} />
          <rect x="96" y="148" width="134" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="163" y="164" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            한 자리 → 두 자리만
          </text>
          <text x="163" y="178" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            늘어나도 규칙은 100% 같아!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E40AF">
            곱셈은 뒤에서, 나눗셈은 앞에서 출발!
          </text>
        </svg>
      );
    }

    /* 01: [원리] (세 자리)×(몇) → ×10배 원리 (교과서 143×2→143×20 + 274×6→274×60) */
    case 'muldiv4_tens_10x_concept': {
      const bwMode = inkMode === 'bw_worksheet';
      const blueC = bwMode ? INK : BLUE_INK;
      const blueDark = bwMode ? INK : '#1E40AF';
      const redC = bwMode ? INK : RED_2F;
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <g opacity={isInkSaving ? '0.45' : '0.75'}>
            <polygon points="120,96 0,0 44,0" fill={softBg('#DBEAFE')} />
            <polygon points="120,96 88,0 144,0" fill={softBg('#DBEAFE')} />
            <polygon points="120,96 190,0 240,0 240,34" fill={softBg('#DBEAFE')} />
          </g>
          <path d="M 0 182 Q 72 175 145 181 T 240 178 L 240 230 L 0 230 Z" fill={softBg('#BFDBFE')} />
          <path d="M 0 192 Q 110 187 240 191 L 240 230 L 0 230 Z" fill={softBg('#93C5FD')} />

          {/* Left textbook box: 143 × 2 = 286 */}
          <rect x="11" y="11" width="82" height="96" rx="5" fill={isInkSaving ? '#CBD5E1' : '#93C5FD'} />
          <rect x="9" y="9" width="82" height="96" rx="5" fill="#FFFFFF" stroke={blueC} strokeWidth="2" />
          {[28, 48, 68].map((cx, i) => (
            <text key={`t10l-${i}`} x={cx} y="30" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill={INK}>
              {['1', '4', '3'][i]}
            </text>
          ))}
          <text x="19" y="50" textAnchor="middle" className="font-mono-num font-bold" fontSize="15" fill={INK}>
            ×
          </text>
          <text x="68" y="51" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill={blueC}>
            2
          </text>
          <line x1="16" y1="58" x2="80" y2="58" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <rect x="18" y="64" width="62" height="29" rx="4" fill={bwMode ? '#FFFFFF' : '#EFF6FF'} stroke={blueC} strokeWidth="1.6" />
          {[28, 48, 68].map((cx, i) => (
            <text key={`t10la-${i}`} x={cx} y="85" textAnchor="middle" className="font-mono-num font-bold" fontSize="18" fill={blueDark}>
              {['2', '8', '6'][i]}
            </text>
          ))}

          {/* Center 10배 arrow */}
          <rect x="97" y="40" width="38" height="17" rx="4" fill={bwMode ? '#FFFFFF' : '#FEE2E2'} stroke={redC} strokeWidth="1.5" />
          <text x="116" y="52" textAnchor="middle" className="font-game" fontSize="9.2" fill={redC}>
            10배
          </text>
          <line x1="95" y1="67" x2="132" y2="67" stroke={redC} strokeWidth="2.4" strokeLinecap="round" />
          <polygon points="131,62.5 139,67 131,71.5" fill={redC} />

          {/* Right textbook box: 143 × 20 = 2860 */}
          <rect x="143" y="11" width="90" height="96" rx="5" fill={isInkSaving ? '#CBD5E1' : '#93C5FD'} />
          <rect x="141" y="9" width="90" height="96" rx="5" fill="#FFFFFF" stroke={blueC} strokeWidth="2" />
          {[175, 193, 211].map((cx, i) => (
            <text key={`t10r-${i}`} x={cx} y="30" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill={INK}>
              {['1', '4', '3'][i]}
            </text>
          ))}
          <text x="151" y="50" textAnchor="middle" className="font-mono-num font-bold" fontSize="15" fill={INK}>
            ×
          </text>
          <text x="193" y="51" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill={blueC}>
            2
          </text>
          <text x="211" y="51" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill={redC}>
            0
          </text>
          <line x1="148" y1="58" x2="224" y2="58" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <rect x="147" y="64" width="78" height="29" rx="4" fill={bwMode ? '#FFFFFF' : '#EFF6FF'} stroke={blueC} strokeWidth="1.6" />
          {[157, 175, 193].map((cx, i) => (
            <text key={`t10ra-${i}`} x={cx} y="85" textAnchor="middle" className="font-mono-num font-bold" fontSize="18" fill={blueDark}>
              {['2', '8', '6'][i]}
            </text>
          ))}
          <text x="211" y="85" textAnchor="middle" className="font-mono-num font-bold" fontSize="18" fill={redC}>
            0
          </text>

          {/* Empty left space beside J-man: "143×2를 계산한 후 10배!" */}
          <rect x="13" y="132" width="154" height="56" rx="8" fill={isInkSaving ? '#CBD5E1' : INK} />
          <rect x="10" y="129" width="154" height="56" rx="8" fill="#FFFFFF" stroke={blueC} strokeWidth="2.2" />
          <polygon points="164,148 178,144 164,159" fill="#FFFFFF" stroke={blueC} strokeWidth="2" strokeLinejoin="round" />
          <line x1="164" y1="147" x2="164" y2="160" stroke="#FFFFFF" strokeWidth="3.2" />
          <text x="87" y="151" textAnchor="middle" className="font-game" fontSize="12.6" fill={INK}>
            <tspan fill={blueC}>143×2</tspan>를 계산한 후
          </text>
          <text x="87" y="173" textAnchor="middle" className="font-game" fontSize="15.5" fill={redC}>
            10배!
          </text>

          <HeroJMan variant="super_stand" x={200} y={145} scale={0.68} bwMode={bwMode} />
        </svg>
      );
    }

    /* 02: (세 자리 수) × (몇십) · 143 × 20 = 2860 */
    case 'muldiv4_3by_tens':
      return (
        <MulSingleFloorVideoFinal
          inkMode={inkMode}
          tone="blue"
          topDigits={[null, '1', '4', '3']}
          multDigits={[null, null, '2', '0']}
          answerDigits={['2', '8', '6', '0']}
          zeroBricksAt={[3]}
          jollaman={{ variant: 'super_fly', x: 211, y: 140 }}
        />
      );

    /* 03: (세 자리 수) × (두 자리 수) 올림 없음 · 213 × 23 = 4899 — 부분곱 태그 포함 */
    case 'muldiv4_3by2_split':
      return (
        <MulTwoFloorVideoFinal
          inkMode={inkMode}
          tone="emerald"
          topDigits={[null, '2', '1', '3']}
          multDigits={[null, null, '2', '3']}
          floor1Digits={[null, '6', '3', '9']}
          floor2Digits={['4', '2', '6', '0']}
          answerDigits={['4', '8', '9', '9']}
          carries={[]}
          partialTags={{ floor1: '213×3', floor2: '213×20' }}
          jollaman={{ variant: 'karate_kick', flip: true, x: 214, y: 162, scale: 0.54 }}
        />
      );

    /* 04: 세로셈 2층 합체 · 248 × 37 = 9176 — 1층·2층·덧셈 연속 올림 2단 정렬 */
    case 'muldiv4_3by2_vertical':
      return (
        <MulTwoFloorVideoFinal
          inkMode={inkMode}
          tone="gold"
          twoRowCarries
          topDigits={[null, '2', '4', '8']}
          multDigits={[null, null, '3', '7']}
          floor1Digits={['1', '7', '3', '6']}
          floor2Digits={['7', '4', '4', '0']}
          answerDigits={['9', '1', '7', '6']}
          carries={[
            { colIdx: 2, digit: 5, floor: 1 },
            { colIdx: 1, digit: 3, floor: 1 },
            { colIdx: 2, digit: 2, floor: 2 },
            { colIdx: 1, digit: 1, floor: 2 },
          ]}
          partialTags={{ floor1: '248×7', floor2: '248×30' }}
          jollaman={{ pose: 'strain', armL: [-16, 14], armR: [16, 14], sweat: true, x: 214, y: 162, scale: 0.54 }}
        />
      );

    /* 05: [함정] 가운데 0이 있는 세 자리×두 자리 · 304 × 26 = 7904 */
    case 'muldiv4_3by2_mid_zero':
      return (
        <MulTwoFloorVideoFinal
          inkMode={inkMode}
          tone="hazard"
          topDigits={[null, '3', '0', '4']}
          multDigits={[null, null, '2', '6']}
          floor1Digits={['1', '8', '2', '4']}
          floor2Digits={['6', '0', '8', '0']}
          answerDigits={['7', '9', '0', '4']}
          carries={[
            { colIdx: 2, digit: 2, floor: 1 },
          ]}
          midZeroCarryHighlight
          jollaman={{ variant: 'spider_hang', x: 211, y: 138 }}
        />
      );

    /* 02: [함정] 250 × 40 보너스 0 함정 · 10000 — 0 출처 라벨 추가 */
    case 'muldiv4_zero_count_trap':
      return (
        <MulSingleFloorVideoFinal
          inkMode={inkMode}
          tone="hazard"
          cols={5}
          topDigits={[null, null, '2', '5', '0']}
          multDigits={[null, null, null, '4', '0']}
          answerDigits={['1', '0', '0', '0', '0']}
          bonusZerosAt={[1, 2]}
          zeroBricksAt={[3, 4]}
          zeroGroupLabels={{ bonusLabel: '25×4=100', origLabel: '원래 00' }}
          jollaman={{ variant: 'spider_web', x: 54, y: 76, scale: 0.56, speech: '1000 아냐?' }}
        />
      );

    /* 07: 4차시 몇십으로 나누기 · 461 ÷ 90 = 5 … 11 — 컴팩트 제이맨 생각 말풍선(우) + 대형 검산(하) */
    case 'muldiv4_div_by_tens': {
      const bwMode = inkMode === 'bw_worksheet';
      return (
        <DivVideoFinalCapture
          inkMode={inkMode}
          tone="blue"
          dividend={461}
          divisor={90}
          rightPanel={
            <JManThoughtBubble bwMode={bwMode} strokeColor={BLUE_INK} x={166} y={52} w={68} h={60} dotX={202}>
              <text x="200" y="75" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.8" letterSpacing="-0.55" fill={bwMode ? INK : '#1E40AF'}>
                90×5=450⭕
              </text>
              <line x1="171" y1="83" x2="229" y2="83" stroke={bwMode ? '#CBD5E1' : '#DBEAFE'} strokeWidth="1.2" strokeDasharray="2 2" />
              <text x="200" y="100" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.8" letterSpacing="-0.55" fill={bwMode ? INK : RED_2F}>
                90×6=540❌
              </text>
            </JManThoughtBubble>
          }
          verifyBar={{ expr: '90×5=450, 450+11=461', accent: BLUE_INK }}
          jollaman={{ variant: 'super_stand', x: 205, y: 144, scale: 0.60 }}
        />
      );
    }

    /* [레거시 호환] 0 지워서 나머지 1 함정 · 195 ÷ 30 = 6 … 15 */
    case 'muldiv4_div_tens_zero_trap': {
      const bwMode = inkMode === 'bw_worksheet';
      return (
        <DivVideoFinalCapture
          inkMode={inkMode}
          tone="hazard"
          dividend={195}
          divisor={30}
          rightPanel={
            <JManThoughtBubble bwMode={bwMode} strokeColor="#EA580C" x={166} y={52} w={68} h={60} dotX={202}>
              <text x="200" y="75" textAnchor="middle" className="font-game" fontSize="10.4" letterSpacing="-0.5" fill={bwMode ? INK : RED_2F}>
                나머지 1❌
              </text>
              <line x1="171" y1="83" x2="229" y2="83" stroke={bwMode ? '#CBD5E1' : '#FED7AA'} strokeWidth="1.2" strokeDasharray="2 2" />
              <text x="200" y="100" textAnchor="middle" className="font-game" fontSize="11" letterSpacing="-0.4" fill={bwMode ? INK : '#047857'}>
                15 ⭕
              </text>
            </JManThoughtBubble>
          }
          verifyBar={{ expr: '30×6=180, 180+15=195', accent: '#EA580C' }}
          jollaman={{ pose: 'panic', armL: [-15, 6], armR: [15, 6], sweat: true, x: 205, y: 144, scale: 0.60 }}
        />
      );
    }

    /* 08: 5차시 두 자리 수 ÷ 두 자리 수 · 53 ÷ 12 = 4 … 5 — 컴팩트 제이맨 생각 말풍선(우) + 대형 검산(하) */
    case 'muldiv4_div_2by2': {
      const bwMode = inkMode === 'bw_worksheet';
      return (
        <DivVideoFinalCapture
          inkMode={inkMode}
          tone="blue"
          dividend={53}
          divisor={12}
          rightPanel={
            <JManThoughtBubble bwMode={bwMode} strokeColor={BLUE_INK} x={166} y={38} w={68} h={74} dotX={202}>
              <text x="200" y="56" textAnchor="middle" className="font-game" fontSize="9.2" letterSpacing="-0.4" fill={bwMode ? INK : '#475569'}>
                12→10 어림
              </text>
              <line x1="171" y1="63" x2="229" y2="63" stroke={bwMode ? '#CBD5E1' : '#DBEAFE'} strokeWidth="1.2" strokeDasharray="2 2" />
              <text x="200" y="80" textAnchor="middle" className="font-mono-num font-bold" fontSize="10.2" letterSpacing="-0.55" fill={bwMode ? INK : RED_2F}>
                12×5=60❌
              </text>
              <text x="200" y="100" textAnchor="middle" className="font-mono-num font-bold" fontSize="10.2" letterSpacing="-0.55" fill={bwMode ? INK : '#1E40AF'}>
                12×4=48⭕
              </text>
            </JManThoughtBubble>
          }
          verifyBar={{ expr: '12×4=48, 48+5=53', accent: BLUE_INK }}
          jollaman={{ pose: 'sunglasses', armL: [-18, -8], armR: [14, 14], x: 205, y: 144, scale: 0.62 }}
        />
      );
    }

    /* 09: 6차시 몫이 한 자리 수인 3자리÷2자리 · 259 ÷ 32 = 8 … 3 — 컴팩트 제이맨 생각 말풍선(우) + 대형 검산(하) */
    case 'muldiv4_div_3by2_one_digit': {
      const bwMode = inkMode === 'bw_worksheet';
      return (
        <DivVideoFinalCapture
          inkMode={inkMode}
          tone="emerald"
          dividend={259}
          divisor={32}
          rightPanel={
            <JManThoughtBubble bwMode={bwMode} strokeColor="#059669" x={166} y={38} w={68} h={74} dotX={202}>
              <text x="200" y="56" textAnchor="middle" className="font-game" fontSize="9.2" letterSpacing="-0.4" fill={bwMode ? INK : '#475569'}>
                32→30 어림
              </text>
              <line x1="171" y1="63" x2="229" y2="63" stroke={bwMode ? '#CBD5E1' : '#D1FAE5'} strokeWidth="1.2" strokeDasharray="2 2" />
              <text x="200" y="80" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.8" letterSpacing="-0.55" fill={bwMode ? INK : '#047857'}>
                32×8=256⭕
              </text>
              <text x="200" y="100" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.8" letterSpacing="-0.55" fill={bwMode ? INK : RED_2F}>
                32×9=288❌
              </text>
            </JManThoughtBubble>
          }
          verifyBar={{ expr: '32×8=256, 256+3=259', accent: '#059669' }}
          jollaman={{ variant: 'iron_fly', x: 205, y: 144, scale: 0.58 }}
        />
      );
    }

    /* [레거시 호환] 어림한 몫 UP·DOWN 조절 · 294 ÷ 48 = 6 … 6 */
    case 'muldiv4_div_estimate_adjust': {
      const bwMode = inkMode === 'bw_worksheet';
      return (
        <DivVideoFinalCapture
          inkMode={inkMode}
          tone="gold"
          dividend={294}
          divisor={48}
          rightPanel={
            <JManThoughtBubble bwMode={bwMode} strokeColor="#D97706" x={166} y={50} w={68} h={62} dotX={202}>
              <text x="200" y="72" textAnchor="middle" className="font-game" fontSize="8.8" letterSpacing="-0.55" fill={bwMode ? INK : '#B45309'}>
                +1 UP:5→6
              </text>
              <line x1="171" y1="81" x2="229" y2="81" stroke={bwMode ? '#CBD5E1' : '#FDE68A'} strokeWidth="1.2" strokeDasharray="2 2" />
              <text x="200" y="99" textAnchor="middle" className="font-game" fontSize="8.8" letterSpacing="-0.55" fill={bwMode ? INK : RED_2F}>
                -1 DN:9→8
              </text>
            </JManThoughtBubble>
          }
          verifyBar={{ expr: '48×6=288, 288+6=294', accent: '#D97706' }}
          jollaman={{ variant: 'strange_shield', x: 205, y: 144, scale: 0.58 }}
        />
      );
    }

    /* 10: 7차시 몫이 두 자리 수 · 600 ÷ 25 = 24 — 25·60 음영 + 2행 500 + 25×20 연결 + 확인 */
    case 'muldiv4_div_3by2_two_digits': {
      const bwMode = inkMode === 'bw_worksheet';
      return (
        <DivVideoFinalCapture
          inkMode={inkMode}
          tone="gold"
          dividend={600}
          divisor={25}
          highlightDivisorAndTopTwo
          showRound0TrailingZero
          rightPanel={
            <g>
              {/* Leader line connecting 500 directly to the 25×20 bubble */}
              <polyline
                points="144,80 166,80"
                fill="none"
                stroke={bwMode ? INK : BLUE_INK}
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="144" cy="80" r="2.2" fill={bwMode ? INK : BLUE_INK} />

              <JManThoughtBubble bwMode={bwMode} strokeColor={BLUE_INK} x={166} y={59} w={68} h={42} dotX={202}>
                <text x="200" y="85" textAnchor="middle" className="font-mono-num font-bold" fontSize="14.5" letterSpacing="-0.3" fill={bwMode ? INK : '#1E40AF'}>
                  25×20
                </text>
              </JManThoughtBubble>
            </g>
          }
          verifyBar={{ expr: '25 × 24 = 600', accent: '#059669' }}
          jollaman={{ pose: 'headband', armL: [-15, 10], armR: [16, 12], x: 205, y: 146, scale: 0.58 }}
        />
      );
    }

    /* 11: [함정] 몫 일의 자리 0 함정 · 728 ÷ 36 = 20 … 8 — 컴팩트 제이맨 생각 말풍선(우) + 대형 검산(하) */
    case 'muldiv4_quotient_zero_trap': {
      const bwMode = inkMode === 'bw_worksheet';
      return (
        <DivVideoFinalCapture
          inkMode={inkMode}
          tone="hazard"
          dividend={728}
          divisor={36}
          rightPanel={
            <JManThoughtBubble bwMode={bwMode} strokeColor="#EA580C" x={166} y={52} w={68} h={60} dotX={202}>
              <text x="200" y="75" textAnchor="middle" className="font-mono-num font-bold" fontSize="10.4" letterSpacing="-0.55" fill={bwMode ? INK : RED_2F}>
                8&lt;36→0!
              </text>
              <line x1="171" y1="83" x2="229" y2="83" stroke={bwMode ? '#CBD5E1' : '#FED7AA'} strokeWidth="1.2" strokeDasharray="2 2" />
              <text x="200" y="101" textAnchor="middle" className="font-game" fontSize="10" letterSpacing="-0.55" fill={bwMode ? INK : '#B45309'}>
                2❌→20⭕
              </text>
            </JManThoughtBubble>
          }
          verifyBar={{ expr: '36×20=720, 720+8=728', accent: '#EA580C' }}
          jollaman={{ variant: 'strange_dual', x: 205, y: 144, scale: 0.58 }}
        />
      );
    }

    /* 14: 검산과 나머지 규칙 */
    case 'muldiv4_remainder_check': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />

          <rect x="13" y="14" width="218" height="28" rx="2" fill={INK} />
          <rect x="10" y="11" width="218" height="28" rx="2" fill={softBg('#FEF08A')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="30" textAnchor="middle" className="font-game" fontSize="12.5" fill="#B45309">
            나눗셈 검산 2단계로 백점 사수!
          </text>

          {/* Rule 1 */}
          <rect x="14" y="54" width="212" height="48" rx="2" fill={INK} />
          <rect x="11" y="51" width="212" height="48" rx="2" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2.2" />
          <text x="117" y="71" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">
            ① 나머지 규칙: 나머지 &lt; 나누는 수
          </text>
          <text x="117" y="90" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
            (예: 13 &lt; 35 ⭕ / 38 &gt; 35 ❌ 더 나눠야 해!)
          </text>

          {/* Rule 2 */}
          <rect x="14" y="112" width="212" height="50" rx="2" fill={INK} />
          <rect x="11" y="109" width="212" height="50" rx="2" fill={softBg('#ECFDF5')} stroke="#059669" strokeWidth="2.2" />
          <text x="117" y="130" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">
            ② 검산식: (나누는 수)×(몫)+(나머지)
          </text>
          <text x="117" y="150" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>
            35 × 7 + 13 = <tspan fill="#047857">258 ⭕</tspan>
          </text>

          <Stickman x={50} y={176} scale={0.72} pose="hero" armL={[-15, 14]} armR={[16, 8]} />
          <rect x="90" y="172" width="136" height="38" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="158" y="195" textAnchor="middle" className="font-game" fontSize="11.5" fill="#B45309">
            원래 수 258 나오면 완벽!
          </text>
        </svg>
      );
    }

    /* 15: 문장제 상자 +1 도전 */
    case 'muldiv4_word_pack_boxes': {
      const boxFill = softBg('#FFEDD5');
      const orangeFill = isInkSaving ? '#FFFFFF' : '#F97316';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#EDE9FE')} stroke="#7C3AED" strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#5B21B6">
            귤 255개 ÷ 24개씩 = 10상자...15개
          </text>

          {/* Left: full boxes only */}
          <rect x="12" y="45" width="102" height="90" rx="2" fill={INK} />
          <rect x="9" y="42" width="102" height="90" rx="2" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2.2" />
          <text x="60" y="57" textAnchor="middle" className="font-game" fontSize="10.2" fill="#1D4ED8">
            가득 채운 상자만?
          </text>
          <text x="60" y="76" textAnchor="middle" className="font-game" fontSize="16.5" fill="#1D4ED8">
            10 상자
          </text>
          {/* 3 neat tangerine crates */}
          {[22, 49, 76].map((bx, i) => (
            <g key={`lbox-${i}`} transform={`translate(${bx}, 84)`}>
              <rect x="0" y="0" width="20" height="15" rx="2" fill={boxFill} stroke={isInkSaving ? INK : '#EA580C'} strokeWidth="1.5" />
              <circle cx="6.5" cy="7.5" r="2.6" fill={orangeFill} stroke={INK} strokeWidth="0.9" />
              <circle cx="13.5" cy="7.5" r="2.6" fill={orangeFill} stroke={INK} strokeWidth="0.9" />
            </g>
          ))}
          <text x="60" y="119" textAnchor="middle" className="font-game" fontSize="9.8" fill="#64748B">
            (남은 15개는 패스!)
          </text>

          {/* Right: pack all */}
          <rect x="130" y="45" width="102" height="90" rx="2" fill={INK} />
          <rect x="127" y="42" width="102" height="90" rx="2" fill={softBg('#FEF9C3')} stroke="#EA580C" strokeWidth="2.2" />
          <text x="178" y="57" textAnchor="middle" className="font-game" fontSize="10.2" fill="#EA580C">
            남김없이 다 담기?
          </text>
          <text x="178" y="76" textAnchor="middle" className="font-game" fontSize="16.5" fill="#DC2626">
            11 상자!
          </text>
          {/* 3 neat crates + dashed +1 crate */}
          {[134, 155, 176].map((bx, i) => (
            <g key={`rbox-${i}`} transform={`translate(${bx}, 84)`}>
              <rect x="0" y="0" width="17" height="14" rx="2" fill={boxFill} stroke={isInkSaving ? INK : '#EA580C'} strokeWidth="1.4" />
              <circle cx="5.5" cy="7" r="2.3" fill={orangeFill} stroke={INK} strokeWidth="0.8" />
              <circle cx="11.5" cy="7" r="2.3" fill={orangeFill} stroke={INK} strokeWidth="0.8" />
            </g>
          ))}
          <g transform="translate(198, 84)">
            <rect x="0" y="0" width="24" height="14" rx="2" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.6" strokeDasharray="3 1.5" />
            <circle cx="6.5" cy="7" r="2.4" fill={orangeFill} stroke={INK} strokeWidth="0.8" />
            <text x="16.5" y="10" textAnchor="middle" className="font-game" fontSize="8.5" fill="#DC2626">
              +1
            </text>
          </g>
          <text x="178" y="119" textAnchor="middle" className="font-game" fontSize="9.8" fill="#B45309">
            (15개 담을 상자 +1!)
          </text>

          <Stickman x={48} y={145} scale={0.84} pose="hero" armL={[-13, 18]} armR={[16, 8]} />
          <rect x="86" y="144" width="142" height="38" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="10.5" fill="#5B21B6">
            ‘모두 담기’·‘모두 타기’는
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            나머지 있으면 무조건 +1!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#5B21B6">
            문제 끝 문장을 읽고 +1 할지 말지 결정하자!
          </text>
        </svg>
      );
    }

    /* 11: 최종 보스 곱셈·나눗셈 2관문 (세×두 1문제 + 세÷두 1문제) */
    case 'muldiv4_boss': {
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

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill={bwMode ? INK : lightMode ? '#B45309' : '#FACC15'}>
            최종 보스! 곱셈·나눗셈 2관문
          </text>

          {/* 2 Gold-shadowed Boss Challenge Podiums: 세×두 1문제 + 세÷두 1문제 */}
          <g transform="translate(68, 66)">
            <rect x="-47" y="-26" width="98" height="58" rx="2" fill={bossShadow} />
            <rect x="-50" y="-29" width="98" height="58" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-11" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">
              1관문 · 세×두
            </text>
            <text x="-1" y="7" textAnchor="middle" className="font-game" fontSize="11.2" fill={INK}>
              348 × 26
            </text>
            <text x="-1" y="22" textAnchor="middle" className="font-game" fontSize="9.5" fill="#2563EB">
              곱셈값 = ?
            </text>
          </g>
          <g transform="translate(174, 66)">
            <rect x="-47" y="-26" width="98" height="58" rx="2" fill={bossShadow} />
            <rect x="-50" y="-29" width="98" height="58" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-11" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">
              2관문 · 세÷두
            </text>
            <text x="-1" y="7" textAnchor="middle" className="font-game" fontSize="11.2" fill={INK}>
              864 ÷ 36
            </text>
            <text x="-1" y="22" textAnchor="middle" className="font-game" fontSize="9.5" fill="#059669">
              몫 = ?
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
            “곱셈 1문제 · 나눗셈 1문제 도전!”
          </text>

          {/* Crisp white podium for 2 blank boxes */}
          <rect x="64" y="132" width="164" height="60" rx="2" fill={bossShadow} />
          <rect x="61" y="129" width="164" height="60" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <g transform="translate(104, 159)">
            <rect x="-26" y="-15" width="52" height="30" rx="2" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2" strokeDasharray="3 2" />
            <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="14" fill="#DC2626">
              ?
            </text>
          </g>
          <g transform="translate(182, 159)">
            <rect x="-26" y="-15" width="52" height="30" rx="2" fill="#ECFDF5" stroke="#059669" strokeWidth="2" strokeDasharray="3 2" />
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

    case 'muldiv4_praise':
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
            4학년 1학기 3단원 완주!!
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
            멋진 도전자, 곱셈과 나눗셈 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10.2" fill="#334155">
            4-1 곱셈과 나눗셈 개념 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 큰 곱셈·나눗셈 챔피언 등극!!
          </text>
        </svg>
      );
    }
  }
};
