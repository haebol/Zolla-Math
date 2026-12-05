import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';

interface DecDiv6_1ComicSceneProps {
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

export const DecDiv6_1ComicScene: React.FC<DecDiv6_1ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const softBg = (fullColor: string) => (isInkSaving ? '#FFFFFF' : fullColor);

  switch (sceneType) {
    /* 00: 도감 설명서 */
    case 'decdiv6_1_guide': {
      const lightMode = inkMode !== 'full';
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        {
          color: "#2563EB",
          tag: "기본",
          rank: "★ N",
          desc: "자연수몫나눗셈 (2장)"
        },
        {
          color: "#059669",
          tag: "필살",
          rank: "★★ R",
          desc: "소수점위로·0내림 (4장)"
        },
        {
          color: "#D97706",
          tag: "핵심",
          rank: "★★★ SR",
          desc: "가운데0·어림몫 (3장)"
        },
        {
          color: "#EA580C",
          tag: "함정·도전",
          rank: "★★★ SR",
          desc: "0자리실수·역산 (6장)"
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
            순서: 점위로쏙 → 0자리사수 → 역산·완주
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

    case 'decdiv6_1_prereq_div_frac': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#DBEAFE')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">
            소수 = 분모가 10, 100인 분수!
          </text>

          <rect x="14" y="46" width="212" height="84" rx="2" fill={INK} />
          <rect x="11" y="43" width="212" height="84" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="117" y="72" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>
            6.<tspan fill="#EA580C">8</tspan> = 68 / <tspan fill="#1D4ED8">10</tspan>
          </text>
          <text x="117" y="106" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>
            3.<tspan fill="#EA580C">66</tspan> = 366 / <tspan fill="#1D4ED8">100</tspan>
          </text>

          <Stickman x={50} y={145} scale={0.86} pose="sunglasses" armL={[-13, 18]} armR={[16, 10]} />
          <rect x="88" y="141" width="140" height="42" rx="2" fill={softBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <text x="158" y="158" textAnchor="middle" className="font-game" fontSize="10.8" fill="#B45309">
            소수점 아래 자릿수 = 0 개수!
          </text>
          <text x="158" y="175" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            분자로 고치면 자연수 나눗셈!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E40AF">
            소수를 분수로 바꾸면 모든 계산 원리가 보여!
          </text>
        </svg>
      );
    }

    /* 02: 분수의 나눗셈 방법 */
    case 'decdiv6_1_frac_method': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#DBEAFE')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">
            분수로 변신해 분자만 나누기! (6.8 ÷ 2)
          </text>

          <rect x="14" y="44" width="212" height="92" rx="2" fill={INK} />
          <rect x="11" y="41" width="212" height="92" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />

          <text x="117" y="66" textAnchor="middle" className="font-game" fontSize="15.5" fill={INK}>
            6.8 ÷ 2 = <tspan fill="#1D4ED8">68/10</tspan> ÷ 2
          </text>
          <text x="117" y="92" textAnchor="middle" className="font-game" fontSize="15.5" fill="#EA580C">
            = (68 ÷ 2) / 10 = 34/10
          </text>
          <text x="117" y="121" textAnchor="middle" className="font-game" fontSize="18" fill="#047857">
            = 3.4 완성!!
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="happy" armL={[-13, 18]} armR={[16, 10]} />
          <rect x="86" y="144" width="142" height="38" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            분자가 안 나눠떨어지면?
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            ×10 해서 /100 으로 키우기!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E40AF">
            분모는 그대로 두고 분자만 나누면 뚝딱!
          </text>
        </svg>
      );
    }

    /* 03: 자연수 나눗셈 1/10, 1/100 */
    case 'decdiv6_1_nat_shift': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#D1FAE5')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#065F46">
            나누어지는 수 1/10 → 몫도 1/10!
          </text>

          <rect x="14" y="44" width="212" height="94" rx="2" fill={INK} />
          <rect x="11" y="41" width="212" height="94" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />

