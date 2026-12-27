import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';

interface RedFrac5ComicSceneProps {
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
  | 'crying';

const Stickman: React.FC<{
  x: number;
  y: number;
  scale?: number;
  pose?: StickPose;
  armL?: [number, number];
  armR?: [number, number];
}> = ({
  x,
  y,
  scale = 1,
  pose = 'sunglasses',
  armL = [-14, 24],
  armR = [14, 10],
}) => {
  const headR = 13.5;
  const isHero = pose === 'hero';
  const hasHeadband = pose === 'headband' || isHero;
  const shoeColor = isHero ? '#FACC15' : '#7C3AED';

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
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
      <line x1="0" y1={headR} x2="0" y2="33" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <line x1="0" y1="19" x2={armL[0]} y2={armL[1]} stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <line x1="0" y1="19" x2={armR[0]} y2={armR[1]} stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <circle cx={armL[0]} cy={armL[1]} r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <circle cx={armR[0]} cy={armR[1]} r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <line x1="0" y1="33" x2="-8" y2="51" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <line x1="0" y1="33" x2="8" y2="51" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <ellipse cx="-10" cy="52" rx="5.2" ry="3" fill={shoeColor} stroke={INK} strokeWidth="1.4" />
      <ellipse cx="10" cy="52" rx="5.2" ry="3" fill={shoeColor} stroke={INK} strokeWidth="1.4" />
    </g>
  );
};

