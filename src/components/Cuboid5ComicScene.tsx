import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';

interface Cuboid5ComicSceneProps {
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

export const Cuboid5ComicScene: React.FC<Cuboid5ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const softBg = (fullColor: string) => (isInkSaving ? '#FFFFFF' : fullColor);

  switch (sceneType) {
    /* 00: 도감 설명서 */
    case 'cuboid5_guide': {
      const lightMode = inkMode !== 'full';
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        {
          color: "#2563EB",
          tag: "기본",
          rank: "★ N",
          desc: "직육·정육면기초 (3장)"
        },
        {
          color: "#059669",
          tag: "필살",
          rank: "★★ R",
          desc: "겨냥도·전개도 (4장)"
        },
        {
          color: "#D97706",
          tag: "핵심",
          rank: "★★★ SR",
          desc: "수직4·평행3쌍 (2장)"
        },
        {
          color: "#EA580C",
          tag: "함정·도전",
          rank: "★★★ SR",
          desc: "겹침·모서리합 (6장)"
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
            순서: 면·모·꼭 → 겨냥도 → 전개도·완주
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

    case 'cuboid5_prereq_rect_sq': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            [선수학습] 직사각형 vs 정사각형!
          </text>

          <rect x="14" y="34" width="100" height="114" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="64" y="52" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">직사각형</text>
          <rect x="30" y="66" width="68" height="42" fill="#DBEAFE" stroke={INK} strokeWidth="2" />
          <rect x="30" y="66" width="7" height="7" fill="none" stroke="#EF4444" strokeWidth="1.4" />
          <text x="64" y="130" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>네 각 모두 직각!</text>

          <rect x="126" y="34" width="100" height="114" rx="2" fill="#ECFDF5" stroke="#047857" strokeWidth="2.2" />
          <text x="176" y="52" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">정사각형</text>
          <rect x="152" y="64" width="48" height="48" fill="#A7F3D0" stroke={INK} strokeWidth="2" />
          <text x="176" y="130" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">4각 직각 + 4변 같다!</text>

          <rect x="14" y="160" width="212" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="182" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            직사각형 6장 조립 → 직육면체!
          </text>
          <text x="120" y="200" textAnchor="middle" className="font-game" fontSize="10.2" fill="#047857">
            정사각형 6장 조립 → 정육면체!
          </text>
        </svg>
      );
    }

    /* 02: 직육면체 뜻과 6·12·8 */
    case 'cuboid5_cuboid_def': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">
            직육면체: 면 6 · 모서리 12 · 꼭짓점 8!
          </text>

          <g transform="translate(104, 102)">
            <polygon points="-46,-22 24,-22 46,-40 -24,-40" fill="#93C5FD" stroke={INK} strokeWidth="2.2" />
            <rect x="-46" y="-22" width="70" height="48" fill="#DBEAFE" stroke={INK} strokeWidth="2.2" />
            <polygon points="24,-22 46,-40 46,8 24,26" fill="#60A5FA" stroke={INK} strokeWidth="2.2" />
            <line x1="-24" y1="-40" x2="-24" y2="8" stroke={INK} strokeWidth="1.5" strokeDasharray="3 2" />
            <line x1="-46" y1="26" x2="-24" y2="8" stroke={INK} strokeWidth="1.5" strokeDasharray="3 2" />
            <line x1="-24" y1="8" x2="46" y2="8" stroke={INK} strokeWidth="1.5" strokeDasharray="3 2" />
            <circle cx="24" cy="-22" r="4" fill="#EF4444" stroke={INK} strokeWidth="1.4" />
          </g>

          <text x="184" y="66" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">← 꼭짓점 (8개)</text>
          <text x="184" y="98" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">← 면 (6개)</text>
          <text x="184" y="130" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">← 모서리 (12개)</text>

          <rect x="14" y="158" width="212" height="54" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="180" textAnchor="middle" className="font-game" fontSize="10.8" fill={INK}>
            직사각형 6개로 둘러싸인 상자 모양!
          </text>
          <text x="120" y="200" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            면 6개 · 모서리 12개 · 꼭짓점 8개 암기!
          </text>
        </svg>
      );
    }

    /* 03: 정육면체 뜻 */
    case 'cuboid5_cube_def': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.8" fill="#1D4ED8">
            정육면체 = 똑같은 정사각형 6개!
          </text>

          <g transform="translate(96, 102)">
            <polygon points="-32,-26 24,-26 42,-42 -14,-42" fill="#6EE7B7" stroke={INK} strokeWidth="2.2" />
            <rect x="-32" y="-26" width="56" height="56" fill="#A7F3D0" stroke={INK} strokeWidth="2.2" />
            <polygon points="24,-26 42,-42 42,14 24,30" fill="#34D399" stroke={INK} strokeWidth="2.2" />
            <text x="-4" y="6" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>합동!</text>
          </g>

          <rect x="150" y="56" width="76" height="82" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="188" y="76" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">6개 면</text>
          <text x="188" y="93" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>모두 합동</text>
          <text x="188" y="114" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">12 모서리</text>
          <text x="188" y="130" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>길이 같다!</text>

          <rect x="14" y="158" width="212" height="54" rx="2" fill="#FEF08A" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="180" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            한 모서리가 5cm면 12개 모서리 전부 5cm!
          </text>
          <text x="120" y="200" textAnchor="middle" className="font-game" fontSize="10" fill="#B45309">
            면 6 · 모서리 12 · 꼭짓점 8은 직육면체와 같아!
          </text>
        </svg>
      );
    }

    /* 04: 포함관계 O/X 함정 */
    case 'cuboid5_cube_vs_cuboid_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF7ED')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#C2410C">
            주의! 직육면체 vs 정육면체 O/X 함정!
          </text>

          {/* 벤다이어그램 느낌 */}
          <rect x="24" y="34" width="192" height="72" rx="8" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2.2" />
          <text x="72" y="64" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">직육면체</text>
          <text x="72" y="82" textAnchor="middle" className="font-game" fontSize="9.2" fill="#475569">(큰 형님!)</text>
          <rect x="126" y="44" width="78" height="52" rx="6" fill="#A7F3D0" stroke="#047857" strokeWidth="2" />
          <text x="165" y="68" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">정육면체</text>
          <text x="165" y="84" textAnchor="middle" className="font-game" fontSize="8.8" fill="#047857">(특별 동생)</text>

          <rect x="14" y="116" width="212" height="44" rx="2" fill="#DCFCE7" stroke="#047857" strokeWidth="2" />
          <text x="120" y="143" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            “정육면체는 직육면체이다” → ( O )
          </text>

          <rect x="14" y="168" width="212" height="44" rx="2" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
          <text x="120" y="195" textAnchor="middle" className="font-game" fontSize="10.8" fill="#DC2626">
            “직육면체는 정육면체이다” → ( ✕ )
          </text>
        </svg>
      );
    }

    /* 05: 평행·합동인 3쌍 */
    case 'cuboid5_parallel_faces': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF3C7')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.8" fill="#B45309">
            ★핵심★ 평행하고 합동인 마주 보는 면 3쌍!
          </text>

          <g transform="translate(80, 98)">
            <polygon points="-36,-22 24,-22 44,-38 -16,-38" fill="#FDE047" stroke={INK} strokeWidth="2.2" />
            <rect x="-36" y="-22" width="60" height="46" fill="#93C5FD" stroke={INK} strokeWidth="2.2" />
            <polygon points="24,-22 44,-38 44,8 24,24" fill="#FCA5A5" stroke={INK} strokeWidth="2.2" />
          </g>

          <rect x="136" y="42" width="90" height="106" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="181" y="64" textAnchor="middle" className="font-game" fontSize="10.2" fill="#B45309">① 윗면 ↔ 아랫면</text>
          <text x="181" y="92" textAnchor="middle" className="font-game" fontSize="10.2" fill="#1D4ED8">② 앞면 ↔ 뒷면</text>
          <text x="181" y="120" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">③ 왼면 ↔ 오른면</text>
          <text x="181" y="139" textAnchor="middle" className="font-game" fontSize="9.2" fill="#047857">(총 3쌍 합동!)</text>

          <rect x="14" y="160" width="212" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="182" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            마주 보는 두 면 = 절대 안 만나고(평행) 크기 같아(합동)!
          </text>
          <text x="120" y="200" textAnchor="middle" className="font-game" fontSize="10" fill="#B45309">
            어떤 면이든 짝꿍 평행면은 딱 1개뿐!
          </text>
        </svg>
      );
    }

    /* 06: 수직인 면 4개 & 모서리 */
    case 'cuboid5_perp_faces': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            한 면에 수직인 면 = 4개! (네 옆면)
          </text>

          <g transform="translate(120, 86)">
            <polygon points="-44,18 20,18 42,2 -22,2" fill="#34D399" stroke={INK} strokeWidth="2.2" />
            <rect x="-44" y="-28" width="64" height="46" fill="#A7F3D0" fillOpacity="0.65" stroke={INK} strokeWidth="2" />
            <polygon points="20,-28 42,-44 42,2 20,18" fill="#6EE7B7" fillOpacity="0.65" stroke={INK} strokeWidth="2" />
            <text x="-12" y="14" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>기준(밑면)</text>
          </g>

          <rect x="14" y="122" width="212" height="88" rx="2" fill="#FFFFFF" stroke="#047857" strokeWidth="2.2" />
          <text x="120" y="144" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            ① 한 면에 수직(⊥)으로 만나는 면 = 4개!
          </text>
          <text x="120" y="166" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
            ② 한 모서리와 평행한 모서리 = 3개
          </text>
          <text x="120" y="188" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
            ③ 한 모서리와 수직으로 만나는 모서리 = 4개!
          </text>
        </svg>
      );
    }

    /* 07: 겨냥도 실선/점선 */
    case 'cuboid5_sketch_solid_dash': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            겨냥도 규칙: 보이는 9 실선 + 숨은 3 점선!
          </text>

          <rect x="14" y="34" width="212" height="114" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <g transform="translate(88, 92)">
            <polygon points="-42,-20 22,-20 44,-36 -20,-36" fill="#DCFCE7" stroke={INK} strokeWidth="2.4" />
            <rect x="-42" y="-20" width="64" height="44" fill="#ECFDF5" stroke={INK} strokeWidth="2.4" />
            <polygon points="22,-20 44,-36 44,8 22,24" fill="#BBF7D0" stroke={INK} strokeWidth="2.4" />
            {/* 숨은 모서리 3개 빨간 점선 */}
            <line x1="-20" y1="-36" x2="-20" y2="8" stroke="#EF4444" strokeWidth="2.4" strokeDasharray="4 3" />
            <line x1="-42" y1="24" x2="-20" y2="8" stroke="#EF4444" strokeWidth="2.4" strokeDasharray="4 3" />
            <line x1="-20" y1="8" x2="44" y2="8" stroke="#EF4444" strokeWidth="2.4" strokeDasharray="4 3" />
            <circle cx="-20" cy="8" r="3.5" fill="#EF4444" />
          </g>
          <text x="182" y="76" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>실선: 9개</text>
          <text x="182" y="96" textAnchor="middle" className="font-game" fontSize="10" fill="#EF4444">점선: 3개</text>
          <text x="182" y="116" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">(합 12개!)</text>

          <rect x="14" y="158" width="212" height="52" rx="2" fill="#FEF08A" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="180" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            앞에 보이는 9개 모서리 = 굵은 실선(―)
          </text>
          <text x="120" y="198" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            뒤로 가려 안 보이는 3개 모서리 = 점선(--)!
          </text>
        </svg>
      );
    }

    /* 08: 겨냥도 개수·점선 함정 */
    case 'cuboid5_sketch_count_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF7ED')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.2" fill="#C2410C">
            주의! 안 보이는 점선 모서리 빼먹기 ✕!
          </text>

          <rect x="14" y="36" width="100" height="174" rx="2" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
          <text x="64" y="56" textAnchor="middle" className="font-game" fontSize="10.8" fill="#DC2626">실수 (✕)</text>
          <g transform="translate(64, 102)">
            <polygon points="-24,-12 12,-12 24,-22 -12,-22" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
            <rect x="-24" y="-12" width="36" height="28" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
            <polygon points="12,-12 24,-22 24,6 12,16" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
            {/* 잘못 실선 */}
            <line x1="-12" y1="-22" x2="-12" y2="6" stroke="#DC2626" strokeWidth="1.8" />
          </g>
          <text x="64" y="148" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">뒤가 실선 / 점선 누락!</text>
          <Stickman x={64} y={178} scale={0.5} pose="panic" />

          <rect x="126" y="36" width="100" height="174" rx="2" fill="#DCFCE7" stroke="#047857" strokeWidth="2.2" />
          <text x="176" y="56" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">정답 (○)</text>
          <g transform="translate(176, 102)">
            <polygon points="-24,-12 12,-12 24,-22 -12,-22" fill="#DCFCE7" stroke={INK} strokeWidth="1.8" />
            <rect x="-24" y="-12" width="36" height="28" fill="#DCFCE7" stroke={INK} strokeWidth="1.8" />
            <polygon points="12,-12 24,-22 24,6 12,16" fill="#BBF7D0" stroke={INK} strokeWidth="1.8" />
            <line x1="-12" y1="-22" x2="-12" y2="6" stroke="#047857" strokeWidth="1.8" strokeDasharray="3 2" />
            <line x1="-24" y1="16" x2="-12" y2="6" stroke="#047857" strokeWidth="1.8" strokeDasharray="3 2" />
            <line x1="-12" y1="6" x2="24" y2="6" stroke="#047857" strokeWidth="1.8" strokeDasharray="3 2" />
          </g>
          <text x="176" y="148" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">점선 3개 또렷하게!</text>
          <Stickman x={176} y={178} scale={0.5} pose="hero" />
        </svg>
      );
    }

    /* 09: 전개도 기본 규칙 */
    case 'cuboid5_net_cuboid': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            전개도: 바깥 자른 선 실선 · 안 접는 선 점선!
          </text>

          <rect x="14" y="34" width="212" height="114" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <g transform="translate(52, 48)">
            <rect x="36" y="0" width="30" height="22" fill="#BFDBFE" stroke={INK} strokeWidth="2" />
            <rect x="0" y="22" width="36" height="40" fill="#DCFCE7" stroke={INK} strokeWidth="2" />
            <rect x="36" y="22" width="30" height="40" fill="#A7F3D0" stroke={INK} strokeWidth="2" />
            <rect x="66" y="22" width="36" height="40" fill="#DCFCE7" stroke={INK} strokeWidth="2" />
            <rect x="102" y="22" width="30" height="40" fill="#A7F3D0" stroke={INK} strokeWidth="2" />
            <rect x="36" y="62" width="30" height="22" fill="#BFDBFE" stroke={INK} strokeWidth="2" />
            {/* 안쪽 접는 선 강조 */}
            <line x1="36" y1="22" x2="66" y2="22" stroke="#EF4444" strokeWidth="2" strokeDasharray="3 2" />
            <line x1="36" y1="62" x2="66" y2="62" stroke="#EF4444" strokeWidth="2" strokeDasharray="3 2" />
            <line x1="36" y1="22" x2="36" y2="62" stroke="#EF4444" strokeWidth="2" strokeDasharray="3 2" />
            <line x1="66" y1="22" x2="66" y2="62" stroke="#EF4444" strokeWidth="2" strokeDasharray="3 2" />
            <line x1="102" y1="22" x2="102" y2="62" stroke="#EF4444" strokeWidth="2" strokeDasharray="3 2" />
          </g>

          <rect x="14" y="158" width="212" height="52" rx="2" fill="#FEF08A" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="180" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            가위로 자른 테두리 = 실선(―)
          </text>
          <text x="120" y="198" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            안쪽 접히는 5개 선 = 점선(--)으로 꼭 구분!
          </text>
        </svg>
      );
    }

    /* 10: 핵심 마주 보는 면 치트키 */
    case 'cuboid5_net_opposite_rule': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF3C7')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#B45309">
            ★핵심★ 전개도 한 칸 건너뛰기 = 마주 보는 면!
          </text>

          <rect x="14" y="34" width="212" height="114" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <g transform="translate(46, 48)">
            <rect x="38" y="0" width="38" height="22" fill="#FDE047" stroke={INK} strokeWidth="2" />
            <text x="57" y="15" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>마</text>

            <rect x="0" y="22" width="38" height="36" fill="#93C5FD" stroke={INK} strokeWidth="2" />
            <text x="19" y="45" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>가</text>
            <rect x="38" y="22" width="38" height="36" fill="#FCA5A5" stroke={INK} strokeWidth="2" />
            <text x="57" y="45" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>나</text>
            <rect x="76" y="22" width="38" height="36" fill="#93C5FD" stroke={INK} strokeWidth="2" />
            <text x="95" y="45" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>다</text>
            <rect x="114" y="22" width="38" height="36" fill="#FCA5A5" stroke={INK} strokeWidth="2" />
            <text x="133" y="45" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>라</text>

            <rect x="38" y="58" width="38" height="22" fill="#FDE047" stroke={INK} strokeWidth="2" />
            <text x="57" y="73" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>바</text>

            {/* 점프 화살표 */}
            <path d="M 19 20 Q 57 -2 95 20" fill="none" stroke="#1D4ED8" strokeWidth="1.8" />
          </g>

          <rect x="14" y="158" width="212" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="180" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            가 ↔ 다 (1칸 점프!) / 나 ↔ 라 (1칸 점프!)
          </text>
          <text x="120" y="198" textAnchor="middle" className="font-game" fontSize="10.5" fill="#B45309">
            마 ↔ 바 (위·아래 뚜껑끼리 마주 봐!)
          </text>
        </svg>
      );
    }

    /* 11: 전개도 겹침 & 길이 불일치 함정 */
    case 'cuboid5_net_overlap_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF7ED')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.2" fill="#C2410C">
            주의! 전개도 탈락 2대장 (겹침 &amp; 길이 ✕)!
          </text>

          {/* 1. 같은 쪽 겹침 */}
          <rect x="14" y="34" width="100" height="120" rx="2" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
          <text x="64" y="52" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">① 면 겹침 (✕)</text>
          <g transform="translate(26, 66)">
            <rect x="16" y="0" width="16" height="16" fill="#FCA5A5" stroke={INK} strokeWidth="1.5" />
            <rect x="48" y="0" width="16" height="16" fill="#FCA5A5" stroke={INK} strokeWidth="1.5" />
            {[0, 1, 2, 3].map((i) => (
              <rect key={i} x={i * 16} y="16" width="16" height="24" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
            ))}
          </g>
          <text x="64" y="128" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">같은 쪽에 2개!</text>
          <text x="64" y="144" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>(아랫면이 비어!)</text>

          {/* 2. 길이 다름 */}
          <rect x="126" y="34" width="100" height="120" rx="2" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
          <text x="176" y="52" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">② 길이 다름 (✕)</text>
          <g transform="translate(138, 66)">
            <rect x="16" y="0" width="28" height="14" fill="#FDE047" stroke={INK} strokeWidth="1.5" />
            <rect x="0" y="14" width="16" height="24" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
            <rect x="16" y="14" width="28" height="24" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
            <rect x="44" y="14" width="16" height="24" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
            <rect x="60" y="14" width="16" height="24" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
          </g>
          <text x="176" y="128" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">28 ≠ 16 맞닿음 X</text>
          <text x="176" y="144" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>(틈이 생겨!)</text>

          <rect x="14" y="164" width="212" height="46" rx="2" fill="#DCFCE7" stroke="#047857" strokeWidth="2" />
          <text x="120" y="191" textAnchor="middle" className="font-game" fontSize="10.2" fill="#047857">
            체크① 위아래 반대쪽 배치! ② 맞닿는 변 길이 일치!
          </text>
        </svg>
      );
    }

    /* 12: 정육면체 전개도 11가지 */
    case 'cuboid5_cube_11_nets': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            정육면체 전개도 11가지 4대 패밀리!
          </text>

          {/* 1-4-1 */}
          <rect x="14" y="34" width="100" height="82" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="64" y="50" textAnchor="middle" className="font-game" fontSize="9.8" fill="#1D4ED8">1-4-1형 (6개)</text>
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={32 + i * 15} y="70" width="15" height="15" fill="#93C5FD" stroke={INK} strokeWidth="1.2" />
          ))}
          <rect x="47" y="55" width="15" height="15" fill="#60A5FA" stroke={INK} strokeWidth="1.2" />
          <rect x="62" y="85" width="15" height="15" fill="#60A5FA" stroke={INK} strokeWidth="1.2" />

          {/* 2-3-1 */}
          <rect x="126" y="34" width="100" height="82" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="176" y="50" textAnchor="middle" className="font-game" fontSize="9.8" fill="#047857">2-3-1형 (3개)</text>
          {[0, 1].map((i) => (
            <rect key={i} x={142 + i * 15} y="56" width="15" height="15" fill="#A7F3D0" stroke={INK} strokeWidth="1.2" />
          ))}
          {[0, 1, 2].map((i) => (
            <rect key={i} x={157 + i * 15} y="71" width="15" height="15" fill="#34D399" stroke={INK} strokeWidth="1.2" />
          ))}
          <rect x="172" y="86" width="15" height="15" fill="#A7F3D0" stroke={INK} strokeWidth="1.2" />

          {/* 2-2-2 */}
          <rect x="14" y="126" width="100" height="84" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="64" y="142" textAnchor="middle" className="font-game" fontSize="9.8" fill="#B45309">2-2-2 계단형 (1개)</text>
          <rect x="26" y="150" width="15" height="14" fill="#FDE047" stroke={INK} strokeWidth="1.2" />
          <rect x="41" y="150" width="15" height="14" fill="#FDE047" stroke={INK} strokeWidth="1.2" />
          <rect x="41" y="164" width="15" height="14" fill="#FACC15" stroke={INK} strokeWidth="1.2" />
          <rect x="56" y="164" width="15" height="14" fill="#FACC15" stroke={INK} strokeWidth="1.2" />
          <rect x="56" y="178" width="15" height="14" fill="#FDE047" stroke={INK} strokeWidth="1.2" />
          <rect x="71" y="178" width="15" height="14" fill="#FDE047" stroke={INK} strokeWidth="1.2" />

          {/* 3-3 */}
          <rect x="126" y="126" width="100" height="84" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="176" y="142" textAnchor="middle" className="font-game" fontSize="9.8" fill="#6D28D9">3-3형 (1개)</text>
          {[0, 1, 2].map((i) => (
            <rect key={i} x={136 + i * 15} y="156" width="15" height="15" fill="#DDD6FE" stroke={INK} strokeWidth="1.2" />
          ))}
          {[0, 1, 2].map((i) => (
            <rect key={i} x={166 + i * 15} y="171" width="15" height="15" fill="#C4B5FD" stroke={INK} strokeWidth="1.2" />
          ))}
        </svg>
      );
    }

    /* 13: 정육면체 전개도 탈락 함정 */
    case 'cuboid5_cube_net_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF7ED')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.2" fill="#C2410C">
            주의! 정육면체 전개도 즉사 탈락 모양!
          </text>

          {/* 1. 2x2 뭉침 */}
          <rect x="14" y="36" width="100" height="122" rx="2" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
          <text x="64" y="54" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">2×2 덩어리 (✕)</text>
          <rect x="44" y="66" width="18" height="18" fill="#FCA5A5" stroke={INK} strokeWidth="1.5" />
          <rect x="62" y="66" width="18" height="18" fill="#FCA5A5" stroke={INK} strokeWidth="1.5" />
          <rect x="44" y="84" width="18" height="18" fill="#FCA5A5" stroke={INK} strokeWidth="1.5" />
          <rect x="62" y="84" width="18" height="18" fill="#FCA5A5" stroke={INK} strokeWidth="1.5" />
          <rect x="26" y="84" width="18" height="18" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
          <rect x="80" y="66" width="18" height="18" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
          <text x="64" y="132" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">네 칸이 뭉치면 못 접어!</text>

          {/* 2. ㅗ/ㅜ 한쪽 쏠림 */}
          <rect x="126" y="36" width="100" height="122" rx="2" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
          <text x="176" y="54" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">ㅜ/ㅗ 한쪽 쏠림 (✕)</text>
          <rect x="150" y="66" width="16" height="16" fill="#FCA5A5" stroke={INK} strokeWidth="1.5" />
          <rect x="182" y="66" width="16" height="16" fill="#FCA5A5" stroke={INK} strokeWidth="1.5" />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={134 + i * 16} y="82" width="16" height="16" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
          ))}
          <text x="176" y="132" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">접으면 위에서 겹쳐!</text>

          <rect x="14" y="168" width="212" height="42" rx="2" fill="#FEF08A" stroke={INK} strokeWidth="2" />
          <text x="120" y="194" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            5개 일렬 · 2×2 덩어리 · 같은 쪽 쏠림 = 100% 탈락!
          </text>
        </svg>
      );
    }

    /* 14: 모서리 합 (가로+세로+높이)×4 */
    case 'cuboid5_edge_sum': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#6D28D9">
            모든 모서리 길이 합 = (가로+세로+높이) × 4!
          </text>

          <g transform="translate(104, 84)">
            <polygon points="-44,-18 20,-18 42,-34 -22,-34" fill="#EDE9FE" stroke={INK} strokeWidth="2" />
            <rect x="-44" y="-18" width="64" height="40" fill="#DDD6FE" stroke={INK} strokeWidth="2" />
            <polygon points="20,-18 42,-34 42,6 20,22" fill="#C4B5FD" stroke={INK} strokeWidth="2" />
            <text x="-12" y="34" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">가로 5cm (×4)</text>
            <text x="58" y="22" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">세로 3</text>
            <text x="64" y="-8" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">높이 4</text>
          </g>

          <rect x="14" y="132" width="212" height="78" rx="2" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="2.2" />
          <text x="120" y="154" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            가로 4개 + 세로 4개 + 높이 4개 = 12개!
          </text>
          <rect x="34" y="166" width="172" height="32" rx="2" fill="#FEF08A" stroke={INK} strokeWidth="1.8" />
          <text x="120" y="187" textAnchor="middle" className="font-game" fontSize="12" fill="#6D28D9">
            (5 + 3 + 4) × 4 = 48 cm!
          </text>
        </svg>
      );
    }

    /* 15: 주사위 마주 보는 눈 */
    case 'cuboid5_dice_opposite': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#6D28D9">
            주사위 전개도: 마주 보는 눈의 합 = 7!
          </text>

          <rect x="14" y="34" width="212" height="114" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <g transform="translate(52, 46)">
            <rect x="34" y="0" width="32" height="28" fill="#FEF08A" stroke={INK} strokeWidth="1.8" />
            <text x="50" y="19" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>2</text>

            <rect x="2" y="28" width="32" height="28" fill="#DBEAFE" stroke={INK} strokeWidth="1.8" />
            <text x="18" y="47" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">1</text>
            <rect x="34" y="28" width="32" height="28" fill="#A7F3D0" stroke={INK} strokeWidth="1.8" />
            <text x="50" y="47" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">3</text>
            <rect x="66" y="28" width="32" height="28" fill="#DBEAFE" stroke={INK} strokeWidth="1.8" />
            <text x="82" y="47" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">?</text>
            <rect x="98" y="28" width="32" height="28" fill="#A7F3D0" stroke={INK} strokeWidth="1.8" />
            <text x="114" y="47" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">4</text>

            <rect x="34" y="56" width="32" height="28" fill="#FEF08A" stroke={INK} strokeWidth="1.8" />
            <text x="50" y="75" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>5</text>
          </g>

          <rect x="14" y="158" width="212" height="52" rx="2" fill="#EDE9FE" stroke="#6D28D9" strokeWidth="2.2" />
          <text x="120" y="180" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            1과 한 칸 건너뛰어 마주 보는 칸 = ?
          </text>
          <text x="120" y="199" textAnchor="middle" className="font-game" fontSize="11" fill="#6D28D9">
            합이 7이어야 하므로 ? = 7 − 1 = 6!
          </text>
        </svg>
      );
    }

    /* 16: 보스전 */
    case 'cuboid5_boss': {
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
            최종 보스! 직육면체 3관문
          </text>

          {/* 3 Gold-shadowed Boss Challenge Podiums */}
          <g transform="translate(46, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              1관문
            </text>
            <text x="-1" y="6" textAnchor="middle" className="font-game" fontSize="8.6" fill={INK}>
              (6+4+5)×4
            </text>
            <text x="-1" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              모서리 합?
            </text>
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              2관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              밑면 6×4
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              수직 면 수?
            </text>
          </g>
          <g transform="translate(194, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              3관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              한변5 정육면
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              모서리 합?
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
            “모서리×4 · 수직4면 · 평행3쌍!”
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

    case 'cuboid5_praise': {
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
            5학년 2학기 5단원 완주!!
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
            멋진 도전자, 직육면체 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10.2" fill="#334155">
            5-2 직육면체 개념 포카 완전 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 전개도 마스터 챔피언 등극!!
          </text>
        </svg>
      );
    }
    default:
      return null;
  }
};
