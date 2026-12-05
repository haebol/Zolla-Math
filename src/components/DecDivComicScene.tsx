import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';

interface DecDivComicSceneProps {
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
  | 'punch';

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

const Frac: React.FC<{
  x: number;
  y: number;
  num: number | string;
  den: number | string;
  scale?: number;
  numColor?: string;
  denColor?: string;
  barWidth?: number;
}> = ({ x, y, num, den, scale = 1, numColor = '#EA580C', denColor = '#1D4ED8', barWidth = 22 }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <text x="0" y="-4" textAnchor="middle" className="font-game" fontSize="15" fill={numColor}>
      {num}
    </text>
    <line x1={-barWidth / 2} y1="0" x2={barWidth / 2} y2="0" stroke={INK} strokeWidth="2.3" strokeLinecap="round" />
    <text x="0" y="15" textAnchor="middle" className="font-game" fontSize="15" fill={denColor}>
      {den}
    </text>
  </g>
);

export const DecDivComicScene: React.FC<DecDivComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isLightPrint = inkMode !== 'full';
  const isBw = inkMode === 'bw_worksheet';
  const softBg = (color: string) => (isLightPrint ? '#FFFFFF' : color);

  switch (sceneType) {
    /* 00: 소수의 나눗셈 도감 설명서 */
    case 'decdiv_guide': {
      const lightMode = inkMode !== 'full';
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        {
          color: "#2563EB",
          tag: "기본",
          rank: "★ N",
          desc: "6-1복습·이동뜻 (3장)"
        },
        {
          color: "#059669",
          tag: "필살",
          rank: "★★ R",
          desc: "칸이동·자연수몫 (4장)"
        },
        {
          color: "#D97706",
          tag: "핵심",
          rank: "★★★ SR",
          desc: "나머지원점자리 (3장)"
        },
        {
          color: "#EA580C",
          tag: "함정·도전",
          rank: "★★★ SR",
          desc: "반올림·0.5나눗 (5장)"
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
            순서: 소수점이동 → ÷소수 → 나머지·완주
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

    case 'decdiv_prereq_div_nat': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="13" fill="#1D4ED8">
            6-1 복습! 소수점 그대로 위로 콕!
          </text>

          {/* Left: 4.8 ÷ 4 = 1.2 */}
          <rect x="14" y="34" width="100" height="132" rx="3" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.2" />
          <text x="72" y="56" textAnchor="middle" className="font-game" fontSize="17" fill="#059669">
            1<tspan fill="#EF4444">.</tspan>2
          </text>
          <path d="M 48 64 L 96 64" stroke={INK} strokeWidth="2.2" />
          <path d="M 48 64 Q 44 76 42 84" fill="none" stroke={INK} strokeWidth="2.2" />
          <text x="32" y="84" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>
            4
          </text>
          <text x="72" y="84" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>
            4<tspan fill="#EF4444">.</tspan>8
          </text>
          {/* Vertical dashed alignment guide for dot */}
          <line x1="72" y1="58" x2="72" y2="78" stroke="#EF4444" strokeWidth="1.4" strokeDasharray="2 2" />
          <text x="64" y="152" textAnchor="middle" className="font-body font-bold" fontSize="9.5" fill="#1D4ED8">
            점 그대로 위로!
          </text>

          {/* Right: 0.36 ÷ 4 = 0.09 */}
          <rect x="126" y="34" width="100" height="132" rx="3" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2.2" />
          <text x="180" y="56" textAnchor="middle" className="font-game" fontSize="17" fill="#EA580C">
            0.<tspan fill="#DC2626">0</tspan>9
          </text>
          <path d="M 152 64 L 210 64" stroke={INK} strokeWidth="2.2" />
          <path d="M 152 64 Q 148 76 146 84" fill="none" stroke={INK} strokeWidth="2.2" />
          <text x="137" y="84" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>
            4
          </text>
          <text x="184" y="84" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>
            0.36
          </text>
          <text x="176" y="114" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            3은 4로 못 나눠
          </text>
          <text x="176" y="130" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            → 몫에 0 꼭!
          </text>
          <text x="176" y="152" textAnchor="middle" className="font-body font-bold" fontSize="9.5" fill="#64748B">
            (0.9 쓰면 땡!)
          </text>

          <text x="120" y="202" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E3A8A">
            자연수로 나눌 땐 점 안 옮기고 바로 위로!
          </text>
        </svg>
      );
    }

    /* 02: [선수학습] 안 나눠 떨어질 땐 끝 0 내려받기! */
    case 'decdiv_prereq_zero_drop': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="13.5" fill="#047857">
            끝에 숨은 0 내려받아 끝까지 나누기!
          </text>

          <rect x="20" y="34" width="200" height="148" rx="3" fill="#FFFFFF" stroke="#059669" strokeWidth="2.2" />

          {/* Vertical division 1.5 ÷ 2 = 0.75 */}
          <text x="120" y="58" textAnchor="middle" className="font-game" fontSize="19" fill="#059669">
            0.75
          </text>
          <path d="M 86 66 L 166 66" stroke={INK} strokeWidth="2.2" />
          <path d="M 86 66 Q 82 78 80 86" fill="none" stroke={INK} strokeWidth="2.2" />
          <text x="68" y="88" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>
            2
          </text>
          <text x="124" y="88" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>
            1.5<tspan fill="#2563EB">0</tspan>
          </text>

          <text x="116" y="109" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
            14
          </text>
          <line x1="94" y1="115" x2="152" y2="115" stroke={INK} strokeWidth="1.8" />
          <text x="128" y="135" textAnchor="middle" className="font-game" fontSize="15" fill="#2563EB">
            10
          </text>
          {/* Arrow dropping 0 down */}
          <path d="M 139 92 L 139 118" stroke="#2563EB" strokeWidth="2" strokeDasharray="2 2" />
          <polygon points="135,115 143,115 139,121" fill="#2563EB" />

          <text x="128" y="153" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
            10
          </text>
          <line x1="106" y1="158" x2="152" y2="158" stroke={INK} strokeWidth="1.8" />
          <text x="134" y="174" textAnchor="middle" className="font-game" fontSize="14" fill="#059669">
            0 (끝!)
          </text>

          <text x="192" y="114" textAnchor="middle" className="font-game" fontSize="10" fill="#2563EB">
            숨은 0
          </text>
          <text x="192" y="128" textAnchor="middle" className="font-game" fontSize="10" fill="#2563EB">
            소환!
          </text>

          <text x="120" y="210" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            나머지가 남으면 소수 끝 0을 계속 내려받아!
          </text>
        </svg>
      );
    }

    /* 03: [선수학습] 똑같이 ×10, ×100 해도 몫은 그대로! */
    case 'decdiv_prereq_same_scale': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="13.5" fill="#B45309">
            양쪽에 똑같이 ×10 해도 몫은 똑같다!!
          </text>

          <rect x="14" y="36" width="212" height="138" rx="3" fill="#FFFFFF" stroke="#D97706" strokeWidth="2.2" />

          <text x="120" y="64" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>
            3.6 ÷ 0.9 = <tspan fill="#059669">4</tspan>
          </text>
          <text x="120" y="83" textAnchor="middle" className="font-game" fontSize="11" fill="#EA580C">
            ↓ 둘 다 똑같이 ×10 ↓
          </text>

          <text x="120" y="109" textAnchor="middle" className="font-game" fontSize="18" fill="#2563EB">
            36 ÷ 9 = <tspan fill="#059669">4</tspan>
          </text>
          <text x="120" y="128" textAnchor="middle" className="font-game" fontSize="11" fill="#EA580C">
            ↓ 둘 다 똑같이 ×10 ↓
          </text>

          <text x="120" y="155" textAnchor="middle" className="font-game" fontSize="18" fill="#7C3AED">
            360 ÷ 90 = <tspan fill="#059669">4</tspan>
          </text>

          <Stickman x={36} y={184} scale={0.54} pose="happy" armL={[-12, 12]} armR={[14, 2]} />
          <text x="140" y="206" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            이 성질로 소수를 자연수 나눗셈으로 변신!
          </text>
        </svg>
      );
    }

    /* 04: (소수) ÷ (소수) 뜻! 몇 컵 담을 수 있을까? */
    case 'decdiv_meaning_contain': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="13.5" fill="#1D4ED8">
            1.2L ÷ 0.4L = 0.4L씩 몇 컵?!
          </text>

          {/* 1.2L big pitcher bar split into three 0.4L cups */}
          <rect x="16" y="34" width="208" height="78" rx="3" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.2" />
          {[0, 1, 2].map((cup) => (
            <g key={cup} transform={`translate(${32 + cup * 62}, 46)`}>
              <rect x="0" y="0" width="52" height="36" rx="3" fill="#BAE6FD" stroke="#0284C7" strokeWidth="2" />
              <text x="26" y="23" textAnchor="middle" className="font-game" fontSize="13" fill="#0369A1">
                0.4L
              </text>
              <text x="26" y="53" textAnchor="middle" className="font-game" fontSize="11" fill="#EA580C">
                {cup + 1}컵
              </text>
            </g>
          ))}

          {/* Fraction proof */}
          <rect x="16" y="124" width="208" height="62" rx="3" fill="#FFFFFF" stroke="#059669" strokeWidth="2.2" />
          <text x="48" y="158" textAnchor="middle" className="font-game" fontSize="12.5" fill={INK}>
            1.2÷0.4 =
          </text>
          <Frac x={96} y={154} num={12} den={10} scale={0.74} />
          <text x={118} y="158" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>
            ÷
          </text>
          <Frac x={140} y={154} num={4} den={10} scale={0.74} />
          <text x={188} y="159" textAnchor="middle" className="font-game" fontSize="14.5" fill="#059669">
            = 12÷4 = 3!
          </text>

          <text x="120" y="212" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E3A8A">
            소수 첫째 자리끼리는 그냥 자연수처럼 12÷4!
          </text>
        </svg>
      );
    }

    /* 05: 소수점 똑같이 옮기기 (같은 칸 수 이동!) */
    case 'decdiv_shift_equal': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="13.5" fill="#047857">
            뒤 수(나누는 수)만큼 똑같이 점 옮기기!
          </text>

          <rect x="14" y="34" width="212" height="148" rx="3" fill="#FFFFFF" stroke="#059669" strokeWidth="2.2" />

          {/* Shift diagram: 1.25 ÷ 0.5 -> 12.5 ÷ 5 = 2.5 */}
          <text x="120" y="64" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>
            1<tspan fill="#94A3B8">.</tspan>2<tspan fill="#EF4444">.</tspan>5 ÷ 0<tspan fill="#94A3B8">.</tspan>5<tspan fill="#EF4444">.</tspan>
          </text>
          {/* Hop 1 right under both */}
          <path d="M 65 70 Q 74 82 83 70" fill="none" stroke="#EA580C" strokeWidth="2.2" />
          <path d="M 149 70 Q 158 82 167 70" fill="none" stroke="#2563EB" strokeWidth="2.2" />
          <text x="74" y="94" textAnchor="middle" className="font-game" fontSize="10" fill="#EA580C">
            같이 1칸!
          </text>
          <text x="158" y="94" textAnchor="middle" className="font-game" fontSize="10" fill="#2563EB">
            1칸→자연수 5!
          </text>

          <line x1="26" y1="106" x2="214" y2="106" stroke="#D1FAE5" strokeWidth="1.8" />

          <text x="120" y="134" textAnchor="middle" className="font-game" fontSize="17" fill="#2563EB">
            → 12.5 ÷ 5
          </text>
          <text x="120" y="164" textAnchor="middle" className="font-game" fontSize="21" fill="#059669">
            = 2.5!
          </text>

          <text x="120" y="208" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            나누는 수(0.5)만 자연수 5로 변신시키면 성공!
          </text>
        </svg>
      );
    }

    /* 06: 소수점 이동 함정! 기준은 무조건 나누는 수! */
    case 'decdiv_shift_mismatch_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="13" fill="#DC2626">
            앞·뒤 다른 칸수 옮기면 대참사!!
          </text>

          {/* Wrong: 2칸 vs 1칸 */}
          <rect x="12" y="34" width="102" height="122" rx="3" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.2" />
          <text x="63" y="53" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            ❌ 각자 맘대로!
          </text>
          <text x="63" y="78" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>
            1.25 ÷ 0.5
          </text>
          <text x="63" y="98" textAnchor="middle" className="font-body font-bold" fontSize="9.5" fill="#DC2626">
            (2칸)   (1칸)
          </text>
          <text x="63" y="122" textAnchor="middle" className="font-game" fontSize="13" fill="#94A3B8">
            125 ÷ 5 = 25
          </text>
          <line x1="26" y1="108" x2="100" y2="128" stroke="#EF4444" strokeWidth="2.6" />
          <text x="63" y="144" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            10배 뻥튀기 땡!
          </text>

          {/* Right: 1칸 vs 1칸 */}
          <rect x="126" y="34" width="102" height="122" rx="3" fill="#FFFFFF" stroke="#059669" strokeWidth="2.4" />
          <text x="177" y="53" textAnchor="middle" className="font-game" fontSize="11" fill="#059669">
            ⭕ 똑같이 1칸!
          </text>
          <text x="177" y="78" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>
            1.25 ÷ 0.5
          </text>
          <text x="177" y="98" textAnchor="middle" className="font-body font-bold" fontSize="9.5" fill="#059669">
            (1칸)   (1칸)
          </text>
          <text x="177" y="124" textAnchor="middle" className="font-game" fontSize="13" fill="#059669">
            12.5 ÷ 5 = 2.5
          </text>
          <text x="177" y="144" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            기준=뒤의 수!
          </text>

          <Stickman x={36} y={176} scale={0.56} pose="panic" sweat armL={[-12, 12]} armR={[14, 2]} />
          <text x="140" y="204" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            뒤의 수가 1칸 가면 앞의 수도 딱 1칸만!
          </text>
        </svg>
      );
    }

    /* 07: (자연수) ÷ (소수) 빈칸에 0 붙이기 마법! */
    case 'decdiv_nat_div_dec': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="13.5" fill="#1D4ED8">
            자연수 ÷ 소수! 빈칸에 0 붙이기!
          </text>

          <rect x="14" y="34" width="212" height="148" rx="3" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.2" />

          <text x="120" y="64" textAnchor="middle" className="font-game" fontSize="20" fill={INK}>
            6<tspan fill="#2563EB">.0</tspan> ÷ 0.4
          </text>
          <text x="120" y="88" textAnchor="middle" className="font-game" fontSize="11" fill="#EA580C">
            0.4가 1칸 가면 → 6 뒤에도 0 하나 붙어!
          </text>

          <path d="M 88 94 L 88 112" stroke="#2563EB" strokeWidth="2.2" />
          <polygon points="83,108 93,108 88,115" fill="#2563EB" />

          <text x="120" y="138" textAnchor="middle" className="font-game" fontSize="20" fill="#2563EB">
            6<tspan fill="#EA580C">0</tspan> ÷ 4 = <tspan fill="#059669">15!</tspan>
          </text>
          <text x="120" y="166" textAnchor="middle" className="font-body font-bold" fontSize="10" fill="#475569">
            (예: 6 ÷ 0.04 라면 2칸 이동 → 600 ÷ 4 = 150!)
          </text>

          <text x="120" y="208" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E3A8A">
            자연수 뒤엔 .000… 소수점이 숨어 있어!
          </text>
        </svg>
      );
    }

    /* 08: 몫 중간에 0 빼먹지 마!! (8.24 ÷ 0.4) */
    case 'decdiv_quotient_zero_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="13" fill="#DC2626">
            몫 중간 0 빼먹으면 10분의 1 참사!!
          </text>

          {/* Left: Vertical division 82.4 ÷ 4 = 20.6 */}
          <rect x="14" y="34" width="128" height="148" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="86" y="58" textAnchor="middle" className="font-game" fontSize="19" fill="#059669">
            2<tspan fill="#DC2626">0</tspan>.6
          </text>
          <path d="M 48 66 L 130 66" stroke={INK} strokeWidth="2.2" />
          <path d="M 48 66 Q 44 78 42 86" fill="none" stroke={INK} strokeWidth="2.2" />
          <text x="32" y="88" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>
            4
          </text>
          <text x="88" y="88" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>
            82.4
          </text>
          <text x="72" y="109" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
            8
          </text>
          <line x1="56" y1="115" x2="122" y2="115" stroke={INK} strokeWidth="1.6" />
          <text x="88" y="134" textAnchor="middle" className="font-game" fontSize="14" fill="#DC2626">
            2  ← 못 나눠!
          </text>
          <text x="92" y="153" textAnchor="middle" className="font-game" fontSize="14" fill="#059669">
            24 → 24 (끝!)
          </text>
          <circle cx="84" cy="51" r="10" fill="none" stroke="#DC2626" strokeWidth="2" />

          {/* Right comparison */}
          <rect x="148" y="34" width="80" height="148" rx="3" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2" />
          <text x="188" y="64" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            ❌ 2.6
          </text>
          <line x1="166" y1="54" x2="210" y2="66" stroke="#EF4444" strokeWidth="2.2" />
          <text x="188" y="84" textAnchor="middle" className="font-body font-bold" fontSize="9" fill="#DC2626">
            0 빠트림!
          </text>
          <line x1="158" y1="98" x2="218" y2="98" stroke="#E2E8F0" strokeWidth="1.5" />
          <text x="188" y="128" textAnchor="middle" className="font-game" fontSize="15" fill="#059669">
            ⭕ 20.6!
          </text>
          <text x="188" y="148" textAnchor="middle" className="font-body font-bold" fontSize="9" fill="#047857">
            2÷4 안 되면
          </text>
          <text x="188" y="162" textAnchor="middle" className="font-body font-bold" fontSize="9" fill="#047857">
            몫에 0 꼭!
          </text>

          <text x="120" y="210" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            내린 수 못 나누면 몫 자리에 0 쓰고 다음 내려!
          </text>
        </svg>
      );
    }

    /* 09: 1보다 작은 소수로 나누면 오히려 커진다! */
    case 'decdiv_size_compare': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="13" fill="#B45309">
            0.몇으로 나누면 오히려 커진다!!
          </text>

          <rect x="14" y="34" width="212" height="44" rx="3" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2" />
          <text x="26" y="54" className="font-game" fontSize="10.5" fill="#2563EB">
            1보다 큰 수로 ÷
          </text>
          <text x="26" y="69" className="font-game" fontSize="12.5" fill={INK}>
            6 ÷ 1.5 = <tspan fill="#2563EB">4</tspan>
          </text>
          <text x="166" y="61" textAnchor="middle" className="font-game" fontSize="13.5" fill="#2563EB">
            6보다 작아짐 ↓
          </text>

          <rect x="14" y="84" width="212" height="44" rx="3" fill="#FFFFFF" stroke="#64748B" strokeWidth="2" />
          <text x="26" y="104" className="font-game" fontSize="10.5" fill="#475569">
            딱 1로 ÷
          </text>
          <text x="26" y="119" className="font-game" fontSize="12.5" fill={INK}>
            6 ÷ 1 = 6
          </text>
          <text x="166" y="111" textAnchor="middle" className="font-game" fontSize="13.5" fill="#475569">
            그대로! (=)
          </text>

          <rect x="14" y="134" width="212" height="44" rx="3" fill="#FFFFFF" stroke="#059669" strokeWidth="2.4" />
          <text x="26" y="154" className="font-game" fontSize="10.5" fill="#059669">
            1보다 작은 소수로 ÷
          </text>
          <text x="26" y="169" className="font-game" fontSize="12.5" fill={INK}>
            6 ÷ 0.5 = <tspan fill="#059669">12</tspan>
          </text>
          <text x="166" y="161" textAnchor="middle" className="font-game" fontSize="13.5" fill="#059669">
            6보다 커짐 ↑
          </text>

          <Stickman x={34} y={188} scale={0.5} pose="happy" armL={[-12, 10]} armR={[14, 2]} />
          <text x="140" y="208" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            작게 쪼갤수록 개수는 더 늘어나!
          </text>
        </svg>
      );
    }

    /* 10: 분수로 바꿔서 푸는 또 하나의 치트키 */
    case 'decdiv_diff_denom_frac': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="13.5" fill="#047857">
            헷갈릴 땐 분모 100 분수 변신!
          </text>

          <rect x="14" y="34" width="212" height="148" rx="3" fill="#FFFFFF" stroke="#059669" strokeWidth="2.2" />

          <text x="120" y="60" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>
            0.75 ÷ 0.5 = ?
          </text>

          <text x="120" y="82" textAnchor="middle" className="font-game" fontSize="11" fill="#2563EB">
            ↓ 분모 100으로 통분! ↓
          </text>

          <Frac x={68} y={114} num={75} den={100} scale={0.85} barWidth={28} />
          <text x="102" y="118" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
            ÷
          </text>
          <Frac x={136} y={114} num={50} den={100} scale={0.85} barWidth={28} />
          <text x="184" y="118" textAnchor="middle" className="font-game" fontSize="13" fill="#059669">
            (분모 삭제!)
          </text>

          <line x1="26" y1="142" x2="214" y2="142" stroke="#D1FAE5" strokeWidth="1.8" />
          <text x="120" y="168" textAnchor="middle" className="font-game" fontSize="16" fill="#047857">
            = 75 ÷ 50 = 1.5!
          </text>

          <text x="120" y="208" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            분모 100 맞추면 분자끼리 자연수 나눗셈!
          </text>
        </svg>
      );
    }

    /* 11: 나누어 주고 남는 양 구하기 (몫은 자연수) */
    case 'decdiv_remainder_rule': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="13" fill="#B45309">
            8.5m 리본을 2.5m씩 자르면?
          </text>

          {/* Ribbon visual: 3 pieces of 2.5m + 1m leftover */}
          <rect x="14" y="34" width="212" height="72" rx="3" fill="#FFFFFF" stroke="#D97706" strokeWidth="2.2" />
          <rect x="24" y="52" width="54" height="24" fill="#FDE047" stroke={INK} strokeWidth="1.8" />
          <text x="51" y="68" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            2.5m
          </text>
          <rect x="78" y="52" width="54" height="24" fill="#FDE047" stroke={INK} strokeWidth="1.8" />
          <text x="105" y="68" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            2.5m
          </text>
          <rect x="132" y="52" width="54" height="24" fill="#FDE047" stroke={INK} strokeWidth="1.8" />
          <text x="159" y="68" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            2.5m
          </text>
          <rect x="186" y="52" width="28" height="24" fill="#FCA5A5" stroke="#DC2626" strokeWidth="1.8" />
          <text x="200" y="68" textAnchor="middle" className="font-game" fontSize="10.5" fill="#991B1B">
            1m
          </text>
          <text x="105" y="94" textAnchor="middle" className="font-game" fontSize="11" fill="#059669">
            ← 딱 3도막! (자연수 몫) →
          </text>
          <text x="200" y="94" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            남은양
          </text>

          <rect x="14" y="116" width="212" height="72" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="140" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>
            85 ÷ 25 = 몫 <tspan fill="#059669">3</tspan>, 남은 수 10
          </text>
          <text x="120" y="166" textAnchor="middle" className="font-game" fontSize="13.5" fill="#DC2626">
            원래 점 자리 내리면 → 1.0m = 1m!
          </text>

          <text x="120" y="212" textAnchor="middle" className="font-game" fontSize="11" fill="#92400E">
            도막 수·사람 수는 자연수까지만 구해!
          </text>
        </svg>
      );
    }

    /* 12: 나머지 소수점은 ‘옮기기 전 원래 점’!! */
    case 'decdiv_remainder_dot_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="13" fill="#DC2626">
            오답률 1위! 나머지 소수점 위치!!
          </text>

          {/* Left: Vertical division 4.7 ÷ 0.8 */}
          <rect x="14" y="34" width="132" height="150" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="108" y="56" textAnchor="middle" className="font-game" fontSize="18" fill="#059669">
            5
          </text>
          <path d="M 60 64 L 130 64" stroke={INK} strokeWidth="2.2" />
          <path d="M 60 64 Q 56 76 54 84" fill="none" stroke={INK} strokeWidth="2.2" />

          {/* 0.8 shifted to 8 */}
          <text x="38" y="86" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
            0.8.
          </text>
          <line x1="25" y1="88" x2="36" y2="76" stroke="#94A3B8" strokeWidth="1.6" />

          {/* 4.7 shifted to 47 with original dot highlighted */}
          <text x="96" y="86" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>
            4<tspan fill="#DC2626">.</tspan>7<tspan fill="#94A3B8">.</tspan>
          </text>
          <text x="96" y="108" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
            4 0
          </text>
          <line x1="70" y1="114" x2="122" y2="114" stroke={INK} strokeWidth="1.8" />
          <text x="96" y="138" textAnchor="middle" className="font-game" fontSize="18" fill="#DC2626">
            0.7
          </text>
          {/* Dashed red vertical line dropping original dot straight down */}
          <line x1="91" y1="88" x2="91" y2="140" stroke="#EF4444" strokeWidth="2" strokeDasharray="3 2" />
          <text x="96" y="164" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
            원래 점 뚝 떨어짐!
          </text>

          {/* Right trap callout */}
          <rect x="152" y="34" width="76" height="150" rx="3" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2" />
          <text x="190" y="64" textAnchor="middle" className="font-game" fontSize="12.5" fill="#DC2626">
            ❌ 나머지 7
          </text>
          <line x1="164" y1="54" x2="216" y2="66" stroke="#EF4444" strokeWidth="2.4" />
          <text x="190" y="82" textAnchor="middle" className="font-body font-bold" fontSize="8.5" fill="#DC2626">
            4.7보다 커!
          </text>
          <line x1="160" y1="98" x2="220" y2="98" stroke="#E2E8F0" strokeWidth="1.5" />
          <text x="190" y="128" textAnchor="middle" className="font-game" fontSize="14.5" fill="#059669">
            ⭕ 0.7!
          </text>
          <text x="190" y="150" textAnchor="middle" className="font-body font-bold" fontSize="8.5" fill="#047857">
            옮기기 전
          </text>
          <text x="190" y="164" textAnchor="middle" className="font-body font-bold" fontSize="8.5" fill="#047857">
            원래 점!
          </text>

          <text x="120" y="210" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            나머지는 무조건 옮기기 전 ‘원래 소수점’!
          </text>
        </svg>
      );
    }

    /* 13: 안 나눠 떨어지는 몫, 반올림해서 구하기 */
    case 'decdiv_quotient_round': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="13.5" fill="#047857">
            안 나눠 떨어질 땐 반올림으로 컷!
          </text>

          <rect x="14" y="34" width="212" height="148" rx="3" fill="#FFFFFF" stroke="#059669" strokeWidth="2.2" />
          <text x="120" y="58" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
            5 ÷ 0.7 = 7.1428…
          </text>
          <text x="120" y="80" textAnchor="middle" className="font-game" fontSize="11.5" fill="#2563EB">
            “소수 첫째 자리까지 구해봐!”
          </text>

          <text x="120" y="116" textAnchor="middle" className="font-game" fontSize="24" fill={INK}>
            7.<tspan fill="#059669">1</tspan><tspan fill="#DC2626">4</tspan>2…
          </text>
          <circle cx="131" cy="108" r="12" fill="none" stroke="#DC2626" strokeWidth="2" />
          <text x="164" y="142" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            둘째 자리 4 → 버림!
          </text>

          <text x="120" y="168" textAnchor="middle" className="font-game" fontSize="18" fill="#059669">
            정답: 약 7.1!
          </text>

          <text x="120" y="208" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            구하는 자리 바로 다음 칸만 보고 반올림!
          </text>
        </svg>
      );
    }

    /* 14: 나머지 맞는지 1초 검산 치트키! */
    case 'decdiv_verify_check': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="13.5" fill="#5B21B6">
            검산식 넣으면 나머지 실수 1초 적발!
          </text>

          <rect x="14" y="34" width="212" height="72" rx="3" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2.2" />
          <text x="120" y="56" textAnchor="middle" className="font-game" fontSize="11.5" fill="#5B21B6">
            4.7 ÷ 0.8 = 몫 5, 나머지 0.7 맞나?
          </text>
          <text x="120" y="84" textAnchor="middle" className="font-game" fontSize="15" fill="#059669">
            0.8 × 5 + 0.7 = 4.7 (⭕ 통과!)
          </text>

          <rect x="14" y="116" width="212" height="68" rx="3" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.2" />
          <text x="120" y="138" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            만약 나머지를 7로 잘못 썼다면?
          </text>
          <text x="120" y="164" textAnchor="middle" className="font-game" fontSize="15" fill="#DC2626">
            0.8 × 5 + 7 = 11 ≠ 4.7 (❌ 들통!)
          </text>

          <text x="120" y="210" textAnchor="middle" className="font-game" fontSize="11.5" fill="#5B21B6">
            (나누는 수)×(몫)+(나머지) = 처음 수!
          </text>
        </svg>
      );
    }

    /* 15: 문장제 필살기! ‘무엇으로 나눌지’ 1초 구별 */
    case 'decdiv_unit_rate_word': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="13" fill="#5B21B6">
            1로 만들고 싶은 단위가 ÷ 뒤로!!
          </text>

          <rect x="14" y="34" width="212" height="64" rx="3" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2.2" />
          <text x="120" y="56" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            “사과 <tspan fill="#DC2626">0.6kg</tspan>에 2.4만 원! <tspan fill="#DC2626">1kg</tspan> 가격은?”
          </text>
          <text x="120" y="80" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            0.6kg → 1kg 만들고 싶으니 0.6이 ÷ 뒤!
          </text>

          <rect x="14" y="110" width="212" height="72" rx="3" fill="#FFFFFF" stroke="#059669" strokeWidth="2.4" />
          <text x="120" y="138" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>
            2.4 ÷ <tspan fill="#DC2626">0.6</tspan> = 24 ÷ 6
          </text>
          <text x="120" y="166" textAnchor="middle" className="font-game" fontSize="18" fill="#059669">
            = 4만 원!!
          </text>

          <text x="120" y="208" textAnchor="middle" className="font-game" fontSize="11.5" fill="#5B21B6">
            1kg·1시간·1L ← ‘1’ 붙는 단위가 나누는 수!
          </text>
        </svg>
      );
    }

    /* 16: 최종 보스! 소수의 나눗셈 3관문 */
    case 'decdiv_boss': {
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
            최종 보스! 소수 나눗셈 3관문
          </text>

          {/* 3 Gold-shadowed Boss Challenge Podiums */}
          <g transform="translate(46, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              1관문
            </text>
            <text x="-1" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              6 ÷ 0.4
            </text>
            <text x="-1" y="19" textAnchor="middle" className="font-game" fontSize="8.6" fill="#2563EB">
              = 60 ÷ 4?
            </text>
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              2관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="8.6" fill={INK}>
              4.7 ÷ 0.8
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              몫과 나머지?
            </text>
          </g>
          <g transform="translate(194, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              3관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="8.6" fill={INK}>
              8 ÷ 0.5 ○ 8
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              크기 비교!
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
            “같은 칸 점프 &amp; 나머지 원래 점!”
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

    case 'decdiv_praise':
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
            6학년 2학기 2단원 완주!!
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
            멋진 도전자, 소수의 나눗셈 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10.2" fill="#334155">
            6-2 소수의 나눗셈 개념 완전 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 소수 나눗셈 챔피언 등극!!
          </text>
        </svg>
      );
    }
  }
};
