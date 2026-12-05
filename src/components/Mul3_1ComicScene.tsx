import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';

interface Mul3_1ComicSceneProps {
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

type StickPose = 'sunglasses' | 'happy' | 'headband' | 'hero' | 'panic' | 'crying';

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
          d="M 10 -6 L 20 -11 L 17 -4 L 22 0 L 11 -2"
          fill="#EF4444"
          stroke={INK}
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      )}
      <circle cx="0" cy="0" r={headR} fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
      <LoopHair x={0} y={-headR} />
      {hasHeadband && (
        <rect
          x={-headR + 0.8}
          y="-7.5"
          width={headR * 2 - 1.6}
          height="4.4"
          rx="1.5"
          fill="#EF4444"
          stroke={INK}
          strokeWidth="1.3"
        />
      )}
      {pose === 'sunglasses' || isHero ? (
        <g>
          <rect x="-10" y="-4" width="8.8" height="5" rx="1.2" fill={INK} />
          <rect x="1.2" y="-4" width="8.8" height="5" rx="1.2" fill={INK} />
          <line x1="-1.2" y1="-1.5" x2="1.2" y2="-1.5" stroke={INK} strokeWidth="1.6" />
          <path d="M -4 5.5 Q 0 8.5 5 5.5" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        </g>
      ) : pose === 'panic' || pose === 'crying' ? (
        <g>
          <circle cx="-4.8" cy="-2" r="2.2" fill={INK} />
          <circle cx="4.8" cy="-2" r="2.2" fill={INK} />
          {pose === 'crying' && (
            <>
              <line x1="-6" y1="1" x2="-8" y2="8" stroke="#38BDF8" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="6" y1="1" x2="8" y2="8" stroke="#38BDF8" strokeWidth="2.4" strokeLinecap="round" />
            </>
          )}
          <ellipse cx="0" cy="6.5" rx="3.4" ry="2.6" fill="#EF4444" stroke={INK} strokeWidth="1.3" />
        </g>
      ) : (
        <g>
          <circle cx="-4.6" cy="-1.8" r="1.9" fill={INK} />
          <circle cx="4.6" cy="-1.8" r="1.9" fill={INK} />
          <path d="M -4 4.8 Q 0 8.2 4 4.8" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}
      <line x1="0" y1={headR} x2="0" y2="36" stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
      <path d={`M 0 18 L ${armL[0]} ${armL[1]}`} stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <path d={`M 0 18 L ${armR[0]} ${armR[1]}`} stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <circle cx={armL[0]} cy={armL[1]} r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.4" />
      <circle cx={armR[0]} cy={armR[1]} r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.4" />
      <line x1="0" y1="36" x2="-8" y2="54" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
      <line x1="0" y1="36" x2="8" y2="54" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
      <ellipse cx="-10" cy="55.5" rx="5.2" ry="3" fill={shoeColor} stroke={INK} strokeWidth="1.4" />
      <ellipse cx="10" cy="55.5" rx="5.2" ry="3" fill={shoeColor} stroke={INK} strokeWidth="1.4" />
    </g>
  );
};

