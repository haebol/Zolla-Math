import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';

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

const SpeechBubble: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  tailX?: number;
  tailY?: number;
  tailSide?: 'bottom' | 'top' | 'left';
  shadowColor?: string;
  strokeColor?: string;
  children: React.ReactNode;
}> = ({
  x,
  y,
  w,
  h,
  tailX = x + w / 2,
  tailY = y + h + 8,
  tailSide,
  shadowColor = INK,
  strokeColor = INK,
  children,
}) => {
  const side = tailSide ?? (tailY < y ? 'top' : 'bottom');
  const tx = Math.max(x + 12, Math.min(x + w - 12, tailX));
  const ty = Math.max(y + 8, Math.min(y + h - 8, tailY));
  const edgeY = side === 'top' ? y : y + h;
  return (
    <g>
      <rect x={x + 2} y={y + 2} width={w} height={h} rx="4" fill={shadowColor} />
      <rect x={x} y={y} width={w} height={h} rx="4" fill="#FFFFFF" stroke={strokeColor} strokeWidth="2" />
      {side === 'left' ? (
        <>
          <polygon
            points={`${x},${ty - 4.5} ${x},${ty + 4.5} ${tailX},${tailY}`}
            fill="#FFFFFF"
            stroke={strokeColor}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line x1={x} y1={ty - 3.5} x2={x} y2={ty + 3.5} stroke="#FFFFFF" strokeWidth="2.8" />
        </>
      ) : (
        <>
          <polygon
            points={`${tx - 5},${edgeY} ${tx + 5},${edgeY} ${tailX},${tailY}`}
            fill="#FFFFFF"
            stroke={strokeColor}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <line x1={tx - 4} y1={edgeY} x2={tx + 4} y2={edgeY} stroke="#FFFFFF" strokeWidth="2.8" />
        </>
      )}
      {children}
    </g>
  );
};

