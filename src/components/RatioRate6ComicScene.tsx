import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';

interface RatioRate6ComicSceneProps {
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
  scale?: number;
  numColor?: string;
  denColor?: string;
  barWidth?: number;
}> = ({
  x,
  y,
  num,
  den,
  scale = 1,
  numColor = '#EA580C',
  denColor = '#1D4ED8',
  barWidth = 22,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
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

export const RatioRate6ComicScene: React.FC<RatioRate6ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const softBg = (fullColor: string) => (isInkSaving ? '#FFFFFF' : fullColor);

  switch (sceneType) {
    /* 00: 6-1 비와 비율 도감 설명서 */
    case 'ratiorate6_guide': {
      const lightMode = inkMode !== 'full';
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        {
          color: "#2563EB",
          tag: "기본",
          rank: "★ N",
          desc: "비기초·4가지읽 (2장)"
        },
        {
          color: "#059669",
          tag: "필살",
          rank: "★★ R",
          desc: "비율·소수분수% (3장)"
        },
        {
          color: "#D97706",
          tag: "핵심",
          rank: "★★★ SR",
          desc: "비교÷기준·%핵심 (4장)"
        },
        {
          color: "#EA580C",
          tag: "함정·도전",
          rank: "★★★ SR",
          desc: "순서·소금물할인 (6장)"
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
            순서: 두수비교비 → 비율(÷) → 백분율(%)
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

    case 'ratiorate6_prereq_div_frac': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">
            [선수학습] 나눗셈 1초 분수·소수 변신!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          <text x="44" y="84" textAnchor="middle" className="font-game" fontSize="19" fill={INK}>
            3 ÷ 4
          </text>
          <path d="M 72 78 L 96 78" stroke="#2563EB" strokeWidth="2.5" />
          <polygon points="93,74 100,78 93,82" fill="#2563EB" />

          <Frac x={120} y={78} num={3} den={4} scale={1.15} />

          <path d="M 142 78 L 166 78" stroke="#059669" strokeWidth="2.5" />
          <polygon points="163,74 170,78 163,82" fill="#059669" />
          <text x="155" y="68" textAnchor="middle" className="font-game" fontSize="9.5" fill="#059669">
            ×25
          </text>

          <text x="196" y="84" textAnchor="middle" className="font-game" fontSize="18" fill="#059669">
            0.75
          </text>
          <text x="120" y="122" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            앞 숫자(3)는 분자! 뒤 숫자(4)는 분모!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="sunglasses" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            “3 ÷ 4 = 3/4 = 75/100 = 0.75!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            이것만 알면 비율 계산 절반 끝!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E40AF">
            나눗셈 ÷ 뒤의 수가 항상 분모 자리로 간다!
          </text>
        </svg>
      );
    }

    /* 02: 뺄셈 비교 vs 나눗셈 비교 */
    case 'ratiorate6_diff_vs_mul': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#B45309">
            사과 6개 vs 배 3개! 두 가지 비교법
          </text>

          {/* Left: subtraction */}
          <rect x="12" y="34" width="104" height="100" rx="2" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="2.2" />
          <text x="64" y="51" textAnchor="middle" className="font-game" fontSize="11" fill="#475569">
            ① 뺄셈 비교 (차이)
          </text>
          <text x="64" y="82" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>
            6 - 3 = 3
          </text>
          <text x="64" y="114" textAnchor="middle" className="font-game" fontSize="10.5" fill="#64748B">
            사과가 3개 더 많아!
          </text>

          {/* Right: division */}
          <rect x="124" y="34" width="104" height="100" rx="2" fill={softBg('#FEF9C3')} stroke="#D97706" strokeWidth="2.4" />
          <text x="176" y="51" textAnchor="middle" className="font-game" fontSize="11" fill="#B45309">
            ② 나눗셈 비교 (비율)
          </text>
          <text x="176" y="82" textAnchor="middle" className="font-game" fontSize="17" fill="#DC2626">
            6 ÷ 3 = 2배!
          </text>
          <text x="176" y="114" textAnchor="middle" className="font-game" fontSize="10.5" fill="#B45309">
            2배 많이 있네! ★
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="happy" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#B45309">
            “수가 2배(12, 6)로 커져도”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            “나눗셈 비교는 똑같이 2배 유지!”
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            ‘몇 배인가?’를 따지는 나눗셈 비교에서 비가 탄생!
          </text>
        </svg>
      );
    }

    /* 03: 비(比) 3 : 5 */
    case 'ratiorate6_ratio_meaning': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#B45309">
            기호 : (콜론) 으로 두 수를 나란히!
          </text>

          <rect x="16" y="34" width="208" height="98" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          {/* 3 apples */}
          <g transform="translate(46, 56)">
            <circle cx="-18" cy="0" r="7" fill="#EF4444" stroke={INK} strokeWidth="1.6" />
            <circle cx="0" cy="0" r="7" fill="#EF4444" stroke={INK} strokeWidth="1.6" />
            <circle cx="18" cy="0" r="7" fill="#EF4444" stroke={INK} strokeWidth="1.6" />
          </g>
          {/* 5 pears */}
          <g transform="translate(170, 56)">
            <circle cx="-26" cy="0" r="6" fill="#FACC15" stroke={INK} strokeWidth="1.5" />
            <circle cx="-13" cy="0" r="6" fill="#FACC15" stroke={INK} strokeWidth="1.5" />
            <circle cx="0" cy="0" r="6" fill="#FACC15" stroke={INK} strokeWidth="1.5" />
            <circle cx="13" cy="0" r="6" fill="#FACC15" stroke={INK} strokeWidth="1.5" />
            <circle cx="26" cy="0" r="6" fill="#FACC15" stroke={INK} strokeWidth="1.5" />
          </g>

          <text x="120" y="106" textAnchor="middle" className="font-game" fontSize="34" fill={INK}>
            <tspan fill="#EA580C">3</tspan> : <tspan fill="#1D4ED8">5</tspan>
          </text>
          <text x="64" y="124" textAnchor="middle" className="font-game" fontSize="10" fill="#EA580C">
            비교하는 양
          </text>
          <text x="176" y="124" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
            기준량
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="sunglasses" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            “사과 3개와 배 5개의 비 = 3 : 5!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#B45309">
            두 수의 나눗셈 비교 표시가 바로 ‘:’!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            두 수의 비는 기호 : 를 사이에 두고 쓴다!
          </text>
        </svg>
      );
    }

    /* 04: 비 읽는 법 4가지 */
    case 'ratiorate6_reading_four': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#047857">
            표현은 4가지! 뜻은 모두 3 : 5!
          </text>

          <rect x="14" y="32" width="212" height="104" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <g transform="translate(22, 48)" className="font-game" fontSize="12">
            <text x="0" y="6" fill={INK}>
              ① <tspan fill="#EA580C">3</tspan> 대 <tspan fill="#1D4ED8">5</tspan>
            </text>
            <text x="0" y="28" fill={INK}>
              ② <tspan fill="#EA580C">3</tspan>과 <tspan fill="#1D4ED8">5</tspan>의 비
            </text>
            <text x="0" y="50" fill={INK}>
              ③ <tspan fill="#1D4ED8">5에 대한</tspan> <tspan fill="#EA580C">3</tspan>의 비
            </text>
            <text x="0" y="72" fill={INK}>
              ④ <tspan fill="#EA580C">3</tspan>의 <tspan fill="#1D4ED8">5에 대한</tspan> 비
            </text>
          </g>

          <rect x="150" y="50" width="66" height="66" rx="2" fill={softBg('#DCFCE7')} stroke="#059669" strokeWidth="2.2" />
          <text x="183" y="88" textAnchor="middle" className="font-game" fontSize="22" fill={INK}>
            3 : 5
          </text>
          <text x="183" y="106" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">
            전부 똑같아!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="happy" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            “③번, ④번 문장만 조심하면 끝!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            ‘~에 대한’ 붙은 5가 무조건 뒤로!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            문장 순서에 속지 말고 ‘~에 대한’을 찾자!
          </text>
        </svg>
      );
    }

    /* 05: [오답 1위] ‘~에 대한’ 순서 뒤집기 함정 */
    case 'ratiorate6_order_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF1F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            [함정] “5에 대한 3의 비”를 5 : 3 쓰면 땡!!
          </text>

          <rect x="14" y="34" width="212" height="44" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="61" textAnchor="middle" className="font-game" fontSize="15.5" fill={INK}>
            “ <tspan fill="#1D4ED8">5에 대한</tspan>  <tspan fill="#EA580C">3</tspan>의 비 ”
          </text>

          {/* Left wrong */}
          <rect x="14" y="86" width="102" height="52" rx="2" fill={softBg('#FEE2E2')} stroke="#EF4444" strokeWidth="2.2" />
          <text x="65" y="114" textAnchor="middle" className="font-game" fontSize="20" fill="#DC2626">
            5 : 3
          </text>
          <line x1="36" y1="92" x2="94" y2="124" stroke="#EF4444" strokeWidth="3" />
          <text x="65" y="132" textAnchor="middle" className="font-game" fontSize="9.5" fill="#B91C1C">
            눈에 보이는 순서 ❌
          </text>

          {/* Right correct */}
          <rect x="124" y="86" width="102" height="52" rx="2" fill={softBg('#DCFCE7')} stroke="#059669" strokeWidth="2.2" />
          <text x="175" y="114" textAnchor="middle" className="font-game" fontSize="20" fill="#047857">
            3 : 5
          </text>
          <text x="175" y="132" textAnchor="middle" className="font-game" fontSize="9.5" fill="#059669">
            ‘~에 대한’=뒤! ⭕
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="panic" armL={[-13, 10]} armR={[14, 10]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            “‘~에 대한’ 꼬리표 = 기준량(뒤)!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#059669">
            무조건 뒤로 보내면 100점!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            “B에 대한 A의 비” = A : B ! 순서 절대 헷갈리지 마!
          </text>
        </svg>
      );
    }

    /* 06: 기준량 vs 비교하는 양 */
    case 'ratiorate6_base_vs_comp': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#047857">
            앞 = 비교하는 양!  뒤 = 기준량(받침대)!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          {/* Big 3 : 5 with boxes */}
          <rect x="26" y="46" width="80" height="50" rx="2" fill={softBg('#FFEDD5')} stroke="#EA580C" strokeWidth="2.2" />
          <text x="66" y="74" textAnchor="middle" className="font-game" fontSize="22" fill="#EA580C">
            3
          </text>
          <text x="66" y="90" textAnchor="middle" className="font-game" fontSize="10" fill="#C2410C">
            비교하는 양 (분자)
          </text>

          <text x="120" y="78" textAnchor="middle" className="font-game" fontSize="26" fill={INK}>
            :
          </text>

          <rect x="134" y="46" width="80" height="50" rx="2" fill={softBg('#DBEAFE')} stroke="#1D4ED8" strokeWidth="2.2" />
          <text x="174" y="74" textAnchor="middle" className="font-game" fontSize="22" fill="#1D4ED8">
            5
          </text>
          <text x="174" y="90" textAnchor="middle" className="font-game" fontSize="10" fill="#1E40AF">
            기준량 (분모)
          </text>

          <text x="120" y="122" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            기준량(뒤)이 분모로 들어가서 받쳐 준다!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="sunglasses" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            “주인공(앞) 3을 받침대(뒤) 5로 나눠!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            자리가 딱 고정돼 있어서 외우기 쉽다!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            앞 = 비교하는 양(분자), 뒤 = 기준량(분모)!
          </text>
        </svg>
      );
    }

    /* 07: 비율 = 비교하는 양 ÷ 기준량 */
    case 'ratiorate6_rate_meaning': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#B45309">
            비율 = 비교하는 양 ÷ 기준량!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="42" y="84" textAnchor="middle" className="font-game" fontSize="22" fill={INK}>
            3 : 5
          </text>
          <path d="M 74 78 L 96 78" stroke="#D97706" strokeWidth="2.4" />
          <polygon points="93,74 100,78 93,82" fill="#D97706" />

          <Frac x={122} y={78} num={3} den={5} scale={1.18} />

          <text x="152" y="83" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
            =
          </text>
          <text x="192" y="84" textAnchor="middle" className="font-game" fontSize="22" fill="#059669">
            0.6
          </text>

          <text x="120" y="122" textAnchor="middle" className="font-game" fontSize="11" fill="#B45309">
            비는 ‘3 : 5’ / 비율은 ‘3/5 또는 0.6’!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="happy" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            “3 ÷ 5 하면 분수 3/5, 소수 0.6!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#059669">
            비율은 분수나 소수 딱 1개 숫자로 써!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            분수로 쓰든 소수로 쓰든 같은 비율! 문제 조건만 확인!
          </text>
        </svg>
      );
    }

    /* 08: [함정] 기준량(분모) 뒤집기 함정 */
    case 'ratiorate6_rate_reverse_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF1F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            [함정] 전체(20)로 나눠야지 20÷8 하면 땡!!
          </text>

          <rect x="14" y="34" width="212" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="56" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            “전체 <tspan fill="#1D4ED8">20명</tspan> 중 안경 <tspan fill="#EA580C">8명</tspan>의 비율은?”
          </text>

          <rect x="14" y="78" width="102" height="58" rx="2" fill={softBg('#FEE2E2')} stroke="#EF4444" strokeWidth="2.2" />
          <text x="65" y="102" textAnchor="middle" className="font-game" fontSize="14" fill="#DC2626">
            20 ÷ 8 = 2.5
          </text>
          <line x1="26" y1="84" x2="104" y2="118" stroke="#EF4444" strokeWidth="2.8" />
          <text x="65" y="126" textAnchor="middle" className="font-game" fontSize="10" fill="#B91C1C">
            큰 수 앞세우기 ❌
          </text>

          <rect x="124" y="78" width="102" height="58" rx="2" fill={softBg('#DCFCE7')} stroke="#059669" strokeWidth="2.2" />
          <text x="175" y="102" textAnchor="middle" className="font-game" fontSize="14" fill="#047857">
            8 ÷ 20 = 0.4
          </text>
          <text x="175" y="126" textAnchor="middle" className="font-game" fontSize="10" fill="#059669">
            전체 20이 분모! ⭕
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="crying" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            “20이 커서 20÷8 했다가 틀림ㅠ”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#059669">
            전체(기준량) 20이 무조건 분모!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            일부의 비율 = 일부 ÷ 전체! 절대 거꾸로 나누지 마!
          </text>
        </svg>
      );
    }

    /* 09: 백분율(%) = 비율 × 100 */
    case 'ratiorate6_percent_meaning': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#B45309">
            백분율(%) = 기준량을 100으로! (비율 × 100)
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          <Frac x={42} y={76} num={3} den={5} scale={1.08} />
          <text x="68" y="80" className="font-game" fontSize="13" fill={INK}>
            =
          </text>
          <text x="95" y="82" textAnchor="middle" className="font-game" fontSize="17" fill="#059669">
            0.6
          </text>

          <path d="M 116 76 L 150 76" stroke="#EA580C" strokeWidth="2.6" />
          <polygon points="146,71 154,76 146,81" fill="#EA580C" />
          <text x="133" y="66" textAnchor="middle" className="font-game" fontSize="10.5" fill="#EA580C">
            ×100
          </text>

          <rect x="160" y="50" width="56" height="52" rx="2" fill={softBg('#FEF08A')} stroke={INK} strokeWidth="2.2" />
          <text x="188" y="84" textAnchor="middle" className="font-game" fontSize="22" fill="#7C3AED">
            60%
          </text>

          <text x="120" y="122" textAnchor="middle" className="font-game" fontSize="10.5" fill="#475569">
            반대로 60% → 60 ÷ 100 = 0.6!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="hero" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#7C3AED">
            “비율에 ×100만 하면 % 변신!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#EA580C">
            소수점이 오른쪽으로 두 칸 쓩!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            0.6 × 100 = 60% ! 기호 %(퍼센트) 꼭 붙이기!
          </text>
        </svg>
      );
    }

    /* 10: 분수 ↔ 소수 ↔ 백분율 황금 변신표 */
    case 'ratiorate6_convert_triangle': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#047857">
            단골 분수·소수·백분율(%) 황금 변신표!
          </text>

          <rect x="14" y="32" width="212" height="106" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          {/* Table header */}
          <rect x="14" y="32" width="212" height="22" fill={softBg('#D1FAE5')} stroke={INK} strokeWidth="2" />
          <text x="50" y="47" textAnchor="middle" className="font-game" fontSize="11" fill="#065F46">
            분수
          </text>
          <text x="120" y="47" textAnchor="middle" className="font-game" fontSize="11" fill="#065F46">
            소수
          </text>
          <text x="190" y="47" textAnchor="middle" className="font-game" fontSize="11" fill="#065F46">
            백분율
          </text>

          <g className="font-game" fontSize="11.5" textAnchor="middle">
            <text x="50" y="70" fill="#EA580C">1/2</text>
            <text x="120" y="70" fill="#1D4ED8">0.5</text>
            <text x="190" y="70" fill="#7C3AED">50%</text>

            <text x="50" y="90" fill="#EA580C">1/4</text>
            <text x="120" y="90" fill="#1D4ED8">0.25</text>
            <text x="190" y="90" fill="#7C3AED">25%</text>

            <text x="50" y="110" fill="#EA580C">3/4</text>
            <text x="120" y="110" fill="#1D4ED8">0.75</text>
            <text x="190" y="110" fill="#7C3AED">75%</text>

            <text x="50" y="130" fill="#EA580C">1/5</text>
            <text x="120" y="130" fill="#1D4ED8">0.2</text>
            <text x="190" y="130" fill="#7C3AED">20%</text>
          </g>

          <Stickman x={44} y={145} scale={0.85} pose="sunglasses" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            “이 4줄은 구구단처럼 바로 암기!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10" fill="#475569">
            (참고: 1/8 = 0.125 = 12.5%!)
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            분수·소수·%가 자유자재로 변신하면 1초 컷!
          </text>
        </svg>
      );
    }

    /* 11: [함정] 100% 넘는 비율도 있다! */
    case 'ratiorate6_over_100_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF1F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            [함정] 100%가 최대라고? 125%도 있다!!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          {/* Bus capacity 40 vs 50 riders */}
          <rect x="24" y="44" width="124" height="26" rx="2" fill={softBg('#DBEAFE')} stroke="#2563EB" strokeWidth="2" />
          <text x="86" y="61" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">
            버스 정원: 40명 (100%)
          </text>

          <rect x="24" y="78" width="155" height="26" rx="2" fill={softBg('#FEE2E2')} stroke="#DC2626" strokeWidth="2" />
          <text x="101" y="95" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            실제 탑승: 50명 (초과!!)
          </text>

          <text x="120" y="124" textAnchor="middle" className="font-game" fontSize="12" fill="#7C3AED">
            50 ÷ 40 = 1.25 → ×100 = 125%!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="panic" armL={[-13, 10]} armR={[14, 10]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            “비교하는 양이 더 크면 100% 초과!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#7C3AED">
            125%, 200% 나와도 당황 금지!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            기준량을 넘기면 백분율도 100%보다 커질 수 있어!
          </text>
        </svg>
      );
    }

    /* 12: 실생활 비율 ① 속력 & 인구밀도 */
    case 'ratiorate6_speed_pop': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">
            실생활 비율 ① 빠르기(속력) = 거리 ÷ 시간
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          {/* A car vs B train */}
          <rect x="22" y="44" width="94" height="80" rx="2" fill={softBg('#EFF6FF')} stroke="#3B82F6" strokeWidth="1.8" />
          <text x="69" y="61" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">
            A 버스 (2시간)
          </text>
          <text x="69" y="80" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            120 km
          </text>
          <text x="69" y="102" textAnchor="middle" className="font-game" fontSize="11" fill="#2563EB">
            120 ÷ 2
          </text>
          <text x="69" y="117" textAnchor="middle" className="font-game" fontSize="11.5" fill="#059669">
            = 시속 60 km
          </text>

          <rect x="124" y="44" width="94" height="80" rx="2" fill={softBg('#FEF9C3')} stroke="#F59E0B" strokeWidth="1.8" />
          <text x="171" y="61" textAnchor="middle" className="font-game" fontSize="11" fill="#B45309">
            B 기차 (3시간)
          </text>
          <text x="171" y="80" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            210 km
          </text>
          <text x="171" y="102" textAnchor="middle" className="font-game" fontSize="11" fill="#D97706">
            210 ÷ 3
          </text>
          <text x="171" y="117" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            = 시속 70 km 승!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="happy" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">
            “1시간에 간 거리로 맞춰 비교!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10" fill="#475569">
            인구밀도도 똑같이 인구 ÷ 넓이!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E40AF">
            시간·넓이가 다를 땐 나눗셈 비율로 1단위당 값 구하기!
          </text>
        </svg>
      );
    }

    /* 13: [스페셜] 소금물 진하기 */
    case 'ratiorate6_concentration': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#6D28D9">
            [스페셜] 소금물 진하기 = 소금 ÷ 소금물 전체!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          {/* Beaker */}
          <g transform="translate(54, 86)">
            <path d="M -22 -32 L -18 32 L 18 32 L 22 -32" fill="none" stroke={INK} strokeWidth="2.4" />
            <path d="M -19 -6 L -17 30 L 17 30 L 19 -6 Z" fill={softBg('#BAE6FD')} />
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="9.5" fill="#0369A1">
              물 170g
            </text>
            <text x="0" y="22" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">
              +소금30g
            </text>
          </g>

          <g transform="translate(152, 82)">
            <text x="0" y="-22" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
              소금물 = 170+30 = 200g!
            </text>
            <Frac x={-26} y={8} num={30} den={200} scale={0.9} barWidth={34} />
            <text x="10" y="13" className="font-game" fontSize="12" fill={INK}>
              ×100 =
            </text>
            <text x="48" y="14" textAnchor="middle" className="font-game" fontSize="18" fill="#7C3AED">
              15%
            </text>
          </g>

          <Stickman x={44} y={145} scale={0.85} pose="headband" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#6D28D9">
            “분모가 170이 아니라 200이야!!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
            소금까지 합친 ‘소금물’이 기준량!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#5B21B6">
            진하기(%) = 소금 양 ÷ (물 + 소금) × 100!
          </text>
        </svg>
      );
    }

    /* 14: [도전] 할인율(%) */
    case 'ratiorate6_discount_tax': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#6D28D9">
            [도전] 10000원 30% 세일! 70%만 내자!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          {/* Price bar */}
          <rect x="26" y="48" width="132" height="28" fill={softBg('#DCFCE7')} stroke={INK} strokeWidth="2" />
          <text x="92" y="66" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            내가 낼 돈: 70% (7000원!)
          </text>
          <rect x="158" y="48" width="56" height="28" fill={softBg('#FEE2E2')} stroke={INK} strokeWidth="2" />
          <text x="186" y="66" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            할인 30%
          </text>

          <text x="120" y="100" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            10000 × (1 - 0.3) = 10000 × <tspan fill="#059669">0.7</tspan>
          </text>
          <text x="120" y="122" textAnchor="middle" className="font-game" fontSize="15" fill="#7C3AED">
            = 7000원! (1초 암산!)
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="sunglasses" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#6D28D9">
            “30% 빼면 남은 70%만 곱하면 끝!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#059669">
            마트 세일 가격도 척척 계산!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#5B21B6">
            할인 가격 = 정가 × (1 - 할인 비율)!
          </text>
        </svg>
      );
    }

    /* 15: [스페셜] 전체(기준량) 역추적 */
    case 'ratiorate6_find_base': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#6D28D9">
            [스페셜] 전체의 25%가 6000원! 원래 가격은?
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          {/* 4 quarters */}
          <rect x="26" y="48" width="47" height="32" fill={softBg('#FEF08A')} stroke={INK} strokeWidth="2" />
          <rect x="73" y="48" width="47" height="32" fill={softBg('#F1F5F9')} stroke={INK} strokeWidth="2" />
          <rect x="120" y="48" width="47" height="32" fill={softBg('#F1F5F9')} stroke={INK} strokeWidth="2" />
          <rect x="167" y="48" width="47" height="32" fill={softBg('#F1F5F9')} stroke={INK} strokeWidth="2" />
          <text x="49.5" y="68" textAnchor="middle" className="font-game" fontSize="10" fill="#B45309">
            6000원
          </text>
          <text x="96.5" y="68" textAnchor="middle" className="font-game" fontSize="10" fill="#64748B">
            25%
          </text>
          <text x="143.5" y="68" textAnchor="middle" className="font-game" fontSize="10" fill="#64748B">
            25%
          </text>
          <text x="190.5" y="68" textAnchor="middle" className="font-game" fontSize="10" fill="#64748B">
            25%
          </text>

          <text x="120" y="104" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            전체 = 부분 ÷ 비율 = 6000 ÷ 0.25
          </text>
          <text x="120" y="123" textAnchor="middle" className="font-game" fontSize="14" fill="#DC2626">
            = 6000 × 4 = 24000원!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="headband" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#6D28D9">
            “기준량 찾을 땐 비율로 ÷ !”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#475569">
            25%가 4칸 모이면 100% 되니까 ×4!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#5B21B6">
            비교하는 양 = 전체×비율 / 전체 = 비교하는 양÷비율!
          </text>
        </svg>
      );
    }

    /* 16: [최종 보스] 가게 할인율 비교 */
    case 'ratiorate6_boss': {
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

          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="13.5" fill={bwMode ? INK : lightMode ? '#B45309' : '#FACC15'}>
            최종 보스! 비와 비율 3관문
          </text>

          {/* 3 Gold-shadowed Boss Challenge Podiums */}
          <g transform="translate(46, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              1관문
            </text>
            <text x="-1" y="6" textAnchor="middle" className="font-game" fontSize="8.6" fill={INK}>
              4000→3000
            </text>
            <text x="-1" y="19" textAnchor="middle" className="font-game" fontSize="8.6" fill="#2563EB">
              A 할인율(%)?
            </text>
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              2관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="8.6" fill={INK}>
              5000→3500
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="8.6" fill="#2563EB">
              B 할인율(%)?
            </text>
          </g>
          <g transform="translate(194, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              3관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              더 유리한
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              가게는 어디?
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
            “할인액 ÷ 원래 정가 × 100!”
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

    case 'ratiorate6_praise':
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
            6학년 1학기 4단원 완주!!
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
            멋진 도전자, 비와 비율 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10.2" fill="#334155">
            6-1 비와 비율 개념 포카 완전 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 백분율(%) 왕 챔피언 등극!!
          </text>
        </svg>
      );
    }
  }
};