const Frac: React.FC<{
  x: number;
  y: number;
  num: number | string;
  den: number | string;
  whole?: number | string;
  scale?: number;
  numColor?: string;
  denColor?: string;
  barWidth?: number;
}> = ({
  x,
  y,
  num,
  den,
  whole,
  scale = 1,
  numColor = '#EA580C',
  denColor = '#1D4ED8',
  barWidth = 22,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    {whole !== undefined && whole !== 0 && whole !== '' && (
      <text
        x={-barWidth / 2 - 9}
        y="7"
        textAnchor="middle"
        className="font-game"
        fontSize="21"
        fill="#047857"
      >
        {whole}
      </text>
    )}
    <text x="0" y="-5" textAnchor="middle" className="font-game" fontSize="16" fill={numColor}>
      {num}
    </text>
    <line
      x1={-barWidth / 2}
      y1="0"
      x2={barWidth / 2}
      y2="0"
      stroke={INK}
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <text x="0" y="16" textAnchor="middle" className="font-game" fontSize="16" fill={denColor}>
      {den}
    </text>
  </g>
);

export const RedFrac5ComicScene: React.FC<RedFrac5ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const softBg = (fullColor: string) => (isInkSaving ? '#FFFFFF' : fullColor);

  switch (sceneType) {
    /* 00: 5-1 약분과 통분 도감 설명서 */
    case 'redfrac5_guide': {
      const lightMode = inkMode !== 'full';
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        {
          color: '#2563EB',
          tag: '기본',
          rank: '★ N',
          desc: '같은분수·통분·비교 (5장)',
        },
        {
          color: '#059669',
          tag: '필살',
          rank: '★★ R',
          desc: '기약분수·통분방법 (3장)',
        },
        {
          color: '#D97706',
          tag: '핵심',
          rank: '★★★ SR',
          desc: '교과서 핵심개념 (7장)',
        },
        {
          color: '#7C3AED',
          tag: '꿀팁',
          rank: '★★ R',
          desc: '약분·통분 꿀팁 (2장)',
        },
        {
          color: '#0F172A',
          tag: '보스·칭찬',
          rank: '★★★★ SSR',
          desc: '세분수비교·완주 (2장)',
        },
      ];
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={lightMode ? '#FFFFFF' : '#F8FAFC'} />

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

          <rect x="12" y="54" width="220" height="30" rx="2" fill={guideShadow} />
          <rect x="10" y="52" width="220" height="30" rx="2" fill={lightMode ? '#FFFFFF' : '#FEF08A'} stroke={INK} strokeWidth="2.2" />
          <text x="120" y="71" textAnchor="middle" className="font-game" fontSize="9.4" fill={INK}>
            순서: 같은분수 → 약분 → 통분 → 비교·소수
          </text>

          <rect x="12" y="94" width="220" height="128" rx="2" fill={guideShadow} />
          <rect x="10" y="92" width="220" height="128" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="20" y="109" className="font-game" fontSize="10.5" fill={INK}>
            역할 &amp; 희귀도 피라미드 (표지 1 + 19장)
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
                <text x="126" y={ry} className="font-body font-bold" fontSize="8.0" fill="#475569">
                  {row.desc}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    /* 01: 크기가 같은 분수 알기 (쌍둥이 분수 몸통 J-man + 빨간 허리선 줄자!) */
    case 'redfrac5_equiv_visual': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full" textRendering="geometricPrecision">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF9C3')} />

          {/* Bold comic top headline (clear space above heads) */}
          <text x="120" y="18" textAnchor="middle" className="font-game" fontSize="12.8" fill="#92400E">
            조각만 다를 뿐, <tspan fill="#DC2626">키는 똑같아!</tspan>
          </text>

          {/* Left fraction bar background (1/2) */}
          <rect x="34" y="54" width="46" height="112" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <rect x="34" y="110" width="46" height="56" rx="0" fill="#60A5FA" stroke={INK} strokeWidth="2.2" />
          <line x1="34" y1="110" x2="80" y2="110" stroke={INK} strokeWidth="2.2" />
          {/* Left twin J-man acting as 1/2 body */}
          <g transform="translate(57, 74)">
            <circle cx="0" cy="-32" r="11.5" fill="#FFFFFF" stroke={INK} strokeWidth="2.5" />
            <LoopHair x={0} y={-43.5} />
            <rect x="-10.5" y="-37" width="21" height="3.6" rx="1" fill="#7C3AED" />
            <rect x="-8.2" y="-32.5" width="7.2" height="4.4" rx="1" fill={INK} />
            <rect x="1" y="-32.5" width="7.2" height="4.4" rx="1" fill={INK} />
            <path d="M -4 -24.5 Q 0 -21 4 -24.5" fill="none" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
            <text x="0" y="16" textAnchor="middle" className="font-game" fontSize="22" fill="#EA580C">1</text>
            <text x="0" y="72" textAnchor="middle" className="font-game" fontSize="22" fill="#FFFFFF">2</text>
            {/* Arms + sneakers */}
            <line x1="-23" y1="22" x2="-31" y2="8" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
            <line x1="23" y1="22" x2="31" y2="26" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
            <line x1="-11" y1="92" x2="-13" y2="105" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            <line x1="11" y1="92" x2="13" y2="105" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="-15" cy="106" rx="5.5" ry="3" fill="#7C3AED" stroke={INK} strokeWidth="1.4" />
            <ellipse cx="15" cy="106" rx="5.5" ry="3" fill="#7C3AED" stroke={INK} strokeWidth="1.4" />
          </g>

          {/* Right fraction bar background (2/4) */}
          <rect x="160" y="54" width="46" height="112" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <rect x="160" y="110" width="46" height="56" rx="0" fill="#34D399" stroke={INK} strokeWidth="2.2" />
          <line x1="160" y1="82" x2="206" y2="82" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="3 2" />
          <line x1="160" y1="110" x2="206" y2="110" stroke={INK} strokeWidth="2.2" />
          <line x1="160" y1="138" x2="206" y2="138" stroke="#065F46" strokeWidth="1.4" strokeDasharray="3 2" />
          {/* Right twin J-man acting as 2/4 body */}
          <g transform="translate(183, 74)">
            <circle cx="0" cy="-32" r="11.5" fill="#FFFFFF" stroke={INK} strokeWidth="2.5" />
            <LoopHair x={0} y={-43.5} />
            <rect x="-10.5" y="-37" width="21" height="3.6" rx="1" fill="#7C3AED" />
            <path d="M -5.8 -32 Q -3.3 -35 -0.8 -32" fill="none" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
            <path d="M 0.8 -32 Q 3.3 -35 5.8 -32" fill="none" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
            <path d="M -4.2 -25.5 Q 0 -21 4.2 -25.5 Z" fill="#FCA5A5" stroke={INK} strokeWidth="1.5" />
            <text x="0" y="16" textAnchor="middle" className="font-game" fontSize="22" fill="#EA580C">2</text>
            <text x="0" y="72" textAnchor="middle" className="font-game" fontSize="22" fill="#FFFFFF">4</text>
            {/* Arms + sneakers */}
            <line x1="-23" y1="22" x2="-31" y2="26" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
            <line x1="23" y1="22" x2="31" y2="8" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
            <line x1="-11" y1="92" x2="-13" y2="105" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            <line x1="11" y1="92" x2="13" y2="105" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="-15" cy="106" rx="5.5" ry="3" fill="#7C3AED" stroke={INK} strokeWidth="1.4" />
            <ellipse cx="15" cy="106" rx="5.5" ry="3" fill="#7C3AED" stroke={INK} strokeWidth="1.4" />
          </g>

          {/* Horizontal glowing red ruler/tape matching waistlines! */}
          <line x1="14" y1="110" x2="226" y2="110" stroke="#DC2626" strokeWidth="3" strokeDasharray="5 3" />
          <rect x="94" y="95" width="52" height="30" rx="15" fill="#DC2626" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="115.5" textAnchor="middle" className="font-game" fontSize="14.5" fill="#FFFFFF">
            칼일치!
          </text>

          {/* Floor line */}
          <line x1="12" y1="181" x2="228" y2="181" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />

          {/* Bold comic result banner */}
          <rect x="38" y="191" width="168" height="30" rx="5" fill={INK} />
          <rect x="35" y="188" width="168" height="30" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="119" y="208.5" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
            <tspan fill="#1D4ED8">1/2</tspan> <tspan fill="#DC2626">=</tspan> <tspan fill="#059669">2/4</tspan> <tspan fontSize="11" fill="#475569">쌍둥이!</tspan>
          </text>
        </svg>
      );
    }

    /* 02: 크기가 같은 분수 만들기 ① 곱하기(×) — 펌프질 뻥튀기 J-man! */
    case 'redfrac5_equiv_mul': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full" textRendering="geometricPrecision">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />

          {/* Bold badge + title */}
          <rect x="10" y="9" width="24" height="24" rx="5" fill="#0284C7" stroke={INK} strokeWidth="1.8" />
          <text x="22" y="26.5" textAnchor="middle" className="font-game" fontSize="17" fill="#FFFFFF">×</text>
          <text x="41" y="26" className="font-game" fontSize="12.5" fill="#0369A1">
            위·아래 <tspan fill="#DC2626">같은 수</tspan>를 펌프질!
          </text>

          {/* Outer ×3 arc (top & bottom) */}
          <path d="M 44 78 Q 124 12 202 78" fill="none" stroke="#0284C7" strokeWidth="2.6" />
          <polygon points="198,79 205,80 202,72" fill="#0284C7" />
          <rect x="104" y="36" width="40" height="18" rx="9" fill="#0284C7" stroke={INK} strokeWidth="1.8" />
          <text x="124" y="49.2" textAnchor="middle" className="font-game" fontSize="12" fill="#FFFFFF">×3</text>

          <path d="M 44 138 Q 124 202 202 138" fill="none" stroke="#0284C7" strokeWidth="2.6" />
          <polygon points="198,137 205,136 202,144" fill="#0284C7" />
          <rect x="104" y="161" width="40" height="18" rx="9" fill="#0284C7" stroke={INK} strokeWidth="1.8" />
          <text x="124" y="174.2" textAnchor="middle" className="font-game" fontSize="12" fill="#FFFFFF">×3</text>

          {/* Inner ×2 arc (badges separated cleanly from pink arrows & outer blue arcs) */}
          <path d="M 54 90 Q 86 72 116 90" fill="none" stroke="#EC4899" strokeWidth="2.4" />
          <polygon points="112,91 119,92 116,85" fill="#EC4899" />
          <rect x="70" y="61" width="32" height="15" rx="7.5" fill="#EC4899" stroke={INK} strokeWidth="1.5" />
          <text x="86" y="72.3" textAnchor="middle" className="font-game" fontSize="10.2" fill="#FFFFFF">×2</text>

          <path d="M 54 126 Q 86 142 116 126" fill="none" stroke="#EC4899" strokeWidth="2.4" />
          <polygon points="112,125 119,124 116,131" fill="#EC4899" />
          <rect x="70" y="139" width="32" height="14.5" rx="7.25" fill="#EC4899" stroke={INK} strokeWidth="1.5" />
          <text x="86" y="150" textAnchor="middle" className="font-game" fontSize="10.2" fill="#FFFFFF">×2</text>

          {/* Big fractions */}
          <Frac x={44} y={108} num={1} den={3} scale={1.18} barWidth={20} />
          <text x="83" y="114" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>=</text>
          <Frac x={122} y={108} num={2} den={6} scale={1.24} numColor="#EC4899" denColor="#EC4899" barWidth={20} />
          <text x="161" y="114" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>=</text>
          <Frac x={200} y={108} num={3} den={9} scale={1.32} numColor="#0284C7" denColor="#0284C7" barWidth={22} />

          {/* Bottom gag: J-man cheering! (yellow ×! pump removed) */}
          <Stickman x={58} y={168} scale={0.74} pose="headband" armL={[-20, 4]} armR={[18, 12]} />

          <rect x="103" y="185" width="126" height="32" rx="5" fill={INK} />
          <rect x="100" y="182" width="126" height="32" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="163" y="202.5" textAnchor="middle" className="font-game" fontSize="11.2" fill="#047857">
            단, <tspan fill="#DC2626">0</tspan>은 곱하면 안 돼!
          </text>
        </svg>
      );
    }

    /* 02b: 크기가 같은 분수 만들기 ② 나누기(÷) — 꾹꾹 슬림 다이어트 J-man! */
    case 'redfrac5_equiv_div_split': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full" textRendering="geometricPrecision">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF9C3')} />

          {/* Bold badge + title */}
          <rect x="10" y="9" width="24" height="24" rx="5" fill="#059669" stroke={INK} strokeWidth="1.8" />
          <text x="22" y="26.5" textAnchor="middle" className="font-game" fontSize="17" fill="#FFFFFF">÷</text>
          <text x="41" y="26" className="font-game" fontSize="12.5" fill="#92400E">
            위·아래 <tspan fill="#059669">같은 수</tspan>로 꾹꾹!
          </text>

          {/* Outer ÷4 arc */}
          <path d="M 48 82 Q 124 22 200 82" fill="none" stroke="#059669" strokeWidth="2.6" />
          <polygon points="196,83 203,84 200,76" fill="#059669" />
          <rect x="104" y="42" width="40" height="19" rx="9.5" fill="#059669" stroke={INK} strokeWidth="1.8" />
          <text x="124" y="55.8" textAnchor="middle" className="font-game" fontSize="12" fill="#FFFFFF">÷4</text>

          <path d="M 48 134 Q 124 194 200 134" fill="none" stroke="#059669" strokeWidth="2.6" />
          <polygon points="196,133 203,132 200,140" fill="#059669" />
          <rect x="104" y="155" width="40" height="19" rx="9.5" fill="#059669" stroke={INK} strokeWidth="1.8" />
          <text x="124" y="168.8" textAnchor="middle" className="font-game" fontSize="12" fill="#FFFFFF">÷4</text>

          {/* Inner ÷2 arc */}
          <path d="M 54 88 Q 86 64 116 88" fill="none" stroke="#EA580C" strokeWidth="2.4" />
          <polygon points="112,89 119,90 116,83" fill="#EA580C" />
          <rect x="70" y="62" width="32" height="16" rx="8" fill="#EA580C" stroke={INK} strokeWidth="1.5" />
          <text x="86" y="74.2" textAnchor="middle" className="font-game" fontSize="10.5" fill="#FFFFFF">÷2</text>

          <path d="M 54 128 Q 86 152 116 128" fill="none" stroke="#EA580C" strokeWidth="2.4" />
          <polygon points="112,127 119,126 116,133" fill="#EA580C" />
          <rect x="70" y="138" width="32" height="16" rx="8" fill="#EA580C" stroke={INK} strokeWidth="1.5" />
          <text x="86" y="150.2" textAnchor="middle" className="font-game" fontSize="10.5" fill="#FFFFFF">÷2</text>

          {/* Big fractions getting slimmer */}
          <Frac x={44} y={108} num={12} den={20} scale={1.24} numColor="#0F172A" denColor="#0F172A" barWidth={24} />
          <text x="83" y="114" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>=</text>
          <Frac x={122} y={108} num={6} den={10} scale={1.2} numColor="#EA580C" denColor="#EA580C" barWidth={22} />
          <text x="161" y="114" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>=</text>
          <Frac x={200} y={108} num={3} den={5} scale={1.26} numColor="#059669" denColor="#059669" barWidth={18} />

          {/* Bottom gag: Slim hero J-man + rule box */}
          <Stickman x={198} y={168} scale={0.72} pose="sunglasses" armL={[-16, -6]} armR={[14, 16]} />

          <rect x="16" y="185" width="150" height="32" rx="5" fill={INK} />
          <rect x="13" y="182" width="150" height="32" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="88" y="202.5" textAnchor="middle" className="font-game" fontSize="11.2" fill="#92400E">
            숫자는 작아도 <tspan fill="#059669">크기 동일!</tspan>
          </text>
        </svg>
      );
    }

    /* 03: 약분 · 통분과 이어지는 원리 (테두리 없음 + 간결 문구 + 제이맨 말풍선2) */
    case 'redfrac5_equiv_div': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F8FAFC')} />

          {/* Bullet 1 (old row 2): 약분 */}
          <text x="15" y="40" className="font-game" fontSize="12" fill="#1E293B">
            같은 수로 나누어 간단히 → <tspan fill="#BE123C">약분</tspan>
          </text>

          {/* Bullet 2 (old row 3): 통분 */}
          <text x="15" y="69" className="font-game" fontSize="12" fill="#1E293B">
            같은 수를 곱해 분모를 같게 → <tspan fill="#BE123C">통분</tspan>
          </text>

          {/* Sub note: zero rule */}
          <text x="18" y="95" className="font-game" fontSize="11" fill="#475569">
            ↳ 0을 곱하거나 0으로 나눌 수는 없어요!
          </text>

          {/* Speech bubble 1 (left J-man): 다이어트냐, */}
          <rect x="14" y="114" width="90" height="26" rx="10" fill="#FFFFFF" stroke="#BE123C" strokeWidth="1.6" />
          <polygon points="50,140 58,140 53,148" fill="#FFFFFF" stroke="#BE123C" strokeWidth="1.6" strokeLinejoin="round" />
          <line x1="51" y1="140" x2="57" y2="140" stroke="#FFFFFF" strokeWidth="2.2" />
          <text x="59" y="131" textAnchor="middle" className="font-game" fontSize="10.2" fill="#BE123C">
            다이어트냐,
          </text>

          {/* Speech bubble 2 (right J-man): 살 찌우기냐 */}
          <rect x="134" y="114" width="92" height="26" rx="10" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.6" />
          <polygon points="180,140 188,140 185,148" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.6" strokeLinejoin="round" />
          <line x1="181" y1="140" x2="187" y2="140" stroke="#FFFFFF" strokeWidth="2.2" />
          <text x="180" y="131" textAnchor="middle" className="font-game" fontSize="10.2" fill="#1D4ED8">
            살 찌우기냐
          </text>

          {/* Left J-man (약분 / 다이어트) */}
          <Stickman x={56} y={168} scale={0.86} pose="hero" armL={[-15, 14]} armR={[18, -6]} />

          {/* Right J-man (통분 / 살 찌우기) */}
          <Stickman x={184} y={168} scale={0.86} pose="sunglasses" armL={[-18, -6]} armR={[15, 14]} />
        </svg>
      );
    }

    /* 04: 약분이란 (민트 배경 + 체중계 위 뚱뚱 12/16 울보 → 슬림 히어로 3/4) */
    case 'redfrac5_reduce_meaning': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full" textRendering="geometricPrecision">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#065F46">
            약분 = <tspan fill="#DC2626">공약수</tspan>로 다이어트!
          </text>

          {/* Middle comic scene: chubby 12/16 on scale → ÷4 → slim hero 3/4 */}
          <g transform="translate(8, 22) scale(0.93)">
            {/* Left: Chubby 12/16 crying on bathroom scale */}
            <text x="50" y="20" textAnchor="middle" className="font-game" fontSize="11.2" fill="#DC2626">
              &apos;으악 무거워!&apos;
            </text>
            <g transform="translate(50, 42)">
              <circle cx="0" cy="0" r="12" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
              <LoopHair x={0} y={-12} />
              <path d="M -7 -2.5 L -3 -0.5 L -7 1.5" fill="none" stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M 7 -2.5 L 3 -0.5 L 7 1.5" fill="none" stroke={INK} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M -5 2 L -6 9" stroke="#38BDF8" strokeWidth="2.2" strokeLinecap="round" />
              <path d="M 5 2 L 6 9" stroke="#38BDF8" strokeWidth="2.2" strokeLinecap="round" />
              <ellipse cx="0" cy="6" rx="2.8" ry="2.2" fill="#FCA5A5" stroke={INK} strokeWidth="1.4" />
            </g>
            <line x1="50" y1="54" x2="50" y2="62" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
            <line x1="20" y1="84" x2="7" y2="97" stroke={INK} strokeWidth="2.7" strokeLinecap="round" />
            <line x1="80" y1="84" x2="92" y2="97" stroke={INK} strokeWidth="2.7" strokeLinecap="round" />
            <ellipse cx="50" cy="86" rx="31" ry="25" fill={softBg('#FEF3C7')} stroke={INK} strokeWidth="2.8" />
            <Frac x={50} y={86} num={12} den={16} scale={1.14} numColor="#DC2626" denColor="#1D4ED8" barWidth={24} />
            <line x1="39" y1="110" x2="37" y2="122" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            <line x1="61" y1="110" x2="63" y2="122" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            {/* Bathroom scale wobbling! */}
            <rect x="21" y="121" width="58" height="14" rx="4" fill="#94A3B8" stroke={INK} strokeWidth="2.2" />
            <rect x="35" y="124" width="30" height="8" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.4" />
            <text x="50" y="131" textAnchor="middle" className="font-game" fontSize="6.6" fill="#DC2626">삐빅!99kg</text>

            {/* Center: ÷4 arrow */}
            <text x="122" y="45" textAnchor="middle" className="font-game" fontSize="13.5" fill="#6D28D9">
              다이어트!
            </text>
            <path d="M 88 64 Q 122 46 156 64" fill="none" stroke="#7C3AED" strokeWidth="3" strokeLinecap="round" />
            <polygon points="151,66 161,66 156,57" fill="#7C3AED" />
            <rect x="92" y="72" width="60" height="36" rx="7" fill={softBg('#EDE9FE')} stroke="#7C3AED" strokeWidth="2.2" />
            <text x="122" y="96.5" textAnchor="middle" className="font-game" fontSize="19" fill="#6D28D9">
              ÷4
            </text>

            {/* Right: Slim 3/4 J-man (no red cape, neck added) */}
            <text x="192" y="20" textAnchor="middle" className="font-game" fontSize="11.2" fill="#059669">
              &apos;가벼워!&apos;
            </text>
            <g transform="translate(192, 42)">
              <circle cx="0" cy="0" r="12" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
              <LoopHair x={0} y={-12} />
              <rect x="-11" y="-5" width="22" height="3.6" rx="1" fill="#7C3AED" />
              <rect x="-9" y="-1" width="7.8" height="4.5" rx="1" fill={INK} />
              <rect x="1.2" y="-1" width="7.8" height="4.5" rx="1" fill={INK} />
              <path d="M -4.5 6 Q 0 10 4.5 6" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
            </g>
            <line x1="192" y1="54" x2="192" y2="62" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
            <line x1="177" y1="78" x2="163" y2="63" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
            <line x1="207" y1="78" x2="221" y2="63" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
            <rect x="176" y="61" width="32" height="50" rx="15" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
            <Frac x={192} y={86} num={3} den={4} scale={1.12} numColor="#059669" denColor="#1D4ED8" barWidth={18} />
            <line x1="184" y1="111" x2="182" y2="128" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            <line x1="200" y1="111" x2="202" y2="128" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="180" cy="130" rx="6" ry="3" fill="#7C3AED" stroke={INK} strokeWidth="1.4" />
            <ellipse cx="204" cy="130" rx="6" ry="3" fill="#7C3AED" stroke={INK} strokeWidth="1.4" />
          </g>

          {/* Bottom comic callout box */}
          <rect x="13" y="156" width="218" height="63" rx="6" fill={isInkSaving ? '#CBD5E1' : '#FACC15'} />
          <rect x="10" y="153" width="218" height="63" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2.3" />
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="11.8" fill="#BE123C">
            왜 약분할까?
          </text>
          <text x="119" y="193" textAnchor="middle" className="font-game" fontSize="10.4" fill="#1E293B">
            피자 21조각 중 14개 vs 3조각 중 2개!
          </text>
          <text x="119" y="209" textAnchor="middle" className="font-game" fontSize="10.4" fill="#1D4ED8">
            간단히 줄여야 계산이 10배 빨라!
          </text>
        </svg>
      );
    }

    /* 06: 약분하는 방법 ① 공약수로 차근차근 나누기 (세 막대 높이 똑같이! 크기 오개념 방지) */
    case 'redfrac5_irreducible': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full" textRendering="geometricPrecision">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />

          <circle cx="20" cy="21" r="10" fill="#2563EB" stroke={INK} strokeWidth="1.8" />
          <text x="20" y="25" textAnchor="middle" className="font-game" fontSize="11.5" fill="#FFFFFF">1</text>
          <text x="36" y="25.5" className="font-game" fontSize="13.2" fill={INK}>
            <tspan fill="#1D4ED8">공약수</tspan>로 차근차근 나누기!
          </text>

          {/* Three equal-height blocks (equal fraction size!) */}
          <rect x="14" y="108" width="66" height="84" rx="5" fill={softBg('#DBEAFE')} stroke={INK} strokeWidth="2.4" />
          <rect x="87" y="108" width="66" height="84" rx="5" fill={softBg('#FEF3C7')} stroke={INK} strokeWidth="2.4" />
          <rect x="160" y="108" width="66" height="84" rx="5" fill={softBg('#FCE7F3')} stroke={INK} strokeWidth="2.4" />
          <line x1="8" y1="192" x2="232" y2="192" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />

          {/* Big equal-size fractions centered inside each bar */}
          <Frac x={47} y={150} num={12} den={18} scale={1.22} numColor="#0F172A" denColor="#0F172A" barWidth={22} />
          <Frac x={120} y={150} num={6} den={9} scale={1.22} numColor="#D97706" denColor="#D97706" barWidth={18} />
          <Frac x={193} y={150} num={2} den={3} scale={1.22} numColor="#DC2626" denColor="#DC2626" barWidth={18} />

          {/* Equal signs right between the same-height bars */}
          <text x="83.5" y="155" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>=</text>
          <text x="156.5" y="155" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>=</text>

          {/* Top arc arrows with ÷2 and ÷3 */}
          <path d="M 52 104 Q 86 68 118 104" fill="none" stroke="#2563EB" strokeWidth="2.8" strokeLinecap="round" />
          <polygon points="113,101 120,106 121,96" fill="#2563EB" />
          <rect x="66" y="62" width="38" height="20" rx="10" fill="#2563EB" stroke={INK} strokeWidth="1.8" />
          <text x="85" y="76.5" textAnchor="middle" className="font-game" fontSize="12.5" fill="#FFFFFF">÷2</text>

          <path d="M 124 104 Q 158 68 190 104" fill="none" stroke="#DC2626" strokeWidth="2.8" strokeLinecap="round" />
          <polygon points="185,101 192,106 193,96" fill="#DC2626" />
          <rect x="139" y="62" width="38" height="20" rx="10" fill="#DC2626" stroke={INK} strokeWidth="1.8" />
          <text x="158" y="76.5" textAnchor="middle" className="font-game" fontSize="12.5" fill="#FFFFFF">÷3</text>

          {/* Sweating J-man on top left */}
          <g transform="translate(29, 66) scale(0.68)">
            <circle cx="0" cy="0" r="13.5" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
            <LoopHair x={0} y={-13.5} />
            <rect x="-12.5" y="-6.2" width="25" height="4.2" rx="1" fill="#7C3AED" />
            <circle cx="-4.5" cy="1" r="1.9" fill={INK} />
            <circle cx="4.5" cy="1" r="1.9" fill={INK} />
            <path d="M -5 6.5 Q 0 3.5 5 6.5" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
            <path d="M -17 -6 C -19 1, -13 3, -13 -2 C -13 -4, -15 -7, -17 -6 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.2" />
            <line x1="0" y1="13.5" x2="0" y2="33" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            <line x1="0" y1="20" x2="-15" y2="12" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
            <line x1="0" y1="20" x2="17" y2="28" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
            <line x1="0" y1="33" x2="-8" y2="49" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            <line x1="0" y1="33" x2="10" y2="49" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="-10" cy="51" rx="5.2" ry="3" fill="#7C3AED" stroke={INK} strokeWidth="1.4" />
            <ellipse cx="12" cy="51" rx="5.2" ry="3" fill="#7C3AED" stroke={INK} strokeWidth="1.4" />
          </g>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            크기는 똑같아! 공약수로 차근차근 나누기!
          </text>
        </svg>
      );
    }

    /* 05b: 약분하는 방법 ② 최대공약수로 한 방! (3-2-4 다크 네이비 UFO 빔 개그!) */
    case 'redfrac5_reduce_method_gcd': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full" textRendering="geometricPrecision">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#1E293B')} />

          {/* Bold title */}
          <circle cx="20" cy="20" r="10" fill="#FACC15" stroke={INK} strokeWidth="1.8" />
          <text x="20" y="24" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>2</text>
          <text x="36" y="24.5" className="font-game" fontSize="13" fill={isInkSaving ? INK : '#FDE047'}>
            <tspan fill={isInkSaving ? '#0284C7' : '#38BDF8'}>최대공약수</tspan>로 한 방 컷!
          </text>

          {/* 3-2-4 UFO beaming 12/18 straight down! */}
          {!isInkSaving && (
            <polygon points="56,64 78,64 114,180 20,180" fill="#22C55E" opacity="0.28" />
          )}
          <g transform="translate(67, 56)">
            <ellipse cx="0" cy="-10" rx="20" ry="13" fill="#BAE6FD" stroke={INK} strokeWidth="2.2" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>÷6</text>
            <ellipse cx="0" cy="2" rx="34" ry="10" fill="#94A3B8" stroke={INK} strokeWidth="2.4" />
            <circle cx="-18" cy="3" r="2.6" fill="#FACC15" />
            <circle cx="0" cy="5" r="2.6" fill="#FACC15" />
            <circle cx="18" cy="3" r="2.6" fill="#FACC15" />
          </g>

          {/* Left: 12/18 J-man shocked inside UFO beam (with two legs & shoes matching right J-man!) */}
          <g transform="translate(67, 132)">
            <circle cx="0" cy="-32" r="12" fill="#FFFFFF" stroke={INK} strokeWidth="2.5" />
            <LoopHair x={0} y={-44} color={isInkSaving ? INK : '#FFFFFF'} />
            <circle cx="-4" cy="-33" r="2" fill={INK} />
            <circle cx="4" cy="-33" r="2" fill={INK} />
            <ellipse cx="0" cy="-26" rx="3" ry="3.6" fill="#FCA5A5" stroke={INK} strokeWidth="1.4" />
            <line x1="0" y1="-20" x2="0" y2="-16" stroke={isInkSaving ? INK : '#FFFFFF'} strokeWidth="3.2" strokeLinecap="round" />
            <ellipse cx="0" cy="4" rx="24" ry="25" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
            <Frac x={0} y={4} num={12} den={18} scale={1.1} numColor="#0F172A" denColor="#0F172A" barWidth={22} />
            <line x1="-24" y1="0" x2="-35" y2="-10" stroke={isInkSaving ? INK : '#FFFFFF'} strokeWidth="2.8" strokeLinecap="round" />
            <line x1="24" y1="0" x2="35" y2="-10" stroke={isInkSaving ? INK : '#FFFFFF'} strokeWidth="2.8" strokeLinecap="round" />
            <line x1="-8" y1="29" x2="-10" y2="45" stroke={isInkSaving ? INK : '#FFFFFF'} strokeWidth="3" strokeLinecap="round" />
            <line x1="8" y1="29" x2="10" y2="45" stroke={isInkSaving ? INK : '#FFFFFF'} strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="-12" cy="46" rx="5.5" ry="3" fill="#FACC15" stroke={INK} strokeWidth="1.4" />
            <ellipse cx="12" cy="46" rx="5.5" ry="3" fill="#FACC15" stroke={INK} strokeWidth="1.4" />
          </g>

          {/* Zap arrow */}
          <text x="128" y="102" textAnchor="middle" className="font-game" fontSize="10.2" fill={isInkSaving ? '#DC2626' : '#FACC15'}>
            빔 맞고 뿅!
          </text>
          <path d="M 103 114 L 146 114" stroke="#FACC15" strokeWidth="4" strokeLinecap="round" />
          <polygon points="142,107 156,114 142,121" fill="#FACC15" />
          <rect x="108" y="124" width="38" height="19" rx="9.5" fill="#FACC15" stroke={INK} strokeWidth="1.8" />
          <text x="127" y="137.8" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>÷6</text>

          {/* Right: Slim cool 2/3 J-man */}
          <g transform="translate(188, 132)">
            <circle cx="0" cy="-32" r="12" fill="#FFFFFF" stroke={isInkSaving ? INK : '#FACC15'} strokeWidth="2.6" />
            <LoopHair x={0} y={-44} color={isInkSaving ? INK : '#FACC15'} />
            <rect x="-9" y="-36" width="8" height="4.8" rx="1" fill={INK} />
            <rect x="1" y="-36" width="8" height="4.8" rx="1" fill={INK} />
            <path d="M -4 -26 Q 0 -22 5 -26" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
            <rect x="-18" y="-17" width="36" height="48" rx="16" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
            <Frac x={0} y={7} num={2} den={3} scale={1.16} numColor="#DC2626" denColor="#1D4ED8" barWidth={18} />
            <line x1="-18" y1="2" x2="-30" y2="-10" stroke={isInkSaving ? INK : '#FFFFFF'} strokeWidth="2.8" strokeLinecap="round" />
            <line x1="18" y1="2" x2="30" y2="-10" stroke={isInkSaving ? INK : '#FFFFFF'} strokeWidth="2.8" strokeLinecap="round" />
            <line x1="-8" y1="31" x2="-10" y2="45" stroke={isInkSaving ? INK : '#FFFFFF'} strokeWidth="3" strokeLinecap="round" />
            <line x1="8" y1="31" x2="10" y2="45" stroke={isInkSaving ? INK : '#FFFFFF'} strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="-12" cy="46" rx="5.5" ry="3" fill="#FACC15" stroke={INK} strokeWidth="1.4" />
            <ellipse cx="12" cy="46" rx="5.5" ry="3" fill="#FACC15" stroke={INK} strokeWidth="1.4" />
          </g>

          {/* Bottom ground bar + tagline */}
          <line x1="0" y1="181" x2="240" y2="181" stroke="#38BDF8" strokeWidth="2.4" />
          <rect x="0" y="182" width="240" height="48" fill={softBg('#0F172A')} />
          <text x="120" y="202" textAnchor="middle" className="font-game" fontSize="11.5" fill={isInkSaving ? INK : '#FFFFFF'}>
            12와 18의 최대공약수 = <tspan fill={isInkSaving ? '#B45309' : '#FACC15'}>6</tspan>
          </text>
          <text x="120" y="220" textAnchor="middle" className="font-game" fontSize="10.8" fill={isInkSaving ? '#0284C7' : '#38BDF8'}>
            딱 1번 만에 기약분수 변신!
          </text>
        </svg>
      );
    }

    /* 06: 기약분수 (다크 네이비 무대 — ÷ 가위가 1/4 선글라스 J-man에게 튕겨나감! "안 짤려!") */
    case 'redfrac5_reduce_tips': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full" textRendering="geometricPrecision">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#0F172A')} />

          {/* Bright dramatic spotlight */}
          {!isInkSaving && (
            <polygon points="82,0 158,0 202,202 38,202" fill="#312E81" opacity="0.6" />
          )}
          <line x1="0" y1="196" x2="240" y2="196" stroke="#FACC15" strokeWidth="2.4" />

          {/* Comic burst "안 짤려!" */}
          <rect x="66" y="10" width="108" height="32" rx="16" fill="#FACC15" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="31.5" textAnchor="middle" className="font-game" fontSize="15.5" fill={INK}>
            안 짤려!!
          </text>

          {/* Left flying ÷ scissors bouncing off shield */}
          <g transform="translate(36, 98) rotate(-25)">
            <circle cx="-10" cy="-7" r="7" fill="none" stroke="#EF4444" strokeWidth="3.2" />
            <circle cx="-10" cy="7" r="7" fill="none" stroke="#EF4444" strokeWidth="3.2" />
            <line x1="-4" y1="-4" x2="22" y2="6" stroke="#CBD5E1" strokeWidth="4.2" strokeLinecap="round" />
            <line x1="-4" y1="4" x2="22" y2="-6" stroke="#CBD5E1" strokeWidth="4.2" strokeLinecap="round" />
            <text x="0" y="-18" textAnchor="middle" className="font-game" fontSize="13" fill={isInkSaving ? '#DC2626' : '#FCA5A5'}>÷2</text>
          </g>
          <text x="66" y="88" textAnchor="middle" className="font-game" fontSize="13" fill={isInkSaving ? '#B45309' : '#FACC15'}>깡!</text>

          {/* Right flying ÷3 scissors bouncing off shield */}
          <g transform="translate(204, 98) rotate(25) scale(-1, 1)">
            <circle cx="-10" cy="-7" r="7" fill="none" stroke="#38BDF8" strokeWidth="3.2" />
            <circle cx="-10" cy="7" r="7" fill="none" stroke="#38BDF8" strokeWidth="3.2" />
            <line x1="-4" y1="-4" x2="22" y2="6" stroke="#CBD5E1" strokeWidth="4.2" strokeLinecap="round" />
            <line x1="-4" y1="4" x2="22" y2="-6" stroke="#CBD5E1" strokeWidth="4.2" strokeLinecap="round" />
          </g>
          <text x="204" y="79" textAnchor="middle" className="font-game" fontSize="13" fill={isInkSaving ? '#0284C7' : '#38BDF8'}>÷3</text>
          <text x="174" y="88" textAnchor="middle" className="font-game" fontSize="13" fill={isInkSaving ? '#B45309' : '#FACC15'}>팅!</text>

          {/* Shield aura around hero 1/4 J-man */}
          <circle cx="120" cy="118" r="46" fill="none" stroke="#38BDF8" strokeWidth="3" strokeDasharray="6 4" />

          {/* Center Hero crowned sunglasses 1/4 body J-man */}
          <g transform="translate(120, 122)">
            {/* Red cape */}
            <polygon points="-6,-10 -34,8 -28,36 6,24" fill="#EF4444" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
            {/* Crown */}
            <polygon points="-10,-48 -13,-59 -5,-53 0,-62 5,-53 13,-59 10,-48" fill="#FACC15" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
            {/* Head */}
            <circle cx="0" cy="-35" r="13.5" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
            <rect x="-10" y="-39" width="9" height="5" rx="1" fill={INK} />
            <rect x="1" y="-39" width="9" height="5" rx="1" fill={INK} />
            <path d="M -5 -28 Q 0 -24 6 -28" fill="none" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
            {/* Fraction body 1/4 */}
            <rect x="-20" y="-20" width="40" height="54" rx="18" fill="#FFFFFF" stroke="#FACC15" strokeWidth="3" />
            <Frac x={0} y={7} num={1} den={4} scale={1.25} numColor="#059669" denColor="#1D4ED8" barWidth={20} />
            {/* Arms crossed / confident */}
            <line x1="-20" y1="2" x2="-31" y2="-10" stroke={isInkSaving ? INK : '#FFFFFF'} strokeWidth="3.6" strokeLinecap="round" />
            <line x1="20" y1="2" x2="31" y2="-10" stroke={isInkSaving ? INK : '#FFFFFF'} strokeWidth="3.6" strokeLinecap="round" />
            {/* Legs + gold sneakers */}
            <line x1="-10" y1="34" x2="-12" y2="52" stroke={isInkSaving ? INK : '#FFFFFF'} strokeWidth="3.8" strokeLinecap="round" />
            <line x1="10" y1="34" x2="12" y2="52" stroke={isInkSaving ? INK : '#FFFFFF'} strokeWidth="3.8" strokeLinecap="round" />
            <ellipse cx="-14" cy="54" rx="6.5" ry="3.4" fill="#FACC15" stroke={INK} strokeWidth="1.5" />
            <ellipse cx="14" cy="54" rx="6.5" ry="3.4" fill="#FACC15" stroke={INK} strokeWidth="1.5" />
          </g>

          {/* Bottom bold summary */}
          <text x="120" y="217" textAnchor="middle" className="font-game" fontSize="11.2" fill={isInkSaving ? INK : '#FDE047'}>
            공약수가 <tspan fill={isInkSaving ? '#0284C7' : '#38BDF8'}>1뿐인 분수</tspan> = 기약분수!
          </text>
        </svg>
      );
    }

    /* 09: [약분 꿀팁] 2·3·5·7·11 (기존 1장 통합 + 직접 약분해 보는 4분수!) */
    case 'redfrac5_reduce_tips_guide': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full" textRendering="geometricPrecision">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />

          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.2" fill="#5B21B6">
            공약수가 안 떠오를 땐 이 순서로!
          </text>

          {/* 3-step checklist card */}
          <rect x="12" y="34" width="216" height="84" rx="7" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2.2" />
          <g transform="translate(22, 54)">
            <circle cx="8" cy="-4" r="9" fill="#059669" />
            <text x="8" y="-0.5" textAnchor="middle" className="font-game" fontSize="10.5" fill="#FFFFFF">1</text>
            <text x="24" y="0" className="font-game" fontSize="12.2" fill="#065F46">
              둘 다 짝수면 → <tspan fill="#059669">2</tspan>로 나누기
            </text>
          </g>
          <g transform="translate(22, 80)">
            <circle cx="8" cy="-4" r="9" fill="#E11D48" />
            <text x="8" y="-0.5" textAnchor="middle" className="font-game" fontSize="10.5" fill="#FFFFFF">2</text>
            <text x="24" y="0" className="font-game" fontSize="12.2" fill="#9F1239">
              홀수(3배수)면 → <tspan fill="#E11D48">3</tspan>으로 나누기
            </text>
          </g>
          <g transform="translate(22, 106)">
            <circle cx="8" cy="-4" r="9" fill="#7C3AED" />
            <text x="8" y="-0.5" textAnchor="middle" className="font-game" fontSize="10.5" fill="#FFFFFF">3</text>
            <text x="24" y="0" className="font-game" fontSize="12.2" fill="#5B21B6">
              안 되면 → <tspan fill="#7C3AED">5 · 7 · 11</tspan> 출동!
            </text>
          </g>

          {/* Practice fractions (unspoiled, just like original card) */}
          <text x="120" y="139" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E293B">
            직접 약분해 보자!
          </text>
          <rect x="12" y="148" width="48" height="60" rx="6" fill={softBg('#ECFDF5')} stroke="#059669" strokeWidth="2.2" />
          <Frac x={36} y={178} num={8} den={12} scale={1.12} numColor="#065F46" denColor="#065F46" barWidth={20} />

          <rect x="68" y="148" width="48" height="60" rx="6" fill={softBg('#FFF1F2')} stroke="#E11D48" strokeWidth="2.2" />
          <Frac x={92} y={178} num={9} den={12} scale={1.12} numColor="#9F1239" denColor="#9F1239" barWidth={20} />

          <rect x="124" y="148" width="48" height="60" rx="6" fill={softBg('#FEF9C3')} stroke="#D97706" strokeWidth="2.2" />
          <Frac x={148} y={178} num={25} den={40} scale={1.06} numColor="#92400E" denColor="#92400E" barWidth={22} />

          <rect x="180" y="148" width="48" height="60" rx="6" fill={softBg('#EFF6FF')} stroke="#2563EB" strokeWidth="2.2" />
          <Frac x={204} y={178} num={49} den={63} scale={1.06} numColor="#1E40AF" denColor="#1E40AF" barWidth={22} />

          <text x="120" y="222" textAnchor="middle" className="font-game" fontSize="9.8" fill="#64748B">
            2 → 3 → 5 → 7 → 11 순서대로 확인!
          </text>
        </svg>
      );
    }

    /* 07b: [약분 꿀팁 ②] 5·7·11 소수 숨바꼭질 (연노랑 배경 + 큼직한 25/40, 49/63) */
    case 'redfrac5_reduce_tips_5_7_11': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full" textRendering="geometricPrecision">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF9C3')} />

          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13" fill="#92400E">
            약분 꿀팁 ② <tspan fill="#7C3AED">5</tspan>·<tspan fill="#2563EB">7</tspan>·<tspan fill="#0F172A">11</tspan> 숨바꼭질!
          </text>

          {/* Top panel: 5 */}
          <rect x="12" y="37" width="216" height="82" rx="8" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2.4" />
          <circle cx="34" cy="58" r="13" fill="#7C3AED" stroke={INK} strokeWidth="1.8" />
          <text x="34" y="63.5" textAnchor="middle" className="font-game" fontSize="15" fill="#FFFFFF">5</text>
          <text x="54" y="63" className="font-game" fontSize="12" fill="#5B21B6">
            끝자리 0·5면 <tspan fill="#7C3AED">÷5 출동!</tspan>
          </text>
          <Frac x={80} y={96} num={25} den={40} scale={1.04} numColor="#0F172A" denColor="#0F172A" barWidth={22} />
          <text x="120" y="101" textAnchor="middle" className="font-game" fontSize="13.5" fill="#7C3AED">⇒</text>
          <Frac x={160} y={96} num={5} den={8} scale={1.1} numColor="#7C3AED" denColor="#7C3AED" barWidth={18} />

          {/* Bottom panel: 7 & 11 */}
          <rect x="12" y="131" width="216" height="82" rx="8" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.4" />
          <circle cx="34" cy="152" r="13" fill="#2563EB" stroke={INK} strokeWidth="1.8" />
          <text x="34" y="157.5" textAnchor="middle" className="font-game" fontSize="15" fill="#FFFFFF">7</text>
          <circle cx="62" cy="152" r="13" fill="#0F172A" stroke={INK} strokeWidth="1.8" />
          <text x="62" y="157" textAnchor="middle" className="font-game" fontSize="12.5" fill="#FFFFFF">11</text>
          <text x="82" y="157" className="font-game" fontSize="11.8" fill="#1E40AF">
            구구단·쌍둥이 숫자!
          </text>
          <Frac x={76} y={190} num={49} den={63} scale={1.02} numColor="#0F172A" denColor="#0F172A" barWidth={22} />
          <text x="114" y="195" textAnchor="middle" className="font-game" fontSize="13" fill="#2563EB">⇒</text>
          <Frac x={148} y={190} num={7} den={9} scale={1.08} numColor="#2563EB" denColor="#2563EB" barWidth={18} />
          <text x="196" y="185" textAnchor="middle" className="font-game" fontSize="9.8" fill="#0F172A">22/33</text>
          <text x="196" y="200" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">→ 2/3!</text>
        </svg>
      );
    }

    /* 10: 통분이란 (분모 다른 막대 → 분모 6으로 똑같이 자르기! 분모가 같아야!) */
    case 'redfrac5_common_denom_mul': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full" textRendering="geometricPrecision">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="13" fill="#065F46">
            통분 = <tspan fill="#BE123C">분모</tspan>를 같게 맞추기!
          </text>

          {/* Left panel: Before (different denominators 2 vs 3) */}
          <rect x="10" y="32" width="102" height="148" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <rect x="10" y="32" width="102" height="22" rx="5" fill={softBg('#FEE2E2')} stroke={INK} strokeWidth="2" />
          <text x="61" y="47" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            통분 전 (비교 X!)
          </text>

          {/* 1/2 bar */}
          <Frac x={27} y={77} num={1} den={2} scale={0.86} numColor="#1D4ED8" denColor="#1D4ED8" barWidth={14} />
          <rect x="42" y="65" width="60" height="24" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <rect x="42" y="65" width="30" height="24" fill="#60A5FA" stroke={INK} strokeWidth="1.6" />

          {/* 1/3 bar */}
          <Frac x={27} y={115} num={1} den={3} scale={0.86} numColor="#DC2626" denColor="#DC2626" barWidth={14} />
          <rect x="42" y="103" width="60" height="24" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <rect x="42" y="103" width="20" height="24" fill="#FCA5A5" stroke={INK} strokeWidth="1.6" />
          <line x1="82" y1="103" x2="82" y2="127" stroke={INK} strokeWidth="1.5" />

          {/* Confused J-man */}
          <Stickman x={61} y={145} scale={0.56} pose="panic" armL={[-16, -6]} armR={[16, -6]} />

          {/* Center arrow */}
          <text x="120" y="110" textAnchor="middle" className="font-game" fontSize="16" fill="#059669">⇒</text>

          {/* Right panel: After (common denominator 6!) */}
          <rect x="128" y="32" width="102" height="148" rx="6" fill="#FFFFFF" stroke="#059669" strokeWidth="2.6" />
          <rect x="128" y="32" width="102" height="22" rx="5" fill={softBg('#D1FAE5')} stroke="#059669" strokeWidth="2" />
          <text x="179" y="47" textAnchor="middle" className="font-game" fontSize="10.2" fill="#047857">
            통분 후 (분모 6!)
          </text>

          {/* 3/6 bar */}
          <Frac x={145} y={77} num={3} den={6} scale={0.86} numColor="#1D4ED8" denColor="#059669" barWidth={14} />
          <rect x="160" y="65" width="60" height="24" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <rect x="160" y="65" width="30" height="24" fill="#60A5FA" stroke={INK} strokeWidth="1.4" />
          <line x1="170" y1="65" x2="170" y2="89" stroke={INK} strokeWidth="1.2" />
          <line x1="180" y1="65" x2="180" y2="89" stroke={INK} strokeWidth="1.2" />
          <line x1="190" y1="65" x2="190" y2="89" stroke={INK} strokeWidth="1.2" />
          <line x1="200" y1="65" x2="200" y2="89" stroke={INK} strokeWidth="1.2" />
          <line x1="210" y1="65" x2="210" y2="89" stroke={INK} strokeWidth="1.2" />

          {/* 2/6 bar */}
          <Frac x={145} y={115} num={2} den={6} scale={0.86} numColor="#DC2626" denColor="#059669" barWidth={14} />
          <rect x="160" y="103" width="60" height="24" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <rect x="160" y="103" width="20" height="24" fill="#FCA5A5" stroke={INK} strokeWidth="1.4" />
          <line x1="170" y1="103" x2="170" y2="127" stroke={INK} strokeWidth="1.2" />
          <line x1="180" y1="103" x2="180" y2="127" stroke={INK} strokeWidth="1.2" />
          <line x1="190" y1="103" x2="190" y2="127" stroke={INK} strokeWidth="1.2" />
          <line x1="200" y1="103" x2="200" y2="127" stroke={INK} strokeWidth="1.2" />
          <line x1="210" y1="103" x2="210" y2="127" stroke={INK} strokeWidth="1.2" />

          {/* Happy sunglasses J-man */}
          <Stickman x={179} y={145} scale={0.56} pose="sunglasses" armL={[-15, 6]} armR={[15, -6]} />

          {/* Bottom banner (exact requested wording: 분모가 같아야) */}
          <rect x="16" y="191" width="210" height="30" rx="5" fill={INK} />
          <rect x="13" y="188" width="210" height="30" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="118" y="208" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            <tspan fill="#DC2626">분모</tspan>가 같아야 덧셈·뺄셈·비교 OK!
          </text>
        </svg>
      );
    }

    /* 11: 통분하는 방법 ① 두 분모의 곱 (제이맨이 커다란 X기호를 들고 "분모가 작아? 그냥 곱해버려!!") */
    case 'redfrac5_common_denom_lcm': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full" textRendering="geometricPrecision">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />

          <circle cx="20" cy="20" r="10" fill="#2563EB" stroke={INK} strokeWidth="1.8" />
          <text x="20" y="24" textAnchor="middle" className="font-game" fontSize="11.5" fill="#FFFFFF">1</text>
          <text x="36" y="24.5" className="font-game" fontSize="12.8" fill={INK}>
            <tspan fill="#1D4ED8">두 분모의 곱</tspan>으로 X자 통분!
          </text>

          {/* Clean centered X-cross equation card */}
          <rect x="10" y="36" width="220" height="78" rx="8" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.4" />
          <g transform="translate(10, 30)">
            <text x="14" y="47" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>(</text>
            <Frac x={34} y={42} num={1} den={3} scale={1.04} numColor="#DC2626" denColor="#2563EB" barWidth={16} />
            <line x1="44" y1="32" x2="68" y2="52" stroke="#DC2626" strokeWidth="2.2" strokeDasharray="3 2" />
            <line x1="44" y1="52" x2="68" y2="32" stroke="#2563EB" strokeWidth="2.2" strokeDasharray="3 2" />
            <text x="56" y="57" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>,</text>
            <Frac x={78} y={42} num={3} den={5} scale={1.04} numColor="#2563EB" denColor="#DC2626" barWidth={16} />
            <text x="98" y="47" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>)</text>

            <text x="115" y="47" textAnchor="middle" className="font-game" fontSize="15" fill="#DC2626">⇒</text>

            <text x="132" y="47" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>(</text>
            <Frac x={151} y={42} num={5} den={15} scale={1.0} numColor="#DC2626" denColor="#059669" barWidth={19} />
            <text x="169" y="47" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>,</text>
            <Frac x={187} y={42} num={9} den={15} scale={1.0} numColor="#2563EB" denColor="#059669" barWidth={19} />
            <text x="206" y="47" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>)</text>

            <rect x="142" y="64" width="54" height="15" rx="7.5" fill="#059669" />
            <text x="169" y="75" textAnchor="middle" className="font-game" fontSize="9.2" fill="#FFFFFF">3×5=15</text>
          </g>

          {/* Energetic J-man lifting a giant X symbol! */}
          <g transform="translate(56, 152)">
            {/* Giant X symbol lifted high */}
            <g transform="translate(0, -18)">
              <line x1="-18" y1="-12" x2="18" y2="12" stroke={INK} strokeWidth="9" strokeLinecap="round" />
              <line x1="-18" y1="12" x2="18" y2="-12" stroke={INK} strokeWidth="9" strokeLinecap="round" />
              <line x1="-18" y1="-12" x2="18" y2="12" stroke="#FACC15" strokeWidth="5" strokeLinecap="round" />
              <line x1="-18" y1="12" x2="18" y2="-12" stroke="#FACC15" strokeWidth="5" strokeLinecap="round" />
            </g>
            {/* J-man holding it up */}
            <Stickman x={0} y={8} scale={0.76} pose="headband" armL={[-19, -12]} armR={[19, -12]} />
          </g>

          {/* Punchy comic speech box */}
          <polygon points="94,158 106,152 106,164" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.4" strokeLinejoin="round" />
          <rect x="104" y="132" width="124" height="54" rx="10" fill={INK} />
          <rect x="101" y="129" width="124" height="54" rx="10" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.4" />
          <polygon points="96,158 105,153.5 105,162.5" fill="#FFFFFF" />
          <text x="163" y="152" textAnchor="middle" className="font-game" fontSize="13.2" fill="#1E293B">
            분모가 작아?
          </text>
          <text x="163" y="172" textAnchor="middle" className="font-game" fontSize="14.2" fill="#DC2626">
            그냥 곱해버려!!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.2" fill="#1E40AF">
            분모끼리 곱하고, 대각선 <tspan fill="#DC2626">X자</tspan>로 분자도 곱하기!
          </text>
        </svg>
      );
    }

    /* 09b: 통분하는 방법 ② 최소공배수 스마트 통분 (연하늘 배경 + 선글라스 J-man!) */
    case 'redfrac5_common_denom_smart_lcm': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full" textRendering="geometricPrecision">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />

          <circle cx="20" cy="20" r="10" fill="#BE123C" stroke={INK} strokeWidth="1.8" />
          <text x="20" y="24" textAnchor="middle" className="font-game" fontSize="11.5" fill="#FFFFFF">2</text>
          <text x="36" y="24.5" className="font-game" fontSize="12.8" fill={INK}>
            <tspan fill="#BE123C">최소공배수</tspan>로 스마트 통분!
          </text>

          {/* Big clean ladder X-cross card */}
          <rect x="10" y="38" width="220" height="104" rx="8" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.4" />
          <g transform="translate(20, 48)" className="font-game">
            <text x="40" y="16" textAnchor="middle" fontSize="14.5" fill="#DC2626">1</text>
            <line x1="29" y1="21" x2="51" y2="21" stroke={INK} strokeWidth="2.3" strokeLinecap="round" />
            <text x="64" y="24" textAnchor="middle" fontSize="12" fill="#64748B">,</text>
            <text x="88" y="16" textAnchor="middle" fontSize="14.5" fill="#2563EB">1</text>
            <line x1="77" y1="21" x2="99" y2="21" stroke={INK} strokeWidth="2.3" strokeLinecap="round" />

            <text x="8" y="42" textAnchor="middle" fontSize="15" fill="#059669">4</text>
            <path d="M 18 26 Q 26 38 18 50 L 106 50" fill="none" stroke={INK} strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
            <text x="40" y="42" textAnchor="middle" fontSize="15" fill={INK}>8</text>
            <text x="88" y="42" textAnchor="middle" fontSize="15" fill={INK}>12</text>

            {/* Big colorful X cross */}
            <line x1="47" y1="12" x2="80" y2="62" stroke="#DC2626" strokeWidth="2.2" strokeDasharray="3.5 2.5" strokeLinecap="round" />
            <line x1="80" y1="12" x2="47" y2="62" stroke="#2563EB" strokeWidth="2.2" strokeDasharray="3.5 2.5" strokeLinecap="round" />

            <text x="40" y="75" textAnchor="middle" fontSize="15" fill="#2563EB">2</text>
            <text x="88" y="75" textAnchor="middle" fontSize="15" fill="#DC2626">3</text>
          </g>

          <text x="136" y="92" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>=</text>
          <Frac x={164} y={88} num={3} den={24} scale={1.08} numColor="#DC2626" denColor="#059669" barWidth={21} />
          <text x="187" y="93" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>,</text>
          <Frac x={208} y={88} num={2} den={24} scale={1.08} numColor="#2563EB" denColor="#059669" barWidth={21} />

          {/* Bottom smart sunglasses J-man + 24 badge */}
          <Stickman x={46} y={162} scale={0.76} pose="sunglasses" armL={[-15, 10]} armR={[19, -8]} />
          <rect x="82" y="158" width="144" height="36" rx="8" fill="#059669" stroke={INK} strokeWidth="2.2" />
          <text x="154" y="181" textAnchor="middle" className="font-game" fontSize="12.5" fill="#FFFFFF">
            최소공배수 = 4×2×3 = <tspan fill="#FEF08A">24!</tspan>
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.2" fill="#1E40AF">
            96 말고 <tspan fill="#059669">가벼운 24</tspan>로 스마트하게!
          </text>
        </svg>
      );
    }

    /* 10: [통분 꿀팁] 공통 분모 찾기 */
    case 'redfrac5_common_denom_tips': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full" textRendering="geometricPrecision">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />

          {/* Top: J-man + speech bubble "가장 작은 공통분모로 통분하자" */}
          <Stickman x={34} y={27} scale={0.66} pose="sunglasses" armL={[-13, 10]} armR={[15, 4]} />

          <g>
            <polygon points="54,28 64,22 64,34" fill="#FFFFFF" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
            <rect x="63" y="11" width="165" height="34" rx="10" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
            <polygon points="56,28 65,23.5 65,32.5" fill="#FFFFFF" />
            <text x="145.5" y="32" textAnchor="middle" className="font-game" fontSize="10.8" fill="#E11D48">
              가장 작은 공통분모로 통분하자
            </text>
          </g>

          {/* Rule ① */}
          <circle cx="15" cy="79" r="8.2" fill="#059669" />
          <text x="15" y="82.6" textAnchor="middle" className="font-game" fontSize="9.5" fill="#FFFFFF">1</text>
          <text x="26" y="83.4" className="font-game" fontSize="12.8" letterSpacing="-0.25" fill={INK}>
            두 분모의 <tspan fill="#059669">최소공배수</tspan>를 공통분모로 정해
          </text>

          <line x1="16" y1="103" x2="224" y2="103" stroke="#DDD6FE" strokeWidth="1.6" strokeDasharray="4 3" />

          {/* Rule ② */}
          <circle cx="15" cy="126" r="8.2" fill="#7C3AED" />
          <text x="15" y="129.6" textAnchor="middle" className="font-game" fontSize="9.5" fill="#FFFFFF">2</text>
          <text x="26" y="130.4" className="font-game" fontSize="12.8" letterSpacing="-0.25" fill="#7C3AED">
            한 분모가 다른 분모의 배수라면,
          </text>
          <text x="26" y="149.4" className="font-game" fontSize="12.8" letterSpacing="-0.25" fill="#0F172A">
            <tspan fill="#BE123C">큰 분모</tspan>는 그대로 두는 거야!
          </text>

          <g transform="translate(0, 6)">
            <text x="18" y="187" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>(</text>
            <Frac x={37} y={183} num={2} den={3} scale={1.12} numColor="#EA580C" denColor="#7C3AED" barWidth={17} />
            <text x="56" y="175" textAnchor="middle" className="font-game" fontSize="10.2" fill="#7C3AED">×2</text>
            <text x="56" y="195" textAnchor="middle" className="font-game" fontSize="10.2" fill="#7C3AED">×2</text>
            <text x="70" y="187" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>,</text>
            <Frac x={87} y={183} num={5} den={6} scale={1.12} denColor="#059669" barWidth={17} />
            <text x="104" y="187" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>)</text>

            <text x="123" y="187" textAnchor="middle" className="font-game" fontSize="16" fill="#2563EB">⇒</text>

            <text x="142" y="187" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>(</text>
            <Frac x={161} y={183} num={4} den={6} scale={1.12} numColor="#E11D48" denColor="#059669" barWidth={17} />
            <text x="180" y="187" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>,</text>
            <Frac x={199} y={183} num={5} den={6} scale={1.12} denColor="#059669" barWidth={17} />
            <text x="218" y="187" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>)</text>
          </g>
        </svg>
      );
    }

    /* 11: 분수의 크기 비교 (상단: 사진1 크게 + 오른쪽 부등호 O / 하단: 시소 예시 동일 숫자) */
    case 'redfrac5_compare_two': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full" textRendering="geometricPrecision">
          <rect x="0" y="0" width="240" height="106" fill="#FFFFFF" />
          <rect x="0" y="106" width="240" height="124" fill={softBg('#EFF6FF')} />
          <line x1="12" y1="106" x2="228" y2="106" stroke="#93C5FD" strokeWidth="1.5" strokeDasharray="4 3" />

          {/* Step pills aligned directly over each arrow */}
          <rect x="47" y="17" width="66" height="21" rx="5" fill={softBg('#EFF6FF')} stroke="#BFDBFE" strokeWidth="1" />
          <polygon points="77,38 83,38 80,43" fill={softBg('#EFF6FF')} stroke="#BFDBFE" strokeWidth="0.9" strokeLinejoin="round" />
          <line x1="77.6" y1="38" x2="82.4" y2="38" stroke={softBg('#EFF6FF')} strokeWidth="1.6" />
          <text x="80" y="31.5" textAnchor="middle" className="font-game" fontSize="9.8" fill="#1D4ED8">
            ① 통분하기
          </text>

          <rect x="128" y="17" width="78" height="21" rx="5" fill={softBg('#FFF1F2')} stroke="#FECDD3" strokeWidth="1" />
          <polygon points="164,38 170,38 167,43" fill={softBg('#FFF1F2')} stroke="#FECDD3" strokeWidth="0.9" strokeLinejoin="round" />
          <line x1="164.6" y1="38" x2="169.4" y2="38" stroke={softBg('#FFF1F2')} strokeWidth="1.6" />
          <text x="167" y="31.5" textAnchor="middle" className="font-game" fontSize="9.5" fill="#BE123C">
            ② 크기 비교하기
          </text>

          {/* Large equation: (3/8, 5/12) → (9/24, 10/24) → 3/8 (<) 5/12 */}
          <g transform="translate(0, 4)">
            <text x="9" y="70" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>(</text>
            <Frac x={24} y={66} num={3} den={8} scale={0.86} numColor={INK} denColor={INK} barWidth={15} />
            <text x="38" y="70" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>,</text>
            <Frac x={54} y={66} num={5} den={12} scale={0.86} numColor={INK} denColor={INK} barWidth={17} />
            <text x="69" y="70" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>)</text>

            <text x="80" y="70" textAnchor="middle" className="font-game" fontSize="12.5" fill="#2563EB">→</text>

            <text x="91" y="70" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>(</text>
            <Frac x={107} y={66} num={9} den={24} scale={0.86} numColor="#1D4ED8" denColor="#1D4ED8" barWidth={17} />
            <text x="123" y="70" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>,</text>
            <Frac x={140} y={66} num={10} den={24} scale={0.86} numColor="#1D4ED8" denColor="#1D4ED8" barWidth={17} />
            <text x="156" y="70" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>)</text>

            <text x="167" y="70" textAnchor="middle" className="font-game" fontSize="12.5" fill="#2563EB">→</text>

            <Frac x={182} y={66} num={3} den={8} scale={0.86} numColor={INK} denColor={INK} barWidth={15} />
            {/* Circled inequality sign O */}
            <circle cx="201" cy="65.5" r="9.8" fill={softBg('#FFF1F2')} stroke="#BE123C" strokeWidth="2" />
            <text x="200.5" y="70" textAnchor="middle" className="font-game" fontSize="13.5" fill="#BE123C">&lt;</text>
            <Frac x={222} y={66} num={5} den={12} scale={0.86} numColor={INK} denColor={INK} barWidth={17} />
          </g>

          {/* Seesaw Comparison Visual (matched to 9/24 vs 10/24, small labels removed) */}
          <rect x="37" y="133" width="38" height="36" rx="5" fill={softBg('#FFF7ED')} stroke="#EA580C" strokeWidth="1.9" />
          <Frac x={56} y={151} num={9} den={24} scale={0.82} numColor="#EA580C" denColor="#1D4ED8" barWidth={16} />

          <rect x="134" y="142" width="40" height="38" rx="5" fill={softBg('#FEF2F2')} stroke="#DC2626" strokeWidth="2.1" />
          <Frac x={154} y={161} num={10} den={24} scale={0.85} numColor="#DC2626" denColor="#1D4ED8" barWidth={17} />

          {/* Tilted plank & Fulcrum (분모 24) */}
          <line x1="24" y1="169" x2="216" y2="196" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
          <polygon points="120,182 103,208 137,208" fill="#BFDBFE" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          <text x="120" y="204" textAnchor="middle" className="font-game" fontSize="7.4" fill="#1E40AF">
            분모24
          </text>

          <Stickman x={205} y={155} scale={0.72} pose="happy" armL={[-13, 8]} armR={[14, -10]} />
          <line x1="14" y1="209" x2="226" y2="209" stroke={INK} strokeWidth="1.8" />
        </svg>
      );
    }

    /* 15: 분수 → 소수로 고치기! (분모를 10·100으로 마법 변신!) */
    case 'redfrac5_frac_dec_convert': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full" textRendering="geometricPrecision">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF9C3')} />

          {/* Bold comic top header */}
          <circle cx="20" cy="20" r="10.5" fill="#EA580C" stroke={INK} strokeWidth="1.8" />
          <text x="20" y="24" textAnchor="middle" className="font-game" fontSize="11.5" fill="#FFFFFF">1</text>
          <text x="36" y="24.5" className="font-game" fontSize="13.2" fill="#92400E">
            분수 → 소수!
          </text>
          <rect x="136" y="9" width="94" height="21" rx="10.5" fill="#059669" stroke={INK} strokeWidth="1.7" />
          <text x="183" y="23" textAnchor="middle" className="font-game" fontSize="10.2" fill="#FFFFFF">
            분모 10·100!
          </text>

          {/* Example Card 1: 3/5 → 6/10 → 0.6 */}
          <rect x="13" y="38" width="218" height="53" rx="7" fill={isInkSaving ? '#CBD5E1' : INK} />
          <rect x="10" y="35" width="218" height="53" rx="7" fill="#FFFFFF" stroke="#059669" strokeWidth="2.2" />
          <Frac x={34} y={62} num={3} den={5} scale={1.12} numColor="#EA580C" denColor="#1D4ED8" barWidth={20} />
          {/* Right-side ×2 stamps */}
          <rect x="49" y="45" width="20" height="12" rx="3.5" fill="#FFF7ED" stroke="#EA580C" strokeWidth="1.2" />
          <text x="59" y="54" textAnchor="middle" className="font-game" fontSize="8.2" fill="#EA580C">×2</text>
          <rect x="49" y="67" width="20" height="12" rx="3.5" fill="#FFF7ED" stroke="#EA580C" strokeWidth="1.2" />
          <text x="59" y="76" textAnchor="middle" className="font-game" fontSize="8.2" fill="#EA580C">×2</text>
          <text x="84" y="67" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>=</text>
          <Frac x={112} y={62} num={6} den={10} scale={1.12} numColor="#059669" denColor="#059669" barWidth={22} />
          <text x="142" y="67" textAnchor="middle" className="font-game" fontSize="15" fill="#059669">⇒</text>
          <rect x="158" y="46" width="54" height="32" rx="7" fill={softBg('#ECFDF5')} stroke="#059669" strokeWidth="2.2" />
          <text x="185" y="68" textAnchor="middle" className="font-game" fontSize="17.5" fill="#065F46">0.6</text>

          {/* Example Card 2: 1/4 → 25/100 → 0.25 */}
          <rect x="13" y="98" width="218" height="53" rx="7" fill={isInkSaving ? '#CBD5E1' : INK} />
          <rect x="10" y="95" width="218" height="53" rx="7" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.2" />
          <Frac x={34} y={122} num={1} den={4} scale={1.12} numColor="#EA580C" denColor="#1D4ED8" barWidth={20} />
          {/* Right-side ×25 stamps */}
          <rect x="47" y="105" width="25" height="12" rx="3.5" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.2" />
          <text x="59.5" y="114" textAnchor="middle" className="font-game" fontSize="7.9" fill="#2563EB">×25</text>
          <rect x="47" y="127" width="25" height="12" rx="3.5" fill="#EFF6FF" stroke="#2563EB" strokeWidth="1.2" />
          <text x="59.5" y="136" textAnchor="middle" className="font-game" fontSize="7.9" fill="#2563EB">×25</text>
          <text x="84" y="127" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>=</text>
          <Frac x={112} y={122} num={25} den={100} scale={1.04} numColor="#2563EB" denColor="#2563EB" barWidth={25} />
          <text x="142" y="127" textAnchor="middle" className="font-game" fontSize="15" fill="#2563EB">⇒</text>
          <rect x="158" y="106" width="54" height="32" rx="7" fill={softBg('#EFF6FF')} stroke="#2563EB" strokeWidth="2.2" />
          <text x="185" y="128" textAnchor="middle" className="font-game" fontSize="15.5" fill="#1E40AF">0.25</text>

          {/* Bottom: Wizard J-man casting transform beam + Golden Partner Table */}
          <g transform="translate(31, 171)">
            {/* Magic wand raised upward */}
            <line x1="12" y1="6" x2="25" y2="-9" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
            <polygon points="25,-15 27,-10 32,-10 28,-6 29,-1 25,-4 21,-1 22,-6 18,-10 23,-10" fill="#FACC15" stroke={INK} strokeWidth="1.2" />
            <Stickman x={0} y={0} scale={0.68} pose="headband" armL={[-15, 16]} armR={[18, 6]} />
          </g>

          <rect x="69" y="164" width="164" height="40" rx="6" fill={isInkSaving ? '#CBD5E1' : INK} />
          <rect x="66" y="161" width="164" height="40" rx="6" fill="#FFFFFF" stroke="#D97706" strokeWidth="2.2" />
          <text x="148" y="177" textAnchor="middle" className="font-game" fontSize="10.4" fill="#B45309">
            꼭 외워!
          </text>
          <text x="148" y="193" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            <tspan fill="#059669">2×5=10</tspan>, <tspan fill="#2563EB">4×25=100</tspan>
          </text>

          <text x="120" y="222" textAnchor="middle" className="font-game" fontSize="11.2" fill="#92400E">
            분모의 <tspan fill="#DC2626">0 개수</tspan> = 소수점 뒤 자릿수!
          </text>
        </svg>
      );
    }

    /* 16: 소수 → 분수로 고치기! (소수점 뒤 칸 수 → 분모 10·100 → 기약분수 약분!) */
    case 'redfrac5_dec_to_frac': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full" textRendering="geometricPrecision">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />

          {/* Bold comic top header */}
          <circle cx="20" cy="20" r="10.5" fill="#2563EB" stroke={INK} strokeWidth="1.8" />
          <text x="20" y="24" textAnchor="middle" className="font-game" fontSize="11.5" fill="#FFFFFF">2</text>
          <text x="36" y="24.5" className="font-game" fontSize="13.2" fill="#1E3A8A">
            소수 → 분수!
          </text>
          <rect x="136" y="9" width="94" height="21" rx="10.5" fill="#DC2626" stroke={INK} strokeWidth="1.7" />
          <text x="183" y="23" textAnchor="middle" className="font-game" fontSize="10" fill="#FFFFFF">
            분모의 0 개수!
          </text>

          {/* Example Card 1: 0.4 → 4/10 (÷2) → 2/5 */}
          <rect x="13" y="38" width="218" height="53" rx="7" fill={isInkSaving ? '#CBD5E1' : INK} />
          <rect x="10" y="35" width="218" height="53" rx="7" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2.2" />
          <text x="38" y="67" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>
            0.<tspan fill="#EA580C">4</tspan>
          </text>
          <line x1="39" y1="71" x2="52" y2="71" stroke="#EA580C" strokeWidth="2.6" strokeLinecap="round" />
          <text x="45.5" y="82" textAnchor="middle" className="font-game" fontSize="8.6" fill="#EA580C">1칸!</text>
          <text x="69" y="67" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>=</text>
          <Frac x={96} y={62} num={4} den={10} scale={1.12} numColor={INK} denColor="#EA580C" barWidth={21} />
          {/* Right-side ÷2 stamps */}
          <rect x="112" y="45" width="21" height="12" rx="3.5" fill="#FFF1F2" stroke="#DC2626" strokeWidth="1.2" />
          <text x="122.5" y="54" textAnchor="middle" className="font-game" fontSize="8.2" fill="#DC2626">÷2</text>
          <rect x="112" y="67" width="21" height="12" rx="3.5" fill="#FFF1F2" stroke="#DC2626" strokeWidth="1.2" />
          <text x="122.5" y="76" textAnchor="middle" className="font-game" fontSize="8.2" fill="#DC2626">÷2</text>
          <text x="148" y="67" textAnchor="middle" className="font-game" fontSize="15" fill="#DC2626">→</text>
          <rect x="163" y="41" width="48" height="41" rx="7" fill={softBg('#ECFDF5')} stroke="#059669" strokeWidth="2.2" />
          <Frac x={187} y={62} num={2} den={5} scale={1.12} numColor="#059669" denColor="#059669" barWidth={18} />

          {/* Example Card 2: 0.75 → 75/100 (÷25) → 3/4 */}
          <rect x="13" y="98" width="218" height="53" rx="7" fill={isInkSaving ? '#CBD5E1' : INK} />
          <rect x="10" y="95" width="218" height="53" rx="7" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.2" />
          <text x="38" y="127" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
            0.<tspan fill="#2563EB">75</tspan>
          </text>
          <line x1="36" y1="131" x2="57" y2="131" stroke="#2563EB" strokeWidth="2.6" strokeLinecap="round" />
          <text x="46.5" y="142" textAnchor="middle" className="font-game" fontSize="8.6" fill="#2563EB">2칸!</text>
          <text x="69" y="127" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>=</text>
          <Frac x={96} y={122} num={75} den={100} scale={1.04} numColor={INK} denColor="#2563EB" barWidth={25} />
          {/* Right-side ÷25 stamps */}
          <rect x="112" y="105" width="25" height="12" rx="3.5" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.2" />
          <text x="124.5" y="114" textAnchor="middle" className="font-game" fontSize="7.9" fill="#7C3AED">÷25</text>
          <rect x="112" y="127" width="25" height="12" rx="3.5" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.2" />
          <text x="124.5" y="136" textAnchor="middle" className="font-game" fontSize="7.9" fill="#7C3AED">÷25</text>
          <text x="148" y="127" textAnchor="middle" className="font-game" fontSize="15" fill="#7C3AED">→</text>
          <rect x="163" y="101" width="48" height="41" rx="7" fill={softBg('#ECFDF5')} stroke="#059669" strokeWidth="2.2" />
          <Frac x={187} y={122} num={3} den={4} scale={1.12} numColor="#059669" denColor="#059669" barWidth={18} />

          {/* Bottom: Scissors sunglasses J-man + clean 2-line reminder */}
          <g transform="translate(36, 170)">
            {/* Red reduction scissors in right hand */}
            <g transform="translate(22, -2) rotate(-25)">
              <circle cx="-6" cy="-4.5" r="4" fill="none" stroke="#DC2626" strokeWidth="2.2" />
              <circle cx="-6" cy="4.5" r="4" fill="none" stroke="#DC2626" strokeWidth="2.2" />
              <line x1="-2" y1="-2" x2="12" y2="4" stroke="#64748B" strokeWidth="2.6" strokeLinecap="round" />
              <line x1="-2" y1="2" x2="12" y2="-4" stroke="#64748B" strokeWidth="2.6" strokeLinecap="round" />
            </g>
            <Stickman x={0} y={0} scale={0.72} pose="sunglasses" armL={[-15, 16]} armR={[16, 2]} />
          </g>

          <rect x="75" y="164" width="156" height="40" rx="6" fill={isInkSaving ? '#CBD5E1' : INK} />
          <rect x="72" y="161" width="156" height="40" rx="6" fill={softBg('#FFF1F2')} stroke="#DC2626" strokeWidth="2.2" />
          <text x="150" y="177" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            꼭 약분해!
          </text>
          <text x="150" y="193" textAnchor="middle" className="font-game" fontSize="10.4" fill="#059669">
            기약분수까지 끝!
          </text>

          <text x="120" y="222" textAnchor="middle" className="font-game" fontSize="11.2" fill="#1E3A8A">
            <tspan fill="#EA580C">1칸→10</tspan> · <tspan fill="#2563EB">2칸→100</tspan> · 끝까지 <tspan fill="#059669">기약분수</tspan>!
          </text>
        </svg>
      );
    }

    /* 13: 분수와 소수의 크기를 비교해 볼까요 (3/10 vs 0.4 — 심판 제이맨 + 소수/분수 변신 레버, 하단 2명·말풍선 제외) */
    case 'redfrac5_frac_vs_dec': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF9EB')} />

          {/* Top dashed comparison box centered horizontally: 3/10 vs 0.4 */}
          <rect
            x="74"
            y="10"
            width="92"
            height="44"
            rx="7"
            fill="#FFFFFF"
            stroke="#94A3B8"
            strokeWidth="1.6"
            strokeDasharray="3.5 2.5"
          />
          <Frac x={97} y={32} num={3} den={10} scale={0.78} numColor={INK} denColor={INK} barWidth={20} />
          <text x="120" y="37" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
            vs
          </text>
          <text x="146" y="38" textAnchor="middle" className="font-game" fontSize="15.5" fill={INK}>
            0.4
          </text>

          {/* Upper-right Referee J-man with single concise speech bubble */}
          <g transform="translate(188, 37) scale(0.49)">
            {/* Headband tails */}
            <path d="M -13 -5 L -21 -9 M -13 -3 L -20 -1" stroke="#7C3AED" strokeWidth="3.2" strokeLinecap="round" />
            {/* Head */}
            <circle cx="0" cy="0" r="13.5" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
            <LoopHair x={0} y={-13.5} />
            {/* Purple headband */}
            <rect x="-12.5" y="-6.2" width="25" height="4.4" rx="1" fill="#7C3AED" />
            {/* Eyes + determined mouth + whistle */}
            <circle cx="-4.2" cy="1" r="2" fill={INK} />
            <circle cx="4.2" cy="1" r="2" fill={INK} />
            <path d="M -3.5 6.5 L 3.5 6.5" stroke={INK} strokeWidth="2" strokeLinecap="round" />
            {/* Referee striped torso */}
            <rect x="-7.5" y="13.5" width="15" height="19" rx="2.5" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <line x1="-3.5" y1="14" x2="-3.5" y2="32" stroke={INK} strokeWidth="2.2" />
            <line x1="0.5" y1="14" x2="0.5" y2="32" stroke={INK} strokeWidth="2.2" />
            <line x1="4.5" y1="14" x2="4.5" y2="32" stroke={INK} strokeWidth="2.2" />
            {/* Pointing arm left toward centered box, right arm hip */}
            <line x1="-7.5" y1="18" x2="-27" y2="10" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="-27" cy="10" r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
            <line x1="7.5" y1="18" x2="16" y2="27" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="16" cy="27" r="2.6" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
            {/* Legs + purple sneakers */}
            <line x1="-3.5" y1="32.5" x2="-8" y2="49" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            <line x1="3.5" y1="32.5" x2="8" y2="49" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="-10" cy="51" rx="5.2" ry="3" fill="#7C3AED" stroke={INK} strokeWidth="1.4" />
            <ellipse cx="10" cy="51" rx="5.2" ry="3" fill="#7C3AED" stroke={INK} strokeWidth="1.4" />
            {/* Small whistle */}
            <circle cx="-2" cy="9.5" r="2.8" fill="#CBD5E1" stroke={INK} strokeWidth="1.2" />
          </g>

          {/* Single speech bubble: 통일해! */}
          <g>
            <rect x="180" y="4" width="54" height="20" rx="10" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
            <polygon points="196,23.5 202,23.5 196,29" fill="#FFFFFF" stroke={INK} strokeWidth="1.3" />
            <rect x="195" y="21.5" width="8" height="3" fill="#FFFFFF" />
            <text x="207" y="17.5" textAnchor="middle" className="font-game" fontSize="9.8" fill="#7C3AED">
              통일해!
            </text>
          </g>

          {/* Symmetric orange arrows pointing down from centered box */}
          <path d="M 98 56 L 80 67" stroke="#EA580C" strokeWidth="3.2" strokeLinecap="round" />
          <polygon points="75,70 80.5,61.2 85.1,69" fill="#EA580C" />
          <path d="M 142 56 L 160 67" stroke="#EA580C" strokeWidth="3.2" strokeLinecap="round" />
          <polygon points="165,70 159.5,61.2 154.9,69" fill="#EA580C" />

          {/* Dashed center divider */}
          <line x1="120" y1="74" x2="120" y2="152" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="3 3" />

          {/* LEFT PINK BOX: ① 소수로 변신! */}
          <rect
            x="6"
            y="72"
            width="108"
            height="82"
            rx="7"
            fill={softBg('#FDF2F8')}
            stroke="#EC4899"
            strokeWidth="1.6"
          />
          <text x="60" y="86" textAnchor="middle" className="font-game" fontSize="9.8" fill="#BE185D">
            ① 소수로 변신!
          </text>

          {/* Left J-man pulling lever */}
          <g transform="translate(22, 102) scale(0.42)">
            <path d="M -13 -5 L -21 -9 M -13 -3 L -20 -1" stroke="#7C3AED" strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="0" cy="0" r="13.5" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
            <LoopHair x={0} y={-13.5} />
            <rect x="-12.5" y="-6.2" width="25" height="4.4" rx="1" fill="#7C3AED" />
            <circle cx="-4" cy="1" r="2" fill={INK} />
            <circle cx="4" cy="1" r="2" fill={INK} />
            <path d="M -4 6 Q 0 9.5 4 6" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
            <line x1="0" y1="13.5" x2="0" y2="33" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            <line x1="0" y1="19" x2="17" y2="23" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
            <line x1="0" y1="19" x2="15" y2="14" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
            <line x1="0" y1="33" x2="-8" y2="49" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            <line x1="0" y1="33" x2="7" y2="49" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="-10" cy="51" rx="5" ry="2.8" fill="#7C3AED" stroke={INK} strokeWidth="1.4" />
            <ellipse cx="9" cy="51" rx="5" ry="2.8" fill="#7C3AED" stroke={INK} strokeWidth="1.4" />
          </g>
          {/* Left lever base + handle */}
          <rect x="30" y="121" width="12" height="4.5" rx="1.5" fill="#64748B" stroke={INK} strokeWidth="1" />
          <line x1="36" y1="121" x2="29" y2="111" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <circle cx="29" cy="110" r="2.6" fill="#EF4444" stroke={INK} strokeWidth="1" />

          {/* Left conversion: 3/10 → 0.3 */}
          <Frac x={57} y={108} num={3} den={10} scale={0.62} numColor={INK} denColor={INK} barWidth={20} />
          <text x="76" y="113" textAnchor="middle" className="font-game" fontSize="10.5" fill="#BE185D">
            →
          </text>
          <text x="96" y="114" textAnchor="middle" className="font-game" fontSize="12.5" fill={INK}>
            0.3
          </text>

          {/* Left comparison: 0.3 < 0.4 */}
          <text x="37" y="143" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            0.3
          </text>
          <circle cx="60" cy="138" r="8.2" fill="#FBCFE8" stroke="#EC4899" strokeWidth="1.4" />
          <text x="60" y="142.5" textAnchor="middle" className="font-game" fontSize="12.5" fill="#BE185D">
            &lt;
          </text>
          <text x="83" y="143" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            0.4
          </text>

          {/* RIGHT BLUE BOX: ② 분수로 변신! */}
          <rect
            x="126"
            y="72"
            width="108"
            height="82"
            rx="7"
            fill={softBg('#EFF6FF')}
            stroke="#3B82F6"
            strokeWidth="1.6"
          />
          <text x="180" y="86" textAnchor="middle" className="font-game" fontSize="9.8" fill="#1D4ED8">
            ② 분수로 변신!
          </text>

          {/* Right conversion: 0.4 → 4/10 */}
          <text x="145" y="114" textAnchor="middle" className="font-game" fontSize="12.5" fill={INK}>
            0.4
          </text>
          <text x="164" y="113" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            →
          </text>
          <Frac x={183} y={108} num={4} den={10} scale={0.62} numColor={INK} denColor={INK} barWidth={20} />

          {/* Right J-man pulling lever */}
          <g transform="translate(218, 102) scale(0.42)">
            <path d="M 13 -5 L 21 -9 M 13 -3 L 20 -1" stroke="#7C3AED" strokeWidth="3.2" strokeLinecap="round" />
            <circle cx="0" cy="0" r="13.5" fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
            <LoopHair x={0} y={-13.5} />
            <rect x="-12.5" y="-6.2" width="25" height="4.4" rx="1" fill="#7C3AED" />
            <circle cx="-4" cy="1" r="2" fill={INK} />
            <circle cx="4" cy="1" r="2" fill={INK} />
            <path d="M -4 6 Q 0 9.5 4 6" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
            <line x1="0" y1="13.5" x2="0" y2="33" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            <line x1="0" y1="19" x2="-17" y2="23" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
            <line x1="0" y1="19" x2="-15" y2="14" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
            <line x1="0" y1="33" x2="-7" y2="49" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            <line x1="0" y1="33" x2="8" y2="49" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="-9" cy="51" rx="5" ry="2.8" fill="#7C3AED" stroke={INK} strokeWidth="1.4" />
            <ellipse cx="10" cy="51" rx="5" ry="2.8" fill="#7C3AED" stroke={INK} strokeWidth="1.4" />
          </g>
          {/* Right lever base + handle */}
          <rect x="198" y="121" width="12" height="4.5" rx="1.5" fill="#64748B" stroke={INK} strokeWidth="1" />
          <line x1="204" y1="121" x2="211" y2="111" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <circle cx="211" cy="110" r="2.6" fill="#EF4444" stroke={INK} strokeWidth="1" />

          {/* Right comparison: 3/10 < 4/10 */}
          <Frac x={154} y={136} num={3} den={10} scale={0.56} numColor={INK} denColor={INK} barWidth={19} />
          <circle cx="180" cy="137" r="8.2" fill="#BFDBFE" stroke="#3B82F6" strokeWidth="1.4" />
          <text x="180" y="141.5" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">
            &lt;
          </text>
          <Frac x={206} y={136} num={4} den={10} scale={0.56} numColor={INK} denColor={INK} barWidth={19} />

          {/* Converging orange arrows into bottom result box */}
          <path d="M 88 156 L 97 164" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" />
          <polygon points="91,165 100,167 98,158" fill="#EA580C" />
          <path d="M 152 156 L 143 164" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" />
          <polygon points="142,158 140,167 149,165" fill="#EA580C" />

          {/* Centered final answer box (no bottom two J-men or bubbles) */}
          <rect x="57" y="170" width="128" height="36" rx="6" fill={INK} />
          <rect x="54" y="167" width="128" height="36" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <Frac x={86} y={185} num={3} den={10} scale={0.78} numColor={INK} denColor={INK} barWidth={20} />
          <circle cx="118" cy="185" r="9.5" fill="#FBCFE8" stroke="#EC4899" strokeWidth="1.6" />
          <text x="118" y="190" textAnchor="middle" className="font-game" fontSize="13.5" fill="#BE185D">
            &lt;
          </text>
          <text x="152" y="191" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
            0.4 !
          </text>

          {/* Bottom summary tagline */}
          <text x="120" y="220" textAnchor="middle" className="font-game" fontSize="9.8" fill="#B45309">
            분수든 소수든 무조건 같은 모양(옷)으로 통일!
          </text>
        </svg>
      );
    }

    /* 18: [최종 보스] 세 분수의 크기 비교 (2/3, 5/8, 3/4 → 5/8 < 2/3 < 3/4) */
    case 'redfrac5_boss': {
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

          <g transform="translate(46, 66)">
            <rect x="-30" y="-25" width="66" height="54" rx="4" fill={bossShadow} />
            <rect x="-33" y="-28" width="66" height="54" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <Frac x={0} y={-1} num={2} den={3} scale={1.18} barWidth={22} />
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-25" width="66" height="54" rx="4" fill={bossShadow} />
            <rect x="-33" y="-28" width="66" height="54" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <Frac x={0} y={-1} num={5} den={8} scale={1.18} barWidth={22} />
          </g>
          <g transform="translate(194, 66)">
            <rect x="-30" y="-25" width="66" height="54" rx="4" fill={bossShadow} />
            <rect x="-33" y="-28" width="66" height="54" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <Frac x={0} y={-1} num={3} den={4} scale={1.18} barWidth={22} />
          </g>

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

          <text x="144" y="120" textAnchor="middle" className="font-game" fontSize="10" fill={bossTextColor}>
            “세 분수를 통분해 크기 비교!”
          </text>

          <rect x="64" y="132" width="164" height="60" rx="2" fill={bossShadow} />
          <rect x="61" y="129" width="164" height="60" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <g transform="translate(88, 159) scale(0.86)">
            <rect x="-10" y="-22" width="20" height="18" rx="1.5" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2" strokeDasharray="3 2" />
            <line x1="-13" y1="0" x2="13" y2="0" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
            <rect x="-10" y="4" width="20" height="18" rx="1.5" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2" strokeDasharray="3 2" />
          </g>
          <text x="115" y="164" textAnchor="middle" className="font-game" fontSize="15" fill="#DC2626">&lt;</text>
          <g transform="translate(143, 159) scale(0.86)">
            <rect x="-10" y="-22" width="20" height="18" rx="1.5" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2" strokeDasharray="3 2" />
            <line x1="-13" y1="0" x2="13" y2="0" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
            <rect x="-10" y="4" width="20" height="18" rx="1.5" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2" strokeDasharray="3 2" />
          </g>
          <text x="171" y="164" textAnchor="middle" className="font-game" fontSize="15" fill="#DC2626">&lt;</text>
          <g transform="translate(198, 159) scale(0.86)">
            <rect x="-10" y="-22" width="20" height="18" rx="1.5" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2" strokeDasharray="3 2" />
            <line x1="-13" y1="0" x2="13" y2="0" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
            <rect x="-10" y="4" width="20" height="18" rx="1.5" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2" strokeDasharray="3 2" />
          </g>

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.6" fill={bossTextColor}>
            작은 것부터 차례로 머릿속으로 외쳐 보자!
          </text>
        </svg>
      );
    }

    case 'redfrac5_praise':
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
            5학년 1학기 4단원 완주!!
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

          <rect x="23" y="121" width="198" height="68" rx="4" fill={lightMode ? '#CBD5E1' : '#000000'} />
          <rect x="20" y="118" width="198" height="68" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="119" y="138" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">
            멋진 도전자, 약분과 통분 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10.2" fill="#334155">
            5-1 약분과 통분 20장 완전 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 약분·통분 챔피언 등극!!
          </text>
        </svg>
      );
    }
  }
};