const OrzJMan: React.FC<{ x: number; y: number; scale?: number; bwMode?: boolean }> = ({
  x,
  y,
  scale = 1,
  bwMode = false,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <line x1="4" y1="-24" x2="4" y2="-13" stroke="#64748B" strokeWidth="1.8" strokeLinecap="round" />
    <line x1="10" y1="-26" x2="10" y2="-14" stroke="#64748B" strokeWidth="1.8" strokeLinecap="round" />
    <line x1="16" y1="-23" x2="16" y2="-12" stroke="#64748B" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M 8 8 L 4 17 L 13 17" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
    <ellipse cx="15" cy="17" rx="3.8" ry="2.2" fill={bwMode ? '#94A3B8' : '#7C3AED'} stroke={INK} strokeWidth="1.1" />
    <path d="M 11 7 L 7 16 L 17 16" fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    <ellipse cx="19" cy="16" rx="4" ry="2.3" fill={bwMode ? '#94A3B8' : '#7C3AED'} stroke={INK} strokeWidth="1.2" />
    <path d="M 11 7 Q 1 -1 -10 4" fill="none" stroke={INK} strokeWidth="3.8" strokeLinecap="round" />
    <path d="M -8 5 L -5 17" fill="none" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
    <circle cx="-5" cy="17.5" r="2.5" fill="#FFFFFF" stroke={INK} strokeWidth="1.3" />
    <path d="M -11 4 L -15 17" fill="none" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
    <circle cx="-15" cy="17.5" r="2.7" fill="#FFFFFF" stroke={INK} strokeWidth="1.3" />
    <g transform="translate(-20, 2)">
      <circle cx="0" cy="0" r="10.5" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
      <LoopHair x={0} y={-10.5} />
      <path d="M -5.5 -2.5 L -2.5 -0.5 L -5.5 1.5" fill="none" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
      <path d="M 5.5 -2.5 L 2.5 -0.5 L 5.5 1.5" fill="none" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
      <ellipse cx="-6" cy="4.5" rx="1.4" ry="2.2" fill={bwMode ? '#94A3B8' : '#38BDF8'} />
      <ellipse cx="0" cy="5.5" rx="2.6" ry="2" fill={bwMode ? INK : '#EF4444'} />
    </g>
  </g>
);

const SkeletonJMan: React.FC<{ x: number; y: number; scale?: number; bwMode?: boolean }> = ({
  x,
  y,
  scale = 0.72,
  bwMode = false,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <path d="M -14 -24 L -6 -16 L -12 -14 L -4 -6" fill="none" stroke={bwMode ? INK : '#FACC15'} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
    <circle cx="0" cy="0" r="13" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
    <LoopHair x={0} y={-13} />
    <circle cx="-4.5" cy="-1.5" r="2.6" fill={INK} />
    <circle cx="4.5" cy="-1.5" r="2.6" fill={INK} />
    <line x1="-5" y1="6" x2="5" y2="6" stroke={INK} strokeWidth="1.6" />
    <line x1="-2" y1="4" x2="-2" y2="8" stroke={INK} strokeWidth="1.2" />
    <line x1="2" y1="4" x2="2" y2="8" stroke={INK} strokeWidth="1.2" />
    <line x1="0" y1="13" x2="0" y2="39" stroke={INK} strokeWidth="3.8" strokeLinecap="round" />
    <line x1="-8" y1="20" x2="8" y2="20" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
    <line x1="-7" y1="26" x2="7" y2="26" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
    <line x1="-6" y1="32" x2="6" y2="32" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
    <path d="M -8 20 L -20 12 M 8 20 L 20 12" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
    <line x1="0" y1="39" x2="-9" y2="55" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    <line x1="0" y1="39" x2="9" y2="55" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    <ellipse cx="-11" cy="56" rx="5" ry="2.8" fill={bwMode ? '#94A3B8' : '#7C3AED'} stroke={INK} strokeWidth="1.2" />
    <ellipse cx="11" cy="56" rx="5" ry="2.8" fill={bwMode ? '#94A3B8' : '#7C3AED'} stroke={INK} strokeWidth="1.2" />
  </g>
);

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
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF9C3')} />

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

          <text x="136" y="23" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
            J-man 포카 도감!
          </text>
          <text x="136" y="40" textAnchor="middle" className="font-game" fontSize="9.8" fill={isBw ? INK : '#EA580C'}>
            오늘도 숫자한테 당하는 J-man 모으기!
          </text>

          {/* 1. Order bar */}
          <rect x="12" y="54" width="220" height="30" rx="2" fill={shadowInk} />
          <rect x="10" y="52" width="220" height="30" rx="2" fill={isLightPrint ? '#FFFFFF' : '#FDE047'} stroke={INK} strokeWidth="2.2" />
          <text x="120" y="71" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            1.미리약분 → 2.진분수 → 3.대분수 → 4.보스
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
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF9C3')} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={INK} strokeWidth="2.2" />

          {/* Top left card: Orz J-man crushed under giant 40/180 boulder */}
          <rect x="13" y="17" width="104" height="68" rx="4" fill={shadowInk} />
          <rect x="10" y="14" width="104" height="68" rx="4" fill="#FFFFFF" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.2" />
          <text x="62" y="29" textAnchor="middle" className="font-game" fontSize="9.8" fill={isBw ? INK : '#DC2626'}>
            그냥 곱하면 돌덩이ㅠ
          </text>
          <path d="M 60 72 Q 84 36 108 72 Z" fill={isBw ? '#E2E8F0' : '#94A3B8'} stroke={INK} strokeWidth="2" />
          <text x="84" y="64" textAnchor="middle" className="font-mono-num font-bold" fontSize="10" fill={INK}>
            40/180
          </text>
          <OrzJMan x={44} y={62} scale={0.76} bwMode={isBw} />

          {/* Top right card: Cool J-man holding featherweight 2/9 */}
          <rect x="129" y="17" width="104" height="68" rx="4" fill={shadowInk} />
          <rect x="126" y="14" width="104" height="68" rx="4" fill={isLightPrint ? '#FFFFFF' : '#DCFCE7'} stroke={isBw ? INK : '#059669'} strokeWidth="2.2" />
          <text x="178" y="29" textAnchor="middle" className="font-game" fontSize="9.8" fill={isBw ? INK : '#059669'}>
            미리 X약분 = 깃털!
          </text>
          <Stickman x={152} y={44} scale={0.56} pose="sunglasses" armL={[-13, 24]} armR={[18, 6]} bwMode={isBw} />
          <circle cx="201" cy="56" r="20" fill="#FFFFFF" stroke={isBw ? INK : '#059669'} strokeWidth="2.4" />
          <Frac x={201} y={56} num={2} den={9} scale={0.96} numColor={isBw ? INK : '#059669'} denColor={isBw ? INK : '#059669'} />

          {/* Full-width giant X-cancel arena card */}
          <rect x="13" y="99" width="218" height="84" rx="5" fill={shadowInk} />
          <rect x="10" y="96" width="218" height="84" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          <Frac x={44} y={138} num={5} den={12} scale={1.16} barWidth={26} crossNumColor={isBw ? INK : '#DC2626'} crossDenColor={isBw ? INK : '#2563EB'} />
          <text x="74" y="144" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>×</text>
          <Frac x={104} y={138} num={8} den={15} scale={1.16} barWidth={26} crossNumColor={isBw ? INK : '#2563EB'} crossDenColor={isBw ? INK : '#DC2626'} />

          <line x1="36" y1="124" x2="112" y2="152" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.6" />
          <CancelCircle x={32} y={110} val={1} color="#DC2626" bwMode={isBw} />
          <CancelCircle x={116} y={168} val={3} color="#DC2626" bwMode={isBw} />

          <line x1="112" y1="124" x2="36" y2="152" stroke={isBw ? INK : '#2563EB'} strokeWidth="2.6" />
          <CancelCircle x={116} y={110} val={2} color="#2563EB" bwMode={isBw} />
          <CancelCircle x={32} y={168} val={3} color="#2563EB" bwMode={isBw} />

          <text x="148" y="144" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>=</text>
          <circle cx="190" cy="138" r="24" fill={isLightPrint ? '#FFFFFF' : '#D1FAE5'} stroke={isBw ? INK : '#059669'} strokeWidth="2.6" />
          <Frac x={190} y={138} num={2} den={9} scale={1.18} numColor={isBw ? INK : '#059669'} denColor={isBw ? INK : '#059669'} />

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.6" fill={isBw ? INK : '#B45309'}>
            곱하기 전 미리 X약분! (1×2)/(3×3) = 1초 컷!
          </text>
        </svg>
      );
    }

    /* 02. (진분수) × (자연수) 계산법 */
    case 'fracmul_frac_times_whole': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={INK} strokeWidth="2.2" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="13.2" fill={isBw ? INK : '#1D4ED8'}>
            자연수 2는 분자 위로 점프!!
          </text>

          {/* Top bar card: 3/4 + 3/4 */}
          <rect x="13" y="33" width="218" height="48" rx="4" fill={shadowInk} />
          <rect x="10" y="30" width="218" height="48" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <g transform="translate(22, 38)">
            {[0, 1, 2, 3].map((i) => (
              <rect key={`a-${i}`} x={i * 22} y="0" width="20" height="20" rx="2" fill={i < 3 ? (isBw ? '#CBD5E1' : '#FB923C') : '#FFFFFF'} stroke={INK} strokeWidth="1.6" />
            ))}
            <text x="98" y="15" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>+</text>
            {[0, 1, 2, 3].map((i) => (
              <rect key={`b-${i}`} x={110 + i * 22} y="0" width="20" height="20" rx="2" fill={i < 3 ? (isBw ? '#CBD5E1' : '#60A5FA') : '#FFFFFF'} stroke={INK} strokeWidth="1.6" />
            ))}
            <text x="98" y="34" textAnchor="middle" className="font-game" fontSize="10" fill={isBw ? INK : '#1D4ED8'}>
              3/4을 2번 더한 것 = 3/4 × 2!
            </text>
          </g>

          {/* Bottom podium card */}
          <rect x="13" y="95" width="218" height="88" rx="5" fill={shadowInk} />
          <rect x="10" y="92" width="218" height="88" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <rect x="184" y="109" width="39" height="54" rx="4" fill={isLightPrint ? '#F8FAFC' : '#DCFCE7'} stroke={isBw ? INK : '#059669'} strokeWidth="2.2" />

          <Stickman x={34} y={134} scale={0.66} pose="happy" armL={[-13, 20]} armR={[18, 4]} bwMode={isBw} />

          <Frac x={66} y={138} num={3} den={4} scale={1.04} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} />
          <text x="85" y="143" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>×</text>
          <text x="100" y="145" textAnchor="middle" className="font-game" fontSize="21" fill={isBw ? INK : '#EA580C'}>2</text>
          <path d="M 100 124 Q 120 96 144 114" fill="none" stroke={isBw ? INK : '#EA580C'} strokeWidth="2.4" strokeDasharray="3 2" />
          <text x="115" y="143" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>=</text>

          <Frac
            x={144}
            y={138}
            num="3×2"
            den={4}
            scale={0.98}
            barWidth={34}
            numColor={isBw ? INK : '#EA580C'}
            denColor={isBw ? INK : '#1D4ED8'}
            crossNumColor={isBw ? INK : '#DC2626'}
            crossDenColor={isBw ? INK : '#DC2626'}
            crossNumRange={[3, 14]}
            crossDenRange={[-6, 6]}
          />
          <CancelCircle x={156} y={110} val={1} color="#DC2626" bwMode={isBw} />
          <CancelCircle x={144} y={168} val={2} color="#DC2626" bwMode={isBw} />
          <text x="172" y="143" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>=</text>
          <Frac x={209} y={138} whole={1} num={1} den={2} scale={0.94} barWidth={16} numColor={isBw ? INK : '#059669'} denColor={isBw ? INK : '#059669'} wholeColor={isBw ? INK : '#059669'} />

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.6" fill={isBw ? INK : '#1E40AF'}>
            분모 4는 잠금! 자연수만 위로 곱해 1과 1/2!
          </text>
        </svg>
      );
    }

    /* 03. 자연수를 분모에 곱하면 절대 땡! */
    case 'fracmul_whole_denom_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF1F2')} />

          {/* Hazard warning top stripe */}
          <rect x="0" y="0" width="240" height="8" fill={isLightPrint ? '#E2E8F0' : '#DC2626'} />
          {!isLightPrint &&
            Array.from({ length: 12 }).map((_, i) => (
              <polygon key={i} points={`${i * 22},0 ${i * 22 + 10},0 ${i * 22 + 4},8 ${i * 22 - 6},8`} fill="#FACC15" />
            ))}
          <line x1="0" y1="192" x2="240" y2="192" stroke={INK} strokeWidth="2.2" />

          <text x="120" y="28" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#B91C1C'}>
            함정! <tspan fill={INK}>3/4 × 2</tspan> 분모 출입금지!!
          </text>

          {/* Left WRONG card */}
          <rect x="13" y="42" width="102" height="140" rx="5" fill={shadowInk} />
          <rect x="10" y="39" width="102" height="140" rx="5" fill="#FFFFFF" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.4" />
          <rect x="16" y="45" width="90" height="18" rx="3" fill={isBw ? INK : '#DC2626'} />
          <text x="61" y="58" textAnchor="middle" className="font-game" fontSize="10" fill="#FFFFFF">
            분모 곱하기 ❌
          </text>
          <SkeletonJMan x={42} y={108} scale={0.7} bwMode={isBw} />
          <Frac x={88} y={96} num={6} den={8} scale={0.96} numColor={isBw ? INK : '#DC2626'} denColor={isBw ? INK : '#DC2626'} />
          <Frac x={88} y={136} num={3} den={8} scale={0.96} numColor={isBw ? INK : '#DC2626'} denColor={isBw ? INK : '#DC2626'} />
          <line x1="68" y1="78" x2="106" y2="152" stroke={isBw ? INK : '#DC2626'} strokeWidth="3.2" strokeLinecap="round" />
          <text x="61" y="171" textAnchor="middle" className="font-game" fontSize="9.8" fill={isBw ? INK : '#B91C1C'}>
            분모에 곱해 찌릿ㅠ
          </text>

          {/* Right CORRECT card */}
          <rect x="129" y="42" width="102" height="140" rx="5" fill={shadowInk} />
          <rect x="126" y="39" width="102" height="140" rx="5" fill={isLightPrint ? '#FFFFFF' : '#ECFDF5'} stroke={isBw ? INK : '#059669'} strokeWidth="2.4" />
          <rect x="132" y="45" width="90" height="18" rx="3" fill={isBw ? INK : '#059669'} />
          <text x="177" y="58" textAnchor="middle" className="font-game" fontSize="10" fill="#FFFFFF">
            분자에만 ×2 ⭕
          </text>
          <Stickman x={150} y={106} scale={0.66} pose="sunglasses" armL={[-13, 24]} armR={[18, 8]} bwMode={isBw} />
          <Frac x={200} y={96} num="3×2" den={4} scale={0.94} barWidth={32} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} />
          <rect x="175" y="122" width="48" height="36" rx="3" fill="#FFFFFF" stroke={isBw ? INK : '#059669'} strokeWidth="2" />
          <Frac x={204} y={140} whole={1} num={1} den={2} scale={0.92} barWidth={16} numColor={isBw ? INK : '#059669'} denColor={isBw ? INK : '#059669'} wholeColor={isBw ? INK : '#059669'} />
          <text x="177" y="171" textAnchor="middle" className="font-game" fontSize="9.8" fill={isBw ? INK : '#047857'}>
            🔒 분모 4 잠금!
          </text>

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.6" fill={isBw ? INK : '#B91C1C'}>
            통분 아니야! 자연수는 무조건 위(분자)에만!
          </text>
        </svg>
      );
    }

    /* 04. (자연수) × (진분수) 뜻과 계산 */
    case 'fracmul_whole_times_frac': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={INK} strokeWidth="2.2" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="13.2" fill={isBw ? INK : '#047857'}>
            6 × 2/3 = 3묶음 중 2묶음!
          </text>

          {/* 3 bold shadow bundles */}
          {[0, 1, 2].map((g) => {
            const gx = 12 + g * 75;
            const taken = g < 2;
            return (
              <g key={g} transform={`translate(${gx}, 30)`}>
                <rect x="3" y="3" width="66" height="48" rx="6" fill={shadowInk} />
                <rect
                  x="0"
                  y="0"
                  width="66"
                  height="48"
                  rx="6"
                  fill={taken ? (isBw ? '#F1F5F9' : '#DBEAFE') : '#FFFFFF'}
                  stroke={taken ? (isBw ? INK : '#2563EB') : '#94A3B8'}
                  strokeWidth={taken ? 2.4 : 1.6}
                  strokeDasharray={taken ? 'none' : '3 2'}
                />
                <circle cx="20" cy="20" r="8" fill={taken ? (isBw ? '#CBD5E1' : '#FB923C') : '#E2E8F0'} stroke={INK} strokeWidth="1.6" />
                <circle cx="46" cy="20" r="8" fill={taken ? (isBw ? '#CBD5E1' : '#FB923C') : '#E2E8F0'} stroke={INK} strokeWidth="1.6" />
                <text x="33" y="42" textAnchor="middle" className="font-game" fontSize="9.8" fill={taken ? (isBw ? INK : '#1D4ED8') : '#94A3B8'}>
                  {taken ? `${g + 1}묶음` : '패스'}
                </text>
              </g>
            );
          })}

          {/* Giant equation podium card */}
          <rect x="13" y="95" width="218" height="88" rx="5" fill={shadowInk} />
          <rect x="10" y="92" width="218" height="88" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          <Stickman x={34} y={134} scale={0.68} pose="happy" armL={[-13, 20]} armR={[19, 6]} bwMode={isBw} />

          <text x="64" y="145" textAnchor="middle" className="font-game" fontSize="22" fill={isBw ? INK : '#EA580C'}>6</text>
          <text x="82" y="143" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>×</text>
          <Frac x={102} y={138} num={2} den={3} scale={1.06} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} />
          <text x="122" y="143" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>=</text>
          <Frac
            x={152}
            y={138}
            num="6×2"
            den={3}
            scale={1.0}
            barWidth={34}
            numColor={isBw ? INK : '#EA580C'}
            denColor={isBw ? INK : '#1D4ED8'}
            crossNumColor={isBw ? INK : '#DC2626'}
            crossDenColor={isBw ? INK : '#DC2626'}
            crossNumRange={[-14, -3]}
            crossDenRange={[-6, 6]}
          />
          <CancelCircle x={138} y={109} val={2} color="#DC2626" bwMode={isBw} />
          <CancelCircle x={162} y={168} val={1} color="#DC2626" bwMode={isBw} />
          <text x="182" y="143" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>=</text>
          <circle cx="206" cy="138" r="18" fill={isLightPrint ? '#FFFFFF' : '#D1FAE5'} stroke={isBw ? INK : '#059669'} strokeWidth="2.6" />
          <text x="206" y="146" textAnchor="middle" className="font-game" fontSize="22" fill={isBw ? INK : '#059669'}>4</text>

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.6" fill={isBw ? INK : '#047857'}>
            순서 바꿔 2/3 × 6 해도 약분 뒤 똑같이 4!
          </text>
        </svg>
      );
    }

    /* 05. 곱하는 수의 크기별 결과 어림하기! (>1, =1, <1) */
    case 'fracmul_size_compare': {
      const dark = !isLightPrint;
      const strokeC = dark ? '#FFFFFF' : INK;
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={dark ? '#0F172A' : '#FFFFFF'} />
          <line x1="0" y1="186" x2="240" y2="186" stroke={dark ? '#334155' : INK} strokeWidth="2.4" />

          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.2" fill={dark ? '#FDE047' : '#B45309'}>
            곱한다고 다 커지나? 1이 기준!
          </text>

          {/* Left: > 1 (Giant J-man!) */}
          <rect x="8" y="34" width="68" height="32" rx="4" fill={dark ? '#7F1D1D' : '#FEE2E2'} stroke={dark ? '#FCA5A5' : '#DC2626'} strokeWidth="1.8" />
          <text x="42" y="48" textAnchor="middle" className="font-game" fontSize="10.2" fill={dark ? '#FEF08A' : '#DC2626'}>
            6×3/2 = 9
          </text>
          <text x="42" y="61" textAnchor="middle" className="font-game" fontSize="9.2" fill={dark ? '#FFFFFF' : '#DC2626'}>
            &gt;1 → 커져!
          </text>
          <Stickman x={42} y={102} scale={1.12} pose="hero" armL={[-15, 10]} armR={[15, 10]} legL={[-9, 50]} legR={[9, 50]} strokeColor={strokeC} bwMode={isBw} />

          {/* Middle: = 1 (Normal J-man) */}
          <rect x="86" y="56" width="68" height="32" rx="4" fill={dark ? '#1E3A8A' : '#DBEAFE'} stroke={dark ? '#93C5FD' : '#2563EB'} strokeWidth="1.8" />
          <text x="120" y="70" textAnchor="middle" className="font-game" fontSize="10.2" fill={dark ? '#FFFFFF' : '#2563EB'}>
            6×1 = 6
          </text>
          <text x="120" y="83" textAnchor="middle" className="font-game" fontSize="9.2" fill={dark ? '#BFDBFE' : '#2563EB'}>
            =1 → 그대로!
          </text>
          <Stickman x={120} y={122} scale={0.84} pose="sunglasses" armL={[-13, 18]} armR={[13, 18]} legL={[-8, 50]} legR={[8, 50]} strokeColor={strokeC} bwMode={isBw} />

          {/* Right: < 1 (Tiny shrinking J-man!) */}
          <rect x="164" y="80" width="68" height="32" rx="4" fill={dark ? '#064E3B' : '#DCFCE7'} stroke={dark ? '#6EE7B7' : '#059669'} strokeWidth="1.8" />
          <text x="198" y="94" textAnchor="middle" className="font-game" fontSize="10.2" fill={dark ? '#6EE7B7' : '#059669'}>
            6×1/2 = 3
          </text>
          <text x="198" y="107" textAnchor="middle" className="font-game" fontSize="9.2" fill={dark ? '#FFFFFF' : '#059669'}>
            &lt;1 → 작아져!
          </text>
          <Stickman x={198} y={150} scale={0.54} pose="panic" sweat armL={[-12, 16]} armR={[12, 16]} legL={[-7, 46]} legR={[7, 46]} strokeColor={strokeC} bwMode={isBw} />

          <text x="120" y="213" textAnchor="middle" className="font-game" fontSize="10.8" fill={dark ? '#F8FAFC' : INK}>
            <tspan fill={dark ? '#6EE7B7' : '#059669'}>1보다 작은 진분수</tspan> 곱하면 원래 수보다 작아져!
          </text>
        </svg>
      );
    }

    /* 06. (진분수) × (진분수) 넓이 그림 원리 */
    case 'fracmul_area_model': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={INK} strokeWidth="2.2" />

          {/* Area model card */}
          <rect x="13" y="16" width="146" height="100" rx="5" fill={shadowInk} />
          <rect x="10" y="13" width="146" height="100" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <g transform="translate(44, 34)">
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
                    x={c * 25}
                    y={r * 22}
                    width="25"
                    height="22"
                    fill={fill}
                    stroke={INK}
                    strokeWidth="1.6"
                  />
                );
              })
            )}
            <path d="M -4 1 L -8 1 L -8 43 L -4 43" fill="none" stroke={isBw ? INK : '#2563EB'} strokeWidth="2" />
            <Frac x={-20} y={22} num={2} den={3} scale={0.76} barWidth={16} numColor={isBw ? INK : '#2563EB'} denColor={isBw ? INK : '#2563EB'} />
            <text x="50" y="-6" textAnchor="middle" className="font-game" fontSize="10" fill={isBw ? INK : '#EA580C'}>
              가로 3/4
            </text>
          </g>

          {/* J-man pointing directly at the 6 overlapping green squares */}
          <Stickman x={196} y={48} scale={0.72} pose="sunglasses" armL={[-19, 6]} armR={[13, 24]} bwMode={isBw} />
          <rect x="163" y="92" width="68" height="21" rx="3" fill={isLightPrint ? '#FFFFFF' : '#DCFCE7'} stroke={isBw ? INK : '#059669'} strokeWidth="1.8" />
          <text x="197" y="106" textAnchor="middle" className="font-game" fontSize="9.8" fill={isBw ? INK : '#047857'}>
            겹친 6/12!
          </text>

          {/* Bottom giant equation card */}
          <rect x="13" y="129" width="218" height="54" rx="5" fill={shadowInk} />
          <rect x="10" y="126" width="218" height="54" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <rect x="190" y="131" width="33" height="44" rx="3" fill={isLightPrint ? '#F8FAFC' : '#DCFCE7'} stroke={isBw ? INK : '#059669'} strokeWidth="2" />

          <Frac x={28} y={153} num={2} den={3} scale={0.94} barWidth={20} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} />
          <text x="46" y="158" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>×</text>
          <Frac x={64} y={153} num={3} den={4} scale={0.94} barWidth={20} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} />
          <text x="83" y="158" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>=</text>
          <Frac x={110} y={153} num="2×3" den="3×4" scale={0.9} barWidth={30} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} />
          <text x="136" y="158" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>=</text>
          <Frac x={158} y={153} num={6} den={12} scale={0.94} barWidth={22} numColor={isBw ? INK : '#059669'} denColor={isBw ? INK : '#059669'} />
          <text x="180" y="158" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>=</text>
          <Frac x={206} y={153} num={1} den={2} scale={1.06} barWidth={20} numColor={isBw ? INK : '#059669'} denColor={isBw ? INK : '#059669'} />

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.6" fill={isBw ? INK : '#047857'}>
            분모끼리 × 분모, 분자끼리 × 분자 = 1/2!
          </text>
        </svg>
      );
    }

    /* 07. 위·아래 대각선 약분 치트키! */
    case 'fracmul_cross_cancel': {
      const dark = !isLightPrint;
      const titleC = dark ? '#FDE047' : '#047857';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={dark ? '#1E293B' : '#FFFFFF'} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={dark ? '#475569' : INK} strokeWidth="2.2" />

          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.2" fill={titleC}>
            위↔아래 대각선 X 레이저 약분!
          </text>

          <Stickman x={34} y={96} scale={0.72} pose="hero" armL={[-13, 25]} armR={[20, 6]} strokeColor={dark ? '#FDE047' : INK} bwMode={isBw} />

          {/* White arcade X-cancel box */}
          <rect x="70" y="42" width="162" height="110" rx="5" fill={dark ? '#000000' : '#CBD5E1'} />
          <rect x="67" y="39" width="162" height="110" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          <Frac x={96} y={96} num={4} den={9} scale={1.12} barWidth={24} crossNumColor={isBw ? INK : '#DC2626'} crossDenColor={isBw ? INK : '#2563EB'} />
          <text x="122" y="102" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>×</text>
          <Frac x={148} y={96} num={3} den={8} scale={1.12} barWidth={24} crossNumColor={isBw ? INK : '#2563EB'} crossDenColor={isBw ? INK : '#DC2626'} />

          <line x1="88" y1="80" x2="156" y2="112" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.6" />
          <CancelCircle x={84} y={64} val={1} color="#DC2626" bwMode={isBw} />
          <CancelCircle x={160} y={128} val={2} color="#DC2626" bwMode={isBw} />

          <line x1="156" y1="80" x2="88" y2="112" stroke={isBw ? INK : '#2563EB'} strokeWidth="2.6" />
          <CancelCircle x={160} y={64} val={1} color="#2563EB" bwMode={isBw} />
          <CancelCircle x={84} y={128} val={3} color="#2563EB" bwMode={isBw} />

          <text x="176" y="102" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>=</text>
          <circle cx="204" cy="96" r="19" fill={isLightPrint ? '#FFFFFF' : '#D1FAE5'} stroke={isBw ? INK : '#059669'} strokeWidth="2.4" />
          <Frac x={204} y={96} num={1} den={6} scale={1.06} numColor={isBw ? INK : '#059669'} denColor={isBw ? INK : '#059669'} />

          {/* Bottom warning pill */}
          <rect x="20" y="162" width="200" height="22" rx="4" fill={dark ? '#991B1B' : '#FEE2E2'} stroke={dark ? '#FCA5A5' : '#DC2626'} strokeWidth="1.8" />
          <text x="120" y="177" textAnchor="middle" className="font-game" fontSize="10.2" fill={dark ? '#FFFFFF' : '#DC2626'}>
            옆줄(분자끼리·분모끼리) 약분은 절대 땡!
          </text>

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.6" fill={dark ? '#F8FAFC' : '#047857'}>
            대각선 위↔아래 약분 후 곱 = <tspan fill={dark ? '#6EE7B7' : '#059669'}>1/6</tspan>!
          </text>
        </svg>
      );
    }

    /* 08. 대분수 곱셈 함정! 따로 곱하면 땡! */
    case 'fracmul_mixed_split_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF1F2')} />

          {/* Hazard warning top stripe */}
          <rect x="0" y="0" width="240" height="8" fill={isLightPrint ? '#E2E8F0' : '#DC2626'} />
          {!isLightPrint &&
            Array.from({ length: 12 }).map((_, i) => (
              <polygon key={i} points={`${i * 22},0 ${i * 22 + 10},0 ${i * 22 + 4},8 ${i * 22 - 6},8`} fill="#FACC15" />
            ))}
          <line x1="0" y1="192" x2="240" y2="192" stroke={INK} strokeWidth="2.2" />

          <text x="120" y="28" textAnchor="middle" className="font-game" fontSize="12.5" fill={isBw ? INK : '#B91C1C'}>
            함정! <tspan fill={INK}>1과 1/2 × 2와 1/3</tspan>
          </text>

          {/* Left WRONG card */}
          <rect x="13" y="42" width="102" height="140" rx="5" fill={shadowInk} />
          <rect x="10" y="39" width="102" height="140" rx="5" fill="#FFFFFF" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.4" />
          <rect x="16" y="45" width="90" height="18" rx="3" fill={isBw ? INK : '#DC2626'} />
          <text x="61" y="58" textAnchor="middle" className="font-game" fontSize="10" fill="#FFFFFF">
            따로 쪼개기 ❌
          </text>
          <Frac x={68} y={96} whole={2} num={1} den={6} scale={1.0} numColor={isBw ? INK : '#DC2626'} denColor={isBw ? INK : '#DC2626'} wholeColor={isBw ? INK : '#DC2626'} />
          <line x1="34" y1="74" x2="90" y2="116" stroke={isBw ? INK : '#DC2626'} strokeWidth="3.2" strokeLinecap="round" />
          <OrzJMan x={66} y={146} scale={0.78} bwMode={isBw} />
          <text x="61" y="172" textAnchor="middle" className="font-game" fontSize="9.8" fill={isBw ? INK : '#B91C1C'}>
            2와 1/6 대참사ㅠ
          </text>

          {/* Right CORRECT card */}
          <rect x="129" y="42" width="102" height="140" rx="5" fill={shadowInk} />
          <rect x="126" y="39" width="102" height="140" rx="5" fill={isLightPrint ? '#FFFFFF' : '#ECFDF5'} stroke={isBw ? INK : '#059669'} strokeWidth="2.4" />
          <rect x="132" y="45" width="90" height="18" rx="3" fill={isBw ? INK : '#059669'} />
          <text x="177" y="58" textAnchor="middle" className="font-game" fontSize="10" fill="#FFFFFF">
            가분수 변신 ⭕
          </text>
          <Stickman x={144} y={108} scale={0.58} pose="sunglasses" armL={[-13, 24]} armR={[16, 8]} bwMode={isBw} />
          <Frac x={174} y={96} num={3} den={2} scale={0.88} barWidth={20} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} crossNumColor={isBw ? INK : '#DC2626'} />
          <text x="192" y="101" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>×</text>
          <Frac x={210} y={96} num={7} den={3} scale={0.88} barWidth={20} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} crossDenColor={isBw ? INK : '#DC2626'} />
          <CancelCircle x={170} y={74} val={1} color="#DC2626" bwMode={isBw} />
          <CancelCircle x={212} y={118} val={1} color="#DC2626" bwMode={isBw} />
          <rect x="174" y="130" width="48" height="32" rx="3" fill="#FFFFFF" stroke={isBw ? INK : '#059669'} strokeWidth="2" />
          <Frac x={204} y={146} whole={3} num={1} den={2} scale={0.88} barWidth={16} numColor={isBw ? INK : '#059669'} denColor={isBw ? INK : '#059669'} wholeColor={isBw ? INK : '#059669'} />
          <text x="177" y="172" textAnchor="middle" className="font-game" fontSize="9.8" fill={isBw ? INK : '#047857'}>
            정답 3과 1/2!
          </text>

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.6" fill={isBw ? INK : '#B91C1C'}>
            대분수는 무조건 가분수 변신 후 X약분!
          </text>
        </svg>
      );
    }

    /* 09. 대분수의 곱셈 3단계 마스터! */
    case 'fracmul_mixed_steps': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF9C3')} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={INK} strokeWidth="2.2" />

          {/* Step 1 conversion ribbon card */}
          <rect x="13" y="19" width="218" height="50" rx="4" fill={shadowInk} />
          <rect x="10" y="16" width="218" height="50" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="18" y="45" textAnchor="start" className="font-game" fontSize="10.4" fill={isBw ? INK : '#EA580C'}>
            ①변신:
          </text>
          <Frac x={74} y={41} whole={2} num={1} den={4} scale={0.86} barWidth={18} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} wholeColor={INK} />
          <text x="94" y="46" textAnchor="middle" className="font-game" fontSize="12.5" fill={INK}>×</text>
          <Frac x={118} y={41} whole={1} num={1} den={3} scale={0.86} barWidth={18} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} wholeColor={INK} />
          <text x="142" y="46" textAnchor="middle" className="font-game" fontSize="14" fill={isBw ? INK : '#059669'}>
            →
          </text>
          <Frac x={166} y={41} num={9} den={4} scale={0.94} barWidth={20} numColor={isBw ? INK : '#059669'} denColor={isBw ? INK : '#059669'} />
          <text x="186" y="46" textAnchor="middle" className="font-game" fontSize="12.5" fill={isBw ? INK : '#059669'}>×</text>
          <Frac x={206} y={41} num={4} den={3} scale={0.94} barWidth={20} numColor={isBw ? INK : '#059669'} denColor={isBw ? INK : '#059669'} />

          {/* Bottom Punch Arena card */}
          <rect x="13" y="81" width="218" height="104" rx="5" fill={shadowInk} />
          <rect x="10" y="78" width="218" height="104" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          {!isLightPrint && (
            <polygon points="58,120 63,110 68,120 77,124 68,130 64,141 58,131 48,127" fill="#FEF08A" stroke="#EA580C" strokeWidth="1.2" />
          )}
          <text x="58" y="99" textAnchor="middle" className="font-game" fontSize="10.2" fill={isBw ? INK : '#DC2626'}>
            ② X약분 팡!
          </text>
          <Stickman x={34} y={124} scale={0.7} pose="punch" armL={[-14, 18]} armR={[24, 14]} bwMode={isBw} />

          <Frac x={108} y={132} num={9} den={4} scale={1.12} crossNumColor={isBw ? INK : '#DC2626'} crossDenColor={isBw ? INK : '#2563EB'} />
          <text x="134" y="138" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>×</text>
          <Frac x={160} y={132} num={4} den={3} scale={1.12} crossNumColor={isBw ? INK : '#2563EB'} crossDenColor={isBw ? INK : '#DC2626'} />

          <line x1="100" y1="146" x2="168" y2="118" stroke={isBw ? INK : '#2563EB'} strokeWidth="2.4" />
          <CancelCircle x={94} y={164} val={1} color="#2563EB" bwMode={isBw} />
          <CancelCircle x={172} y={98} val={1} color="#2563EB" bwMode={isBw} />
          <line x1="100" y1="118" x2="168" y2="146" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.4" />
          <CancelCircle x={94} y={98} val={3} color="#DC2626" bwMode={isBw} />
          <CancelCircle x={172} y={164} val={1} color="#DC2626" bwMode={isBw} />

          <text x="184" y="138" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>=</text>
          <circle cx="208" cy="132" r="18" fill={isLightPrint ? '#FFFFFF' : '#DCFCE7'} stroke={isBw ? INK : '#059669'} strokeWidth="2.6" />
          <text x="208" y="140" textAnchor="middle" className="font-game" fontSize="22" fill={isBw ? INK : '#059669'}>3</text>

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.8" fill={isBw ? INK : '#B45309'}>
            ① 가분수 변신 → ② X약분 → ③ 곱셈 = 3!
          </text>
        </svg>
      );
    }

    /* 10. 세 분수의 곱셈 — 한 줄 도미노 약분 쇼! */
    case 'fracmul_three_fractions': {
      const dark = !isLightPrint;
      const titleC = dark ? '#FDE047' : '#5B21B6';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={dark ? '#1E293B' : '#FFFFFF'} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={dark ? '#475569' : INK} strokeWidth="2.2" />

          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.2" fill={titleC}>
            세 분수 한 줄 세워 도미노 약분!
          </text>

          <Stickman x={30} y={102} scale={0.66} pose="sunglasses" armL={[-13, 24]} armR={[19, 8]} strokeColor={dark ? '#FDE047' : INK} bwMode={isBw} />

          {/* White arcade domino card */}
          <rect x="61" y="43" width="171" height="114" rx="5" fill={dark ? '#000000' : '#CBD5E1'} />
          <rect x="58" y="40" width="171" height="114" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          <Frac x={80} y={100} num={3} den={4} scale={0.98} barWidth={20} crossNumColor={isBw ? INK : '#DC2626'} crossDenColor={isBw ? INK : '#2563EB'} />
          <text x="99" y="105" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>×</text>
          <Frac x={118} y={100} num={8} den={9} scale={0.98} barWidth={20} crossNumColor={isBw ? INK : '#2563EB'} crossDenColor={isBw ? INK : '#DC2626'} />
          <text x="137" y="105" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>×</text>
          <Frac x={156} y={100} num={3} den={5} scale={0.98} barWidth={20} crossNumColor={isBw ? INK : '#059669'} />

          <line x1="74" y1="112" x2="124" y2="88" stroke={isBw ? INK : '#2563EB'} strokeWidth="2.2" />
          <CancelCircle x={74} y={132} val={1} color="#2563EB" bwMode={isBw} />
          <CancelCircle x={122} y={68} val={2} color="#2563EB" bwMode={isBw} />

          <line x1="74" y1="88" x2="124" y2="112" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.2" />
          <CancelCircle x={74} y={68} val={1} color="#DC2626" bwMode={isBw} />
          <CancelCircle x={116} y={132} val={3} color="#DC2626" bwMode={isBw} />

          <line x1="110" y1="138" x2="122" y2="126" stroke={isBw ? INK : '#059669'} strokeWidth="2" strokeLinecap="round" />
          <line x1="122" y1="126" x2="160" y2="88" stroke={isBw ? INK : '#059669'} strokeWidth="2" />
          <CancelCircle x={138} y={142} val={1} color="#059669" bwMode={isBw} />
          <CancelCircle x={160} y={68} val={1} color="#059669" bwMode={isBw} />

          <text x="178" y="105" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>=</text>
          <circle cx="205" cy="100" r="19" fill={isLightPrint ? '#FFFFFF' : '#EDE9FE'} stroke={isBw ? INK : '#7C3AED'} strokeWidth="2.4" />
          <Frac x={205} y={100} num={2} den={5} scale={1.06} numColor={isBw ? INK : '#5B21B6'} denColor={isBw ? INK : '#5B21B6'} />

          {/* Bottom glowing summary pill */}
          <rect x="24" y="164" width="192" height="20" rx="4" fill={dark ? '#4C1D95' : '#EDE9FE'} stroke={dark ? '#C4B5FD' : '#7C3AED'} strokeWidth="1.8" />
          <text x="120" y="178" textAnchor="middle" className="font-game" fontSize="10.2" fill={dark ? '#FFFFFF' : '#5B21B6'}>
            (1×2×1) / (1×1×5) = 2/5 한 번에!
          </text>

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.6" fill={dark ? '#F8FAFC' : '#5B21B6'}>
            세 분수도 위↔아래 짝끼리 도미노 X약분!
          </text>
        </svg>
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
            5-2 분수의 곱셈 13장 완전 정복!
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
