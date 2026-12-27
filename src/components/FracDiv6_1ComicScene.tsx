import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';

interface FracDiv6_1ComicSceneProps {
  sceneType: EpisodeSceneType;
  inkMode?: PrintInkMode;
}

const INK = '#141B29';

const Frac: React.FC<{
  x: number;
  y: number;
  whole?: number | string;
  num: number | string;
  den: number | string;
  size?: number;
  barWidth?: number;
  numCol?: string;
  denCol?: string;
  wholeCol?: string;
  crossNumCol?: string;
  crossDenCol?: string;
}> = ({
  x,
  y,
  whole,
  num,
  den,
  size = 15,
  barWidth = 24,
  numCol = '#EA580C',
  denCol = '#1D4ED8',
  wholeCol = '#047857',
  crossNumCol,
  crossDenCol,
}) => (
  <g transform={`translate(${x}, ${y})`}>
    {whole !== undefined && whole !== '' && (
      <text
        x={-barWidth / 2 - 9}
        y="5.5"
        textAnchor="middle"
        className="font-mono-num font-bold"
        fontSize={size + 3}
        fill={wholeCol}
      >
        {whole}
      </text>
    )}
    <text
      x="0"
      y="-4.5"
      textAnchor="middle"
      className="font-mono-num font-bold"
      fontSize={size}
      fill={numCol}
    >
      {num}
    </text>
    {crossNumCol && (
      <line
        x1={-barWidth * 0.35}
        y1="-17"
        x2={barWidth * 0.35}
        y2="-3"
        stroke={crossNumCol}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    )}
    <line
      x1={-barWidth / 2}
      y1="0"
      x2={barWidth / 2}
      y2="0"
      stroke={INK}
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    <text
      x="0"
      y={size + 1.5}
      textAnchor="middle"
      className="font-mono-num font-bold"
      fontSize={size}
      fill={denCol}
    >
      {den}
    </text>
    {crossDenCol && (
      <line
        x1={-barWidth * 0.35}
        y1="3"
        x2={barWidth * 0.35}
        y2="17"
        stroke={crossDenCol}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    )}
  </g>
);

const CancelCircle: React.FC<{
  x: number;
  y: number;
  val: string | number;
  color: string;
  bwMode: boolean;
}> = ({ x, y, val, color, bwMode }) => (
  <g transform={`translate(${x}, ${y})`}>
    <circle cx="0" cy="0" r="8" fill="#FFFFFF" stroke={bwMode ? INK : color} strokeWidth="1.6" />
    <text
      x="0"
      y="3.2"
      textAnchor="middle"
      className="font-mono-num font-bold"
      fontSize="10.2"
      fill={bwMode ? INK : color}
    >
      {val}
    </text>
  </g>
);

