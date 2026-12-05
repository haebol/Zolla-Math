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
          color: "#2563EB",
          tag: "기본",
          rank: "★ N",
          desc: "같은분수·기초 (3장)"
        },
        {
          color: "#059669",
          tag: "필살",
          rank: "★★ R",
          desc: "약분·통분비법 (4장)"
        },
        {
          color: "#D97706",
          tag: "핵심",
          rank: "★★★ SR",
          desc: "기약분수·크기 (3장)"
        },
        {
          color: "#EA580C",
          tag: "함정·도전",
          rank: "★★★ SR",
          desc: "0금지·분수소수 (5장)"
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
            순서: 크기같은분수 → 약분 → 통분·비교
          </text>

          {/* 2. Role & Rarity Table */}
          <rect x="12" y="94" width="220" height="128" rx="2" fill={guideShadow} />
          <rect x="10" y="92" width="220" height="128" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="20" y="109" className="font-game" fontSize="10.5" fill={INK}>
            역할 &amp; 희귀도 피라미드 (표지 1 + 17장)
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

    case 'redfrac5_prereq_divmul': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">
            [선수학습] 약분=GCD · 통분=LCM 총출동!
          </text>

          {/* Left: GCD ladder for 12, 18 */}
          <rect x="14" y="34" width="102" height="106" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="65" y="51" textAnchor="middle" className="font-game" fontSize="11" fill="#059669">
            약분 무기 (GCD)
          </text>
          <g transform="translate(26, 62)" className="font-game" fontSize="14">
            <text x="6" y="14" fill="#DC2626">2</text>
            <path d="M 16 2 L 16 18 L 72 18" fill="none" stroke={INK} strokeWidth="2" />
            <text x="30" y="14" fill={INK}>12</text>
            <text x="54" y="14" fill={INK}>18</text>

            <text x="6" y="36" fill="#DC2626">3</text>
            <path d="M 16 24 L 16 40 L 72 40" fill="none" stroke={INK} strokeWidth="2" />
            <text x="33" y="36" fill={INK}>6</text>
            <text x="57" y="36" fill={INK}>9</text>

            <text x="33" y="57" fill="#475569">2</text>
            <text x="57" y="57" fill="#475569">3</text>
            {/* Left highlight box */}
            <rect x="0" y="1" width="15" height="39" rx="2" fill="none" stroke="#DC2626" strokeWidth="1.8" strokeDasharray="3 2" />
          </g>
          <text x="65" y="133" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            왼쪽만 2×3 = 6!
          </text>

          {/* Right: LCM ladder for 4, 6 */}
          <rect x="124" y="34" width="102" height="106" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="175" y="51" textAnchor="middle" className="font-game" fontSize="11" fill="#2563EB">
            통분 무기 (LCM)
          </text>
          <g transform="translate(136, 65)" className="font-game" fontSize="14">
            <text x="8" y="16" fill="#2563EB">2</text>
            <path d="M 18 4 L 18 21 L 70 21" fill="none" stroke={INK} strokeWidth="2" />
            <text x="34" y="16" fill={INK}>4</text>
            <text x="56" y="16" fill={INK}>6</text>

            <text x="34" y="41" fill="#2563EB">2</text>
            <text x="56" y="41" fill="#2563EB">3</text>
            {/* L shape highlight */}
            <path d="M 2 3 L 2 47 L 68 47 L 68 28 L 20 28 L 20 3 Z" fill="none" stroke="#2563EB" strokeWidth="1.8" strokeDasharray="3 2" />
          </g>
          <text x="175" y="133" textAnchor="middle" className="font-game" fontSize="10.5" fill="#2563EB">
            L자 2×2×3 = 12!
          </text>

          <Stickman x={44} y={145} scale={0.88} pose="headband" armL={[-13, 18]} armR={[15, 6]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="165" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            “2단원에서 배운 ㄴ자 무기 장착 완료!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
            이제 4단원 약분·통분 바로 출발하자!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E40AF">
            약분 = 왼쪽만(최대공약수), 통분 = L자 전부(최소공배수)!
          </text>
        </svg>
      );
    }

    /* 02: 크기가 같은 분수 (1/2 = 2/4 = 3/6) */
    case 'redfrac5_equiv_visual': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#B45309">
            조각 수만 다를 뿐 반 판 양은 똑같아!!
          </text>

          {/* Bar 1: 1/2 */}
          <g transform="translate(20, 34)">
            <rect x="0" y="0" width="75" height="26" fill={softBg('#FDBA74')} stroke={INK} strokeWidth="2" />
            <rect x="75" y="0" width="75" height="26" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
            <Frac x={182} y={13} num={1} den={2} scale={0.95} />
          </g>

          {/* Bar 2: 2/4 */}
          <g transform="translate(20, 74)">
            <rect x="0" y="0" width="37.5" height="26" fill={softBg('#FDBA74')} stroke={INK} strokeWidth="2" />
            <rect x="37.5" y="0" width="37.5" height="26" fill={softBg('#FDBA74')} stroke={INK} strokeWidth="2" />
            <rect x="75" y="0" width="37.5" height="26" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
            <rect x="112.5" y="0" width="37.5" height="26" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
            <Frac x={182} y={13} num={2} den={4} scale={0.95} />
          </g>

          {/* Bar 3: 3/6 */}
          <g transform="translate(20, 114)">
            <rect x="0" y="0" width="25" height="26" fill={softBg('#FDBA74')} stroke={INK} strokeWidth="2" />
            <rect x="25" y="0" width="25" height="26" fill={softBg('#FDBA74')} stroke={INK} strokeWidth="2" />
            <rect x="50" y="0" width="25" height="26" fill={softBg('#FDBA74')} stroke={INK} strokeWidth="2" />
            <rect x="75" y="0" width="25" height="26" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
            <rect x="100" y="0" width="25" height="26" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
            <rect x="125" y="0" width="25" height="26" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
            <Frac x={182} y={13} num={3} den={6} scale={0.95} />
          </g>

          {/* Vertical dashed half line across all 3 bars */}
          <line x1="95" y1="29" x2="95" y2="146" stroke="#DC2626" strokeWidth="2.4" strokeDasharray="4 2" />
          <text x="95" y="159" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            끝선이 칼같이 일치!!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="happy" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="74" y="164" width="152" height="24" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="150" y="180" textAnchor="middle" className="font-game" fontSize="12.5" fill="#047857">
            1/2 = 2/4 = 3/6 전부 같다!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            모양이 달라도 길이가 같으면 크기가 같은 분수!
          </text>
        </svg>
      );
    }

    /* 03: 크기가 같은 분수 ① 분모·분자에 같은 수 곱하기 */
    case 'redfrac5_equiv_mul': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">
            위·아래 똑같이 곱하면 크기가 같은 분수!
          </text>

          {/* 2/3 -> 4/6 -> 6/9 */}
          <rect x="14" y="34" width="212" height="96" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          <Frac x={40} y={82} num={2} den={3} scale={1.15} />
          {/* Top/Bottom ×2 arrows */}
          <path d="M 55 58 Q 76 42 97 58" fill="none" stroke="#EA580C" strokeWidth="2.2" />
          <polygon points="94,59 99,59 98,53" fill="#EA580C" />
          <text x="76" y="45" textAnchor="middle" className="font-game" fontSize="11.5" fill="#EA580C">
            ×2
          </text>

          <path d="M 55 104 Q 76 120 97 104" fill="none" stroke="#1D4ED8" strokeWidth="2.2" />
          <polygon points="94,103 99,103 98,109" fill="#1D4ED8" />
          <text x="76" y="123" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            ×2
          </text>

          <text x="76" y="86" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
            =
          </text>
          <Frac x={114} y={82} num={4} den={6} scale={1.15} />

          {/* ×3 from 2/3 or = 6/9 */}
          <text x="150" y="86" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
            =
          </text>
          <Frac x={184} y={82} num={6} den={9} scale={1.15} />
          <text x="184" y="48" textAnchor="middle" className="font-game" fontSize="10.5" fill="#059669">
            (2/3에 ×3!)
          </text>
          <text x="184" y="120" textAnchor="middle" className="font-game" fontSize="10.5" fill="#059669">
            (분모도 ×3!)
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="sunglasses" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="146" width="148" height="38" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="163" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            “0만 아니면 어떤 같은 수를”
          </text>
          <text x="152" y="178" textAnchor="middle" className="font-game" fontSize="11" fill="#EA580C">
            “위·아래 공평하게 곱해도 OK!”
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            2/3 = 4/6 = 6/9 = 8/12 … 끝없이 만들 수 있어!
          </text>
        </svg>
      );
    }

    /* 04: 크기가 같은 분수 ② 분모·분자를 같은 수로 나누기 */
    case 'redfrac5_equiv_div': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">
            위·아래 같은 수로 나누어도 크기는 같아!
          </text>

          <rect x="14" y="34" width="212" height="96" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          <Frac x={40} y={82} num={16} den={24} scale={1.1} />

          {/* ÷2 */}
          <path d="M 56 58 Q 76 42 96 58" fill="none" stroke="#EA580C" strokeWidth="2.2" />
          <text x="76" y="45" textAnchor="middle" className="font-game" fontSize="11" fill="#EA580C">
            ÷2
          </text>
          <path d="M 56 104 Q 76 120 96 104" fill="none" stroke="#1D4ED8" strokeWidth="2.2" />
          <text x="76" y="123" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">
            ÷2
          </text>
          <text x="76" y="86" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
            =
          </text>

          <Frac x={113} y={82} num={8} den={12} scale={1.1} />

          {/* ÷4 */}
          <path d="M 129 58 Q 149 42 169 58" fill="none" stroke="#EA580C" strokeWidth="2.2" />
          <text x="149" y="45" textAnchor="middle" className="font-game" fontSize="11" fill="#EA580C">
            ÷4
          </text>
          <path d="M 129 104 Q 149 120 169 104" fill="none" stroke="#1D4ED8" strokeWidth="2.2" />
          <text x="149" y="123" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">
            ÷4
          </text>
          <text x="149" y="86" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
            =
          </text>

          <Frac x={188} y={82} num={2} den={3} scale={1.18} />

          <Stickman x={44} y={145} scale={0.85} pose="happy" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="146" width="148" height="38" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="163" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            “큰 숫자를 쏙쏙 줄여도”
          </text>
          <text x="152" y="178" textAnchor="middle" className="font-game" fontSize="11" fill="#059669">
            “16/24 = 8/12 = 2/3 똑같네!”
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            같은 수(공약수)로 나누어 간단히! → 이것이 약분!
          </text>
        </svg>
      );
    }

    /* 05: [함정] 같은 수 더하기·빼기 ❌ & 0 곱하기 ❌ */
    case 'redfrac5_add_zero_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF1F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            [경고] 덧셈·뺄셈이랑 ×0은 절대 금지!!
          </text>

          {/* Left wrong box: +1 / +1 */}
          <rect x="12" y="32" width="104" height="106" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.4" />
          <text x="64" y="49" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            같은 수 더하기 ❌
          </text>
          <Frac x={35} y={84} num={1} den={3} scale={0.95} />
          <text x="64" y="72" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            +1
          </text>
          <text x="64" y="88" textAnchor="middle" className="font-game" fontSize="13" fill="#DC2626">
            ≠
          </text>
          <text x="64" y="106" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            +1
          </text>
          <Frac x={93} y={84} num={2} den={4} scale={0.95} />
          <line x1="20" y1="62" x2="108" y2="112" stroke="#EF4444" strokeWidth="3.2" />
          <text x="64" y="129" textAnchor="middle" className="font-game" fontSize="10" fill="#B91C1C">
            1/3보다 1/2이 훨씬 커!
          </text>

          {/* Right wrong box: ×0 / ×0 */}
          <rect x="124" y="32" width="104" height="106" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.4" />
          <text x="176" y="49" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            0 곱하기 ❌
          </text>
          <Frac x={147} y={84} num={1} den={3} scale={0.95} />
          <text x="176" y="72" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            ×0
          </text>
          <text x="176" y="88" textAnchor="middle" className="font-game" fontSize="13" fill="#DC2626">
            ≠
          </text>
          <text x="176" y="106" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            ×0
          </text>
          <Frac x={205} y={84} num={0} den={0} scale={0.95} />
          <line x1="132" y1="62" x2="220" y2="112" stroke="#EF4444" strokeWidth="3.2" />
          <text x="176" y="129" textAnchor="middle" className="font-game" fontSize="10" fill="#B91C1C">
            분모는 0이 될 수 없어!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="panic" armL={[-13, 10]} armR={[14, 10]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="10.8" fill="#DC2626">
            “으악! +1 했다가 완전 딴 분수 됨!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#059669">
            오직 0 아닌 같은 수 ×·÷만 허용!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            크기가 같은 분수 규칙: 0 아닌 같은 수 × 또는 ÷만!
          </text>
        </svg>
      );
    }

    /* 06: 약분 — 분모·분자를 공약수로 나누기 */
    case 'redfrac5_reduce_meaning': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#B45309">
            약분: 공약수로 나누어 가볍게 다이어트!
          </text>

          <rect x="14" y="34" width="212" height="102" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <Frac x={42} y={84} num={12} den={18} scale={1.15} />
          <path d="M 62 84 L 84 84" stroke={INK} strokeWidth="2.4" />
          <polygon points="81,80 88,84 81,88" fill={INK} />

          {/* Three ways to reduce 12/18 */}
          <g transform="translate(94, 42)" className="font-game">
            <text x="0" y="14" fontSize="11" fill="#475569">
              공약수 2로:
            </text>
            <Frac x={88} y={10} num={6} den={9} scale={0.72} />

            <text x="0" y="46" fontSize="11" fill="#475569">
              공약수 3으로:
            </text>
            <Frac x={88} y={42} num={4} den={6} scale={0.72} />

            <text x="0" y="78" fontSize="11.5" fill="#059669">
              공약수 6으로:
            </text>
            <Frac x={88} y={74} num={2} den={3} scale={0.78} />
            <text x="115" y="78" fontSize="10.5" fill="#DC2626">
              최강!
            </text>
          </g>

          <Stickman x={44} y={145} scale={0.85} pose="sunglasses" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            “6/9, 4/6, 2/3 모두 약분한 분수!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#B45309">
            공약수로 나누면 다 약분이야!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            모두 크기는 같고 표현만 간단해졌어!
          </text>
        </svg>
      );
    }

    /* 07: 기약분수 — 최대공약수로 한 방에 약분 끝! */
    case 'redfrac5_irreducible': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">
            기약분수 = 최대공약수로 한 방 컷!!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          {/* Diagonal slash cancellation visual */}
          <g transform="translate(52, 84)">
            <Frac x={0} y={0} num={18} den={24} scale={1.3} />
            <line x1="-14" y1="-8" x2="14" y2="-22" stroke="#EF4444" strokeWidth="2.6" />
            <line x1="-14" y1="22" x2="14" y2="8" stroke="#EF4444" strokeWidth="2.6" />
            <text x="20" y="-22" className="font-game" fontSize="16" fill="#059669">
              3
            </text>
            <text x="20" y="26" className="font-game" fontSize="16" fill="#059669">
              4
            </text>
          </g>

          <path d="M 100 84 L 136 84" stroke="#059669" strokeWidth="3" />
          <polygon points="132,79 142,84 132,89" fill="#059669" />
          <text x="119" y="75" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            ÷6 (GCD)
          </text>

          <rect x="148" y="48" width="66" height="72" rx="2" fill={softBg('#FEF9C3')} stroke={INK} strokeWidth="2.2" />
          <Frac x={181} y={78} num={3} den={4} scale={1.2} />
          <text x="181" y="113" textAnchor="middle" className="font-game" fontSize="10" fill="#B45309">
            공약수 1뿐!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="hero" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            “더는 못 나눠! 끝판왕 기약분수!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10" fill="#475569">
            최대공약수(6)로 1번에 3/4 완성!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            분모와 분자의 공약수가 1뿐이면 기약분수 완성!
          </text>
        </svg>
      );
    }

    /* 08: [함정] 약분 중간에 멈추면 땡! */
    case 'redfrac5_half_reduce_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF1F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            [함정] 기약분수라는데 3/9에서 멈추면 땡!!
          </text>

          <rect x="12" y="34" width="216" height="98" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          <Frac x={36} y={84} num={6} den={18} scale={1.05} />
          <text x="64" y="68" textAnchor="middle" className="font-game" fontSize="10.5" fill="#64748B">
            ÷2
          </text>
          <path d="M 52 78 L 76 78" stroke="#64748B" strokeWidth="2.2" />
          <polygon points="73,74 79,78 73,82" fill="#64748B" />

          {/* Trap middle stop: 3/9 */}
          <rect x="84" y="48" width="54" height="72" rx="2" fill={softBg('#FEE2E2')} stroke="#EF4444" strokeWidth="2" />
          <Frac x={111} y={76} num={3} den={9} scale={1.0} />
          <line x1="92" y1="54" x2="130" y2="96" stroke="#EF4444" strokeWidth="2.8" />
          <text x="111" y="113" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">
            멈춤 땡!!
          </text>

          {/* Continue ÷3 */}
          <text x="155" y="68" textAnchor="middle" className="font-game" fontSize="10.5" fill="#059669">
            ÷3 더!
          </text>
          <path d="M 142 78 L 166 78" stroke="#059669" strokeWidth="2.4" />
          <polygon points="163,74 169,78 163,82" fill="#059669" />

          <rect x="172" y="48" width="48" height="72" rx="2" fill={softBg('#DCFCE7')} stroke="#059669" strokeWidth="2.2" />
          <Frac x={196} y={76} num={1} den={3} scale={1.05} />
          <text x="196" y="113" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">
            끝! ⭕
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="crying" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            “3/9도 3으로 더 나뉘는데 까먹음ㅠ”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#059669">
            끝까지 나눠 1/3 돼야 기약분수!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            약분 끝! = 2, 3, 5, 7로 더 안 나눠지는지 꼭 검사!
          </text>
        </svg>
      );
    }

    /* 09: 통분 ① 두 분모의 곱을 공통분모로 만들기 */
    case 'redfrac5_common_denom_mul': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">
            통분 ① 서로의 분모를 크로스 곱하기!
          </text>

          <rect x="14" y="34" width="212" height="102" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          {/* Left: 3/4 */}
          <g transform="translate(52, 66)">
            <Frac x={0} y={0} num={3} den={4} scale={1.1} />
            <text x="26" y="-4" className="font-game" fontSize="10.5" fill="#2563EB">
              ×6
            </text>
            <text x="26" y="15" className="font-game" fontSize="10.5" fill="#2563EB">
              ×6
            </text>
            <path d="M 8 28 L 8 42" stroke={INK} strokeWidth="2" />
            <Frac x={8} y={55} num={18} den={24} scale={0.95} />
          </g>

          {/* Center label */}
          <text x="120" y="66" textAnchor="middle" className="font-game" fontSize="11" fill="#64748B">
            분모 곱
          </text>
          <text x="120" y="82" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            4×6=24
          </text>

          {/* Right: 5/6 */}
          <g transform="translate(178, 66)">
            <Frac x={0} y={0} num={5} den={6} scale={1.1} />
            <text x="-28" y="-4" className="font-game" fontSize="10.5" fill="#EA580C">
              ×4
            </text>
            <text x="-28" y="15" className="font-game" fontSize="10.5" fill="#EA580C">
              ×4
            </text>
            <path d="M -8 28 L -8 42" stroke={INK} strokeWidth="2" />
            <Frac x={-8} y={55} num={20} den={24} scale={0.95} />
          </g>

          <Stickman x={44} y={145} scale={0.85} pose="sunglasses" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            “3/4엔 6을, 5/6엔 4를 위·아래 곱!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            공통분모 24로 통분 완성!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E40AF">
            두 분모의 곱(4×6=24)을 공통분모로 맞추는 기본 기술!
          </text>
        </svg>
      );
    }

    /* 10: 통분 최강 비법 ② 최소공배수로 통분! */
    case 'redfrac5_common_denom_lcm': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">
            통분 최강 비법: 분모의 최소공배수(12)!!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          {/* Compare 24 vs 12 */}
          <g transform="translate(22, 44)">
            <rect x="0" y="0" width="84" height="78" rx="2" fill={softBg('#F1F5F9')} stroke="#94A3B8" strokeWidth="1.8" />
            <text x="42" y="16" textAnchor="middle" className="font-game" fontSize="10" fill="#475569">
              분모곱 (24)
            </text>
            <Frac x={24} y={48} num={18} den={24} scale={0.78} />
            <Frac x={60} y={48} num={20} den={24} scale={0.78} />
            <text x="42" y="72" textAnchor="middle" className="font-game" fontSize="9.5" fill="#64748B">
              숫자가 큼
            </text>
          </g>

          <text x="118" y="88" textAnchor="middle" className="font-game" fontSize="14" fill="#059669">
            VS
          </text>

          <g transform="translate(132, 44)">
            <rect x="0" y="0" width="86" height="78" rx="2" fill={softBg('#DCFCE7')} stroke="#059669" strokeWidth="2.2" />
            <text x="43" y="16" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">
              최소공배수 (12)
            </text>
            <Frac x={25} y={48} num={9} den={12} scale={0.85} />
            <Frac x={61} y={48} num={10} den={12} scale={0.85} />
            <text x="43" y="72" textAnchor="middle" className="font-game" fontSize="9.5" fill="#059669">
              초간단! 👑
            </text>
          </g>

          <Stickman x={44} y={145} scale={0.85} pose="hero" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            “4와 6의 최소공배수 12로 변신!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10" fill="#475569">
            3/4→(×3) 9/12, 5/6→(×2) 10/12!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            공통분모는 작을수록 계산 실수 ZERO!
          </text>
        </svg>
      );
    }

    /* 11: [대참사 함정] 분모만 바꾸고 분자에 안 곱하기 */
    case 'redfrac5_denom_only_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF1F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            [대참사] 분모만 12로 바꾸고 분자는 그대로?!
          </text>

          {/* Left wrong card */}
          <rect x="12" y="34" width="104" height="102" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.4" />
          <text x="64" y="51" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            분자 까먹음 ❌
          </text>
          <Frac x={34} y={84} num={2} den={3} scale={0.95} />
          <text x="63" y="88" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            →
          </text>
          <Frac x={92} y={84} num={2} den={12} scale={0.95} numColor="#DC2626" />
          <line x1="76" y1="62" x2="108" y2="108" stroke="#EF4444" strokeWidth="3" />
          <text x="64" y="126" textAnchor="middle" className="font-game" fontSize="9.8" fill="#B91C1C">
            아래만 ×4? 땡!!
          </text>

          {/* Right correct card */}
          <rect x="124" y="34" width="104" height="102" rx="2" fill="#FFFFFF" stroke="#059669" strokeWidth="2.4" />
          <text x="176" y="51" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            위·아래 똑같이! ⭕
          </text>
          <Frac x={146} y={84} num={2} den={3} scale={0.95} />
          <text x="175" y="70" textAnchor="middle" className="font-game" fontSize="10" fill="#059669">
            ×4
          </text>
          <text x="175" y="106" textAnchor="middle" className="font-game" fontSize="10" fill="#059669">
            ×4
          </text>
          <Frac x={204} y={84} num={8} den={12} scale={0.95} numColor="#059669" />
          <text x="176" y="126" textAnchor="middle" className="font-game" fontSize="9.8" fill="#047857">
            2×4 = 8/12 정답!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="panic" armL={[-13, 10]} armR={[14, 10]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            “분자 2도 똑같이 4배 해줘야지!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#059669">
            아래 ×4 하면 위에도 반드시 ×4!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            통분할 때 분모에 곱한 수를 분자에도 꼭 곱하자!
          </text>
        </svg>
      );
    }

    /* 12: 두 분수의 크기 비교 */
    case 'redfrac5_compare_two': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">
            두 분수 크기 비교: 통분 후 분자 대결!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          {/* Top row: 5/6 vs 7/9 */}
          <Frac x={60} y={62} num={5} den={6} scale={1.0} />
          <circle cx="120" cy="62" r="12" fill={softBg('#FEF9C3')} stroke={INK} strokeWidth="1.8" />
          <text x="120" y="67" textAnchor="middle" className="font-game" fontSize="14" fill="#DC2626">
            ?
          </text>
          <Frac x={180} y={62} num={7} den={9} scale={1.0} />

          {/* Down arrows */}
          <path d="M 60 82 L 60 95" stroke="#2563EB" strokeWidth="2" />
          <text x="80" y="92" className="font-game" fontSize="9.5" fill="#2563EB">
            ×3
          </text>
          <path d="M 180 82 L 180 95" stroke="#2563EB" strokeWidth="2" />
          <text x="196" y="92" className="font-game" fontSize="9.5" fill="#2563EB">
            ×2
          </text>

          {/* Bottom row: 15/18 > 14/18 */}
          <Frac x={60} y={114} num={15} den={18} scale={1.0} />
          <text x="120" y="119" textAnchor="middle" className="font-game" fontSize="18" fill="#DC2626">
            &gt;
          </text>
          <Frac x={180} y={114} num={14} den={18} scale={1.0} />

          <Stickman x={44} y={145} scale={0.85} pose="happy" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">
            “분모 18로 같으니까 15 vs 14!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#EA580C">
            그래서 5/6 &gt; 7/9 승리!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E40AF">
            분모가 같아지면 분자가 큰 쪽이 무조건 더 큰 분수!
          </text>
        </svg>
      );
    }

    /* 13: [스페셜] 세 분수 크기 비교 (1/2 기준 & 통분) */
    case 'redfrac5_compare_three_half': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#6D28D9">
            [스페셜] 세 분수 크기 비교 — 1/2 기준치기!
          </text>

          <rect x="14" y="34" width="212" height="102" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          {/* Number line 0 --- 1/2 --- 1 */}
          <line x1="26" y1="86" x2="214" y2="86" stroke={INK} strokeWidth="2.4" />
          <line x1="26" y1="80" x2="26" y2="92" stroke={INK} strokeWidth="2" />
          <line x1="120" y1="74" x2="120" y2="98" stroke="#DC2626" strokeWidth="2.6" />
          <line x1="214" y1="80" x2="214" y2="92" stroke={INK} strokeWidth="2" />

          <text x="26" y="108" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            0
          </text>
          <text x="120" y="110" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            1/2 (기준)
          </text>
          <text x="214" y="108" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            1
          </text>

          {/* Points */}
          <circle cx="88" cy="86" r="4.5" fill="#2563EB" stroke={INK} strokeWidth="1.5" />
          <text x="82" y="64" textAnchor="middle" className="font-game" fontSize="11.5" fill="#2563EB">
            3/8
          </text>
          <text x="72" y="126" textAnchor="middle" className="font-game" fontSize="9.5" fill="#2563EB">
            반보다 작음!
          </text>

          <circle cx="152" cy="86" r="4.5" fill="#059669" stroke={INK} strokeWidth="1.5" />
          <text x="150" y="64" textAnchor="middle" className="font-game" fontSize="11.5" fill="#059669">
            5/8
          </text>

          <circle cx="176" cy="86" r="4.5" fill="#7C3AED" stroke={INK} strokeWidth="1.5" />
          <text x="184" y="64" textAnchor="middle" className="font-game" fontSize="11.5" fill="#7C3AED">
            7/10
          </text>
          <text x="172" y="126" textAnchor="middle" className="font-game" fontSize="9.5" fill="#7C3AED">
            25/40 &lt; 28/40
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="sunglasses" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#6D28D9">
            “3/8은 1/2 미만이라 꼴찌 확정!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10" fill="#475569">
            나머지 5/8과 7/10만 통분하면 1초 컷!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#5B21B6">
            셋 다 통분 전, 1/2 기준(반)으로 먼저 갈라보자!
          </text>
        </svg>
      );
    }

    /* 14: 분수와 소수 크기 비교 */
    case 'redfrac5_frac_vs_dec': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#B45309">
            분수 vs 소수! 모양을 하나로 통일하자!
          </text>

          {/* Left method: fraction -> decimal */}
          <rect x="12" y="34" width="104" height="102" rx="2" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2.2" />
          <text x="64" y="51" textAnchor="middle" className="font-game" fontSize="10.5" fill="#EA580C">
            ① 소수로 변신!
          </text>
          <Frac x={34} y={78} num={3} den={5} scale={0.9} />
          <text x="53" y="82" className="font-game" fontSize="11" fill={INK}>
            =
          </text>
          <Frac x={72} y={78} num={6} den={10} scale={0.85} />
          <text x="95" y="82" className="font-game" fontSize="11" fill="#EA580C">
            =0.6
          </text>
          <text x="64" y="122" textAnchor="middle" className="font-game" fontSize="12" fill="#059669">
            0.6 &gt; 0.55!
          </text>

          {/* Right method: decimal -> fraction */}
          <rect x="124" y="34" width="104" height="102" rx="2" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.2" />
          <text x="176" y="51" textAnchor="middle" className="font-game" fontSize="10.5" fill="#2563EB">
            ② 분수로 변신!
          </text>
          <text x="148" y="82" textAnchor="middle" className="font-game" fontSize="12" fill="#2563EB">
            0.55 =
          </text>
          <Frac x={182} y={78} num={55} den={100} scale={0.82} />
          <text x="205" y="82" className="font-game" fontSize="10" fill="#64748B">
            =11/20
          </text>
          <text x="176" y="122" textAnchor="middle" className="font-game" fontSize="11.5" fill="#059669">
            12/20 &gt; 11/20!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="happy" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            “어느 쪽으로 바꿔도 3/5 승리!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10" fill="#B45309">
            분모 10, 100 만들면 소수 변신 초간단!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            분수를 소수로 OR 소수를 분수로 통일 후 비교!
          </text>
        </svg>
      );
    }

    /* 15: [도전] 대분수와 가분수 섞인 크기 비교 */
    case 'redfrac5_mixed_compare': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#6D28D9">
            [도전] 대분수 vs 가분수! 자연수부터 맞춰라!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          <Frac x={64} y={62} whole={1} num={3} den={5} scale={1.0} />
          <text x="114" y="67" textAnchor="middle" className="font-game" fontSize="13" fill="#64748B">
            VS
          </text>
          <Frac x={152} y={62} num={7} den={4} scale={1.0} />
          <text x="176" y="66" className="font-game" fontSize="12" fill="#059669">
            =
          </text>
          <Frac x={202} y={62} whole={1} num={3} den={4} scale={0.95} />

          {/* Step 2 compare fractional parts */}
          <line x1="24" y1="90" x2="216" y2="90" stroke="#DDD6FE" strokeWidth="1.8" />
          <text x="120" y="105" textAnchor="middle" className="font-game" fontSize="10.5" fill="#6D28D9">
            자연수(1)가 같으니 진분수만 20으로 통분!
          </text>
          <text x="120" y="124" textAnchor="middle" className="font-game" fontSize="12.5" fill="#DC2626">
            1과 12/20  &lt;  1과 15/20 (= 7/4)
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="headband" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#6D28D9">
            “가분수를 대분수로 바꾸면 깔끔!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10" fill="#475569">
            (분자가 같아 3/5 &lt; 3/4 바로 판정도 가능!)
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#5B21B6">
            대분수로 바꾸면 큰 수 계산 없이 진분수만 비교!
          </text>
        </svg>
      );
    }

    /* 16: [최종 보스] 조건에 맞는 크기가 같은 분수·기약분수 추리 */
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

          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="12.2" fill={bwMode ? INK : lightMode ? '#B45309' : '#FACC15'}>
            최종 보스! 약분과 통분 3관문
          </text>

          {/* 3 Gold-shadowed Boss Challenge Podiums */}
          <g transform="translate(46, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              1관문
            </text>
            <Frac x={-15} y={9} num={3} den={5} scale={0.72} barWidth={15} />
            <text x="11" y="13" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>
              합 32?
            </text>
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              2관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              합이 32면
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              몇 배 확대?
            </text>
          </g>
          <g transform="translate(194, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              3관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              3/5에 ×4
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              정답 분수?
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
            “기약분수 합(8)으로 몇 배 찾기!”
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
          <g transform="translate(195, 159) scale(0.88)">
            <rect x="-10" y="-22" width="20" height="18" rx="1.5" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2" strokeDasharray="3 2" />
            <line x1="-13" y1="0" x2="13" y2="0" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
            <rect x="-10" y="4" width="20" height="18" rx="1.5" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2" strokeDasharray="3 2" />
          </g>

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="12" fill={bossTextColor}>
            빈칸 3개 정답을 머릿속으로 외쳐 보자!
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
            멋진 도전자, 약분과 통분 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10.2" fill="#334155">
            5-1 약분과 통분 개념 완전 정복!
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
