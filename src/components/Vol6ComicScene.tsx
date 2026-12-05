import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';

interface Vol6ComicSceneProps {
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

export const Vol6ComicScene: React.FC<Vol6ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const softBg = (fullColor: string) => (isInkSaving ? '#FFFFFF' : fullColor);

  switch (sceneType) {
    /* 00: 도감 설명서 */
    case 'vol6_guide': {
      const lightMode = inkMode !== 'full';
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        {
          color: "#2563EB",
          tag: "기본",
          rank: "★ N",
          desc: "부피1cm³·기초 (3장)"
        },
        {
          color: "#059669",
          tag: "필살",
          rank: "★★ R",
          desc: "가×세×높·겉넓이 (3장)"
        },
        {
          color: "#D97706",
          tag: "핵심",
          rank: "★★★ SR",
          desc: "(앞+위+옆)×2 (2장)"
        },
        {
          color: "#EA580C",
          tag: "함정·도전",
          rank: "★★★ SR",
          desc: "뚜껑없음·100만 (7장)"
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
            순서: 부피1cm³ → 겉넓이 → 완주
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

    case 'vol6_prereq_area_cube': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            [선수학습] 직사각형 넓이 &amp; 마주 보는 3쌍!
          </text>

          <rect x="14" y="34" width="100" height="114" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="64" y="52" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">1. 직사각형 넓이</text>
          <rect x="30" y="64" width="68" height="40" fill="#DBEAFE" stroke={INK} strokeWidth="1.8" />
          <text x="64" y="88" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">가로 × 세로</text>
          <text x="64" y="130" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>(단위: cm², m²)</text>

          <rect x="126" y="34" width="100" height="114" rx="2" fill="#ECFDF5" stroke="#047857" strokeWidth="2" />
          <text x="176" y="52" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">2. 직육면체 3쌍</text>
          <g transform="translate(176, 86)">
            <polygon points="-24,-12 12,-12 24,-22 -12,-22" fill="#FDE047" stroke={INK} strokeWidth="1.6" />
            <rect x="-24" y="-12" width="36" height="24" fill="#93C5FD" stroke={INK} strokeWidth="1.6" />
            <polygon points="12,-12 24,-22 24,2 12,12" fill="#FCA5A5" stroke={INK} strokeWidth="1.6" />
          </g>
          <text x="176" y="130" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">마주 보는 2면 합동!</text>

          <rect x="14" y="160" width="212" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="182" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            한 밑면 넓이에 높이를 곱하면 → 부피!
          </text>
          <text x="120" y="200" textAnchor="middle" className="font-game" fontSize="10.2" fill="#047857">
            3쌍의 면 넓이를 2배씩 더하면 → 겉넓이!
          </text>
        </svg>
      );
    }

    /* 02: 부피의 뜻 & 쌓기나무 비교 */
    case 'vol6_volume_compare': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            부피 = 공간 크기! 쌓기나무 개수로 비교!
          </text>

          <rect x="14" y="34" width="100" height="118" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="64" y="52" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>가 상자 (12개)</text>
          {[0, 1, 2].map((c) =>
            [0, 1, 2, 3].map((r) => (
              <rect key={`${c}-${r}`} x={30 + c * 22} y={62 + r * 16} width="20" height="14" fill="#93C5FD" stroke={INK} strokeWidth="1.4" />
            ))
          )}
          <text x="64" y="142" textAnchor="middle" className="font-game" fontSize="10.2" fill="#1D4ED8">가 부피가 더 커!</text>

          <rect x="126" y="34" width="100" height="118" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="176" y="52" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>나 상자 (8개)</text>
          {[0, 1].map((c) =>
            [0, 1, 2, 3].map((r) => (
              <rect key={`${c}-${r}`} x={152 + c * 24} y={62 + r * 16} width="22" height="14" fill="#E2E8F0" stroke={INK} strokeWidth="1.4" />
            ))
          )}
          <text x="176" y="142" textAnchor="middle" className="font-game" fontSize="10" fill="#475569">8개</text>

          <rect x="14" y="162" width="212" height="48" rx="2" fill="#FEF08A" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="191" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            똑같은 단위 쌓기나무가 더 많이 들어가는 상자가 큰 부피!
          </text>
        </svg>
      );
    }

    /* 03: 1 cm³ 단위 */
    case 'vol6_unit_1cm3': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">
            부피 단위: 1 cm³ (세제곱센티미터)!
          </text>

          <g transform="translate(88, 92)">
            <polygon points="-28,-22 20,-22 38,-36 -10,-36" fill="#93C5FD" stroke={INK} strokeWidth="2.2" />
            <rect x="-28" y="-22" width="48" height="48" fill="#60A5FA" stroke={INK} strokeWidth="2.2" />
            <polygon points="20,-22 38,-36 38,12 20,26" fill="#3B82F6" stroke={INK} strokeWidth="2.2" />
            <text x="-4" y="40" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>1 cm</text>
            <text x="48" y="24" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>1 cm</text>
            <text x="-44" y="6" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>1 cm</text>
          </g>

          <rect x="150" y="54" width="76" height="74" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="188" y="84" textAnchor="middle" className="font-game" fontSize="16" fill="#1D4ED8">1 cm³</text>
          <text x="188" y="108" textAnchor="middle" className="font-game" fontSize="9.5" fill="#475569">3번 곱해서 ‘3’!</text>

          <rect x="14" y="156" width="212" height="54" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="178" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            한 모서리가 1cm인 정육면체 = 1 cm³!
          </text>
          <text x="120" y="198" textAnchor="middle" className="font-game" fontSize="10.2" fill="#1D4ED8">
            읽기: ‘1 세제곱센티미터’ (넓이 cm²와 구분!)
          </text>
        </svg>
      );
    }

    /* 04: 핵심 직육면체 부피 공식 */
    case 'vol6_cuboid_vol_formula': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF3C7')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12" fill="#B45309">
            ★핵심★ 직육면체 부피 = 가로 × 세로 × 높이!
          </text>

          <g transform="translate(88, 86)">
            <polygon points="-44,-18 20,-18 42,-34 -22,-34" fill="#FDE047" stroke={INK} strokeWidth="2" />
            <rect x="-44" y="-18" width="64" height="44" fill="#FEF08A" stroke={INK} strokeWidth="2" />
            <polygon points="20,-18 42,-34 42,10 20,26" fill="#FACC15" stroke={INK} strokeWidth="2" />
            <text x="-12" y="38" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">가로 5cm</text>
            <text x="56" y="22" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">세로 3</text>
            <text x="58" y="-8" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">높이 4</text>
          </g>

          <rect x="14" y="134" width="212" height="78" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="156" textAnchor="middle" className="font-game" fontSize="10.5" fill="#475569">
            1층(5×3=15개)이 4층 쌓이면?
          </text>
          <rect x="30" y="168" width="180" height="34" rx="2" fill="#FEF08A" stroke={INK} strokeWidth="1.8" />
          <text x="120" y="190" textAnchor="middle" className="font-game" fontSize="13" fill="#B45309">
            5 × 3 × 4 = 60 cm³!
          </text>
        </svg>
      );
    }

    /* 05: 정육면체 부피 */
    case 'vol6_cube_vol_formula': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            정육면체 부피 = 한 모서리 3번 곱하기!
          </text>

          <g transform="translate(86, 86)">
            <polygon points="-28,-22 20,-22 38,-36 -10,-36" fill="#6EE7B7" stroke={INK} strokeWidth="2" />
            <rect x="-28" y="-22" width="48" height="48" fill="#A7F3D0" stroke={INK} strokeWidth="2" />
            <polygon points="20,-22 38,-36 38,12 20,26" fill="#34D399" stroke={INK} strokeWidth="2" />
            <text x="-4" y="38" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>4 cm</text>
            <text x="50" y="24" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>4 cm</text>
          </g>

          <rect x="148" y="54" width="78" height="72" rx="2" fill="#FFFFFF" stroke="#047857" strokeWidth="2" />
          <text x="187" y="78" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">4 × 4 × 4</text>
          <text x="187" y="106" textAnchor="middle" className="font-game" fontSize="13.5" fill="#1D4ED8">= 64 cm³</text>

          <rect x="14" y="150" width="212" height="60" rx="2" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
          <text x="120" y="174" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            주의! 4 × 3 = 12 (✕) 로 계산하지 마!
          </text>
          <text x="120" y="196" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            (한 모서리) × (한 모서리) × (한 모서리)!
          </text>
        </svg>
      );
    }

    /* 06: 1 m³ = 1,000,000 cm³ */
    case 'vol6_unit_1m3': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            1 m³ = 1,000,000 cm³ (0이 6개!)
          </text>

          <rect x="14" y="34" width="212" height="84" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="56" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">
            1 m × 1 m × 1 m = 1 m³
          </text>
          <text x="120" y="78" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            = 100cm × 100cm × 100cm
          </text>
          <text x="120" y="102" textAnchor="middle" className="font-game" fontSize="13.5" fill="#047857">
            = 1,000,000 cm³ (100만!)
          </text>

          <rect x="14" y="128" width="212" height="82" rx="2" fill="#FEF08A" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="150" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            • 길이: 1 m = 100 cm (0이 2개)
          </text>
          <text x="120" y="170" textAnchor="middle" className="font-game" fontSize="10.2" fill="#1D4ED8">
            • 넓이: 1 m² = 10,000 cm² (0이 4개)
          </text>
          <text x="120" y="192" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            • 부피: 1 m³ = 1,000,000 cm³ (0이 6개!)
          </text>
        </svg>
      );
    }

    /* 07: 1m³=100cm³ 함정 */
    case 'vol6_m3_to_cm3_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF7ED')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#C2410C">
            주의! 1 m³ = 100 cm³?! 0 개수 대참사!
          </text>

          <rect x="14" y="36" width="100" height="174" rx="2" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
          <text x="64" y="56" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">실수 (✕)</text>
          <text x="64" y="88" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>“1m=100cm니까</text>
          <text x="64" y="110" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">1m³ = 100 cm³?”</text>
          <text x="64" y="136" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">0을 4개나 빼먹음!</text>
          <Stickman x={64} y={178} scale={0.5} pose="panic" />

          <rect x="126" y="36" width="100" height="174" rx="2" fill="#DCFCE7" stroke="#047857" strokeWidth="2.2" />
          <text x="176" y="56" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">정답 (○)</text>
          <text x="176" y="86" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>0이 2개 × 3번</text>
          <text x="176" y="112" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">1,000,000 cm³</text>
          <text x="176" y="136" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">m³→cm³: 0 여섯개!</text>
          <Stickman x={176} y={178} scale={0.5} pose="hero" />
        </svg>
      );
    }

    /* 08: m/cm 단위 혼용 함정 */
    case 'vol6_mixed_unit_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF7ED')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.2" fill="#C2410C">
            주의! m와 cm 단위 통일 안 하고 곱하기 ✕!
          </text>

          <rect x="14" y="34" width="212" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="57" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            가로 2 m, 세로 50 cm, 높이 40 cm 부피는?
          </text>

          <rect x="14" y="78" width="100" height="132" rx="2" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
          <text x="64" y="98" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">함정 (✕)</text>
          <text x="64" y="126" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>2 × 50 × 40</text>
          <text x="64" y="152" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">= 4,000 (✕)</text>
          <text x="64" y="184" textAnchor="middle" className="font-game" fontSize="8.8" fill="#DC2626">m와 cm 섞어 곱함!</text>

          <rect x="126" y="78" width="100" height="132" rx="2" fill="#DCFCE7" stroke="#047857" strokeWidth="2.2" />
          <text x="176" y="98" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">정답 (○)</text>
          <text x="176" y="122" textAnchor="middle" className="font-game" fontSize="9.8" fill="#1D4ED8">2m = 200cm 통일!</text>
          <text x="176" y="144" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>200×50×40 =</text>
          <text x="176" y="168" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">400,000 cm³!</text>
          <text x="176" y="190" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">(= 0.4 m³)</text>
        </svg>
      );
    }

    /* 09: 핵심 겉넓이 공식 */
    case 'vol6_surface_area_3methods': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF3C7')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.8" fill="#B45309">
            ★핵심★ 직육면체 겉넓이 = (앞+위+옆) × 2!
          </text>

          <rect x="14" y="34" width="212" height="72" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="54" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">
            방법① (앞 + 위 + 옆) × 2  ← 제일 빨라!
          </text>
          <text x="120" y="75" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            가로 5, 세로 3, 높이 4일 때:
          </text>
          <text x="120" y="95" textAnchor="middle" className="font-game" fontSize="10.8" fill="#B45309">
            (5×4 + 5×3 + 3×4) × 2 = (20+15+12)×2 = 94 cm²
          </text>

          <rect x="14" y="116" width="212" height="94" rx="2" fill="#ECFDF5" stroke="#047857" strokeWidth="2.2" />
          <text x="120" y="138" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            방법② (한 밑면 넓이)×2 + (밑면 둘레 × 높이)
          </text>
          <text x="120" y="160" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            밑면 둘레(5+3+5+3=16) × 높이 4 = 옆넓이 64
          </text>
          <text x="120" y="182" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            (5×3)×2 + 64 = 30 + 64 = 94 cm²!
          </text>
          <text x="120" y="200" textAnchor="middle" className="font-game" fontSize="9.2" fill="#475569">
            전개도 직사각형 원리! 둘 다 같은 답!
          </text>
        </svg>
      );
    }

    /* 10: 정육면체 겉넓이 */
    case 'vol6_cube_surface_area': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            정육면체 겉넓이 = (한 면 넓이) × 6!
          </text>

          <g transform="translate(86, 86)">
            <polygon points="-28,-22 20,-22 38,-36 -10,-36" fill="#6EE7B7" stroke={INK} strokeWidth="2" />
            <rect x="-28" y="-22" width="48" height="48" fill="#A7F3D0" stroke={INK} strokeWidth="2" />
            <polygon points="20,-22 38,-36 38,12 20,26" fill="#34D399" stroke={INK} strokeWidth="2" />
            <text x="-4" y="5" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>5×5=25</text>
            <text x="-4" y="39" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>5 cm</text>
          </g>

          <rect x="142" y="48" width="84" height="82" rx="2" fill="#FFFFFF" stroke="#047857" strokeWidth="2" />
          <text x="184" y="72" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>한 면 = 25cm²</text>
          <text x="184" y="92" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">똑같은 면 6개</text>
          <text x="184" y="116" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">25×6 = 150!</text>

          <rect x="14" y="152" width="212" height="58" rx="2" fill="#FEF08A" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="176" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            정육면체 겉넓이 = (한 모서리 × 한 모서리) × 6
          </text>
          <text x="120" y="198" textAnchor="middle" className="font-game" fontSize="10" fill="#B45309">
            5 × 5 × 6 = 150 cm² (넓이 단위 cm² 주의!)
          </text>
        </svg>
      );
    }

    /* 11: 부피 vs 겉넓이 혼동 함정 */
    case 'vol6_vol_vs_surface_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF7ED')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.2" fill="#C2410C">
            주의! 한 변 6cm 정육면체 부피 = 겉넓이?!
          </text>

          <rect x="14" y="34" width="100" height="114" rx="2" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2" />
          <text x="64" y="54" textAnchor="middle" className="font-game" fontSize="10.8" fill="#1D4ED8">부피 (속 공간)</text>
          <text x="64" y="82" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>6 × 6 × 6</text>
          <text x="64" y="108" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">= 216 cm³</text>
          <text x="64" y="134" textAnchor="middle" className="font-game" fontSize="9.2" fill="#475569">단위: 세제곱(cm³)</text>

          <rect x="126" y="34" width="100" height="114" rx="2" fill="#ECFDF5" stroke="#047857" strokeWidth="2" />
          <text x="176" y="54" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">겉넓이 (포장지)</text>
          <text x="176" y="82" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>(6 × 6) × 6</text>
          <text x="176" y="108" textAnchor="middle" className="font-game" fontSize="12.5" fill="#047857">= 216 cm²</text>
          <text x="176" y="134" textAnchor="middle" className="font-game" fontSize="9.2" fill="#475569">단위: 제곱(cm²)</text>

          <rect x="14" y="158" width="212" height="52" rx="2" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
          <text x="120" y="180" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            숫자만 216으로 우연히 같을 뿐 단위가 달라 비교 불가!
          </text>
          <text x="120" y="198" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            한 변 5cm면 부피 125 cm³ vs 겉넓이 150 cm²!
          </text>
        </svg>
      );
    }

    /* 12: 뚜껑 없는 상자 함정 */
    case 'vol6_open_box_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF7ED')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#C2410C">
            주의! 뚜껑 없는 상자·어항은 5개 면만!
          </text>

          <rect x="14" y="34" width="100" height="176" rx="2" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
          <text x="64" y="54" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">함정 (✕)</text>
          <text x="64" y="84" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>무작정 × 6!</text>
          <text x="64" y="110" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">(4×4) × 6 = 96</text>
          <text x="64" y="138" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">뚜껑이 없는데 덮음!</text>
          <Stickman x={64} y={178} scale={0.5} pose="panic" />

          <rect x="126" y="34" width="100" height="176" rx="2" fill="#DCFCE7" stroke="#047857" strokeWidth="2.2" />
          <text x="176" y="54" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">정답 (○)</text>
          <text x="176" y="84" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>윗면 1개 빼고 × 5!</text>
          <text x="176" y="110" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">(4×4) × 5 = 80</text>
          <text x="176" y="138" textAnchor="middle" className="font-game" fontSize="9.2" fill="#047857">밑면 1 + 옆면 4!</text>
          <Stickman x={176} y={178} scale={0.5} pose="hero" />
        </svg>
      );
    }

    /* 13: 숨은 높이 역산 */
    case 'vol6_reverse_height': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#6D28D9">
            역추리! 높이 = 부피 ÷ (가로 × 세로)!
          </text>

          <g transform="translate(106, 84)">
            <polygon points="-44,-18 20,-18 42,-34 -22,-34" fill="#EDE9FE" stroke={INK} strokeWidth="2" />
            <rect x="-44" y="-18" width="64" height="42" fill="#DDD6FE" stroke={INK} strokeWidth="2" />
            <polygon points="20,-18 42,-34 42,8 20,24" fill="#C4B5FD" stroke={INK} strokeWidth="2" />
            <text x="-12" y="8" textAnchor="middle" className="font-game" fontSize="10.5" fill="#6D28D9">120 cm³</text>
            <text x="-12" y="36" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>가로 6cm</text>
            <text x="58" y="20" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>세로 4</text>
            <text x="64" y="-10" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">높이 ?</text>
          </g>

          <rect x="14" y="132" width="212" height="78" rx="2" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="2.2" />
          <text x="120" y="154" textAnchor="middle" className="font-game" fontSize="10.2" fill="#1D4ED8">
            ① 밑면 넓이 = 6 × 4 = 24 cm²
          </text>
          <rect x="34" y="166" width="172" height="32" rx="2" fill="#FEF08A" stroke={INK} strokeWidth="1.8" />
          <text x="120" y="187" textAnchor="middle" className="font-game" fontSize="12" fill="#6D28D9">
            ② 높이 = 120 ÷ 24 = 5 cm!
          </text>
        </svg>
      );
    }

    /* 14: ㄴ자 입체도형 부피 */
    case 'vol6_compound_cut': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#6D28D9">
            ㄴ자 입체 부피: ① 자르기 vs ② 채워 빼기!
          </text>

          {/* 1. 자르기 */}
          <rect x="14" y="34" width="100" height="118" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="64" y="52" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">① 잘라서 더하기</text>
          <path d="M 32 64 L 58 64 L 58 92 L 96 92 L 96 122 L 32 122 Z" fill="#DBEAFE" stroke={INK} strokeWidth="2" />
          <line x1="32" y1="92" x2="58" y2="92" stroke="#EF4444" strokeWidth="2" strokeDasharray="3 2" />
          <text x="64" y="142" textAnchor="middle" className="font-game" fontSize="9.5" fill="#1D4ED8">위 상자 + 아래 상자</text>

          {/* 2. 채워 빼기 */}
          <rect x="126" y="34" width="100" height="118" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="176" y="52" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">② 채워서 빼기</text>
          <rect x="144" y="64" width="64" height="58" fill="#DCFCE7" stroke={INK} strokeWidth="2" />
          <rect x="170" y="64" width="38" height="28" fill="#FEE2E2" stroke="#EF4444" strokeWidth="1.8" strokeDasharray="3 2" />
          <text x="176" y="142" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">큰 상자 − 빈 상자</text>

          <rect x="14" y="162" width="212" height="48" rx="2" fill="#EDE9FE" stroke="#6D28D9" strokeWidth="2" />
          <text x="120" y="191" textAnchor="middle" className="font-game" fontSize="10.2" fill="#6D28D9">
            직육면체 2개로 나누면 안 구해지는 입체는 없어!
          </text>
        </svg>
      );
    }

    /* 15: 전개도 -> 부피와 겉넓이 */
    case 'vol6_net_to_vol_sa': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#6D28D9">
            전개도를 접어 부피 &amp; 겉넓이 구하기!
          </text>

          <rect x="14" y="34" width="212" height="108" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <g transform="translate(46, 44)">
            <rect x="34" y="0" width="32" height="20" fill="#DDD6FE" stroke={INK} strokeWidth="1.6" />
            <rect x="0" y="20" width="34" height="36" fill="#EDE9FE" stroke={INK} strokeWidth="1.6" />
            <rect x="34" y="20" width="32" height="36" fill="#C4B5FD" stroke={INK} strokeWidth="1.6" />
            <rect x="66" y="20" width="34" height="36" fill="#EDE9FE" stroke={INK} strokeWidth="1.6" />
            <rect x="100" y="20" width="32" height="36" fill="#C4B5FD" stroke={INK} strokeWidth="1.6" />
            <rect x="34" y="56" width="32" height="20" fill="#DDD6FE" stroke={INK} strokeWidth="1.6" />
            <text x="50" y="42" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>5</text>
            <text x="17" y="42" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>3</text>
            <text x="50" y="14" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">높이 4</text>
          </g>
          <text x="120" y="134" textAnchor="middle" className="font-game" fontSize="9.8" fill="#6D28D9">
            한 꼭짓점에 모이는 3선분(5, 3, 4) 찾기!
          </text>

          <rect x="14" y="152" width="212" height="58" rx="2" fill="#FEF08A" stroke={INK} strokeWidth="2" />
          <text x="120" y="174" textAnchor="middle" className="font-game" fontSize="10.8" fill="#1D4ED8">
            부피 = 5 × 3 × 4 = 60 cm³
          </text>
          <text x="120" y="196" textAnchor="middle" className="font-game" fontSize="10.8" fill="#047857">
            겉넓이 = 전개도 넓이 합 = 94 cm²!
          </text>
        </svg>
      );
    }

    /* 16: 보스전 */
    case 'vol6_boss': {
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
            최종 보스! 부피·겉넓이 3관문
          </text>

          {/* 3 Gold-shadowed Boss Challenge Podiums */}
          <g transform="translate(46, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              1관문
            </text>
            <text x="-1" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              5×3×4 상자
            </text>
            <text x="-1" y="19" textAnchor="middle" className="font-game" fontSize="8.6" fill="#2563EB">
              부피(cm³)?
            </text>
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              2관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="8.6" fill={INK}>
              (15+12+20)
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              ×2 겉넓이?
            </text>
          </g>
          <g transform="translate(194, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              3관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              2 m³
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              몇 cm³?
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
            “부피=세변곱 · 1m³=100만cm³!”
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

    case 'vol6_praise': {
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
            6학년 1학기 6단원 완주!!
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
            멋진 도전자, 부피와 겉넓이 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10.2" fill="#334155">
            6-1 부피·겉넓이 개념 완전 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 부피·겉넓이 챔피언 등극!!
          </text>
        </svg>
      );
    }
    default:
      return null;
  }
};
