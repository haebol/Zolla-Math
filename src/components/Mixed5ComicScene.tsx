import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';

interface Mixed5ComicSceneProps {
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
          <path d="M -5 3 L -6 11" stroke="#0284C7" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 5 3 L 6 11" stroke="#0284C7" strokeWidth="2.2" strokeLinecap="round" />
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

export const Mixed5ComicScene: React.FC<Mixed5ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const softBg = (fullColor: string) => (isInkSaving ? '#FFFFFF' : fullColor);

  switch (sceneType) {
    /* 00: 도감 설명서 */
    case 'mixed5_guide': {
      const lightMode = inkMode !== 'full';
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        {
          color: "#2563EB",
          tag: "기본",
          rank: "★ N",
          desc: "+− · ×÷ 순서 (2장)"
        },
        {
          color: "#059669",
          tag: "필살",
          rank: "★★ R",
          desc: "섞인식·문장식 (4장)"
        },
        {
          color: "#D97706",
          tag: "핵심",
          rank: "★★★ SR",
          desc: "괄호()최우선 (3장)"
        },
        {
          color: "#EA580C",
          tag: "함정·도전",
          rank: "★★★ SR",
          desc: "순서·괄호함정 (5장)"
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
          <text x="120" y="71" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
            순서: 앞부터 → 곱·나 먼저 → 괄호·식 → 보스
          </text>

          {/* 2. Role & Rarity Table */}
          <rect x="12" y="94" width="220" height="128" rx="2" fill={guideShadow} />
          <rect x="10" y="92" width="220" height="128" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="20" y="109" className="font-game" fontSize="10.5" fill={INK}>
            역할 &amp; 희귀도 피라미드 (표지 1 + 16장)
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

    /* 02: 덧뺄 앞에서부터 */
    case 'mixed5_add_sub_order': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />

          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="12.2" fill="#1D4ED8">
            + · − 만? 👑 왼쪽부터 차례대로!
          </text>

          <text x="120" y="62" textAnchor="middle" className="font-mono-num font-bold" fontSize="23.5" fill={INK}>
            15 − 6 + 4 = <tspan fill="#047857">13</tspan>
          </text>
          {/* Step 1 bracket under 15 - 6 */}
          <path d="M 24 71 L 24 81 L 94 81 L 94 71" fill="none" stroke="#1D4ED8" strokeWidth="2.4" strokeLinecap="round" />
          <text x="59" y="99" textAnchor="middle" className="font-game" fontSize="15" fill="#1D4ED8">
            ① 9
          </text>
          {/* Step 2 bracket from ① 9 to + 4 */}
          <path d="M 59 104 L 59 115 L 146 115 L 146 71" fill="none" stroke="#047857" strokeWidth="2.4" strokeLinecap="round" />
          <text x="103" y="133" textAnchor="middle" className="font-game" fontSize="15" fill="#047857">
            ② 9 + 4 = 13!
          </text>

          <Stickman x={48} y={149} scale={0.86} pose="happy" armL={[-14, 16]} armR={[18, 2]} />
          <text x="154" y="164" textAnchor="middle" className="font-game" fontSize="12" fill="#B45309">
            + 와 − 는 동갑내기!
          </text>
          <text x="154" y="185" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            무조건 왼쪽 → 오른쪽!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E40AF">
            먼저 나온 기호부터 순서대로 풀자!
          </text>
        </svg>
      );
    }

    /* 03: 괄호 있는 덧뺄 */
    case 'mixed5_add_sub_bracket': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />

          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="12.5" fill="#065F46">
            👑 ( ) 괄호가 뜨면 무조건 1등!!
          </text>

          <text x="120" y="62" textAnchor="middle" className="font-mono-num font-bold" fontSize="22" fill={INK}>
            15 − <tspan fill="#DC2626">(6 + 4)</tspan> = <tspan fill="#047857">5</tspan>
          </text>
          {/* Step 1 under (6 + 4) */}
          <path d="M 82 71 L 82 81 L 170 81 L 170 71" fill="none" stroke="#DC2626" strokeWidth="2.4" strokeLinecap="round" />
          <text x="126" y="99" textAnchor="middle" className="font-game" fontSize="14" fill="#DC2626">
            ① 10 (괄호 먼저!)
          </text>
          <path d="M 32 71 L 32 115 L 126 115 L 126 104" fill="none" stroke="#047857" strokeWidth="2.4" strokeLinecap="round" />
          <text x="79" y="133" textAnchor="middle" className="font-game" fontSize="15" fill="#047857">
            ② 15 − 10 = 5!
          </text>

          <Stickman x={48} y={149} scale={0.86} pose="hero" armL={[-14, 16]} armR={[19, -4]} />
          <text x="154" y="164" textAnchor="middle" className="font-game" fontSize="11.5" fill="#B45309">
            ( ) 없으면 13 → 있으면 5!
          </text>
          <text x="154" y="185" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            괄호 하나로 답이 대변신!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            어디에 있든 괄호 안부터 1등으로 계산하자!
          </text>
        </svg>
      );
    }

    /* 04: 뒤의 6+4 먼저 함정 */
    case 'mixed5_back_first_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />

          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            ⚠️ 6+4=10 예뻐 보여도 먼저 ❌!
          </text>

          {/* Open comparison split */}
          <text x="60" y="48" textAnchor="middle" className="font-game" fontSize="11.2" fill="#DC2626">
            뒤 짝꿍 유혹 ❌
          </text>
          <text x="60" y="74" textAnchor="middle" className="font-mono-num font-bold" fontSize="15.5" fill={INK}>
            15 − <tspan fill="#DC2626">6 + 4</tspan>
          </text>
          <text x="60" y="102" textAnchor="middle" className="font-mono-num font-bold" fontSize="14.5" fill="#DC2626">
            15 − 10 = 5 ❌
          </text>
          <line x1="22" y1="60" x2="98" y2="108" stroke="#EF4444" strokeWidth="2.8" opacity="0.65" />
          <line x1="98" y1="60" x2="22" y2="108" stroke="#EF4444" strokeWidth="2.8" opacity="0.65" />

          <line x1="120" y1="36" x2="120" y2="116" stroke="#FCA5A5" strokeWidth="1.8" strokeDasharray="3 3" />

          <text x="180" y="48" textAnchor="middle" className="font-game" fontSize="11.2" fill="#047857">
            왼쪽부터 정석 ⭕
          </text>
          <text x="180" y="74" textAnchor="middle" className="font-mono-num font-bold" fontSize="15.5" fill={INK}>
            <tspan fill="#1D4ED8">15 − 6</tspan> + 4
          </text>
          <text x="180" y="102" textAnchor="middle" className="font-mono-num font-bold" fontSize="15" fill="#047857">
            9 + 4 = 13 ⭕
          </text>

          <Stickman x={46} y={149} scale={0.86} pose="crying" armL={[-13, 16]} armR={[15, 4]} />
          <polygon points="71,153 83,146 83,160" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="82" y="128" width="144" height="56" rx="10" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <polygon points="73,153 84,148 84,158" fill="#FFFFFF" />
          <text x="154" y="150" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            괄호 없을 땐 절대
          </text>
          <text x="154" y="170" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            뒤에 쉬운 것부터 풀지 마!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            눈에 예쁜 10 만들기 함정에 절대 속지 말자!
          </text>
        </svg>
      );
    }

    /* 05: 곱셈과 나눗셈 앞부터 */
    case 'mixed5_mul_div_order': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />

          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="12.2" fill="#1D4ED8">
            × · ÷ 만? 👑 이것도 왼쪽부터!!
          </text>

          <text x="120" y="62" textAnchor="middle" className="font-mono-num font-bold" fontSize="23" fill={INK}>
            24 ÷ 6 × 2 = <tspan fill="#047857">8</tspan>
          </text>
          <path d="M 26 71 L 26 81 L 102 81 L 102 71" fill="none" stroke="#1D4ED8" strokeWidth="2.4" strokeLinecap="round" />
          <text x="64" y="99" textAnchor="middle" className="font-game" fontSize="15" fill="#1D4ED8">
            ① 4
          </text>
          <path d="M 64 104 L 64 115 L 146 115 L 146 71" fill="none" stroke="#047857" strokeWidth="2.4" strokeLinecap="round" />
          <text x="105" y="133" textAnchor="middle" className="font-game" fontSize="15" fill="#047857">
            ② 4 × 2 = 8!
          </text>

          <Stickman x={48} y={149} scale={0.86} pose="sunglasses" armL={[-13, 16]} armR={[18, 2]} />
          <text x="154" y="164" textAnchor="middle" className="font-game" fontSize="12" fill="#B45309">
            × 와 ÷ 도 동갑내기!
          </text>
          <text x="154" y="185" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            앞에 있는 ÷ 부터 먼저!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E40AF">
            나눗셈이 앞에 있으면 나눗셈이 1번이다!
          </text>
        </svg>
      );
    }

    /* 06: 24 ÷ 6 × 2 함정 */
    case 'mixed5_mul_div_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />

          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="11.8" fill="#DC2626">
            ⚠️ 전국 오답 1위! 24÷6×2 = 2 ❌ → 8 ⭕!
          </text>

          <text x="60" y="48" textAnchor="middle" className="font-game" fontSize="11.2" fill="#DC2626">
            × 먼저 착각 ❌
          </text>
          <text x="60" y="74" textAnchor="middle" className="font-mono-num font-bold" fontSize="15.5" fill={INK}>
            24 ÷ <tspan fill="#DC2626">6 × 2</tspan>
          </text>
          <text x="60" y="102" textAnchor="middle" className="font-mono-num font-bold" fontSize="14.5" fill="#DC2626">
            24 ÷ 12 = 2 ❌
          </text>
          <line x1="22" y1="60" x2="98" y2="108" stroke="#EF4444" strokeWidth="2.8" opacity="0.65" />
          <line x1="98" y1="60" x2="22" y2="108" stroke="#EF4444" strokeWidth="2.8" opacity="0.65" />

          <line x1="120" y1="36" x2="120" y2="116" stroke="#FCA5A5" strokeWidth="1.8" strokeDasharray="3 3" />

          <text x="180" y="48" textAnchor="middle" className="font-game" fontSize="11.2" fill="#047857">
            왼쪽부터 정석 ⭕
          </text>
          <text x="180" y="74" textAnchor="middle" className="font-mono-num font-bold" fontSize="15.5" fill={INK}>
            <tspan fill="#1D4ED8">24 ÷ 6</tspan> × 2
          </text>
          <text x="180" y="102" textAnchor="middle" className="font-mono-num font-bold" fontSize="15" fill="#047857">
            4 × 2 = 8 ⭕
          </text>

          <Stickman x={46} y={149} scale={0.86} pose="panic" armL={[-13, 12]} armR={[15, 4]} />
          <polygon points="71,153 83,146 83,160" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="82" y="128" width="144" height="56" rx="10" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <polygon points="73,153 84,148 84,158" fill="#FFFFFF" />
          <text x="154" y="150" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            × 가 ÷ 보다 세지 않아!!
          </text>
          <text x="154" y="170" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            둘은 동급! 무조건 앞부터!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            시험에 가장 많이 나오는 낚시! 앞부터 풀자!
          </text>
        </svg>
      );
    }

    /* 07: 괄호 있는 곱나 */
    case 'mixed5_mul_div_bracket': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />

          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="12.5" fill="#065F46">
            👑 ( ) 괄호가 있으면 뒤라도 1등!
          </text>

          <text x="120" y="62" textAnchor="middle" className="font-mono-num font-bold" fontSize="22" fill={INK}>
            24 ÷ <tspan fill="#DC2626">(6 × 2)</tspan> = <tspan fill="#047857">2</tspan>
          </text>
          <path d="M 82 71 L 82 81 L 170 81 L 170 71" fill="none" stroke="#DC2626" strokeWidth="2.4" strokeLinecap="round" />
          <text x="126" y="99" textAnchor="middle" className="font-game" fontSize="14" fill="#DC2626">
            ① 12 (괄호 먼저!)
          </text>
          <path d="M 30 71 L 30 115 L 126 115 L 126 104" fill="none" stroke="#047857" strokeWidth="2.4" strokeLinecap="round" />
          <text x="78" y="133" textAnchor="middle" className="font-game" fontSize="15" fill="#047857">
            ② 24 ÷ 12 = 2!
          </text>

          <Stickman x={48} y={149} scale={0.86} pose="happy" armL={[-14, 16]} armR={[18, 2]} />
          <text x="154" y="164" textAnchor="middle" className="font-game" fontSize="12" fill="#B45309">
            ( ) 없을 때 = 8
          </text>
          <text x="154" y="185" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            ( ) 있을 때 = 2! 완전 딴판!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            문제 풀기 전 ( ) 괄호 유무부터 체크하자!
          </text>
        </svg>
      );
    }

    /* 08: 곱셈 우선 */
    case 'mixed5_priority_mul_over_add': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />

          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="12" fill="#B45309">
            덧·뺄 + × 섞이면? 👑 곱셈이 먼저!!
          </text>

          <text x="120" y="62" textAnchor="middle" className="font-mono-num font-bold" fontSize="22.5" fill={INK}>
            10 + <tspan fill="#1D4ED8">4 × 3</tspan> = <tspan fill="#047857">22</tspan>
          </text>
          <path d="M 86 71 L 86 81 L 154 81 L 154 71" fill="none" stroke="#1D4ED8" strokeWidth="2.4" strokeLinecap="round" />
          <text x="120" y="99" textAnchor="middle" className="font-game" fontSize="14" fill="#1D4ED8">
            ① 12 (곱셈 먼저!)
          </text>
          <path d="M 34 71 L 34 115 L 120 115 L 120 104" fill="none" stroke="#047857" strokeWidth="2.4" strokeLinecap="round" />
          <text x="77" y="133" textAnchor="middle" className="font-game" fontSize="15" fill="#047857">
            ② 10 + 12 = 22!
          </text>

          <Stickman x={48} y={149} scale={0.86} pose="sunglasses" armL={[-13, 16]} armR={[18, 2]} />
          <text x="154" y="164" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">
            × 는 + 보다 윗등급!
          </text>
          <text x="154" y="185" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            뒤에 있어도 × 부터 밑줄 쫙!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            곱셈 양쪽 숫자에 먼저 밑줄 긋고 시작하자!
          </text>
        </svg>
      );
    }

    /* 09: 나눗셈 우선 */
    case 'mixed5_priority_div_over_sub': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />

          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="12" fill="#B45309">
            덧·뺄 + ÷ 섞이면? 👑 나눗셈이 먼저!!
          </text>

          <text x="120" y="62" textAnchor="middle" className="font-mono-num font-bold" fontSize="22" fill={INK}>
            20 − <tspan fill="#EA580C">12 ÷ 4</tspan> = <tspan fill="#047857">17</tspan>
          </text>
          <path d="M 81 71 L 81 81 L 159 81 L 159 71" fill="none" stroke="#EA580C" strokeWidth="2.4" strokeLinecap="round" />
          <text x="120" y="99" textAnchor="middle" className="font-game" fontSize="14" fill="#EA580C">
            ① 3 (나눗셈 먼저!)
          </text>
          <path d="M 30 71 L 30 115 L 120 115 L 120 104" fill="none" stroke="#047857" strokeWidth="2.4" strokeLinecap="round" />
          <text x="75" y="133" textAnchor="middle" className="font-game" fontSize="15" fill="#047857">
            ② 20 − 3 = 17!
          </text>

          <Stickman x={48} y={149} scale={0.86} pose="hero" armL={[-14, 16]} armR={[19, -4]} />
          <text x="154" y="164" textAnchor="middle" className="font-game" fontSize="12" fill="#EA580C">
            ÷ 도 × 와 같은 윗등급!
          </text>
          <text x="154" y="185" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            20 − 12 = 8 ❌ 절대 금지!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            앞에 −가 있어도 나눗셈 ÷ 부터 먼저 풀자!
          </text>
        </svg>
      );
    }

    /* 10: 앞에서부터 풀다 42 함정 */
    case 'mixed5_left_to_right_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />

          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            ⚠️ 10+4×3 을 앞부터 풀면 42 ❌!!
          </text>

          <text x="60" y="48" textAnchor="middle" className="font-game" fontSize="11.2" fill="#DC2626">
            무조건 앞부터 ❌
          </text>
          <text x="60" y="74" textAnchor="middle" className="font-mono-num font-bold" fontSize="15.5" fill={INK}>
            <tspan fill="#DC2626">10 + 4</tspan> × 3
          </text>
          <text x="60" y="102" textAnchor="middle" className="font-mono-num font-bold" fontSize="14.5" fill="#DC2626">
            14 × 3 = 42 ❌
          </text>
          <line x1="22" y1="60" x2="98" y2="108" stroke="#EF4444" strokeWidth="2.8" opacity="0.65" />
          <line x1="98" y1="60" x2="22" y2="108" stroke="#EF4444" strokeWidth="2.8" opacity="0.65" />

          <line x1="120" y1="36" x2="120" y2="116" stroke="#FCA5A5" strokeWidth="1.8" strokeDasharray="3 3" />

          <text x="180" y="48" textAnchor="middle" className="font-game" fontSize="11.2" fill="#047857">
            곱셈 먼저 ⭕
          </text>
          <text x="180" y="74" textAnchor="middle" className="font-mono-num font-bold" fontSize="15.5" fill={INK}>
            10 + <tspan fill="#1D4ED8">4 × 3</tspan>
          </text>
          <text x="180" y="102" textAnchor="middle" className="font-mono-num font-bold" fontSize="14.8" fill="#047857">
            10 + 12 = 22 ⭕
          </text>

          <Stickman x={46} y={149} scale={0.86} pose="crying" armL={[-13, 16]} armR={[15, 4]} />
          <polygon points="71,153 83,146 83,160" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="82" y="128" width="144" height="56" rx="10" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <polygon points="73,153 84,148 84,158" fill="#FFFFFF" />
          <text x="154" y="150" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            + 와 × 가 섞였을 땐
          </text>
          <text x="154" y="170" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            ‘앞부터’ ❌ → ‘× 먼저’!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            같은 등급일 때만 앞부터! 다르면 ×, ÷ 먼저!
          </text>
        </svg>
      );
    }

    /* 11: 사칙연산 총출동 */
    case 'mixed5_four_ops_no_bracket': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />

          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="12" fill="#065F46">
            👑 3계명: ① ( ) → ② ×·÷ → ③ +·−
          </text>

          <text x="120" y="54" textAnchor="middle" className="font-mono-num font-bold" fontSize="16.2" fill={INK}>
            28 − <tspan fill="#DC2626">(3+5)</tspan> × <tspan fill="#1D4ED8">2</tspan> + <tspan fill="#1D4ED8">12÷4</tspan>
          </text>

          <text x="120" y="81" textAnchor="middle" className="font-game" fontSize="13.2" fill="#DC2626">
            ① (3+5)=8 → 8×2=16
          </text>
          <text x="120" y="103" textAnchor="middle" className="font-game" fontSize="13.2" fill="#1D4ED8">
            ② 12÷4=3 (곱·나 끝!)
          </text>
          <text x="120" y="128" textAnchor="middle" className="font-game" fontSize="15.5" fill="#047857">
            ③ 28 − 16 + 3 = 15!
          </text>

          <Stickman x={48} y={150} scale={0.84} pose="hero" armL={[-14, 16]} armR={[19, -4]} />
          <text x="154" y="164" textAnchor="middle" className="font-game" fontSize="11.8" fill="#B45309">
            식 밑에 ①, ②, ③ 번호
          </text>
          <text x="154" y="184" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            먼저 적고 풀면 실수 0%!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            긴 식일수록 암산 금지! 한 줄씩 내려쓰자!
          </text>
        </svg>
      );
    }

    /* 12: 중괄호 + 소괄호 */
    case 'mixed5_nested_brackets': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />

          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="12" fill="#B45309">
            {`🧅 ( ) 소괄호 → { } 중괄호 양파 벗기기!`}
          </text>

          <text x="120" y="55" textAnchor="middle" className="font-mono-num font-bold" fontSize="19" fill={INK}>
            36 ÷ <tspan fill="#1D4ED8">{`{`}</tspan>2 × <tspan fill="#DC2626">(7 − 4)</tspan>
            <tspan fill="#1D4ED8">{`}`}</tspan>
          </text>

          <text x="120" y="81" textAnchor="middle" className="font-game" fontSize="13.2" fill="#DC2626">
            ① 속 ( ): 7 − 4 = 3
          </text>
          <text x="120" y="103" textAnchor="middle" className="font-game" fontSize="13.2" fill="#1D4ED8">
            {`② 중 { }: 2 × 3 = 6`}
          </text>
          <text x="120" y="128" textAnchor="middle" className="font-game" fontSize="15.5" fill="#047857">
            ③ 최종: 36 ÷ 6 = 6!
          </text>

          <Stickman x={48} y={150} scale={0.84} pose="sunglasses" armL={[-13, 16]} armR={[18, 2]} />
          <text x="154" y="164" textAnchor="middle" className="font-game" fontSize="11.8" fill="#DC2626">
            안쪽 ( ) 탈출 →
          </text>
          <text x="154" y="184" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            {`중괄호 { } 탈출 → 끝!`}
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            괄호가 겹쳐 있을 땐 제일 안쪽부터 풀어내자!
          </text>
        </svg>
      );
    }

    /* 13: 괄호 빼먹기 함정 */
    case 'mixed5_drop_bracket_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />

          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            ⚠️ 식 합칠 때 ( ) 빼먹으면 땡!!
          </text>

          <text x="120" y="43" textAnchor="middle" className="font-game" fontSize="11.5" fill="#B45309">
            “사탕 12개 + 8개 합쳐서 ÷ 4명”
          </text>

          {/* Open split */}
          <text x="60" y="74" textAnchor="middle" className="font-mono-num font-bold" fontSize="14" fill="#DC2626">
            12 + 8 ÷ 4 ❌
          </text>
          <text x="60" y="98" textAnchor="middle" className="font-game" fontSize="10.8" fill="#64748B">
            (8÷4=2 먼저 됨!)
          </text>
          <line x1="22" y1="60" x2="98" y2="104" stroke="#EF4444" strokeWidth="2.4" opacity="0.6" />
          <line x1="98" y1="60" x2="22" y2="104" stroke="#EF4444" strokeWidth="2.4" opacity="0.6" />

          <line x1="120" y1="54" x2="120" y2="112" stroke="#FCA5A5" strokeWidth="1.8" strokeDasharray="3 3" />

          <text x="180" y="74" textAnchor="middle" className="font-mono-num font-bold" fontSize="14" fill="#047857">
            (12 + 8) ÷ 4 ⭕
          </text>
          <text x="180" y="100" textAnchor="middle" className="font-game" fontSize="13.2" fill="#047857">
            20 ÷ 4 = 5개!
          </text>

          <Stickman x={46} y={149} scale={0.86} pose="panic" armL={[-13, 12]} armR={[15, 4]} />
          <polygon points="71,153 83,146 83,160" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="82" y="128" width="144" height="56" rx="10" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <polygon points="73,153 84,148 84,158" fill="#FFFFFF" />
          <text x="154" y="150" textAnchor="middle" className="font-game" fontSize="11.2" fill="#DC2626">
            먼저 할 +, − 뒤엔 ×, ÷가
          </text>
          <text x="154" y="170" textAnchor="middle" className="font-game" fontSize="11.2" fill="#047857">
            새치기 못 하게 ( ) 방패!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            문장제 식 세울 땐 ( ) 괄호 방패가 생명이다!
          </text>
        </svg>
      );
    }

    /* 14: 두 식을 한 식으로 합치기 */
    case 'mixed5_word_to_one_expr': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />

          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="12" fill="#065F46">
            🔗 두 식 합체! 답 자리에 통째로 대입!
          </text>

          <text x="120" y="51" textAnchor="middle" className="font-mono-num font-bold" fontSize="15.5" fill="#1D4ED8">
            ① 100 − 70 = <tspan fill="#DC2626">30</tspan>
          </text>
          <text x="120" y="76" textAnchor="middle" className="font-mono-num font-bold" fontSize="15.5" fill="#EA580C">
            ② <tspan fill="#DC2626">30</tspan> ÷ 5 = 6
          </text>

          <path d="M 120 82 L 120 96" stroke="#047857" strokeWidth="2.6" strokeLinecap="round" />
          <polygon points="115,93 125,93 120,100" fill="#047857" />

          <rect x="18" y="103" width="204" height="32" rx="16" fill="#FFFFFF" stroke="#059669" strokeWidth="2.2" />
          <text x="120" y="125" textAnchor="middle" className="font-mono-num font-bold" fontSize="16.5" fill="#047857">
            <tspan fill="#DC2626">(100 − 70)</tspan> ÷ 5 = 6!
          </text>

          <Stickman x={48} y={151} scale={0.82} pose="hero" armL={[-14, 16]} armR={[19, -4]} />
          <text x="154" y="164" textAnchor="middle" className="font-game" fontSize="11.5" fill="#B45309">
            둘째 식의 ‘30’을 지우고
          </text>
          <text x="154" y="184" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            (100−70) 통째로 쏙!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            합칠 때 먼저 한 식이 +·−면 괄호를 꼭 쓰자!
          </text>
        </svg>
      );
    }

    /* 15: 괄호 위치 따라 크기 비교 */
    case 'mixed5_card_compare_quiz': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />

          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="12" fill="#5B21B6">
            ⚔️ 괄호 위치 하나로 답이 역전!!
          </text>

          {/* Left side open */}
          <text x="58" y="52" textAnchor="middle" className="font-mono-num font-bold" fontSize="14.5" fill={INK}>
            12 + 8 × 3
          </text>
          <text x="58" y="76" textAnchor="middle" className="font-mono-num font-bold" fontSize="12.5" fill="#475569">
            12 + 24
          </text>
          <text x="58" y="109" textAnchor="middle" className="font-mono-num font-bold" fontSize="22" fill="#1D4ED8">
            = 36
          </text>

          {/* Center compare badge */}
          <circle cx="120" cy="101" r="13" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.2" />
          <text x="120" y="107.5" textAnchor="middle" className="font-game" fontSize="18" fill="#DC2626">
            &lt;
          </text>

          {/* Right side open */}
          <text x="179" y="52" textAnchor="middle" className="font-mono-num font-bold" fontSize="13.8" fill="#DC2626">
            (12 + 8) × 3
          </text>
          <text x="182" y="76" textAnchor="middle" className="font-mono-num font-bold" fontSize="12.5" fill="#475569">
            20 × 3
          </text>
          <text x="182" y="109" textAnchor="middle" className="font-mono-num font-bold" fontSize="22" fill="#047857">
            = 60 🏆
          </text>

          <Stickman x={48} y={149} scale={0.86} pose="sunglasses" armL={[-13, 16]} armR={[18, 2]} />
          <text x="154" y="164" textAnchor="middle" className="font-game" fontSize="11.5" fill="#5B21B6">
            36 &lt; 60 (무려 24 차이!)
          </text>
          <text x="154" y="184" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            더한 뒤 ×3 하면 12도 3배!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#5B21B6">
            큰 수를 덩어리 전체에 곱할수록 답이 커져!
          </text>
        </svg>
      );
    }

    /* 16: 최종 보스 역산 */
    case 'mixed5_boss': {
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
            최종 보스! 혼합 계산 3관문
          </text>

          {/* 3 Clean Boss Cards */}
          <g transform="translate(46, 66)">
            <rect x="-31" y="-21" width="66" height="48" rx="4" fill={bossShadow} />
            <rect x="-34" y="-24" width="66" height="48" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-6" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">
              1관문
            </text>
            <text x="-1" y="13" textAnchor="middle" className="font-game" fontSize="8.8" fill={INK}>
              30−□×4=10
            </text>
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-21" width="66" height="48" rx="4" fill={bossShadow} />
            <rect x="-33" y="-24" width="66" height="48" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-6" textAnchor="middle" className="font-game" fontSize="9.5" fill="#7C3AED">
              묶기
            </text>
            <text x="0" y="13" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
              [□ × 4]
            </text>
          </g>
          <g transform="translate(194, 66)">
            <rect x="-30" y="-21" width="66" height="48" rx="4" fill={bossShadow} />
            <rect x="-33" y="-24" width="66" height="48" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-6" textAnchor="middle" className="font-game" fontSize="9.5" fill="#2563EB">
              거꾸로
            </text>
            <text x="0" y="13" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              □×4 = 20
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

          <text x="144" y="120" textAnchor="middle" className="font-game" fontSize="10" fill={bossTextColor}>
            “먼저 곱할 덩어리 [□×4] 묶기!”
          </text>

          {/* Crisp white podium for blank boxes */}
          <rect x="64" y="132" width="164" height="60" rx="4" fill={bossShadow} />
          <rect x="61" y="129" width="164" height="60" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <g transform="translate(91, 159)">
            <text x="0" y="-17" textAnchor="middle" className="font-game" fontSize="8.2" fill="#7C3AED">덩어리</text>
            <rect x="-18" y="-12" width="36" height="28" rx="3" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="2" strokeDasharray="3 2" />
            <text x="0" y="7" textAnchor="middle" className="font-game" fontSize="14" fill="#7C3AED">
              ?
            </text>
          </g>
          <g transform="translate(143, 159)">
            <text x="0" y="-17" textAnchor="middle" className="font-game" fontSize="8.2" fill="#059669">거꾸로</text>
            <rect x="-18" y="-12" width="36" height="28" rx="3" fill="#ECFDF5" stroke="#059669" strokeWidth="2" strokeDasharray="3 2" />
            <text x="0" y="7" textAnchor="middle" className="font-game" fontSize="14" fill="#059669">
              ?
            </text>
          </g>
          <g transform="translate(195, 159)">
            <text x="0" y="-17" textAnchor="middle" className="font-game" fontSize="8.2" fill="#DC2626">□ 정답</text>
            <rect x="-18" y="-12" width="36" height="28" rx="3" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2" strokeDasharray="3 2" />
            <text x="0" y="7" textAnchor="middle" className="font-game" fontSize="14" fill="#DC2626">
              ?
            </text>
          </g>

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="12" fill={bossTextColor}>
            빈칸 3개 정답을 머릿속으로 외쳐 보자!
          </text>
        </svg>
      );
    }

    case 'mixed5_praise':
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
            5학년 1학기 1단원 완주!!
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
            멋진 도전자, 혼합 계산 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="9.8" fill="#334155">
            5-1 자연수의 혼합 계산 17장 완전 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 사칙연산 챔피언 등극!!
          </text>
        </svg>
      );
    }
  }
};
