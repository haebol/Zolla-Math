import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';
import { HeroJMan, HeroJManVariant } from './HeroJManVariants';

interface Mul3ComicSceneProps {
  sceneType: EpisodeSceneType;
  inkMode?: PrintInkMode;
}

const INK = '#141B29';
const GOLD_SUM = '#FACC15';
const BLUE_1F = '#38BDF8';
const BLUE_INK = '#2563EB';
const RED_2F = '#DC2626';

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

  const resolvedArmL: [number, number] = armL ?? [-14, 24];
  const resolvedArmR: [number, number] = armR ?? [14, 10];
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
          points="-2,16 -22,34 -13,44 -1,31"
          fill="#EF4444"
          stroke={INK}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}

      {/* Draw torso, arms, hands, legs & shoes BEFORE the head circle so limbs never cut over the face outline */}
      <line x1="0" y1={headR} x2="0" y2="36" stroke={strokeColor} strokeWidth="3.2" strokeLinecap="round" />
      <path d={leftArm.d} fill="none" stroke={strokeColor} strokeWidth="2.8" strokeLinecap="round" />
      <path d={rightArm.d} fill="none" stroke={strokeColor} strokeWidth="2.8" strokeLinecap="round" />
      <circle cx={leftArm.ax} cy={leftArm.ay} r="2.8" fill="#FFFFFF" stroke={strokeColor} strokeWidth="1.6" />
      <circle cx={rightArm.ax} cy={rightArm.ay} r="2.8" fill="#FFFFFF" stroke={strokeColor} strokeWidth="1.6" />
      <line x1="0" y1="36" x2={resolvedLegL[0]} y2={resolvedLegL[1]} stroke={strokeColor} strokeWidth="3" strokeLinecap="round" />
      <line x1="0" y1="36" x2={resolvedLegR[0]} y2={resolvedLegR[1]} stroke={strokeColor} strokeWidth="3" strokeLinecap="round" />
      <ellipse cx={resolvedLegL[0] - 1} cy={resolvedLegL[1] + 2} rx="5.5" ry="2.8" fill={shoeColor} stroke={INK} strokeWidth="1.5" />
      <ellipse cx={resolvedLegR[0] + 1} cy={resolvedLegR[1] + 2} rx="5.5" ry="2.8" fill={shoeColor} stroke={INK} strokeWidth="1.5" />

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
    </g>
  );
};

// ============================================================================
// [영상] 연동 1~10차시 카드 전용 — 밝은 등급별 테마 배경 + 보라신발 졸라맨 계산완료 컷
// ============================================================================
const VIDEO_COL_X = [60, 96, 132, 168] as const; // 천, 백, 십, 일

type LessonThemeTone = 'blue' | 'emerald' | 'gold' | 'hazard';

interface VideoCarrySpec {
  colIdx: 0 | 1 | 2 | 3;
  digit: number;
  floor?: 1 | 2;
  dx?: number;
}

