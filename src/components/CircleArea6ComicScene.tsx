import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';

interface CircleArea6ComicSceneProps {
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

export const CircleArea6ComicScene: React.FC<CircleArea6ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const softBg = (fullColor: string) => (isInkSaving ? '#FFFFFF' : fullColor);

  switch (sceneType) {
    /* 00: 도감 설명서 */
    case 'circlearea6_guide': {
      const lightMode = inkMode !== 'full';
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        {
          color: "#2563EB",
          tag: "기본",
          rank: "★ N",
          desc: "원주·지름·π기초 (3장)"
        },
        {
          color: "#059669",
          tag: "필살",
          rank: "★★ R",
          desc: "원주·모눈·직사각 (3장)"
        },
        {
          color: "#D97706",
          tag: "핵심",
          rank: "★★★ SR",
          desc: "지름π·반×반×π (3장)"
        },
        {
          color: "#EA580C",
          tag: "함정·도전",
          rank: "★★★ SR",
          desc: "반원바닥·도넛 (6장)"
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
            순서: 원주율π → 원주공식 → 원넓이·완주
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

    case 'circlearea6_prereq_circle': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">
            [선수학습] 지름 = 반지름 × 2 1초 복습!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <circle cx="72" cy="84" r="36" fill={softBg('#DBEAFE')} stroke={INK} strokeWidth="2.2" />
          <line x1="36" y1="84" x2="108" y2="84" stroke="#2563EB" strokeWidth="2.4" />
          <line x1="72" y1="84" x2="72" y2="48" stroke="#DC2626" strokeWidth="2.4" />
          <circle cx="72" cy="84" r="3" fill={INK} />

          <text x="89" y="70" className="font-game" fontSize="10" fill="#DC2626">반 5</text>
          <text x="72" y="100" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">지름 10</text>

          <g transform="translate(122, 54)" className="font-game" fontSize="11.5">
            <text x="0" y="14" fill="#1D4ED8">둘레(원주)엔 → 지름!</text>
            <text x="0" y="36" fill="#DC2626">넓이 공식엔 → 반지름!</text>
            <text x="0" y="60" fontSize="11" fill="#059669">지름 ÷ 2 = 반지름!</text>
          </g>

          <Stickman x={44} y={145} scale={0.85} pose="happy" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            “지름인지 반지름인지부터 확인!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            이것만 체크해도 실수가 반으로!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E40AF">
            3학년 원 단원에서 배운 지름=반지름×2 꼭 기억!
          </text>
        </svg>
      );
    }

    /* 02: 원주 = 지름의 약 3배 */
    case 'circlearea6_circumference_ratio': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#B45309">
            원주(원의 둘레)는 지름의 몇 배?!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          {/* Inscribed hexagon & circumscribed square */}
          <rect x="34" y="48" width="68" height="68" fill="none" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="3 2" />
          <circle cx="68" cy="82" r="34" fill={softBg('#FEF9C3')} stroke="#EA580C" strokeWidth="2.6" />
          <polygon points="68,48 97,65 97,99 68,116 39,99 39,65" fill="none" stroke="#2563EB" strokeWidth="1.6" />

          <g transform="translate(115, 56)" className="font-game" fontSize="11">
            <text x="0" y="12" fill="#2563EB">육각형 둘레 = 지름×3</text>
            <text x="0" y="32" fill="#EA580C" fontSize="12">원주 = 지름 × 3.14…</text>
            <text x="0" y="52" fill="#64748B">정사각형 = 지름×4</text>
          </g>

          <Stickman x={44} y={145} scale={0.85} pose="sunglasses" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#B45309">
            “3배보다 크고 4배보다 작아!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#EA580C">
            바깥 둘레 = 지름의 약 3.14배!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            원주는 지름의 3배와 4배 사이, 딱 3.14배 근처!
          </text>
        </svg>
      );
    }

    /* 03: 원주율 = 원주 ÷ 지름 */
    case 'circlearea6_pi_meaning': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#B45309">
            원주율 = 원주 ÷ 지름 ≈ 3.14!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="64" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>
            <tspan fill="#EA580C">원주</tspan> ÷ <tspan fill="#1D4ED8">지름</tspan> = <tspan fill="#7C3AED">원주율</tspan>
          </text>

          <rect x="34" y="76" width="172" height="44" rx="2" fill={softBg('#FEF08A')} stroke={INK} strokeWidth="2" />
          <text x="120" y="96" textAnchor="middle" className="font-game" fontSize="15" fill="#DC2626">
            3.1415926535…
          </text>
          <text x="120" y="113" textAnchor="middle" className="font-game" fontSize="10" fill="#B45309">
            끝없이 계속되어서 보통 3.14 / 3.1 / 3 으로 어림!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="happy" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            “지름에 대한 원주의 비율이 원주율!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#7C3AED">
            6-1 ‘비율’ 단원 복습까지 한 번에!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            원주 ÷ 지름을 계산하면 언제나 3.14… 일정!
          </text>
        </svg>
      );
    }

    /* 04: [오답 1위] 원의 크기와 원주율 */
    case 'circlearea6_pi_constant_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF1F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            [함정] 큰 원은 원주율도 더 크다? 땡!!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          {/* Small coin circle vs Big wheel circle */}
          <circle cx="52" cy="74" r="14" fill={softBg('#DBEAFE')} stroke={INK} strokeWidth="2" />
          <text x="52" y="106" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            작은 원
          </text>
          <text x="52" y="122" textAnchor="middle" className="font-game" fontSize="11.5" fill="#059669">
            ≈ 3.14
          </text>

          <text x="108" y="80" textAnchor="middle" className="font-game" fontSize="22" fill="#DC2626">
            =
          </text>

          <circle cx="172" cy="74" r="30" fill={softBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <text x="172" y="78" textAnchor="middle" className="font-game" fontSize="11" fill="#B45309">
            큰 원
          </text>
          <text x="172" y="122" textAnchor="middle" className="font-game" fontSize="11.5" fill="#059669">
            똑같이 ≈ 3.14!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="panic" armL={[-13, 10]} armR={[14, 10]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            “지름 커지면 원주도 같이 커져서”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#059669">
            “나눈 값(원주율)은 100% 똑같아!”
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            동전도 지구도 원주율은 변하지 않는 고정 상수!
          </text>
        </svg>
      );
    }

    /* 05: 원주 구하기 = 지름 × 원주율 */
    case 'circlearea6_circumference_formula': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#047857">
            원주(둘레) = 지름 × 원주율!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <rect x="24" y="44" width="192" height="32" rx="2" fill={softBg('#D1FAE5')} stroke="#059669" strokeWidth="2" />
          <text x="120" y="65" textAnchor="middle" className="font-game" fontSize="13.5" fill="#047857">
            원주 = 지름 × 원주율 (반×2×원주율)
          </text>

          <text x="120" y="98" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            예) 반지름 5 cm (원주율 3.14)
          </text>
          <text x="120" y="120" textAnchor="middle" className="font-game" fontSize="13" fill="#2563EB">
            지름 10 × 3.14 = 31.4 cm!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="hero" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            “반지름 줬을 땐 꼭 ×2 해서 지름!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#2563EB">
            지름 × 원주율 딱 한 번이면 끝!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            원주는 길이니까 단위는 cm, m! (제곱 아님!)
          </text>
        </svg>
      );
    }

    /* 06: 원주로 지름·반지름 역추적 */
    case 'circlearea6_find_diameter': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#047857">
            거꾸로 구하기: 지름 = 원주 ÷ 원주율!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="56" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">
            원주가 62.8 cm일 때 (원주율 3.14)
          </text>

          <rect x="26" y="68" width="188" height="28" rx="2" fill={softBg('#FEF9C3')} stroke="#D97706" strokeWidth="1.8" />
          <text x="120" y="87" textAnchor="middle" className="font-game" fontSize="13" fill="#B45309">
            ① 지름 = 62.8 ÷ 3.14 = 20 cm!
          </text>

          <text x="120" y="118" textAnchor="middle" className="font-game" fontSize="12.5" fill="#DC2626">
            ② 반지름 물었으면 ÷2 → 10 cm!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="sunglasses" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            “원주 ÷ 원주율로 나오는 건 지름!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            문제에서 ‘반지름’ 구하랬는지 확인!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            원주 ÷ 원주율 = 지름! 반지름은 거기서 절반(÷2)!
          </text>
        </svg>
      );
    }

    /* 07: [함정] 반원의 둘레 바닥 빼먹기 */
    case 'circlearea6_semicircle_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF1F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            [함정] 반원의 둘레: ‘바닥 지름’ 꼭 더해!!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          {/* Semicircle visual */}
          <path d="M 36 96 A 38 38 0 0 1 112 96" fill={softBg('#DBEAFE')} stroke="#2563EB" strokeWidth="2.8" />
          <line x1="36" y1="96" x2="112" y2="96" stroke="#DC2626" strokeWidth="3.4" />
          <text x="74" y="54" textAnchor="middle" className="font-game" fontSize="10" fill="#2563EB">
            둥근 지붕 (15.7)
          </text>
          <text x="74" y="114" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            + 바닥 지름 10!
          </text>

          <g transform="translate(124, 58)" className="font-game" fontSize="11">
            <text x="0" y="10" fill="#DC2626">15.7만 쓰면 땡 ❌</text>
            <text x="0" y="34" fill="#059669" fontSize="12">15.7 + 10 = 25.7!</text>
            <text x="0" y="56" fontSize="9.8" fill="#475569">(둘레는 닫혀야 해!)</text>
          </g>

          <Stickman x={44} y={145} scale={0.85} pose="crying" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            “아래 직선 지름 +10 안 더해서 틀림ㅠ”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#059669">
            원주÷2 에 꼭 + 지름 해주기!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            반원 둘레 = (지름×원주율÷2) + 지름 !
          </text>
        </svg>
      );
    }

    /* 08: 원 넓이 어림하기 */
    case 'circlearea6_area_estimate': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">
            원 넓이 어림: 안쪽 마름모 &lt; 원 &lt; 바깥 정사각형!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          {/* Nested shapes */}
          <rect x="34" y="48" width="68" height="68" fill={softBg('#FEE2E2')} stroke="#DC2626" strokeWidth="2" />
          <circle cx="68" cy="82" r="34" fill={softBg('#FEF9C3')} stroke="#D97706" strokeWidth="2.2" />
          <polygon points="68,48 102,82 68,116 34,82" fill={softBg('#DBEAFE')} stroke="#2563EB" strokeWidth="2" />
          <line x1="68" y1="82" x2="102" y2="82" stroke={INK} strokeWidth="1.5" strokeDasharray="2 2" />
          <text x="85" y="79" className="font-game" fontSize="9.5" fill={INK}>r</text>

          <g transform="translate(115, 56)" className="font-game" fontSize="11">
            <text x="0" y="12" fill="#2563EB">안 마름모 = 2×r×r</text>
            <text x="0" y="33" fill="#D97706" fontSize="12">원 넓이 ≈ 3.14×r×r</text>
            <text x="0" y="54" fill="#DC2626">바깥 사각 = 4×r×r</text>
          </g>

          <Stickman x={44} y={145} scale={0.85} pose="happy" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            “작은 사각형(r×r) 2개~4개 사이!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            딱 가운데 3.14배 크기네!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E40AF">
            원의 넓이는 반지름×반지름의 약 3.14배!
          </text>
        </svg>
      );
    }

    /* 09: 피자 직사각형 변신 증명 */
    case 'circlearea6_area_rect_proof': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#B45309">
            피자를 한없이 잘라 직사각형으로 변신!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          {/* Left pizza */}
          <circle cx="54" cy="80" r="28" fill={softBg('#FDE047')} stroke={INK} strokeWidth="2" />
          <line x1="26" y1="80" x2="82" y2="80" stroke={INK} strokeWidth="1.4" />
          <line x1="54" y1="52" x2="54" y2="108" stroke={INK} strokeWidth="1.4" />
          <line x1="34" y1="60" x2="74" y2="100" stroke={INK} strokeWidth="1.4" />
          <line x1="74" y1="60" x2="34" y2="100" stroke={INK} strokeWidth="1.4" />

          <path d="M 88 80 L 106 80" stroke="#DC2626" strokeWidth="2.4" />
          <polygon points="103,76 110,80 103,84" fill="#DC2626" />

          {/* Right transformed rectangle */}
          <rect x="116" y="58" width="88" height="36" fill={softBg('#FEF08A')} stroke={INK} strokeWidth="2" />
          <text x="160" y="51" textAnchor="middle" className="font-game" fontSize="10" fill="#2563EB">
            가로 = 원주×1/2 (반×π)
          </text>
          <text x="212" y="80" className="font-game" fontSize="10" fill="#DC2626">
            반
          </text>
          <text x="160" y="114" textAnchor="middle" className="font-game" fontSize="11" fill="#059669">
            넓이 = (반×π) × 반!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="sunglasses" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#B45309">
            “가로는 원주 절반, 세로는 반지름!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#059669">
            그래서 반지름 × 반지름 × 원주율!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            직사각형 가로×세로에서 원 넓이 공식이 탄생했어!
          </text>
        </svg>
      );
    }

    /* 10: 원의 넓이 공식 */
    case 'circlearea6_area_formula': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#047857">
            원의 넓이 = 반지름 × 반지름 × 원주율!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <rect x="22" y="44" width="196" height="32" rx="2" fill={softBg('#D1FAE5')} stroke="#059669" strokeWidth="2" />
          <text x="120" y="65" textAnchor="middle" className="font-game" fontSize="13.5" fill="#047857">
            원 넓이 = 반지름 × 반지름 × 원주율
          </text>

          <text x="120" y="98" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            예) 반지름 10 cm (원주율 3.14)
          </text>
          <text x="120" y="120" textAnchor="middle" className="font-game" fontSize="13.5" fill="#DC2626">
            10 × 10 × 3.14 = 314 cm²!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="hero" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            “반×반×원주율! 지름 말고 반지름!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            단위는 넓이니까 cm² (제곱)!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            반지름을 두 번 곱해야 넓이가 나온다!
          </text>
        </svg>
      );
    }

    /* 11: [대참사] 지름 제곱 & ×2 착각 함정 */
    case 'circlearea6_radius_vs_diam_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF1F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            [함정] 지름 6 cm 원의 넓이! 실수 TOP 2!
          </text>

          <rect x="12" y="34" width="104" height="100" rx="2" fill={softBg('#FEE2E2')} stroke="#EF4444" strokeWidth="2.2" />
          <text x="64" y="52" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            흔한 오답 ❌
          </text>
          <text x="64" y="76" textAnchor="middle" className="font-game" fontSize="11.5" fill="#B91C1C">
            6 × 6 × 3.14 ❌
          </text>
          <text x="64" y="98" textAnchor="middle" className="font-game" fontSize="11.5" fill="#B91C1C">
            3 × 2 × 3.14 ❌
          </text>
          <line x1="20" y1="62" x2="108" y2="108" stroke="#EF4444" strokeWidth="2.6" />
          <text x="64" y="124" textAnchor="middle" className="font-game" fontSize="9.5" fill="#B91C1C">
            지름 제곱·둘레 착각!
          </text>

          <rect x="124" y="34" width="104" height="100" rx="2" fill={softBg('#DCFCE7')} stroke="#059669" strokeWidth="2.2" />
          <text x="176" y="52" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            진짜 정답 ⭕
          </text>
          <text x="176" y="75" textAnchor="middle" className="font-game" fontSize="11.5" fill="#059669">
            반지름 = 3 cm!
          </text>
          <text x="176" y="99" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">
            3 × 3 × 3.14
          </text>
          <text x="176" y="122" textAnchor="middle" className="font-game" fontSize="13" fill="#047857">
            = 28.26 cm²!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="panic" armL={[-13, 10]} armR={[14, 10]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            “3×2는 둘레! 3×3이 넓이!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#059669">
            지름 나오면 무조건 반(÷2) 먼저 자르자!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            지름→반지름 변환 + 같은 수 두 번 곱하기(r×r) 필수!
          </text>
        </svg>
      );
    }

    /* 12: 문제마다 원주율 조건 바뀜 */
    case 'circlearea6_pi_variants': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">
            무조건 3.14? 아니! 문제 끝 원주율 체크!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <g transform="translate(22, 46)" className="font-game" fontSize="12">
            <rect x="0" y="0" width="90" height="34" rx="2" fill={softBg('#FEF9C3')} stroke={INK} strokeWidth="1.6" />
            <text x="45" y="22" textAnchor="middle" fill="#B45309">원주율: 3</text>

            <rect x="106" y="0" width="90" height="34" rx="2" fill={softBg('#DBEAFE')} stroke={INK} strokeWidth="1.6" />
            <text x="151" y="22" textAnchor="middle" fill="#1D4ED8">원주율: 3.1</text>

            <rect x="0" y="42" width="90" height="34" rx="2" fill={softBg('#DCFCE7')} stroke={INK} strokeWidth="1.6" />
            <text x="45" y="64" textAnchor="middle" fill="#047857">원주율: 3.14</text>

            <rect x="106" y="42" width="90" height="34" rx="2" fill={softBg('#EDE9FE')} stroke={INK} strokeWidth="1.6" />
            <text x="151" y="64" textAnchor="middle" fill="#6D28D9">원주율: 3과1/7</text>
          </g>

          <Stickman x={44} y={145} scale={0.85} pose="happy" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">
            “3을 줬는데 3.14 곱하면 억울ㅠ”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#059669">
            문제 괄호 안 숫자에 동그라미 치고 시작!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E40AF">
            문제에서 지정한 원주율을 그대로 대입해야 정답!
          </text>
        </svg>
      );
    }

    /* 13: [스페셜] 도넛 넓이 */
    case 'circlearea6_ring_donut': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#6D28D9">
            [스페셜] 도넛 넓이 = (큰 반² - 작은 반²) × π!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          {/* Donut visual */}
          <circle cx="56" cy="84" r="32" fill={softBg('#DDD6FE')} stroke={INK} strokeWidth="2.2" />
          <circle cx="56" cy="84" r="15" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="56" y="88" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            4
          </text>
          <text x="77" y="64" className="font-game" fontSize="10" fill="#6D28D9">
            6
          </text>

          <g transform="translate(102, 54)" className="font-game" fontSize="11">
            <text x="0" y="12" fill="#475569">큰 원(36×π) - 작은 원(16×π)</text>
            <text x="0" y="34" fill="#6D28D9" fontSize="12">= (36 - 16) × 3.14</text>
            <text x="0" y="56" fill="#DC2626" fontSize="13">= 20 × 3.14 = 62.8!</text>
          </g>

          <Stickman x={44} y={145} scale={0.85} pose="sunglasses" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#6D28D9">
            “3.14를 딱 한 번만 곱하는 꿀팁!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#059669">
            계산량도 줄고 실수도 안 나!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#5B21B6">
            원끼리 더하고 뺄 땐 3.14를 맨 마지막에 한 번만!
          </text>
        </svg>
      );
    }

    /* 14: [도전] 부채꼴 & 꽃잎 넓이 */
    case 'circlearea6_sector_quarter': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#6D28D9">
            [도전] 90° 부채꼴 = 1/4 · 반원 = 1/2!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />

          {/* Quarter circle */}
          <g transform="translate(30, 50)">
            <path d="M 0 58 L 0 4 A 54 54 0 0 1 54 58 Z" fill={softBg('#BAE6FD')} stroke={INK} strokeWidth="2" />
            <text x="20" y="45" textAnchor="middle" className="font-game" fontSize="11" fill="#0369A1">
              원의 1/4
            </text>
            <text x="27" y="74" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
              90° 부채꼴
            </text>
          </g>

          {/* Leaf inside square */}
          <g transform="translate(132, 48)">
            <rect x="0" y="0" width="56" height="56" fill="none" stroke={INK} strokeWidth="1.8" />
            <path d="M 0 56 A 56 56 0 0 1 56 0 A 56 56 0 0 1 0 56 Z" fill={softBg('#FDE68A')} stroke="#EA580C" strokeWidth="2" />
            <text x="28" y="72" textAnchor="middle" className="font-game" fontSize="10" fill="#B45309">
              (4분원 - 삼각형)×2!
            </text>
          </g>

          <Stickman x={44} y={145} scale={0.85} pose="headband" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#6D28D9">
            “피자 4등분 조각 = 원 넓이 ÷ 4!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#EA580C">
            잎사귀는 반쪽씩 잘라 두 배!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#5B21B6">
            부채꼴이 원 전체의 몇 분의 1인지부터 찾아내자!
          </text>
        </svg>
      );
    }

    /* 15: [스페셜] 원주로 넓이 구하기 */
    case 'circlearea6_circum_to_area': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#6D28D9">
            [스페셜] 원주 → 지름 → 반지름 → 넓이 3단계!
          </text>

          <rect x="14" y="34" width="212" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="54" textAnchor="middle" className="font-game" fontSize="11.5" fill="#4338CA">
            문제: 원주가 31.4 cm인 원의 넓이는? (π=3.14)
          </text>

          <g transform="translate(22, 66)" className="font-game" fontSize="11">
            <rect x="0" y="0" width="58" height="44" rx="2" fill={softBg('#DBEAFE')} stroke="#2563EB" strokeWidth="1.6" />
            <text x="29" y="16" textAnchor="middle" fill="#1D4ED8">① 지름</text>
            <text x="29" y="34" textAnchor="middle" fill={INK}>31.4÷3.14=10</text>

            <text x="65" y="26" fill={INK}>→</text>

            <rect x="74" y="0" width="54" height="44" rx="2" fill={softBg('#DCFCE7')} stroke="#059669" strokeWidth="1.6" />
            <text x="101" y="16" textAnchor="middle" fill="#047857">② 반지름</text>
            <text x="101" y="34" textAnchor="middle" fill={INK}>10÷2=5</text>

            <text x="135" y="26" fill={INK}>→</text>

            <rect x="144" y="0" width="54" height="44" rx="2" fill={softBg('#FEF08A')} stroke="#DC2626" strokeWidth="1.8" />
            <text x="171" y="16" textAnchor="middle" fill="#DC2626">③ 넓이</text>
            <text x="171" y="34" textAnchor="middle" fill="#DC2626">5×5×3.14</text>
          </g>
          <text x="120" y="126" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            정답 = 78.5 cm²!
          </text>

          <Stickman x={44} y={145} scale={0.85} pose="sunglasses" armL={[-13, 18]} armR={[15, 4]} />
          <rect x="78" y="148" width="148" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="11" fill="#6D28D9">
            “원주 ÷ π로 지름부터 구해!”
          </text>
          <text x="152" y="179" textAnchor="middle" className="font-game" fontSize="10.5" fill="#059669">
            그다음 ÷2로 반지름 찾아 넓이 컷!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#5B21B6">
            반지름 징검다리만 건너면 원주→넓이 변신 끝!
          </text>
        </svg>
      );
    }

    /* 16: [최종 보스] 정사각형 - 원 */
    case 'circlearea6_boss': {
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
            최종 보스! 원의 넓이 3관문
          </text>

          {/* 3 Gold-shadowed Boss Challenge Podiums */}
          <g transform="translate(46, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              1관문
            </text>
            <text x="-1" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              한변 20cm
            </text>
            <text x="-1" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              정사각 넓이?
            </text>
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              2관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              반지름 10
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="8.6" fill="#2563EB">
              원 넓이(3.14)?
            </text>
          </g>
          <g transform="translate(194, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              3관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="8.6" fill={INK}>
              400 − 314
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              모서리 넓이?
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
            “전체 정사각형 − 꽉 찬 원!”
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

    case 'circlearea6_praise':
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
            6학년 2학기 5단원 완주!!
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
            멋진 도전자, 원주와 넓이 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10.2" fill="#334155">
            6-2 원의 둘레와 넓이 완전 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 원주율 π 챔피언 등극!!
          </text>
        </svg>
      );
    }
  }
};
