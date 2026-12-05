import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';

interface MulDiv4ComicSceneProps {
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

export const MulDiv4ComicScene: React.FC<MulDiv4ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const softBg = (fullColor: string) => (isInkSaving ? '#FFFFFF' : fullColor);

  switch (sceneType) {
    /* 00: 도감 설명서 */
    case 'muldiv4_guide': {
      const lightMode = inkMode !== 'full';
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        {
          color: "#2563EB",
          tag: "기본",
          rank: "★ N",
          desc: "몇백·몇십곱나눗 (4장)"
        },
        {
          color: "#059669",
          tag: "필살",
          rank: "★★ R",
          desc: "2층·어림몫 (3장)"
        },
        {
          color: "#D97706",
          tag: "핵심",
          rank: "★★★ SR",
          desc: "자릿수·검산 (3장)"
        },
        {
          color: "#EA580C",
          tag: "함정·도전",
          rank: "★★★ SR",
          desc: "일의자리0·최대곱 (5장)"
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
            순서: 3자리×2자리 → 3자리÷2자리 → 완주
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

    case 'muldiv4_prereq_3by1_div': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="12" width="218" height="28" rx="2" fill={INK} />
          <rect x="10" y="9" width="218" height="28" rx="2" fill={softBg('#DBEAFE')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="28" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">
            3학년 기본기 그대로 업그레이드!
          </text>

          {/* Left: 214 x 3 */}
          <rect x="12" y="48" width="102" height="92" rx="2" fill={INK} />
          <rect x="9" y="45" width="102" height="92" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="60" y="61" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            오른쪽부터 ×!
          </text>
          <text x="78" y="82" textAnchor="end" className="font-game" fontSize="16" fill={INK}>
            2 1 4
          </text>
          <text x="78" y="101" textAnchor="end" className="font-game" fontSize="16" fill={INK}>
            ×    3
          </text>
          <line x1="25" y1="107" x2="86" y2="107" stroke={INK} strokeWidth="2" />
          <text x="78" y="126" textAnchor="end" className="font-game" fontSize="17" fill="#EA580C">
            6 4 2
          </text>

          {/* Right: 84 / 4 */}
          <rect x="130" y="48" width="102" height="92" rx="2" fill={INK} />
          <rect x="127" y="45" width="102" height="92" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="178" y="61" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            왼쪽부터 ÷!
          </text>
          <text x="184" y="82" textAnchor="middle" className="font-game" fontSize="15" fill="#047857">
            2 1
          </text>
          <path d="M 164 87 L 204 87 M 164 87 Q 160 99 164 111" fill="none" stroke={INK} strokeWidth="2.2" />
          <text x="150" y="106" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
            4
          </text>
          <text x="184" y="106" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
            8 4
          </text>
          <text x="184" y="126" textAnchor="middle" className="font-game" fontSize="13" fill="#64748B">
            나머지 0
          </text>

          <Stickman x={54} y={145} scale={0.88} pose="sunglasses" armL={[-12, 20]} armR={[16, 12]} />
          <rect x="96" y="148" width="134" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="163" y="164" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            한 자리 → 두 자리만
          </text>
          <text x="163" y="178" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            늘어나도 규칙은 100% 같아!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E40AF">
            곱셈은 뒤에서, 나눗셈은 앞에서 출발!
          </text>
        </svg>
      );
    }

    /* 02: (세 자리 수) × (몇십) */
    case 'muldiv4_3by_tens': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="12" width="218" height="28" rx="2" fill={INK} />
          <rect x="10" y="9" width="218" height="28" rx="2" fill={softBg('#FEF9C3')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="28" textAnchor="middle" className="font-game" fontSize="12.5" fill={INK}>
            0 떼고 곱한 뒤 0 개수 합체!
          </text>

          <rect x="14" y="48" width="212" height="82" rx="2" fill={INK} />
          <rect x="11" y="45" width="212" height="82" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="117" y="72" textAnchor="middle" className="font-game" fontSize="19" fill={INK}>
            24<tspan fill="#DC2626">0</tspan> × 3<tspan fill="#DC2626">0</tspan> = 72<tspan fill="#DC2626">00</tspan>
          </text>
          {/* Underline 24 and 3 */}
          <rect x="33" y="83" width="84" height="28" rx="2" fill={softBg('#DBEAFE')} stroke="#1D4ED8" strokeWidth="1.8" />
          <text x="75" y="102" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">
            24 × 3 = 72
          </text>
          <rect x="126" y="83" width="86" height="28" rx="2" fill={softBg('#FEE2E2')} stroke="#DC2626" strokeWidth="1.8" />
          <text x="169" y="102" textAnchor="middle" className="font-game" fontSize="12.5" fill="#DC2626">
            0 두 개 → 00
          </text>

          <Stickman x={48} y={145} scale={0.9} pose="happy" armL={[-15, 16]} armR={[17, 6]} />

          <rect x="86" y="138" width="144" height="46" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="158" y="157" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">
            213 × 2<tspan fill="#DC2626">0</tspan> = 426<tspan fill="#DC2626">0</tspan>
          </text>
          <text x="158" y="175" textAnchor="middle" className="font-game" fontSize="10.5" fill="#475569">
            (213×2=426 뒤에 0 하나!)
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            알맹이 숫자끼리 먼저 곱하면 초간단!
          </text>
        </svg>
      );
    }

    /* 03: 가로셈 쪼개기 원리 */
    case 'muldiv4_3by2_split': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="14" y="12" width="214" height="28" rx="2" fill={INK} />
          <rect x="11" y="9" width="214" height="28" rx="2" fill={softBg('#D1FAE5')} stroke={INK} strokeWidth="2.2" />
          <text x="118" y="28" textAnchor="middle" className="font-game" fontSize="13.5" fill="#065F46">
            213 × 24 → 24를 4와 20으로!
          </text>

          {/* Split diagram */}
          <rect x="15" y="48" width="96" height="68" rx="2" fill={INK} />
          <rect x="12" y="45" width="96" height="68" rx="2" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2.2" />
          <text x="60" y="64" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            ① 일의 자리
          </text>
          <text x="60" y="84" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            213 × 4
          </text>
          <text x="60" y="103" textAnchor="middle" className="font-game" fontSize="15" fill="#1D4ED8">
            = 852
          </text>

          <text x="120" y="84" textAnchor="middle" className="font-game" fontSize="18" fill="#047857">
            +
          </text>

          <rect x="135" y="48" width="96" height="68" rx="2" fill={INK} />
          <rect x="132" y="45" width="96" height="68" rx="2" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2.2" />
          <text x="180" y="64" textAnchor="middle" className="font-game" fontSize="11.5" fill="#EA580C">
            ② 십의 자리
          </text>
          <text x="180" y="84" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            213 × 20
          </text>
          <text x="180" y="103" textAnchor="middle" className="font-game" fontSize="15" fill="#EA580C">
            = 4260
          </text>

          <Stickman x={46} y={145} scale={0.88} pose="sunglasses" armL={[-13, 18]} armR={[16, 10]} />

          <rect x="86" y="128" width="144" height="54" rx="2" fill={INK} />
          <rect x="83" y="125" width="144" height="54" rx="2" fill={softBg('#FEF9C3')} stroke={INK} strokeWidth="2.2" />
          <text x="155" y="145" textAnchor="middle" className="font-game" fontSize="11.5" fill="#475569">
            852 + 4260 =
          </text>
          <text x="155" y="168" textAnchor="middle" className="font-game" fontSize="20" fill="#047857">
            5112 완성!!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            두 번 따로 곱해서 더하면 큰 수 곱셈 끝!
          </text>
        </svg>
      );
    }

    /* 04: 세로셈 2층 합체 */
    case 'muldiv4_3by2_vertical': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="14" y="11" width="214" height="26" rx="2" fill={INK} />
          <rect x="11" y="8" width="214" height="26" rx="2" fill={softBg('#FEF08A')} stroke={INK} strokeWidth="2.2" />
          <text x="118" y="26" textAnchor="middle" className="font-game" fontSize="12.5" fill="#B45309">
            세로셈 2층 합체! (342 × 26)
          </text>

          {/* Vertical multiplication board */}
          <rect x="18" y="45" width="128" height="140" rx="2" fill={INK} />
          <rect x="15" y="42" width="128" height="140" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />

          <text x="126" y="65" textAnchor="end" className="font-game" fontSize="16" fill={INK}>
            3 4 2
          </text>
          <text x="126" y="85" textAnchor="end" className="font-game" fontSize="16" fill={INK}>
            ×   2 6
          </text>
          <line x1="32" y1="92" x2="132" y2="92" stroke={INK} strokeWidth="2" />

          <text x="126" y="111" textAnchor="end" className="font-game" fontSize="15" fill="#1D4ED8">
            2 0 5 2
          </text>
          <text x="108" y="131" textAnchor="end" className="font-game" fontSize="15" fill="#EA580C">
            6 8 4
          </text>
          <text x="126" y="131" textAnchor="end" className="font-game" fontSize="13" fill="#CBD5E1">
            0
          </text>
          <line x1="32" y1="138" x2="132" y2="138" stroke={INK} strokeWidth="2" />
          <text x="126" y="164" textAnchor="end" className="font-game" fontSize="18" fill="#047857">
            8 8 9 2
          </text>

          {/* Guide text */}
          <text x="152" y="110" className="font-game" fontSize="10.5" fill="#1D4ED8">
            ← 342×6 (1층)
          </text>
          <text x="152" y="130" className="font-game" fontSize="10.5" fill="#EA580C">
            ← 342×20 (2층!)
          </text>
          <Stickman x={190} y={145} scale={0.84} pose="hero" armL={[-16, 12]} armR={[14, 18]} />

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            2층은 십의 자리(4) 밑부터 시작해 한 칸 왼쪽으로!
          </text>
        </svg>
      );
    }

    /* 05: 세로셈 줄 안 밀기 함정 */
    case 'muldiv4_shift_align_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#FEE2E2')} stroke="#DC2626" strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            [함정] 2층 한 칸 안 밀면 대참사!!
          </text>

          {/* Wrong */}
          <rect x="10" y="45" width="104" height="104" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.2" />
          <text x="62" y="61" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            끝에 맞춤 ❌
          </text>
          <text x="96" y="81" textAnchor="end" className="font-game" fontSize="13.5" fill={INK}>
            2 1 3
          </text>
          <text x="96" y="97" textAnchor="end" className="font-game" fontSize="13.5" fill={INK}>
            ×  2 4
          </text>
          <line x1="28" y1="102" x2="100" y2="102" stroke={INK} strokeWidth="1.6" />
          <text x="96" y="117" textAnchor="end" className="font-game" fontSize="13" fill="#475569">
            8 5 2
          </text>
          <text x="96" y="132" textAnchor="end" className="font-game" fontSize="13" fill="#DC2626">
            4 2 6
          </text>
          <text x="96" y="146" textAnchor="end" className="font-game" fontSize="12.5" fill="#DC2626">
            1278 ❌
          </text>
          <line x1="25" y1="70" x2="98" y2="144" stroke="#EF4444" strokeWidth="2.8" />

          {/* Right */}
          <rect x="126" y="45" width="104" height="104" rx="2" fill="#FFFFFF" stroke="#059669" strokeWidth="2.2" />
          <text x="178" y="61" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            한 칸 왼쪽 ⭕
          </text>
          <text x="212" y="81" textAnchor="end" className="font-game" fontSize="13.5" fill={INK}>
            2 1 3
          </text>
          <text x="212" y="97" textAnchor="end" className="font-game" fontSize="13.5" fill={INK}>
            ×  2 4
          </text>
          <line x1="144" y1="102" x2="216" y2="102" stroke={INK} strokeWidth="1.6" />
          <text x="212" y="117" textAnchor="end" className="font-game" fontSize="13" fill="#1D4ED8">
            8 5 2
          </text>
          <text x="197" y="132" textAnchor="end" className="font-game" fontSize="13" fill="#047857">
            4 2 6
          </text>
          <text x="212" y="132" textAnchor="end" className="font-game" fontSize="11" fill="#94A3B8">
            0
          </text>
          <text x="212" y="146" textAnchor="end" className="font-game" fontSize="13" fill="#047857">
            5112 ⭕
          </text>

          <Stickman x={54} y={145} scale={0.85} pose="crying" armL={[-13, 18]} armR={[14, 16]} />
          <rect x="92" y="156" width="136" height="28" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="160" y="174" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            빈 일의 자리엔 연하게 0!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            426이 아니라 4260! 무조건 한 칸 왼쪽으로!
          </text>
        </svg>
      );
    }

    /* 06: 250 x 40 보너스 0 함정 */
    case 'muldiv4_zero_count_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#FEF08A')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            [함정] 250 × 40 끝 0이 왜 4개?!
          </text>

          <rect x="16" y="45" width="208" height="78" rx="2" fill={INK} />
          <rect x="13" y="42" width="208" height="78" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />

          <text x="117" y="66" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
            25<tspan fill="#1D4ED8">0</tspan> × 4<tspan fill="#1D4ED8">0</tspan> ={' '}
            <tspan fill="#EA580C">100</tspan>
            <tspan fill="#1D4ED8">00</tspan>
          </text>
          <text x="66" y="92" textAnchor="middle" className="font-game" fontSize="11" fill="#EA580C">
            25 × 4 = 100 (0 둘!)
          </text>
          <text x="174" y="92" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">
            + 뒤에 0 둘!
          </text>
          <text x="117" y="110" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            1000 ❌ (0 세 개 쓰면 땡!) → 10000 ⭕!
          </text>

          <Stickman x={54} y={144} scale={0.88} pose="panic" armL={[-14, 12]} armR={[14, 12]} />
          <rect x="92" y="134" width="136" height="48" rx="2" fill={softBg('#ECFDF5')} stroke="#059669" strokeWidth="2.2" />
          <text x="160" y="153" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            짝꿍 5×2, 25×4, 125×8은
          </text>
          <text x="160" y="171" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
            보너스 0이 새로 생긴다!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            알맹이 곱(100) 먼저 쓰고 떼어 놨던 0을 붙이자!
          </text>
        </svg>
      );
    }

    /* 07: 몇십으로 나누기 */
    case 'muldiv4_div_by_tens': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="14" y="11" width="214" height="26" rx="2" fill={INK} />
          <rect x="11" y="8" width="214" height="26" rx="2" fill={softBg('#DBEAFE')} stroke={INK} strokeWidth="2.2" />
          <text x="118" y="26" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">
            몇십 묶음으로 쏙쏙 나누기!
          </text>

          {/* Left: exact 240/30 */}
          <rect x="12" y="44" width="102" height="72" rx="2" fill={INK} />
          <rect x="9" y="41" width="102" height="72" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="60" y="59" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            딱 떨어질 때!
          </text>
          <text x="60" y="80" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>
            240 ÷ 30 = <tspan fill="#047857">8</tspan>
          </text>
          <text x="60" y="100" textAnchor="middle" className="font-game" fontSize="10.5" fill="#475569">
            (24 ÷ 3 = 8)
          </text>

          {/* Right: 195/30 */}
          <rect x="130" y="44" width="102" height="72" rx="2" fill={INK} />
          <rect x="127" y="41" width="102" height="72" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="178" y="59" textAnchor="middle" className="font-game" fontSize="11" fill="#EA580C">
            나머지 있을 때!
          </text>
          <text x="178" y="80" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>
            195 ÷ 30 = <tspan fill="#EA580C">6...15</tspan>
          </text>
          <text x="178" y="100" textAnchor="middle" className="font-game" fontSize="10.5" fill="#475569">
            30 × 6 = 180!
          </text>

          <Stickman x={48} y={145} scale={0.88} pose="sunglasses" armL={[-13, 18]} armR={[16, 10]} />
          <rect x="86" y="128" width="144" height="54" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="158" y="148" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            195 - 180 = <tspan fill="#DC2626">15</tspan> (나머지!)
          </text>
          <text x="158" y="169" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            30 × □ 가 195 넘지 않게!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E40AF">
            몇십에 1부터 9까지 곱해서 가장 가까운 수 찾기!
          </text>
        </svg>
      );
    }

    /* 08: 0 지워서 나머지 1 함정 */
    case 'muldiv4_div_tens_zero_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#FEE2E2')} stroke="#DC2626" strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="11.8" fill="#DC2626">
            [대참사 함정] 나머지가 1이라고?! 15야!!
          </text>

          {/* Vertical division comparison */}
          <rect x="12" y="45" width="104" height="100" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.2" />
          <text x="64" y="61" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            착각 계산 ❌
          </text>
          <text x="64" y="83" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            19 ÷ 3 = 6...1
          </text>
          <text x="64" y="106" textAnchor="middle" className="font-game" fontSize="12.5" fill="#DC2626">
            나머지 1 ❌
          </text>
          <text x="64" y="128" textAnchor="middle" className="font-game" fontSize="10.5" fill="#64748B">
            (일의 자리 5 어디감?)
          </text>
          <line x1="26" y1="68" x2="98" y2="132" stroke="#EF4444" strokeWidth="2.5" />

          <rect x="124" y="45" width="104" height="100" rx="2" fill="#FFFFFF" stroke="#059669" strokeWidth="2.2" />
          <text x="176" y="61" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            세로셈 진짜 답 ⭕
          </text>
          <text x="186" y="79" textAnchor="middle" className="font-game" fontSize="13" fill="#047857">
            6
          </text>
          <path d="M 160 83 L 204 83 M 160 83 Q 156 96 160 110" fill="none" stroke={INK} strokeWidth="1.8" />
          <text x="145" y="101" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            30
          </text>
          <text x="184" y="101" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            195
          </text>
          <text x="184" y="117" textAnchor="middle" className="font-game" fontSize="12" fill="#475569">
            180
          </text>
          <line x1="164" y1="121" x2="204" y2="121" stroke={INK} strokeWidth="1.4" />
          <text x="184" y="137" textAnchor="middle" className="font-game" fontSize="14" fill="#047857">
            15 ⭕
          </text>

          <Stickman x={52} y={145} scale={0.84} pose="panic" armL={[-13, 16]} armR={[14, 14]} />
          <rect x="88" y="154" width="140" height="30" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="158" y="173" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            몫은 같아도 나머진 그대로 15!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            0을 지울 땐 몫만 어림! 나머지는 원래 수에서 빼기!
          </text>
        </svg>
      );
    }

    /* 09: 두 자리 수 ÷ 두 자리 수 */
    case 'muldiv4_div_2by2': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="14" y="11" width="214" height="26" rx="2" fill={INK} />
          <rect x="11" y="8" width="214" height="26" rx="2" fill={softBg('#DBEAFE')} stroke={INK} strokeWidth="2.2" />
          <text x="118" y="26" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">
            86 ÷ 21 → 몇십으로 어림해 몫 찾기!
          </text>

          {/* Estimate bubble */}
          <rect x="16" y="45" width="108" height="72" rx="2" fill={INK} />
          <rect x="13" y="42" width="108" height="72" rx="2" fill={softBg('#FEF9C3')} stroke={INK} strokeWidth="2.2" />
          <text x="67" y="61" textAnchor="middle" className="font-game" fontSize="11" fill="#B45309">
            1단계: 어림하기!
          </text>
          <text x="67" y="82" textAnchor="middle" className="font-game" fontSize="12.5" fill={INK}>
            21 → <tspan fill="#1D4ED8">20</tspan>
          </text>
          <text x="67" y="101" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">
            80 ÷ 20 = 4!
          </text>

          {/* Vertical calc */}
          <rect x="134" y="45" width="96" height="96" rx="2" fill={INK} />
          <rect x="131" y="42" width="96" height="96" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="188" y="64" textAnchor="middle" className="font-game" fontSize="15" fill="#047857">
            4
          </text>
          <path d="M 164 69 L 208 69 M 164 69 Q 159 84 164 100" fill="none" stroke={INK} strokeWidth="2" />
          <text x="148" y="90" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
            21
          </text>
          <text x="186" y="90" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
            86
          </text>
          <text x="186" y="109" textAnchor="middle" className="font-game" fontSize="14" fill="#1D4ED8">
            84
          </text>
          <line x1="166" y1="115" x2="206" y2="115" stroke={INK} strokeWidth="1.6" />
          <text x="186" y="132" textAnchor="middle" className="font-game" fontSize="15" fill="#EA580C">
            2
          </text>

          <Stickman x={52} y={145} scale={0.88} pose="happy" armL={[-13, 18]} armR={[16, 10]} />
          <rect x="92" y="150" width="136" height="32" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="160" y="170" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            몫은 4, 나머지는 2! (2 &lt; 21 ⭕)
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E40AF">
            가까운 몇십으로 어림하면 몫이 바로 보인다!
          </text>
        </svg>
      );
    }

    /* 10: 몫이 한 자리 수인 3자리÷2자리 */
    case 'muldiv4_div_3by2_one_digit': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#D1FAE5')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#065F46">
            256 ÷ 32 → 앞 두 자리(25)가 작네?!
          </text>

          <rect x="16" y="45" width="118" height="106" rx="2" fill={INK} />
          <rect x="13" y="42" width="118" height="106" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          {/* Highlight 25 < 32 */}
          <rect x="57" y="75" width="28" height="20" rx="2" fill={softBg('#FEE2E2')} stroke="#EF4444" strokeWidth="1.5" />
          <text x="98" y="64" textAnchor="middle" className="font-game" fontSize="16" fill="#047857">
            8
          </text>
          <path d="M 54 70 L 114 70 M 54 70 Q 49 87 54 105" fill="none" stroke={INK} strokeWidth="2.2" />
          <text x="34" y="90" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>
            32
          </text>
          <text x="83" y="90" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>
            2 5 6
          </text>
          <text x="83" y="112" textAnchor="middle" className="font-game" fontSize="14.5" fill="#1D4ED8">
            2 5 6
          </text>
          <line x1="56" y1="118" x2="112" y2="118" stroke={INK} strokeWidth="1.6" />
          <text x="98" y="137" textAnchor="middle" className="font-game" fontSize="15" fill="#047857">
            0
          </text>

          <Stickman x={182} y={76} scale={0.85} pose="hero" armL={[-18, 12]} armR={[14, 18]} />

          <rect x="136" y="138" width="94" height="44" rx="2" fill={softBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <text x="183" y="156" textAnchor="middle" className="font-game" fontSize="10.5" fill="#B45309">
            일의 자리에 8!
          </text>
          <text x="183" y="173" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            끝자리 2×8=16!
          </text>

          <rect x="13" y="156" width="114" height="26" rx="2" fill="#FFFFFF" stroke="#DC2626" strokeWidth="1.8" />
          <text x="70" y="174" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            25 &lt; 32 → 몫 1자리!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            앞 두 자리가 작으면 몫은 꼭 일의 자리에 쓰자!
          </text>
        </svg>
      );
    }

    /* 11: 어림한 몫 UP·DOWN 조절 */
    case 'muldiv4_div_estimate_adjust': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#FEF08A')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#B45309">
            [필살] 294 ÷ 48 → 어림 몫 조절하기!
          </text>

          {/* Left: 5 too small */}
          <rect x="12" y="45" width="102" height="92" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.2" />
          <text x="63" y="61" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            5 넣었더니 부족!
          </text>
          <text x="63" y="80" textAnchor="middle" className="font-game" fontSize="12.5" fill={INK}>
            48 × 5 = 240
          </text>
          <text x="63" y="99" textAnchor="middle" className="font-game" fontSize="12.5" fill="#DC2626">
            남음 54 ≥ 48 ❌
          </text>
          <text x="63" y="122" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">
            몫 +1 UP! ↑
          </text>

          {/* Right: 6 perfect */}
          <rect x="128" y="45" width="102" height="92" rx="2" fill="#FFFFFF" stroke="#059669" strokeWidth="2.2" />
          <text x="179" y="61" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            6으로 고치니 딱!
          </text>
          <text x="179" y="80" textAnchor="middle" className="font-game" fontSize="12.5" fill={INK}>
            48 × 6 = 288
          </text>
          <text x="179" y="99" textAnchor="middle" className="font-game" fontSize="12.5" fill="#047857">
            남음 6 &lt; 48 ⭕
          </text>
          <text x="179" y="122" textAnchor="middle" className="font-game" fontSize="12.5" fill="#047857">
            정답: 6...6!
          </text>

          <Stickman x={46} y={145} scale={0.86} pose="sunglasses" armL={[-13, 18]} armR={[16, 10]} />
          <rect x="84" y="144" width="144" height="38" rx="2" fill={softBg('#EEF2FF')} stroke={INK} strokeWidth="2" />
          <text x="156" y="160" textAnchor="middle" className="font-game" fontSize="10.5" fill="#4338CA">
            못 빼면 몫 -1 DOWN! ↓
          </text>
          <text x="156" y="175" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            나머지 크면 몫 +1 UP! ↑
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            어림은 한 번에 못 맞춰도 괜찮아! 고치면 돼!
          </text>
        </svg>
      );
    }

    /* 12: 몫이 두 자리 수 (768 ÷ 32 = 24) */
    case 'muldiv4_div_3by2_two_digits': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#D1FAE5')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#065F46">
            앞 두 자리 ≥ 나누는 수 → 몫 두 자리!
          </text>

          <rect x="16" y="45" width="122" height="140" rx="2" fill={INK} />
          <rect x="13" y="42" width="122" height="140" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />

          <text x="90" y="61" textAnchor="middle" className="font-game" fontSize="14.5" fill="#047857">
            2 4
          </text>
          <path d="M 56 66 L 118 66 M 56 66 Q 51 82 56 98" fill="none" stroke={INK} strokeWidth="2" />
          <text x="34" y="84" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            32
          </text>
          <text x="86" y="84" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            7 6 8
          </text>
          <text x="79" y="102" textAnchor="middle" className="font-game" fontSize="13.5" fill="#1D4ED8">
            6 4
          </text>
          <line x1="58" y1="107" x2="112" y2="107" stroke={INK} strokeWidth="1.4" />
          <text x="86" y="124" textAnchor="middle" className="font-game" fontSize="13.5" fill="#EA580C">
            1 2 8
          </text>
          <text x="86" y="142" textAnchor="middle" className="font-game" fontSize="13.5" fill="#1D4ED8">
            1 2 8
          </text>
          <line x1="58" y1="147" x2="112" y2="147" stroke={INK} strokeWidth="1.4" />
          <text x="100" y="167" textAnchor="middle" className="font-game" fontSize="14.5" fill="#047857">
            0
          </text>

          <Stickman x={184} y={76} scale={0.85} pose="happy" armL={[-14, 14]} armR={[14, 14]} />
          <rect x="142" y="134" width="88" height="48" rx="2" fill={softBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <text x="186" y="153" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            ① 76 ÷ 32 = 2
          </text>
          <text x="186" y="170" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            ② 128 ÷ 32 = 4
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            76 안에 32가 들어가면 십의 자리부터 몫 쓰기!
          </text>
        </svg>
      );
    }

    /* 13: 몫 일의 자리 0 함정 */
    case 'muldiv4_quotient_zero_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#FEE2E2')} stroke="#DC2626" strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="11.8" fill="#DC2626">
            [대참사 함정] 728 ÷ 36 = 2...8 ❌ → 20...8 ⭕
          </text>

          {/* Wrong */}
          <rect x="10" y="45" width="102" height="104" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.2" />
          <text x="61" y="61" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            0 안 쓰고 도망 ❌
          </text>
          <text x="68" y="80" textAnchor="middle" className="font-game" fontSize="13.5" fill="#DC2626">
            2 _
          </text>
          <path d="M 48 84 L 94 84" stroke={INK} strokeWidth="1.6" />
          <text x="32" y="102" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            36
          </text>
          <text x="72" y="102" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            728
          </text>
          <text x="66" y="118" textAnchor="middle" className="font-game" fontSize="12" fill="#475569">
            72
          </text>
          <text x="81" y="135" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            8
          </text>
          <line x1="25" y1="68" x2="94" y2="138" stroke="#EF4444" strokeWidth="2.4" />

          {/* Right */}
          <rect x="128" y="45" width="102" height="104" rx="2" fill="#FFFFFF" stroke="#059669" strokeWidth="2.2" />
          <text x="179" y="61" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            빈자리에 0 채움 ⭕
          </text>
          <text x="188" y="80" textAnchor="middle" className="font-game" fontSize="13.5" fill="#047857">
            2 <tspan fill="#EA580C">0</tspan>
          </text>
          <path d="M 164 84 L 210 84" stroke={INK} strokeWidth="1.6" />
          <text x="148" y="102" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            36
          </text>
          <text x="188" y="102" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            728
          </text>
          <text x="182" y="118" textAnchor="middle" className="font-game" fontSize="12" fill="#475569">
            72
          </text>
          <text x="197" y="135" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">
            8
          </text>

          <Stickman x={48} y={145} scale={0.84} pose="crying" armL={[-13, 16]} armR={[14, 14]} />
          <rect x="86" y="155" width="142" height="29" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="157" y="173" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            8 &lt; 36 못 나누면 몫은 ‘0’!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            36 × 2 = 72 ≠ 728! 검산하면 0 빠진 걸 바로 알아!
          </text>
        </svg>
      );
    }

    /* 14: 검산과 나머지 규칙 */
    case 'muldiv4_remainder_check': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#FEF08A')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12.5" fill="#B45309">
            나눗셈 검산 2단계로 백점 사수!
          </text>

          {/* Rule 1 */}
          <rect x="14" y="45" width="212" height="44" rx="2" fill={INK} />
          <rect x="11" y="42" width="212" height="44" rx="2" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2.2" />
          <text x="117" y="61" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">
            ① 나머지 규칙: 나머지 &lt; 나누는 수
          </text>
          <text x="117" y="79" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
            (예: 8 &lt; 36 ⭕ / 38 &gt; 36 ❌ 더 나눠야 해!)
          </text>

          {/* Rule 2 */}
          <rect x="14" y="96" width="212" height="46" rx="2" fill={INK} />
          <rect x="11" y="93" width="212" height="46" rx="2" fill={softBg('#ECFDF5')} stroke="#059669" strokeWidth="2.2" />
          <text x="117" y="112" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">
            ② 검산식: (나누는 수)×(몫)+(나머지)
          </text>
          <text x="117" y="131" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>
            36 × 20 + 8 = <tspan fill="#047857">728 ⭕</tspan>
          </text>

          <Stickman x={52} y={145} scale={0.86} pose="hero" armL={[-15, 14]} armR={[16, 8]} />
          <rect x="90" y="148" width="136" height="34" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="158" y="169" textAnchor="middle" className="font-game" fontSize="11.5" fill="#B45309">
            원래 수 728 나오면 완벽!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            검산은 가장 빠르고 확실한 오답 방지 치트키!
          </text>
        </svg>
      );
    }

    /* 15: 문장제 상자 +1 도전 */
    case 'muldiv4_word_pack_boxes': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#EDE9FE')} stroke="#7C3AED" strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#5B21B6">
            귤 255개 ÷ 24개씩 = 10상자...15개
          </text>

          {/* Left: full boxes only */}
          <rect x="12" y="45" width="102" height="90" rx="2" fill={INK} />
          <rect x="9" y="42" width="102" height="90" rx="2" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2.2" />
          <text x="60" y="61" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            가득 채운 상자만?
          </text>
          <text x="60" y="86" textAnchor="middle" className="font-game" fontSize="18" fill="#1D4ED8">
            10 상자
          </text>
          <text x="60" y="112" textAnchor="middle" className="font-game" fontSize="10" fill="#64748B">
            (남은 15개는 패스!)
          </text>

          {/* Right: pack all */}
          <rect x="130" y="45" width="102" height="90" rx="2" fill={INK} />
          <rect x="127" y="42" width="102" height="90" rx="2" fill={softBg('#FEF9C3')} stroke="#EA580C" strokeWidth="2.2" />
          <text x="178" y="61" textAnchor="middle" className="font-game" fontSize="10.5" fill="#EA580C">
            남김없이 다 담기?
          </text>
          <text x="178" y="86" textAnchor="middle" className="font-game" fontSize="18" fill="#DC2626">
            11 상자!
          </text>
          <text x="178" y="112" textAnchor="middle" className="font-game" fontSize="10" fill="#B45309">
            (15개 담을 상자 +1!)
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="panic" armL={[-13, 16]} armR={[14, 14]} />
          <rect x="86" y="144" width="142" height="38" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="10.5" fill="#5B21B6">
            ‘모두 담기’·‘모두 타기’는
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            나머지 있으면 무조건 +1!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#5B21B6">
            문제 끝 문장을 읽고 +1 할지 말지 결정하자!
          </text>
        </svg>
      );
    }

    /* 16: 최종 보스 수 카드 최대 곱 */
    case 'muldiv4_boss': {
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
            최종 보스! 큰 곱셈·나눗 3관문
          </text>

          {/* 3 Gold-shadowed Boss Challenge Podiums */}
          <g transform="translate(46, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              1관문
            </text>
            <text x="-1" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              952 × 74
            </text>
            <text x="-1" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              곱셈값=?
            </text>
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              2관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              742 × 95
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              곱셈값=?
            </text>
          </g>
          <g transform="translate(194, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              3관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              942 × 75
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              최대곱=?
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
            “큰 수 앞자리 &amp; 두 수 차 최소!”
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

    case 'muldiv4_praise':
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
            4학년 1학기 3단원 완주!!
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
            멋진 도전자, 곱셈과 나눗셈 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10.2" fill="#334155">
            4-1 곱셈과 나눗셈 개념 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 3자리×2자리 챔피언 등극!!
          </text>
        </svg>
      );
    }
  }
};
