import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';

interface FracDivComicSceneProps {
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
  barColor?: string;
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
  barColor = INK,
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
      <line x1={-barWidth / 2} y1="0" x2={barWidth / 2} y2="0" stroke={barColor} strokeWidth="2.4" strokeLinecap="round" />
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

export const FracDivComicScene: React.FC<FracDivComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isLightPrint = inkMode !== 'full';
  const isBw = inkMode === 'bw_worksheet';
  const softBg = (fullColor: string) => (isLightPrint ? '#FFFFFF' : fullColor);
  const shadowInk = isLightPrint ? '#CBD5E1' : INK;

  switch (sceneType) {
    /* 00: 도감 설명서 */
    case 'fracdiv_guide': {
      const lightMode = inkMode !== 'full';
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        {
          color: "#2563EB",
          tag: "기본",
          rank: "★ N",
          desc: "같은분모·통분 (2장)"
        },
        {
          color: "#059669",
          tag: "필살",
          rank: "★★ R",
          desc: "자연수÷분수·대분수 (2장)"
        },
        {
          color: "#D97706",
          tag: "핵심",
          rank: "★★★ SR",
          desc: "덜어내기·역수·크기 (3장)"
        },
        {
          color: "#EA580C",
          tag: "함정·도전",
          rank: "★★★ SR",
          desc: "함정3·도전2 (5장)"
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
          <rect x="0" y="0" width="240" height="230" fill={lightMode ? '#FFFFFF' : '#FEF9C3'} />

          {/* Header with Exact Bible Mini Mascot Jollaman */}
          <g transform="translate(28, 28) scale(0.76)">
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

          <text x="138" y="24" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>
            J-man 포카 도감!
          </text>
          <text x="138" y="41" textAnchor="middle" className="font-game" fontSize="9.8" fill="#EA580C">
            오늘도 숫자한테 당하는 J-man 모으기!
          </text>

          {/* 1. Order bar */}
          <rect x="13" y="55" width="220" height="30" rx="3" fill={guideShadow} />
          <rect x="10" y="52" width="220" height="30" rx="3" fill={lightMode ? '#FFFFFF' : '#FDE047'} stroke={INK} strokeWidth="2.4" />
          <text x="120" y="71" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            1.분자÷ → 2.×뒤집기 → 3.대분수 → 4.보스
          </text>

          {/* 2. Role & Rarity Table */}
          <rect x="13" y="95" width="220" height="126" rx="3" fill={guideShadow} />
          <rect x="10" y="92" width="220" height="126" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
          <text x="20" y="109" className="font-game" fontSize="10.5" fill={INK}>
            역할 &amp; 희귀도 피라미드 (표지 1 + 14장)
          </text>
          {legend.map((row, idx) => {
            const ry = 127 + idx * 20;
            return (
              <g key={row.tag}>
                <rect x="16" y={ry - 7.5} width="9" height="9" rx="1" fill={row.color} stroke={INK} strokeWidth="1.4" />
                <text x="29" y={ry} className="font-game" fontSize="8.8" fill={row.color}>
                  {row.tag}
                </text>
                <text x="76" y={ry} className="font-mono-num font-bold" fontSize="7.4" fill={INK}>
                  {row.rank}
                </text>
                <text x="129" y={ry} className="font-body font-bold" fontSize="8.2" fill="#334155">
                  {row.desc}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    /* 01: [선수학습] (자연수) ÷ (자연수) = (앞/뒤) 분수! */
    case 'fracdiv_nat_to_frac': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill={isBw ? INK : '#1D4ED8'}>
            피자 3판을 4명이 나누면?
          </text>

          {/* 3 pizza circles cut in 4 slices each */}
          {[42, 86, 130].map((px) => (
            <g key={px} transform={`translate(${px}, 54)`}>
              <circle cx="0" cy="0" r="16" fill={isBw ? '#FFFFFF' : '#FEF3C7'} stroke={INK} strokeWidth="2" />
              <path d="M 0 -16 L 0 0 L 16 0 A 16 16 0 0 0 0 -16 Z" fill={isBw ? '#CBD5E1' : '#FDBA74'} />
              <line x1="-16" y1="0" x2="16" y2="0" stroke={INK} strokeWidth="1.3" />
              <line x1="0" y1="-16" x2="0" y2="16" stroke={INK} strokeWidth="1.3" />
            </g>
          ))}
          <text x="184" y="51" textAnchor="middle" className="font-game" fontSize="11" fill={isBw ? INK : '#EA580C'}>
            1조각씩 3개!
          </text>
          <text x="184" y="66" textAnchor="middle" className="font-game" fontSize="11" fill={isBw ? INK : '#047857'}>
            = 4분의 3판!
          </text>

          <line x1="12" y1="80" x2="228" y2="80" stroke={isBw ? INK : '#93C5FD'} strokeWidth="1.6" strokeDasharray="4 3" />

          {/* J-man cheering 3 jumping up */}
          <Stickman x={28} y={144} scale={0.66} pose="happy" armL={[-12, 18]} armR={[16, 4]} bwMode={isBw} />

          {/* Big equation: 3 ÷ 4 = 3/4 with jump arrows */}
          <text x="64" y="144" textAnchor="middle" className="font-game" fontSize="30" fill={isBw ? INK : '#EA580C'}>
            3
          </text>
          <text x="92" y="141" textAnchor="middle" className="font-game" fontSize="22" fill={INK}>
            ÷
          </text>
          <text x="120" y="144" textAnchor="middle" className="font-game" fontSize="30" fill={isBw ? INK : '#1D4ED8'}>
            4
          </text>
          <text x="150" y="141" textAnchor="middle" className="font-game" fontSize="22" fill={INK}>
            =
          </text>
          <Frac x={190} y={134} num={3} den={4} scale={1.38} barWidth={26} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} />

          {/* Orange arc from 3 to top numerator */}
          <path d="M 66 112 Q 120 82 170 108" fill="none" stroke={isBw ? INK : '#EA580C'} strokeWidth="2.2" strokeLinecap="round" />
          <polygon points="167,103 174,109 165,112" fill={isBw ? INK : '#EA580C'} />
          <text x="122" y="96" textAnchor="middle" className="font-game" fontSize="9.8" fill={isBw ? INK : '#EA580C'}>
            앞 수는 위로 쏙!
          </text>

          {/* Blue arc from 4 to bottom denominator */}
          <path d="M 122 152 Q 148 176 174 156" fill="none" stroke={isBw ? INK : '#1D4ED8'} strokeWidth="2.2" strokeLinecap="round" />
          <polygon points="170,153 178,153 174,161" fill={isBw ? INK : '#1D4ED8'} />
          <text x="148" y="180" textAnchor="middle" className="font-game" fontSize="9.8" fill={isBw ? INK : '#1D4ED8'}>
            ÷ 뒤는 아래로!
          </text>

          <line x1="0" y1="190" x2="240" y2="190" stroke={INK} strokeWidth="2" />
          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.8" fill={INK}>
            앞(분자) ÷ 뒤(분모) 공식 1초 컷!
          </text>
        </svg>
      );
    }

    /* 02: [선수학습] (분수) ÷ (자연수) 2가지 방법 */
    case 'fracdiv_frac_div_nat': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />

          {/* Top case: divisible numerator */}
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="11.8" fill={isBw ? INK : '#059669'}>
            ① 분자 나눠떨어지면 분자만 ÷!
          </text>
          <Stickman x={30} y={50} scale={0.64} pose="happy" armL={[-12, 20]} armR={[17, 6]} bwMode={isBw} />
          <Frac x={68} y={58} num={6} den={7} scale={0.96} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} />
          <text x="98" y="63" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>÷ 2 =</text>
          <Frac x={144} y={58} num="6÷2" den={7} scale={0.94} barWidth={34} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} />
          <text x="176" y="63" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>=</text>
          <circle cx="206" cy="58" r="17" fill={isBw ? '#FFFFFF' : '#D1FAE5'} stroke={isBw ? INK : '#059669'} strokeWidth="2.2" />
          <Frac x={206} y={58} num={3} den={7} scale={0.98} numColor={isBw ? INK : '#059669'} denColor={isBw ? INK : '#059669'} />

          <line x1="12" y1="94" x2="228" y2="94" stroke={isBw ? INK : '#10B981'} strokeWidth="1.6" strokeDasharray="4 3" />

          {/* Bottom case: not divisible -> multiply 1/whole */}
          <text x="148" y="112" textAnchor="middle" className="font-game" fontSize="11.2" fill={isBw ? INK : '#2563EB'}>
            ② 안 나눠지면 × (1 / 자연수)!
          </text>
          <SpeechBubble x={8} y={102} w={74} h={28} tailX={34} tailY={138} shadowColor={shadowInk}>
            <text x="45" y="120" textAnchor="middle" className="font-game" fontSize="9.4" fill={isBw ? INK : '#2563EB'}>
              ÷2 → ×1/2!
            </text>
          </SpeechBubble>
          <Stickman x={30} y={146} scale={0.62} pose="hero" armL={[-12, 20]} armR={[18, 4]} bwMode={isBw} />

          <Frac x={74} y={154} num={3} den={4} scale={0.94} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} />
          <text x="98" y="159" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#DC2626'}>
            ÷2
          </text>
          <text x="117" y="159" textAnchor="middle" className="font-game" fontSize="14" fill={isBw ? INK : '#2563EB'}>
            →
          </text>
          <Frac x={138} y={154} num={3} den={4} scale={0.92} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} />
          <text x="155" y="159" textAnchor="middle" className="font-game" fontSize="13" fill={isBw ? INK : '#2563EB'}>
            ×
          </text>
          <Frac x={172} y={154} num={1} den={2} scale={0.92} numColor={isBw ? INK : '#2563EB'} denColor={isBw ? INK : '#2563EB'} />
          <text x="189" y="159" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            =
          </text>
          <circle cx="214" cy="154" r="17" fill={isBw ? '#FFFFFF' : '#DBEAFE'} stroke={isBw ? INK : '#2563EB'} strokeWidth="2.2" />
          <Frac x={214} y={154} num={3} den={8} scale={0.98} numColor={isBw ? INK : '#1D4ED8'} denColor={isBw ? INK : '#1D4ED8'} />