interface JollamanPoseSpec {
  pose: StickPose;
  variant?: HeroJManVariant;
  flip?: boolean;
  armL?: [number, number];
  armR?: [number, number];
  legL?: [number, number];
  legR?: [number, number];
  rotate?: number;
  sweat?: boolean;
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
  tipBar: string;
  jollaman: JollamanPoseSpec;
  compactHill?: boolean;
  children: React.ReactNode;
}> = ({ inkMode, tone, tipBar, jollaman, compactHill = false, children }) => {
  const lightMode = inkMode !== 'full';
  const bwMode = inkMode === 'bw_worksheet';
  const palette = LESSON_THEME_PALETTE[tone];
  const hillTop = compactHill ? 186 : 178;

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

      {/* Place-Value Rails (천 · 백 · 십 · 일) */}
      {(['천', '백', '십', '일'] as const).map((label, idx) => (
        <g key={label}>
          <line
            x1={VIDEO_COL_X[idx]}
            y1="26"
            x2={VIDEO_COL_X[idx]}
            y2={hillTop + 12}
            stroke={lightMode ? '#CBD5E1' : palette.railStroke}
            strokeWidth="1.1"
            strokeDasharray="3 3"
          />
          <text
            x={VIDEO_COL_X[idx]}
            y="19"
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
      {jollaman.variant ? (
        <HeroJMan
          variant={jollaman.variant}
          x={211}
          y={140}
          scale={0.63}
          flip={jollaman.flip}
          bwMode={bwMode}
        />
      ) : (
        <Stickman
          x={211}
          y={140}
          scale={0.66}
          pose={jollaman.pose}
          armL={jollaman.armL}
          armR={jollaman.armR}
          legL={jollaman.legL}
          legR={jollaman.legR}
          rotate={jollaman.rotate ?? 0}
          sweat={jollaman.sweat ?? false}
        />
      )}

      {/* Bottom Summary Bar */}
      <g transform="translate(10, 198)">
        <rect
          x="1.5"
          y="1.5"
          width="220"
          height="23"
          rx="4"
          fill={lightMode ? '#CBD5E1' : INK}
        />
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
          fontSize="9.8"
          fill={bwMode ? INK : palette.barText}
        >
          {tipBar}
        </text>
      </g>
    </svg>
  );
};

const MulSingleFloorVideoFinal: React.FC<{
  inkMode: PrintInkMode;
  tone: LessonThemeTone;
  topDigits: (string | null)[];
  multDigits: (string | null)[];
  answerDigits: (string | null)[];
  carries?: VideoCarrySpec[];
  jollaman: JollamanPoseSpec;
  tipBar: string;
}> = ({
  inkMode,
  tone,
  topDigits,
  multDigits,
  answerDigits,
  carries = [],
  jollaman,
  tipBar,
}) => {
  const bwMode = inkMode === 'bw_worksheet';
  const palette = LESSON_THEME_PALETTE[tone];
  const multFill = bwMode ? INK : BLUE_INK;
  const ansFill = bwMode ? INK : palette.ansFill;

  return (
    <LessonStageFrame inkMode={inkMode} tone={tone} tipBar={tipBar} jollaman={jollaman}>
      {/* Clean Carry Circles (NO diagonal slash!) */}
      {carries.map((c, idx) => (
        <g key={`vc-${c.colIdx}-${idx}`} transform={`translate(${VIDEO_COL_X[c.colIdx] + (c.dx ?? 0)}, 42)`}>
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
            x={VIDEO_COL_X[idx]}
            y="76"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="27"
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
        x="26"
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
            x={VIDEO_COL_X[idx]}
            y="114"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="27"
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
      <line x1="16" y1="125" x2="188" y2="125" stroke="#FFFFFF" strokeWidth="5.4" strokeLinecap="round" />
      <line x1="16" y1="125" x2="188" y2="125" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />

      {/* Completed Answer */}
      {answerDigits.map((d, idx) =>
        d !== null ? (
          <text
            key={`va-${idx}`}
            x={VIDEO_COL_X[idx]}
            y="163"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="28"
            fill={ansFill}
            stroke="#FFFFFF"
            strokeWidth="4.5"
            paintOrder="stroke"
          >
            {d}
          </text>
        ) : null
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
  jollaman: JollamanPoseSpec;
  tipBar: string;
}> = ({
  inkMode,
  tone,
  topDigits,
  multDigits,
  floor1Digits,
  floor2Digits,
  answerDigits,
  carries = [],
  jollaman,
  tipBar,
}) => {
  const bwMode = inkMode === 'bw_worksheet';
  const palette = LESSON_THEME_PALETTE[tone];
  const f1Fill = bwMode ? INK : BLUE_INK;
  const f2Fill = bwMode ? INK : RED_2F;
  const ansFill = bwMode ? INK : palette.ansFill;

  return (
    <LessonStageFrame inkMode={inkMode} tone={tone} tipBar={tipBar} jollaman={jollaman} compactHill>
      {/* Clean Carry Circles (NO slash!) */}
      {carries.map((c, idx) => {
        const isSecondFloor = c.floor === 2;
        return (
          <g
            key={`vc2-${c.colIdx}-${idx}`}
            transform={`translate(${VIDEO_COL_X[c.colIdx] + (c.dx ?? 0)}, 32)`}
          >
            <circle
              cx="0"
              cy="0"
              r="7.5"
              fill={bwMode ? '#FFFFFF' : isSecondFloor ? '#FEE2E2' : '#DBEAFE'}
              stroke={bwMode ? INK : isSecondFloor ? RED_2F : BLUE_INK}
              strokeWidth="1.7"
            />
            <text
              x="0"
              y="3.2"
              textAnchor="middle"
              className="font-mono-num font-bold"
              fontSize="9.5"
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
            x={VIDEO_COL_X[idx]}
            y="58"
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

      {/* × and Bottom Multiplier (2=red, 3=blue) */}
      <text
        x="28"
        y="83"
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
            x={VIDEO_COL_X[idx]}
            y="84"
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
      <line x1="18" y1="92" x2="188" y2="92" stroke="#FFFFFF" strokeWidth="4.8" strokeLinecap="round" />
      <line x1="18" y1="92" x2="188" y2="92" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />

      {/* 1F Product */}
      {floor1Digits.map((d, idx) =>
        d !== null ? (
          <text
            key={`v2f1-${idx}`}
            x={VIDEO_COL_X[idx]}
            y="114"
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
        x="28"
        y="139"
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
            <g key="v2f2-brick" transform={`translate(${VIDEO_COL_X[3]}, 132)`}>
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
            x={VIDEO_COL_X[idx]}
            y="140"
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

      {/* Bar 2 */}
      <line x1="18" y1="150" x2="188" y2="150" stroke="#FFFFFF" strokeWidth="4.8" strokeLinecap="round" />
      <line x1="18" y1="150" x2="188" y2="150" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />

      {/* Completed Final Answer */}
      {answerDigits.map((d, idx) =>
        d !== null ? (
          <text
            key={`v2a-${idx}`}
            x={VIDEO_COL_X[idx]}
            y="178"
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

export const Mul3ComicScene: React.FC<Mul3ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const isBw = inkMode === 'bw_worksheet';
  const softBg = (fullColor: string) => (isInkSaving ? '#FFFFFF' : fullColor);
  const shadowInk = isInkSaving ? '#CBD5E1' : INK;

  switch (sceneType) {
    /* 00. 3-2 곱셈 도감 설명서 (17장 맞춰 정확히 동기화) */
    case 'mul3_guide': {
      const legend = [
        {
          color: '#2563EB',
          tag: '기본',
          rank: '★ N',
          desc: '올림없음·몇십 (3장)',
        },
        {
          color: '#059669',
          tag: '필살',
          rank: '★★ R',
          desc: '올림1·쪼개기·넓이 (5장)',
        },
        {
          color: '#D97706',
          tag: '핵심',
          rank: '★★★ SR',
          desc: '두×두 올림 완성 (2장)',
        },
        {
          color: '#EA580C',
          tag: '함정·도전',
          rank: '★★★ SR',
          desc: '0함정·올림구분·퍼즐 (3장)',
        },
        {
          color: '#0F172A',
          tag: '보스·칭찬',
          rank: '★★★★ SSR',
          desc: '최종보스·완주 (2장)',
        },
      ];
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={isInkSaving ? '#FFFFFF' : '#F8FAFC'} />

          {/* Header Mini Mascot Jollaman */}
          <g transform="translate(28, 28) scale(0.7)">
            <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke={INK} strokeWidth="3" />
            <LoopHair x={0} y={-14} />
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
          <rect x="12" y="54" width="220" height="30" rx="2" fill={shadowInk} />
          <rect x="10" y="52" width="220" height="30" rx="2" fill={isInkSaving ? '#FFFFFF' : '#FEF08A'} stroke={INK} strokeWidth="2.2" />
          <text x="120" y="71" textAnchor="middle" className="font-game" fontSize="9.6" fill={INK}>
            순서: 1~9차시 → 그림·0함정·퍼즐 → 보스!
          </text>

          {/* 2. Role & Rarity Table */}
          <rect x="12" y="94" width="220" height="128" rx="2" fill={shadowInk} />
          <rect x="10" y="92" width="220" height="128" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="20" y="109" className="font-game" fontSize="10.5" fill={INK}>
            역할 &amp; 희귀도 피라미드 (표지 1 + 15장)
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
                <text x="128" y={ry} className="font-body font-bold" fontSize="8.2" fill="#475569">
                  {row.desc}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    /* 1차시 · 세×한 · 올림 없음 (123 × 3 = 369 · 기본 blue) */
    case 'mul3_3by1_no_carry':
      return (
        <MulSingleFloorVideoFinal
          inkMode={inkMode}
          tone="blue"
          topDigits={[null, '1', '2', '3']}
          multDigits={[null, null, null, '3']}
          answerDigits={[null, '3', '6', '9']}
          jollaman={{ pose: 'happy', armL: [-16, 4], armR: [18, -4], legL: [-11, 49], legR: [11, 49] }}
          tipBar="일→십→백 순서대로 착착! 369!"
        />
      );

    /* 2차시 · 세×한 · 일의 자리 올림 (216 × 3 = 648 · 필살 emerald) */
    case 'mul3_3by1_carry_one':
      return (
        <MulSingleFloorVideoFinal
          inkMode={inkMode}
          tone="emerald"
          topDigits={[null, '2', '1', '6']}
          multDigits={[null, null, null, '3']}
          answerDigits={[null, '6', '4', '8']}
          carries={[{ colIdx: 2, digit: 1 }]}
          jollaman={{ pose: 'sunglasses', armL: [-15, 22], armR: [17, -6], rotate: -4 }}
          tipBar="1×3 먼저 곱하고 올린 1 꿀밤 합체!"
        />
      );

    /* 3차시 · 세×한 · 십/백의 자리 올림 (368 × 4 = 1472 · 필살 emerald) */
    case 'mul3_3by1_double_carry':
      return (
        <MulSingleFloorVideoFinal
          inkMode={inkMode}
          tone="emerald"
          topDigits={[null, '3', '6', '8']}
          multDigits={[null, null, null, '4']}
          answerDigits={['1', '4', '7', '2']}
          carries={[
            { colIdx: 1, digit: 2 },
            { colIdx: 2, digit: 3 },
          ]}
          jollaman={{ pose: 'headband', variant: 'iron_fly' }}
          tipBar="연속 받아올림 도미노! 천의 자리 돌파!"
        />
      );

    /* 4차시 · 몇십 × 몇십 (30 × 70 = 2100 · 기본 blue) */
    case 'mul3_tens_times_tens':
      return (
        <MulSingleFloorVideoFinal
          inkMode={inkMode}
          tone="blue"
          topDigits={[null, null, '3', '0']}
          multDigits={[null, null, '7', '0']}
          answerDigits={['2', '1', '0', '0']}
          jollaman={{ pose: 'sunglasses', variant: 'spider_web' }}
          tipBar="뒤에 0 두 개 먼저 깔고 3×7=21!"
        />
      );

    /* 5차시 · 몇십몇 × 몇십 (24 × 30 = 720 · 기본 blue) */
    case 'mul3_2by2_tens':
      return (
        <MulSingleFloorVideoFinal
          inkMode={inkMode}
          tone="blue"
          topDigits={[null, null, '2', '4']}
          multDigits={[null, null, '3', '0']}
          answerDigits={[null, '7', '2', '0']}
          carries={[{ colIdx: 1, digit: 1 }]}
          jollaman={{ pose: 'happy', variant: 'super_fly' }}
          tipBar="0 하나 먼저 적고 24×3=72 쑥!"
        />
      );

    /* 6차시 · 몇 × 몇십몇 (4 × 13 = 52 · 필살 emerald · 1행 세로셈) */
    case 'mul3_1by2_vertical':
      return (
        <MulSingleFloorVideoFinal
          inkMode={inkMode}
          tone="emerald"
          topDigits={[null, null, null, '4']}
          multDigits={[null, null, '1', '3']}
          answerDigits={[null, null, '5', '2']}
          carries={[{ colIdx: 2, digit: 1 }]}
          jollaman={{ pose: 'headband', armL: [-16, 12], armR: [18, -8], legL: [-10, 50], legR: [13, 46] }}
          tipBar="3×4=12(올림1) → 1×4+1=5 한 줄 52!"
        />
      );

    /* 7차시 · 두×두 · 올림 없음 (21 × 13 = 273 · 필살 emerald) */
    case 'mul3_2by2_no_carry':
      return (
        <MulTwoFloorVideoFinal
          inkMode={inkMode}
          tone="emerald"
          topDigits={[null, null, '2', '1']}
          multDigits={[null, null, '1', '3']}
          floor1Digits={[null, null, '6', '3']}
          floor2Digits={[null, '2', '1', '0']}
          answerDigits={[null, '2', '7', '3']}
          jollaman={{ pose: 'happy', variant: 'super_stand' }}
          tipBar="올림 제로! 63 + 210 깔끔 클리어!"
        />
      );

    /* 8차시 · 두×두 · 올림 한 번 (16 × 12 = 192 · 핵심 gold) */
    case 'mul3_2by2_vertical':
      return (
        <MulTwoFloorVideoFinal
          inkMode={inkMode}
          tone="gold"
          topDigits={[null, null, '1', '6']}
          multDigits={[null, null, '1', '2']}
          floor1Digits={[null, null, '3', '2']}
          floor2Digits={[null, '1', '6', '0']}
          answerDigits={[null, '1', '9', '2']}
          carries={[{ colIdx: 2, digit: 1, floor: 1 }]}
          jollaman={{ pose: 'sunglasses', variant: 'spider_hang' }}
          tipBar="2층 일의 자리 0 벽돌 잊지 마!"
        />
      );

    /* 9차시 · 두×두 · 올림 여러 번 (48 × 96 = 4608 · 핵심 gold) */
    case 'mul3_2by2_multi_carry':
      return (
        <MulTwoFloorVideoFinal
          inkMode={inkMode}
          tone="gold"
          topDigits={[null, null, '4', '8']}
          multDigits={[null, null, '9', '6']}
          floor1Digits={[null, '2', '8', '8']}
          floor2Digits={['4', '3', '2', '0']}
          answerDigits={['4', '6', '0', '8']}
          carries={[
            { colIdx: 1, digit: 7, floor: 2 },
            { colIdx: 2, digit: 4, floor: 1 },
          ]}
          jollaman={{ pose: 'strain', armL: [-16, 14], armR: [16, 14], sweat: true }}
          tipBar="1·2층 올림 차근차근 모으면 4608!"
        />
      );

    /* 10차시 · [특화] 0이 있는 곱셈과 자리 맞추기 (304 × 5 = 1520 · 함정 hazard) */
    case 'mul3_3by1_mid_zero':
      return (
        <MulSingleFloorVideoFinal
          inkMode={inkMode}
          tone="hazard"
          topDigits={[null, '3', '0', '4']}
          multDigits={[null, null, null, '5']}
          answerDigits={['1', '5', '2', '0']}
          carries={[{ colIdx: 2, digit: 2 }]}
          jollaman={{ pose: 'panic', armL: [-17, -4], armR: [17, -4], sweat: true }}
          tipBar="가운데 0이어도 올림 2는 살아있다!"
        />
      );

    /* 6차시 · 몇 × 몇십몇 (4 × 13 = 52) */
    case 'mul3_1by2_split':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#ECFDF5')} />

          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="14" fill="#065F46">
            4 × 13 → 13을 쫙 가르자!!
          </text>

          {/* Giant 4 × 13 header equation */}
          <text x="88" y="54" textAnchor="middle" className="font-mono-num font-bold" fontSize="22" fill={INK}>
            4 ×
          </text>
          <rect x="115" y="34" width="52" height="26" rx="3" fill={isInkSaving ? '#FFFFFF' : '#FEF08A'} stroke={INK} strokeWidth="2.2" />
          <text x="141" y="54" textAnchor="middle" className="font-mono-num font-bold" fontSize="22" fill="#DC2626">
            13
          </text>

          {/* Karate split lines */}
          <line x1="141" y1="30" x2="141" y2="64" stroke="#DC2626" strokeWidth="2.4" strokeDasharray="3 2" />
          <path d="M 122 62 L 72 78" stroke="#2563EB" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M 160 62 L 180 78" stroke="#D97706" strokeWidth="2.6" strokeLinecap="round" />

          {/* Left Crisp Shadow Card: 4 × 10 = 40 */}
          <rect x="20" y="83" width="88" height="58" rx="3" fill={shadowInk} />
          <rect x="17" y="80" width="88" height="58" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="61" y="102" textAnchor="middle" className="font-game" fontSize="13.5" fill="#2563EB">
            4 × 10
          </text>
          <text x="61" y="128" textAnchor="middle" className="font-mono-num font-bold" fontSize="22" fill="#1E40AF">
            40
          </text>

          <text x="120" y="117" textAnchor="middle" className="font-game" fontSize="20" fill={INK}>
            +
          </text>

          {/* Right Crisp Shadow Card: 4 × 3 = 12 */}
          <rect x="138" y="83" width="88" height="58" rx="3" fill={shadowInk} />
          <rect x="135" y="80" width="88" height="58" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="179" y="102" textAnchor="middle" className="font-game" fontSize="13.5" fill="#D97706">
            4 × 3
          </text>
          <text x="179" y="128" textAnchor="middle" className="font-mono-num font-bold" fontSize="22" fill="#B45309">
            12
          </text>

          {/* Karate Happy Jollaman + Giant 52 Result Card */}
          <Stickman x={44} y={160} scale={0.72} pose="happy" armL={[-16, -2]} armR={[20, -10]} />

          <rect x="78" y="154" width="144" height="38" rx="3" fill={shadowInk} />
          <rect x="75" y="151" width="144" height="38" rx="3" fill={isInkSaving ? '#FFFFFF' : '#D1FAE5'} stroke={INK} strokeWidth="2.4" />
          <text x="147" y="177" textAnchor="middle" className="font-game" fontSize="18" fill="#047857">
            40 + 12 = 52!!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="12.2" fill="#065F46">
            13을 10이랑 3으로 가르면 1초 컷!
          </text>
        </svg>
      );

    /* 세로셈 둘째 줄 자리 밀기 비밀! (3 × 24 = 72) */
    case 'mul3_1by2_vertical_trap':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#FFF7ED')} />

          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.8" fill="#DC2626">
            둘째 줄 안 밀면 대참사!!
          </text>

          {/* Left: Trap (Not shifted!) */}
          <g transform="translate(14, 34)">
            <rect x="2" y="2" width="96" height="108" rx="3" fill={shadowInk} />
            <rect x="0" y="0" width="96" height="108" rx="3" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.4" />
            <text x="72" y="22" textAnchor="end" className="font-mono-num font-bold" fontSize="16" fill={INK}>
              3
            </text>
            <text x="24" y="40" textAnchor="middle" className="font-mono-num font-bold" fontSize="14" fill={INK}>
              ×
            </text>
            <text x="72" y="40" textAnchor="end" className="font-mono-num font-bold" fontSize="16" fill={INK}>
              2 4
            </text>
            <line x1="16" y1="46" x2="80" y2="46" stroke={INK} strokeWidth="2" />
            <text x="72" y="64" textAnchor="end" className="font-mono-num font-bold" fontSize="15.5" fill={INK}>
              1 2
            </text>
            <text x="72" y="81" textAnchor="end" className="font-mono-num font-bold" fontSize="15.5" fill="#DC2626">
              6
            </text>
            <line x1="16" y1="86" x2="80" y2="86" stroke={INK} strokeWidth="2" />
            <text x="72" y="102" textAnchor="end" className="font-mono-num font-bold" fontSize="16" fill="#DC2626">
              1 8 ✕
            </text>
            <line x1="16" y1="68" x2="80" y2="100" stroke="#EF4444" strokeWidth="2.8" strokeLinecap="round" />
          </g>

          {/* Crying Jollaman below Left Trap */}
          <Stickman x={34} y={162} scale={0.62} pose="crying" armL={[-13, 12]} armR={[13, 10]} />
          <text x="82" y="178" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            “줄 안 밀어 땡!”
          </text>

          <line x1="120" y1="32" x2="120" y2="192" stroke="#FDBA74" strokeWidth="2" strokeDasharray="4 3" />

          {/* Right: Correct Shift Left */}
          <g transform="translate(130, 34)">
            <rect x="2" y="2" width="96" height="108" rx="3" fill={shadowInk} />
            <rect x="0" y="0" width="96" height="108" rx="3" fill="#FFFFFF" stroke="#16A34A" strokeWidth="2.6" />
            <text x="72" y="22" textAnchor="end" className="font-mono-num font-bold" fontSize="16" fill={INK}>
              3
            </text>
            <text x="24" y="40" textAnchor="middle" className="font-mono-num font-bold" fontSize="14" fill={INK}>
              ×
            </text>
            <text x="72" y="40" textAnchor="end" className="font-mono-num font-bold" fontSize="16" fill={INK}>
              2 4
            </text>
            <line x1="16" y1="46" x2="80" y2="46" stroke={INK} strokeWidth="2" />
            <text x="72" y="64" textAnchor="end" className="font-mono-num font-bold" fontSize="15.5" fill={INK}>
              1 2
            </text>
            <text x="58" y="81" textAnchor="end" className="font-mono-num font-bold" fontSize="15.5" fill="#2563EB">
              6
            </text>
            <text x="72" y="81" textAnchor="end" className="font-mono-num font-bold" fontSize="14" fill="#94A3B8">
              0
            </text>
            <line x1="16" y1="86" x2="80" y2="86" stroke={INK} strokeWidth="2" />
            <text x="74" y="102" textAnchor="end" className="font-mono-num font-bold" fontSize="16" fill="#15803D">
              7 2 ◎
            </text>
          </g>

          {/* Cool Jollaman below Right Truth */}
          <Stickman x={152} y={162} scale={0.62} pose="sunglasses" armR={[14, 0]} />
          <text x="196" y="178" textAnchor="middle" className="font-game" fontSize="11.5" fill="#2563EB">
            ← 3×20=60!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="12.2" fill="#B45309">
            2층은 십의 자리! 한 칸 왼쪽으로 밀기!
          </text>
        </svg>
      );

    /* 7차시 · 두×두 · 올림 없음 (21 × 13 = 273) */
    case 'mul3_2by2_area_model':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#ECFDF5')} />

          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill="#065F46">
            올림 ZERO! 21 × 13 4칸 상자!
          </text>

          {/* Big Airy 2×2 Area Grid */}
          <g transform="translate(36, 36)">
            <text x="64" y="13" textAnchor="middle" className="font-mono-num font-bold" fontSize="13" fill="#2563EB">
              20
            </text>
            <text x="148" y="13" textAnchor="middle" className="font-mono-num font-bold" fontSize="13" fill="#D97706">
              1
            </text>
            <text x="10" y="46" textAnchor="end" className="font-mono-num font-bold" fontSize="13" fill="#2563EB">
              10
            </text>
            <text x="10" y="88" textAnchor="end" className="font-mono-num font-bold" fontSize="13" fill="#D97706">
              3
            </text>

            {/* Drop shadow */}
            <rect x="23" y="22" width="164" height="84" rx="2" fill={shadowInk} />

            {/* 20×10 = 200 */}
            <rect x="20" y="19" width="88" height="44" fill={isInkSaving ? '#FFFFFF' : '#DBEAFE'} stroke={INK} strokeWidth="2.2" />
            <text x="64" y="34" textAnchor="middle" className="font-mono-num font-bold" fontSize="8.5" fill="#475569">
              20×10
            </text>
            <text x="64" y="54" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill="#1E40AF">
              200
            </text>

            {/* 1×10 = 10 */}
            <rect x="108" y="19" width="76" height="44" fill={isInkSaving ? '#FFFFFF' : '#FEF08A'} stroke={INK} strokeWidth="2.2" />
            <text x="146" y="34" textAnchor="middle" className="font-mono-num font-bold" fontSize="8.5" fill="#475569">
              1×10
            </text>
            <text x="146" y="54" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill="#B45309">
              10
            </text>

            {/* 20×3 = 60 */}
            <rect x="20" y="63" width="88" height="40" fill={isInkSaving ? '#FFFFFF' : '#D1FAE5'} stroke={INK} strokeWidth="2.2" />
            <text x="64" y="77" textAnchor="middle" className="font-mono-num font-bold" fontSize="8.5" fill="#475569">
              20×3
            </text>
            <text x="64" y="96" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill="#059669">
              60
            </text>

            {/* 1×3 = 3 */}
            <rect x="108" y="63" width="76" height="40" fill={isInkSaving ? '#FFFFFF' : '#FCE7F3'} stroke={INK} strokeWidth="2.2" />
            <text x="146" y="77" textAnchor="middle" className="font-mono-num font-bold" fontSize="8.5" fill="#475569">
              1×3
            </text>
            <text x="146" y="96" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill="#BE185D">
              3
            </text>
          </g>

          {/* Magic Doctor Strange J-man + Big Result Bar */}
          <HeroJMan variant="strange_shield" x={33} y={161} scale={0.66} bwMode={isBw} />

          <rect x="65" y="156" width="160" height="36" rx="3" fill={shadowInk} />
          <rect x="62" y="153" width="160" height="36" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="142" y="177" textAnchor="middle" className="font-game" fontSize="14.5" fill="#059669">
            200+10+60+3 = 273!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="12.2" fill="#065F46">
            올림 ZERO! 네 칸 합체하면 273 깔끔!
          </text>
        </svg>
      );

    /* 받아올림이 많아서 헷갈릴 땐? (48 × 26 = 1248 · 천·백·십·일 + 받아올림 세로줄 완벽 정렬) */
    case 'mul3_carry_overwrite_trap': {
      const COL = [52, 73, 94, 115] as const;
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#FFF7ED')} />

          <text x="120" y="20" textAnchor="middle" className="font-game" fontSize="13.5" fill="#DC2626">
            1층 올림 쓱싹 지우고 2층 출발!!
          </text>

          {/* Giant Vertical Stage on Left */}
          <rect x="18" y="31" width="124" height="164" rx="3" fill={shadowInk} />
          <rect x="15" y="28" width="124" height="164" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2.5" />

          {/* Subtle Place-Value Alignment Rails */}
          {COL.map((cx) => (
            <line
              key={`trap-rail-${cx}`}
              x1={cx}
              y1="34"
              x2={cx}
              y2="188"
              stroke={isInkSaving ? '#F1F5F9' : '#E2E8F0'}
              strokeWidth="1"
              strokeDasharray="3 2"
            />
          ))}

          {/* Place-Value Headers (백·십·일) inside top of pad so COL[1] carry 1 is crystal clear */}
          <text x={COL[1]} y="40" textAnchor="middle" className="font-game" fontSize="8" fill="#64748B">
            백
          </text>
          <text x={COL[2]} y="40" textAnchor="middle" className="font-game" fontSize="8" fill="#64748B">
            십
          </text>
          <text x={COL[3]} y="40" textAnchor="middle" className="font-game" fontSize="8" fill="#64748B">
            일
          </text>

          {/* 2F Carry 1 on Hundreds Column (COL[1] = 73, left of 4) & 1F Carry 4 (slashed) on Tens Column (COL[2] = 94, above 4) */}
          <circle cx={COL[1]} cy="58" r="8.5" fill="#DBEAFE" stroke="#2563EB" strokeWidth="1.8" />
          <text x={COL[1]} y="62" textAnchor="middle" className="font-mono-num font-bold" fontSize="11.5" fill="#2563EB">
            1
          </text>

          <circle cx={COL[2]} cy="58" r="8.5" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1.8" />
          <text x={COL[2]} y="62" textAnchor="middle" className="font-mono-num font-bold" fontSize="11.5" fill="#64748B">
            4
          </text>
          <line x1={COL[2] - 8.5} y1="65" x2={COL[2] + 8.5} y2="51" stroke="#EF4444" strokeWidth="2.6" strokeLinecap="round" />

          {/* Top 4 8 */}
          <text x={COL[2]} y="91" textAnchor="middle" className="font-mono-num font-bold" fontSize="20" fill={INK}>
            4
          </text>
          <text x={COL[3]} y="91" textAnchor="middle" className="font-mono-num font-bold" fontSize="20" fill={INK}>
            8
          </text>

          {/* × 2 6 */}
          <text x="31" y="113" textAnchor="middle" className="font-mono-num font-bold" fontSize="16" fill={INK}>
            ×
          </text>
          <text x={COL[2]} y="113" textAnchor="middle" className="font-mono-num font-bold" fontSize="20" fill={INK}>
            2
          </text>
          <text x={COL[3]} y="113" textAnchor="middle" className="font-mono-num font-bold" fontSize="20" fill={INK}>
            6
          </text>

          <line x1="23" y1="120" x2="131" y2="120" stroke={INK} strokeWidth="2.3" strokeLinecap="round" />

          {/* 1F: 2 8 8 */}
          <text x={COL[1]} y="139" textAnchor="middle" className="font-mono-num font-bold" fontSize="18.5" fill="#2563EB">
            2
          </text>
          <text x={COL[2]} y="139" textAnchor="middle" className="font-mono-num font-bold" fontSize="18.5" fill="#2563EB">
            8
          </text>
          <text x={COL[3]} y="139" textAnchor="middle" className="font-mono-num font-bold" fontSize="18.5" fill="#2563EB">
            8
          </text>

          {/* 2F: 9 6 0 */}
          <text x={COL[1]} y="159" textAnchor="middle" className="font-mono-num font-bold" fontSize="18.5" fill="#DC2626">
            9
          </text>
          <text x={COL[2]} y="159" textAnchor="middle" className="font-mono-num font-bold" fontSize="18.5" fill="#DC2626">
            6
          </text>
          <text x={COL[3]} y="159" textAnchor="middle" className="font-mono-num font-bold" fontSize="16.5" fill="#CBD5E1">
            0
          </text>

          <line x1="23" y1="166" x2="131" y2="166" stroke={INK} strokeWidth="2.3" strokeLinecap="round" />

          {/* Total: 1 2 4 8 */}
          <text x={COL[0]} y="186" textAnchor="middle" className="font-mono-num font-bold" fontSize="19" fill="#15803D">
            1
          </text>
          <text x={COL[1]} y="186" textAnchor="middle" className="font-mono-num font-bold" fontSize="19" fill="#15803D">
            2
          </text>
          <text x={COL[2]} y="186" textAnchor="middle" className="font-mono-num font-bold" fontSize="19" fill="#15803D">
            4
          </text>
          <text x={COL[3]} y="186" textAnchor="middle" className="font-mono-num font-bold" fontSize="19" fill="#15803D">
            8
          </text>

          {/* Dramatic Red Pen Pointer & Headband Jollaman */}
          <path d="M 150 70 L 107 59" stroke="#EF4444" strokeWidth="2.6" strokeLinecap="round" />
          <polygon points="114,55 104,58 112,65" fill="#EF4444" />

          <rect x="150" y="50" width="76" height="44" rx="3" fill={isInkSaving ? '#FFFFFF' : '#FEF2F2'} stroke="#EF4444" strokeWidth="2.2" />
          <text x="188" y="68" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            1층 올림 4
          </text>
          <text x="188" y="85" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
            빗금으로 쓱!
          </text>

          <HeroJMan variant="karate_kick" x={188} y={138} scale={0.74} flip bwMode={isBw} />

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="12.2" fill="#B45309">
            1층 끝난 올림은 지워야 2층과 안 섞여!
          </text>
        </svg>
      );
    }

    /* 10차시 · [특화] 0이 있는 곱셈과 자리 맞추기 (304 × 5 = 1520) */
    case 'mul3_zero_middle_trap':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#FFF7ED')} />

          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill="#DC2626">
            가운데 0이 올림 2를 먹었다?!
          </text>

          {/* Left: Wrong 1500 */}
          <g transform="translate(14, 34)">
            <rect x="2" y="2" width="96" height="108" rx="3" fill={shadowInk} />
            <rect x="0" y="0" width="96" height="108" rx="3" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.4" />
            <text x="48" y="17" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
              올림 실종! ✕
            </text>
            <text x="53" y="33" textAnchor="middle" className="font-mono-num font-bold" fontSize="11" fill="#94A3B8">
              2?
            </text>
            <text x="80" y="52" textAnchor="end" className="font-mono-num font-bold" fontSize="16" fill={INK}>
              3 0 4
            </text>
            <text x="20" y="72" textAnchor="middle" className="font-mono-num font-bold" fontSize="14" fill={INK}>
              ×
            </text>
            <text x="80" y="72" textAnchor="end" className="font-mono-num font-bold" fontSize="16" fill={INK}>
              5
            </text>
            <line x1="14" y1="79" x2="86" y2="79" stroke={INK} strokeWidth="2" />
            <text x="82" y="100" textAnchor="end" className="font-mono-num font-bold" fontSize="17" fill="#DC2626">
              1 5 0 0
            </text>
            <line x1="16" y1="84" x2="84" y2="102" stroke="#EF4444" strokeWidth="2.8" strokeLinecap="round" />
          </g>

          <line x1="120" y1="32" x2="120" y2="148" stroke="#FDBA74" strokeWidth="2" strokeDasharray="4 3" />

          {/* Right: Correct 1520 */}
          <g transform="translate(130, 34)">
            <rect x="2" y="2" width="96" height="108" rx="3" fill={shadowInk} />
            <rect x="0" y="0" width="96" height="108" rx="3" fill="#FFFFFF" stroke="#16A34A" strokeWidth="2.6" />
            <text x="48" y="17" textAnchor="middle" className="font-game" fontSize="10" fill="#15803D">
              0×5+2=2! ◎
            </text>
            <circle cx="53" cy="30" r="8" fill="#FEF08A" stroke="#16A34A" strokeWidth="1.8" />
            <text x="53" y="34" textAnchor="middle" className="font-mono-num font-bold" fontSize="11" fill="#15803D">
              2
            </text>
            <text x="80" y="52" textAnchor="end" className="font-mono-num font-bold" fontSize="16" fill={INK}>
              3 0 4
            </text>
            <text x="20" y="72" textAnchor="middle" className="font-mono-num font-bold" fontSize="14" fill={INK}>
              ×
            </text>
            <text x="80" y="72" textAnchor="end" className="font-mono-num font-bold" fontSize="16" fill={INK}>
              5
            </text>
            <line x1="14" y1="79" x2="86" y2="79" stroke={INK} strokeWidth="2" />
            <text x="82" y="100" textAnchor="end" className="font-mono-num font-bold" fontSize="17" fill="#15803D">
              1 5 2 0
            </text>
          </g>

          {/* Panicking Jollaman + Clean Highlight Box */}
          <Stickman x={40} y={162} scale={0.68} pose="panic" armL={[-14, 2]} armR={[16, -6]} sweat />
          <rect x="75" y="156" width="150" height="36" rx="3" fill={shadowInk} />
          <rect x="72" y="153" width="150" height="36" rx="3" fill={isInkSaving ? '#FFFFFF' : '#FEF9C3'} stroke={INK} strokeWidth="2.2" />
          <text x="147" y="176" textAnchor="middle" className="font-game" fontSize="13" fill="#B45309">
            “0이어도 +2는 살아남아!”
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="12.2" fill="#DC2626">
            십의 자리가 0이어도 올린 수 그대로 내려쓰기!
          </text>
        </svg>
      );

    /* 어림으로 엉터리 답 1초 컷! (49 × 21) — 말풍선 짤림 완전 수정 + 심플화 */
    case 'mul3_estimate_check':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#ECFDF5')} />

          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.8" fill="#065F46">
            어림으로 엉터리 답 1초 컷!!
          </text>

          {/* Big Top Rounding Box */}
          <rect x="21" y="35" width="202" height="44" rx="3" fill={shadowInk} />
          <rect x="18" y="32" width="202" height="44" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="119" y="59" textAnchor="middle" className="font-mono-num font-bold" fontSize="16" fill={INK}>
            49×21 ➔{' '}
            <tspan fill="#059669" fontSize="18">
              50×20 ≈ 1000!
            </tspan>
          </text>

          {/* 2 Clean Comparison Cards */}
          <rect x="20" y="90" width="94" height="58" rx="3" fill={shadowInk} />
          <rect x="17" y="87" width="94" height="58" rx="3" fill={isInkSaving ? '#FFFFFF' : '#FEF2F2'} stroke="#DC2626" strokeWidth="2.4" />
          <text x="64" y="113" textAnchor="middle" className="font-mono-num font-bold" fontSize="20" fill="#DC2626">
            147?
          </text>
          <text x="64" y="135" textAnchor="middle" className="font-game" fontSize="11.5" fill="#B91C1C">
            너무 작아 땡! ✕
          </text>

          <rect x="132" y="90" width="94" height="58" rx="3" fill={shadowInk} />
          <rect x="129" y="87" width="94" height="58" rx="3" fill={isInkSaving ? '#FFFFFF' : '#D1FAE5'} stroke="#16A34A" strokeWidth="2.4" />
          <text x="176" y="113" textAnchor="middle" className="font-mono-num font-bold" fontSize="21" fill="#15803D">
            1029 ✓
          </text>
          <text x="176" y="135" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            1000 근처 딱!
          </text>

          {/* Cool Jollaman + Clean Inline Quote (no clipped bubble!) */}
          <Stickman x={44} y={162} scale={0.68} pose="sunglasses" armR={[16, -6]} />
          <text x="150" y="176" textAnchor="middle" className="font-game" fontSize="12.5" fill="#059669">
            “체급 체크로 오답 즉시 검거!”
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="12" fill="#065F46">
            계산 전 50×20=1000부터 떠올려 보자!
          </text>
        </svg>
      );

    /* 카드 [2, 5, 7, 9]로 가장 큰 곱 만들기! — 불필요 행 제거 + 핵심 원리 설명 확대 */
    case 'mul3_box_puzzle':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#F5F3FF')} />

          {/* 4 Compact Playing Cards at top */}
          {[
            { num: '9', x: 30, big: true },
            { num: '7', x: 78, big: true },
            { num: '5', x: 132, big: false },
            { num: '2', x: 180, big: false },
          ].map((card) => (
            <g key={card.num} transform={`translate(${card.x}, 12)`}>
              <rect x="2" y="2" width="30" height="31" rx="3" fill={shadowInk} />
              <rect
                x="0"
                y="0"
                width="30"
                height="31"
                rx="3"
                fill={card.big && !isInkSaving ? '#FEF08A' : '#FFFFFF'}
                stroke={card.big ? '#7C3AED' : INK}
                strokeWidth={card.big ? '2.4' : '2'}
              />
              <text
                x="15"
                y="22"
                textAnchor="middle"
                className="font-mono-num font-bold"
                fontSize="18.5"
                fill={card.big ? '#5B21B6' : INK}
              >
                {card.num}
              </text>
            </g>
          ))}

          {/* 2 Clean Comparison Cards */}
          <rect x="19" y="54" width="94" height="41" rx="3" fill={shadowInk} />
          <rect x="16" y="51" width="94" height="41" rx="3" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2.2" />
          <text x="63" y="69" textAnchor="middle" className="font-game" fontSize="15.5" fill={INK}>
            95×72
          </text>
          <text x="63" y="86" textAnchor="middle" className="font-game" fontSize="13.5" fill="#64748B">
            =6840
          </text>

          <rect x="131" y="54" width="94" height="41" rx="3" fill={shadowInk} />
          <rect x="128" y="51" width="94" height="41" rx="3" fill={isInkSaving ? '#FFFFFF' : '#EDE9FE'} stroke="#7C3AED" strokeWidth="2.6" />
          <text x="175" y="69" textAnchor="middle" className="font-game" fontSize="15.5" fill="#5B21B6">
            92×75
          </text>
          <text x="175" y="86" textAnchor="middle" className="font-game" fontSize="14.5" fill="#15803D">
            =6900★
          </text>

          {/* Clean Borderless Explanation Text + Dual-Shield Strange Jollaman */}
          <HeroJMan variant="strange_dual" x={28} y={150} scale={0.58} bwMode={isBw} />

          <text x="139" y="124" textAnchor="middle" className="font-game" fontSize="10.8" fill="#5B21B6">
            우선 가장 큰 9와 7을 십의 자리에!
          </text>
          <text x="139" y="148" textAnchor="middle" className="font-game" fontSize="10.5" fill="#64748B">
            95×72 → 95-72=23 (차가 큼)
          </text>
          <text x="139" y="170" textAnchor="middle" className="font-game" fontSize="10.5" fill="#15803D">
            92×75 → 92-75=17 (차가 작음)
          </text>

          <text x="120" y="210" textAnchor="middle" className="font-game" fontSize="11.4" fill="#5B21B6">
            두 수의 차이가 작을수록 곱셈 결과가 커져!
          </text>
        </svg>
      );

    /* 최종 보스! 3-2 곱셈 3관문 */
    case 'mul3_boss': {
      const bossStroke = isInkSaving ? INK : '#FFFFFF';
      const bossTextColor = isBw ? INK : isInkSaving ? '#B45309' : '#FDE047';
      const bossShadow = isInkSaving ? '#CBD5E1' : '#FACC15';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={isInkSaving ? '#FFFFFF' : '#0F172A'} />
          <polygon points="0,0 50,0 120,120 0,90" fill={isInkSaving ? '#F8FAFC' : '#1E293B'} opacity="0.65" />
          <polygon points="240,0 190,0 120,120 240,90" fill={isInkSaving ? '#F8FAFC' : '#1E293B'} opacity="0.65" />
          <path d="M 16 18 L 26 30 L 18 32 L 28 45" fill="none" stroke={isBw ? INK : isInkSaving ? '#D97706' : '#FACC15'} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 224 18 L 214 30 L 222 32 L 212 45" fill="none" stroke={isBw ? INK : isInkSaving ? '#D97706' : '#FACC15'} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="12.2" fill={isBw ? INK : isInkSaving ? '#B45309' : '#FACC15'}>
            최종 보스! 3-2 곱셈 3관문
          </text>

          {/* 3 Gold-shadowed Boss Challenge Podiums */}
          <g transform="translate(46, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              1관문
            </text>
            <text x="-1" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              407 × 6
            </text>
            <text x="-1" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              0 올림!
            </text>
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              2관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              50 × 40
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              0 몇 개?
            </text>
          </g>
          <g transform="translate(194, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              3관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              38 × 25
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              2층 세로!
            </text>
          </g>

          {/* Hero Jollaman */}
          <g transform="translate(36, 134) scale(0.76)">
            <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke={isInkSaving ? INK : '#FACC15'} strokeWidth="3" />
            <path d="M 0 -14 C -2 -23, 8 -23, 5 -14" fill="none" stroke={isInkSaving ? INK : '#FACC15'} strokeWidth="2.4" strokeLinecap="round" />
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
            <ellipse cx="-11" cy="57" rx="5.5" ry="3.2" fill="#7C3AED" stroke={isInkSaving ? INK : '#FFFFFF'} strokeWidth="1.2" />
            <ellipse cx="11" cy="57" rx="5.5" ry="3.2" fill="#7C3AED" stroke={isInkSaving ? INK : '#FFFFFF'} strokeWidth="1.2" />
          </g>

          <text x="144" y="120" textAnchor="middle" className="font-game" fontSize="11.2" fill={bossTextColor}>
            “0 살리고 2층 한 칸 밀기!”
          </text>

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

    /* 완주 기념 칭찬 포카! */
    case 'mul3_praise':
    default: {
      const goldAccent = isBw ? INK : isInkSaving ? '#B45309' : '#FACC15';
      const goldText = isBw ? INK : isInkSaving ? '#B45309' : '#FDE047';
      const rayFill = isInkSaving ? '#F8FAFC' : '#332C14';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={isInkSaving ? '#FFFFFF' : '#0F172A'} />

          <g opacity={isInkSaving ? '0.6' : '0.45'}>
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
            stroke={isInkSaving ? INK : '#FACC15'}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <text x="120" y="46" textAnchor="middle" className="font-game" fontSize="14.5" fill={goldText}>
            3학년 2학기 1단원 완주!!
          </text>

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

          <g transform="translate(174, 88)">
            <path d="M -18 -14 C -30 -14, -30 4, -15 4" fill="none" stroke={goldAccent} strokeWidth="3" strokeLinecap="round" />
            <path d="M 18 -14 C 30 -14, 30 4, 15 4" fill="none" stroke={goldAccent} strokeWidth="3" strokeLinecap="round" />
            <path
              d="M -20 -18 L 20 -18 L 15 8 C 12 16, -12 16, -15 8 Z"
              fill={isInkSaving ? '#FEF08A' : '#FACC15'}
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

          <rect x="23" y="121" width="198" height="68" rx="4" fill={isInkSaving ? '#CBD5E1' : '#000000'} />
          <rect x="20" y="118" width="198" height="68" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="119" y="138" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">
            멋진 도전자, 곱셈 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10.2" fill="#334155">
            3-2 곱셈 개념 포카 완전 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 세로셈 곱셈 챔피언 등극!!
          </text>
        </svg>
      );
    }
  }
};
