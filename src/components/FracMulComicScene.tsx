import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';
import { HeroJMan, HeroJManVariant } from './HeroJManVariants';

interface FracMulComicSceneProps {
  sceneType: EpisodeSceneType;
  inkMode?: PrintInkMode;
}

const INK = '#141B29';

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
  bwMode?: boolean;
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
  bwMode = false,
}) => {
  const headR = 13.5;
  const isHero = pose === 'hero';
  const hasHeadband = pose === 'headband' || isHero || pose === 'punch';

  const resolvedArmL: [number, number] = armL ?? [-14, 24];
  const resolvedArmR: [number, number] = armR ?? [14, 10];
  const resolvedLegL: [number, number] = legL ?? [-9, 50];
  const resolvedLegR: [number, number] = legR ?? [9, 50];
  const shoeColor = bwMode ? '#94A3B8' : isHero ? '#FACC15' : '#7C3AED';
  const bandColor = bwMode ? INK : '#EF4444';
  const sweatColor = bwMode ? '#E2E8F0' : '#38BDF8';
  const mouthFill = bwMode ? '#CBD5E1' : '#EF4444';

  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      {isHero && (
        <polygon
          points="-2,16 -22,34 -13,44 -1,31"
          fill={bandColor}
          stroke={INK}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}

      {hasHeadband && (
        <path
          d={`M ${-headR + 1} -6 L ${-headR - 8} -9 Q ${-headR - 11} -6 ${-headR - 9} -2`}
          fill="none"
          stroke={bandColor}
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
          stroke={bandColor}
          strokeWidth="3.6"
          strokeLinecap="round"
        />
      )}

      {sweat && (
        <path
          d="M 14 -10 Q 17 -6 15 -2 Q 12 -3 14 -10 Z"
          fill={sweatColor}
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
          <path d="M -5 4.5 Q 0 10 5 4.5 Z" fill={mouthFill} stroke={INK} strokeWidth="1.5" />
        </g>
      )}
      {pose === 'panic' && (
        <g>
          <circle cx="-4.8" cy="-2" r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
          <circle cx="-4.8" cy="-2" r="1" fill={INK} />
          <circle cx="4.8" cy="-2" r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
          <circle cx="4.8" cy="-2" r="1" fill={INK} />
          <ellipse cx="0" cy="6.2" rx="3.2" ry="4" fill={mouthFill} stroke={INK} strokeWidth="1.5" />
        </g>
      )}
      {pose === 'crying' && (
        <g>
          <path d="M -7 -3 L -3.5 -0.5 L -7 2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M 7 -3 L 3.5 -0.5 L 7 2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M -7 2.5 L -11 12" stroke={sweatColor} strokeWidth="2.8" strokeLinecap="round" />
          <path d="M 7 2.5 L 11 12" stroke={sweatColor} strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="-11.5" cy="15" r="1.6" fill={sweatColor} />
          <circle cx="11.5" cy="15" r="1.6" fill={sweatColor} />
          <ellipse cx="0" cy="7.5" rx="3" ry="2.2" fill={mouthFill} />
        </g>
      )}
      {pose === 'strain' && (
        <g>
          <polyline points="-8,-4 -3,-1 -8,2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="8,-4 3,-1 8,2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M -4 6 Q 0 3 4 6" fill="none" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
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
      {pose === 'thinking' && (
        <g>
          <line x1="-8" y1="-4.5" x2="-2" y2="-3" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="2" y1="-5" x2="8" y2="-4.5" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="-4.5" cy="-0.5" r="1.7" fill={INK} />
          <circle cx="4.5" cy="-0.5" r="1.7" fill={INK} />
          <circle cx="2" cy="6.5" r="2" fill="none" stroke={INK} strokeWidth="1.7" />
        </g>
      )}
      {pose === 'smug' && (
        <g>
          <line x1="-8" y1="-3" x2="-2" y2="-1.5" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
          <line x1="2" y1="-1.5" x2="8" y2="-3" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
          <circle cx="-4.5" cy="0.5" r="1.7" fill={INK} />
          <circle cx="4.5" cy="0.5" r="1.7" fill={INK} />
          <path d="M -4 5.5 Q 1 9 6 4" fill="none" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
        </g>
      )}
      {pose === 'dizzy' && (
        <g>
          <path d="M -7 -4 L -2 1 M -2 -4 L -7 1" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M 2 -4 L 7 1 M 7 -4 L 2 1" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M -5 6.5 Q -2 4 0 6.5 Q 2 9 5 6.5" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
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

/* 깔끔한 세로 분수 컴포넌트 */
const Frac: React.FC<{
  x: number;
  y: number;
  num: string | number;
  den: string | number;
  whole?: string | number;
  scale?: number;
  barWidth?: number;
  numColor?: string;
  denColor?: string;
  wholeColor?: string;
  crossNumColor?: string;
  crossDenColor?: string;
  crossNumRange?: [number, number];
  crossDenRange?: [number, number];
}> = ({
  x,
  y,
  num,
  den,
  whole,
  scale = 1,
  barWidth = 24,
  numColor = '#EA580C',
  denColor = '#1D4ED8',
  wholeColor = '#047857',
  crossNumColor,
  crossDenColor,
  crossNumRange,
  crossDenRange,
}) => {
  const [nX1, nX2] = crossNumRange ?? [-barWidth * 0.34, barWidth * 0.34];
  const [dX1, dX2] = crossDenRange ?? [-barWidth * 0.34, barWidth * 0.34];
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {whole !== undefined && whole !== '' && (
        <text x={-barWidth / 2 - 9} y="6" textAnchor="middle" className="font-game" fontSize="20" fill={wholeColor}>
          {whole}
        </text>
      )}
      <text x="0" y="-5" textAnchor="middle" className="font-game" fontSize="16" fill={numColor}>
        {num}
      </text>
      {crossNumColor && (
        <line x1={nX1} y1="-17" x2={nX2} y2="-3" stroke={crossNumColor} strokeWidth="2.2" strokeLinecap="round" />
      )}
      <line x1={-barWidth / 2} y1="0" x2={barWidth / 2} y2="0" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      <text x="0" y="16" textAnchor="middle" className="font-game" fontSize="16" fill={denColor}>
        {den}
      </text>
      {crossDenColor && (
        <line x1={dX1} y1="3" x2={dX2} y2="17" stroke={crossDenColor} strokeWidth="2.2" strokeLinecap="round" />
      )}
    </g>
  );
};

type FracMulTone = 'blue' | 'emerald' | 'gold' | 'hazard' | 'violet';

const FM_PALETTE: Record<
  FracMulTone,
  {
    skyBg: string;
    rayFill: string;
    hillBack: string;
    hillFront: string;
    barStroke: string;
    barText: string;
  }
> = {
  blue: {
    skyBg: '#BAE6FD',
    rayFill: '#E0F2FE',
    hillBack: '#86EFAC',
    hillFront: '#4ADE80',
    barStroke: '#2563EB',
    barText: '#1E40AF',
  },
  emerald: {
    skyBg: '#BAE6FD',
    rayFill: '#E0F2FE',
    hillBack: '#86EFAC',
    hillFront: '#4ADE80',
    barStroke: '#059669',
    barText: '#065F46',
  },
  gold: {
    skyBg: '#BAE6FD',
    rayFill: '#E0F2FE',
    hillBack: '#86EFAC',
    hillFront: '#4ADE80',
    barStroke: '#D97706',
    barText: '#92400E',
  },
  hazard: {
    skyBg: '#FED7AA',
    rayFill: '#FFEDD5',
    hillBack: '#86EFAC',
    hillFront: '#4ADE80',
    barStroke: '#EA580C',
    barText: '#9A3412',
  },
  violet: {
    skyBg: '#DDD6FE',
    rayFill: '#EDE9FE',
    hillBack: '#86EFAC',
    hillFront: '#4ADE80',
    barStroke: '#7C3AED',
    barText: '#4C1D95',
  },
};

const CancelCircle: React.FC<{
  x: number;
  y: number;
  val: string | number;
  color: string;
  bwMode: boolean;
}> = ({ x, y, val, color, bwMode }) => (
  <g transform={`translate(${x}, ${y})`}>
    <circle cx="0" cy="0" r="8" fill="#FFFFFF" stroke={bwMode ? INK : color} strokeWidth="1.6" />
    <text x="0" y="3.2" textAnchor="middle" className="font-mono-num font-bold" fontSize="10.2" fill={bwMode ? INK : color}>
      {val}
    </text>
  </g>
);

const FracMulCaptureShell: React.FC<{
  inkMode: PrintInkMode;
  tone: FracMulTone;
  trapBanner?: string;
  headerChip?: string;
  jollaman: {
    variant?: HeroJManVariant;
    pose?: StickPose;
    flip?: boolean;
    sweat?: boolean;
    armL?: [number, number];
    armR?: [number, number];
    x?: number;
    y?: number;
    scale?: number;
  };
  tipBar: string;
  children: React.ReactNode;
}> = ({ inkMode, tone, trapBanner, headerChip, jollaman, tipBar, children }) => {
  const lightMode = inkMode !== 'full';
  const bwMode = inkMode === 'bw_worksheet';
  const pal = FM_PALETTE[tone];
  const hillTop = 186;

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

      {trapBanner && (
        <g transform="translate(10, 7)">
          <rect x="0" y="0" width="164" height="19" rx="4" fill={bwMode ? '#FFFFFF' : '#FEE2E2'} stroke={bwMode ? INK : '#DC2626'} strokeWidth="1.5" />
          <text x="82" y="12.5" textAnchor="middle" className="font-game" fontSize="8.8" fill={bwMode ? INK : '#DC2626'}>
            {trapBanner}
          </text>
        </g>
      )}

      {!trapBanner && headerChip && (
        <g transform="translate(12, 8)">
          <rect x="0" y="0" width="160" height="19" rx="9" fill="#FFFFFF" stroke={bwMode ? INK : pal.barStroke} strokeWidth="1.5" />
          <text x="80" y="12.5" textAnchor="middle" className="font-game" fontSize="9.2" fill={bwMode ? INK : pal.barText}>
            {headerChip}
          </text>
        </g>
      )}

      {children}

      {jollaman.variant ? (
        <HeroJMan
          variant={jollaman.variant}
          x={jollaman.x ?? 206}
          y={jollaman.y ?? 138}
          scale={jollaman.scale ?? 0.62}
          flip={jollaman.flip}
          bwMode={bwMode}
        />
      ) : (
        <Stickman
          x={jollaman.x ?? 206}
          y={jollaman.y ?? 138}
          scale={jollaman.scale ?? 0.64}
          pose={jollaman.pose ?? 'sunglasses'}
          sweat={jollaman.sweat}
          armL={jollaman.armL}
          armR={jollaman.armR}
          bwMode={bwMode}
        />
      )}

      {(() => {
        const tipFontSize = tipBar.length > 32 ? 7.9 : tipBar.length > 27 ? 8.5 : 9.2;
        return (
          <g transform="translate(10, 198)">
            <rect x="1.5" y="1.5" width="220" height="23" rx="4" fill={lightMode ? '#CBD5E1' : INK} />
            <rect x="0" y="0" width="220" height="23" rx="4" fill="#FFFFFF" stroke={bwMode ? INK : pal.barStroke} strokeWidth="1.8" />
            <text x="110" y="14.5" textAnchor="middle" className="font-game" fontSize={tipFontSize} fill={bwMode ? INK : pal.barText}>
              {tipBar}
            </text>
          </g>
        );
      })()}
    </svg>
  );
};

export const FracMulComicScene: React.FC<FracMulComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isLightPrint = inkMode !== 'full';
  const isBw = inkMode === 'bw_worksheet';

  const softBg = (hex: string) => (isLightPrint ? '#FFFFFF' : hex);
  const shadowInk = isLightPrint ? '#CBD5E1' : INK;

  switch (sceneType) {
    /* 00. 5-2 분수의 곱셈 도감 설명서 */
    case 'fracmul_guide': {
      const legend = [
        { color: '#2563EB', tag: '기본', rank: '★ N', desc: '진분수×자연수 등 (2장)' },
        { color: '#059669', tag: '필살', rank: '★★ R', desc: 'X약분·넓이·대분수 (3장)' },
        { color: '#D97706', tag: '핵심', rank: '★★★ SR', desc: '미리약분·크기어림 (2장)' },
        { color: '#EA580C', tag: '함정·도전', rank: '★★★ SR', desc: '분모곱·쪼개기·세분수 (3장)' },
        { color: '#0F172A', tag: '보스·칭찬', rank: '★★★★ SSR', desc: '최종보스·완주보상 (2장)' },
      ];
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F8FAFC')} />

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
            <ellipse cx="-9" cy="54" rx="5" ry="2.8" fill={isBw ? '#94A3B8' : '#7C3AED'} stroke={INK} strokeWidth="1.2" />
            <ellipse cx="9" cy="54" rx="5" ry="2.8" fill={isBw ? '#94A3B8' : '#7C3AED'} stroke={INK} strokeWidth="1.2" />
          </g>

          <text x="136" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            J-man 포카 도감!
          </text>
          <text x="136" y="40" textAnchor="middle" className="font-game" fontSize="9.8" fill={isBw ? INK : '#EA580C'}>
            오늘도 숫자한테 당하는 J-man 모으기!
          </text>

          {/* 1. Order bar */}
          <rect x="12" y="54" width="220" height="30" rx="2" fill={shadowInk} />
          <rect x="10" y="52" width="220" height="30" rx="2" fill={isLightPrint ? '#FFFFFF' : '#FEF08A'} stroke={INK} strokeWidth="2.2" />
          <text x="120" y="71" textAnchor="middle" className="font-game" fontSize="9.6" fill={INK}>
            순서: 미리약분 → 진·대분수 곱 → 완주
          </text>

          {/* 2. Role & Rarity Table */}
          <rect x="12" y="94" width="220" height="128" rx="2" fill={shadowInk} />
          <rect x="10" y="92" width="220" height="128" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="20" y="109" className="font-game" fontSize="10.5" fill={INK}>
            역할 &amp; 희귀도 피라미드 (표지 1 + 12장)
          </text>
          {legend.map((row, idx) => {
            const ry = 127 + idx * 20;
            const rowColor = isBw ? INK : row.color;
            return (
              <g key={row.tag}>
                <rect x="16" y={ry - 7.5} width="9" height="9" rx="1" fill={rowColor} stroke={INK} strokeWidth="1.3" />
                <text x="29" y={ry} className="font-game" fontSize="8.8" fill={rowColor}>
                  {row.tag}
                </text>
                <text x="76" y={ry} className="font-mono-num font-bold" fontSize="7.4" fill={INK}>
                  {row.rank}
                </text>
                <text x="127" y={ry} className="font-body font-bold" fontSize="8.0" fill={isBw ? INK : '#475569'}>
                  {row.desc}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    /* 01. [핵심] 분수의 곱셈에서 약분이 필요한 이유! */
    case 'fracmul_why_cancel_mul': {
      return (
        <FracMulCaptureShell
          inkMode={inkMode}
          tone="gold"
          headerChip="곱하기 전 미리 X 약분!"
          jollaman={{ variant: 'iron_fly', x: 206, y: 138, scale: 0.6 }}
          tipBar="미리 약분하면 40/180 돌덩이도 깃털 2/9!"
        >
          <rect x="12" y="34" width="166" height="24" rx="6" fill={isBw ? '#FFFFFF' : '#F1F5F9'} stroke={isBw ? INK : '#94A3B8'} strokeWidth="1.4" />
          <text x="95" y="50" textAnchor="middle" className="font-game" fontSize="9.8" fill={isBw ? INK : '#64748B'}>
            그냥 곱하면 40/180 거대 돌덩이 ❌
          </text>

          <g transform="translate(0, 108)">
            <Frac x={34} y={0} num={5} den={12} scale={1.06} barWidth={26} crossNumColor={isBw ? INK : '#DC2626'} crossDenColor={isBw ? INK : '#2563EB'} />
            <text x="58" y="6" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>×</text>
            <Frac x={82} y={0} num={8} den={15} scale={1.06} barWidth={26} crossNumColor={isBw ? INK : '#2563EB'} crossDenColor={isBw ? INK : '#DC2626'} />

            <line x1="28" y1="-12" x2="88" y2="12" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.2" />
            <CancelCircle x={22} y={-24} val={1} color="#DC2626" bwMode={isBw} />
            <CancelCircle x={92} y={24} val={3} color="#DC2626" bwMode={isBw} />

            <line x1="88" y1="-12" x2="28" y2="12" stroke={isBw ? INK : '#2563EB'} strokeWidth="2.2" />
            <CancelCircle x={92} y={-24} val={2} color="#2563EB" bwMode={isBw} />
            <CancelCircle x={22} y={24} val={3} color="#2563EB" bwMode={isBw} />

            <text x="114" y="6" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>=</text>
            <circle cx="146" cy="0" r="22" fill={isBw ? '#FFFFFF' : '#D1FAE5'} stroke={isBw ? INK : '#059669'} strokeWidth="2.4" />
            <Frac x={146} y={0} num={2} den={9} scale={1.08} numColor={isBw ? INK : '#059669'} denColor={isBw ? INK : '#059669'} />
          </g>

          <text x="94" y="168" textAnchor="middle" className="font-game" fontSize="10.2" fill={isBw ? INK : '#047857'}>
            (1 × 2) / (3 × 3) = 깃털 1초 컷!!
          </text>
        </FracMulCaptureShell>
      );
    }

    /* 02. (진분수) × (자연수) 계산법 */
    case 'fracmul_frac_times_whole': {
      return (
        <FracMulCaptureShell
          inkMode={inkMode}
          tone="blue"
          headerChip="자연수 2는 분자 위로 점프!"
          jollaman={{ variant: 'super_fly', x: 206, y: 138, scale: 0.6 }}
          tipBar="분모 4는 잠금! 자연수만 위로 곱해 1과 1/2!"
        >
          <g transform="translate(0, 74)">
            <Frac x={22} y={0} num={3} den={4} scale={1.0} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} />
            <text x="40" y="5" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>×</text>
            <text x="56" y="7" textAnchor="middle" className="font-game" fontSize="19" fill={isBw ? INK : '#EA580C'}>2</text>
            <path d="M 56 -12 Q 76 -32 102 -15" fill="none" stroke={isBw ? INK : '#EA580C'} strokeWidth="1.9" strokeDasharray="3 2" />
            <text x="73" y="5" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>=</text>
            <Frac
              x={101}
              y={0}
              num="3×2"
              den={4}
              scale={0.94}
              barWidth={32}
              numColor={isBw ? INK : '#EA580C'}
              denColor={isBw ? INK : '#1D4ED8'}
              crossNumColor={isBw ? INK : '#DC2626'}
              crossDenColor={isBw ? INK : '#DC2626'}
              crossNumRange={[3, 13]}
              crossDenRange={[-6, 6]}
            />
            <CancelCircle x={109} y={-21} val={1} color="#DC2626" bwMode={isBw} />
            <CancelCircle x={101} y={22} val={2} color="#DC2626" bwMode={isBw} />
            <text x="126" y="5" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>=</text>
            <Frac
              x={158}
              y={0}
              whole={1}
              num={1}
              den={2}
              scale={0.92}
              barWidth={20}
              numColor={isBw ? INK : '#059669'}
              denColor={isBw ? INK : '#059669'}
              wholeColor={isBw ? INK : '#059669'}
            />
          </g>

          <rect x="14" y="116" width="162" height="58" rx="8" fill="#FFFFFF" stroke={isBw ? INK : '#2563EB'} strokeWidth="2" />
          <text x="95" y="135" textAnchor="middle" className="font-game" fontSize="10" fill={isBw ? INK : '#1D4ED8'}>
            3/4을 2번 더한 것과 똑같아!
          </text>
          <Frac x={44} y={156} num={3} den={4} scale={0.78} />
          <text x="64" y="160" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>+</text>
          <Frac x={84} y={156} num={3} den={4} scale={0.78} />
          <text x="106" y="160" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>=</text>
          <Frac x={138} y={156} whole={1} num={1} den={2} scale={0.86} numColor={isBw ? INK : '#059669'} denColor={isBw ? INK : '#059669'} wholeColor={isBw ? INK : '#059669'} />
        </FracMulCaptureShell>
      );
    }

    /* 03. 자연수를 분모에 곱하면 절대 땡! */
    case 'fracmul_whole_denom_trap': {
      return (
        <FracMulCaptureShell
          inkMode={inkMode}
          tone="hazard"
          trapBanner="6/8 · 3/8 ❌ → 분모 출입금지!"
          jollaman={{ pose: 'punch', x: 206, y: 138, scale: 0.64 }}
          tipBar="통분 아니야! 자연수는 무조건 위(분자)에만!"
        >
          <g transform="translate(0, 72)">
            <Frac x={34} y={0} num={3} den={4} scale={1.08} />
            <text x="58" y="6" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>×</text>
            <text x="76" y="8" textAnchor="middle" className="font-game" fontSize="20" fill={isBw ? INK : '#EA580C'}>2</text>
            <text x="98" y="6" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>=</text>
            <Frac x={122} y={0} num={6} den={4} scale={1.02} />
            <text x="142" y="6" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>=</text>
            <Frac x={166} y={0} whole={1} num={1} den={2} scale={0.94} numColor={isBw ? INK : '#059669'} denColor={isBw ? INK : '#059669'} wholeColor={isBw ? INK : '#059669'} />
          </g>

          <rect x="14" y="114" width="158" height="60" rx="8" fill={isBw ? '#FFFFFF' : '#ECFDF5'} stroke={isBw ? INK : '#059669'} strokeWidth="2" />
          <text x="93" y="134" textAnchor="middle" className="font-game" fontSize="10.2" fill={isBw ? INK : '#DC2626'}>
            분모 4는 절대 잠금! (6/8 · 3/8 땡!)
          </text>
          <text x="93" y="156" textAnchor="middle" className="font-game" fontSize="11" fill={isBw ? INK : '#047857'}>
            정답: (3×2)/4 = 6/4 = 1과 1/2 ⭕
          </text>
        </FracMulCaptureShell>
      );
    }

    /* 04. (자연수) × (진분수) 뜻과 계산 */
    case 'fracmul_whole_times_frac': {
      return (
        <FracMulCaptureShell
          inkMode={inkMode}
          tone="blue"
          headerChip="‘6의 2/3’ = 3묶음 중 2묶음!"
          jollaman={{ variant: 'super_stand', x: 206, y: 138, scale: 0.62 }}
          tipBar="순서 바꿔 2/3 × 6 해도 약분 뒤 똑같이 4!"
        >
          {[0, 1, 2].map((g) => {
            const gx = 14 + g * 54;
            const taken = g < 2;
            return (
              <g key={g} transform={`translate(${gx}, 38)`}>
                <rect
                  x="0"
                  y="0"
                  width="48"
                  height="38"
                  rx="7"
                  fill={taken ? (isBw ? '#F1F5F9' : '#DBEAFE') : '#FFFFFF'}
                  stroke={taken ? (isBw ? INK : '#2563EB') : '#94A3B8'}
                  strokeWidth={taken ? 2 : 1.4}
                  strokeDasharray={taken ? 'none' : '3 2'}
                />
                <circle cx="15" cy="17" r="6.5" fill={taken ? (isBw ? '#CBD5E1' : '#FB923C') : '#E2E8F0'} stroke={INK} strokeWidth="1.3" />
                <circle cx="33" cy="17" r="6.5" fill={taken ? (isBw ? '#CBD5E1' : '#FB923C') : '#E2E8F0'} stroke={INK} strokeWidth="1.3" />
                <text x="24" y="34" textAnchor="middle" className="font-game" fontSize="8" fill={taken ? (isBw ? INK : '#1D4ED8') : '#94A3B8'}>
                  {taken ? `${g + 1}묶음` : '패스'}
                </text>
              </g>
            );
          })}

          <g transform="translate(0, 134)">
            <text x="24" y="8" textAnchor="middle" className="font-game" fontSize="20" fill={isBw ? INK : '#EA580C'}>6</text>
            <text x="42" y="6" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>×</text>
            <Frac x={64} y={0} num={2} den={3} scale={1.04} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} />
            <text x="86" y="6" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>=</text>
            <Frac
              x={116}
              y={0}
              num="6×2"
              den={3}
              scale={0.96}
              barWidth={34}
              numColor={isBw ? INK : '#EA580C'}
              denColor={isBw ? INK : '#1D4ED8'}
              crossNumColor={isBw ? INK : '#DC2626'}
              crossDenColor={isBw ? INK : '#DC2626'}
              crossNumRange={[-13, -3]}
              crossDenRange={[-6, 6]}
            />
            <CancelCircle x={103} y={-22} val={2} color="#DC2626" bwMode={isBw} />
            <CancelCircle x={126} y={22} val={1} color="#DC2626" bwMode={isBw} />
            <text x="144" y="6" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>=</text>
            <circle cx="166" cy="2" r="15" fill={isBw ? '#FFFFFF' : '#D1FAE5'} stroke={isBw ? INK : '#059669'} strokeWidth="2.2" />
            <text x="166" y="9" textAnchor="middle" className="font-game" fontSize="19" fill={isBw ? INK : '#059669'}>4</text>
          </g>
        </FracMulCaptureShell>
      );
    }

    /* 05. 곱하는 수의 크기별 결과 어림하기! (>1, =1, <1) */
    case 'fracmul_size_compare': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="184" x2="240" y2="184" stroke={INK} strokeWidth="2.2" />

          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.2" fill={isBw ? INK : '#B45309'}>
            곱한다고 다 커지나? 1을 기준으로 봐!
          </text>

          {/* Left: > 1 (Giant Jollaman!) */}
          <text x="42" y="44" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : '#DC2626'}>
            6 × 3/2 = 9
          </text>
          <text x="42" y="59" textAnchor="middle" className="font-game" fontSize="9.8" fill={isBw ? INK : '#DC2626'}>
            (1보다 큼 → 커져!)
          </text>
          <Stickman x={42} y={96} scale={1.12} pose="hero" armL={[-15, 10]} armR={[15, 10]} legL={[-9, 50]} legR={[9, 50]} bwMode={isBw} />

          {/* Middle: = 1 (Normal Jollaman) */}
          <text x="120" y="66" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : '#2563EB'}>
            6 × 1 = 6
          </text>
          <text x="120" y="81" textAnchor="middle" className="font-game" fontSize="9.8" fill={isBw ? INK : '#2563EB'}>
            (1이면 → 그대로!)
          </text>
          <Stickman x={120} y={118} scale={0.86} pose="sunglasses" armL={[-13, 18]} armR={[13, 18]} legL={[-8, 50]} legR={[8, 50]} bwMode={isBw} />

          {/* Right: < 1 (Tiny shrinking Jollaman!) */}
          <text x="196" y="84" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : '#059669'}>
            6 × 1/2 = 3
          </text>
          <text x="196" y="99" textAnchor="middle" className="font-game" fontSize="9.8" fill={isBw ? INK : '#059669'}>
            (1보다 작음 → 작아져!)
          </text>
          <Stickman x={196} y={146} scale={0.54} pose="panic" sweat armL={[-12, 16]} armR={[12, 16]} legL={[-7, 46]} legR={[7, 46]} bwMode={isBw} />

          <text x="120" y="212" textAnchor="middle" className="font-game" fontSize="10.0" fill={INK}>
            <tspan fill={isBw ? INK : '#059669'}>1보다 작은 진분수</tspan> 곱하면 원래 수보다 작아져!
          </text>
        </svg>
      );
    }

    /* 06. (진분수) × (진분수) 넓이 그림 원리 */
    case 'fracmul_area_model': {
      return (
        <FracMulCaptureShell
          inkMode={inkMode}
          tone="emerald"
          headerChip="2/3 × 3/4 → 겹친 밭 6칸!"
          jollaman={{ variant: 'strange_shield', x: 206, y: 138, scale: 0.6 }}
          tipBar="전체 12칸 중 겹친 6칸 = 6/12 = 1/2!"
        >
          <g transform="translate(38, 48)">
            {Array.from({ length: 3 }).map((_, r) =>
              Array.from({ length: 4 }).map((__, c) => {
                const in23 = r < 2;
                const in34 = c < 3;
                const fill =
                  in23 && in34
                    ? isBw ? '#CBD5E1' : '#10B981'
                    : in23
                    ? isBw ? '#F1F5F9' : '#BFDBFE'
                    : in34
                    ? isBw ? '#E2E8F0' : '#FED7AA'
                    : '#FFFFFF';
                return (
                  <rect
                    key={`${r}-${c}`}
                    x={c * 24}
                    y={r * 22}
                    width="24"
                    height="22"
                    fill={fill}
                    stroke={INK}
                    strokeWidth="1.5"
                  />
                );
              })
            )}
            <path d="M -4 1 L -8 1 L -8 43 L -4 43" fill="none" stroke={isBw ? INK : '#2563EB'} strokeWidth="1.8" />
            <Frac x={-20} y={22} num={2} den={3} scale={0.72} barWidth={16} numColor={isBw ? INK : '#2563EB'} denColor={isBw ? INK : '#2563EB'} />
            <text x="48" y="-5" textAnchor="middle" className="font-game" fontSize="9.2" fill={isBw ? INK : '#EA580C'}>
              가로 3/4
            </text>
          </g>

          <g transform="translate(0, 152)">
            <Frac x={22} y={0} num={2} den={3} scale={0.84} barWidth={20} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} />
            <text x="37" y="5" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>×</text>
            <Frac x={52} y={0} num={3} den={4} scale={0.84} barWidth={20} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} />
            <text x="68" y="5" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>=</text>
            <Frac x={92} y={0} num="2×3" den="3×4" scale={0.82} barWidth={28} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} />
            <text x="115" y="5" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>=</text>
            <Frac x={134} y={0} num={6} den={12} scale={0.84} barWidth={20} numColor={isBw ? INK : '#059669'} denColor={isBw ? INK : '#059669'} />
            <text x="152" y="5" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>=</text>
            <Frac x={169} y={0} num={1} den={2} scale={0.96} barWidth={20} numColor={isBw ? INK : '#059669'} denColor={isBw ? INK : '#059669'} />
          </g>
        </FracMulCaptureShell>
      );
    }

    /* 07. 위·아래 대각선 약분 치트키! */
    case 'fracmul_cross_cancel': {
      return (
        <FracMulCaptureShell
          inkMode={inkMode}
          tone="emerald"
          headerChip="위↔아래 대각선 X 레이저 약분!"
          jollaman={{ variant: 'strange_dual', x: 206, y: 138, scale: 0.6 }}
          tipBar="위↔아래면 대각선 OK! 옆줄 약분은 절대 땡!"
        >
          <g transform="translate(0, 96)">
            <Frac x={44} y={0} num={4} den={9} scale={1.2} barWidth={28} crossNumColor={isBw ? INK : '#DC2626'} crossDenColor={isBw ? INK : '#2563EB'} />
            <text x="76" y="7" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>×</text>
            <Frac x={108} y={0} num={3} den={8} scale={1.2} barWidth={28} crossNumColor={isBw ? INK : '#2563EB'} crossDenColor={isBw ? INK : '#DC2626'} />

            <line x1="36" y1="-16" x2="116" y2="16" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.4" />
            <CancelCircle x={32} y={-32} val={1} color="#DC2626" bwMode={isBw} />
            <CancelCircle x={120} y={32} val={2} color="#DC2626" bwMode={isBw} />

            <line x1="116" y1="-16" x2="36" y2="16" stroke={isBw ? INK : '#2563EB'} strokeWidth="2.4" />
            <CancelCircle x={120} y={-32} val={1} color="#2563EB" bwMode={isBw} />
            <CancelCircle x={32} y={32} val={3} color="#2563EB" bwMode={isBw} />

            <text x="136" y="7" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>=</text>
            <circle cx="164" cy="0" r="20" fill={isBw ? '#FFFFFF' : '#D1FAE5'} stroke={isBw ? INK : '#059669'} strokeWidth="2.2" />
            <Frac x={164} y={0} num={1} den={6} scale={1.12} numColor={isBw ? INK : '#059669'} denColor={isBw ? INK : '#059669'} />
          </g>

          <text x="94" y="168" textAnchor="middle" className="font-game" fontSize="9.8" fill={isBw ? INK : '#DC2626'}>
            옆줄(분자끼리·분모끼리) 약분은 절대 금지!
          </text>
        </FracMulCaptureShell>
      );
    }

    /* 08. 대분수 곱셈 함정! 따로 곱하면 땡! */
    case 'fracmul_mixed_split_trap': {
      return (
        <FracMulCaptureShell
          inkMode={inkMode}
          tone="hazard"
          trapBanner="2와 1/6 ❌ → 가분수 변신!"
          jollaman={{ pose: 'punch', x: 206, y: 138, scale: 0.64 }}
          tipBar="따로 쪼개 곱하면 땡! 무조건 가분수로 변신!"
        >
          <g transform="translate(0, 62)">
            <Frac x={44} y={0} whole={1} num={1} den={2} scale={0.94} />
            <text x="72" y="6" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>×</text>
            <Frac x={108} y={0} whole={2} num={1} den={3} scale={0.94} />
            <text x="148" y="6" textAnchor="middle" className="font-game" fontSize="11" fill={isBw ? INK : '#DC2626'}>
              쪼개기 ❌
            </text>
          </g>

          <rect x="12" y="100" width="164" height="78" rx="8" fill={isBw ? '#FFFFFF' : '#ECFDF5'} stroke={isBw ? INK : '#059669'} strokeWidth="2" />
          <text x="94" y="116" textAnchor="middle" className="font-game" fontSize="9.5" fill={isBw ? INK : '#047857'}>
            정답: 가분수 변신 뒤 약분!
          </text>
          <g transform="translate(0, 148)">
            <Frac x={36} y={0} num={3} den={2} scale={0.9} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} crossNumColor={isBw ? INK : '#DC2626'} />
            <text x="58" y="5" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>×</text>
            <Frac x={80} y={0} num={7} den={3} scale={0.9} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} crossDenColor={isBw ? INK : '#DC2626'} />
            <line x1="30" y1="-12" x2="86" y2="12" stroke={isBw ? INK : '#DC2626'} strokeWidth="2" />
            <CancelCircle x={28} y={-20} val={1} color="#DC2626" bwMode={isBw} />
            <CancelCircle x={88} y={19} val={1} color="#DC2626" bwMode={isBw} />
            <text x="106" y="5" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>=</text>
            <Frac x={144} y={0} whole={3} num={1} den={2} scale={0.92} numColor={isBw ? INK : '#059669'} denColor={isBw ? INK : '#059669'} wholeColor={isBw ? INK : '#059669'} />
          </g>
        </FracMulCaptureShell>
      );
    }

    /* 09. 대분수의 곱셈 3단계 마스터! */
    case 'fracmul_mixed_steps': {
      return (
        <FracMulCaptureShell
          inkMode={inkMode}
          tone="emerald"
          headerChip="대분수 곱셈 3단계 필살 공식!"
          jollaman={{ variant: 'karate_kick', x: 206, y: 138, scale: 0.6 }}
          tipBar="① 가분수 변신 → ② X약분 → ③ 곱셈 = 3!"
        >
          <g transform="translate(12, 46)">
            <rect x="0" y="-10" width="44" height="17" rx="4" fill={isBw ? '#FFFFFF' : '#FFEDD5'} stroke={isBw ? INK : '#EA580C'} strokeWidth="1.4" />
            <text x="22" y="2" textAnchor="middle" className="font-game" fontSize="8.6" fill={isBw ? INK : '#EA580C'}>① 변신</text>
            <Frac x={72} y={0} whole={2} num={1} den={4} scale={0.86} />
            <text x="98" y="5" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>×</text>
            <Frac x={130} y={0} whole={1} num={1} den={3} scale={0.86} />
          </g>

          <g transform="translate(12, 104)">
            <rect x="0" y="-10" width="44" height="17" rx="4" fill={isBw ? '#FFFFFF' : '#DBEAFE'} stroke={isBw ? INK : '#2563EB'} strokeWidth="1.4" />
            <text x="22" y="2" textAnchor="middle" className="font-game" fontSize="8.6" fill={isBw ? INK : '#2563EB'}>② X약분</text>
            <Frac x={74} y={0} num={9} den={4} scale={1.0} crossNumColor={isBw ? INK : '#DC2626'} crossDenColor={isBw ? INK : '#2563EB'} />
            <text x="102" y="5" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>×</text>
            <Frac x={130} y={0} num={4} den={3} scale={1.0} crossNumColor={isBw ? INK : '#2563EB'} crossDenColor={isBw ? INK : '#DC2626'} />
            <line x1="68" y1="12" x2="136" y2="-12" stroke={isBw ? INK : '#2563EB'} strokeWidth="2" />
            <CancelCircle x={62} y={20} val={1} color="#2563EB" bwMode={isBw} />
            <CancelCircle x={140} y={-20} val={1} color="#2563EB" bwMode={isBw} />
            <line x1="68" y1="-12" x2="136" y2="12" stroke={isBw ? INK : '#DC2626'} strokeWidth="2" />
            <CancelCircle x={62} y={-20} val={3} color="#DC2626" bwMode={isBw} />
            <CancelCircle x={140} y={20} val={1} color="#DC2626" bwMode={isBw} />
          </g>

          <g transform="translate(12, 160)">
            <rect x="0" y="-10" width="44" height="17" rx="4" fill={isBw ? '#FFFFFF' : '#D1FAE5'} stroke={isBw ? INK : '#059669'} strokeWidth="1.4" />
            <text x="22" y="2" textAnchor="middle" className="font-game" fontSize="8.6" fill={isBw ? INK : '#059669'}>③ 곱셈</text>
            <Frac x={80} y={0} num="3×1" den="1×1" scale={0.86} barWidth={30} />
            <text x="112" y="5" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>=</text>
            <circle cx="136" cy="0" r="14" fill={isBw ? '#FFFFFF' : '#D1FAE5'} stroke={isBw ? INK : '#059669'} strokeWidth="2.2" />
            <text x="136" y="6" textAnchor="middle" className="font-game" fontSize="18" fill={isBw ? INK : '#059669'}>3</text>
          </g>
        </FracMulCaptureShell>
      );
    }

    /* 10. 세 분수의 곱셈 — 한 줄 도미노 약분 쇼! */
    case 'fracmul_three_fractions': {
      return (
        <FracMulCaptureShell
          inkMode={inkMode}
          tone="violet"
          headerChip="세 분수 한 줄 도미노 약분 쇼!"
          jollaman={{ variant: 'spider_web', x: 206, y: 138, scale: 0.6 }}
          tipBar="한 줄로 세워 위·아래 도미노 약분하면 1초 컷!"
        >
          <g transform="translate(0, 96)">
            <Frac x={24} y={0} num={3} den={4} scale={0.98} barWidth={22} crossNumColor={isBw ? INK : '#DC2626'} crossDenColor={isBw ? INK : '#2563EB'} />
            <text x="44" y="5" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>×</text>
            <Frac x={64} y={0} num={8} den={9} scale={0.98} barWidth={22} crossNumColor={isBw ? INK : '#2563EB'} crossDenColor={isBw ? INK : '#DC2626'} />
            <text x="84" y="5" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>×</text>
            <Frac x={104} y={0} num={3} den={5} scale={0.98} barWidth={22} crossNumColor={isBw ? INK : '#059669'} />

            {/* Slashes & badges */}
            <line x1="18" y1="12" x2="70" y2="-12" stroke={isBw ? INK : '#2563EB'} strokeWidth="2" />
            <CancelCircle x={14} y={24} val={1} color="#2563EB" bwMode={isBw} />
            <CancelCircle x={70} y={-24} val={2} color="#2563EB" bwMode={isBw} />

            <line x1="18" y1="-12" x2="70" y2="12" stroke={isBw ? INK : '#DC2626'} strokeWidth="2" />
            <CancelCircle x={14} y={-24} val={1} color="#DC2626" bwMode={isBw} />
            <CancelCircle x={68} y={24} val={3} color="#DC2626" bwMode={isBw} />

            <line x1="62" y1="30" x2="74" y2="18" stroke={isBw ? INK : '#059669'} strokeWidth="2" strokeLinecap="round" />
            <line x1="74" y1="18" x2="108" y2="-12" stroke={isBw ? INK : '#059669'} strokeWidth="2" />
            <CancelCircle x={85} y={28} val={1} color="#059669" bwMode={isBw} />
            <CancelCircle x={112} y={-24} val={1} color="#059669" bwMode={isBw} />

            <text x="128" y="5" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>=</text>
            <circle cx="156" cy="0" r="19" fill={isBw ? '#FFFFFF' : '#EDE9FE'} stroke={isBw ? INK : '#7C3AED'} strokeWidth="2.2" />
            <Frac x={156} y={0} num={2} den={5} scale={1.04} numColor={isBw ? INK : '#5B21B6'} denColor={isBw ? INK : '#5B21B6'} />
          </g>

          <text x="92" y="168" textAnchor="middle" className="font-game" fontSize="9.8" fill={isBw ? INK : '#5B21B6'}>
            (1×2×1) / (1×1×5) = 2/5 완성!
          </text>
        </FracMulCaptureShell>
      );
    }

    /* 17. 최종 보스! 분수의 곱셈 3관문 */
    case 'fracmul_boss': {
      const bossStroke = isLightPrint ? INK : '#FFFFFF';
      const bossTextColor = isBw ? INK : isLightPrint ? '#B45309' : '#FDE047';
      const bossShadow = isLightPrint ? '#CBD5E1' : '#FACC15';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={isLightPrint ? '#FFFFFF' : '#0F172A'} />
          <polygon points="0,0 50,0 120,120 0,90" fill={isLightPrint ? '#F8FAFC' : '#1E293B'} opacity="0.65" />
          <polygon points="240,0 190,0 120,120 240,90" fill={isLightPrint ? '#F8FAFC' : '#1E293B'} opacity="0.65" />
          <path d="M 16 18 L 26 30 L 18 32 L 28 45" fill="none" stroke={isBw ? INK : isLightPrint ? '#D97706' : '#FACC15'} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 224 18 L 214 30 L 222 32 L 212 45" fill="none" stroke={isBw ? INK : isLightPrint ? '#D97706' : '#FACC15'} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : isLightPrint ? '#B45309' : '#FACC15'}>
            최종 보스! 분수의 곱셈 3관문
          </text>

          {/* 3 Boss Contenders in sharp gold-shadowed frames */}
          <g transform="translate(46, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill={isBw ? INK : '#DC2626'}>
              1관문
            </text>
            <Frac x={-12} y={10} num={5} den={12} scale={0.78} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} />
            <text x="14" y="14" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
              × 4
            </text>
          </g>

          <g transform="translate(120, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill={isBw ? INK : '#DC2626'}>
              2관문
            </text>
            <Frac x={-14} y={10} whole={1} num={2} den={3} scale={0.72} barWidth={18} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} wholeColor={isBw ? INK : '#047857'} />
            <text x="2" y="14" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>
              ×
            </text>
            <Frac x={18} y={10} num={3} den={10} scale={0.72} barWidth={18} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} />
          </g>

          <g transform="translate(194, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill={isBw ? INK : '#DC2626'}>
              3관문
            </text>
            <text x="-19" y="14" textAnchor="middle" className="font-game" fontSize="10.0" fill={INK}>
              8×
            </text>
            <Frac x={-1} y={10} num={3} den={4} scale={0.72} barWidth={15} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} />
            <text x="18" y="14" textAnchor="middle" className="font-game" fontSize="9.2" fill={isBw ? INK : '#DC2626'}>
              ○ 8
            </text>
          </g>

          {/* Exact Bible Hero Jollaman with yellow face outline & red headband */}
          <g transform="translate(36, 134) scale(0.76)">
            <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke={isLightPrint ? INK : '#FACC15'} strokeWidth="3" />
            <path d="M 0 -14 C -2 -23, 8 -23, 5 -14" fill="none" stroke={isLightPrint ? INK : '#FACC15'} strokeWidth="2.4" strokeLinecap="round" />
            <rect x="-13" y="-7" width="26" height="4" rx="1" fill={isBw ? INK : '#EF4444'} />
            <path d="M -13 -5 L -22 -9 M -13 -3 L -21 -2" stroke={isBw ? INK : '#EF4444'} strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="-4" cy="0" r="1.8" fill={INK} />
            <circle cx="4" cy="0" r="1.8" fill={INK} />
            <path d="M -4 6 Q 0 9 4 6" fill="none" stroke={INK} strokeWidth="1.8" />
            <line x1="0" y1="14" x2="0" y2="38" stroke={bossStroke} strokeWidth="4.4" strokeLinecap="round" />
            <path d="M 0 21 L 24 16" stroke={bossStroke} strokeWidth="3.2" strokeLinecap="round" />
            <path d="M 0 21 L -14 29" stroke={bossStroke} strokeWidth="3.2" strokeLinecap="round" />
            <line x1="0" y1="38" x2="-9" y2="55" stroke={bossStroke} strokeWidth="3.4" strokeLinecap="round" />
            <line x1="0" y1="38" x2="9" y2="55" stroke={bossStroke} strokeWidth="3.4" strokeLinecap="round" />
            <ellipse cx="-11" cy="57" rx="5.5" ry="3.2" fill={isBw ? '#94A3B8' : '#7C3AED'} stroke={isLightPrint ? INK : '#FFFFFF'} strokeWidth="1.2" />
            <ellipse cx="11" cy="57" rx="5.5" ry="3.2" fill={isBw ? '#94A3B8' : '#7C3AED'} stroke={isLightPrint ? INK : '#FFFFFF'} strokeWidth="1.2" />
          </g>

          <text x="144" y="120" textAnchor="middle" className="font-game" fontSize="11.5" fill={bossTextColor}>
            “가분수 변신 &amp; X약분이면 1초 컷!”
          </text>

          {/* Crisp white podium for blank boxes */}
          <rect x="64" y="132" width="164" height="60" rx="2" fill={bossShadow} />
          <rect x="61" y="129" width="164" height="60" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          {/* 1관문: mixed number blank */}
          <g transform="translate(95, 159) scale(0.88)">
            <rect x="-32" y="-11" width="17" height="22" rx="1.5" fill={isBw ? '#F8FAFC' : '#ECFDF5'} stroke={isBw ? INK : '#059669'} strokeWidth="2" strokeDasharray="3 2" />
            <rect x="-10" y="-22" width="20" height="18" rx="1.5" fill={isBw ? '#F8FAFC' : '#FFF7ED'} stroke={isBw ? INK : '#EA580C'} strokeWidth="2" strokeDasharray="3 2" />
            <line x1="-13" y1="0" x2="13" y2="0" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
            <rect x="-10" y="4" width="20" height="18" rx="1.5" fill={isBw ? '#F8FAFC' : '#EFF6FF'} stroke={isBw ? INK : '#1D4ED8'} strokeWidth="2" strokeDasharray="3 2" />
          </g>

          {/* 2관문: fraction blank */}
          <g transform="translate(145, 159) scale(0.88)">
            <rect x="-10" y="-22" width="20" height="18" rx="1.5" fill={isBw ? '#F8FAFC' : '#FFF7ED'} stroke={isBw ? INK : '#EA580C'} strokeWidth="2" strokeDasharray="3 2" />
            <line x1="-13" y1="0" x2="13" y2="0" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
            <rect x="-10" y="4" width="20" height="18" rx="1.5" fill={isBw ? '#F8FAFC' : '#EFF6FF'} stroke={isBw ? INK : '#1D4ED8'} strokeWidth="2" strokeDasharray="3 2" />
          </g>

          {/* 3관문: comparison circle */}
          <g transform="translate(194, 159)">
            <circle cx="0" cy="0" r="14" fill={isBw ? '#F8FAFC' : '#FFF7ED'} stroke={isBw ? INK : '#EA580C'} strokeWidth="2" strokeDasharray="3 2" />
            <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="13" fill={isBw ? INK : '#DC2626'}>
              ?
            </text>
          </g>

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="12" fill={bossTextColor}>
            세 관문 정답을 빈칸에 떠올려 보자!
          </text>
        </svg>
      );
    }

    /* 18. 5-2 분수의 곱셈 완주 축하 포카 */
    case 'fracmul_praise':
    default: {
      const goldAccent = isBw ? INK : isLightPrint ? '#B45309' : '#FACC15';
      const goldText = isBw ? INK : isLightPrint ? '#B45309' : '#FDE047';
      const rayFill = isLightPrint ? '#F8FAFC' : '#332C14';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={isLightPrint ? '#FFFFFF' : '#0F172A'} />

          <g opacity={isLightPrint ? '0.6' : '0.45'}>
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
            fill={isBw ? '#E2E8F0' : goldAccent}
            stroke={isLightPrint ? INK : '#FACC15'}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <text x="120" y="46" textAnchor="middle" className="font-game" fontSize="14.5" fill={goldText}>
            5학년 2학기 2단원 완주!!
          </text>

          {/* Exact Bible Champion Sunglasses Jollaman with gold halo & red hero cape */}
          <g transform="translate(64, 90)">
            <path d="M -16 24 Q 0 14 16 24 L 22 36 L -22 36 Z" fill={isBw ? '#CBD5E1' : '#EF4444'} stroke={INK} strokeWidth="1.8" />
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
              fill={isBw ? '#F1F5F9' : isLightPrint ? '#FEF08A' : '#FACC15'}
              stroke={INK}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <text x="0" y="-2" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
              SSR!
            </text>
            <rect x="-4" y="13" width="8" height="10" fill={isBw ? '#CBD5E1' : goldAccent} stroke={INK} strokeWidth="1.6" />
            <rect x="-14" y="23" width="28" height="8" rx="1.5" fill={isBw ? '#CBD5E1' : goldAccent} stroke={INK} strokeWidth="1.8" />
          </g>

          {/* Center-lower Master Certificate Box */}
          <rect x="23" y="121" width="198" height="68" rx="4" fill={isLightPrint ? '#CBD5E1' : '#000000'} />
          <rect x="20" y="118" width="198" height="68" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="119" y="138" textAnchor="middle" className="font-game" fontSize="12.5" fill={isBw ? INK : '#1D4ED8'}>
            멋진 도전자, 곱셈 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10.2" fill={isBw ? INK : '#334155'}>
            5-2 분수의 곱셈 개념 포카 완전 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill={isBw ? INK : '#DC2626'}>
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 X약분 챔피언 등극!!
          </text>
        </svg>
      );
    }
  }
};