export const Mul3_1ComicScene: React.FC<Mul3_1ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const softBg = (fullColor: string) => (isInkSaving ? '#FFFFFF' : fullColor);

  switch (sceneType) {
    /* 00: 도감 설명서 */
    case 'mul3_1_guide': {
      const lightMode = inkMode !== 'full';
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        {
          color: "#2563EB",
          tag: "기본",
          rank: "★ N",
          desc: "몇십×몇·기초 (3장)"
        },
        {
          color: "#059669",
          tag: "필살",
          rank: "★★ R",
          desc: "세로셈·올림법 (3장)"
        },
        {
          color: "#D97706",
          tag: "핵심",
          rank: "★★★ SR",
          desc: "자리값·분배원리 (2장)"
        },
        {
          color: "#EA580C",
          tag: "함정·도전",
          rank: "★★★ SR",
          desc: "올림함정·수카드 (7장)"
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
            순서: 몇십×몇 → 올림세로셈 → 완주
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

    case 'mul3_1_prereq_gugu': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            [선수학습] 10원 10개 = 100원 &amp; 구구단!
          </text>

          {/* 십 모형 10개 -> 백 모형 */}
          <rect x="14" y="34" width="212" height="82" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={i}
              x={24 + i * 16}
              y="46"
              width="10"
              height="48"
              rx="1"
              fill="#FDE047"
              stroke={INK}
              strokeWidth="1.5"
            />
          ))}
          <text x="64" y="109" textAnchor="middle" className="font-game" fontSize="9.5" fill="#B45309">
            10이 5개 = 50
          </text>

          <path d="M 110 70 L 130 70" stroke={INK} strokeWidth="2.4" />
          <polygon points="127,65 135,70 127,75" fill={INK} />

          <rect x="144" y="44" width="60" height="52" rx="2" fill="#93C5FD" stroke={INK} strokeWidth="2" />
          <text x="174" y="75" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
            100
          </text>
          <text x="174" y="109" textAnchor="middle" className="font-game" fontSize="9.5" fill="#1D4ED8">
            10이 10개 = 100!
          </text>

          {/* 구구단 스틱맨 */}
          <Stickman x={48} y={160} scale={0.78} pose="happy" armR={[18, 4]} />
          <rect x="82" y="132" width="144" height="74" rx="2" fill="#FEFCE8" stroke={INK} strokeWidth="2.2" />
          <text x="154" y="155" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">
            구구단은 기본 무기!
          </text>
          <text x="154" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            6×3=18 | 8×7=56 | 9×6=54
          </text>
          <text x="154" y="193" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">
            자릿값과 만나면 두 자리 곱셈 끝!
          </text>
        </svg>
      );
    }

    /* 02: 몇십 × 몇 */
    case 'mul3_1_tens_mul': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            20 × 4 = 10원이 2개씩 4묶음!
          </text>

          {/* 4묶음 동전 */}
          {[0, 1, 2, 3].map((row) => (
            <g key={row} transform={`translate(${24 + row * 52}, 36)`}>
              <rect x="0" y="0" width="44" height="58" rx="4" fill="#FFFFFF" stroke="#60A5FA" strokeWidth="2" />
              <circle cx="22" cy="18" r="10" fill="#FDE047" stroke={INK} strokeWidth="1.6" />
              <text x="22" y="22" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>
                10
              </text>
              <circle cx="22" cy="41" r="10" fill="#FDE047" stroke={INK} strokeWidth="1.6" />
              <text x="22" y="45" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>
                10
              </text>
            </g>
          ))}

          {/* 공식 박스 */}
          <rect x="18" y="108" width="204" height="106" rx="2" fill={INK} />
          <rect x="15" y="105" width="204" height="106" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="117" y="133" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
            2<tspan fill="#DC2626">0</tspan> × 4 ={' '}
            <tspan fill="#1D4ED8">8</tspan>
            <tspan fill="#DC2626">0</tspan>
          </text>
          <path d="M 78 139 L 78 152 L 154 152 L 154 139" fill="none" stroke="#DC2626" strokeWidth="2" />
          <text x="117" y="168" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            0 하나 그대로 뒤에 쏙!
          </text>
          <text x="117" y="192" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">
            2 × 4 = 8 구한 뒤 0만 붙이면 끝!
          </text>
        </svg>
      );
    }

    /* 03: 50 × 4 = 200 함정 */
    case 'mul3_1_zero_place_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF7ED')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            주의! 50 × 4 = 20 이라고 쓰면 땡!!
          </text>

          {/* 오답 */}
          <rect x="14" y="34" width="100" height="94" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.2" />
          <text x="64" y="54" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            함정 오답 ✕
          </text>
          <text x="64" y="84" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
            50 × 4 = <tspan fill="#EF4444">20</tspan>
          </text>
          <line x1="84" y1="68" x2="105" y2="88" stroke="#EF4444" strokeWidth="3" />
          <line x1="105" y1="68" x2="84" y2="88" stroke="#EF4444" strokeWidth="3" />
          <text x="64" y="114" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
            50의 0을 먹어버림!
          </text>

          {/* 정답 */}
          <rect x="126" y="34" width="100" height="94" rx="2" fill="#ECFDF5" stroke="#059669" strokeWidth="2.2" />
          <text x="176" y="54" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            정답 ⭕
          </text>
          <text x="176" y="84" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
            5<tspan fill="#DC2626">0</tspan>×4 = <tspan fill="#047857">20</tspan>
            <tspan fill="#DC2626">0</tspan>
          </text>
          <text x="176" y="114" textAnchor="middle" className="font-game" fontSize="9.2" fill="#047857">
            20 뒤에 0 하나 더!
          </text>

          <Stickman x={44} y={172} scale={0.72} pose="panic" />
          <rect x="76" y="144" width="150" height="68" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="151" y="166" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            5×4=20, 5×6=30, 5×8=40!
          </text>
          <text x="151" y="185" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            앞자리 곱 자체에 0이 있어도
          </text>
          <text x="151" y="202" textAnchor="middle" className="font-game" fontSize="9.8" fill="#1D4ED8">
            무조건 뒤에 0 하나 추가해야 해!
          </text>
        </svg>
      );
    }

    /* 04: 올림 없는 수모형 가르기 */
    case 'mul3_1_no_carry_model': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            12 × 3 = 10원 3묶음 + 1원 3묶음!
          </text>

          {/* 3줄 수모형 */}
          {[0, 1, 2].map((r) => (
            <g key={r} transform={`translate(22, ${34 + r * 32})`}>
              <rect x="0" y="0" width="196" height="26" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
              <rect x="12" y="4" width="44" height="18" rx="2" fill="#93C5FD" stroke={INK} strokeWidth="1.4" />
              <text x="34" y="17" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
                10
              </text>
              <circle cx="96" cy="13" r="8" fill="#FDE047" stroke={INK} strokeWidth="1.4" />
              <text x="96" y="16.5" textAnchor="middle" className="font-game" fontSize="9" fill={INK}>
                1
              </text>
              <circle cx="118" cy="13" r="8" fill="#FDE047" stroke={INK} strokeWidth="1.4" />
              <text x="118" y="16.5" textAnchor="middle" className="font-game" fontSize="9" fill={INK}>
                1
              </text>
              <text x="164" y="17" textAnchor="middle" className="font-game" fontSize="10" fill="#475569">
                = 12
              </text>
            </g>
          ))}

          <rect x="16" y="138" width="208" height="78" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="158" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            십의 자리: 10 × 3 = 30
          </text>
          <text x="120" y="178" textAnchor="middle" className="font-game" fontSize="10.5" fill="#B45309">
            일의 자리: 2 × 3 = 6
          </text>
          <text x="120" y="202" textAnchor="middle" className="font-game" fontSize="13" fill="#047857">
            합치면 30 + 6 = 36!
          </text>
        </svg>
      );
    }

    /* 05: 올림 없는 세로셈 기본 */
    case 'mul3_1_no_carry_vert': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            세로셈 공식: 일의 자리 → 십의 자리!
          </text>

          {/* 세로셈 박스 */}
          <rect x="20" y="34" width="110" height="140" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="58" y="64" textAnchor="middle" className="font-game" fontSize="22" fill="#1D4ED8">
            2
          </text>
          <text x="92" y="64" textAnchor="middle" className="font-game" fontSize="22" fill="#DC2626">
            1
          </text>
          <text x="34" y="96" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>
            ×
          </text>
          <text x="92" y="96" textAnchor="middle" className="font-game" fontSize="22" fill={INK}>
            4
          </text>
          <line x1="28" y1="108" x2="120" y2="108" stroke={INK} strokeWidth="2.6" />
          <text x="58" y="142" textAnchor="middle" className="font-game" fontSize="24" fill="#1D4ED8">
            8
          </text>
          <text x="92" y="142" textAnchor="middle" className="font-game" fontSize="24" fill="#DC2626">
            4
          </text>

          {/* 순서 화살표 */}
          <path d="M 104 90 Q 116 74 104 58" fill="none" stroke="#DC2626" strokeWidth="2" />
          <text x="115" y="76" className="font-game" fontSize="9.5" fill="#DC2626">
            ①
          </text>
          <path d="M 80 90 L 66 68" fill="none" stroke="#1D4ED8" strokeWidth="2" />
          <text x="54" y="88" className="font-game" fontSize="9.5" fill="#1D4ED8">
            ②
          </text>

          <Stickman x={182} y={76} scale={0.78} pose="sunglasses" armL={[-18, 4]} />

          <rect x="138" y="128" width="90" height="58" rx="2" fill="#FEFCE8" stroke={INK} strokeWidth="2" />
          <text x="183" y="149" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
            ① 1×4 = 4
          </text>
          <text x="183" y="170" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
            ② 2×4 = 8
          </text>

          <rect x="16" y="190" width="208" height="28" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="208" textAnchor="middle" className="font-game" fontSize="10.2" fill="#047857">
            반드시 일의 자리부터 곱해서 자리 맞춰 쓰기!
          </text>
        </svg>
      );
    }

    /* 06: 왼쪽부터 쓰는 함정 */
    case 'mul3_1_tens_first_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            주의! 십의 자리부터 먼저 쓰면 큰일!
          </text>

          <rect x="16" y="34" width="98" height="128" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.2" />
          <text x="65" y="52" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
            앞부터 쓰기 ✕
          </text>
          <text x="72" y="80" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>
            1 6
          </text>
          <text x="66" y="102" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>
            × 3
          </text>
          <line x1="32" y1="110" x2="98" y2="110" stroke={INK} strokeWidth="2" />
          <text x="58" y="134" textAnchor="middle" className="font-game" fontSize="18" fill="#EF4444">
            3 8
          </text>
          <line x1="48" y1="118" x2="72" y2="140" stroke="#EF4444" strokeWidth="2.8" />
          <text x="65" y="153" textAnchor="middle" className="font-game" fontSize="8.5" fill="#DC2626">
            올린 1 못 더함!
          </text>

          <rect x="126" y="34" width="98" height="128" rx="2" fill="#ECFDF5" stroke="#059669" strokeWidth="2.2" />
          <text x="175" y="52" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">
            오른쪽부터 ⭕
          </text>
          <text x="158" y="66" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            1
          </text>
          <text x="180" y="84" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>
            1 6
          </text>
          <text x="174" y="104" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>
            × 3
          </text>
          <line x1="142" y1="112" x2="208" y2="112" stroke={INK} strokeWidth="2" />
          <text x="176" y="136" textAnchor="middle" className="font-game" fontSize="18" fill="#047857">
            4 8
          </text>
          <text x="175" y="153" textAnchor="middle" className="font-game" fontSize="8.5" fill="#047857">
            6×3=18 먼저!
          </text>

          <Stickman x={44} y={180} scale={0.68} pose="crying" />
          <rect x="76" y="172" width="150" height="44" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="151" y="198" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            오른쪽 일의 자리부터 곱해야 올림OK!
          </text>
        </svg>
      );
    }

    /* 07: 십의 자리 올림 */
    case 'mul3_1_carry_tens': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            십의 자리 곱 ≥ 10이면 백의 자리로 점프!
          </text>

          <rect x="22" y="34" width="112" height="136" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="78" y="64" textAnchor="middle" className="font-game" fontSize="22" fill={INK}>
            4 1
          </text>
          <text x="72" y="96" textAnchor="middle" className="font-game" fontSize="20" fill={INK}>
            × 3
          </text>
          <line x1="34" y1="108" x2="122" y2="108" stroke={INK} strokeWidth="2.6" />
          <text x="78" y="142" textAnchor="middle" className="font-game" fontSize="24" fill={INK}>
            <tspan fill="#DC2626">1 2 </tspan>
            <tspan fill="#047857">3</tspan>
          </text>

          <Stickman x={184} y={76} scale={0.78} pose="happy" armL={[-18, 4]} />

          <rect x="142" y="130" width="84" height="52" rx="2" fill="#FEFCE8" stroke={INK} strokeWidth="2" />
          <text x="184" y="152" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">
            ① 1×3 = 3
          </text>
          <text x="184" y="170" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
            ② 4×3 = 12
          </text>

          <rect x="16" y="188" width="208" height="30" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="207" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            40×3 = 120이므로 1은 백의 자리, 2는 십의 자리!
          </text>
        </svg>
      );
    }

    /* 08: 일의 자리 올림 */
    case 'mul3_1_carry_ones': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#B45309">
            ★핵심★ 일의 자리 올림수 1 메모하기!
          </text>

          <rect x="20" y="34" width="114" height="142" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          {/* 올림수 1 동그라미 */}
          <circle cx="64" cy="49" r="9" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
          <text x="64" y="53" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            1
          </text>

          <text x="64" y="80" textAnchor="middle" className="font-game" fontSize="22" fill={INK}>
            1
          </text>
          <text x="96" y="80" textAnchor="middle" className="font-game" fontSize="22" fill={INK}>
            6
          </text>
          <text x="42" y="108" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>
            ×
          </text>
          <text x="96" y="108" textAnchor="middle" className="font-game" fontSize="22" fill={INK}>
            3
          </text>
          <line x1="32" y1="118" x2="120" y2="118" stroke={INK} strokeWidth="2.6" />
          <text x="64" y="152" textAnchor="middle" className="font-game" fontSize="24" fill="#DC2626">
            4
          </text>
          <text x="96" y="152" textAnchor="middle" className="font-game" fontSize="24" fill="#1D4ED8">
            8
          </text>

          <rect x="142" y="38" width="84" height="134" rx="2" fill="#FEF3C7" stroke={INK} strokeWidth="2" />
          <text x="184" y="60" textAnchor="middle" className="font-game" fontSize="10.2" fill="#1D4ED8">
            1단계 (일)
          </text>
          <text x="184" y="77" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            6×3 = 18
          </text>
          <text x="184" y="93" textAnchor="middle" className="font-game" fontSize="9" fill="#DC2626">
            10은 위로 1!
          </text>
          <line x1="150" y1="104" x2="218" y2="104" stroke="#F59E0B" strokeWidth="1.5" />
          <text x="184" y="124" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            2단계 (십)
          </text>
          <text x="184" y="142" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            1×3 = 3
          </text>
          <text x="184" y="159" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            3 + 1 = 4!
          </text>

          <rect x="16" y="188" width="208" height="30" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="207" textAnchor="middle" className="font-game" fontSize="10.2" fill="#B45309">
            머리 위 빨간 ①은 곱한 뒤 마지막에 더한다!
          </text>
        </svg>
      );
    }

    /* 09: 올린 수 먼저 더하는 함정 */
    case 'mul3_1_carry_add_order_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF7ED')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            주의! 올린 수 먼저 더하고 곱하면 대참사!
          </text>

          {/* 땡 */}
          <rect x="14" y="34" width="100" height="114" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.2" />
          <text x="64" y="52" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            먼저 더하면 땡! ✕
          </text>
          <text x="64" y="78" textAnchor="middle" className="font-game" fontSize="13" fill="#EF4444">
            (1 + 1) × 3
          </text>
          <text x="64" y="104" textAnchor="middle" className="font-game" fontSize="18" fill="#EF4444">
            = 6 8
          </text>
          <line x1="36" y1="86" x2="92" y2="112" stroke="#EF4444" strokeWidth="3" />
          <text x="64" y="136" textAnchor="middle" className="font-game" fontSize="9" fill="#475569">
            올린 1도 3배 됨!
          </text>

          {/* 정답 */}
          <rect x="126" y="34" width="100" height="114" rx="2" fill="#ECFDF5" stroke="#059669" strokeWidth="2.2" />
          <text x="176" y="52" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            곱하고 더하기! ⭕
          </text>
          <text x="176" y="78" textAnchor="middle" className="font-game" fontSize="13" fill="#047857">
            (1 × 3) + 1
          </text>
          <text x="176" y="104" textAnchor="middle" className="font-game" fontSize="18" fill="#047857">
            = 4 8
          </text>
          <text x="176" y="136" textAnchor="middle" className="font-game" fontSize="9" fill="#047857">
            올린 1은 1번만 +!
          </text>

          <Stickman x={46} y={176} scale={0.72} pose="panic" />
          <rect x="78" y="160" width="148" height="54" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="152" y="182" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            주문 외우기: “곱한 뒤 더하기!”
          </text>
          <text x="152" y="200" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            올림수는 마지막에 한 번만 +1!
          </text>
        </svg>
      );
    }

    /* 10: 연속 올림 */
    case 'mul3_1_double_carry': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#B45309">
            일·십의 자리 연속 올림! 58 × 4 = 232
          </text>

          <rect x="20" y="34" width="112" height="142" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <circle cx="72" cy="49" r="9" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.8" />
          <text x="72" y="53" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            3
          </text>

          <text x="72" y="80" textAnchor="middle" className="font-game" fontSize="22" fill={INK}>
            5
          </text>
          <text x="102" y="80" textAnchor="middle" className="font-game" fontSize="22" fill={INK}>
            8
          </text>
          <text x="46" y="108" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>
            ×
          </text>
          <text x="102" y="108" textAnchor="middle" className="font-game" fontSize="22" fill={INK}>
            4
          </text>
          <line x1="32" y1="118" x2="122" y2="118" stroke={INK} strokeWidth="2.6" />
          <text x="44" y="152" textAnchor="middle" className="font-game" fontSize="23" fill="#7C3AED">
            2
          </text>
          <text x="72" y="152" textAnchor="middle" className="font-game" fontSize="23" fill="#DC2626">
            3
          </text>
          <text x="102" y="152" textAnchor="middle" className="font-game" fontSize="23" fill="#1D4ED8">
            2
          </text>

          <rect x="140" y="38" width="86" height="134" rx="2" fill="#FEFCE8" stroke={INK} strokeWidth="2" />
          <text x="183" y="60" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
            ① 8×4 = 32
          </text>
          <text x="183" y="77" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
            (2 쓰고 3 올림)
          </text>
          <line x1="148" y1="92" x2="218" y2="92" stroke="#F59E0B" strokeWidth="1.4" />
          <text x="183" y="114" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
            ② 5×4 = 20
          </text>
          <text x="183" y="133" textAnchor="middle" className="font-game" fontSize="10.5" fill="#7C3AED">
            20 + 3 = 23!
          </text>
          <text x="183" y="156" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            답: 232!
          </text>

          <rect x="16" y="188" width="208" height="30" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="207" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            마지막 앞자리는 받아올린 숫자를 그대로 왼쪽에!
          </text>
        </svg>
      );
    }

    /* 11: 일의 자리 0 누락 함정 */
    case 'mul3_1_zero_in_ones_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            주의! 35 × 6에서 일의 자리 0 빠지면 대참사!
          </text>

          <rect x="14" y="34" width="100" height="122" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.2" />
          <text x="64" y="52" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
            0 실종 오답 ✕
          </text>
          <text x="64" y="80" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>
            3 5 × 6
          </text>
          <text x="64" y="114" textAnchor="middle" className="font-game" fontSize="22" fill="#EF4444">
            = 2 1 ?
          </text>
          <text x="64" y="142" textAnchor="middle" className="font-game" fontSize="9" fill="#DC2626">
            5×6=30의 0 어디 갔어!
          </text>

          <rect x="126" y="34" width="100" height="122" rx="2" fill="#ECFDF5" stroke="#059669" strokeWidth="2.2" />
          <text x="176" y="52" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">
            0 사수 정답 ⭕
          </text>
          <text x="176" y="80" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>
            3 5 × 6
          </text>
          <text x="176" y="114" textAnchor="middle" className="font-game" fontSize="22" fill="#047857">
            = 2 1 <tspan fill="#DC2626">0</tspan>
          </text>
          <text x="176" y="142" textAnchor="middle" className="font-game" fontSize="9" fill="#047857">
            0 쓰고 3 올림 → 210!
          </text>

          <Stickman x={46} y={178} scale={0.7} pose="headband" />
          <rect x="78" y="168" width="148" height="48" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="196" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            5×짝수=끝자리 0! 꼭 0 적기!
          </text>
        </svg>
      );
    }

    /* 12: 암산 치트키 */
    case 'mul3_1_mental_split': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            암산 치트키: 19 × 4 = (20 × 4) - 4!
          </text>

          <rect x="16" y="34" width="208" height="90" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="58" textAnchor="middle" className="font-game" fontSize="14" fill="#1D4ED8">
            19원 × 4개 사기!
          </text>
          <text x="120" y="84" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            20원씩 4개 = <tspan fill="#047857">80원</tspan> 내고
          </text>
          <text x="120" y="106" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            거스름돈 1원 × 4개 = 4원 빼기!
          </text>

          <Stickman x={54} y={168} scale={0.78} pose="sunglasses" armR={[18, 2]} />
          <rect x="90" y="140" width="136" height="70" rx="2" fill={INK} />
          <rect x="87" y="137" width="136" height="70" rx="2" fill="#FEFCE8" stroke={INK} strokeWidth="2.2" />
          <text x="155" y="162" textAnchor="middle" className="font-game" fontSize="13" fill="#047857">
            80 - 4 = 76!
          </text>
          <text x="155" y="185" textAnchor="middle" className="font-game" fontSize="9.8" fill="#475569">
            9로 끝나면 10 단위에서 빼자!
          </text>
        </svg>
      );
    }

    /* 13: 어림 크기 비교 */
    case 'mul3_1_compare_without_calc': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#6D28D9">
            계산 없이 1초 컷! 어느 쪽이 더 클까?
          </text>

          <rect x="16" y="42" width="84" height="78" rx="4" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2.2" />
          <text x="58" y="74" textAnchor="middle" className="font-game" fontSize="17" fill="#6D28D9">
            38 × 4
          </text>
          <text x="58" y="100" textAnchor="middle" className="font-game" fontSize="9.5" fill="#475569">
            약 40×4=160
          </text>

          <circle cx="120" cy="81" r="16" fill="#FACC15" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="88" textAnchor="middle" className="font-game" fontSize="20" fill={INK}>
            &gt;
          </text>

          <rect x="140" y="42" width="84" height="78" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="182" y="74" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>
            32 × 4
          </text>
          <text x="182" y="100" textAnchor="middle" className="font-game" fontSize="9.5" fill="#475569">
            약 30×4=120
          </text>

          <Stickman x={54} y={170} scale={0.76} pose="happy" />
          <rect x="90" y="144" width="136" height="64" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="158" y="168" textAnchor="middle" className="font-game" fontSize="10.2" fill="#6D28D9">
            곱하는 수 4가 같으니
          </text>
          <text x="158" y="188" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            38 &gt; 32 이므로 38×4 승!
          </text>
        </svg>
      );
    }

    /* 14: 빈칸 □ 추리 */
    case 'mul3_1_missing_digit': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#6D28D9">
            탐정 추리: 4□ × 3 = 138, □는 누구?
          </text>

          <rect x="20" y="34" width="106" height="136" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="58" y="72" textAnchor="middle" className="font-game" fontSize="22" fill={INK}>
            4
          </text>
          <rect x="76" y="48" width="26" height="28" rx="2" fill="#FEF08A" stroke="#DC2626" strokeWidth="2" />
          <text x="89" y="69" textAnchor="middle" className="font-game" fontSize="18" fill="#DC2626">
            ?
          </text>
          <text x="40" y="102" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>
            ×
          </text>
          <text x="89" y="102" textAnchor="middle" className="font-game" fontSize="22" fill={INK}>
            3
          </text>
          <line x1="30" y1="112" x2="114" y2="112" stroke={INK} strokeWidth="2.6" />
          <text x="72" y="146" textAnchor="middle" className="font-game" fontSize="24" fill="#6D28D9">
            1 3 8
          </text>

          <rect x="134" y="38" width="92" height="130" rx="2" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2" />
          <text x="180" y="60" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
            4×3 = 12인데
          </text>
          <text x="180" y="78" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
            앞이 13이 됐네!
          </text>
          <text x="180" y="102" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            → 일의 자리에서
          </text>
          <text x="180" y="119" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
            1이 올라왔다!
          </text>
          <text x="180" y="144" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            3×6=18 → 6!
          </text>

          <rect x="16" y="186" width="208" height="32" rx="2" fill="#EDE9FE" stroke={INK} strokeWidth="2" />
          <text x="120" y="206" textAnchor="middle" className="font-game" fontSize="10.5" fill="#6D28D9">
            검산: 46 × 3 = 138 딱 맞았다! (□ = 6)
          </text>
        </svg>
      );
    }

    /* 15: 수 카드 [2, 5, 8] 최대 곱 */
    case 'mul3_1_max_product': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#6D28D9">
            수 카드 [2, 5, 8] 가장 큰 곱 만들기 대결!
          </text>

          {/* 후보 1 */}
          <rect x="14" y="36" width="100" height="96" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="64" y="56" textAnchor="middle" className="font-game" fontSize="10.5" fill="#475569">
            후보 ①
          </text>
          <text x="64" y="84" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>
            82 × 5
          </text>
          <text x="64" y="112" textAnchor="middle" className="font-game" fontSize="15" fill="#475569">
            = 410
          </text>

          {/* 우승 */}
          <rect x="126" y="36" width="100" height="96" rx="2" fill="#FEF3C7" stroke="#DC2626" strokeWidth="2.4" />
          <text x="176" y="56" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            ★우승★
          </text>
          <text x="176" y="84" textAnchor="middle" className="font-game" fontSize="17" fill="#DC2626">
            52 × 8
          </text>
          <text x="176" y="112" textAnchor="middle" className="font-game" fontSize="16" fill="#047857">
            = 416!
          </text>

          <Stickman x={46} y={174} scale={0.72} pose="sunglasses" />
          <rect x="78" y="148" width="148" height="64" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="152" y="169" textAnchor="middle" className="font-game" fontSize="10" fill="#6D28D9">
            가장 큰 수(8)를 한 자리에!
          </text>
          <text x="152" y="187" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            80×5 = 50×8 = 400으로 같지만
          </text>
          <text x="152" y="204" textAnchor="middle" className="font-game" fontSize="9.8" fill="#DC2626">
            일의 자리 2×8(16) &gt; 2×5(10)!
          </text>
        </svg>
      );
    }

    /* 16: 보스전 */
    case 'mul3_1_boss': {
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
            최종 보스! 두 자리 곱셈 3관문
          </text>

          {/* 3 Gold-shadowed Boss Challenge Podiums */}
          <g transform="translate(46, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              1관문
            </text>
            <text x="-1" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              48 × 7
            </text>
            <text x="-1" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              7바구니?
            </text>
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              2관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              남은 15개
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              + 더하면?
            </text>
          </g>
          <g transform="translate(194, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              3관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="8.6" fill={INK}>
              [2,5,8]×4
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              최대곱은?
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
            “곱한 뒤 올림수 더하기!”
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

    case 'mul3_1_praise':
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
            3학년 1학기 4단원 완주!!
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
            멋진 도전자, 곱셈 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10.2" fill="#334155">
            3-1 두 자리 곱셈 개념 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 두 자리 곱셈 챔피언 등극!!
          </text>
        </svg>
      );
    }
  }
};
