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
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F8FAFC')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.2" fill={INK}>
            6-1 직육면체의 부피와 겉넓이 18장!
          </text>

          {/* 부피 미니 */}
          <rect x="14" y="34" width="100" height="70" rx="2" fill="#EFF6FF" stroke={INK} strokeWidth="2" />
          <g transform="translate(64, 66)">
            <polygon points="-24,-12 10,-12 22,-20 -12,-20" fill="#93C5FD" stroke={INK} strokeWidth="1.6" />
            <rect x="-24" y="-12" width="34" height="24" fill="#60A5FA" stroke={INK} strokeWidth="1.6" />
            <polygon points="10,-12 22,-20 22,4 10,12" fill="#3B82F6" stroke={INK} strokeWidth="1.6" />
          </g>
          <text x="64" y="98" textAnchor="middle" className="font-game" fontSize="9.5" fill="#1D4ED8">
            부피: 속 공간 (cm³)
          </text>

          {/* 겉넓이 미니 */}
          <rect x="126" y="34" width="100" height="70" rx="2" fill="#ECFDF5" stroke={INK} strokeWidth="2" />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={142 + i * 16} y="56" width="16" height="16" fill="#A7F3D0" stroke={INK} strokeWidth="1.3" />
          ))}
          <rect x="158" y="42" width="16" height="14" fill="#34D399" stroke={INK} strokeWidth="1.3" />
          <rect x="158" y="72" width="16" height="14" fill="#34D399" stroke={INK} strokeWidth="1.3" />
          <text x="176" y="98" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">
            겉넓이: 6면 합 (cm²)
          </text>

          <Stickman x={54} y={156} scale={0.82} pose="sunglasses" armR={[18, 2]} />

          <rect x="92" y="120" width="136" height="82" rx="2" fill={INK} />
          <rect x="89" y="117" width="136" height="82" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="157" y="137" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
            ① 부피 = 가로 × 세로 × 높이
          </text>
          <text x="157" y="155" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">
            ② 겉넓이 = (앞+위+옆) × 2
          </text>
          <text x="157" y="173" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
            ③ 1m³ = 1,000,000 cm³!
          </text>
          <text x="157" y="191" textAnchor="middle" className="font-game" fontSize="9.2" fill="#475569">
            뚜껑 없는 상자 &amp; ㄴ자 부피까지!
          </text>
        </svg>
      );
    }

    /* 01: 선수학습 넓이 & 면 3쌍 */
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
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF1F2')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#BE123C">
            BOSS! 5×3×4 부피·겉넓이 + 2m³ 변환!
          </text>

          <rect x="14" y="34" width="212" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="54" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            ① 가로 5, 세로 3, 높이 4 직육면체의 부피·겉넓이?
          </text>
          <text x="120" y="73" textAnchor="middle" className="font-game" fontSize="10.2" fill="#1D4ED8">
            ② 2 m³ 는 몇 cm³ 일까?
          </text>

          <rect x="14" y="96" width="146" height="114" rx="2" fill="#FEF08A" stroke={INK} strokeWidth="2.4" />
          <text x="87" y="118" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            ① 부피 = 5×3×4 = 60 cm³!
          </text>
          <text x="87" y="142" textAnchor="middle" className="font-game" fontSize="10.2" fill="#047857">
            겉넓이 = (15+12+20)×2
          </text>
          <text x="87" y="162" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            = 94 cm²!
          </text>
          <text x="87" y="190" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            ② 2m³ = 2,000,000 cm³!
          </text>

          <Stickman x={196} y={148} scale={0.92} pose="hero" armR={[16, -8]} />
        </svg>
      );
    }

    /* 17: 완주 칭찬 */
    case 'vol6_praise': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF9C3')} />
          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="12.5" fill="#B45309">
            6-1 부피와 겉넓이 완주!
          </text>

          <g transform="translate(174, 96)">
            <path d="M -22 -24 L 22 -24 L 16 8 L -16 8 Z" fill="#FACC15" stroke={INK} strokeWidth="2.4" />
            <rect x="-5" y="8" width="10" height="16" fill="#F59E0B" stroke={INK} strokeWidth="2" />
            <rect x="-16" y="24" width="32" height="8" rx="1.5" fill="#B45309" stroke={INK} strokeWidth="2" />
            <text x="0" y="-4" textAnchor="middle" className="font-game" fontSize="12.5" fill={INK}>3D</text>
          </g>

          <Stickman x={64} y={102} scale={0.95} pose="hero" armR={[20, -14]} />

          <rect x="14" y="156" width="212" height="58" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="178" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            부피(가로×세로×높이) &amp; 겉넓이((앞+위+옆)×2)!
          </text>
          <text x="120" y="200" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            1m³=100만cm³ · 뚜껑 없는 상자까지 완벽!
          </text>
        </svg>
      );
    }

    default:
      return null;
  }
};
