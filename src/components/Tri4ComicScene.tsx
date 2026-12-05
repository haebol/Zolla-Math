import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';

interface Tri4ComicSceneProps {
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

export const Tri4ComicScene: React.FC<Tri4ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const softBg = (fullColor: string) => (isInkSaving ? '#FFFFFF' : fullColor);

  switch (sceneType) {
    /* 00: 도감 설명서 */
    case 'tri4_guide': {
      const lightMode = inkMode !== 'full';
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        {
          color: "#2563EB",
          tag: "기본",
          rank: "★ N",
          desc: "삼각형분류기초 (4장)"
        },
        {
          color: "#059669",
          tag: "필살",
          rank: "★★ R",
          desc: "각도계산·종이접 (3장)"
        },
        {
          color: "#D97706",
          tag: "핵심",
          rank: "★★★ SR",
          desc: "두밑각·정삼60° (2장)"
        },
        {
          color: "#EA580C",
          tag: "함정·도전",
          rank: "★★★ SR",
          desc: "삼각막대·둔각 (6장)"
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
            순서: 이등변·정삼각 → 예·직·둔각 → 완주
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

    case 'tri4_prereq_angle_180': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#DBEAFE')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">
            세 각 합 = 180° &amp; 예·직·둔각!
          </text>

          <rect x="14" y="45" width="212" height="86" rx="2" fill={INK} />
          <rect x="11" y="42" width="212" height="86" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <polygon points="117,52 58,108 176,108" fill={softBg('#DBEAFE')} stroke="#1D4ED8" strokeWidth="2.2" />
          <text x="117" y="75" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            ○°
          </text>
          <text x="82" y="102" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            △°
          </text>
          <text x="152" y="102" textAnchor="middle" className="font-game" fontSize="11" fill="#EA580C">
            □°
          </text>
          <text x="117" y="124" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            ○ + △ + □ = <tspan fill="#1D4ED8">180°</tspan> !!
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="sunglasses" armL={[-13, 18]} armR={[16, 10]} />
          <rect x="86" y="142" width="142" height="40" rx="2" fill={softBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <text x="157" y="159" textAnchor="middle" className="font-game" fontSize="10.8" fill="#B45309">
            예각(&lt;90°) · 직각(=90°)
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.8" fill="#DC2626">
            둔각(90° 초과 ~ 180° 미만)!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E40AF">
            4-1 각도 실력이 그대로 삼각형 무기가 돼!
          </text>
        </svg>
      );
    }

    /* 02: 이등변삼각형 정의 */
    case 'tri4_isosceles_def': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#DBEAFE')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">
            이등변삼각형 — 두 변 길이가 같다!
          </text>

          <rect x="15" y="45" width="210" height="90" rx="2" fill={INK} />
          <rect x="12" y="42" width="210" height="90" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />

          <polygon points="117,52 72,118 162,118" fill={softBg('#DBEAFE')} stroke={INK} strokeWidth="2" />
          <line x1="117" y1="52" x2="72" y2="118" stroke="#DC2626" strokeWidth="3.2" />
          <line x1="117" y1="52" x2="162" y2="118" stroke="#DC2626" strokeWidth="3.2" />
          <text x="80" y="84" className="font-game" fontSize="11.5" fill="#DC2626">
            5cm
          </text>
          <text x="145" y="84" className="font-game" fontSize="11.5" fill="#DC2626">
            5cm
          </text>
          <text x="117" y="130" textAnchor="middle" className="font-game" fontSize="11" fill="#475569">
            4cm
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="happy" armL={[-13, 18]} armR={[16, 10]} />
          <rect x="86" y="144" width="142" height="38" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">
            이(2) + 등(같을) + 변!
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            눕혀 있어도 두 변 같으면 ⭕!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E40AF">
            모양이 돌아가 있어도 두 변 길이가 같으면 이등변!
          </text>
        </svg>
      );
    }

    /* 03: 이등변삼각형 두 밑각 같음 */
    case 'tri4_isosceles_angles': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#FEF08A')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#B45309">
            같은 두 변 아래 두 각 크기가 같다!!
          </text>

          <rect x="15" y="45" width="210" height="90" rx="2" fill={INK} />
          <rect x="12" y="42" width="210" height="90" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />

          <polygon points="117,50 66,118 168,118" fill={softBg('#FEF3C7')} stroke={INK} strokeWidth="2.2" />
          <line x1="117" y1="50" x2="117" y2="118" stroke="#94A3B8" strokeWidth="1.6" strokeDasharray="3 2" />
          {/* Equal base angle arcs */}
          <path d="M 80 118 A 14 14 0 0 0 75 106" fill="none" stroke="#1D4ED8" strokeWidth="2.5" />
          <path d="M 154 118 A 14 14 0 0 1 159 106" fill="none" stroke="#1D4ED8" strokeWidth="2.5" />
          <text x="90" y="113" className="font-game" fontSize="12" fill="#1D4ED8">
            70°
          </text>
          <text x="128" y="113" className="font-game" fontSize="12" fill="#1D4ED8">
            70°
          </text>
          <text x="117" y="72" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            반 접으면 딱!
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="hero" armL={[-13, 18]} armR={[16, 10]} />
          <rect x="86" y="144" width="142" height="38" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="10.8" fill="#B45309">
            같은 변 두 개 맞은편 각은
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.8" fill="#1D4ED8">
            데칼코마니처럼 똑같아!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            두 변이 같으면 마주 보는 두 각도 자동으로 같아!
          </text>
        </svg>
      );
    }

    /* 04: 이등변삼각형 각도 구하기 */
    case 'tri4_isosceles_find_angle': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#D1FAE5')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#065F46">
            [필살] 꼭지각 ↔ 밑각 1초 계산!
          </text>

          <rect x="12" y="45" width="102" height="90" rx="2" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2.2" />
          <text x="63" y="61" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            ① 꼭지각 40°일 때
          </text>
          <polygon points="63,68 41,106 85,106" fill={softBg('#DBEAFE')} stroke={INK} strokeWidth="1.8" />
          <text x="63" y="84" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">
            40°
          </text>
          <text x="63" y="123" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            (180-40)÷2 = 70°
          </text>

          <rect x="126" y="45" width="102" height="90" rx="2" fill="#FFFFFF" stroke="#059669" strokeWidth="2.2" />
          <text x="177" y="61" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            ② 밑각 70°일 때
          </text>
          <polygon points="177,68 155,106 199,106" fill={softBg('#D1FAE5')} stroke={INK} strokeWidth="1.8" />
          <text x="165" y="102" className="font-game" fontSize="9" fill="#1D4ED8">
            70°
          </text>
          <text x="177" y="123" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            180-(70×2) = 40°
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="sunglasses" armL={[-13, 18]} armR={[16, 10]} />
          <rect x="86" y="144" width="142" height="38" rx="2" fill={softBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="10.8" fill="#B45309">
            같은 각이 어딘지부터 찾고
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            180° 에서 빼고 나누면 끝!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            한 각만 주어져도 세 각을 전부 알 수 있다!
          </text>
        </svg>
      );
    }

    /* 05: 정삼각형 */
    case 'tri4_equilateral': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#FEF08A')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#B45309">
            정삼각형 = 세 변 같음 + 무조건 60°!
          </text>

          <rect x="15" y="45" width="210" height="90" rx="2" fill={INK} />
          <rect x="12" y="42" width="210" height="90" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />

          <polygon points="117,50 76,120 158,120" fill={softBg('#FEF3C7')} stroke="#D97706" strokeWidth="2.6" />
          <text x="117" y="75" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            60°
          </text>
          <text x="92" y="113" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            60°
          </text>
          <text x="142" y="113" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            60°
          </text>
          <text x="86" y="84" className="font-game" fontSize="10.5" fill="#047857">
            6cm
          </text>
          <text x="140" y="84" className="font-game" fontSize="10.5" fill="#047857">
            6cm
          </text>
          <text x="117" y="131" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            6cm
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="happy" armL={[-13, 18]} armR={[16, 10]} />
          <rect x="86" y="144" width="142" height="38" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="10.8" fill="#DC2626">
            180° ÷ 3 = 무조건 60°!
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            커져도 작아져도 한 각 60°!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
            세 변이 같으면 각도도 자동으로 60°-60°-60°!
          </text>
        </svg>
      );
    }

    /* 06: 정삼각형은 이등변삼각형 포함 함정 */
    case 'tri4_equi_is_isosceles_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#FEE2E2')} stroke="#DC2626" strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            [OX 함정] 정삼각형은 이등변삼각형 ⭕!
          </text>

          <rect x="14" y="44" width="212" height="44" rx="2" fill="#FFFFFF" stroke="#059669" strokeWidth="2.2" />
          <text x="120" y="62" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">
            ⭕ 정삼각형 → 이등변삼각형 (참!)
          </text>
          <text x="120" y="79" textAnchor="middle" className="font-game" fontSize="10.5" fill="#475569">
            (세 변이 같으면 그중 두 변도 같으니까 ⭕!)
          </text>

          <rect x="14" y="95" width="212" height="44" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.2" />
          <text x="120" y="113" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            ❌ 이등변삼각형 → 정삼각형 (거짓!)
          </text>
          <text x="120" y="130" textAnchor="middle" className="font-game" fontSize="10.5" fill="#475569">
            (5cm, 5cm, 4cm 처럼 세 변 다 같진 않아!)
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="panic" armL={[-13, 18]} armR={[14, 14]} />
          <rect x="86" y="146" width="142" height="36" rx="2" fill={softBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <text x="157" y="162" textAnchor="middle" className="font-game" fontSize="10.8" fill="#B45309">
            이등변삼각형 큰 집 안에
          </text>
          <text x="157" y="177" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            정삼각형 작은 방이 쏙!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            정삼각형이 이등변삼각형의 특별한 대장이야!
          </text>
        </svg>
      );
    }

    /* 07: 예각삼각형 */
    case 'tri4_acute_triangle': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#DBEAFE')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">
            예각삼각형 — 세 각이 ‘모두’ 90° 미만!
          </text>

          <rect x="15" y="45" width="210" height="90" rx="2" fill={INK} />
          <rect x="12" y="42" width="210" height="90" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <polygon points="105,52 56,118 178,118" fill={softBg('#DBEAFE')} stroke="#1D4ED8" strokeWidth="2.2" />
          <text x="108" y="76" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">
            65°
          </text>
          <text x="79" y="112" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">
            55°
          </text>
          <text x="148" y="112" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">
            60°
          </text>
          <text x="117" y="130" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            모두 90°보다 작다! 합격 ⭕!
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="sunglasses" armL={[-13, 18]} armR={[16, 10]} />
          <rect x="86" y="144" width="142" height="38" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="10.8" fill="#1D4ED8">
            가장 큰 각(65°)만 확인해도
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            90°보다 작으면 예각삼각형!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E40AF">
            세 각이 전부 뾰족한 예각이어야 예각삼각형!
          </text>
        </svg>
      );
    }

    /* 08: 직각삼각형 & 둔각삼각형 */
    case 'tri4_right_obtuse_triangle': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#DBEAFE')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">
            직각△ &amp; 둔각△ — 대장 각 1개만 찾아!
          </text>

          <rect x="12" y="45" width="102" height="90" rx="2" fill="#FFFFFF" stroke="#059669" strokeWidth="2.2" />
          <polygon points="34,58 34,110 92,110" fill={softBg('#D1FAE5')} stroke="#047857" strokeWidth="2" />
          <polyline points="34,98 46,98 46,110" fill="none" stroke="#DC2626" strokeWidth="2" />
          <text x="63" y="128" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            직각 1개 → 직각△
          </text>

          <rect x="126" y="45" width="102" height="90" rx="2" fill="#FFFFFF" stroke="#EA580C" strokeWidth="2.2" />
          <polygon points="142,60 166,110 214,110" fill={softBg('#FFEDD5')} stroke="#EA580C" strokeWidth="2" />
          <text x="172" y="102" className="font-game" fontSize="10" fill="#DC2626">
            120°
          </text>
          <text x="177" y="128" textAnchor="middle" className="font-game" fontSize="10.5" fill="#EA580C">
            둔각 1개 → 둔각△
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="happy" armL={[-13, 18]} armR={[16, 10]} />
          <rect x="86" y="144" width="142" height="38" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            나머지 2각이 예각이어도
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.8" fill="#EA580C">
            직각·둔각 1개면 이름 확정!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E40AF">
            가장 큰 각 하나만 보면 삼각형 종류가 1초 컷!
          </text>
        </svg>
      );
    }

    /* 09: 예각 2개 함정 */
    case 'tri4_one_acute_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#FEE2E2')} stroke="#DC2626" strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            [대참사 함정] 예각 2개 있다고 예각△ ❌!
          </text>

          <rect x="14" y="45" width="212" height="88" rx="2" fill={INK} />
          <rect x="11" y="42" width="212" height="88" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.2" />
          <polygon points="38,112 108,82 204,112" fill={softBg('#FEE2E2')} stroke={INK} strokeWidth="2" />
          <text x="64" y="109" className="font-game" fontSize="10" fill="#1D4ED8">
            30°
          </text>
          <text x="166" y="109" className="font-game" fontSize="10" fill="#1D4ED8">
            40°
          </text>
          <text x="108" y="96" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            110°(둔각!)
          </text>
          <text x="117" y="126" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            예각 2개지만 마지막 각 110° → 둔각삼각형!
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="crying" armL={[-13, 18]} armR={[14, 14]} />
          <rect x="86" y="144" width="142" height="38" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="10.8" fill="#DC2626">
            직각△·둔각△에도 예각은
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            언제나 2개씩 들어 있어!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            나머지 한 각까지 180°에서 꼭 계산해 보고 고르자!
          </text>
        </svg>
      );
    }

    /* 10: 둔각 2개 불가능 함정 */
    case 'tri4_two_obtuse_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#FEE2E2')} stroke="#DC2626" strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            [함정] 둔각 2개·직각 2개 삼각형은 ❌!
          </text>

          <rect x="14" y="45" width="212" height="88" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.2" />
          {/* Open non-closing shape */}
          <polyline points="56,56 76,112 158,112 182,56" fill="none" stroke="#DC2626" strokeWidth="2.8" />
          <text x="86" y="106" className="font-game" fontSize="10.5" fill="#DC2626">
            100°
          </text>
          <text x="130" y="106" className="font-game" fontSize="10.5" fill="#DC2626">
            100°
          </text>
          <text x="119" y="74" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            위에서 절대 안 만남 ❌!
          </text>
          <text x="119" y="126" textAnchor="middle" className="font-game" fontSize="11" fill="#475569">
            100° + 100° = 200° &gt; 180° (폭발!)
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="panic" armL={[-13, 18]} armR={[14, 14]} />
          <rect x="86" y="144" width="142" height="38" rx="2" fill={softBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="10.8" fill="#B45309">
            90°+90° = 180° (세번째 각 0°!)
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            직각·둔각은 최대 1개뿐!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            삼각형 세 각 합 180° 때문에 둔각은 1개만 가능!
          </text>
        </svg>
      );
    }

    /* 11: 3x3 교집합 분류표 */
    case 'tri4_classify_matrix': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#D1FAE5')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#065F46">
            변 기준 × 각 기준 합체 분류표!!
          </text>

          <rect x="12" y="43" width="216" height="106" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <line x1="12" y1="67" x2="228" y2="67" stroke={INK} strokeWidth="1.8" />
          <line x1="12" y1="95" x2="228" y2="95" stroke={INK} strokeWidth="1.2" />
          <line x1="12" y1="122" x2="228" y2="122" stroke={INK} strokeWidth="1.2" />
          <line x1="82" y1="43" x2="82" y2="149" stroke={INK} strokeWidth="1.6" />
          <line x1="130" y1="43" x2="130" y2="149" stroke={INK} strokeWidth="1.2" />
          <line x1="179" y1="43" x2="179" y2="149" stroke={INK} strokeWidth="1.2" />

          <text x="47" y="59" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            변 \ 각
          </text>
          <text x="106" y="59" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
            예각△
          </text>
          <text x="154" y="59" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">
            직각△
          </text>
          <text x="203" y="59" textAnchor="middle" className="font-game" fontSize="10" fill="#EA580C">
            둔각△
          </text>

          <text x="47" y="85" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            세 변 다름
          </text>
          <text x="106" y="86" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            ⭕
          </text>
          <text x="154" y="86" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            ⭕
          </text>
          <text x="203" y="86" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            ⭕
          </text>

          <text x="47" y="112" textAnchor="middle" className="font-game" fontSize="9.8" fill="#1D4ED8">
            이등변△
          </text>
          <text x="106" y="113" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            ⭕
          </text>
          <text x="154" y="113" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            ⭕(45°)
          </text>
          <text x="203" y="113" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            ⭕(120°)
          </text>

          <text x="47" y="139" textAnchor="middle" className="font-game" fontSize="9.8" fill="#D97706">
            정삼각형
          </text>
          <text x="106" y="140" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            ⭕(60°)
          </text>
          <text x="154" y="140" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            ❌
          </text>
          <text x="203" y="140" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            ❌
          </text>

          <Stickman x={48} y={148} scale={0.82} pose="hero" armL={[-12, 16]} armR={[14, 10]} />
          <rect x="86" y="156" width="142" height="28" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="157" y="174" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            이등변은 셋 다 됨! 정삼만 예각 전용!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            직각이등변삼각형(45°-45°-90°)은 단골 출제!
          </text>
        </svg>
      );
    }

    /* 12: 둔각/직각 정삼각형 불가 함정 */
    case 'tri4_impossible_combo_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#FEE2E2')} stroke="#DC2626" strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            [함정] 직각 정삼각형·둔각 정삼각형 ❌!
          </text>

          <rect x="14" y="45" width="212" height="88" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.2" />
          <text x="120" y="68" textAnchor="middle" className="font-game" fontSize="13.5" fill="#DC2626">
            정삼각형 = 무조건 60°·60°·60°!
          </text>
          <text x="120" y="94" textAnchor="middle" className="font-game" fontSize="12.5" fill="#475569">
            90° 들어갈 자리 ❌ · 90° 초과 자리 ❌
          </text>
          <text x="120" y="118" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">
            오직 ‘예각삼각형’ 딱 1개만 가능 ⭕!
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="crying" armL={[-13, 18]} armR={[14, 14]} />
          <rect x="86" y="144" width="142" height="38" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="10.8" fill="#DC2626">
            “정삼각형 그리려는데 90°”
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            문제 나오면 무조건 ‘불가능’!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">
            정삼각형은 세 각이 모두 60°로 고정되어 있다!
          </text>
        </svg>
      );
    }

    /* 13: 종이 접기 이등변삼각형 */
    case 'tri4_fold_ribbon_isosceles': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#D1FAE5')} stroke={INK} strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#065F46">
            종이 띠 접으면 숨은 이등변삼각형 등장!
          </text>

          <rect x="14" y="45" width="212" height="88" rx="2" fill={INK} />
          <rect x="11" y="42" width="212" height="88" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />

          {/* Ribbon strip */}
          <rect x="24" y="64" width="186" height="44" fill={softBg('#DBEAFE')} stroke="#1D4ED8" strokeWidth="1.8" />
          {/* Folded isosceles triangle */}
          <polygon points="84,64 148,64 116,108" fill={softBg('#FEF3C7')} stroke="#DC2626" strokeWidth="2.4" />
          <text x="101" y="77" className="font-game" fontSize="10" fill="#DC2626">
            65°
          </text>
          <text x="122" y="77" className="font-game" fontSize="10" fill="#DC2626">
            65°
          </text>
          <text x="116" y="102" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">
            50°
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="sunglasses" armL={[-13, 18]} armR={[16, 10]} />
          <rect x="86" y="144" width="142" height="38" rx="2" fill={softBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="10.8" fill="#B45309">
            접은 각 = 겹친 각 (같음!)
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.8" fill="#DC2626">
            두 각 같아져 이등변삼각형!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            접힌 선에서 같은 각 2개를 먼저 표시해 보자!
          </text>
        </svg>
      );
    }

    /* 14: 둘레와 한 변 역산 도전 */
    case 'tri4_perimeter_diff': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#EDE9FE')} stroke="#7C3AED" strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="12" fill="#5B21B6">
            [도전] 둘레 24cm 로 한 변 길이 찾기!
          </text>

          <rect x="12" y="45" width="102" height="88" rx="2" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2.2" />
          <text x="63" y="62" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            이등변 (밑변 6cm)
          </text>
          <text x="63" y="85" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            (24 − 6) ÷ 2
          </text>
          <text x="63" y="112" textAnchor="middle" className="font-game" fontSize="16" fill="#047857">
            = 9 cm
          </text>

          <rect x="126" y="45" width="102" height="88" rx="2" fill="#FFFFFF" stroke="#D97706" strokeWidth="2.2" />
          <text x="177" y="62" textAnchor="middle" className="font-game" fontSize="10.5" fill="#B45309">
            정삼각형 (세변 =)
          </text>
          <text x="177" y="85" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            24 ÷ 3
          </text>
          <text x="177" y="112" textAnchor="middle" className="font-game" fontSize="16" fill="#D97706">
            = 8 cm
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="happy" armL={[-13, 18]} armR={[16, 10]} />
          <rect x="86" y="144" width="142" height="38" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="10.8" fill="#5B21B6">
            이등변은 같은 2변 ÷2,
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            정삼각형은 세 변 같으니 ÷3!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#5B21B6">
            같은 변이 몇 개인지 먼저 세면 둘레 역산 끝!
          </text>
        </svg>
      );
    }

    /* 15: 삼각형 세 변 조건 도전 */
    case 'tri4_triangle_cond_exist': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.4" />

          <rect x="13" y="11" width="218" height="26" rx="2" fill={INK} />
          <rect x="10" y="8" width="218" height="26" rx="2" fill={softBg('#EDE9FE')} stroke="#7C3AED" strokeWidth="2.2" />
          <text x="119" y="26" textAnchor="middle" className="font-game" fontSize="11.8" fill="#5B21B6">
            [도전] 막대 3개로 삼각형 만들기 조건!
          </text>

          <rect x="14" y="45" width="212" height="88" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          {/* Failed short sticks */}
          <line x1="35" y1="90" x2="205" y2="90" stroke={INK} strokeWidth="3.5" />
          <text x="120" y="106" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            가장 긴 변 9cm
          </text>
          <line x1="35" y1="86" x2="88" y2="70" stroke="#1D4ED8" strokeWidth="3" />
          <line x1="205" y1="86" x2="128" y2="66" stroke="#047857" strokeWidth="3" />
          <text x="62" y="64" className="font-game" fontSize="10" fill="#1D4ED8">
            3cm
          </text>
          <text x="172" y="64" className="font-game" fontSize="10" fill="#047857">
            5cm
          </text>
          <text x="120" y="124" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            3 + 5 = 8 ≤ 9 → 지붕 안 만나 ❌!
          </text>

          <Stickman x={48} y={145} scale={0.86} pose="panic" armL={[-13, 18]} armR={[14, 14]} />
          <rect x="86" y="144" width="142" height="38" rx="2" fill={softBg('#ECFDF5')} stroke="#059669" strokeWidth="2" />
          <text x="157" y="160" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            필수 조건!!
          </text>
          <text x="157" y="176" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            가장 긴 변 &lt; 나머지 두 변 합!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#5B21B6">
            짧은 둘 합이 제일 긴 변보다 꼭 길어야 ⭕!
          </text>
        </svg>
      );
    }

    /* 16: 최종 보스 */
    case 'tri4_boss': {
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
            최종 보스! 이등변△ 3관문
          </text>

          {/* 3 Gold-shadowed Boss Challenge Podiums */}
          <g transform="translate(46, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              1관문
            </text>
            <text x="-1" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              왼쪽 밑각25°
            </text>
            <text x="-1" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              꼭지각은?
            </text>
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              2관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="8.6" fill={INK}>
              180°−130°
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              옆 밑각?
            </text>
          </g>
          <g transform="translate(194, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              3관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              밑각 50°둘
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              최종 각?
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
            “두 밑각 같음 &amp; 일직선 180°!”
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

    case 'tri4_praise':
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
            4학년 2학기 2단원 완주!!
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
            멋진 도전자, 삼각형 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10.2" fill="#334155">
            4-2 삼각형 개념 포카 완전 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 삼각형 챔피언 등극!!
          </text>
        </svg>
      );
    }
  }
};