          <line x1="0" y1="190" x2="240" y2="190" stroke={INK} strokeWidth="2" />
          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.8" fill={isBw ? INK : '#047857'}>
            분모끼리 곱해 조각을 더 작게 나누기!
          </text>
        </svg>
      );
    }

    /* 03: [함정] ÷ 자연수를 분자에 곱하면 땡! */
    case 'fracdiv_div_nat_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF7ED')} />

          <text x="120" y="25" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#DC2626'}>
            함정! <tspan fill={INK}>3/5 ÷ 2 = ?</tspan>
          </text>
          <line x1="120" y1="38" x2="120" y2="180" stroke="#CBD5E1" strokeWidth="1.8" strokeDasharray="4 3" />

          {/* Left: Electrocuted skeleton J-man */}
          <SpeechBubble x={8} y={36} w={104} h={30} tailX={44} tailY={74} shadowColor={shadowInk}>
            <text x="60" y="55" textAnchor="middle" className="font-game" fontSize="9.4" fill={isBw ? INK : '#DC2626'}>
              분자에 ×2 했다가 찌릿ㅠ
            </text>
          </SpeechBubble>
          <SkeletonJMan x={36} y={108} scale={0.7} bwMode={isBw} />
          <Frac x={90} y={104} num={6} den={5} scale={1.04} numColor={isBw ? INK : '#DC2626'} denColor={isBw ? INK : '#DC2626'} />
          <line x1="72" y1="84" x2="108" y2="126" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.8" strokeLinecap="round" />
          <text x="60" y="172" textAnchor="middle" className="font-game" fontSize="10" fill={isBw ? INK : '#DC2626'}>
            분자에 ×2 땡 ❌
          </text>

          {/* Right: Cool J-man multiplying denominator */}
          <SpeechBubble x={128} y={36} w={104} h={30} tailX={166} tailY={74} shadowColor={shadowInk}>
            <text x="180" y="55" textAnchor="middle" className="font-game" fontSize="9.6" fill={isBw ? INK : '#059669'}>
              분모(아래)에 ×2!
            </text>
          </SpeechBubble>
          <Stickman x={148} y={106} scale={0.68} pose="sunglasses" armL={[-13, 24]} armR={[18, 8]} bwMode={isBw} />
          <Frac x={200} y={96} num={3} den="5×2" scale={0.94} barWidth={32} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#059669'} />
          <circle cx="200" cy="140" r="16" fill={isBw ? '#FFFFFF' : '#D1FAE5'} stroke={isBw ? INK : '#059669'} strokeWidth="2.2" />
          <Frac x={200} y={140} num={3} den={10} scale={0.92} numColor={isBw ? INK : '#059669'} denColor={isBw ? INK : '#059669'} />
          <text x="180" y="172" textAnchor="middle" className="font-game" fontSize="10.2" fill={isBw ? INK : '#047857'}>
            정답 3/10 ⭕
          </text>

          <line x1="0" y1="186" x2="240" y2="186" stroke={INK} strokeWidth="2" strokeDasharray="4 3" />
          <text x="120" y="212" textAnchor="middle" className="font-game" fontSize="11.6" fill={isBw ? INK : '#B45309'}>
            피자 나눴는데 커지면 이상해! 분모에 곱해!
          </text>
        </svg>
      );
    }

    /* 04: [핵심] 분수 나눗셈의 뜻 = 몇 번 덜어내나! */
    case 'fracdiv_meaning_contain': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF9C3')} />

          {/* Top question ribbon */}
          <rect x="13" y="12" width="216" height="40" rx="8" fill={shadowInk} />
          <rect x="10" y="9" width="216" height="40" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <Frac x={36} y={29} num={6} den={7} scale={0.86} barWidth={20} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} />
          <text x="58" y="34" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>÷</text>
          <Frac x={78} y={29} num={2} den={7} scale={0.86} barWidth={20} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} />
          <text x="155" y="34" textAnchor="middle" className="font-game" fontSize="11.6" fill={isBw ? INK : '#B45309'}>
            = 2칸씩 몇 번 덜어낼까?
          </text>

          {/* 7-part scoop bar card */}
          <rect x="13" y="61" width="216" height="64" rx="8" fill={shadowInk} />
          <rect x="10" y="58" width="216" height="64" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <g transform="translate(20, 66)">
            {Array.from({ length: 7 }, (_, i) => {
              const fill = isBw
                ? i < 2 ? '#CBD5E1' : i < 4 ? '#E2E8F0' : i < 6 ? '#94A3B8' : '#FFFFFF'
                : i < 2 ? '#FDE047' : i < 4 ? '#FDBA74' : i < 6 ? '#93C5FD' : '#F1F5F9';
              return (
                <rect
                  key={i}
                  x={i * 28}
                  y="0"
                  width="28"
                  height="26"
                  fill={isLightPrint && i >= 6 ? '#FFFFFF' : fill}
                  stroke={INK}
                  strokeWidth="1.9"
                />
              );
            })}
            {[0, 1, 2].map((idx) => {
              const bx = idx * 56;
              return (
                <g key={idx}>
                  <path
                    d={`M ${bx + 2} 31 L ${bx + 2} 37 L ${bx + 54} 37 L ${bx + 54} 31`}
                    fill="none"
                    stroke={isBw ? INK : '#EA580C'}
                    strokeWidth="2.2"
                  />
                  <text x={bx + 28} y="50" textAnchor="middle" className="font-game" fontSize="10.8" fill={isBw ? INK : '#EA580C'}>
                    {idx + 1}번!
                  </text>
                </g>
              );
            })}
          </g>

          {/* Giant happy J-man + result podium */}
          <Stickman x={34} y={146} scale={0.82} pose="happy" armL={[-13, 20]} armR={[20, 4]} bwMode={isBw} />
          <rect x="65" y="136" width="164" height="50" rx="8" fill={shadowInk} />
          <rect x="62" y="133" width="164" height="50" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="144" y="154" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#047857'}>
            6조각 ÷ 2조각 = 딱 3번!
          </text>
          <text x="144" y="173" textAnchor="middle" className="font-game" fontSize="10.2" fill={isBw ? INK : '#EA580C'}>
            1/7 크기가 같아 6 ÷ 2 = 3!
          </text>

          <rect x="10" y="198" width="220" height="24" rx="12" fill={isLightPrint ? '#FFFFFF' : '#D97706'} stroke={INK} strokeWidth="2" />
          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.2" fill={isLightPrint ? INK : '#FFFFFF'}>
            분모 같으면 몇 번 들어있나 = 분자 ÷ 분자!
          </text>
        </svg>
      );
    }

    /* 05: 분모가 같은 (분수) ÷ (분수) */
    case 'fracdiv_same_denom': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />

          {/* Top eraser action card */}
          <rect x="13" y="14" width="216" height="92" rx="8" fill={shadowInk} />
          <rect x="10" y="11" width="216" height="92" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.5" />
          <text x="120" y="28" textAnchor="middle" className="font-game" fontSize="11.4" fill={isBw ? INK : '#1D4ED8'}>
            분모 8 지우개로 쓱싹!
          </text>
          <Stickman x={34} y={56} scale={0.74} pose="sunglasses" armL={[-13, 22]} armR={[24, 14]} bwMode={isBw} />
          <rect x="52" y="61" width="22" height="11" rx="2" fill={isBw ? '#E2E8F0' : '#FDE047'} stroke={INK} strokeWidth="1.9" />

          <Frac x={96} y={66} num={5} den={8} scale={1.14} crossDenColor={isBw ? INK : '#94A3B8'} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} />
          <text x="122" y="71" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>÷</text>
          <Frac x={148} y={66} num={3} den={8} scale={1.14} crossDenColor={isBw ? INK : '#94A3B8'} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} />
          <text x="172" y="71" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>=</text>
          <text x="200" y="72" textAnchor="middle" className="font-game" fontSize="18.5" fill={isBw ? INK : '#EA580C'}>
            5÷3
          </text>

          {/* Bottom result podium */}
          <rect x="13" y="121" width="216" height="66" rx="8" fill={shadowInk} />
          <rect x="10" y="118" width="216" height="66" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.5" />
          <text x="48" y="157" textAnchor="middle" className="font-game" fontSize="18" fill={isBw ? INK : '#EA580C'}>
            5 ÷ 3
          </text>
          <text x="82" y="156" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>=</text>
          <Frac x={112} y={151} num={5} den={3} scale={1.12} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} />
          <text x="144" y="156" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>=</text>
          <circle cx="188" cy="151" r="24" fill={isBw ? '#FFFFFF' : '#D1FAE5'} stroke={isBw ? INK : '#059669'} strokeWidth="2.5" />
          <Frac x={192} y={151} whole={1} num={2} den={3} scale={1.06} barWidth={20} numColor={isBw ? INK : '#059669'} denColor={isBw ? INK : '#059669'} wholeColor={isBw ? INK : '#059669'} />

          <rect x="10" y="198" width="220" height="24" rx="12" fill={isLightPrint ? '#FFFFFF' : '#2563EB'} stroke={INK} strokeWidth="2" />
          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.2" fill={isLightPrint ? INK : '#FFFFFF'}>
            분모 같으면 분자 ÷ 분자 = 1과 2/3!
          </text>
        </svg>
      );
    }

    /* 06: 분모가 다르면 통분해서 분자÷분자! */
    case 'fracdiv_diff_denom_common': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />

          {/* Step 1: common denominator card */}
          <rect x="13" y="14" width="216" height="66" rx="8" fill={shadowInk} />
          <rect x="10" y="11" width="216" height="66" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <Frac x={38} y={44} num={3} den={4} scale={1.0} barWidth={22} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} />
          <text x="62" y="49" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>÷</text>
          <Frac x={86} y={44} num={2} den={5} scale={1.0} barWidth={22} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} />
          <text x="142" y="38" textAnchor="middle" className="font-game" fontSize="10" fill={isBw ? INK : '#DC2626'}>
            조각 크기 다름!
          </text>
          <text x="142" y="56" textAnchor="middle" className="font-game" fontSize="10.6" fill={isBw ? INK : '#2563EB'}>
            ▼ 분모 20 통분!
          </text>
          <Stickman x={200} y={36} scale={0.66} pose="hero" armL={[-19, 10]} armR={[13, 22]} bwMode={isBw} />

          {/* Step 2: giant calculation podium */}
          <rect x="13" y="92" width="216" height="94" rx="8" fill={shadowInk} />
          <rect x="10" y="89" width="216" height="94" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.5" />
          <Frac x={38} y={118} num={15} den={20} scale={0.96} barWidth={26} crossDenColor={isBw ? INK : '#94A3B8'} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#2563EB'} />
          <text x="64" y="123" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>÷</text>
          <Frac x={90} y={118} num={8} den={20} scale={0.96} barWidth={26} crossDenColor={isBw ? INK : '#94A3B8'} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#2563EB'} />
          <text x="118" y="123" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>=</text>
          <text x="150" y="124" textAnchor="middle" className="font-game" fontSize="15.5" fill={isBw ? INK : '#EA580C'}>
            15÷8
          </text>
          <text x="180" y="123" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>=</text>
          <Frac x={204} y={118} num={15} den={8} scale={0.96} barWidth={24} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} />

          <Stickman x={48} y={144} scale={0.62} pose="happy" armL={[-12, 20]} armR={[18, 6]} bwMode={isBw} />
          <text x="112" y="164" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            = 대분수
          </text>
          <circle cx="178" cy="158" r="21" fill={isBw ? '#FFFFFF' : '#D1FAE5'} stroke={isBw ? INK : '#059669'} strokeWidth="2.3" />
          <Frac x={182} y={158} whole={1} num={7} den={8} scale={0.94} barWidth={18} numColor={isBw ? INK : '#059669'} denColor={isBw ? INK : '#059669'} wholeColor={isBw ? INK : '#059669'} />

          <rect x="10" y="198" width="220" height="24" rx="12" fill={isLightPrint ? '#FFFFFF' : '#2563EB'} stroke={INK} strokeWidth="2" />
          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.2" fill={isLightPrint ? INK : '#FFFFFF'}>
            통분해 조각 맞추면 무조건 분자 ÷ 분자!
          </text>
        </svg>
      );
    }

    /* 07: ‘÷ 분수’ = ‘× 뒤집기’ 원리 완전 해부! — DARK NAVY SPOTLIGHT BREAK */
    case 'fracdiv_why_reciprocal': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={isLightPrint ? '#FFFFFF' : '#0F172A'} />
          {!isLightPrint && (
            <>
              <polygon points="0,0 70,0 120,115 0,90" fill="#1E293B" opacity="0.6" />
              <polygon points="240,0 170,0 120,115 240,90" fill="#1E293B" opacity="0.6" />
            </>
          )}

          {/* White principle card */}
          <rect x="13" y="14" width="134" height="92" rx="8" fill={isLightPrint ? '#CBD5E1' : '#FACC15'} />
          <rect x="10" y="11" width="134" height="92" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="77" y="28" textAnchor="middle" className="font-game" fontSize="11" fill={isBw ? INK : '#B45309'}>
            ÷ 2/5 의 진짜 뜻?
          </text>
          <text x="20" y="51" className="font-game" fontSize="10.2" fill={isBw ? INK : '#DC2626'}>
            ① 2등분 (÷2) → ×
          </text>
          <Frac x={122} y={46} num={1} den={2} scale={0.76} barWidth={18} numColor={INK} denColor={isBw ? INK : '#DC2626'} />
          <text x="20" y="75" className="font-game" fontSize="10.2" fill={isBw ? INK : '#059669'}>
            ② 5배 불리기 → ×5
          </text>
          <text x="77" y="95" textAnchor="middle" className="font-game" fontSize="10.4" fill={isBw ? INK : '#EA580C'}>
            합치면 한 방에 × 5/2 !
          </text>

          {/* Somersaulting J-man */}
          <text x="192" y="28" textAnchor="middle" className="font-game" fontSize="10.4" fill={isLightPrint ? INK : '#FDE047'}>
            공중제비 뒤집기!
          </text>
          <g transform="translate(194, 70)">
            <circle cx="0" cy="0" r="26" fill={isLightPrint ? '#FFFFFF' : '#1E293B'} stroke={isLightPrint ? INK : '#FACC15'} strokeWidth="2.4" strokeDasharray="4 3" />
            <Stickman x={0} y={8} scale={0.62} rotate={180} pose="happy" armL={[-13, 18]} armR={[13, 18]} strokeColor={isLightPrint ? INK : '#FFFFFF'} bwMode={isBw} />
          </g>

          {/* White arcade flip formula podium */}
          <rect x="13" y="121" width="216" height="66" rx="8" fill={isLightPrint ? '#CBD5E1' : '#FACC15'} />
          <rect x="10" y="118" width="216" height="66" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
          <Frac x={34} y={154} num={3} den={4} scale={1.06} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} />
          <text x="58" y="159" textAnchor="middle" className="font-game" fontSize="15" fill={isBw ? INK : '#DC2626'}>÷</text>
          <Frac x={84} y={154} num={2} den={5} scale={1.06} numColor={isBw ? INK : '#DC2626'} denColor={isBw ? INK : '#059669'} />

          <path d="M 88 131 Q 140 112 194 131" fill="none" stroke={isBw ? INK : '#EA580C'} strokeWidth="2.2" strokeDasharray="3 2" />
          <polygon points="190,126 198,132 189,135" fill={isBw ? INK : '#EA580C'} />

          <text x="114" y="159" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>=</text>
          <Frac x={142} y={154} num={3} den={4} scale={1.06} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} />
          <text x="168" y="159" textAnchor="middle" className="font-game" fontSize="15" fill={isBw ? INK : '#059669'}>×</text>
          <Frac x={198} y={154} num={5} den={2} scale={1.16} numColor={isBw ? INK : '#059669'} denColor={isBw ? INK : '#DC2626'} />

          <rect x="10" y="198" width="220" height="24" rx="12" fill={isLightPrint ? '#FFFFFF' : '#FACC15'} stroke={INK} strokeWidth="2" />
          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.2" fill={INK}>
            ÷2하고 ×5 = 한 방에 뒤집어 × 5/2!
          </text>
        </svg>
      );
    }

    /* 08: (자연수) ÷ (분수) 계산법 */
    case 'fracdiv_whole_div_frac': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />

          {/* Top arcade cancel podium */}
          <rect x="13" y="15" width="216" height="98" rx="8" fill={shadowInk} />
          <rect x="10" y="12" width="216" height="98" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.5" />
          <text x="36" y="31" textAnchor="middle" className="font-game" fontSize="9.4" fill={isBw ? INK : '#059669'}>
            1초 컷!
          </text>
          <Stickman x={34} y={58} scale={0.72} pose="sunglasses" armL={[-13, 22]} armR={[18, 6]} bwMode={isBw} />

          <text x="72" y="70" textAnchor="middle" className="font-game" fontSize="20" fill={INK}>6</text>
          <text x="89" y="69" textAnchor="middle" className="font-game" fontSize="14.5" fill={isBw ? INK : '#DC2626'}>÷</text>
          <Frac x={108} y={64} num={3} den={4} scale={0.96} barWidth={20} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} />
          <text x="128" y="69" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>=</text>

          <text x="145" y="70" textAnchor="middle" className="font-game" fontSize="20" fill={INK}>6</text>
          <line x1="138" y1="70" x2="152" y2="54" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.2" strokeLinecap="round" />
          <CancelCircle x={145} y={36} val={2} color="#DC2626" bwMode={isBw} />

          <text x="160" y="69" textAnchor="middle" className="font-game" fontSize="14" fill={isBw ? INK : '#059669'}>×</text>
          <Frac x={178} y={64} num={4} den={3} scale={0.96} barWidth={20} numColor={isBw ? INK : '#059669'} denColor={isBw ? INK : '#DC2626'} crossDenColor={isBw ? INK : '#DC2626'} />
          <CancelCircle x={178} y={94} val={1} color="#DC2626" bwMode={isBw} />

          <text x="195" y="69" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>=</text>
          <circle cx="212" cy="64" r="14" fill={isBw ? '#FFFFFF' : '#D1FAE5'} stroke={isBw ? INK : '#059669'} strokeWidth="2.3" />
          <text x="212" y="70" textAnchor="middle" className="font-game" fontSize="18" fill={isBw ? INK : '#047857'}>8</text>

          {/* Bottom confirmation card */}
          <rect x="13" y="125" width="216" height="60" rx="8" fill={shadowInk} />
          <rect x="10" y="122" width="216" height="60" rx="8" fill={isLightPrint ? '#FFFFFF' : '#D1FAE5'} stroke={isBw ? INK : '#059669'} strokeWidth="2.2" />
          <text x="120" y="139" textAnchor="middle" className="font-game" fontSize="10.2" fill={isBw ? INK : '#047857'}>
            통분으로 확인해도 똑같이 8!
          </text>
          <Frac x={48} y={162} num={24} den={4} scale={0.9} barWidth={24} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} />
          <text x="74" y="167" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>÷</text>
          <Frac x={96} y={162} num={3} den={4} scale={0.9} barWidth={20} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} />
          <text x="160" y="167" textAnchor="middle" className="font-game" fontSize="15.5" fill={isBw ? INK : '#047857'}>
            = 24 ÷ 3 = 8!
          </text>

          <rect x="10" y="198" width="220" height="24" rx="12" fill={isLightPrint ? '#FFFFFF' : '#059669'} stroke={INK} strokeWidth="2" />
          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.2" fill={isLightPrint ? INK : '#FFFFFF'}>
            자연수는 분자 자리! 뒤집고 X약분 = 8!
          </text>
        </svg>
      );
    }

    /* 09: [함정] 앞 수까지 뒤집으면 대참사! */
    case 'fracdiv_flip_front_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF1F2')} />
          <rect x="0" y="0" width="240" height="10" fill={isBw ? '#CBD5E1' : '#FACC15'} />
          {[0, 24, 48, 72, 96, 120, 144, 168, 192, 216].map((sx) => (
            <polygon key={sx} points={`${sx},10 ${sx + 12},10 ${sx + 18},0 ${sx + 6},0`} fill={isBw ? INK : '#DC2626'} />
          ))}

          <text x="120" y="31" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#DC2626'}>
            함정! <tspan fill={INK}>3/4 ÷ 2/5 = ?</tspan>
          </text>

          {/* Left disaster card */}
          <rect x="11" y="45" width="104" height="142" rx="8" fill={shadowInk} />
          <rect x="8" y="42" width="104" height="142" rx="8" fill={isLightPrint ? '#FFFFFF' : '#FFE4E6'} stroke={isBw ? INK : '#DC2626'} strokeWidth="2.4" />
          <text x="60" y="59" textAnchor="middle" className="font-game" fontSize="9.4" fill={isBw ? INK : '#DC2626'}>
            앞 수까지 뒤집었다ㅠ
          </text>
          <Frac x={40} y={96} num={4} den={3} scale={0.96} barWidth={22} numColor={isBw ? INK : '#DC2626'} denColor={isBw ? INK : '#DC2626'} />
          <text x="60" y="101" textAnchor="middle" className="font-game" fontSize="13" fill={isBw ? INK : '#DC2626'}>×</text>
          <Frac x={80} y={96} num={5} den={2} scale={0.96} barWidth={22} numColor={isBw ? INK : '#DC2626'} denColor={isBw ? INK : '#DC2626'} />
          <line x1="24" y1="78" x2="96" y2="114" stroke={isBw ? INK : '#DC2626'} strokeWidth="3" strokeLinecap="round" />
          <OrzJMan x={60} y={145} scale={0.92} bwMode={isBw} />
          <text x="60" y="176" textAnchor="middle" className="font-game" fontSize="10" fill={isBw ? INK : '#DC2626'}>
            둘 다 뒤집기 ❌
          </text>

          {/* Right winner card */}
          <rect x="131" y="45" width="104" height="142" rx="8" fill={shadowInk} />
          <rect x="128" y="42" width="104" height="142" rx="8" fill={isLightPrint ? '#FFFFFF' : '#DCFCE7'} stroke={isBw ? INK : '#059669'} strokeWidth="2.4" />
          <text x="180" y="59" textAnchor="middle" className="font-game" fontSize="9.4" fill={isBw ? INK : '#047857'}>
            ÷ 뒤의 수만 물구나무!
          </text>
          <Frac x={152} y={92} num={3} den={4} scale={0.98} barWidth={22} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} />
          <text x="178" y="97" textAnchor="middle" className="font-game" fontSize="14.5" fill={isBw ? INK : '#059669'}>×</text>
          <Frac x={204} y={92} num={5} den={2} scale={0.98} barWidth={22} numColor={isBw ? INK : '#059669'} denColor={isBw ? INK : '#DC2626'} />

          <Stickman x={152} y={130} scale={0.56} pose="sunglasses" bwMode={isBw} />
          <Stickman x={204} y={144} scale={0.56} rotate={180} pose="panic" bwMode={isBw} />
          <text x="180" y="176" textAnchor="middle" className="font-game" fontSize="10" fill={isBw ? INK : '#047857'}>
            앞 고정 × 뒤 뒤집 ⭕
          </text>

          <rect x="10" y="198" width="220" height="24" rx="12" fill={isLightPrint ? '#FFFFFF' : '#DC2626'} stroke={INK} strokeWidth="2" />
          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.2" fill={isLightPrint ? INK : '#FFFFFF'}>
            앞 수는 꼼짝 마! ÷ 뒤 분수만 뒤집어!
          </text>
        </svg>
      );
    }

    /* 10: [함정] 나눗셈 상태에서 성급하게 약분 금지! */
    case 'fracdiv_cancel_after_flip': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF1F2')} />
          <rect x="0" y="0" width="240" height="10" fill={isBw ? '#CBD5E1' : '#FACC15'} />
          {[0, 24, 48, 72, 96, 120, 144, 168, 192, 216].map((sx) => (
            <polygon key={sx} points={`${sx},10 ${sx + 12},10 ${sx + 18},0 ${sx + 6},0`} fill={isBw ? INK : '#DC2626'} />
          ))}

          <text x="120" y="31" textAnchor="middle" className="font-game" fontSize="12.8" fill={isBw ? INK : '#DC2626'}>
            ÷ 살아있을 땐 약분 절대 금지!
          </text>

          {/* Left disaster card */}
          <rect x="11" y="45" width="104" height="142" rx="8" fill={shadowInk} />
          <rect x="8" y="42" width="104" height="142" rx="8" fill={isLightPrint ? '#FFFFFF' : '#FFE4E6'} stroke={isBw ? INK : '#DC2626'} strokeWidth="2.4" />
          <text x="60" y="59" textAnchor="middle" className="font-game" fontSize="9.2" fill={isBw ? INK : '#DC2626'}>
            ÷에서 약분했다 찌릿!
          </text>
          <SkeletonJMan x={34} y={108} scale={0.72} bwMode={isBw} />
          <Frac x={68} y={104} num={3} den={8} scale={0.86} barWidth={20} numColor={isBw ? INK : '#DC2626'} denColor={isBw ? INK : '#DC2626'} />
          <text x="84" y="109" textAnchor="middle" className="font-game" fontSize="13" fill={isBw ? INK : '#DC2626'}>÷</text>
          <Frac x={100} y={104} num={3} den={4} scale={0.86} barWidth={20} numColor={isBw ? INK : '#DC2626'} denColor={isBw ? INK : '#DC2626'} />
          <line x1="56" y1="88" x2="110" y2="122" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.8" strokeLinecap="round" />
          <text x="60" y="176" textAnchor="middle" className="font-game" fontSize="10" fill={isBw ? INK : '#DC2626'}>
            ÷ 상태 약분 ❌
          </text>

          {/* Right winner card */}
          <rect x="131" y="45" width="104" height="142" rx="8" fill={shadowInk} />
          <rect x="128" y="42" width="104" height="142" rx="8" fill={isLightPrint ? '#FFFFFF' : '#DCFCE7'} stroke={isBw ? INK : '#059669'} strokeWidth="2.4" />
          <text x="180" y="59" textAnchor="middle" className="font-game" fontSize="9.2" fill={isBw ? INK : '#047857'}>
            × 4/3 변신 후 X약분!
          </text>
          <Frac x={158} y={98} num={3} den={8} scale={0.9} barWidth={20} crossNumColor={isBw ? INK : '#DC2626'} crossDenColor={isBw ? INK : '#2563EB'} />
          <text x="180" y="103" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#059669'}>×</text>
          <Frac x={202} y={98} num={4} den={3} scale={0.9} barWidth={20} crossNumColor={isBw ? INK : '#2563EB'} crossDenColor={isBw ? INK : '#DC2626'} />
          <CancelCircle x={158} y={76} val={1} color="#DC2626" bwMode={isBw} />
          <CancelCircle x={202} y={120} val={1} color="#DC2626" bwMode={isBw} />
          <CancelCircle x={158} y={120} val={2} color="#2563EB" bwMode={isBw} />
          <CancelCircle x={202} y={76} val={1} color="#2563EB" bwMode={isBw} />

          <Stickman x={148} y={136} scale={0.44} pose="sunglasses" bwMode={isBw} />
          <text x="170" y="152" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>=</text>
          <circle cx="200" cy="148" r="15" fill="#FFFFFF" stroke={isBw ? INK : '#059669'} strokeWidth="2.2" />
          <Frac x={200} y={148} num={1} den={2} scale={0.94} numColor={isBw ? INK : '#059669'} denColor={isBw ? INK : '#059669'} />
          <text x="180" y="176" textAnchor="middle" className="font-game" fontSize="10" fill={isBw ? INK : '#047857'}>
            × 변신 후 약분 ⭕
          </text>

          <rect x="10" y="198" width="220" height="24" rx="12" fill={isLightPrint ? '#FFFFFF' : '#DC2626'} stroke={INK} strokeWidth="2" />
          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.2" fill={isLightPrint ? INK : '#FFFFFF'}>
            곱하기(×) 변신 먼저 → 그다음 X약분!
          </text>
        </svg>
      );
    }

    /* 11: [함정] 대분수 나눗셈 따로 나누면 땡! */
    case 'fracdiv_mixed_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF1F2')} />
          <rect x="0" y="0" width="240" height="10" fill={isBw ? '#CBD5E1' : '#FACC15'} />
          {[0, 24, 48, 72, 96, 120, 144, 168, 192, 216].map((sx) => (
            <polygon key={sx} points={`${sx},10 ${sx + 12},10 ${sx + 18},0 ${sx + 6},0`} fill={isBw ? INK : '#DC2626'} />
          ))}

          <text x="120" y="31" textAnchor="middle" className="font-game" fontSize="12.5" fill={isBw ? INK : '#DC2626'}>
            함정! <tspan fill={INK}>2와 2/3 ÷ 1과 1/3 = ?</tspan>
          </text>

          {/* Left disaster card */}
          <rect x="11" y="45" width="104" height="142" rx="8" fill={shadowInk} />
          <rect x="8" y="42" width="104" height="142" rx="8" fill={isLightPrint ? '#FFFFFF' : '#FFE4E6'} stroke={isBw ? INK : '#DC2626'} strokeWidth="2.4" />
          <text x="60" y="59" textAnchor="middle" className="font-game" fontSize="9.2" fill={isBw ? INK : '#DC2626'}>
            쪼개 나눴다가 2와 2ㅠ
          </text>
          <text x="60" y="102" textAnchor="middle" className="font-game" fontSize="22" fill={isBw ? INK : '#DC2626'}>
            2와 2
          </text>
          <line x1="28" y1="80" x2="92" y2="112" stroke={isBw ? INK : '#DC2626'} strokeWidth="3.2" strokeLinecap="round" />
          <OrzJMan x={60} y={145} scale={0.92} bwMode={isBw} />
          <text x="60" y="176" textAnchor="middle" className="font-game" fontSize="10" fill={isBw ? INK : '#DC2626'}>
            따로 쪼개기 땡 ❌
          </text>

          {/* Right winner card */}
          <rect x="131" y="45" width="104" height="142" rx="8" fill={shadowInk} />
          <rect x="128" y="42" width="104" height="142" rx="8" fill={isLightPrint ? '#FFFFFF' : '#DCFCE7'} stroke={isBw ? INK : '#059669'} strokeWidth="2.4" />
          <text x="180" y="59" textAnchor="middle" className="font-game" fontSize="9.4" fill={isBw ? INK : '#047857'}>
            가분수로 통째 변신!
          </text>
          <Frac x={158} y={96} num={8} den={3} scale={0.94} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} />
          <text x="180" y="101" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>÷</text>
          <Frac x={202} y={96} num={4} den={3} scale={0.94} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} />
          <Stickman x={150} y={128} scale={0.58} pose="hero" bwMode={isBw} />
          <circle cx="198" cy="144" r="16" fill="#FFFFFF" stroke={isBw ? INK : '#059669'} strokeWidth="2.3" />
          <text x="198" y="151" textAnchor="middle" className="font-game" fontSize="19" fill={isBw ? INK : '#047857'}>
            2
          </text>
          <text x="180" y="176" textAnchor="middle" className="font-game" fontSize="10" fill={isBw ? INK : '#047857'}>
            8 ÷ 4 = 2 정답 ⭕
          </text>

          <rect x="10" y="198" width="220" height="24" rx="12" fill={isLightPrint ? '#FFFFFF' : '#DC2626'} stroke={INK} strokeWidth="2" />
          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.2" fill={isLightPrint ? INK : '#FFFFFF'}>
            대분수는 무조건 가분수로 합체 후 계산!
          </text>
        </svg>
      );
    }

    /* 12: 대분수의 나눗셈 3단계 마스터! */
    case 'fracdiv_mixed_steps': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF9C3')} />

          {/* Step 1 transformation ribbon card */}
          <rect x="13" y="14" width="216" height="54" rx="8" fill={shadowInk} />
          <rect x="10" y="11" width="216" height="54" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="20" y="25" className="font-game" fontSize="8.8" fill={isBw ? INK : '#EA580C'}>
            ① 가분수 변신!
          </text>
          <Frac x={44} y={42} whole={2} num={1} den={2} scale={0.8} barWidth={18} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} wholeColor={INK} />
          <text x="68" y="47" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>÷</text>
          <Frac x={96} y={42} whole={1} num={1} den={4} scale={0.8} barWidth={18} numColor={isBw ? INK : '#EA580C'} denColor={isBw ? INK : '#1D4ED8'} wholeColor={INK} />
          <text x="126" y="47" textAnchor="middle" className="font-game" fontSize="15" fill={isBw ? INK : '#2563EB'}>→</text>
          <Frac x={154} y={42} num={5} den={2} scale={0.9} barWidth={20} numColor={isBw ? INK : '#059669'} denColor={isBw ? INK : '#059669'} />
          <text x="178" y="47" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>÷</text>
          <Frac x={202} y={42} num={5} den={4} scale={0.9} barWidth={20} numColor={isBw ? INK : '#059669'} denColor={isBw ? INK : '#059669'} />

          {/* Step 2 & 3 punch arena */}
          <rect x="13" y="81" width="216" height="106" rx="8" fill={shadowInk} />
          <rect x="10" y="78" width="216" height="106" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.5" />
          <text x="42" y="96" textAnchor="middle" className="font-game" fontSize="9.2" fill={isBw ? INK : '#2563EB'}>
            ② ×4/5 뒤집!
          </text>
          <Stickman x={38} y={120} scale={0.78} pose="punch" armL={[-14, 18]} armR={[21, 14]} bwMode={isBw} />

          {/* Starburst behind giant answer 2 */}
          {!isBw && (
            <polygon
              points="204,104 209,117 223,115 214,126 225,137 211,138 208,152 200,141 188,147 192,133 182,124 196,121"
              fill="#FDE047"
              stroke="#EA580C"
              strokeWidth="1.4"
            />
          )}

          <Frac x={100} y={132} num={5} den={2} scale={1.12} crossNumColor={isBw ? INK : '#DC2626'} crossDenColor={isBw ? INK : '#2563EB'} />
          <text x="124" y="138" textAnchor="middle" className="font-game" fontSize="16" fill={isBw ? INK : '#EA580C'}>×</text>
          <Frac x={148} y={132} num={4} den={5} scale={1.12} crossNumColor={isBw ? INK : '#2563EB'} crossDenColor={isBw ? INK : '#DC2626'} />

          <line x1="92" y1="146" x2="156" y2="118" stroke={isBw ? INK : '#2563EB'} strokeWidth="2.2" />
          <CancelCircle x={92} y={162} val={1} color="#2563EB" bwMode={isBw} />
          <CancelCircle x={156} y={102} val={2} color="#2563EB" bwMode={isBw} />
          <line x1="92" y1="118" x2="156" y2="146" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.2" />
          <CancelCircle x={92} y={102} val={1} color="#DC2626" bwMode={isBw} />
          <CancelCircle x={156} y={162} val={1} color="#DC2626" bwMode={isBw} />

          <text x="174" y="138" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>=</text>
          <circle cx="204" cy="130" r="19" fill={isBw ? '#FFFFFF' : '#D1FAE5'} stroke={isBw ? INK : '#059669'} strokeWidth="2.5" />
          <text x="204" y="138" textAnchor="middle" className="font-game" fontSize="24" fill={isBw ? INK : '#059669'}>2</text>

          <rect x="10" y="198" width="220" height="24" rx="12" fill={isLightPrint ? '#FFFFFF' : '#059669'} stroke={INK} strokeWidth="2" />
          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.2" fill={isLightPrint ? INK : '#FFFFFF'}>
            ① 가분수 → ② × 뒤집기 → ③ X약분 = 2!
          </text>
        </svg>
      );
    }

    /* 13: 나누는 수 크기별 몫 어림하기! — DARK NAVY SPOTLIGHT BREAK */
    case 'fracdiv_size_compare': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={isLightPrint ? '#FFFFFF' : '#0F172A'} />
          {!isLightPrint && (
            <>
              <polygon points="0,0 70,0 120,140 0,110" fill="#1E293B" opacity="0.6" />
              <polygon points="240,0 170,0 120,140 240,110" fill="#1E293B" opacity="0.6" />
            </>
          )}

          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="12.6" fill={isLightPrint ? INK : '#FDE047'}>
            곱셈과 정반대! 진분수로 나누면 커져!
          </text>

          {/* Left: ÷ >1 (tiny panic J-man) */}
          <rect x="10" y="168" width="62" height="18" rx="4" fill={isLightPrint ? '#E2E8F0' : '#1E3A8A'} stroke={isLightPrint ? INK : '#60A5FA'} strokeWidth="1.6" />
          <text x="41" y="181" textAnchor="middle" className="font-game" fontSize="9.8" fill={isLightPrint ? INK : '#DBEAFE'}>
            &gt;1 작아짐
          </text>
          <text x="41" y="106" textAnchor="middle" className="font-game" fontSize="11.2" fill={isLightPrint ? INK : '#93C5FD'}>
            6÷3/2 = 4
          </text>
          <Stickman x={41} y={142} scale={0.52} pose="panic" sweat strokeColor={isLightPrint ? INK : '#FFFFFF'} bwMode={isBw} />

          {/* Center: ÷ 1 (normal sunglasses J-man) */}
          <rect x="89" y="168" width="62" height="18" rx="4" fill={isLightPrint ? '#E2E8F0' : '#334155'} stroke={isLightPrint ? INK : '#94A3B8'} strokeWidth="1.6" />
          <text x="120" y="181" textAnchor="middle" className="font-game" fontSize="9.8" fill={isLightPrint ? INK : '#F1F5F9'}>
            =1 그대로
          </text>
          <text x="120" y="76" textAnchor="middle" className="font-game" fontSize="11.5" fill={isLightPrint ? INK : '#E2E8F0'}>
            6÷1 = 6
          </text>
          <Stickman x={120} y={118} scale={0.86} pose="sunglasses" strokeColor={isLightPrint ? INK : '#FFFFFF'} bwMode={isBw} />

          {/* Right: ÷ <1 (GIANT hero J-man!) */}
          <rect x="166" y="168" width="66" height="18" rx="4" fill={isLightPrint ? '#FFFFFF' : '#DC2626'} stroke={isLightPrint ? INK : '#FACC15'} strokeWidth="1.8" />
          <text x="199" y="181" textAnchor="middle" className="font-game" fontSize="9.8" fill={isLightPrint ? INK : '#FEF08A'}>
            &lt;1 커짐!!
          </text>
          <text x="196" y="45" textAnchor="middle" className="font-game" fontSize="12.2" fill={isLightPrint ? INK : '#FACC15'}>
            6÷1/2 = 12
          </text>
          <Stickman x={196} y={98} scale={1.12} pose="hero" strokeColor={isLightPrint ? INK : '#FFFFFF'} bwMode={isBw} />

          <rect x="10" y="198" width="220" height="24" rx="12" fill={isLightPrint ? '#FFFFFF' : '#FACC15'} stroke={INK} strokeWidth="2" />
          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.2" fill={INK}>
            1보다 작은 진분수로 나누면 원래보다 커져!
          </text>
        </svg>
      );
    }

    /* 14: [도전] 문장제 치트키! ‘1시간·1m당’ 구하기 */
    case 'fracdiv_word_unit_rate': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />

          {/* Problem ribbon card */}
          <rect x="13" y="13" width="216" height="46" rx="8" fill={shadowInk} />
          <rect x="10" y="10" width="216" height="46" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <Frac x={30} y={33} num={2} den={3} scale={0.78} barWidth={16} numColor={isBw ? INK : '#DC2626'} denColor={isBw ? INK : '#DC2626'} />
          <text x="64" y="38" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>시간에</text>
          <Frac x={96} y={33} num={4} den={5} scale={0.78} barWidth={16} numColor={isBw ? INK : '#7C3AED'} denColor={isBw ? INK : '#7C3AED'} />
          <text x="140" y="38" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>km 갔다면,</text>
          <text x="196" y="38" textAnchor="middle" className="font-game" fontSize="11.6" fill={isBw ? INK : '#DC2626'}>
            1시간엔?
          </text>

          {/* Main cancel podium */}
          <rect x="13" y="73" width="216" height="114" rx="8" fill={shadowInk} />
          <rect x="10" y="70" width="216" height="114" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.5" />
          <text x="36" y="88" textAnchor="middle" className="font-game" fontSize="8.8" fill={isBw ? INK : '#6D28D9'}>
            시간이 ÷뒤!
          </text>
          <Stickman x={34} y={114} scale={0.72} pose="headband" armL={[-12, 20]} armR={[19, 6]} bwMode={isBw} />

          <Frac x={74} y={116} num={4} den={5} scale={0.96} barWidth={20} numColor={isBw ? INK : '#7C3AED'} denColor={isBw ? INK : '#7C3AED'} />
          <text x="95" y="121" textAnchor="middle" className="font-game" fontSize="14" fill={isBw ? INK : '#DC2626'}>÷</text>
          <Frac x={116} y={116} num={2} den={3} scale={0.96} barWidth={20} numColor={isBw ? INK : '#DC2626'} denColor={isBw ? INK : '#DC2626'} />
          <text x="138" y="121" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>=</text>

          <Frac x={160} y={116} num={4} den={5} scale={0.94} barWidth={20} crossNumColor={isBw ? INK : '#DC2626'} numColor={isBw ? INK : '#7C3AED'} denColor={isBw ? INK : '#7C3AED'} />
          <text x="181" y="121" textAnchor="middle" className="font-game" fontSize="14" fill={isBw ? INK : '#059669'}>×</text>
          <Frac x={202} y={116} num={3} den={2} scale={0.94} barWidth={20} crossDenColor={isBw ? INK : '#DC2626'} numColor={isBw ? INK : '#059669'} denColor={isBw ? INK : '#DC2626'} />
          <CancelCircle x={160} y={92} val={2} color="#DC2626" bwMode={isBw} />
          <CancelCircle x={202} y={140} val={1} color="#DC2626" bwMode={isBw} />

          <text x="108" y="164" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            = 6/5 =
          </text>
          <circle cx="164" cy="159" r="20" fill={isBw ? '#FFFFFF' : '#D1FAE5'} stroke={isBw ? INK : '#059669'} strokeWidth="2.3" />
          <Frac x={167} y={159} whole={1} num={1} den={5} scale={0.88} barWidth={18} numColor={isBw ? INK : '#059669'} denColor={isBw ? INK : '#059669'} wholeColor={isBw ? INK : '#059669'} />
          <text x="198" y="164" textAnchor="middle" className="font-game" fontSize="13" fill={isBw ? INK : '#047857'}>
            km!
          </text>

          <rect x="10" y="198" width="220" height="24" rx="12" fill={isLightPrint ? '#FFFFFF' : '#7C3AED'} stroke={INK} strokeWidth="2" />
          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.2" fill={isLightPrint ? INK : '#FFFFFF'}>
            ‘1시간·1m당’ 구할 땐 그 단위로 나누기(÷)!
          </text>
        </svg>
      );
    }

    /* 15: [도전] 세 분수의 나눗셈·곱셈 혼합! — DARK SLATE DOMINO FINALE */
    case 'fracdiv_chain_ops': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={isLightPrint ? '#FFFFFF' : '#1E293B'} />
          {!isLightPrint && (
            <polygon points="0,0 240,0 240,56 0,56" fill="#0F172A" opacity="0.72" />
          )}

          {/* Top flip callout */}
          <Frac x={72} y={24} num={3} den={4} scale={0.84} barWidth={18} numColor={isLightPrint ? INK : '#C4B5FD'} denColor={isLightPrint ? INK : '#93C5FD'} />
          <text x="94" y="29" textAnchor="middle" className="font-game" fontSize="13" fill={isLightPrint ? INK : '#F87171'}>÷</text>
          <Frac x={116} y={24} num={9} den={8} scale={0.84} barWidth={18} numColor={isLightPrint ? INK : '#F87171'} denColor={isLightPrint ? INK : '#F87171'} />
          <text x="138" y="29" textAnchor="middle" className="font-game" fontSize="13" fill={isLightPrint ? INK : '#34D399'}>×</text>
          <Frac x={160} y={24} num={3} den={5} scale={0.84} barWidth={18} numColor={isLightPrint ? INK : '#34D399'} denColor={isLightPrint ? INK : '#93C5FD'} />
          <text x="120" y="51" textAnchor="middle" className="font-game" fontSize="10.2" fill={isLightPrint ? INK : '#FDE047'}>
            ÷ 뒤 9/8만 뒤집고! 원래 × 3/5는 그대로!
          </text>

          {/* White arcade domino arena */}
          <rect x="13" y="65" width="216" height="122" rx="8" fill={isLightPrint ? '#CBD5E1' : '#A78BFA'} />
          <rect x="10" y="62" width="216" height="122" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />

          <text x="36" y="82" textAnchor="middle" className="font-game" fontSize="9.2" fill={isBw ? INK : '#6D28D9'}>
            도미노!
          </text>
          <Stickman x={34} y={114} scale={0.72} pose="sunglasses" armL={[-13, 22]} armR={[19, 8]} bwMode={isBw} />

          <Frac x={80} y={122} num={3} den={4} scale={1.0} barWidth={22} crossNumColor={isBw ? INK : '#DC2626'} crossDenColor={isBw ? INK : '#2563EB'} />
          <text x="100" y="127" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>×</text>
          <Frac x={120} y={122} num={8} den={9} scale={1.0} barWidth={22} crossNumColor={isBw ? INK : '#2563EB'} crossDenColor={isBw ? INK : '#DC2626'} />
          <text x="140" y="127" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>×</text>
          <Frac x={160} y={122} num={3} den={5} scale={1.0} barWidth={22} crossNumColor={isBw ? INK : '#059669'} />

          {/* Slashes & non-overlapping CancelCircles */}
          <line x1="74" y1="134" x2="126" y2="110" stroke={isBw ? INK : '#2563EB'} strokeWidth="2" />
          <CancelCircle x={74} y={152} val={1} color="#2563EB" bwMode={isBw} />
          <CancelCircle x={124} y={92} val={2} color="#2563EB" bwMode={isBw} />

          <line x1="74" y1="110" x2="126" y2="134" stroke={isBw ? INK : '#DC2626'} strokeWidth="2" />
          <CancelCircle x={74} y={92} val={1} color="#DC2626" bwMode={isBw} />
          <CancelCircle x={120} y={152} val={3} color="#DC2626" bwMode={isBw} />

          <line x1="114" y1="158" x2="126" y2="146" stroke={isBw ? INK : '#059669'} strokeWidth="2" strokeLinecap="round" />
          <line x1="126" y1="146" x2="164" y2="110" stroke={isBw ? INK : '#059669'} strokeWidth="2" />
          <CancelCircle x={144} y={162} val={1} color="#059669" bwMode={isBw} />
          <CancelCircle x={164} y={92} val={1} color="#059669" bwMode={isBw} />

          <text x="182" y="127" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>=</text>
          <circle cx="206" cy="122" r="18" fill={isBw ? '#FFFFFF' : '#EDE9FE'} stroke={isBw ? INK : '#7C3AED'} strokeWidth="2.4" />
          <Frac x={206} y={122} num={2} den={5} scale={1.06} numColor={isBw ? INK : '#5B21B6'} denColor={isBw ? INK : '#5B21B6'} />

          <rect x="10" y="198" width="220" height="24" rx="12" fill={isLightPrint ? '#FFFFFF' : '#A78BFA'} stroke={INK} strokeWidth="2" />
          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.2" fill={INK}>
            (1×2×1) / (1×1×5) = 2/5 한 줄 완성!
          </text>
        </svg>
      );
    }

    /* 16: 최종 보스! 분수의 나눗셈 3관문 */
    case 'fracdiv_boss': {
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
            최종 보스! 분수 나눗셈 3관문
          </text>

          {/* 3 Gold-shadowed Boss Challenge Podiums */}
          <g transform="translate(46, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              1관문
            </text>
            <Frac x={-17} y={9} num={7} den={9} scale={0.68} barWidth={15} />
            <text x="-1" y="13" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>
              ÷
            </text>
            <Frac x={15} y={9} num={7} den={3} scale={0.68} barWidth={15} />
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              2관문
            </text>
            <Frac x={-13} y={9} whole={2} num={1} den={4} scale={0.6} barWidth={14} />
            <text x="2" y="13" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              ÷
            </text>
            <Frac x={19} y={9} whole={1} num={1} den={2} scale={0.6} barWidth={14} />
          </g>
          <g transform="translate(194, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              3관문
            </text>
            <text x="-19" y="13" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>
              10÷
            </text>
            <Frac x={2} y={9} num={2} den={5} scale={0.68} barWidth={14} />
            <text x="19" y="13" textAnchor="middle" className="font-game" fontSize="9" fill="#DC2626">
              ○10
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

          <text x="144" y="120" textAnchor="middle" className="font-game" fontSize="11.2" fill={bossTextColor}>
            “나누는 분수만 뒤집어 곱하기!”
          </text>

          {/* Crisp white podium for blank boxes */}
          <rect x="64" y="132" width="164" height="60" rx="2" fill={bossShadow} />
          <rect x="61" y="129" width="164" height="60" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <g transform="translate(95, 159) scale(0.88)">
            <rect x="-10" y="-22" width="20" height="18" rx="1.5" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2" strokeDasharray="3 2" />
            <line x1="-13" y1="0" x2="13" y2="0" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
            <rect x="-10" y="4" width="20" height="18" rx="1.5" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2" strokeDasharray="3 2" />
          </g>
          <g transform="translate(145, 159) scale(0.88)">
            <rect x="-32" y="-11" width="17" height="22" rx="1.5" fill="#ECFDF5" stroke="#059669" strokeWidth="2" strokeDasharray="3 2" />
            <rect x="-10" y="-22" width="20" height="18" rx="1.5" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2" strokeDasharray="3 2" />
            <line x1="-13" y1="0" x2="13" y2="0" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
            <rect x="-10" y="4" width="20" height="18" rx="1.5" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2" strokeDasharray="3 2" />
          </g>
          <g transform="translate(194, 159)">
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

    case 'fracdiv_praise':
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
            6학년 2학기 1단원 완주!!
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
            멋진 도전자, 분수의 나눗셈 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10.2" fill="#334155">
            6-2 분수의 나눗셈 15장 완전 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 역수 곱셈 챔피언 등극!!
          </text>
        </svg>
      );
    }
  }
};