const LoopHair: React.FC<{ x?: number; y?: number; color?: string }> = ({
  x = 0,
  y = -14,
  color = INK,
}) => (
  <path
    d={`M ${x} ${y} C ${x - 2} ${y - 9}, ${x + 8} ${y - 9}, ${x + 5} ${y}`}
    fill="none"
    stroke={color}
    strokeWidth="2.4"
    strokeLinecap="round"
  />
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

type StickmanPose = 'happy' | 'sunglasses' | 'angry' | 'panic' | 'hero' | 'chop' | 'hug';

const Stickman: React.FC<{
  x: number;
  y: number;
  scale?: number;
  pose?: StickmanPose;
  flip?: boolean;
  bwMode?: boolean;
  shoeColor?: string;
}> = ({
  x,
  y,
  scale = 0.72,
  pose = 'happy',
  flip = false,
  bwMode = false,
  shoeColor = '#7C3AED',
}) => {
  const shoe = bwMode ? INK : shoeColor;
  const red = bwMode ? INK : '#EF4444';
  const gold = bwMode ? '#CBD5E1' : '#FACC15';
  const sx = flip ? -scale : scale;

  return (
    <g transform={`translate(${x}, ${y}) scale(${sx}, ${scale})`}>
      {/* Sparkle or anger mark */}
      {pose === 'sunglasses' && (
        <path
          d="M -22 -14 L -20 -9 L -15 -7 L -20 -5 L -22 0 L -24 -5 L -29 -7 L -24 -9 Z"
          fill={gold}
        />
      )}
      {pose === 'angry' && (
        <path
          d="M -18 -14 L -13 -14 L -13 -19 M -20 -9 L -15 -9 L -15 -4"
          fill="none"
          stroke={red}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {pose === 'panic' && (
        <>
          <path d="M -20 -10 L -15 -6 M -21 -2 L -16 0" stroke={red} strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="16" cy="-6" rx="2.2" ry="3.6" fill={bwMode ? '#CBD5E1' : '#38BDF8'} />
        </>
      )}

      {/* Hero cape */}
      {pose === 'hero' && (
        <path
          d="M -3 16 L -20 42 L -2 38 Z"
          fill={bwMode ? '#CBD5E1' : '#EF4444'}
          stroke={INK}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      )}

      {/* Head */}
      <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke={INK} strokeWidth="3" />
      <LoopHair x={0} y={-14} />

      {/* Face */}
      {pose === 'sunglasses' ? (
        <>
          <rect x="-10" y="-4" width="9" height="5" rx="1.2" fill={INK} />
          <rect x="1" y="-4" width="9" height="5" rx="1.2" fill={INK} />
          <line x1="-1" y1="-1.5" x2="1" y2="-1.5" stroke={INK} strokeWidth="1.6" />
          <path d="M -5 5 Q 1 9 6 4" fill="none" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
        </>
      ) : pose === 'angry' ? (
        <>
          <line x1="-7" y1="-4" x2="-2" y2="-1" stroke={INK} strokeWidth="2" />
          <line x1="7" y1="-4" x2="2" y2="-1" stroke={INK} strokeWidth="2" />
          <circle cx="-4" cy="1" r="1.8" fill={INK} />
          <circle cx="4" cy="1" r="1.8" fill={INK} />
          <ellipse cx="0" cy="7" rx="4.2" ry="2.6" fill={red} />
        </>
      ) : pose === 'panic' ? (
        <>
          <path d="M -8 -3 L -3 -0.5 L -8 2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M 8 -3 L 3 -0.5 L 8 2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="0" cy="7" rx="3.8" ry="4" fill={red} stroke={INK} strokeWidth="1.2" />
        </>
      ) : (
        <>
          <circle cx="-4.5" cy="-1.5" r="2" fill={INK} />
          <circle cx="4.5" cy="-1.5" r="2" fill={INK} />
          <path d="M -5 4.5 Q 0 9.5 5 4.5" fill="none" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
        </>
      )}

      {/* Body */}
      <line x1="0" y1="14" x2="0" y2="38" stroke={INK} strokeWidth="4.2" strokeLinecap="round" />

      {/* Arms by pose */}
      {pose === 'sunglasses' || pose === 'hero' ? (
        <>
          <path d="M 0 21 L 21 8" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="22" cy="7" r="3.2" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
          <path d="M 0 21 L -15 27" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
        </>
      ) : pose === 'chop' ? (
        <>
          <path d="M 0 20 L 22 18" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="23" cy="18" r="3.2" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
          <path d="M 0 20 L -16 11" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
        </>
      ) : pose === 'panic' ? (
        <>
          <path d="M 0 20 L 16 7" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          <path d="M 0 20 L -16 7" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
        </>
      ) : pose === 'hug' ? (
        <>
          <path d="M 0 20 L 16 26" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          <path d="M 0 20 L -15 11" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="-16" cy="10" r="3.2" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
        </>
      ) : (
        <>
          <path d="M 0 21 L 22 14" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="23" cy="14" r="3.1" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
          <path d="M 0 21 L -15 28" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
        </>
      )}

      {/* Legs & Shoes */}
      <line x1="0" y1="38" x2="-9" y2="55" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
      <line x1="0" y1="38" x2="9" y2="55" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
      <ellipse cx="-11" cy="56" rx="5.5" ry="3.1" fill={shoe} stroke={INK} strokeWidth="1.3" />
      <ellipse cx="11" cy="56" rx="5.5" ry="3.1" fill={shoe} stroke={INK} strokeWidth="1.3" />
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
    <ellipse cx="15" cy="17" rx="3.8" ry="2.2" fill={bwMode ? INK : '#7C3AED'} stroke={INK} strokeWidth="1.1" />
    <path d="M 11 7 L 7 16 L 17 16" fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
    <ellipse cx="19" cy="16" rx="4" ry="2.3" fill={bwMode ? INK : '#7C3AED'} stroke={INK} strokeWidth="1.2" />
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
    {/* Ribs */}
    <line x1="-8" y1="20" x2="8" y2="20" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
    <line x1="-7" y1="26" x2="7" y2="26" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
    <line x1="-6" y1="32" x2="6" y2="32" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
    <path d="M -8 20 L -20 12 M 8 20 L 20 12" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
    <line x1="0" y1="39" x2="-9" y2="55" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    <line x1="0" y1="39" x2="9" y2="55" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    <ellipse cx="-11" cy="56" rx="5" ry="2.8" fill={bwMode ? INK : '#7C3AED'} stroke={INK} strokeWidth="1.2" />
    <ellipse cx="11" cy="56" rx="5" ry="2.8" fill={bwMode ? INK : '#7C3AED'} stroke={INK} strokeWidth="1.2" />
  </g>
);

export const FracDiv6_1ComicScene: React.FC<FracDiv6_1ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const lightMode = inkMode !== 'full';
  const bwMode = inkMode === 'bw_worksheet';
  const softBg = (color: string) => (lightMode ? '#FFFFFF' : color);
  const shadowInk = lightMode ? '#CBD5E1' : INK;
  const guideShadow = lightMode ? '#CBD5E1' : INK;

  switch (sceneType) {
    /* 00: 도감 설명서 */
    case 'fracdiv6_1_guide': {
      const legend = [
        { color: '#2563EB', tag: '기본', rank: '★ N', desc: '1÷자연수 기초 (1장)' },
        { color: '#059669', tag: '필살', rank: '★★ R', desc: '×1/자연수·약분 (5장)' },
        { color: '#D97706', tag: '핵심', rank: '★★★ SR', desc: '▲÷●·만능×1/● (2장)' },
        { color: '#EA580C', tag: '함정·도전', rank: '★★★ SR', desc: '함정4·응용2 (6장)' },
        { color: '#0F172A', tag: '보스·칭찬', rank: '★★★★ SSR', desc: '최종보스·완주보상 (2장)' },
      ];
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={lightMode ? '#FFFFFF' : '#FEF9C3'} />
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
            <ellipse cx="-9" cy="54" rx="5" ry="2.8" fill={bwMode ? INK : '#7C3AED'} stroke={INK} strokeWidth="1.2" />
            <ellipse cx="9" cy="54" rx="5" ry="2.8" fill={bwMode ? INK : '#7C3AED'} stroke={INK} strokeWidth="1.2" />
          </g>

          <text x="138" y="24" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>
            J-man 포카 도감!
          </text>
          <text x="138" y="41" textAnchor="middle" className="font-game" fontSize="9.8" fill={bwMode ? INK : '#EA580C'}>
            오늘도 숫자한테 당하는 J-man 모으기!
          </text>

          <rect x="13" y="55" width="220" height="30" rx="3" fill={guideShadow} />
          <rect
            x="10"
            y="52"
            width="220"
            height="30"
            rx="3"
            fill={lightMode ? '#FFFFFF' : '#FDE047'}
            stroke={INK}
            strokeWidth="2.4"
          />
          <text x="120" y="71" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            1.자연수÷ → 2.분수÷ → 3.응용 → 4.보스
          </text>

          <rect x="13" y="95" width="220" height="126" rx="3" fill={guideShadow} />
          <rect x="10" y="92" width="220" height="126" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
          <text x="20" y="109" className="font-game" fontSize="10.5" fill={INK}>
            역할 &amp; 희귀도 피라미드 (표지 1 + 16장)
          </text>
          {legend.map((row, idx) => {
            const ry = 127 + idx * 20;
            const bwSwatch = ['#E2E8F0', '#CBD5E1', '#94A3B8', '#475569', '#141B29'][idx] ?? '#CBD5E1';
            return (
              <g key={row.tag}>
                <rect x="16" y={ry - 7.5} width="9" height="9" rx="1" fill={bwMode ? bwSwatch : row.color} stroke={INK} strokeWidth="1.4" />
                <text x="29" y={ry} className="font-game" fontSize="8.8" fill={bwMode ? INK : row.color}>
                  {row.tag}
                </text>
                <text x="76" y={ry} className="font-mono-num font-bold" fontSize="7.4" fill={INK}>
                  {row.rank}
                </text>
                <text x="129" y={ry} className="font-body font-bold" fontSize="8.2" fill={bwMode ? INK : '#334155'}>
                  {row.desc}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    /* 01: 1 ÷ 4 = 1/4 */
    case 'fracdiv6_1_one_div_nat':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />

          {/* Hard-shadow pizza arena card */}
          <rect x="13" y="15" width="128" height="104" rx="8" fill={shadowInk} />
          <rect x="10" y="12" width="128" height="104" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <g transform="translate(70, 64)">
            <circle cx="0" cy="0" r="38" fill={bwMode ? '#FFFFFF' : '#FEF3C7'} stroke={INK} strokeWidth="2.4" />
            <line x1="-38" y1="0" x2="38" y2="0" stroke={INK} strokeWidth="1.8" />
            <line x1="0" y1="-38" x2="0" y2="38" stroke={INK} strokeWidth="1.8" />
            <g transform="translate(8, -8)">
              <path d="M 0 0 L 0 -38 A 38 38 0 0 1 38 0 Z" fill={bwMode ? '#CBD5E1' : '#F97316'} stroke={INK} strokeWidth="2.2" />
              <text x="16" y="-12" textAnchor="middle" className="font-game" fontSize="9.5" fill={bwMode ? INK : '#FFFFFF'}>
                내 몫!
              </text>
            </g>
          </g>

          {/* Hero J-man grabbing slice on right */}
          <rect x="150" y="15" width="80" height="24" rx="6" fill={shadowInk} />
          <rect x="148" y="13" width="80" height="24" rx="6" fill={lightMode ? '#FFFFFF' : '#DBEAFE'} stroke={INK} strokeWidth="2" />
          <text x="188" y="29" textAnchor="middle" className="font-game" fontSize="11.5" fill={bwMode ? INK : '#1D4ED8'}>
            1/4판 겟!
          </text>
          <Stickman x={188} y={64} scale={0.86} pose="hero" flip bwMode={bwMode} />

          {/* Bold equation podium */}
          <rect x="13" y="131" width="216" height="58" rx="8" fill={shadowInk} />
          <rect x="10" y="128" width="216" height="58" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.5" />
          <text x="60" y="164" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={INK}>
            1 ÷ 4 =
          </text>
          <Frac x={122} y={156} num={1} den={4} size={23} barWidth={32} numCol={bwMode ? INK : '#EA580C'} denCol={bwMode ? INK : '#1D4ED8'} />
          <path d="M 38 140 Q 78 126 108 142" fill="none" stroke={bwMode ? INK : '#EA580C'} strokeWidth="2.2" strokeLinecap="round" />
          <text x="182" y="148" textAnchor="middle" className="font-game" fontSize="10.8" fill={bwMode ? INK : '#EA580C'}>
            ← 1판(위 분자)
          </text>
          <text x="182" y="172" textAnchor="middle" className="font-game" fontSize="10.8" fill={bwMode ? INK : '#1D4ED8'}>
            ← 4명(아래 분모)
          </text>

          {/* Bottom bold ribbon */}
          <rect x="10" y="198" width="220" height="24" rx="12" fill={lightMode ? '#FFFFFF' : '#2563EB'} stroke={INK} strokeWidth="2" />
          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.5" fill={lightMode ? INK : '#FFFFFF'}>
            1 ÷ (자연수) = 1 / (자연수)!
          </text>
        </svg>
      );

    /* 02: 3 ÷ 4 = 3/4 */
    case 'fracdiv6_1_nat_div_nat':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF9C3')} />

          {/* Top 3-pizza pod card */}
          <rect x="13" y="13" width="216" height="62" rx="8" fill={shadowInk} />
          <rect x="10" y="10" width="216" height="62" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${40 + i * 48}, 41)`}>
              <circle cx="0" cy="0" r="18" fill={bwMode ? '#FFFFFF' : '#FEF3C7'} stroke={INK} strokeWidth="2" />
              <line x1="-18" y1="0" x2="18" y2="0" stroke={INK} strokeWidth="1.2" />
              <line x1="0" y1="-18" x2="0" y2="18" stroke={INK} strokeWidth="1.2" />
              <g transform="translate(2.5, -2.5)">
                <path d="M 0 0 L 0 -18 A 18 18 0 0 1 18 0 Z" fill={bwMode ? '#CBD5E1' : '#F97316'} stroke={INK} strokeWidth="1.6" />
              </g>
            </g>
          ))}
          <text x="192" y="36" textAnchor="middle" className="font-game" fontSize="10.2" fill={bwMode ? INK : '#B45309'}>
            1/4이 3개!
          </text>
          <text x="192" y="54" textAnchor="middle" className="font-game" fontSize="12.5" fill={bwMode ? INK : '#EA580C'}>
            = 3/4판!
          </text>

          {/* Cool sunglasses J-man + giant equation podium */}
          <Stickman x={34} y={116} scale={0.88} pose="sunglasses" bwMode={bwMode} />

          <rect x="65" y="88" width="165" height="98" rx="8" fill={shadowInk} />
          <rect x="62" y="85" width="165" height="98" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.5" />
          <text x="108" y="142" textAnchor="middle" className="font-mono-num font-bold" fontSize="22" fill={INK}>
            3 ÷ 4 =
          </text>
          <Frac x={164} y={135} num={3} den={4} size={24} barWidth={34} numCol={bwMode ? INK : '#EA580C'} denCol={bwMode ? INK : '#1D4ED8'} />

          {/* Clean non-overlapping arrows */}
          <path d="M 86 116 Q 118 96 146 110" fill="none" stroke={bwMode ? INK : '#EA580C'} strokeWidth="2.2" strokeLinecap="round" />
          <text x="198" y="112" textAnchor="middle" className="font-game" fontSize="10.2" fill={bwMode ? INK : '#EA580C'}>
            앞(3)→위!
          </text>
          <path d="M 116 154 Q 134 170 150 160" fill="none" stroke={bwMode ? INK : '#1D4ED8'} strokeWidth="2.2" strokeLinecap="round" />
          <text x="198" y="166" textAnchor="middle" className="font-game" fontSize="10.2" fill={bwMode ? INK : '#1D4ED8'}>
            뒤(4)→아래!
          </text>

          <rect x="10" y="198" width="220" height="24" rx="12" fill={lightMode ? '#FFFFFF' : '#D97706'} stroke={INK} strokeWidth="2" />
          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="12" fill={lightMode ? INK : '#FFFFFF'}>
            ★핵심★ ▲ ÷ ● = ▲ / ●!
          </text>
        </svg>
      );

    /* 03: 5 ÷ 3 = 5/3 = 1과 2/3 */
    case 'fracdiv6_1_improper_quotient':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />

          {/* Hard-shadow 5-bread tray */}
          <rect x="13" y="15" width="216" height="68" rx="8" fill={shadowInk} />
          <rect x="10" y="12" width="216" height="68" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <rect x="18" y="20" width="122" height="36" rx="6" fill="none" stroke={bwMode ? INK : '#059669'} strokeWidth="2.2" strokeDasharray="4 2" />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={i}
              x={24 + i * 40}
              y="26"
              width="30"
              height="24"
              rx="4"
              fill={bwMode ? (i < 3 ? '#E2E8F0' : '#FFFFFF') : i < 3 ? '#34D399' : '#FDBA74'}
              stroke={INK}
              strokeWidth="2"
            />
          ))}
          <text x="79" y="72" textAnchor="middle" className="font-game" fontSize="10.2" fill={bwMode ? INK : '#047857'}>
            3개씩 = 온전한 1개!
          </text>
          <text x="184" y="72" textAnchor="middle" className="font-game" fontSize="10.2" fill={bwMode ? INK : '#EA580C'}>
            남은 2개 → 2/3!
          </text>

          {/* Happy J-man + giant equation podium */}
          <Stickman x={34} y={122} scale={0.84} pose="happy" bwMode={bwMode} />

          <rect x="65" y="102" width="165" height="76" rx="8" fill={shadowInk} />
          <rect x="62" y="99" width="165" height="76" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.5" />
          <text x="90" y="144" textAnchor="middle" className="font-mono-num font-bold" fontSize="16" fill={INK}>
            5÷3=
          </text>
          <Frac x={128} y={138} num={5} den={3} size={19} barWidth={26} numCol={bwMode ? INK : '#EA580C'} denCol={bwMode ? INK : '#1D4ED8'} />
          <text x="154" y="144" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>=</text>
          <circle cx="195" cy="138" r="25" fill={bwMode ? '#FFFFFF' : '#D1FAE5'} stroke={bwMode ? INK : '#059669'} strokeWidth="2.4" />
          <Frac
            x={199}
            y={138}
            whole={1}
            num={2}
            den={3}
            size={18}
            barWidth={22}
            wholeCol={bwMode ? INK : '#047857'}
            numCol={bwMode ? INK : '#EA580C'}
            denCol={bwMode ? INK : '#1D4ED8'}
          />

          <rect x="10" y="198" width="220" height="24" rx="12" fill={lightMode ? '#FFFFFF' : '#059669'} stroke={INK} strokeWidth="2" />
          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.2" fill={lightMode ? INK : '#FFFFFF'}>
            앞 수가 크면 가분수 5/3 → 대분수 1과 2/3!
          </text>
        </svg>
      );

    /* 04: 3 ÷ 5 함정 */
    case 'fracdiv6_1_order_swap_trap':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF1F2')} />
          {/* Top hazard stripe */}
          <rect x="0" y="0" width="240" height="10" fill={bwMode ? '#CBD5E1' : '#FACC15'} />
          {[0, 24, 48, 72, 96, 120, 144, 168, 192, 216].map((sx) => (
            <polygon key={sx} points={`${sx},10 ${sx + 12},10 ${sx + 18},0 ${sx + 6},0`} fill={bwMode ? INK : '#DC2626'} />
          ))}

          <text x="120" y="31" textAnchor="middle" className="font-game" fontSize="14.5" fill={bwMode ? INK : '#DC2626'}>
            함정 경보! <tspan fill={INK}>3 ÷ 5 = ?</tspan>
          </text>

          {/* Left disaster card */}
          <rect x="11" y="45" width="104" height="142" rx="8" fill={shadowInk} />
          <rect x="8" y="42" width="104" height="142" rx="8" fill={lightMode ? '#FFFFFF' : '#FFE4E6'} stroke={bwMode ? INK : '#DC2626'} strokeWidth="2.4" />
          <text x="60" y="59" textAnchor="middle" className="font-game" fontSize="9.8" fill={bwMode ? INK : '#DC2626'}>
            큰 수 5가 아래?!
          </text>
          <Frac x={60} y={96} num={5} den={3} size={22} barWidth={32} numCol={bwMode ? INK : '#DC2626'} denCol={bwMode ? INK : '#DC2626'} />
          <line x1="38" y1="74" x2="82" y2="116" stroke={bwMode ? INK : '#DC2626'} strokeWidth="3.4" strokeLinecap="round" />
          <line x1="82" y1="74" x2="38" y2="116" stroke={bwMode ? INK : '#DC2626'} strokeWidth="3.4" strokeLinecap="round" />
          <OrzJMan x={60} y={145} scale={0.95} bwMode={bwMode} />
          <text x="60" y="176" textAnchor="middle" className="font-game" fontSize="10.2" fill={bwMode ? INK : '#DC2626'}>
            뒤집기 땡 ❌
          </text>

          {/* Right winner card */}
          <rect x="131" y="45" width="104" height="142" rx="8" fill={shadowInk} />
          <rect x="128" y="42" width="104" height="142" rx="8" fill={lightMode ? '#FFFFFF' : '#DCFCE7'} stroke={bwMode ? INK : '#059669'} strokeWidth="2.4" />
          <text x="180" y="59" textAnchor="middle" className="font-game" fontSize="9.8" fill={bwMode ? INK : '#047857'}>
            앞→위! 뒤→아래!
          </text>
          <Stickman x={154} y={102} scale={0.78} pose="sunglasses" bwMode={bwMode} />
          <circle cx="204" cy="112" r="22" fill="#FFFFFF" stroke={bwMode ? INK : '#059669'} strokeWidth="2.6" />
          <Frac x={204} y={112} num={3} den={5} size={22} barWidth={28} numCol={bwMode ? INK : '#EA580C'} denCol={bwMode ? INK : '#1D4ED8'} />
          <text x="180" y="176" textAnchor="middle" className="font-game" fontSize="10.5" fill={bwMode ? INK : '#047857'}>
            정답 3/5 ⭕
          </text>

          <rect x="10" y="198" width="220" height="24" rx="12" fill={lightMode ? '#FFFFFF' : '#DC2626'} stroke={INK} strokeWidth="2" />
          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.2" fill={lightMode ? INK : '#FFFFFF'}>
            3 ÷ 5는 1보다 작은 3/5! 뒤집기 금지!
          </text>
        </svg>
      );

    /* 05: 6/7 ÷ 3 = 2/7 */
    case 'fracdiv6_1_num_divisible':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />

          {/* Hard-shadow 7-slot bar card */}
          <rect x="13" y="15" width="216" height="62" rx="8" fill={shadowInk} />
          <rect x="10" y="12" width="216" height="62" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          {Array.from({ length: 7 }).map((_, i) => (
            <rect
              key={i}
              x={18 + i * 29}
              y="22"
              width="26"
              height="28"
              rx="3"
              fill={
                bwMode
                  ? i < 6
                    ? '#CBD5E1'
                    : '#FFFFFF'
                  : i < 2
                  ? '#34D399'
                  : i < 4
                  ? '#60A5FA'
                  : i < 6
                  ? '#FBBF24'
                  : '#FFFFFF'
              }
              stroke={INK}
              strokeWidth="1.9"
            />
          ))}
          <text x="120" y="66" textAnchor="middle" className="font-game" fontSize="10.2" fill={bwMode ? INK : '#047857'}>
            6칸 ÷ 3명 = 한 사람당 2칸(2/7)!
          </text>

          {/* J-man hugging locked denominator */}
          <Stickman x={34} y={120} scale={0.82} pose="hug" bwMode={bwMode} />

          {/* Giant equation podium */}
          <rect x="65" y="92" width="165" height="90" rx="8" fill={shadowInk} />
          <rect x="62" y="89" width="165" height="90" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.5" />
          <Frac x={88} y={130} num={6} den={7} size={18} barWidth={22} numCol={bwMode ? INK : '#EA580C'} denCol={bwMode ? INK : '#1D4ED8'} />
          <text x="112" y="135" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>÷3=</text>
          <Frac x={146} y={130} num="6÷3" den={7} size={14.5} barWidth={34} numCol={bwMode ? INK : '#EA580C'} denCol={bwMode ? INK : '#1D4ED8'} />
          <text x="174" y="135" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>=</text>
          <circle cx="204" cy="130" r="20" fill={bwMode ? '#FFFFFF' : '#D1FAE5'} stroke={bwMode ? INK : '#059669'} strokeWidth="2.3" />
          <Frac x={204} y={130} num={2} den={7} size={19} barWidth={24} numCol={bwMode ? INK : '#059669'} denCol={bwMode ? INK : '#1D4ED8'} />

          {/* Padlock badge */}
          <rect x="122" y="157" width="48" height="16" rx="4" fill={bwMode ? '#E2E8F0' : '#DBEAFE'} stroke={bwMode ? INK : '#1D4ED8'} strokeWidth="1.6" />
          <text x="146" y="169" textAnchor="middle" className="font-game" fontSize="9.2" fill={bwMode ? INK : '#1D4ED8'}>
            분모 7 고정
          </text>

          <rect x="10" y="198" width="220" height="24" rx="12" fill={lightMode ? '#FFFFFF' : '#059669'} stroke={INK} strokeWidth="2" />
          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.5" fill={lightMode ? INK : '#FFFFFF'}>
            분자가 배수면? 분자만 ÷ 자연수!
          </text>
        </svg>
      );

    /* 06: 3/5 ÷ 2 = 6/10 ÷ 2 = 3/10 */
    case 'fracdiv6_1_equiv_scale':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />

          {/* Hard-shadow split-bar transform card */}
          <rect x="13" y="14" width="216" height="78" rx="8" fill={shadowInk} />
          <rect x="10" y="11" width="216" height="78" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          {Array.from({ length: 5 }).map((_, i) => (
            <rect
              key={`top-${i}`}
              x={20 + i * 40}
              y="20"
              width="38"
              height="18"
              rx="2.5"
              fill={bwMode ? (i < 3 ? '#CBD5E1' : '#FFFFFF') : i < 3 ? '#F97316' : '#FFFFFF'}
              stroke={INK}
              strokeWidth="1.7"
            />
          ))}
          <text x="120" y="52" textAnchor="middle" className="font-game" fontSize="10" fill={bwMode ? INK : '#1D4ED8'}>
            ↓ 위·아래 ×2 해서 짝꿍 분수 6/10! ↓
          </text>
          {Array.from({ length: 10 }).map((_, i) => (
            <rect
              key={`bot-${i}`}
              x={20 + i * 20}
              y="59"
              width="18.5"
              height="20"
              rx="2"
              fill={
                bwMode
                  ? i < 6
                    ? '#CBD5E1'
                    : '#FFFFFF'
                  : i < 3
                  ? '#10B981'
                  : i < 6
                  ? '#60A5FA'
                  : '#FFFFFF'
              }
              stroke={INK}
              strokeWidth="1.5"
            />
          ))}

          {/* Chop J-man + giant equation podium */}
          <Stickman x={30} y={132} scale={0.78} pose="chop" bwMode={bwMode} />

          <rect x="59" y="106" width="171" height="74" rx="8" fill={shadowInk} />
          <rect x="56" y="103" width="171" height="74" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.5" />
          <Frac x={80} y={140} num={3} den={5} size={15} barWidth={20} numCol={bwMode ? INK : '#EA580C'} denCol={bwMode ? INK : '#1D4ED8'} />
          <text x="102" y="144" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>÷2=</text>
          <Frac x={130} y={140} num={6} den={10} size={15} barWidth={24} numCol={bwMode ? INK : '#2563EB'} denCol={bwMode ? INK : '#2563EB'} />
          <text x="158" y="144" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>÷2=</text>
          <circle cx="198" cy="140" r="21" fill={bwMode ? '#FFFFFF' : '#D1FAE5'} stroke={bwMode ? INK : '#059669'} strokeWidth="2.3" />
          <Frac x={198} y={140} num={3} den={10} size={17} barWidth={24} numCol={bwMode ? INK : '#059669'} denCol={bwMode ? INK : '#1D4ED8'} />

          <rect x="10" y="198" width="220" height="24" rx="12" fill={lightMode ? '#FFFFFF' : '#2563EB'} stroke={INK} strokeWidth="2" />
          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.2" fill={lightMode ? INK : '#FFFFFF'}>
            안 나눠지면 ×2 해서 6/10 ÷ 2 = 3/10!
          </text>
        </svg>
      );

    /* 07: 3/5 ÷ 4 = 3/5 × 1/4 = 3/20 — DARK NAVY SPOTLIGHT BREAK */
    case 'fracdiv6_1_mul_reciprocal':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={lightMode ? '#FFFFFF' : '#0F172A'} />
          {!lightMode && (
            <>
              <polygon points="0,0 70,0 120,120 0,95" fill="#1E293B" opacity="0.6" />
              <polygon points="240,0 170,0 120,120 240,95" fill="#1E293B" opacity="0.6" />
            </>
          )}

          {/* White 5×4 chop grid card */}
          <rect x="13" y="14" width="136" height="96" rx="8" fill={lightMode ? '#CBD5E1' : '#FACC15'} />
          <rect x="10" y="11" width="136" height="96" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <g transform="translate(23, 18)">
            {Array.from({ length: 4 }).map((_, r) =>
              Array.from({ length: 5 }).map((__, c) => (
                <rect
                  key={`${r}-${c}`}
                  x={c * 22}
                  y={r * 17}
                  width="20.5"
                  height="15.5"
                  rx="2"
                  fill={
                    bwMode
                      ? c < 3 && r === 0
                        ? '#94A3B8'
                        : '#FFFFFF'
                      : c < 3 && r === 0
                      ? '#10B981'
                      : c < 3
                      ? '#FED7AA'
                      : r === 0
                      ? '#BFDBFE'
                      : '#FFFFFF'
                  }
                  stroke={INK}
                  strokeWidth="1.2"
                />
              ))
            )}
            <line x1="-4" y1="16.5" x2="114" y2="16.5" stroke={bwMode ? INK : '#DC2626'} strokeWidth="2.4" strokeDasharray="4 2" />
            <text x="54" y="81" textAnchor="middle" className="font-game" fontSize="9.4" fill={bwMode ? INK : '#047857'}>
              4등분 중 1칸 = 3/20!
            </text>
          </g>

          {/* Hero/chop J-man */}
          <text x="192" y="29" textAnchor="middle" className="font-game" fontSize="11" fill={lightMode ? INK : '#FDE047'}>
            4등분 싹둑!
          </text>
          <text x="192" y="44" textAnchor="middle" className="font-game" fontSize="10.5" fill={lightMode ? INK : '#34D399'}>
            = × 1/4 이다!
          </text>
          <g transform="translate(192, 68) scale(0.84)">
            <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke={lightMode ? INK : '#FACC15'} strokeWidth="3" />
            <path d="M 0 -14 C -2 -23, 8 -23, 5 -14" fill="none" stroke={lightMode ? INK : '#FACC15'} strokeWidth="2.4" strokeLinecap="round" />
            <rect x="-10" y="-4" width="9" height="5" rx="1.2" fill={INK} />
            <rect x="1" y="-4" width="9" height="5" rx="1.2" fill={INK} />
            <path d="M -5 5 Q 1 9 6 4" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
            <line x1="0" y1="14" x2="0" y2="38" stroke={lightMode ? INK : '#FFFFFF'} strokeWidth="4" strokeLinecap="round" />
            <path d="M 0 20 L -22 18" stroke={lightMode ? INK : '#FFFFFF'} strokeWidth="3.2" strokeLinecap="round" />
            <path d="M 0 20 L 16 11" stroke={lightMode ? INK : '#FFFFFF'} strokeWidth="3.2" strokeLinecap="round" />
            <line x1="0" y1="38" x2="-9" y2="54" stroke={lightMode ? INK : '#FFFFFF'} strokeWidth="3.2" strokeLinecap="round" />
            <line x1="0" y1="38" x2="9" y2="54" stroke={lightMode ? INK : '#FFFFFF'} strokeWidth="3.2" strokeLinecap="round" />
          </g>

          {/* White arcade formula podium */}
          <rect x="13" y="127" width="216" height="60" rx="8" fill={lightMode ? '#CBD5E1' : '#FACC15'} />
          <rect x="10" y="124" width="216" height="60" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
          <Frac x={34} y={154} num={3} den={5} size={17} barWidth={22} numCol={bwMode ? INK : '#EA580C'} denCol={bwMode ? INK : '#1D4ED8'} />
          <text x="64" y="159" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>÷4=</text>
          <Frac x={96} y={154} num={3} den={5} size={17} barWidth={22} numCol={bwMode ? INK : '#EA580C'} denCol={bwMode ? INK : '#1D4ED8'} />
          <text x="120" y="159" textAnchor="middle" className="font-game" fontSize="16" fill={bwMode ? INK : '#059669'}>×</text>
          <Frac x={144} y={154} num={1} den={4} size={17} barWidth={22} numCol={bwMode ? INK : '#EA580C'} denCol={bwMode ? INK : '#1D4ED8'} />
          <text x="170" y="159" textAnchor="middle" className="font-game" fontSize="15.5" fill={INK}>=</text>
          <circle cx="203" cy="154" r="20" fill={bwMode ? '#FFFFFF' : '#FEF3C7'} stroke={bwMode ? INK : '#D97706'} strokeWidth="2.4" />
          <Frac x={203} y={154} num={3} den={20} size={16.5} barWidth={24} numCol={bwMode ? INK : '#B45309'} denCol={bwMode ? INK : '#1D4ED8'} />

          <rect x="10" y="198" width="220" height="24" rx="12" fill={lightMode ? '#FFFFFF' : '#FACC15'} stroke={INK} strokeWidth="2" />
          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.6" fill={INK}>
            ★만능 공식★ ÷ ● = × (1 / ●)!
          </text>
        </svg>
      );

    /* 08: 3/5 ÷ 2 함정 (6/5 ❌ -> 3/10 ⭕) */
    case 'fracdiv6_1_mul_instead_trap':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF1F2')} />
          <rect x="0" y="0" width="240" height="10" fill={bwMode ? '#CBD5E1' : '#FACC15'} />
          {[0, 24, 48, 72, 96, 120, 144, 168, 192, 216].map((sx) => (
            <polygon key={sx} points={`${sx},10 ${sx + 12},10 ${sx + 18},0 ${sx + 6},0`} fill={bwMode ? INK : '#DC2626'} />
          ))}

          <text x="120" y="31" textAnchor="middle" className="font-game" fontSize="13.8" fill={bwMode ? INK : '#DC2626'}>
            경보! <tspan fill={INK}>3/5 ÷ 2 = 6/5 ❌</tspan>
          </text>

          {/* Left disaster card */}
          <rect x="11" y="45" width="104" height="142" rx="8" fill={shadowInk} />
          <rect x="8" y="42" width="104" height="142" rx="8" fill={lightMode ? '#FFFFFF' : '#FFE4E6'} stroke={bwMode ? INK : '#DC2626'} strokeWidth="2.4" />
          <text x="60" y="59" textAnchor="middle" className="font-game" fontSize="9.4" fill={bwMode ? INK : '#DC2626'}>
            나눴는데 2배 커져?!
          </text>
          <SkeletonJMan x={36} y={108} scale={0.78} bwMode={bwMode} />
          <Frac x={84} y={110} num="3×2" den={5} size={14} barWidth={30} numCol={bwMode ? INK : '#DC2626'} denCol={INK} />
          <line x1="66" y1="88" x2="102" y2="128" stroke={bwMode ? INK : '#DC2626'} strokeWidth="3.2" strokeLinecap="round" />
          <text x="60" y="175" textAnchor="middle" className="font-game" fontSize="10" fill={bwMode ? INK : '#DC2626'}>
            분자 곱셈 참사 ❌
          </text>

          {/* Right winner card */}
          <rect x="131" y="45" width="104" height="142" rx="8" fill={shadowInk} />
          <rect x="128" y="42" width="104" height="142" rx="8" fill={lightMode ? '#FFFFFF' : '#DCFCE7'} stroke={bwMode ? INK : '#059669'} strokeWidth="2.4" />
          <text x="180" y="59" textAnchor="middle" className="font-game" fontSize="9.4" fill={bwMode ? INK : '#047857'}>
            나누는 2는 분모로!
          </text>
          <Stickman x={152} y={102} scale={0.76} pose="sunglasses" bwMode={bwMode} />
          <Frac x={204} y={96} num={3} den="5×2" size={14} barWidth={30} numCol={bwMode ? INK : '#EA580C'} denCol={bwMode ? INK : '#047857'} />
          <circle cx="200" cy="144" r="19" fill="#FFFFFF" stroke={bwMode ? INK : '#059669'} strokeWidth="2.2" />
          <Frac x={200} y={144} num={3} den={10} size={14.5} barWidth={22} numCol={bwMode ? INK : '#047857'} denCol={bwMode ? INK : '#047857'} />
          <text x="180" y="175" textAnchor="middle" className="font-game" fontSize="10.2" fill={bwMode ? INK : '#047857'}>
            분모 ×2 정답 ⭕
          </text>

          <rect x="10" y="198" width="220" height="24" rx="12" fill={lightMode ? '#FFFFFF' : '#DC2626'} stroke={INK} strokeWidth="2" />
          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.2" fill={lightMode ? INK : '#FFFFFF'}>
            나누는 수는 아래(분모)로! 3/(5×2) = 3/10!
          </text>
        </svg>
      );

    /* 09: 9/4 ÷ 6 = 9/4 × 1/6 = 3/8 — DARK SLATE LASER ARENA */
    case 'fracdiv6_1_improper_div_nat':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={lightMode ? '#FFFFFF' : '#1E293B'} />
          {!lightMode && (
            <polygon points="0,0 240,0 240,36 0,36" fill="#0F172A" opacity="0.7" />
          )}

          <text x="120" y="25" textAnchor="middle" className="font-mono-num font-bold" fontSize="14.5" fill={lightMode ? INK : '#FDE047'}>
            9/4 ÷ 6  →  9/4 × 1/6
          </text>

          {/* White laser X-cancel arena */}
          <rect x="13" y="45" width="216" height="140" rx="8" fill={lightMode ? '#CBD5E1' : '#34D399'} />
          <rect x="10" y="42" width="216" height="140" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />

          <text x="40" y="64" textAnchor="middle" className="font-game" fontSize="10" fill={bwMode ? INK : '#DC2626'}>
            X약분 빔!
          </text>
          <Stickman x={40} y={102} scale={0.8} pose="hero" bwMode={bwMode} />

          {/* Giant X-cancel equation */}
          <Frac
            x={102}
            y={112}
            num={9}
            den={4}
            size={21}
            barWidth={28}
            numCol={bwMode ? INK : '#EA580C'}
            denCol={bwMode ? INK : '#1D4ED8'}
            crossNumCol={bwMode ? INK : '#DC2626'}
          />
          <text x="128" y="117" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>×</text>
          <Frac
            x={154}
            y={112}
            num={1}
            den={6}
            size={21}
            barWidth={28}
            numCol={bwMode ? INK : '#EA580C'}
            denCol={bwMode ? INK : '#1D4ED8'}
            crossDenCol={bwMode ? INK : '#DC2626'}
          />
          <line x1="102" y1="92" x2="154" y2="134" stroke={bwMode ? INK : '#DC2626'} strokeWidth="2.5" strokeDasharray="3 2" />
          <CancelCircle x={102} y={73} val={3} color="#DC2626" bwMode={bwMode} />
          <CancelCircle x={154} y={154} val={2} color="#DC2626" bwMode={bwMode} />
          <text x="176" y="117" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>=</text>
          <circle cx="204" cy="112" r="20" fill={bwMode ? '#FFFFFF' : '#D1FAE5'} stroke={bwMode ? INK : '#059669'} strokeWidth="2.4" />
          <Frac x={204} y={112} num={3} den={8} size={20} barWidth={26} numCol={bwMode ? INK : '#059669'} denCol={bwMode ? INK : '#059669'} />

          <rect x="10" y="198" width="220" height="24" rx="12" fill={lightMode ? '#FFFFFF' : '#10B981'} stroke={INK} strokeWidth="2" />
          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.2" fill={INK}>
            ÷6 → ×1/6 변신 뒤 9↔6 약분 = 3/8!
          </text>
        </svg>
      );

    /* 10: 2와 2/3 ÷ 4 = 2/3 */
    case 'fracdiv6_1_mixed_div_nat':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF9C3')} />

          {/* Step 1 transformation ribbon card */}
          <rect x="13" y="14" width="216" height="54" rx="8" fill={shadowInk} />
          <rect x="10" y="11" width="216" height="54" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="20" y="25" className="font-game" fontSize="8.8" fill={bwMode ? INK : '#D97706'}>
            ① 가분수 변신!
          </text>
          <Frac x={54} y={41} whole={2} num={2} den={3} size={15} barWidth={20} wholeCol={bwMode ? INK : '#047857'} numCol={bwMode ? INK : '#EA580C'} denCol={bwMode ? INK : '#1D4ED8'} />
          <text x="96" y="46" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>÷4 →</text>
          <Frac x={138} y={41} num={8} den={3} size={16} barWidth={22} numCol={bwMode ? INK : '#EA580C'} denCol={bwMode ? INK : '#1D4ED8'} />
          <text x="166" y="46" textAnchor="middle" className="font-game" fontSize="14.5" fill={bwMode ? INK : '#059669'}>×</text>
          <Frac x={194} y={41} num={1} den={4} size={16} barWidth={22} numCol={bwMode ? INK : '#EA580C'} denCol={bwMode ? INK : '#1D4ED8'} />

          {/* Step 2 action arena */}
          <rect x="13" y="81" width="216" height="106" rx="8" fill={shadowInk} />
          <rect x="10" y="78" width="216" height="106" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.5" />
          <text x="40" y="96" textAnchor="middle" className="font-game" fontSize="9.4" fill={bwMode ? INK : '#1D4ED8'}>
            ② X약분!
          </text>
          <Stickman x={40} y={122} scale={0.8} pose="sunglasses" bwMode={bwMode} />

          <Frac
            x={102}
            y={132}
            num={8}
            den={3}
            size={21}
            barWidth={26}
            numCol={bwMode ? INK : '#EA580C'}
            denCol={bwMode ? INK : '#1D4ED8'}
            crossNumCol={bwMode ? INK : '#2563EB'}
          />
          <text x="128" y="137" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>×</text>
          <Frac
            x={154}
            y={132}
            num={1}
            den={4}
            size={21}
            barWidth={26}
            numCol={bwMode ? INK : '#EA580C'}
            denCol={bwMode ? INK : '#1D4ED8'}
            crossDenCol={bwMode ? INK : '#2563EB'}
          />
          <line x1="102" y1="112" x2="154" y2="152" stroke={bwMode ? INK : '#2563EB'} strokeWidth="2.4" strokeDasharray="3 2" />
          <CancelCircle x={102} y={95} val={2} color="#2563EB" bwMode={bwMode} />
          <CancelCircle x={154} y={169} val={1} color="#2563EB" bwMode={bwMode} />
          <text x="176" y="137" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>=</text>
          <circle cx="204" cy="132" r="20" fill={bwMode ? '#FFFFFF' : '#D1FAE5'} stroke={bwMode ? INK : '#059669'} strokeWidth="2.4" />
          <Frac x={204} y={132} num={2} den={3} size={20} barWidth={26} numCol={bwMode ? INK : '#059669'} denCol={bwMode ? INK : '#059669'} />

          <rect x="10" y="198" width="220" height="24" rx="12" fill={lightMode ? '#FFFFFF' : '#D97706'} stroke={INK} strokeWidth="2" />
          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.2" fill={lightMode ? INK : '#FFFFFF'}>
            대분수는 가분수 변신 후 × 1/자연수!
          </text>
        </svg>
      );

    /* 11: 4와 1/3 ÷ 2 함정 */
    case 'fracdiv6_1_mixed_split_trap':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF1F2')} />
          <rect x="0" y="0" width="240" height="10" fill={bwMode ? '#CBD5E1' : '#FACC15'} />
          {[0, 24, 48, 72, 96, 120, 144, 168, 192, 216].map((sx) => (
            <polygon key={sx} points={`${sx},10 ${sx + 12},10 ${sx + 18},0 ${sx + 6},0`} fill={bwMode ? INK : '#DC2626'} />
          ))}

          <text x="120" y="31" textAnchor="middle" className="font-game" fontSize="13.8" fill={bwMode ? INK : '#DC2626'}>
            함정! <tspan fill={INK}>4와 1/3 ÷ 2 = ?</tspan>
          </text>

          {/* Left disaster card */}
          <rect x="11" y="45" width="104" height="142" rx="8" fill={shadowInk} />
          <rect x="8" y="42" width="104" height="142" rx="8" fill={lightMode ? '#FFFFFF' : '#FFE4E6'} stroke={bwMode ? INK : '#DC2626'} strokeWidth="2.4" />
          <text x="60" y="59" textAnchor="middle" className="font-game" fontSize="9.8" fill={bwMode ? INK : '#DC2626'}>
            1/3 어쩔 건데!!
          </text>
          <Stickman x={38} y={108} scale={0.78} pose="angry" bwMode={bwMode} />
          <Frac x={88} y={114} whole={2} num={1} den={3} size={16} barWidth={22} wholeCol={bwMode ? INK : '#DC2626'} numCol={bwMode ? INK : '#DC2626'} denCol={bwMode ? INK : '#DC2626'} />
          <line x1="64" y1="92" x2="104" y2="136" stroke={bwMode ? INK : '#DC2626'} strokeWidth="3.2" strokeLinecap="round" />
          <text x="60" y="175" textAnchor="middle" className="font-game" fontSize="9.8" fill={bwMode ? INK : '#DC2626'}>
            자연수만 나누기 ❌
          </text>

          {/* Right winner card */}
          <rect x="131" y="45" width="104" height="142" rx="8" fill={shadowInk} />
          <rect x="128" y="42" width="104" height="142" rx="8" fill={lightMode ? '#FFFFFF' : '#DCFCE7'} stroke={bwMode ? INK : '#059669'} strokeWidth="2.4" />
          <text x="180" y="59" textAnchor="middle" className="font-game" fontSize="9.6" fill={bwMode ? INK : '#047857'}>
            통째로 13/3 변신!
          </text>
          <Stickman x={150} y={106} scale={0.76} pose="sunglasses" bwMode={bwMode} />
          <text x="196" y="88" textAnchor="middle" className="font-mono-num font-bold" fontSize="11.2" fill={INK}>
            13/3 × 1/2
          </text>
          <circle cx="198" cy="136" r="22" fill="#FFFFFF" stroke={bwMode ? INK : '#059669'} strokeWidth="2.2" />
          <Frac x={202} y={136} whole={2} num={1} den={6} size={15} barWidth={18} wholeCol={bwMode ? INK : '#047857'} numCol={bwMode ? INK : '#EA580C'} denCol={bwMode ? INK : '#1D4ED8'} />
          <text x="180" y="175" textAnchor="middle" className="font-game" fontSize="10.2" fill={bwMode ? INK : '#047857'}>
            2와 1/6 정답 ⭕
          </text>

          <rect x="10" y="198" width="220" height="24" rx="12" fill={lightMode ? '#FFFFFF' : '#DC2626'} stroke={INK} strokeWidth="2" />
          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.2" fill={lightMode ? INK : '#FFFFFF'}>
            대분수는 통째로 가분수 변신 후 계산!
          </text>
        </svg>
      );

    /* 12: 6/8 ÷ 3 기약분수 약분 깜빡 함정 */
    case 'fracdiv6_1_forget_reduce_trap':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF1F2')} />
          <rect x="0" y="0" width="240" height="10" fill={bwMode ? '#CBD5E1' : '#FACC15'} />
          {[0, 24, 48, 72, 96, 120, 144, 168, 192, 216].map((sx) => (
            <polygon key={sx} points={`${sx},10 ${sx + 12},10 ${sx + 18},0 ${sx + 6},0`} fill={bwMode ? INK : '#DC2626'} />
          ))}

          <text x="120" y="31" textAnchor="middle" className="font-mono-num font-bold" fontSize="14.5" fill={INK}>
            6/8 ÷ 3 = <tspan fill={bwMode ? INK : '#DC2626'}>6/24</tspan> 끝?!
          </text>

          {/* Main white stop-sign cancel card */}
          <rect x="13" y="45" width="216" height="140" rx="8" fill={shadowInk} />
          <rect x="10" y="42" width="216" height="140" rx="8" fill="#FFFFFF" stroke={bwMode ? INK : '#DC2626'} strokeWidth="2.5" />

          <text x="46" y="64" textAnchor="middle" className="font-game" fontSize="9.8" fill={bwMode ? INK : '#DC2626'}>
            잠깐! 멈추지 마!
          </text>
          <Stickman x={44} y={108} scale={0.82} pose="panic" bwMode={bwMode} />

          <Frac x={110} y={118} num={6} den={24} size={20} barWidth={30} crossNumCol={bwMode ? INK : '#DC2626'} crossDenCol={bwMode ? INK : '#DC2626'} />
          <CancelCircle x={134} y={95} val={1} color="#DC2626" bwMode={bwMode} />
          <CancelCircle x={134} y={142} val={4} color="#DC2626" bwMode={bwMode} />
          <text x="158" y="122" textAnchor="middle" className="font-game" fontSize="12.5" fill={bwMode ? INK : '#DC2626'}>
            ÷6→
          </text>
          <polygon
            points="188,80 191,72 197,77 200,70 203,77 209,72 212,80"
            fill={bwMode ? '#E2E8F0' : '#FACC15'}
            stroke={INK}
            strokeWidth="1.4"
          />
          <circle cx="200" cy="118" r="21" fill={bwMode ? '#FFFFFF' : '#D1FAE5'} stroke={bwMode ? INK : '#059669'} strokeWidth="2.4" />
          <Frac x={200} y={118} num={1} den={4} size={22} barWidth={26} numCol={bwMode ? INK : '#059669'} denCol={bwMode ? INK : '#059669'} />
          <text x="200" y="158" textAnchor="middle" className="font-game" fontSize="10.2" fill={bwMode ? INK : '#059669'}>
            기약분수!
          </text>

          <rect x="10" y="198" width="220" height="24" rx="12" fill={lightMode ? '#FFFFFF' : '#DC2626'} stroke={INK} strokeWidth="2" />
          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.2" fill={lightMode ? INK : '#FFFFFF'}>
            6/24에서 끝내면 감점! 약분 → 1/4!
          </text>
        </svg>
      );

    /* 13: 도형 응용 넓이 ÷ 가로 */
    case 'fracdiv6_1_area_length':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />

          {/* Hard-shadow rectangle problem card */}
          <rect x="75" y="19" width="152" height="64" rx="6" fill={shadowInk} />
          <rect x="72" y="16" width="152" height="64" rx="6" fill={bwMode ? '#FFFFFF' : '#EDE9FE'} stroke={INK} strokeWidth="2.5" />
          <text x="148" y="53" textAnchor="middle" className="font-game" fontSize="13" fill={bwMode ? INK : '#6D28D9'}>
            넓이 = 2와 4/5 cm²
          </text>
          <text x="148" y="99" textAnchor="middle" className="font-game" fontSize="11.2" fill={INK}>
            가로 = 7 cm
          </text>
          <text x="60" y="54" textAnchor="middle" className="font-game" fontSize="18" fill={bwMode ? INK : '#DC2626'}>
            ?
          </text>
          <Stickman x={32} y={48} scale={0.78} pose="happy" bwMode={bwMode} />

          {/* White calculation podium */}
          <rect x="13" y="115" width="216" height="72" rx="8" fill={shadowInk} />
          <rect x="10" y="112" width="216" height="72" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.5" />
          <Frac x={44} y={148} num={14} den={5} size={17} barWidth={26} numCol={bwMode ? INK : '#EA580C'} denCol={bwMode ? INK : '#1D4ED8'} crossNumCol={bwMode ? INK : '#7C3AED'} />
          <text x="72" y="153" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>×</text>
          <Frac x={98} y={148} num={1} den={7} size={17} barWidth={24} numCol={bwMode ? INK : '#EA580C'} denCol={bwMode ? INK : '#1D4ED8'} crossDenCol={bwMode ? INK : '#7C3AED'} />
          <CancelCircle x={44} y={124} val={2} color="#7C3AED" bwMode={bwMode} />
          <CancelCircle x={98} y={173} val={1} color="#7C3AED" bwMode={bwMode} />
          <text x="128" y="153" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>=</text>
          <circle cx="164" cy="148" r="20" fill={bwMode ? '#FFFFFF' : '#EDE9FE'} stroke={bwMode ? INK : '#7C3AED'} strokeWidth="2.4" />
          <Frac x={164} y={148} num={2} den={5} size={19} barWidth={24} numCol={bwMode ? INK : '#6D28D9'} denCol={bwMode ? INK : '#1D4ED8'} />
          <text x="202" y="154" textAnchor="middle" className="font-game" fontSize="14.5" fill={bwMode ? INK : '#6D28D9'}>
            cm!
          </text>

          <rect x="10" y="198" width="220" height="24" rx="12" fill={lightMode ? '#FFFFFF' : '#7C3AED'} stroke={INK} strokeWidth="2" />
          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.2" fill={lightMode ? INK : '#FFFFFF'}>
            직사각형 세로 = 넓이 ÷ 가로! (2 4/5 ÷ 7)
          </text>
        </svg>
      );

    /* 14: 단위량 문장제 */
    case 'fracdiv6_1_unit_rate':
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />

          {/* Hard-shadow 5m wire card */}
          <rect x="13" y="14" width="216" height="84" rx="8" fill={shadowInk} />
          <rect x="10" y="11" width="216" height="84" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="29" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
            철사 <tspan fill={bwMode ? INK : '#6D28D9'}>5m = 3과 3/4 kg</tspan> → 1m는?
          </text>
          <line x1="24" y1="50" x2="212" y2="50" stroke={bwMode ? INK : '#7C3AED'} strokeWidth="5" strokeLinecap="round" />
          <line x1="24" y1="50" x2="61.6" y2="50" stroke={bwMode ? INK : '#F97316'} strokeWidth="6" strokeLinecap="round" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <line key={i} x1={24 + i * 37.6} y1="42" x2={24 + i * 37.6} y2="58" stroke={INK} strokeWidth="2" />
          ))}
          <text x="43" y="72" textAnchor="middle" className="font-game" fontSize="9.8" fill={bwMode ? INK : '#EA580C'}>
            요 1m!
          </text>
          <text x="148" y="77" textAnchor="middle" className="font-game" fontSize="10.2" fill={bwMode ? INK : '#DC2626'}>
            ‘1m당’ = (무게) ÷ (길이 5m)!
          </text>

          {/* Happy J-man + white calculation podium */}
          <Stickman x={30} y={132} scale={0.74} pose="happy" bwMode={bwMode} />

          <rect x="57" y="112" width="172" height="72" rx="8" fill={shadowInk} />
          <rect x="54" y="109" width="172" height="72" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.5" />
          <Frac x={80} y={145} num={15} den={4} size={16} barWidth={24} numCol={bwMode ? INK : '#EA580C'} denCol={bwMode ? INK : '#1D4ED8'} crossNumCol={bwMode ? INK : '#7C3AED'} />
          <text x="103" y="150" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>×</text>
          <Frac x={125} y={145} num={1} den={5} size={16} barWidth={22} numCol={bwMode ? INK : '#EA580C'} denCol={bwMode ? INK : '#1D4ED8'} crossDenCol={bwMode ? INK : '#7C3AED'} />
          <CancelCircle x={80} y={122} val={3} color="#7C3AED" bwMode={bwMode} />
          <CancelCircle x={125} y={169} val={1} color="#7C3AED" bwMode={bwMode} />
          <text x="149" y="150" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>=</text>
          <circle cx="180" cy="145" r="19" fill={bwMode ? '#FFFFFF' : '#EDE9FE'} stroke={bwMode ? INK : '#7C3AED'} strokeWidth="2.3" />
          <Frac x={180} y={145} num={3} den={4} size={18} barWidth={22} numCol={bwMode ? INK : '#6D28D9'} denCol={bwMode ? INK : '#1D4ED8'} />
          <text x="210" y="150" textAnchor="middle" className="font-game" fontSize="12.5" fill={bwMode ? INK : '#6D28D9'}>
            kg
          </text>

          <rect x="10" y="198" width="220" height="24" rx="12" fill={lightMode ? '#FFFFFF' : '#7C3AED'} stroke={INK} strokeWidth="2" />
          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.2" fill={lightMode ? INK : '#FFFFFF'}>
            ‘1m당’ 구할 땐 단위(m)가 무조건 ÷ 뒤로!
          </text>
        </svg>
      );

    /* 15: 보스전 */
    case 'fracdiv6_1_boss': {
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

          <g transform="translate(46, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill={bwMode ? INK : '#DC2626'}>
              1관문
            </text>
            <text x="-1" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              4와1/2 m
            </text>
            <text x="-1" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill={bwMode ? INK : '#2563EB'}>
              가분수 변신?
            </text>
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill={bwMode ? INK : '#DC2626'}>
              2관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              6도막 자름
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="8.6" fill={bwMode ? INK : '#2563EB'}>
              한 도막(m)?
            </text>
          </g>
          <g transform="translate(194, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill={bwMode ? INK : '#DC2626'}>
              3관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              정사각 4변
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill={bwMode ? INK : '#2563EB'}>
              한 변(m)?
            </text>
          </g>

          <g transform="translate(36, 134) scale(0.76)">
            <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke={bwMode ? INK : lightMode ? INK : '#FACC15'} strokeWidth="3" />
            <path d="M 0 -14 C -2 -23, 8 -23, 5 -14" fill="none" stroke={bwMode ? INK : lightMode ? INK : '#FACC15'} strokeWidth="2.4" strokeLinecap="round" />
            <rect x="-13" y="-7" width="26" height="4" rx="1" fill={bwMode ? INK : '#EF4444'} />
            <path d="M -13 -5 L -22 -9 M -13 -3 L -21 -2" stroke={bwMode ? INK : '#EF4444'} strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="-4" cy="0" r="1.8" fill={INK} />
            <circle cx="4" cy="0" r="1.8" fill={INK} />
            <path d="M -4 6 Q 0 9 4 6" fill="none" stroke={INK} strokeWidth="1.8" />
            <line x1="0" y1="14" x2="0" y2="38" stroke={bossStroke} strokeWidth="4.4" strokeLinecap="round" />
            <path d="M 0 21 L 24 16" stroke={bossStroke} strokeWidth="3.2" strokeLinecap="round" />
            <path d="M 0 21 L -14 29" stroke={bossStroke} strokeWidth="3.2" strokeLinecap="round" />
            <line x1="0" y1="38" x2="-9" y2="55" stroke={bossStroke} strokeWidth="3.4" strokeLinecap="round" />
            <line x1="0" y1="38" x2="9" y2="55" stroke={bossStroke} strokeWidth="3.4" strokeLinecap="round" />
            <ellipse cx="-11" cy="57" rx="5.5" ry="3.2" fill={bwMode ? INK : '#7C3AED'} stroke={lightMode ? INK : '#FFFFFF'} strokeWidth="1.2" />
            <ellipse cx="11" cy="57" rx="5.5" ry="3.2" fill={bwMode ? INK : '#7C3AED'} stroke={lightMode ? INK : '#FFFFFF'} strokeWidth="1.2" />
          </g>

          <text x="144" y="120" textAnchor="middle" className="font-game" fontSize="9.6" fill={bossTextColor}>
            “가분수 변신 후 ÷자연수는 ×1/수!”
          </text>

          <rect x="64" y="132" width="164" height="60" rx="2" fill={bossShadow} />
          <rect x="61" y="129" width="164" height="60" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <g transform="translate(91, 159) scale(0.88)">
            <rect x="-10" y="-22" width="20" height="18" rx="1.5" fill={bwMode ? '#FFFFFF' : '#FFF7ED'} stroke={bwMode ? INK : '#EA580C'} strokeWidth="2" strokeDasharray="3 2" />
            <line x1="-13" y1="0" x2="13" y2="0" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
            <rect x="-10" y="4" width="20" height="18" rx="1.5" fill={bwMode ? '#FFFFFF' : '#EFF6FF'} stroke={bwMode ? INK : '#1D4ED8'} strokeWidth="2" strokeDasharray="3 2" />
          </g>
          <g transform="translate(143, 159) scale(0.88)">
            <rect x="-10" y="-22" width="20" height="18" rx="1.5" fill={bwMode ? '#FFFFFF' : '#FFF7ED'} stroke={bwMode ? INK : '#EA580C'} strokeWidth="2" strokeDasharray="3 2" />
            <line x1="-13" y1="0" x2="13" y2="0" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
            <rect x="-10" y="4" width="20" height="18" rx="1.5" fill={bwMode ? '#FFFFFF' : '#EFF6FF'} stroke={bwMode ? INK : '#1D4ED8'} strokeWidth="2" strokeDasharray="3 2" />
          </g>
          <g transform="translate(195, 159) scale(0.88)">
            <rect x="-10" y="-22" width="20" height="18" rx="1.5" fill={bwMode ? '#FFFFFF' : '#FFF7ED'} stroke={bwMode ? INK : '#EA580C'} strokeWidth="2" strokeDasharray="3 2" />
            <line x1="-13" y1="0" x2="13" y2="0" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
            <rect x="-10" y="4" width="20" height="18" rx="1.5" fill={bwMode ? '#FFFFFF' : '#EFF6FF'} stroke={bwMode ? INK : '#1D4ED8'} strokeWidth="2" strokeDasharray="3 2" />
          </g>

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="12" fill={bossTextColor}>
            빈칸 3개 정답을 머릿속으로 외쳐 보자!
          </text>
        </svg>
      );
    }

    /* 16: 칭찬 카드 */
    case 'fracdiv6_1_praise': {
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
            fill={bwMode ? '#E2E8F0' : goldAccent}
            stroke={bwMode ? INK : lightMode ? INK : '#FACC15'}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <text x="120" y="46" textAnchor="middle" className="font-game" fontSize="14.5" fill={goldText}>
            6학년 1학기 1단원 완주!!
          </text>

          <g transform="translate(64, 90)">
            <path d="M -16 24 Q 0 14 16 24 L 22 36 L -22 36 Z" fill={bwMode ? '#CBD5E1' : '#EF4444'} stroke={INK} strokeWidth="1.8" />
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
              fill={bwMode ? '#FFFFFF' : lightMode ? '#FEF08A' : '#FACC15'}
              stroke={INK}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <text x="0" y="-2" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
              SSR!
            </text>
            <rect x="-4" y="13" width="8" height="10" fill={bwMode ? '#CBD5E1' : goldAccent} stroke={INK} strokeWidth="1.6" />
            <rect x="-14" y="23" width="28" height="8" rx="1.5" fill={bwMode ? '#E2E8F0' : goldAccent} stroke={INK} strokeWidth="1.8" />
          </g>

          <rect x="23" y="121" width="198" height="68" rx="4" fill={lightMode ? '#CBD5E1' : '#000000'} />
          <rect x="20" y="118" width="198" height="68" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="119" y="138" textAnchor="middle" className="font-game" fontSize="12.5" fill={bwMode ? INK : '#1D4ED8'}>
            멋진 도전자, 분수의 나눗셈 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10.2" fill={bwMode ? INK : '#334155'}>
            6-1 분수의 나눗셈 17장 완전 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill={bwMode ? INK : '#DC2626'}>
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 분수 나눗셈 챔피언 등극!!
          </text>
        </svg>
      );
    }

    default:
      return null;
  }
};
