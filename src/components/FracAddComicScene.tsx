import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';

interface FracAddComicSceneProps {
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

type StickPose = 'sunglasses' | 'happy' | 'headband' | 'hero' | 'panic' | 'crying' | 'strain' | 'punch';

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
  const hasHeadband = pose === 'headband' || isHero || pose === 'punch';

  const resolvedArmL: [number, number] = armL ?? [-14, 24];
  const resolvedArmR: [number, number] = armR ?? [14, 10];
  const resolvedLegL: [number, number] = legL ?? [-9, 50];
  const resolvedLegR: [number, number] = legR ?? [9, 50];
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
          <path d="M -7 -2 Q -4.5 -5 -2 -2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M 2 -2 Q 4.5 -5 7 -2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M -5 4.5 Q 0 10 5 4.5 Z" fill="#EF4444" stroke={INK} strokeWidth="1.5" />
        </g>
      )}
      {pose === 'panic' && (
        <g>
          <circle cx="-4.8" cy="-2" r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
          <circle cx="-4.8" cy="-2" r="1" fill={INK} />
          <circle cx="4.8" cy="-2" r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
          <circle cx="4.8" cy="-2" r="1" fill={INK} />
          <ellipse cx="0" cy="6.2" rx="3.2" ry="4" fill="#EF4444" stroke={INK} strokeWidth="1.5" />
        </g>
      )}
      {pose === 'crying' && (
        <g>
          <path d="M -7 -3 L -3.5 -0.5 L -7 2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M 7 -3 L 3.5 -0.5 L 7 2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M -7 2.5 L -11 12" stroke="#38BDF8" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M 7 2.5 L 11 12" stroke="#38BDF8" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="-11.5" cy="15" r="1.6" fill="#38BDF8" />
          <circle cx="11.5" cy="15" r="1.6" fill="#38BDF8" />
          <ellipse cx="0" cy="7.5" rx="3" ry="2.2" fill="#EF4444" />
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

/* 감전 뼈다귀 J-man */
const SkeletonJollaman: React.FC<{ x: number; y: number; scale?: number }> = ({
  x,
  y,
  scale = 1,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <path d="M -9 -14 L -5 -21 L 0 -15 L 5 -21 L 9 -14" fill="none" stroke="#FACC15" strokeWidth="2.2" />
    <circle cx="0" cy="0" r="13" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
    <circle cx="-4.8" cy="-2" r="2.1" fill={INK} />
    <circle cx="4.8" cy="-2" r="2.1" fill={INK} />
    <line x1="0" y1="13" x2="0" y2="36" stroke="#FFFFFF" strokeWidth="3.8" strokeLinecap="round" />
    <line x1="0" y1="13" x2="0" y2="36" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
    <line x1="-6" y1="20" x2="6" y2="20" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
    <line x1="-5" y1="26" x2="5" y2="26" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
    <line x1="-4" y1="32" x2="4" y2="32" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
    <path d="M 0 18 L -16 10" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    <path d="M 0 18 L 16 10" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    <circle cx="-17" cy="10" r="3" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
    <circle cx="17" cy="10" r="3" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
    <line x1="0" y1="36" x2="-8" y2="50" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    <line x1="0" y1="36" x2="8" y2="50" stroke={INK} strokeWidth="3" strokeLinecap="round" />
    <ellipse cx="-10" cy="52" rx="5" ry="2.8" fill="#7C3AED" stroke={INK} strokeWidth="1.3" />
    <ellipse cx="10" cy="52" rx="5" ry="2.8" fill="#7C3AED" stroke={INK} strokeWidth="1.3" />
  </g>
);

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
  barColor?: string;
}> = ({
  x,
  y,
  num,
  den,
  whole,
  scale = 1,
  barWidth = 22,
  numColor = '#EA580C',
  denColor = '#1D4ED8',
  wholeColor = '#047857',
  barColor = INK,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {whole !== undefined && whole !== '' && (
      <text x={-barWidth / 2 - 9} y="7" textAnchor="middle" className="font-game" fontSize="21" fill={wholeColor}>
        {whole}
      </text>
    )}
    <text x="0" y="-5" textAnchor="middle" className="font-game" fontSize="16" fill={numColor}>
      {num}
    </text>
    <line x1={-barWidth / 2} y1="0" x2={barWidth / 2} y2="0" stroke={barColor} strokeWidth="2.4" strokeLinecap="round" />
    <text x="0" y="16" textAnchor="middle" className="font-game" fontSize="16" fill={denColor}>
      {den}
    </text>
  </g>
);

export const FracAddComicScene: React.FC<FracAddComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isLightPrint = inkMode !== 'full';
  const isBw = inkMode === 'bw_worksheet';

  const softBg = (hex: string) => (isLightPrint ? '#FFFFFF' : hex);
  const hlBg = (hex: string) => (isLightPrint ? '#F8FAFC' : hex);
  const shadowInk = isLightPrint ? '#CBD5E1' : INK;

  switch (sceneType) {
    /* 00. 4-2 분수의 덧셈과 뺄셈 도감 설명서 */
    case 'fracadd_guide': {
      const legend = [
        { color: '#2563EB', tag: '기본', rank: '★ N', desc: '덧셈·뺄셈 기초 (4장)' },
        { color: '#059669', tag: '필살', rank: '★★ R', desc: '올림·받아내림펀치 (4장)' },
        { color: '#D97706', tag: '핵심', rank: '★★★ SR', desc: '자연수−진분수 (1장)' },
        { color: '#EA580C', tag: '함정·도전', rank: '★★★ SR', desc: '분모덧셈·빈칸추리 (3장)' },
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
            <ellipse cx="-9" cy="54" rx="5" ry="2.8" fill="#7C3AED" stroke={INK} strokeWidth="1.2" />
            <ellipse cx="9" cy="54" rx="5" ry="2.8" fill="#7C3AED" stroke={INK} strokeWidth="1.2" />
          </g>

          <text x="136" y="23" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
            J-man 포카 도감!
          </text>
          <text x="136" y="40" textAnchor="middle" className="font-game" fontSize="9.8" fill="#EA580C">
            오늘도 숫자한테 당하는 J-man 모으기!
          </text>

          {/* 1. Order bar */}
          <rect x="12" y="54" width="220" height="30" rx="2" fill={shadowInk} />
          <rect x="10" y="52" width="220" height="30" rx="2" fill={isLightPrint ? '#FFFFFF' : '#FDE047'} stroke={INK} strokeWidth="2.2" />
          <text x="120" y="71" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            순서: 덧셈 → 함정 → 뺄셈·받아내림 → 완주
          </text>

          {/* 2. Role & Rarity Table */}
          <rect x="12" y="94" width="220" height="128" rx="2" fill={shadowInk} />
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

    /* 01. [선수학습] 단위분수 몇 개? (1/5 블록 3개 합체 = 3/5) */
    case 'fracadd_unit_count': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={INK} strokeWidth="2.2" />

          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill="#1D4ED8">
            조각 크기가 같아야 합체 가능!
          </text>

          {/* 5-slot fraction bar with crisp hard shadow */}
          <rect x="23" y="42" width="200" height="40" rx="2" fill={shadowInk} />
          <g transform="translate(20, 39)">
            {[0, 1, 2, 3, 4].map((i) => {
              const filled = i < 3;
              return (
                <g key={i}>
                  <rect
                    x={i * 40}
                    y="0"
                    width="40"
                    height="40"
                    fill={filled ? hlBg('#93C5FD') : '#FFFFFF'}
                    stroke={INK}
                    strokeWidth="2.2"
                  />
                  <Frac
                    x={i * 40 + 20}
                    y={20}
                    num={1}
                    den={5}
                    scale={0.78}
                    barWidth={16}
                    numColor={filled ? '#EA580C' : '#94A3B8'}
                    denColor={filled ? '#1D4ED8' : '#94A3B8'}
                  />
                </g>
              );
            })}
          </g>

          <path d="M 40 84 Q 70 112 128 118" fill="none" stroke="#EA580C" strokeWidth="2.4" />
          <path d="M 80 84 Q 100 106 132 116" fill="none" stroke="#EA580C" strokeWidth="2.4" />
          <path d="M 120 84 Q 126 102 136 114" fill="none" stroke="#EA580C" strokeWidth="2.4" />

          <Stickman x={48} y={144} scale={0.82} pose="happy" armL={[-13, 12]} armR={[16, -2]} legL={[-8, 38]} legR={[8, 38]} />

          <rect x="86" y="128" width="54" height="24" rx="4" fill={isLightPrint ? '#FFFFFF' : '#FED7AA'} stroke="#EA580C" strokeWidth="2" />
          <text x="113" y="144" textAnchor="middle" className="font-game" fontSize="11" fill="#EA580C">
            3개 합체!
          </text>

          <rect x="152" y="108" width="66" height="72" rx="4" fill={shadowInk} />
          <rect x="149" y="105" width="66" height="72" rx="4" fill={isLightPrint ? '#FFFFFF' : '#DCFCE7'} stroke={INK} strokeWidth="2.4" />
          <Frac x={182} y={141} num={3} den={5} scale={1.5} barWidth={28} numColor="#059669" denColor="#1D4ED8" />

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
            분모(5)=조각 크기! <tspan fill="#EA580C">분자(3)</tspan>=조각 개수!
          </text>
        </svg>
      );
    }

    /* 02. [선수학습] 1은 분모·분자가 같은 분수! (1 = 3/3 = 4/4 = 5/5) */
    case 'fracadd_whole_one': {
      const dark = !isLightPrint;
      const strokeC = dark ? '#FFFFFF' : INK;
      const titleC = dark ? '#FDE047' : '#B45309';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={dark ? '#0F172A' : '#FFFFFF'} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={dark ? '#334155' : INK} strokeWidth="2.2" />

          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill={titleC}>
            1은 분모에 맞춰 변신술!
          </text>

          <text x="42" y="116" textAnchor="middle" className="font-game" fontSize="72" fill={dark ? '#34D399' : '#047857'} stroke={dark ? '#FFFFFF' : INK} strokeWidth="2.2">
            1
          </text>
          <Stickman x={80} y={136} scale={0.68} pose="hero" armL={[-14, 14]} armR={[18, 0]} legL={[-8, 36]} legR={[8, 36]} strokeColor={strokeC} />

          <path d="M 96 108 Q 124 68 148 64" fill="none" stroke="#FB923C" strokeWidth="2.6" strokeDasharray="4 2" />
          <path d="M 96 116 L 148 114" fill="none" stroke="#60A5FA" strokeWidth="2.6" strokeDasharray="4 2" />
          <path d="M 96 124 Q 124 156 148 162" fill="none" stroke="#34D399" strokeWidth="2.6" strokeDasharray="4 2" />

          {/* 3 neon transformation cards */}
          {[
            { y: 40, n: 3, fill: '#FED7AA', cols: 3 },
            { y: 92, n: 4, fill: '#BFDBFE', cols: 4 },
            { y: 144, n: 5, fill: '#A7F3D0', cols: 5 },
          ].map((row) => (
            <g key={row.n}>
              <rect x="150" y={row.y + 2} width="80" height="40" rx="3" fill={dark ? '#000000' : '#CBD5E1'} />
              <rect x="148" y={row.y} width="80" height="40" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
              <Frac x={166} y={row.y + 20} num={row.n} den={row.n} scale={0.86} barWidth={18} />
              <g transform={`translate(184, ${row.y + 9})`}>
                {Array.from({ length: row.cols }).map((_, i) => (
                  <rect
                    key={i}
                    x={i * (36 / row.cols)}
                    y="0"
                    width={36 / row.cols}
                    height="22"
                    fill={hlBg(row.fill)}
                    stroke={INK}
                    strokeWidth="1.4"
                  />
                ))}
              </g>
            </g>
          ))}

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.2" fill={dark ? '#F8FAFC' : INK}>
            뺄셈할 땐 상대 <tspan fill={dark ? '#60A5FA' : '#2563EB'}>분모</tspan>를 보고 <tspan fill={dark ? '#34D399' : '#059669'}>1을 변신</tspan>시켜!
          </text>
        </svg>
      );
    }

    /* 03. [선수학습] 대분수 ↔ 가분수 순간 변신 (2 1/4 = 1 5/4 = 9/4) */
    case 'fracadd_mixed_improper': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={INK} strokeWidth="2.2" />

          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.2" fill="#047857">
            자연수 1이 넘어오면 분자 +분모!!
          </text>

          <rect x="13" y="38" width="218" height="72" rx="4" fill={shadowInk} />
          <rect x="10" y="35" width="218" height="72" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          <Frac x={44} y={76} whole={2} num={1} den={4} scale={1.14} />
          <path d="M 60 56 Q 88 38 118 54" fill="none" stroke="#EA580C" strokeWidth="2.4" />
          <path d="M 112 54 L 120 56 L 116 48" fill="none" stroke="#EA580C" strokeWidth="2.2" strokeLinecap="round" />
          <text x="88" y="48" textAnchor="middle" className="font-game" fontSize="9.5" fill="#EA580C">
            1→+4!
          </text>

          <Frac x={126} y={76} whole={1} num={5} den={4} scale={1.14} />
          <path d="M 142 56 Q 170 38 196 54" fill="none" stroke="#2563EB" strokeWidth="2.4" />
          <path d="M 190 54 L 198 56 L 194 48" fill="none" stroke="#2563EB" strokeWidth="2.2" strokeLinecap="round" />
          <text x="170" y="48" textAnchor="middle" className="font-game" fontSize="9.5" fill="#2563EB">
            또+4!
          </text>

          <Frac x={204} y={76} num={9} den={4} scale={1.2} numColor="#059669" />

          <g transform="translate(14, 126)">
            <rect x="0" y="0" width="52" height="28" fill={hlBg('#A7F3D0')} stroke={INK} strokeWidth="2" />
            <text x="26" y="18" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
              1 (4칸)
            </text>
            <rect x="58" y="0" width="56" height="28" fill={hlBg('#FDE047')} stroke={INK} strokeWidth="2" strokeDasharray="3 2" />
            {[1, 2, 3].map((k) => (
              <line key={k} x1={58 + k * 14} y1="0" x2={58 + k * 14} y2="28" stroke={INK} strokeWidth="1.4" />
            ))}
            <text x="86" y="43" textAnchor="middle" className="font-game" fontSize="10" fill="#EA580C">
              쪼개면 +4조각!
            </text>
            <rect x="120" y="0" width="14" height="28" fill={hlBg('#FED7AA')} stroke={INK} strokeWidth="2" />
            <rect x="134" y="0" width="42" height="28" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="2 2" />
          </g>

          <Stickman x={212} y={142} scale={0.62} pose="sunglasses" armL={[-13, 14]} armR={[14, 6]} legL={[-7, 34]} legR={[7, 34]} />

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.2" fill={INK}>
            자연수 1이 분자로 넘어가면 <tspan fill="#EA580C">분모만큼(+4)</tspan> 커져!
          </text>
        </svg>
      );
    }

    /* 04. 진분수의 덧셈 (분모 같을 때: 2/5 + 1/5 = 3/5) */
    case 'fracadd_proper_add': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF9C3')} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={INK} strokeWidth="2.2" />

          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill="#B45309">
            분모는 잠금! 분자끼리만 찰칵!
          </text>

          {/* Giant 5-slot magnet bar with hard drop shadow */}
          <rect x="23" y="37" width="200" height="32" rx="2" fill={shadowInk} />
          <g transform="translate(20, 34)">
            {[0, 1, 2, 3, 4].map((i) => (
              <rect
                key={i}
                x={i * 40}
                y="0"
                width="40"
                height="32"
                fill={i < 2 ? hlBg('#60A5FA') : i === 2 ? hlBg('#FB923C') : '#FFFFFF'}
                stroke={INK}
                strokeWidth="2.2"
              />
            ))}
            <text x="40" y="48" textAnchor="middle" className="font-game" fontSize="10.8" fill="#1D4ED8">
              2조각
            </text>
            <text x="100" y="48" textAnchor="middle" className="font-game" fontSize="10.8" fill="#EA580C">
              +1조각 찰칵!
            </text>
          </g>

          {/* Crisp white podium card */}
          <rect x="13" y="94" width="218" height="60" rx="4" fill={shadowInk} />
          <rect x="10" y="91" width="218" height="60" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          {/* Green answer highlight box inside podium */}
          <rect x="182" y="96" width="40" height="50" rx="3" fill={isLightPrint ? '#F8FAFC' : '#DCFCE7'} stroke="#059669" strokeWidth="2.2" />

          <Frac x={34} y={122} num={2} den={5} scale={1.12} />
          <text x="56" y="128" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>
            +
          </text>
          <Frac x={78} y={122} num={1} den={5} scale={1.12} />
          <text x="100" y="128" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>
            =
          </text>
          <Frac x={134} y={122} num="2+1" den={5} scale={1.08} barWidth={34} />
          <text x="167" y="128" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>
            =
          </text>
          <Frac x={202} y={122} num={3} den={5} scale={1.22} numColor="#059669" denColor="#1D4ED8" />

          {/* Lock badge pill at bottom + sunglasses J-man locking denominator 5 */}
          <rect x="17" y="164" width="152" height="22" rx="4" fill={shadowInk} />
          <rect x="15" y="162" width="152" height="22" rx="4" fill={isLightPrint ? '#FFFFFF' : '#DBEAFE'} stroke="#1D4ED8" strokeWidth="2" />
          <text x="91" y="177" textAnchor="middle" className="font-game" fontSize="10.8" fill="#1D4ED8">
            🔒 분모 5는 꼼짝 마! 잠금!
          </text>

          <Stickman x={202} y={161} scale={0.54} pose="sunglasses" armL={[-16, 10]} armR={[14, 2]} legL={[-7, 34]} legR={[7, 34]} />

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
            1/5이 <tspan fill="#EA580C">2개 + 1개 = 3개</tspan>니까 정답 <tspan fill="#059669">3/5</tspan>!
          </text>
        </svg>
      );
    }

    /* 05. [함정] 분모까지 더하면 대폭발 땡! (2/5 + 1/5 = 3/10 X) */
    case 'fracadd_denom_add_trap': {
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

          <text x="120" y="26" textAnchor="middle" className="font-game" fontSize="13.2" fill="#B91C1C">
            분모까지 더하면 대폭발 땡!!
          </text>

          {/* Wrong equation card */}
          <rect x="13" y="37" width="160" height="72" rx="4" fill={shadowInk} />
          <rect x="10" y="34" width="160" height="72" rx="4" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.4" />

          <Frac x={34} y={62} num={2} den={5} scale={1.1} />
          <text x="56" y="68" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
            +
          </text>
          <Frac x={78} y={62} num={1} den={5} scale={1.1} />
          <text x="100" y="68" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
            =
          </text>
          <Frac x={136} y={62} num={3} den={10} scale={1.18} numColor="#94A3B8" denColor="#DC2626" barWidth={26} />
          <line x1="118" y1="40" x2="154" y2="82" stroke="#DC2626" strokeWidth="3.8" strokeLinecap="round" />
          <line x1="154" y1="40" x2="118" y2="82" stroke="#DC2626" strokeWidth="3.8" strokeLinecap="round" />

          <path d="M 34 86 Q 84 100 132 86" fill="none" stroke="#DC2626" strokeWidth="2.2" strokeDasharray="3 2" />
          <text x="84" y="100" textAnchor="middle" className="font-game" fontSize="9.8" fill="#DC2626">
            5 + 5 = 10?! 절대 금지!
          </text>

          {/* Electrocuted Skeleton J-man */}
          <path d="M 184 44 L 190 52 L 183 56" fill="none" stroke="#FACC15" strokeWidth="2.4" />
          <path d="M 226 42 L 220 50 L 227 54" fill="none" stroke="#FACC15" strokeWidth="2.4" />
          <SkeletonJollaman x={205} y={56} scale={0.82} />

          {/* Comparison cards */}
          <rect x="13" y="121" width="102" height="62" rx="4" fill={shadowInk} />
          <rect x="10" y="118" width="102" height="62" rx="4" fill={isLightPrint ? '#FFFFFF' : '#ECFDF5'} stroke="#059669" strokeWidth="2.2" />
          <text x="61" y="136" textAnchor="middle" className="font-game" fontSize="11.2" fill="#059669">
            진짜 답 3/5 ⭕
          </text>
          <g transform="translate(21, 146)">
            {[0, 1, 2, 3, 4].map((i) => (
              <rect key={i} x={i * 16} y="0" width="16" height="24" fill={i < 3 ? '#34D399' : '#FFFFFF'} stroke={INK} strokeWidth="1.5" />
            ))}
          </g>

          <rect x="129" y="121" width="102" height="62" rx="4" fill={shadowInk} />
          <rect x="126" y="118" width="102" height="62" rx="4" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.2" />
          <text x="177" y="136" textAnchor="middle" className="font-game" fontSize="11.2" fill="#DC2626">
            망한 답 3/10 ❌
          </text>
          <g transform="translate(137, 146)">
            {Array.from({ length: 10 }).map((_, i) => (
              <rect key={i} x={i * 8} y="0" width="8" height="24" fill={i < 3 ? '#FCA5A5' : '#FFFFFF'} stroke={INK} strokeWidth="1.2" />
            ))}
          </g>

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.2" fill={INK}>
            더했는데 작아지면 땡! <tspan fill="#DC2626">분모는 절대 안 더해!</tspan>
          </text>
        </svg>
      );
    }

    /* 06. 합이 1을 넘는 진분수의 덧셈 (3/4 + 2/4 = 5/4 -> 1 1/4) */
    case 'fracadd_proper_carry': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={INK} strokeWidth="2.2" />

          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill="#047857">
            합이 1을 넘기면 대분수 변신!
          </text>

          {/* Top equation card with giant hero result */}
          <rect x="13" y="34" width="218" height="58" rx="4" fill={shadowInk} />
          <rect x="10" y="31" width="218" height="58" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <rect x="172" y="37" width="50" height="46" rx="3" fill={isLightPrint ? '#F8FAFC' : '#DCFCE7'} stroke="#059669" strokeWidth="2.2" />

          <Frac x={32} y={60} num={3} den={4} scale={1.08} />
          <text x="54" y="66" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
            +
          </text>
          <Frac x={76} y={60} num={2} den={4} scale={1.08} />
          <text x="98" y="66" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
            =
          </text>
          <Frac x={126} y={60} num={5} den={4} scale={1.16} numColor="#DC2626" />
          <path d="M 145 60 L 166 60" stroke="#059669" strokeWidth="3" strokeLinecap="round" />
          <path d="M 160 55 L 168 60 L 160 65" fill="none" stroke="#059669" strokeWidth="2.6" strokeLinecap="round" />
          <Frac x={204} y={60} whole={1} num={1} den={4} scale={1.18} barWidth={18} />

          {/* Overflowing bars */}
          <rect x="17" y="109" width="84" height="30" rx="2" fill={shadowInk} />
          <g transform="translate(14, 106)">
            {[0, 1, 2, 3].map((i) => (
              <rect
                key={`a-${i}`}
                x={i * 21}
                y="0"
                width="21"
                height="30"
                fill={i < 3 ? hlBg('#60A5FA') : hlBg('#FB923C')}
                stroke={INK}
                strokeWidth="2"
              />
            ))}
            <text x="42" y="45" textAnchor="middle" className="font-game" fontSize="10.2" fill="#047857">
              1판 꽉 참! (4/4=1)
            </text>
          </g>

          <rect x="109" y="109" width="72" height="30" rx="2" fill={shadowInk} />
          <g transform="translate(106, 106)">
            <rect x="0" y="0" width="18" height="30" fill={hlBg('#FB923C')} stroke={INK} strokeWidth="2" />
            {[1, 2, 3].map((i) => (
              <rect key={`b-${i}`} x={i * 18} y="0" width="18" height="30" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="3 2" />
            ))}
            <text x="36" y="45" textAnchor="middle" className="font-game" fontSize="10.2" fill="#EA580C">
              남은 1/4!
            </text>
          </g>

          {/* Summary badge left + hero cape J-man right */}
          <rect x="16" y="164" width="160" height="22" rx="4" fill={isLightPrint ? '#FFFFFF' : '#FEF08A'} stroke={INK} strokeWidth="2" />
          <text x="96" y="179" textAnchor="middle" className="font-game" fontSize="10.8" fill={INK}>
            5/4 = 4/4 + 1/4 = <tspan fill="#059669">1과 1/4</tspan>
          </text>

          <Stickman x={208} y={144} scale={0.78} pose="hero" armL={[-13, 12]} armR={[15, 2]} legL={[-7, 36]} legR={[7, 36]} />

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.2" fill={INK}>
            가분수 <tspan fill="#DC2626">5/4</tspan>는 <tspan fill="#047857">4/4(=1)</tspan> + <tspan fill="#EA580C">1/4</tspan> = <tspan fill="#059669">1과 1/4</tspan>!
          </text>
        </svg>
      );
    }

    /* 07. 자연수+진분수 & 받아올림 덧셈 (2 + 3/5 = 2 3/5, 2/5 + 1 4/5 = 2 1/5) */
    case 'fracadd_whole_plus_frac': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={INK} strokeWidth="2.2" />

          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.2" fill="#1D4ED8">
            자연수는 자연수 자리에 쏙!
          </text>

          {/* Top snap card + hero J-man */}
          <rect x="13" y="34" width="168" height="54" rx="4" fill={shadowInk} />
          <rect x="10" y="31" width="168" height="54" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="34" y="66" textAnchor="middle" className="font-game" fontSize="26" fill="#047857">
            2
          </text>
          <text x="58" y="64" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
            +
          </text>
          <Frac x={84} y={58} num={3} den={5} scale={1.06} />
          <text x="112" y="64" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
            =
          </text>
          <rect x="124" y="38" width="48" height="40" rx="3" fill={isLightPrint ? '#F8FAFC' : '#DCFCE7'} stroke="#059669" strokeWidth="2" />
          <Frac x={154} y={58} whole={2} num={3} den={5} scale={1.08} barWidth={18} />

          <Stickman x={208} y={44} scale={0.72} pose="happy" armL={[-16, 12]} armR={[14, 2]} legL={[-7, 36]} legR={[7, 36]} />

          {/* Bottom +1 balloon carry card */}
          <rect x="13" y="102" width="218" height="80" rx="4" fill={shadowInk} />
          <rect x="10" y="99" width="218" height="80" rx="4" fill={isLightPrint ? '#FFFFFF' : '#FFFBEB'} stroke="#EA580C" strokeWidth="2.4" />
          <text x="119" y="116" textAnchor="middle" className="font-game" fontSize="11.2" fill="#EA580C">
            분수가 1을 넘으면 자연수로 +1 풍선 점프!
          </text>

          <Frac x={32} y={151} num={2} den={5} scale={1.04} />
          <text x="53" y="157" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
            +
          </text>
          <Frac x={84} y={151} whole={1} num={4} den={5} scale={1.04} barWidth={18} />
          <text x="107" y="157" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
            =
          </text>
          <Frac x={140} y={151} whole={1} num={6} den={5} scale={1.04} barWidth={18} numColor="#DC2626" />

          <path d="M 142 130 Q 130 116 122 136" fill="none" stroke="#DC2626" strokeWidth="2.4" />
          <text x="132" y="128" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
            +1
          </text>

          <text x="166" y="157" textAnchor="middle" className="font-game" fontSize="15" fill="#059669">
            →
          </text>
          <rect x="176" y="129" width="46" height="44" rx="3" fill={isLightPrint ? '#F8FAFC' : '#DCFCE7'} stroke="#059669" strokeWidth="2" />
          <Frac x={205} y={151} whole={2} num={1} den={5} scale={1.1} barWidth={17} />

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.2" fill={INK}>
            <tspan fill="#DC2626">6/5 = 1과 1/5</tspan>이니까 앞 자연수에 <tspan fill="#059669">+1</tspan> 올려 <tspan fill="#047857">2와 1/5</tspan>!
          </text>
        </svg>
      );
    }

    /* 08. 대분수의 덧셈 2가지 방법! (1 3/5 + 2 4/5 = 4 2/5) */
    case 'fracadd_mixed_add_methods': {
      const dark = !isLightPrint;
      const titleC = dark ? '#FDE047' : '#047857';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={dark ? '#1E293B' : '#FFFFFF'} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={dark ? '#475569' : INK} strokeWidth="2.2" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="13.2" fill={titleC}>
            대분수 덧셈! 2가지 길 선택!
          </text>

          {/* Problem pill */}
          <rect x="52" y="31" width="136" height="36" rx="4" fill={dark ? '#000000' : '#CBD5E1'} />
          <rect x="49" y="28" width="136" height="36" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <Frac x={96} y={46} whole={1} num={3} den={5} scale={0.86} barWidth={17} />
          <text x="120" y="51" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
            +
          </text>
          <Frac x={152} y={46} whole={2} num={4} den={5} scale={0.86} barWidth={17} />

          <Stickman x={212} y={36} scale={0.5} pose="sunglasses" armL={[-13, 12]} armR={[14, 4]} legL={[-7, 32]} legR={[7, 32]} strokeColor={dark ? '#FDE047' : INK} />

          {/* Method 1 Card */}
          <rect x="13" y="77" width="102" height="106" rx="4" fill={dark ? '#000000' : '#CBD5E1'} />
          <rect x="10" y="74" width="102" height="106" rx="4" fill={isLightPrint ? '#FFFFFF' : '#ECFDF5'} stroke="#059669" strokeWidth="2.4" />
          <rect x="16" y="80" width="90" height="18" rx="3" fill="#059669" />
          <text x="61" y="93" textAnchor="middle" className="font-game" fontSize="9.8" fill="#FFFFFF">
            방법① 따로따로!
          </text>
          <text x="61" y="112" textAnchor="middle" className="font-game" fontSize="10.2" fill="#047857">
            자연수: 1+2 = 3
          </text>
          <Frac x={40} y={131} num={7} den={5} scale={0.72} numColor="#DC2626" barWidth={16} />
          <text x="61" y="136" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            =
          </text>
          <Frac x={88} y={131} whole={1} num={2} den={5} scale={0.72} barWidth={16} />
          <rect x="26" y="148" width="70" height="27" rx="3" fill="#FFFFFF" stroke="#059669" strokeWidth="2" />
          <Frac x={67} y={162} whole={4} num={2} den={5} scale={0.86} barWidth={16} />

          {/* Method 2 Card */}
          <rect x="129" y="77" width="102" height="106" rx="4" fill={dark ? '#000000' : '#CBD5E1'} />
          <rect x="126" y="74" width="102" height="106" rx="4" fill={isLightPrint ? '#FFFFFF' : '#EFF6FF'} stroke="#2563EB" strokeWidth="2.4" />
          <rect x="132" y="80" width="90" height="18" rx="3" fill="#2563EB" />
          <text x="177" y="93" textAnchor="middle" className="font-game" fontSize="9.8" fill="#FFFFFF">
            방법② 가분수 변신!
          </text>
          <Frac x={152} y={118} num={8} den={5} scale={0.82} barWidth={18} />
          <text x="177" y="123" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            +
          </text>
          <Frac x={202} y={118} num={14} den={5} scale={0.82} barWidth={22} />
          <text x="177" y="142" textAnchor="middle" className="font-game" fontSize="11" fill="#2563EB">
            ↓ 합체!
          </text>
          <rect x="134" y="148" width="86" height="27" rx="3" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
          <Frac x={153} y={162} num={22} den={5} scale={0.76} barWidth={20} />
          <text x="174" y="166" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            =
          </text>
          <Frac x={202} y={162} whole={4} num={2} den={5} scale={0.82} barWidth={16} />

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.2" fill={dark ? '#F8FAFC' : INK}>
            어느 길로 가도 정답은 <tspan fill={dark ? '#34D399' : '#059669'}>4와 2/5</tspan> 완성!
          </text>
        </svg>
      );
    }

    /* 09. 진분수의 뺄셈 (4/5 - 1/5 = 3/5) */
    case 'fracadd_proper_sub': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={INK} strokeWidth="2.2" />

          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.2" fill="#5B21B6">
            뺄셈도 분모는 잠금! 분자만 점프!
          </text>

          {/* Number line stage card */}
          <rect x="13" y="34" width="218" height="94" rx="4" fill={shadowInk} />
          <rect x="10" y="31" width="218" height="94" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          <line x1="22" y1="90" x2="216" y2="90" stroke={INK} strokeWidth="2.8" />
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const tx = 28 + i * 36.8;
            return (
              <g key={i}>
                <line x1={tx} y1="84" x2={tx} y2="96" stroke={INK} strokeWidth={i === 0 || i === 5 ? 2.8 : 1.8} />
                {i === 0 && (
                  <text x={tx} y="111" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
                    0
                  </text>
                )}
                {i === 3 && (
                  <Frac x={tx} y={110} num={3} den={5} scale={0.68} numColor="#059669" denColor="#059669" barWidth={14} />
                )}
                {i === 4 && (
                  <Frac x={tx} y={110} num={4} den={5} scale={0.68} barWidth={14} />
                )}
                {i === 5 && (
                  <text x={tx} y="111" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
                    1
                  </text>
                )}
              </g>
            );
          })}

          <path d="M 28 84 Q 100 42 175 84" fill="none" stroke="#2563EB" strokeWidth="2.2" strokeDasharray="4 2" />
          <path d="M 175 82 Q 156 54 138 82" fill="none" stroke="#DC2626" strokeWidth="3" />
          <path d="M 143 78 L 137 83 L 145 85" fill="none" stroke="#DC2626" strokeWidth="2.4" strokeLinecap="round" />
          <rect x="134" y="40" width="44" height="17" rx="3" fill={isLightPrint ? '#FFFFFF' : '#FEE2E2'} stroke="#DC2626" strokeWidth="1.6" />
          <text x="156" y="52" textAnchor="middle" className="font-game" fontSize="9.8" fill="#DC2626">
            -1/5 휙!
          </text>

          <Stickman x={112} y={44} scale={0.48} pose="hero" armL={[-13, 12]} armR={[14, 4]} legL={[-7, 32]} legR={[7, 32]} />

          {/* Crisp equation card below */}
          <rect x="13" y="139" width="218" height="46" rx="4" fill={shadowInk} />
          <rect x="10" y="136" width="218" height="46" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <rect x="184" y="141" width="38" height="36" rx="3" fill={isLightPrint ? '#F8FAFC' : '#DCFCE7'} stroke="#059669" strokeWidth="2" />

          <Frac x={34} y={159} num={4} den={5} scale={1.06} />
          <text x="58" y="165" textAnchor="middle" className="font-game" fontSize="18" fill="#DC2626">
            −
          </text>
          <Frac x={82} y={159} num={1} den={5} scale={1.06} />
          <text x="104" y="165" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>
            =
          </text>
          <Frac x={138} y={159} num="4−1" den={5} scale={1.02} barWidth={34} />
          <text x="171" y="165" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>
            =
          </text>
          <Frac x={203} y={159} num={3} den={5} scale={1.12} numColor="#059669" denColor="#1D4ED8" />

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
            1/5이 <tspan fill="#EA580C">4개 − 1개 = 3개</tspan>니까 <tspan fill="#059669">3/5</tspan>!
          </text>
        </svg>
      );
    }

    /* 10. (자연수) - (진분수) : 3 - 1/4 = 2 4/4 - 1/4 = 2 3/4 */
    case 'fracadd_whole_minus_frac': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF9C3')} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={INK} strokeWidth="2.2" />

          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.2" fill="#B45309">
            자연수에서 1만 쪼개 4/4로 변신!!
          </text>

          {/* 3 blocks strip with hard shadows */}
          <g transform="translate(16, 36)">
            <rect x="3" y="3" width="48" height="36" rx="2" fill={shadowInk} />
            <rect x="0" y="0" width="48" height="36" rx="2" fill={hlBg('#6EE7B7')} stroke={INK} strokeWidth="2.2" />
            <text x="24" y="24" textAnchor="middle" className="font-game" fontSize="18" fill="#047857">
              1
            </text>

            <rect x="57" y="3" width="48" height="36" rx="2" fill={shadowInk} />
            <rect x="54" y="0" width="48" height="36" rx="2" fill={hlBg('#6EE7B7')} stroke={INK} strokeWidth="2.2" />
            <text x="78" y="24" textAnchor="middle" className="font-game" fontSize="18" fill="#047857">
              1
            </text>

            <rect x="115" y="3" width="92" height="36" rx="2" fill={shadowInk} />
            {[0, 1, 2, 3].map((i) => (
              <rect
                key={i}
                x={112 + i * 23}
                y="0"
                width="23"
                height="36"
                fill={i < 3 ? hlBg('#FDE047') : '#F1F5F9'}
                stroke={INK}
                strokeWidth="2"
              />
            ))}
            <line x1="184" y1="4" x2="201" y2="32" stroke="#DC2626" strokeWidth="3" />
            <line x1="201" y1="4" x2="184" y2="32" stroke="#DC2626" strokeWidth="3" />
            <text x="180" y="51" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
              -1/4 싹둑!
            </text>
          </g>

          <Stickman x={30} y={136} scale={0.78} pose="hero" armL={[-13, 12]} armR={[16, -2]} legL={[-7, 34]} legR={[7, 34]} />

          {/* Transformation podium */}
          <rect x="61" y="102" width="170" height="82" rx="4" fill={shadowInk} />
          <rect x="58" y="99" width="170" height="82" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          <text x="76" y="131" textAnchor="middle" className="font-game" fontSize="22" fill="#047857">
            3
          </text>
          <text x="92" y="129" textAnchor="middle" className="font-game" fontSize="15" fill="#DC2626">
            −
          </text>
          <Frac x={110} y={123} num={1} den={4} scale={0.9} barWidth={18} />
          <text x="129" y="129" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
            =
          </text>
          <Frac x={162} y={123} whole={2} num={4} den={4} scale={0.88} barWidth={17} />
          <text x="186" y="129" textAnchor="middle" className="font-game" fontSize="15" fill="#DC2626">
            −
          </text>
          <Frac x={208} y={123} num={1} den={4} scale={0.9} barWidth={18} />

          <rect x="116" y="147" width="82" height="28" rx="3" fill={isLightPrint ? '#F8FAFC' : '#DCFCE7'} stroke="#059669" strokeWidth="2" />
          <text x="132" y="166" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
            =
          </text>
          <Frac x={172} y={161} whole={2} num={3} den={4} scale={1.06} barWidth={18} />

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.2" fill={INK}>
            3에서 1만 쪼개 <tspan fill="#059669">2와 4/4</tspan> 만든 뒤 분자끼리 쏙 빼!
          </text>
        </svg>
      );
    }

    /* 11. [함정] 3 - 1/4 = 3 1/4?! 또는 자연수 2 까먹음! */
    case 'fracadd_whole_sub_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF1F2')} />

          {/* Hazard top stripe */}
          <rect x="0" y="0" width="240" height="8" fill={isLightPrint ? '#E2E8F0' : '#DC2626'} />
          {!isLightPrint &&
            Array.from({ length: 12 }).map((_, i) => (
              <polygon key={i} points={`${i * 22},0 ${i * 22 + 10},0 ${i * 22 + 4},8 ${i * 22 - 6},8`} fill="#FACC15" />
            ))}
          <line x1="0" y1="192" x2="240" y2="192" stroke={INK} strokeWidth="2.2" />

          <text x="120" y="26" textAnchor="middle" className="font-game" fontSize="13.2" fill="#B91C1C">
            3 − 1/4 함정! 남은 2 어디 갔어?!
          </text>

          {/* Problem pill */}
          <rect x="67" y="34" width="110" height="36" rx="4" fill={shadowInk} />
          <rect x="64" y="31" width="110" height="36" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="92" y="57" textAnchor="middle" className="font-game" fontSize="22" fill="#047857">
            3
          </text>
          <text x="114" y="55" textAnchor="middle" className="font-game" fontSize="16" fill="#DC2626">
            −
          </text>
          <Frac x={140} y={49} num={1} den={4} scale={0.94} barWidth={18} />

          {/* Trap Card 1 */}
          <rect x="13" y="79" width="102" height="62" rx="4" fill={shadowInk} />
          <rect x="10" y="76" width="102" height="62" rx="4" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.2" />
          <text x="61" y="92" textAnchor="middle" className="font-game" fontSize="9.8" fill="#DC2626">
            함정① 더하기 착각!
          </text>
          <Frac x={67} y={116} whole={3} num={1} den={4} scale={0.92} wholeColor="#94A3B8" numColor="#94A3B8" denColor="#94A3B8" />
          <line x1="36" y1="99" x2="86" y2="131" stroke="#DC2626" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="86" y1="99" x2="36" y2="131" stroke="#DC2626" strokeWidth="3.2" strokeLinecap="round" />

          {/* Trap Card 2 */}
          <rect x="129" y="79" width="102" height="62" rx="4" fill={shadowInk} />
          <rect x="126" y="76" width="102" height="62" rx="4" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.2" />
          <text x="177" y="92" textAnchor="middle" className="font-game" fontSize="9.8" fill="#DC2626">
            함정② 2는 어디 감?!
          </text>
          <Frac x={177} y={116} num={3} den={4} scale={0.92} numColor="#94A3B8" denColor="#94A3B8" />
          <line x1="158" y1="99" x2="196" y2="131" stroke="#DC2626" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="196" y1="99" x2="158" y2="131" stroke="#DC2626" strokeWidth="3.2" strokeLinecap="round" />

          {/* Bottom rescue strip with Skeleton & Crying J-man */}
          <rect x="52" y="150" width="136" height="34" rx="4" fill={shadowInk} />
          <rect x="49" y="147" width="136" height="34" rx="4" fill={isLightPrint ? '#FFFFFF' : '#DCFCE7'} stroke="#059669" strokeWidth="2.2" />
          <text x="101" y="168" textAnchor="middle" className="font-game" fontSize="11.2" fill="#059669">
            남은 2 챙겨 →
          </text>
          <Frac x={161} y={164} whole={2} num={3} den={4} scale={0.86} barWidth={16} />

          <SkeletonJollaman x={26} y={156} scale={0.5} />
          <Stickman x={212} y={156} scale={0.5} pose="crying" armL={[-13, 12]} armR={[13, 12]} legL={[-7, 32]} legR={[7, 32]} />

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.2" fill={INK}>
            1 빌려줬으면 앞 숫자는 꼭 <tspan fill="#DC2626">하나 작은 수(2)</tspan>로!
          </text>
        </svg>
      );
    }

    /* 12. 대분수의 뺄셈 (받아내림 없음: 3 4/5 - 1 2/5 = 2 2/5) */
    case 'fracadd_mixed_sub_easy': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={INK} strokeWidth="2.2" />

          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.2" fill="#047857">
            앞 분자가 더 크면? 1초 컷 바로 빼기!
          </text>

          {/* Main equation card */}
          <rect x="13" y="34" width="218" height="56" rx="4" fill={shadowInk} />
          <rect x="10" y="31" width="218" height="56" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <rect x="172" y="37" width="49" height="44" rx="3" fill={isLightPrint ? '#F8FAFC' : '#DCFCE7'} stroke="#059669" strokeWidth="2" />

          <Frac x={48} y={59} whole={3} num={4} den={5} scale={1.08} barWidth={18} />
          <text x="79" y="65" textAnchor="middle" className="font-game" fontSize="18" fill="#DC2626">
            −
          </text>
          <Frac x={118} y={59} whole={1} num={2} den={5} scale={1.08} barWidth={18} />
          <text x="154" y="65" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>
            =
          </text>
          <Frac x={202} y={59} whole={2} num={2} den={5} scale={1.12} barWidth={18} />

          {/* Twin subtraction podiums */}
          <rect x="15" y="100" width="98" height="50" rx="4" fill={shadowInk} />
          <rect x="12" y="97" width="98" height="50" rx="4" fill={isLightPrint ? '#FFFFFF' : '#D1FAE5'} stroke="#059669" strokeWidth="2.2" />
          <text x="61" y="114" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">
            자연수끼리 쏙!
          </text>
          <text x="61" y="137" textAnchor="middle" className="font-game" fontSize="18" fill="#047857">
            3 − 1 = 2
          </text>

          <rect x="131" y="100" width="98" height="50" rx="4" fill={shadowInk} />
          <rect x="128" y="97" width="98" height="50" rx="4" fill={isLightPrint ? '#FFFFFF' : '#FFEDD5'} stroke="#EA580C" strokeWidth="2.2" />
          <text x="177" y="114" textAnchor="middle" className="font-game" fontSize="10" fill="#EA580C">
            분자끼리 쏙!
          </text>
          <text x="177" y="137" textAnchor="middle" className="font-game" fontSize="18" fill="#EA580C">
            4 − 2 = 2
          </text>

          {/* Cool J-man & lucky banner */}
          <Stickman x={34} y={162} scale={0.5} pose="sunglasses" armL={[-13, 14]} armR={[16, 2]} legL={[-7, 34]} legR={[7, 34]} />
          <rect x="64" y="162" width="162" height="24" rx="4" fill={isLightPrint ? '#FFFFFF' : '#FEF08A'} stroke={INK} strokeWidth="2" />
          <text x="145" y="178" textAnchor="middle" className="font-game" fontSize="11.2" fill={INK}>
            빌릴 필요 없는 1초 컷 럭키 문제!
          </text>

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.2" fill={INK}>
            분자끼리 뺄 수 있으면 <tspan fill="#059669">자연수끼리, 분수끼리</tspan> 따로 빼!
          </text>
        </svg>
      );
    }

    /* 13. [필살] 대분수 뺄셈 받아내림 (3 1/4 - 1 3/4 -> 펀치로 2 5/4 변신!) */
    case 'fracadd_mixed_borrow': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={INK} strokeWidth="2.2" />

          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.2" fill="#B45309">
            1에서 3을 못 빼?! 받아내림 펀치!!
          </text>

          {/* Top Punch Arena Card */}
          <rect x="13" y="34" width="218" height="82" rx="4" fill={shadowInk} />
          <rect x="10" y="31" width="218" height="82" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          {/* Impact starburst behind punch */}
          {!isLightPrint && (
            <polygon points="62,62 67,52 72,62 82,66 72,72 68,84 62,74 52,70" fill="#FEF08A" stroke="#EA580C" strokeWidth="1.2" />
          )}
          <text x="56" y="47" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            팡!
          </text>

          <Stickman x={34} y={64} scale={0.68} pose="punch" armL={[-10, 18]} armR={[26, 12]} legL={[-8, 36]} legR={[8, 36]} />

          <Frac x={100} y={76} whole={3} num={1} den={4} scale={1.12} barWidth={18} />
          <line x1="74" y1="84" x2="88" y2="70" stroke="#DC2626" strokeWidth="2.8" />
          <text x="81" y="59" textAnchor="middle" className="font-game" fontSize="15" fill="#DC2626">
            2
          </text>
          <path d="M 81 62 Q 92 40 104 56" fill="none" stroke="#EA580C" strokeWidth="2.4" />
          <text x="116" y="55" textAnchor="middle" className="font-game" fontSize="11.5" fill="#EA580C">
            +4!
          </text>

          <text x="142" y="82" textAnchor="middle" className="font-game" fontSize="18" fill="#DC2626">
            −
          </text>
          <Frac x={188} y={76} whole={1} num={3} den={4} scale={1.12} barWidth={18} />

          {/* Downward transformation banner */}
          <path d="M 96 116 L 96 130" stroke="#059669" strokeWidth="3" strokeLinecap="round" />
          <path d="M 90 125 L 96 132 L 102 125" fill="none" stroke="#059669" strokeWidth="2.6" strokeLinecap="round" />
          <rect x="112" y="118" width="106" height="16" rx="3" fill={isLightPrint ? '#FFFFFF' : '#DCFCE7'} stroke="#059669" strokeWidth="1.5" />
          <text x="165" y="130" textAnchor="middle" className="font-game" fontSize="9.8" fill="#047857">
            2와 5/4로 파워업!
          </text>

          {/* Bottom result card */}
          <rect x="13" y="140" width="218" height="46" rx="4" fill={shadowInk} />
          <rect x="10" y="137" width="218" height="46" rx="4" fill={isLightPrint ? '#FFFFFF' : '#ECFDF5'} stroke="#059669" strokeWidth="2.4" />
          <rect x="172" y="142" width="49" height="36" rx="3" fill="#FFFFFF" stroke="#059669" strokeWidth="2" />

          <Frac x={46} y={160} whole={2} num={5} den={4} scale={1.06} wholeColor="#DC2626" barWidth={18} />
          <text x="79" y="166" textAnchor="middle" className="font-game" fontSize="16" fill="#DC2626">
            −
          </text>
          <Frac x={116} y={160} whole={1} num={3} den={4} scale={1.06} barWidth={18} />
          <text x="152" y="166" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
            =
          </text>
          <Frac x={202} y={160} whole={1} num={2} den={4} scale={1.08} barWidth={18} />

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.2" fill={INK}>
            앞 자연수 <tspan fill="#DC2626">−1</tspan> 줄이고, 분자에 <tspan fill="#EA580C">+분모(4)</tspan> 얹으면 끝!
          </text>
        </svg>
      );
    }

    /* 14. [필살] 대분수 뺄셈 ② 가분수 한 방 컷! (3 1/4 - 1 3/4 = 13/4 - 7/4 = 6/4 = 1 2/4) */
    case 'fracadd_mixed_sub_improper': {
      const dark = !isLightPrint;
      const titleC = dark ? '#FDE047' : '#047857';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={dark ? '#0F172A' : '#FFFFFF'} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={dark ? '#334155' : INK} strokeWidth="2.2" />

          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13" fill={titleC}>
            빌리기 헷갈리면? 가분수 치트키!
          </text>

          {/* Top arcade box */}
          <rect x="13" y="34" width="166" height="52" rx="4" fill={dark ? '#000000' : '#CBD5E1'} />
          <rect x="10" y="31" width="166" height="52" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <Frac x={54} y={57} whole={3} num={1} den={4} scale={1.04} barWidth={18} />
          <text x="92" y="63" textAnchor="middle" className="font-game" fontSize="17" fill="#DC2626">
            −
          </text>
          <Frac x={136} y={57} whole={1} num={3} den={4} scale={1.04} barWidth={18} />

          <Stickman x={208} y={38} scale={0.64} pose="hero" armL={[-13, 12]} armR={[15, 2]} legL={[-7, 34]} legR={[7, 34]} strokeColor={dark ? '#FDE047' : INK} />

          {/* Downward neon arrows */}
          <path d="M 54 85 L 54 106" stroke={dark ? '#FB923C' : '#EA580C'} strokeWidth="2.8" />
          <path d="M 136 85 L 136 106" stroke={dark ? '#FB923C' : '#EA580C'} strokeWidth="2.8" />
          <text x="184" y="102" textAnchor="middle" className="font-game" fontSize="10.2" fill={dark ? '#60A5FA' : '#2563EB'}>
            둘 다 가분수!
          </text>

          {/* Bottom transformation arcade card */}
          <rect x="13" y="112" width="218" height="54" rx="4" fill={dark ? '#000000' : '#CBD5E1'} />
          <rect x="10" y="109" width="218" height="54" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <rect x="174" y="114" width="49" height="44" rx="3" fill={isLightPrint ? '#F8FAFC' : '#DCFCE7'} stroke="#059669" strokeWidth="2" />

          <Frac x={34} y={136} num={13} den={4} scale={1.02} barWidth={24} />
          <text x="61" y="142" textAnchor="middle" className="font-game" fontSize="16" fill="#DC2626">
            −
          </text>
          <Frac x={84} y={136} num={7} den={4} scale={1.02} barWidth={18} />
          <text x="108" y="142" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
            =
          </text>
          <Frac x={132} y={136} num={6} den={4} scale={1.02} numColor="#059669" barWidth={18} />
          <text x="158" y="142" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
            =
          </text>
          <Frac x={204} y={136} whole={1} num={2} den={4} scale={1.04} barWidth={17} />

          <rect x="30" y="169" width="180" height="20" rx="4" fill={dark ? '#1E293B' : '#FEF08A'} stroke={dark ? '#FDE047' : INK} strokeWidth="1.8" />
          <text x="120" y="183" textAnchor="middle" className="font-game" fontSize="10.4" fill={titleC}>
            13 − 7 = 6! 빌리기 실수 ZERO!
          </text>

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.2" fill={dark ? '#F8FAFC' : INK}>
            가분수로 바꾸고 <tspan fill={dark ? '#FB923C' : '#EA580C'}>분자끼리만 쏙 빼고</tspan> 대분수로!
          </text>
        </svg>
      );
    }

    /* 15. 크기 비교 & 빈칸 □ 구하기 (1 2/5 + □ = 3 1/5) */
    case 'fracadd_compare_blank': {
      const dark = !isLightPrint;
      const titleC = dark ? '#FDE047' : '#5B21B6';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={dark ? '#1E293B' : '#FFFFFF'} />
          <line x1="0" y1="192" x2="240" y2="192" stroke={dark ? '#475569' : INK} strokeWidth="2.2" />

          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.2" fill={titleC}>
            덧셈 빈칸 □는 거꾸로 빼서 구해!
          </text>

          {/* Mystery equation card */}
          <rect x="13" y="34" width="218" height="54" rx="4" fill={dark ? '#000000' : '#CBD5E1'} />
          <rect x="10" y="31" width="218" height="54" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <Frac x={54} y={58} whole={1} num={2} den={5} scale={1.06} barWidth={18} />
          <text x="86" y="64" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
            +
          </text>
          <rect x="100" y="42" width="30" height="30" rx="3" fill={hlBg('#FEF08A')} stroke="#7C3AED" strokeWidth="2.4" strokeDasharray="3 2" />
          <text x="115" y="63" textAnchor="middle" className="font-game" fontSize="17" fill="#7C3AED">
            ?
          </text>
          <text x="148" y="64" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
            =
          </text>
          <Frac x={190} y={58} whole={3} num={1} den={5} scale={1.06} barWidth={18} />

          {/* Rewind curved arrow */}
          <path d="M 186 88 Q 148 112 114 96" fill="none" stroke={dark ? '#FB7185' : '#DC2626'} strokeWidth="2.8" />
          <path d="M 120 93 L 112 95 L 117 102" fill="none" stroke={dark ? '#FB7185' : '#DC2626'} strokeWidth="2.4" strokeLinecap="round" />
          <rect x="104" y="101" width="90" height="17" rx="3" fill={dark ? '#BE123C' : '#FEE2E2'} stroke={dark ? '#FFFFFF' : '#DC2626'} strokeWidth="1.4" />
          <text x="149" y="113" textAnchor="middle" className="font-game" fontSize="9.8" fill={dark ? '#FFFFFF' : '#DC2626'}>
            ◀◀ 거꾸로 빼기!
          </text>

          {/* Solving card */}
          <rect x="13" y="128" width="174" height="54" rx="4" fill={dark ? '#000000' : '#CBD5E1'} />
          <rect x="10" y="125" width="174" height="54" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <rect x="136" y="130" width="44" height="44" rx="3" fill={isLightPrint ? '#F8FAFC' : '#DCFCE7'} stroke="#059669" strokeWidth="2" />

          <Frac x={38} y={152} whole={2} num={6} den={5} scale={0.94} barWidth={17} />
          <text x="66" y="158" textAnchor="middle" className="font-game" fontSize="15" fill="#DC2626">
            −
          </text>
          <Frac x={96} y={152} whole={1} num={2} den={5} scale={0.94} barWidth={17} />
          <text x="124" y="158" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
            =
          </text>
          <Frac x={164} y={152} whole={1} num={4} den={5} scale={0.98} barWidth={16} />

          <Stickman x={210} y={140} scale={0.66} pose="sunglasses" armL={[-13, 12]} armR={[14, 4]} legL={[-7, 32]} legR={[7, 32]} strokeColor={dark ? '#FDE047' : INK} />

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.2" fill={dark ? '#F8FAFC' : INK}>
            <tspan fill={dark ? '#C4B5FD' : '#7C3AED'}>3과 1/5</tspan> → <tspan fill={dark ? '#FB923C' : '#EA580C'}>2와 6/5</tspan>로 빌려 빼면 □ = <tspan fill={dark ? '#34D399' : '#059669'}>1과 4/5</tspan>!
          </text>
        </svg>
      );
    }

    /* 16. 최종 보스! 분수 덧·뺄셈 3관문 */
    case 'fracadd_boss': {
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
            최종 보스! 분수 덧·뺄셈 3관문
          </text>

          {/* 3 Boss Contenders in sharp gold-shadowed frames */}
          <g transform="translate(46, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              1관문
            </text>
            <Frac x={-16} y={10} num={3} den={7} scale={0.74} barWidth={16} />
            <text x="-1" y="14" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
              +
            </text>
            <Frac x={15} y={10} num={6} den={7} scale={0.74} barWidth={16} />
          </g>

          <g transform="translate(120, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              2관문
            </text>
            <text x="-16" y="15" textAnchor="middle" className="font-game" fontSize="16" fill="#047857">
              4
            </text>
            <text x="-2" y="14" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
              −
            </text>
            <Frac x={15} y={10} num={2} den={5} scale={0.76} barWidth={16} />
          </g>

          <g transform="translate(194, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              3관문
            </text>
            <Frac x={-14} y={10} whole={3} num={2} den={6} scale={0.68} barWidth={15} />
            <text x="1" y="14" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
              −
            </text>
            <Frac x={19} y={10} whole={1} num={5} den={6} scale={0.68} barWidth={15} />
          </g>

          {/* Exact Bible Hero Jollaman with yellow face outline & red headband */}
          <g transform="translate(36, 134) scale(0.76)">
            <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke={isLightPrint ? INK : '#FACC15'} strokeWidth="3" />
            <path d="M 0 -14 C -2 -23, 8 -23, 5 -14" fill="none" stroke={isLightPrint ? INK : '#FACC15'} strokeWidth="2.4" strokeLinecap="round" />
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
            <ellipse cx="-11" cy="57" rx="5.5" ry="3.2" fill="#7C3AED" stroke={isLightPrint ? INK : '#FFFFFF'} strokeWidth="1.2" />
            <ellipse cx="11" cy="57" rx="5.5" ry="3.2" fill="#7C3AED" stroke={isLightPrint ? INK : '#FFFFFF'} strokeWidth="1.2" />
          </g>

          <text x="144" y="120" textAnchor="middle" className="font-game" fontSize="11.5" fill={bossTextColor}>
            “1 빌리기 &amp; 가분수 변신 출동!”
          </text>

          {/* Crisp white podium for blank mixed-number boxes */}
          <rect x="64" y="132" width="164" height="60" rx="2" fill={bossShadow} />
          <rect x="61" y="129" width="164" height="60" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          {[0, 1, 2].map((idx) => (
            <g key={idx} transform={`translate(${94 + idx * 54}, 159) scale(0.88)`}>
              <rect x="-32" y="-11" width="17" height="22" rx="1.5" fill="#ECFDF5" stroke="#059669" strokeWidth="2" strokeDasharray="3 2" />
              <rect x="-10" y="-22" width="20" height="18" rx="1.5" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2" strokeDasharray="3 2" />
              <line x1="-13" y1="0" x2="13" y2="0" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
              <rect x="-10" y="4" width="20" height="18" rx="1.5" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2" strokeDasharray="3 2" />
            </g>
          ))}

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="12" fill={bossTextColor}>
            세 관문 정답을 빈칸에 떠올려 보자!
          </text>
        </svg>
      );
    }

    /* 17. 4-2 분수의 덧셈과 뺄셈 완주 축하 포카 */
    case 'fracadd_praise':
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
            fill={goldAccent}
            stroke={isLightPrint ? INK : '#FACC15'}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <text x="120" y="46" textAnchor="middle" className="font-game" fontSize="14.5" fill={goldText}>
            4학년 2학기 1단원 완주!!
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
              fill={isLightPrint ? '#FEF08A' : '#FACC15'}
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
          <rect x="23" y="121" width="198" height="68" rx="4" fill={isLightPrint ? '#CBD5E1' : '#000000'} />
          <rect x="20" y="118" width="198" height="68" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="119" y="138" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">
            멋진 도전자, 덧·뺄셈 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10.2" fill="#334155">
            4-2 분수 덧·뺄셈 개념 포카 완전 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 받아내림 챔피언 등극!!
          </text>
        </svg>
      );
    }
  }
};