          <text x="117" y="66" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
            366 ÷ 3 = <tspan fill="#1D4ED8">122</tspan>
          </text>
          <text x="117" y="94" textAnchor="middle" className="font-game" fontSize="16" fill="#047857">
            36.<tspan fill="#DC2626">6</tspan> ÷ 3 = 12.<tspan fill="#DC2626">2</tspan> (1/10배)
          </text>
          <text x="117" y="122" textAnchor="middle" className="font-game" fontSize="16" fill="#EA580C">
            3.<tspan fill="#DC2626">66</tspan> ÷ 3 = 1.<tspan fill="#DC2626">22</tspan> (1/100배)
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="hero" armL={[-13, 18]} armR={[16, 10]} />
          <rect x="86" y="144" width="142" height="38" rx="2" fill={softBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="10.8" fill="#B45309">
            자연수 몫 122 구한 뒤
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            소수점 칸 수만큼 왼쪽 이동!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            나누는 수가 같으면 소수점 위치가 그대로 따라가!
          </text>
        </svg>
      );
    }

    /* 04: 세로셈 점 위로 올리기 */
    case 'decdiv6_1_vertical_dot_up': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#FEF08A')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#B45309">
            세로셈 소수점은 그대로 위로 쏘옥!!
          </text>

          <rect x="18" y="45" width="122" height="136" rx="2" fill={INK} />
          <rect x="15" y="42" width="122" height="136" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />

          <text x="90" y="64" textAnchor="middle" className="font-game" fontSize="16" fill="#047857">
            6 <tspan fill="#DC2626">.</tspan> 3
          </text>
          <path d="M 55 70 L 120 70 M 55 70 Q 50 86 55 102" fill="none" stroke={INK} strokeWidth="2" />
          <text x="36" y="89" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
            4
          </text>
          <text x="86" y="89" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
            2 5 <tspan fill="#DC2626">.</tspan> 2
          </text>
          {/* Red vertical arrow lifting dot */}
          <line x1="91" y1="78" x2="91" y2="66" stroke="#DC2626" strokeWidth="2" strokeDasharray="2 2" />
          <text x="80" y="109" textAnchor="middle" className="font-game" fontSize="14" fill="#1D4ED8">
            2 4
          </text>
          <line x1="58" y1="115" x2="115" y2="115" stroke={INK} strokeWidth="1.5" />
          <text x="90" y="133" textAnchor="middle" className="font-game" fontSize="14" fill="#475569">
            1 2
          </text>
          <text x="90" y="151" textAnchor="middle" className="font-game" fontSize="14" fill="#475569">
            1 2
          </text>
          <line x1="58" y1="156" x2="115" y2="156" stroke={INK} strokeWidth="1.5" />
          <text x="98" y="172" textAnchor="middle" className="font-game" fontSize="14" fill="#047857">
            0
          </text>

          <Stickman x={184} y={76} scale={0.86} pose="hero" armL={[-15, 14]} armR={[14, 16]} />
          <rect x="142" y="134" width="88" height="44" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="186" y="153" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            점 위치 그대로 ↑
          </text>
          <text x="186" y="170" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">
            정답: 6.3!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            계산 전 몫 자리에 소수점(.)부터 먼저 찍고 시작!
          </text>
        </svg>
      );
    }

    /* 05: 소수점 빼먹기 함정 */
    case 'decdiv6_1_dot_drop_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#FEE2E2')} stroke="#DC2626" strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="11.8" fill="#DC2626">
            [함정] 소수점 까먹어 25.2 ÷ 4 = 63 ❌!!
          </text>

          <rect x="12" y="45" width="102" height="88" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.2" />
          <text x="63" y="62" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            점 실종 사고 ❌
          </text>
          <text x="63" y="92" textAnchor="middle" className="font-game" fontSize="22" fill="#DC2626">
            63 ❌
          </text>
          <text x="63" y="118" textAnchor="middle" className="font-game" fontSize="10" fill="#64748B">
            (25.2보다 몫이 커?!)
          </text>
          <line x1="25" y1="70" x2="100" y2="115" stroke="#EF4444" strokeWidth="2.5" />

          <rect x="126" y="45" width="102" height="88" rx="2" fill="#FFFFFF" stroke="#059669" strokeWidth="2.2" />
          <text x="177" y="62" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            소수점 올리기 ⭕
          </text>
          <text x="177" y="92" textAnchor="middle" className="font-game" fontSize="22" fill="#047857">
            6.3 ⭕
          </text>
          <text x="177" y="118" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">
            (4 × 6.3 = 25.2!)
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="crying" armL={[-13, 18]} armR={[14, 14]} />
          <rect x="86" y="144" width="142" height="38" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="10.8" fill="#DC2626">
            자연수로 풀다 점 안 찍으면
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            10배 큰 엉뚱한 답이 나와!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            답 쓰고 난 뒤 ‘크기가 말이 되나?’ 꼭 체크하자!
          </text>
        </svg>
      );
    }

    /* 06: 몫이 1보다 작은 경우 */
    case 'decdiv6_1_lt1_quotient': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#D1FAE5')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#065F46">
            앞 자연수 &lt; 나누는 수 → 0. 으로 시작!
          </text>

          <rect x="18" y="45" width="122" height="136" rx="2" fill={INK} />
          <rect x="15" y="42" width="122" height="136" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />

          <text x="90" y="64" textAnchor="middle" className="font-game" fontSize="15.5" fill="#047857">
            <tspan fill="#DC2626">0.</tspan>3 3
          </text>
          <path d="M 55 70 L 122 70 M 55 70 Q 50 86 55 102" fill="none" stroke={INK} strokeWidth="2" />
          <text x="36" y="89" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
            4
          </text>
          <text x="88" y="89" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
            1 . 3 2
          </text>
          <text x="83" y="109" textAnchor="middle" className="font-game" fontSize="14" fill="#1D4ED8">
            1 2
          </text>
          <line x1="58" y1="115" x2="115" y2="115" stroke={INK} strokeWidth="1.5" />
          <text x="92" y="133" textAnchor="middle" className="font-game" fontSize="14" fill="#475569">
            1 2
          </text>
          <text x="92" y="151" textAnchor="middle" className="font-game" fontSize="14" fill="#475569">
            1 2
          </text>
          <line x1="58" y1="156" x2="115" y2="156" stroke={INK} strokeWidth="1.5" />
          <text x="100" y="172" textAnchor="middle" className="font-game" fontSize="14" fill="#047857">
            0
          </text>

          <Stickman x={184} y={76} scale={0.86} pose="sunglasses" armL={[-14, 14]} armR={[14, 16]} />
          <rect x="142" y="134" width="88" height="44" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="186" y="153" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            1 &lt; 4 못 나눔!
          </text>
          <text x="186" y="170" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            → 0. 쓰고 13÷4!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            일의 자리를 못 나누면 ‘0.’부터 꼭 쓰고 시작!
          </text>
        </svg>
      );
    }

    /* 07: 앞 0. 실종 함정 */
    case 'decdiv6_1_zero_front_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#FEE2E2')} stroke="#DC2626" strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="11.8" fill="#DC2626">
            [함정] 1.32 ÷ 4 가 왜 3.3 이 되니?!
          </text>

          <rect x="12" y="45" width="102" height="88" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.2" />
          <text x="63" y="62" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            앞 0 빼먹음 ❌
          </text>
          <text x="63" y="92" textAnchor="middle" className="font-game" fontSize="22" fill="#DC2626">
            3.3 ❌
          </text>
          <text x="63" y="118" textAnchor="middle" className="font-game" fontSize="10" fill="#64748B">
            (일의 자리 비움!)
          </text>
          <line x1="25" y1="70" x2="100" y2="115" stroke="#EF4444" strokeWidth="2.5" />

          <rect x="126" y="45" width="102" height="88" rx="2" fill="#FFFFFF" stroke="#059669" strokeWidth="2.2" />
          <text x="177" y="62" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            일의 자리 0 사수 ⭕
          </text>
          <text x="177" y="92" textAnchor="middle" className="font-game" fontSize="22" fill="#047857">
            0.33 ⭕
          </text>
          <text x="177" y="118" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">
            (0. 먼저 찍기!)
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="panic" armL={[-13, 18]} armR={[14, 14]} />
          <rect x="86" y="144" width="142" height="38" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="10.8" fill="#DC2626">
            1.32보다 작은 답이 나와야 정상!
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            0.33 처럼 0을 지켜 주자!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            앞 자리에 몫이 안 들어가면 무조건 ‘0.’을 쓰자!
          </text>
        </svg>
      );
    }

    /* 08: 가운데 0이 들어가는 나눗셈 */
    case 'decdiv6_1_middle_zero': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#FEF08A')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#B45309">
            내린 수 &lt; 나누는 수 → 몫에 ‘0’ 채우기!
          </text>

          <rect x="18" y="45" width="122" height="136" rx="2" fill={INK} />
          <rect x="15" y="42" width="122" height="136" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />

          <text x="90" y="64" textAnchor="middle" className="font-game" fontSize="15.5" fill="#047857">
            2 . <tspan fill="#DC2626">0</tspan> 8
          </text>
          <path d="M 55 70 L 122 70 M 55 70 Q 50 86 55 102" fill="none" stroke={INK} strokeWidth="2" />
          <text x="36" y="89" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
            3
          </text>
          <text x="88" y="89" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
            6 . 2 4
          </text>
          <text x="72" y="109" textAnchor="middle" className="font-game" fontSize="14" fill="#1D4ED8">
            6
          </text>
          <line x1="58" y1="115" x2="115" y2="115" stroke={INK} strokeWidth="1.5" />
          <text x="97" y="133" textAnchor="middle" className="font-game" fontSize="14" fill="#EA580C">
            2 4
          </text>
          <text x="97" y="151" textAnchor="middle" className="font-game" fontSize="14" fill="#475569">
            2 4
          </text>
          <line x1="58" y1="156" x2="115" y2="156" stroke={INK} strokeWidth="1.5" />
          <text x="103" y="172" textAnchor="middle" className="font-game" fontSize="14" fill="#047857">
            0
          </text>

          <Stickman x={184} y={76} scale={0.86} pose="hero" armL={[-14, 14]} armR={[14, 16]} />
          <rect x="142" y="134" width="88" height="44" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="186" y="153" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            2 &lt; 3 못 나눔!
          </text>
          <text x="186" y="170" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            2 위에 ‘0’ 꼭 쓰기!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            한 자리 내렸는데 못 나누면 몫 자리에 0을 쓰고 다음 수!
          </text>
        </svg>
      );
    }

    /* 09: 가운데 0 실종 함정 */
    case 'decdiv6_1_middle_zero_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#FEE2E2')} stroke="#DC2626" strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            [전국 오답 1위] 6.24 ÷ 3 = 2.8 ❌!!
          </text>

          <rect x="12" y="45" width="102" height="88" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.2" />
          <text x="63" y="62" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            가운데 0 실종 ❌
          </text>
          <text x="63" y="92" textAnchor="middle" className="font-game" fontSize="22" fill="#DC2626">
            2.8 ❌
          </text>
          <text x="63" y="118" textAnchor="middle" className="font-game" fontSize="10" fill="#64748B">
            (3×2.8 = 8.4 땡!)
          </text>
          <line x1="25" y1="70" x2="100" y2="115" stroke="#EF4444" strokeWidth="2.5" />

          <rect x="126" y="45" width="102" height="88" rx="2" fill="#FFFFFF" stroke="#059669" strokeWidth="2.2" />
          <text x="177" y="62" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            0 자리 지킴 ⭕
          </text>
          <text x="177" y="92" textAnchor="middle" className="font-game" fontSize="22" fill="#047857">
            2.08 ⭕
          </text>
          <text x="177" y="118" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">
            (3×2.08 = 6.24!)
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="crying" armL={[-13, 18]} armR={[14, 14]} />
          <rect x="86" y="144" width="142" height="38" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="10.8" fill="#DC2626">
            숫자 2개 한꺼번에 내릴 때
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            앞 자리 몫 ‘0’ 절대 잊지 마!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            가운데 0 빠뜨리면 100% 감점! 꼭 검산해 보자!
          </text>
        </svg>
      );
    }

    /* 10: 뒤에 0 내려 끝까지 나누기 */
    case 'decdiv6_1_append_zero': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#D1FAE5')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#065F46">
            남으면 뒤에 ‘0’ 내려 끝까지!! (8.6 ÷ 4)
          </text>

          <rect x="18" y="45" width="126" height="138" rx="2" fill={INK} />
          <rect x="15" y="42" width="126" height="138" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />

          <text x="94" y="62" textAnchor="middle" className="font-game" fontSize="14.5" fill="#047857">
            2 . 1 <tspan fill="#DC2626">5</tspan>
          </text>
          <path d="M 55 67 L 128 67 M 55 67 Q 50 83 55 99" fill="none" stroke={INK} strokeWidth="2" />
          <text x="36" y="85" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
            4
          </text>
          <text x="93" y="85" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
            8 . 6 <tspan fill="#DC2626">0</tspan>
          </text>
          <text x="72" y="102" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">
            8
          </text>
          <line x1="58" y1="106" x2="122" y2="106" stroke={INK} strokeWidth="1.3" />
          <text x="89" y="120" textAnchor="middle" className="font-game" fontSize="12.5" fill="#475569">
            6
          </text>
          <text x="89" y="135" textAnchor="middle" className="font-game" fontSize="12.5" fill="#475569">
            4
          </text>
          <line x1="58" y1="139" x2="122" y2="139" stroke={INK} strokeWidth="1.3" />
          <text x="98" y="153" textAnchor="middle" className="font-game" fontSize="12.5" fill="#DC2626">
            2 0
          </text>
          <text x="98" y="168" textAnchor="middle" className="font-game" fontSize="12.5" fill="#047857">
            2 0 → 0
          </text>

          <Stickman x={186} y={76} scale={0.85} pose="happy" armL={[-14, 14]} armR={[14, 16]} />
          <rect x="145" y="134" width="84" height="44" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="187" y="153" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            8.6 = 8.60!
          </text>
          <text x="187" y="170" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            0 내려 2.15!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            소수 끝 숨은 0을 내려 0이 될 때까지 나누자!
          </text>
        </svg>
      );
    }

    /* 11: 나머지 2 남기고 멈춤 함정 */
    case 'decdiv6_1_append_zero_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#FEE2E2')} stroke="#DC2626" strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            [함정] 8.6 ÷ 4 = 2.1...2 로 멈추면 ❌!!
          </text>

          <rect x="12" y="45" width="102" height="88" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.2" />
          <text x="63" y="62" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            중도 포기 ❌
          </text>
          <text x="63" y="92" textAnchor="middle" className="font-game" fontSize="16" fill="#DC2626">
            2.1 … 2 ❌
          </text>
          <text x="63" y="118" textAnchor="middle" className="font-game" fontSize="10" fill="#64748B">
            (끝까지 안 나눔!)
          </text>
          <line x1="25" y1="70" x2="100" y2="115" stroke="#EF4444" strokeWidth="2.5" />

          <rect x="126" y="45" width="102" height="88" rx="2" fill="#FFFFFF" stroke="#059669" strokeWidth="2.2" />
          <text x="177" y="62" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            0 내려 끝까지 ⭕
          </text>
          <text x="177" y="92" textAnchor="middle" className="font-game" fontSize="20" fill="#047857">
            2.15 ⭕
          </text>
          <text x="177" y="118" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">
            (20 ÷ 4 = 5!)
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="panic" armL={[-13, 18]} armR={[14, 14]} />
          <rect x="86" y="144" width="142" height="38" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="10.8" fill="#DC2626">
            ‘소수로 나타내시오’에선
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            0 붙여서 0 될 때까지 계속 ÷!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            중간에 나머지 남기고 멈추지 말고 0을 내려!
          </text>
        </svg>
      );
    }

    /* 12: 자연수 ÷ 자연수 소수 몫 */
    case 'decdiv6_1_nat_div_nat': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#FEF08A')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#B45309">
            자연수 ÷ 자연수를 소수로!! (3 ÷ 4)
          </text>

          <rect x="13" y="45" width="102" height="88" rx="2" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2.2" />
          <text x="64" y="64" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">
            방법 ① 분수 → 소수
          </text>
          <text x="64" y="86" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            3 ÷ 4 = 3/4
          </text>
          <text x="64" y="112" textAnchor="middle" className="font-game" fontSize="13.5" fill="#047857">
            = 75/100 = 0.75
          </text>

          <rect x="125" y="45" width="102" height="88" rx="2" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2.2" />
          <text x="176" y="64" textAnchor="middle" className="font-game" fontSize="11" fill="#EA580C">
            방법 ② 세로셈 .00
          </text>
          <text x="176" y="86" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            3.00 ÷ 4
          </text>
          <text x="176" y="112" textAnchor="middle" className="font-game" fontSize="14.5" fill="#047857">
            = 0.75!
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="sunglasses" armL={[-13, 18]} armR={[16, 10]} />
          <rect x="86" y="144" width="142" height="38" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="11" fill="#B45309">
            단골 짝꿍 외워 두자!
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">
            1/2=0.5 · 1/4=0.25 · 3/4=0.75
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            자연수 뒤에 소수점(.)과 0이 숨어 있다는 걸 기억해!
          </text>
        </svg>
      );
    }

    /* 13: 어림으로 소수점 위치 검산 */
    case 'decdiv6_1_estimate_dot': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#D1FAE5')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#065F46">
            [필살] 어림 1초 컷으로 소수점 검산!
          </text>

          <rect x="14" y="44" width="212" height="94" rx="2" fill={INK} />
          <rect x="11" y="41" width="212" height="94" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />

          <text x="117" y="64" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
            15.6 ÷ 3 ≈ <tspan fill="#1D4ED8">15 ÷ 3 = 5</tspan> 근처!
          </text>
          <text x="52" y="96" textAnchor="middle" className="font-game" fontSize="14.5" fill="#DC2626">
            0.52 ❌
          </text>
          <text x="117" y="96" textAnchor="middle" className="font-game" fontSize="17" fill="#047857">
            5.2 🏆
          </text>
          <text x="184" y="96" textAnchor="middle" className="font-game" fontSize="14.5" fill="#DC2626">
            52 ❌
          </text>
          <text x="117" y="124" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            5와 제일 가까운 5.2 만 진짜 정답!
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="hero" armL={[-13, 18]} armR={[16, 10]} />
          <rect x="86" y="144" width="142" height="38" rx="2" fill={softBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="10.8" fill="#B45309">
            156 ÷ 3 = 52 구한 뒤
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            어림값 5로 점 위치 확정!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            답 쓴 뒤 1초만 어림하면 소수점 실수 0%!
          </text>
        </svg>
      );
    }

    /* 14: 몫 크기 비교 */
    case 'decdiv6_1_compare_size': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#EDE9FE')} stroke="#7C3AED" strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#5B21B6">
            [도전] 계산 안 하고 몫 크기 비교하기!
          </text>

          <rect x="12" y="45" width="102" height="88" rx="2" fill="#FFFFFF" stroke="#059669" strokeWidth="2.2" />
          <text x="63" y="65" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            12.6 ÷ <tspan fill="#1D4ED8">2</tspan>
          </text>
          <text x="63" y="89" textAnchor="middle" className="font-game" fontSize="16" fill="#047857">
            = 6.3
          </text>
          <text x="63" y="116" textAnchor="middle" className="font-game" fontSize="10.5" fill="#475569">
            적은 명수 → 많이!
          </text>

          <rect x="126" y="45" width="102" height="88" rx="2" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2.2" />
          <text x="177" y="65" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            12.6 ÷ <tspan fill="#DC2626">3</tspan>
          </text>
          <text x="177" y="89" textAnchor="middle" className="font-game" fontSize="16" fill="#DC2626">
            = 4.2
          </text>
          <text x="177" y="116" textAnchor="middle" className="font-game" fontSize="10.5" fill="#475569">
            많은 명수 → 적게!
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="sunglasses" armL={[-13, 18]} armR={[16, 10]} />
          <rect x="86" y="144" width="142" height="38" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="10.8" fill="#5B21B6">
            나누는 수 2 &lt; 3 이면
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            몫은 반대! 6.3 &gt; 4.2!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#5B21B6">
            더 많은 사람이 나눠 가질수록 한 사람 몫은 작아져!
          </text>
        </svg>
      );
    }

    /* 15: 문장제 1인당 */
    case 'decdiv6_1_word_rate': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#EDE9FE')} stroke="#7C3AED" strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#5B21B6">
            [도전] 1명당·1m당 값 = 기준 수로 ÷!
          </text>

          <rect x="14" y="44" width="212" height="92" rx="2" fill={INK} />
          <rect x="11" y="41" width="212" height="92" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="117" y="62" textAnchor="middle" className="font-game" fontSize="11.5" fill="#475569">
            “끈 7.5m 를 6명에게 똑같이 나누면?”
          </text>
          <text x="117" y="92" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>
            7.5 ÷ <tspan fill="#DC2626">6</tspan> = <tspan fill="#047857">1.25 m</tspan>
          </text>
          <text x="117" y="119" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">
            (끝에 0 내려 15→12, 30÷6=5!)
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="happy" armL={[-13, 18]} armR={[16, 10]} />
          <rect x="86" y="144" width="142" height="38" rx="2" fill={softBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="10.8" fill="#B45309">
            구하려는 ‘1명·1분·1m’
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.8" fill="#DC2626">
            앞 숫자가 ÷ 뒤로 들어간다!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#5B21B6">
            1개당 값 구할 땐 나눗셈 순서가 헷갈리지 않게!
          </text>
        </svg>
      );
    }

    /* 16: 최종 보스 */
    case 'decdiv6_1_boss': {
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
              □÷4=1.35
            </text>
            <text x="-1" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              거꾸로 식?
            </text>
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              2관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              1.35 × 4
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              어떤 수 □?
            </text>
          </g>
          <g transform="translate(194, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              3관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              바른 답은
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="8.6" fill="#2563EB">
              □ × 4 = ?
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
            “어떤 수 □ 찾고 원래 ×4까지!”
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

    case 'decdiv6_1_praise':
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
            6학년 1학기 3단원 완주!!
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
            6-1 소수의 나눗셈 개념 완전 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 소수점 사수 챔피언 등극!!
          </text>
        </svg>
      );
    }
  }
};
