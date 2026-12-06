import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';
import { HeroJMan, HeroJManVariant } from './HeroJManVariants';

interface Mul3_1ComicSceneProps {
  sceneType: EpisodeSceneType;
  inkMode?: PrintInkMode;
}

const INK = '#141B29';
const BLUE_INK = '#2563EB';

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
// 1~5차시 카드 전용 — 3-2 곱셈과 동일한 밝은 등급별 테마 배경 + J-man 계산완료 컷
// ============================================================================
const VIDEO_COL_X = [60, 96, 132, 168] as const; // 천, 백, 십, 일

type LessonThemeTone = 'blue' | 'emerald' | 'gold' | 'hazard';

interface VideoCarrySpec {
  colIdx: 0 | 1 | 2 | 3;
  digit: number;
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
  children: React.ReactNode;
}> = ({ inkMode, tone, tipBar, jollaman, children }) => {
  const lightMode = inkMode !== 'full';
  const bwMode = inkMode === 'bw_worksheet';
  const palette = LESSON_THEME_PALETTE[tone];
  const hillTop = 178;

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
      {/* Clean Carry Circles (NO diagonal slash) */}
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

export const Mul3_1ComicScene: React.FC<Mul3_1ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const isBw = inkMode === 'bw_worksheet';
  const softBg = (fullColor: string) => (isInkSaving ? '#FFFFFF' : fullColor);
  const shadowInk = isInkSaving ? '#CBD5E1' : INK;

  switch (sceneType) {
    /* 00. 3-1 곱셈 도감 설명서 (표지 1 + 10장 = 총 11장) */
    case 'mul3_1_guide': {
      const legend = [
        {
          color: '#2563EB',
          tag: '기본',
          rank: '★ N',
          desc: '몇십×몇·올림없음 (2장)',
        },
        {
          color: '#059669',
          tag: '필살',
          rank: '★★ R',
          desc: '십·일 자리 올림 (2장)',
        },
        {
          color: '#D97706',
          tag: '핵심',
          rank: '★★★ SR',
          desc: '올림 여러 번 완성 (1장)',
        },
        {
          color: '#EA580C',
          tag: '함정·도전',
          rank: '★★★ SR',
          desc: '0함정·빈칸추리 (2장)',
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
            <line x1="0" y1="14" x2="0" y2="36" stroke={INK} strokeWidth="4.2" strokeLinecap="round" />
            <path d="M 0 20 L 16 10" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            <path d="M 0 20 L -14 26" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            <line x1="0" y1="36" x2="-7" y2="52" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
            <line x1="0" y1="36" x2="7" y2="52" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
            <ellipse cx="-9" cy="54" rx="5" ry="2.8" fill="#7C3AED" stroke={INK} strokeWidth="1.2" />
            <ellipse cx="9" cy="54" rx="5" ry="2.8" fill="#7C3AED" stroke={INK} strokeWidth="1.2" />
            <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke={INK} strokeWidth="3" />
            <LoopHair x={0} y={-14} />
            <rect x="-10" y="-4" width="9" height="5" rx="1.2" fill={INK} />
            <rect x="1" y="-4" width="9" height="5" rx="1.2" fill={INK} />
            <path d="M -4 6 Q 0 9 4 6" fill="none" stroke={INK} strokeWidth="2" />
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
            순서: 1~5차시 → 함정·추리 → 보스!
          </text>

          {/* 2. Role & Rarity Table */}
          <rect x="12" y="94" width="220" height="128" rx="2" fill={shadowInk} />
          <rect x="10" y="92" width="220" height="128" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="20" y="109" className="font-game" fontSize="10.5" fill={INK}>
            역할 &amp; 희귀도 피라미드 (표지 1 + 9장)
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

    /* 1차시 · 몇십 × 몇 (20 × 4 = 80 · 기본 blue) */
    case 'mul3_1_tens_mul':
      return (
        <MulSingleFloorVideoFinal
          inkMode={inkMode}
          tone="blue"
          topDigits={[null, null, '2', '0']}
          multDigits={[null, null, null, '4']}
          answerDigits={[null, null, '8', '0']}
          jollaman={{ pose: 'happy', variant: 'super_fly' }}
          tipBar="0 하나 먼저 깔고 2×4=8 쏙!"
        />
      );

    /* 2차시 · 두×한 · 올림 없음 (21 × 4 = 84 · 기본 blue) */
    case 'mul3_1_no_carry_vert':
      return (
        <MulSingleFloorVideoFinal
          inkMode={inkMode}
          tone="blue"
          topDigits={[null, null, '2', '1']}
          multDigits={[null, null, null, '4']}
          answerDigits={[null, null, '8', '4']}
          jollaman={{ pose: 'happy', armL: [-16, 4], armR: [18, -4], legL: [-11, 49], legR: [11, 49] }}
          tipBar="일→십 순서대로 착착! 84!"
        />
      );

    /* 3차시 · 두×한 · 십의 자리 올림 (41 × 3 = 123 · 필살 emerald) */
    case 'mul3_1_carry_tens':
      return (
        <MulSingleFloorVideoFinal
          inkMode={inkMode}
          tone="emerald"
          topDigits={[null, null, '4', '1']}
          multDigits={[null, null, null, '3']}
          answerDigits={[null, '1', '2', '3']}
          jollaman={{ pose: 'headband', variant: 'iron_fly' }}
          tipBar="4×3=12! 백의 자리로 자연스럽게 점프!"
        />
      );

    /* 4차시 · 두×한 · 일의 자리 올림 (16 × 3 = 48 · 필살 emerald) */
    case 'mul3_1_carry_ones':
      return (
        <MulSingleFloorVideoFinal
          inkMode={inkMode}
          tone="emerald"
          topDigits={[null, null, '1', '6']}
          multDigits={[null, null, null, '3']}
          answerDigits={[null, null, '4', '8']}
          carries={[{ colIdx: 2, digit: 1 }]}
          jollaman={{ pose: 'sunglasses', armL: [-15, 22], armR: [17, -6], rotate: -4 }}
          tipBar="1×3 먼저 곱하고 올린 1 꿀밤 합체!"
        />
      );

    /* 5차시 · 두×한 · 올림 여러 번 (58 × 4 = 232 · 핵심 gold) */
    case 'mul3_1_double_carry':
      return (
        <MulSingleFloorVideoFinal
          inkMode={inkMode}
          tone="gold"
          topDigits={[null, null, '5', '8']}
          multDigits={[null, null, null, '4']}
          answerDigits={[null, '2', '3', '2']}
          carries={[{ colIdx: 2, digit: 3 }]}
          jollaman={{ pose: 'sunglasses', variant: 'spider_hang' }}
          tipBar="연속 받아올림 도미노! 백의 자리 돌파!"
        />
      );

    /* 06 (기존 03 유지): 50 × 4 = 200 함정 */
    case 'mul3_1_zero_place_trap':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#FFF7ED')} />

          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.2" fill="#DC2626">
            50×4=20이라고 쓰면 대참사!!
          </text>

          {/* Left: Wrong 20 */}
          <rect x="17" y="37" width="98" height="92" rx="3" fill={shadowInk} />
          <rect x="14" y="34" width="98" height="92" rx="3" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.4" />
          <text x="63" y="53" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            함정 오답 ✕
          </text>
          <text x="63" y="84" textAnchor="middle" className="font-mono-num font-bold" fontSize="16.5" fill={INK}>
            50×4=<tspan fill="#EF4444">20</tspan>
          </text>
          <line x1="80" y1="68" x2="102" y2="89" stroke="#EF4444" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="102" y1="68" x2="80" y2="89" stroke="#EF4444" strokeWidth="2.8" strokeLinecap="round" />
          <text x="63" y="113" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">
            50의 0을 먹어버림!
          </text>

          {/* Right: Correct 200 */}
          <rect x="131" y="37" width="98" height="92" rx="3" fill={shadowInk} />
          <rect x="128" y="34" width="98" height="92" rx="3" fill={isInkSaving ? '#FFFFFF' : '#ECFDF5'} stroke="#16A34A" strokeWidth="2.6" />
          <text x="177" y="53" textAnchor="middle" className="font-game" fontSize="10.5" fill="#15803D">
            정답 ◎
          </text>
          <text x="177" y="84" textAnchor="middle" className="font-mono-num font-bold" fontSize="15.5" fill={INK}>
            5<tspan fill="#DC2626">0</tspan>×4=<tspan fill="#15803D">20</tspan>
            <tspan fill="#DC2626">0</tspan>
          </text>
          <text x="177" y="113" textAnchor="middle" className="font-game" fontSize="9.5" fill="#15803D">
            20 뒤에 0 하나 더!
          </text>

          <Stickman x={38} y={160} scale={0.7} pose="panic" armL={[-16, 4]} armR={[16, -6]} sweat />
          <text x="145" y="182" textAnchor="middle" className="font-game" fontSize="11.6" fill="#B45309">
            50의 0을 끝자리에 꼭 살려 적자!
          </text>
        </svg>
      );

    /* 07 (기존 14 유지): 빈칸 □ 추리 */
    case 'mul3_1_missing_digit':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect width="240" height="230" fill={softBg('#F5F3FF')} />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.8" fill="#5B21B6">
            탐정 추리: 4□×3=138, □는 누구?
          </text>

          {/* Left Vertical Puzzle Box — Strict [백=45, 십=70, 일=95] Column Alignment */}
          <rect x="20" y="34" width="106" height="132" rx="3" fill={shadowInk} />
          <rect x="17" y="31" width="106" height="132" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="70" y="68" textAnchor="middle" className="font-mono-num font-bold" fontSize="23" fill={INK}>
            4
          </text>
          <rect x="82" y="45" width="26" height="28" rx="2" fill={isInkSaving ? '#FFFFFF' : '#FEF08A'} stroke="#DC2626" strokeWidth="2.2" />
          <text x="95" y="66" textAnchor="middle" className="font-game" fontSize="18" fill="#DC2626">
            ?
          </text>
          <text x="35" y="99" textAnchor="middle" className="font-mono-num font-bold" fontSize="18" fill={INK}>
            ×
          </text>
          <text x="95" y="100" textAnchor="middle" className="font-mono-num font-bold" fontSize="23" fill={INK}>
            3
          </text>
          <line x1="27" y1="110" x2="114" y2="110" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
          <text x="45" y="144" textAnchor="middle" className="font-mono-num font-bold" fontSize="23" fill="#6D28D9">
            1
          </text>
          <text x="70" y="144" textAnchor="middle" className="font-mono-num font-bold" fontSize="23" fill="#6D28D9">
            3
          </text>
          <text x="95" y="144" textAnchor="middle" className="font-mono-num font-bold" fontSize="23" fill="#6D28D9">
            8
          </text>

          {/* Right Clue Box */}
          <rect x="135" y="34" width="92" height="132" rx="3" fill={shadowInk} />
          <rect x="132" y="31" width="92" height="132" rx="3" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2.2" />
          <text x="178" y="54" textAnchor="middle" className="font-game" fontSize="10.2" fill="#1D4ED8">
            4×3=12인데
          </text>
          <text x="178" y="73" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            앞이 13이 됐네!
          </text>
          <text x="178" y="99" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            → 일의 자리에서
          </text>
          <text x="178" y="117" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            1이 올라왔다!
          </text>
          <text x="178" y="145" textAnchor="middle" className="font-game" fontSize="11.2" fill="#15803D">
            3×6=18 → 6!
          </text>

          {/* Clean Borderless Bottom Explanation + Hero J-man */}
          <HeroJMan variant="strange_shield" x={30} y={178} scale={0.55} bwMode={isBw} />
          <text x="138" y="206" textAnchor="middle" className="font-game" fontSize="11.6" fill="#5B21B6">
            검산: 46×3=138 딱 맞았다! (□=6)
          </text>
        </svg>
      );

    /* 09. 최종 보스! 3-1 곱셈 3관문 */
    case 'mul3_1_boss': {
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
            최종 보스! 3-1 곱셈 3관문
          </text>

          {/* 3 Gold-shadowed Boss Challenge Podiums */}
          <g transform="translate(46, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              1관문
            </text>
            <text x="-1" y="6" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>
              48 × 7
            </text>
            <text x="-1" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              연속 올림!
            </text>
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              2관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>
              50 × 4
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
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="8.6" fill={INK}>
              4□×3=138
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              빈칸 □는?
            </text>
          </g>

          {/* Hero Jollaman (torso/arms drawn BEFORE head circle) */}
          <g transform="translate(36, 134) scale(0.76)">
            <line x1="0" y1="14" x2="0" y2="38" stroke={bossStroke} strokeWidth="4.4" strokeLinecap="round" />
            <path d="M 0 21 L 24 16" stroke={bossStroke} strokeWidth="3.2" strokeLinecap="round" />
            <path d="M 0 21 L -14 29" stroke={bossStroke} strokeWidth="3.2" strokeLinecap="round" />
            <line x1="0" y1="38" x2="-9" y2="55" stroke={bossStroke} strokeWidth="3.4" strokeLinecap="round" />
            <line x1="0" y1="38" x2="9" y2="55" stroke={bossStroke} strokeWidth="3.4" strokeLinecap="round" />
            <ellipse cx="-11" cy="57" rx="5.5" ry="3.2" fill="#7C3AED" stroke={isInkSaving ? INK : '#FFFFFF'} strokeWidth="1.2" />
            <ellipse cx="11" cy="57" rx="5.5" ry="3.2" fill="#7C3AED" stroke={isInkSaving ? INK : '#FFFFFF'} strokeWidth="1.2" />
            <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke={isInkSaving ? INK : '#FACC15'} strokeWidth="3" />
            <path d="M 0 -14 C -2 -23, 8 -23, 5 -14" fill="none" stroke={isInkSaving ? INK : '#FACC15'} strokeWidth="2.4" strokeLinecap="round" />
            <rect x="-13" y="-7" width="26" height="4" rx="1" fill="#EF4444" />
            <path d="M -13 -5 L -22 -9 M -13 -3 L -21 -2" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="-4" cy="0" r="1.8" fill={INK} />
            <circle cx="4" cy="0" r="1.8" fill={INK} />
            <path d="M -4 6 Q 0 9 4 6" fill="none" stroke={INK} strokeWidth="1.8" />
          </g>

          <text x="144" y="120" textAnchor="middle" className="font-game" fontSize="11.2" fill={bossTextColor}>
            “곱한 뒤 올림수 더하기!”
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

    /* 10. 완주 기념 칭찬 포카! */
    case 'mul3_1_praise':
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
            3학년 1학기 4단원 완주!!
          </text>

          <g transform="translate(64, 90)">
            <path d="M -16 24 Q 0 14 16 24 L 22 36 L -22 36 Z" fill="#EF4444" stroke={INK} strokeWidth="1.8" />
            <path d="M 14 21 L 26 8" stroke={goldAccent} strokeWidth="3.4" strokeLinecap="round" />
            <circle cx="27" cy="7" r="3.6" fill="#FFFFFF" stroke={goldAccent} strokeWidth="1.8" />
            <circle cx="0" cy="0" r="17" fill="#FFFFFF" stroke={goldAccent} strokeWidth="3.2" />
            <path d="M 0 -17 C -2 -26, 8 -26, 5 -17" fill="none" stroke={goldAccent} strokeWidth="2.4" strokeLinecap="round" />
            <rect x="-11" y="-5" width="9.5" height="5.5" rx="1.5" fill={INK} />
            <rect x="1.5" y="-5" width="9.5" height="5.5" rx="1.5" fill={INK} />
            <line x1="-1.5" y1="-2.2" x2="1.5" y2="-2.2" stroke={INK} strokeWidth="1.6" />
            <path d="M -5 6 Q 0 11 5 6" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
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
            3-1 곱셈 개념 포카 완전 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 두 자리 곱셈 챔피언 등극!!
          </text>
        </svg>
      );
    }
  }
};
