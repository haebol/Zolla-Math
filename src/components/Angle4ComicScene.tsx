import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';

interface Angle4ComicSceneProps {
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
          <path d="M -7 -3 Q -4.5 -6 -2 -3" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M 2 -3 Q 4.5 -6 7 -3" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M -5 3 Q 0 10 5 3 Z" fill="#FCA5A5" stroke={INK} strokeWidth="1.6" />
        </g>
      )}
      {(pose === 'headband' || pose === 'hero' || pose === 'punch') && (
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

      <line x1="0" y1={headR} x2="0" y2="33" stroke={strokeColor} strokeWidth="3" strokeLinecap="round" />
      <line x1="0" y1="19" x2={resolvedArmL[0]} y2={resolvedArmL[1]} stroke={strokeColor} strokeWidth="2.8" strokeLinecap="round" />
      <line x1="0" y1="19" x2={resolvedArmR[0]} y2={resolvedArmR[1]} stroke={strokeColor} strokeWidth="2.8" strokeLinecap="round" />
      <circle cx={resolvedArmL[0]} cy={resolvedArmL[1]} r="2.8" fill="#FFFFFF" stroke={strokeColor} strokeWidth="1.5" />
      <circle cx={resolvedArmR[0]} cy={resolvedArmR[1]} r="2.8" fill="#FFFFFF" stroke={strokeColor} strokeWidth="1.5" />
      <line x1="0" y1="33" x2={resolvedLegL[0]} y2={resolvedLegL[1]} stroke={strokeColor} strokeWidth="2.8" strokeLinecap="round" />
      <line x1="0" y1="33" x2={resolvedLegR[0]} y2={resolvedLegR[1]} stroke={strokeColor} strokeWidth="2.8" strokeLinecap="round" />
      <ellipse cx={resolvedLegL[0] - 2} cy={resolvedLegL[1] + 2} rx="5" ry="2.8" fill={shoeColor} stroke={INK} strokeWidth="1.5" />
      <ellipse cx={resolvedLegR[0] + 2} cy={resolvedLegR[1] + 2} rx="5" ry="2.8" fill={shoeColor} stroke={INK} strokeWidth="1.5" />
    </g>
  );
};

export const Angle4ComicScene: React.FC<Angle4ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isBw = inkMode === 'bw_worksheet';
  const isLight = inkMode !== 'full';

  const softBg = (hex: string) => (isLight ? '#FFFFFF' : hex);
  const hlBg = (hex: string) => (isLight ? '#F8FAFC' : hex);
  const shadowInk = isLight ? '#CBD5E1' : INK;
  const colBlue = isBw ? INK : '#1D4ED8';
  const colRed = isBw ? INK : '#DC2626';
  const colGreen = isBw ? INK : '#059669';
  const colViolet = isBw ? INK : '#7C3AED';
  const colAmber = isBw ? INK : '#B45309';

  switch (sceneType) {
    /* 0. 4-1 각도 도감 설명서 */
    case 'angle4_guide': {
      const lightMode = inkMode !== 'full';
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        {
          color: "#2563EB",
          tag: "기본",
          rank: "★ N",
          desc: "각비교·어림 (3장)"
        },
        {
          color: "#059669",
          tag: "필살",
          rank: "★★ R",
          desc: "각도기·그리기 (3장)"
        },
        {
          color: "#D97706",
          tag: "핵심",
          rank: "★★★ SR",
          desc: "예직둔·각합 (4장)"
        },
        {
          color: "#EA580C",
          tag: "함정·도전",
          rank: "★★★ SR",
          desc: "안밖눈금·접기 (5장)"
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
            순서: 각도기 → 예·직·둔각 → 360°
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

    case 'angle4_prereq_ray_right': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />

          {/* Left Card: Vertex + 2 Rays */}
          <rect x="10" y="10" width="118" height="145" rx="2" fill={shadowInk} />
          <rect x="8" y="8" width="118" height="145" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="67" y="24" textAnchor="middle" className="font-game" fontSize="10.5" fill={colBlue}>
            ① 각의 구성 요소
          </text>

          {/* Angle diagram */}
          <line x1="28" y1="115" x2="114" y2="115" stroke={colBlue} strokeWidth="2.8" strokeLinecap="round" />
          <line x1="28" y1="115" x2="96" y2="54" stroke={colBlue} strokeWidth="2.8" strokeLinecap="round" />
          <path d="M 54 115 A 26 26 0 0 0 47 97" fill="none" stroke={colRed} strokeWidth="2.2" />
          <circle cx="28" cy="115" r="4.2" fill={colRed} stroke={INK} strokeWidth="1.2" />

          <text x="80" y="62" className="font-game" fontSize="9.5" fill={colBlue}>각의 변</text>
          <text x="86" y="130" className="font-game" fontSize="9.5" fill={colBlue}>각의 변</text>
          <text x="48" y="143" textAnchor="middle" className="font-game" fontSize="9.5" fill={colRed}>
            각의 꼭짓점 (점 ㄱ)
          </text>

          {/* Right Card: Right Angle 90 deg */}
          <rect x="134" y="10" width="98" height="145" rx="2" fill={shadowInk} />
          <rect x="132" y="8" width="98" height="145" rx="2" fill={hlBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <text x="181" y="24" textAnchor="middle" className="font-game" fontSize="10.5" fill={colAmber}>
            ② 직각 = 90°
          </text>

          <line x1="150" y1="115" x2="215" y2="115" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
          <line x1="150" y1="115" x2="150" y2="48" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
          <rect x="150" y="99" width="16" height="16" fill={hlBg('#FDE68A')} stroke={colRed} strokeWidth="2" />
          <text x="186" y="88" textAnchor="middle" className="font-game" fontSize="13" fill={colRed}>
            90°
          </text>
          <text x="181" y="139" textAnchor="middle" className="font-body font-bold" fontSize="8.8" fill={INK}>
            종이 2번 접은 각!
          </text>

          {/* Bottom Strip */}
          <rect x="8" y="162" width="224" height="58" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <Stickman x={34} y={176} scale={0.56} pose="happy" />
          <text x="138" y="185" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            한 점에서 그은 두 반직선 = 각!
          </text>
          <text x="138" y="204" textAnchor="middle" className="font-body font-bold" fontSize="9.2" fill={colBlue}>
            직각 표시(ㄱ자 네모)가 보이면 무조건 90°!
          </text>
        </svg>
      );
    }

    /* 2. [함정] 변이 길다고 각이 큰 건 아니다! */
    case 'angle4_prereq_side_len_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF7ED')} />

          {/* Top Warning Banner */}
          <rect x="8" y="7" width="224" height="26" rx="2" fill={isLight ? '#FFFFFF' : '#DC2626'} stroke={INK} strokeWidth="2" />
          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="11.2" fill={isLight ? colRed : '#FFFFFF'}>
            함정 경보! 어느 각이 더 클까?
          </text>

          {/* Left: Long sides, SMALL angle 25 deg */}
          <rect x="8" y="40" width="112" height="122" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <text x="64" y="55" textAnchor="middle" className="font-game" fontSize="9.8" fill={colRed}>
            가: 변이 길쭉! (25°)
          </text>
          <line x1="16" y1="138" x2="112" y2="138" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
          <line x1="16" y1="138" x2="104" y2="96" stroke={INK} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M 40 138 A 24 24 0 0 0 38 128" fill="none" stroke={colRed} strokeWidth="2.4" />
          <text x="58" y="131" className="font-mono-num font-bold" fontSize="10" fill={colRed}>25°</text>
          <text x="64" y="155" textAnchor="middle" className="font-body font-bold" fontSize="8.8" fill={colRed}>
            변 길다고 착각 ❌
          </text>

          {/* Right: Short sides, BIG angle 75 deg */}
          <rect x="125" y="40" width="107" height="122" rx="2" fill={hlBg('#DCFCE7')} stroke={INK} strokeWidth="1.8" />
          <text x="178.5" y="55" textAnchor="middle" className="font-game" fontSize="9.8" fill={colGreen}>
            나: 변은 짧지만 (75°)
          </text>
          <line x1="146" y1="138" x2="196" y2="138" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
          <line x1="146" y1="138" x2="162" y2="82" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
          <path d="M 168 138 A 22 22 0 0 0 153 117" fill="none" stroke={colGreen} strokeWidth="2.6" />
          <text x="175" y="114" className="font-mono-num font-bold" fontSize="11" fill={colGreen}>75°</text>
          <text x="178.5" y="155" textAnchor="middle" className="font-game" fontSize="9.5" fill={colGreen}>
            더 많이 벌어짐! ⭕
          </text>

          {/* Bottom Rule */}
          <rect x="8" y="169" width="224" height="53" rx="2" fill={hlBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <Stickman x={29} y={180} scale={0.52} pose="panic" />
          <text x="136" y="189" textAnchor="middle" className="font-game" fontSize="11.2" fill={colRed}>
            나(75°) &gt; 가(25°) !!
          </text>
          <text x="136" y="208" textAnchor="middle" className="font-body font-bold" fontSize="9.3" fill={INK}>
            각의 크기 = 변의 길이 ❌ / 벌어진 정도 ⭕!
          </text>
        </svg>
      );
    }

    /* 3. 각의 크기 비교 — 투명 종이로 겹쳐 보기 */
    case 'angle4_compare_overlay': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />

          {/* Main Overlay Diagram */}
          <rect x="10" y="10" width="222" height="145" rx="2" fill={shadowInk} />
          <rect x="8" y="8" width="222" height="145" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="119" y="25" textAnchor="middle" className="font-game" fontSize="11" fill={colBlue}>
            투명 종이로 포개어 비교하기!
          </text>

          {/* Base + two overlapping rays */}
          <line x1="42" y1="124" x2="206" y2="124" stroke={INK} strokeWidth="3" strokeLinecap="round" />
          <line x1="42" y1="124" x2="176" y2="70" stroke={colBlue} strokeWidth="2.8" strokeLinecap="round" />
          <line x1="42" y1="124" x2="146" y2="38" stroke={colRed} strokeWidth="3" strokeDasharray="5 3" strokeLinecap="round" />

          {/* Arcs */}
          <path d="M 86 124 A 44 44 0 0 0 82 107" fill="none" stroke={colBlue} strokeWidth="2.2" />
          <path d="M 108 124 A 66 66 0 0 0 94 74" fill="none" stroke={colRed} strokeWidth="2.2" />

          <circle cx="42" cy="124" r="4.5" fill={colRed} stroke={INK} strokeWidth="1.2" />
          <text x="42" y="141" textAnchor="middle" className="font-game" fontSize="9" fill={colRed}>
            ① 꼭짓점 딱!
          </text>
          <text x="160" y="141" textAnchor="middle" className="font-game" fontSize="9" fill={INK}>
            ② 한 변 딱!
          </text>
          <text x="184" y="65" className="font-game" fontSize="9.5" fill={colBlue}>가</text>
          <text x="155" y="42" className="font-game" fontSize="10" fill={colRed}>나 (더 벌림!)</text>

          {/* Bottom Rule */}
          <rect x="8" y="161" width="222" height="60" rx="2" fill={hlBg('#DBEAFE')} stroke={INK} strokeWidth="2" />
          <Stickman x={34} y={175} scale={0.55} pose="sunglasses" />
          <text x="138" y="184" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            꼭짓점 &amp; 한 변 일치 → 바깥쪽 변이 승리!
          </text>
          <text x="138" y="204" textAnchor="middle" className="font-body font-bold" fontSize="9" fill={colBlue}>
            직접 겹치기 힘들 땐 투명 종이(본뜨기)로 옮겨 비교!
          </text>
        </svg>
      );
    }

    /* 4. 각도의 단위 1° & 직각=90°, 180°, 360° */
    case 'angle4_degree_1_90': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />

          {/* Top-Left: 1 degree zoom */}
          <rect x="8" y="8" width="114" height="106" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <text x="65" y="23" textAnchor="middle" className="font-game" fontSize="10" fill={colAmber}>
            직각 ÷ 90 = 1°!
          </text>
          <line x1="24" y1="95" x2="105" y2="95" stroke={INK} strokeWidth="2.2" />
          <line x1="24" y1="95" x2="24" y2="34" stroke={INK} strokeWidth="2.2" />
          {/* Fine radial lines */}
          {[15, 30, 45, 60, 75].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <line
                key={deg}
                x1="24"
                y1="95"
                x2={24 + Math.cos(rad) * 58}
                y2={95 - Math.sin(rad) * 58}
                stroke="#CBD5E1"
                strokeWidth="1"
              />
            );
          })}
          {/* 1 slice highlighted */}
          <polygon points="24,95 85,95 85,87" fill={colRed} opacity="0.7" />
          <text x="95" y="82" className="font-game" fontSize="11.5" fill={colRed}>1°</text>
          <text x="65" y="109" textAnchor="middle" className="font-body font-bold" fontSize="8.3" fill="#475569">
            90칸 중 딱 1칸 = 1도
          </text>

          {/* Top-Right: 90 / 180 / 360 Set */}
          <rect x="128" y="8" width="104" height="106" rx="2" fill={hlBg('#FEF08A')} stroke={INK} strokeWidth="1.8" />
          <text x="180" y="24" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            필수 세트 3종!
          </text>
          <text x="180" y="46" textAnchor="middle" className="font-mono-num font-bold" fontSize="11" fill={colBlue}>
            1직각 = 90°
          </text>
          <text x="180" y="67" textAnchor="middle" className="font-mono-num font-bold" fontSize="11" fill={colGreen}>
            2직각 = 180°
          </text>
          <text x="180" y="88" textAnchor="middle" className="font-mono-num font-bold" fontSize="11" fill={colRed}>
            4직각 = 360°
          </text>
          <text x="180" y="106" textAnchor="middle" className="font-body font-bold" fontSize="8.2" fill="#475569">
            (일직선 180 · 한바퀴 360)
          </text>

          {/* Bottom Full-Circle Visual */}
          <rect x="8" y="122" width="224" height="100" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <circle cx="64" cy="172" r="36" fill={hlBg('#EFF6FF')} stroke={INK} strokeWidth="2" />
          <line x1="28" y1="172" x2="100" y2="172" stroke={colBlue} strokeWidth="1.8" />
          <line x1="64" y1="136" x2="64" y2="208" stroke={colBlue} strokeWidth="1.8" />
          <rect x="64" y="162" width="10" height="10" fill="none" stroke={colRed} strokeWidth="1.5" />
          <text x="82" y="158" textAnchor="middle" className="font-mono-num font-bold" fontSize="8.5" fill={INK}>90°</text>
          <text x="46" y="158" textAnchor="middle" className="font-mono-num font-bold" fontSize="8.5" fill={INK}>90°</text>
          <text x="46" y="191" textAnchor="middle" className="font-mono-num font-bold" fontSize="8.5" fill={INK}>90°</text>
          <text x="82" y="191" textAnchor="middle" className="font-mono-num font-bold" fontSize="8.5" fill={INK}>90°</text>

          <Stickman x={135} y={148} scale={0.62} pose="hero" />
          <text x="188" y="160" textAnchor="middle" className="font-game" fontSize="10.5" fill={colRed}>
            90° × 4 = 360°!
          </text>
          <text x="188" y="179" textAnchor="middle" className="font-body font-bold" fontSize="8.8" fill={INK}>
            피자 한 판 = 360°
          </text>
          <text x="188" y="195" textAnchor="middle" className="font-body font-bold" fontSize="8.8" fill={colBlue}>
            반 판(일직선) = 180°
          </text>
        </svg>
      );
    }

    /* 5. 각도기로 각도 재기 — 중심과 밑금 딱! */
    case 'angle4_protractor_read': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />

          {/* Protractor Illustration */}
          <rect x="8" y="8" width="224" height="150" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <g transform="translate(120, 128)">
            <path d="M -84 0 A 84 84 0 0 1 84 0 Z" fill={hlBg('#E0F2FE')} stroke={INK} strokeWidth="2.2" />
            <path d="M -60 0 A 60 60 0 0 1 60 0 Z" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.2" />

            {/* Tick marks */}
            {[0, 30, 60, 90, 120, 150, 180].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const x1 = Math.cos(rad) * 76;
              const y1 = -Math.sin(rad) * 76;
              const x2 = Math.cos(rad) * 84;
              const y2 = -Math.sin(rad) * 84;
              return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke={INK} strokeWidth="1.5" />;
            })}

            {/* Measured Angle: 60 deg from right */}
            <line x1="0" y1="0" x2="96" y2="0" stroke={colGreen} strokeWidth="3.2" strokeLinecap="round" />
            <line x1="0" y1="0" x2="52" y2="-90" stroke={colRed} strokeWidth="3.2" strokeLinecap="round" />
            <path d="M 36 0 A 36 36 0 0 0 18 -31" fill="none" stroke={colRed} strokeWidth="2.4" />
            <circle cx="0" cy="0" r="4.5" fill={colRed} stroke={INK} strokeWidth="1.4" />

            <text x="72" y="-12" className="font-mono-num font-bold" fontSize="10" fill={colGreen}>0° 출발!</text>
            <text x="36" y="-68" className="font-game" fontSize="12" fill={colRed}>60°</text>
            <text x="-74" y="-10" className="font-mono-num font-bold" fontSize="8.5" fill="#64748B">180°</text>
            <text x="0" y="18" textAnchor="middle" className="font-game" fontSize="9.5" fill={colBlue}>
              ① 중심 = 꼭짓점  |  ② 밑금 = 한 변
            </text>
          </g>

          {/* Bottom 3-step guide */}
          <rect x="8" y="164" width="224" height="58" rx="2" fill={hlBg('#D1FAE5')} stroke={INK} strokeWidth="2" />
          <Stickman x={28} y={175} scale={0.5} pose="happy" />
          <text x="136" y="182" textAnchor="middle" className="font-game" fontSize="10.2" fill={colGreen}>
            각도기 3박자: 중심 → 밑금 → 0° 출발!
          </text>
          <text x="136" y="199" textAnchor="middle" className="font-body font-bold" fontSize="8.8" fill={INK}>
            반대쪽 변이 가리키는 숫자를 읽으면 60° 완성!
          </text>
          <text x="136" y="213" textAnchor="middle" className="font-body font-bold" fontSize="8.2" fill="#475569">
            (변이 짧아 눈금에 안 닿으면 자로 길게 연장 OK)
          </text>
        </svg>
      );
    }

    /* 6. [핵심 함정] 안쪽 눈금 vs 바깥쪽 눈금 */
    case 'angle4_protractor_scale_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />

          <rect x="8" y="6" width="224" height="26" rx="2" fill={isLight ? '#FFFFFF' : '#DC2626'} stroke={INK} strokeWidth="2" />
          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="11" fill={isLight ? colRed : '#FFFFFF'}>
            안쪽 vs 바깥쪽 눈금 낚시 조심!!
          </text>

          {/* Protractor showing 40 deg vs 140 deg */}
          <rect x="8" y="38" width="224" height="122" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <g transform="translate(120, 134)">
            <path d="M -80 0 A 80 80 0 0 1 80 0 Z" fill={hlBg('#FFFBEB')} stroke={INK} strokeWidth="2" />
            <path d="M -56 0 A 56 56 0 0 1 56 0 Z" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1" />
            <line x1="0" y1="0" x2="92" y2="0" stroke={colGreen} strokeWidth="3" />
            <line x1="0" y1="0" x2="72" y2="-60" stroke={INK} strokeWidth="3" />
            <circle cx="0" cy="0" r="4" fill={INK} />

            {/* Dual scale labels at 40 deg */}
            <text x="86" y="-56" className="font-mono-num font-bold" fontSize="10.5" fill={colRed}>140° ❌</text>
            <text x="48" y="-34" className="font-mono-num font-bold" fontSize="11.5" fill={colGreen}>40° ⭕</text>
            <text x="68" y="-9" className="font-game" fontSize="9.5" fill={colGreen}>0° 여기!</text>
            <text x="-74" y="-9" className="font-mono-num font-bold" fontSize="8.5" fill="#94A3B8">0°</text>
          </g>

          <rect x="8" y="166" width="224" height="56" rx="2" fill={hlBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <Stickman x={28} y={177} scale={0.5} pose="crying" />
          <text x="136" y="185" textAnchor="middle" className="font-game" fontSize="10.2" fill={colRed}>
            뾰족한 각인데 140°면 100% 낚인 것!
          </text>
          <text x="136" y="203" textAnchor="middle" className="font-body font-bold" fontSize="8.8" fill={INK}>
            밑금이 닿은 0° 눈금줄만 따라 읽자! (40° ⭕)
          </text>
          <text x="136" y="216" textAnchor="middle" className="font-body font-bold" fontSize="8.2" fill="#475569">
            90°보다 좁은지 넓은지 먼저 눈으로 체크!
          </text>
        </svg>
      );
    }

    /* 7. 각도기로 원하는 각(예: 65°) 그리기 */
    case 'angle4_draw_angle': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />

          {[
            {
              step: '① 밑변 긋기',
              sub: '자로 한 변 ㄱㄴ 긋기',
              y: 8,
            },
            {
              step: '② 65° 점 찍기',
              sub: '중심=ㄱ, 0°부터 65° 점 ㄷ',
              y: 78,
            },
            {
              step: '③ 이어서 완성!',
              sub: 'ㄱ-ㄷ 연결 후 65° 표기',
              y: 148,
            },
          ].map((item, idx) => (
            <g key={item.step}>
              <rect x="10" y={item.y + 2} width="222" height="62" rx="2" fill={shadowInk} />
              <rect x="8" y={item.y} width="222" height="62" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
              <text x="18" y={item.y + 22} className="font-game" fontSize="11" fill={idx === 2 ? colGreen : colBlue}>
                {item.step}
              </text>
              <text x="18" y={item.y + 42} className="font-body font-bold" fontSize="8.8" fill={INK}>
                {item.sub}
              </text>

              {/* Step Mini Visual on Right */}
              {idx === 0 && (
                <g transform="translate(148, 46)">
                  <line x1="0" y1="0" x2="68" y2="0" stroke={INK} strokeWidth="2.5" />
                  <circle cx="0" cy="0" r="2.8" fill={colRed} />
                  <text x="-4" y="13" className="font-game" fontSize="9" fill={INK}>ㄱ</text>
                  <text x="64" y="13" className="font-game" fontSize="9" fill={INK}>ㄴ</text>
                </g>
              )}
              {idx === 1 && (
                <g transform="translate(182, 128)">
                  <path d="M -34 0 A 34 34 0 0 1 34 0 Z" fill={hlBg('#DBEAFE')} stroke={INK} strokeWidth="1.4" />
                  <line x1="0" y1="0" x2="40" y2="0" stroke={INK} strokeWidth="2" />
                  <circle cx="17" cy="-37" r="3.5" fill={colRed} />
                  <text x="24" y="-33" className="font-game" fontSize="9" fill={colRed}>점 ㄷ 콕!</text>
                </g>
              )}
              {idx === 2 && (
                <g transform="translate(154, 198)">
                  <line x1="0" y1="0" x2="64" y2="0" stroke={INK} strokeWidth="2.5" />
                  <line x1="0" y1="0" x2="26" y2="-40" stroke={colGreen} strokeWidth="2.5" />
                  <path d="M 20 0 A 20 20 0 0 0 10 -17" fill="none" stroke={colRed} strokeWidth="2" />
                  <text x="26" y="-12" className="font-mono-num font-bold" fontSize="10" fill={colRed}>65°</text>
                </g>
              )}
            </g>
          ))}
        </svg>
      );
    }

    /* 8. 각의 분류 — 예각 · 직각 · 둔각 · 평각 */
    case 'angle4_acute_obtuse': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />

          {/* 3 Columns for 예각 / 직각 / 둔각 */}
          <rect x="6" y="8" width="72" height="145" rx="2" fill={hlBg('#DBEAFE')} stroke={INK} strokeWidth="1.8" />
          <text x="42" y="26" textAnchor="middle" className="font-game" fontSize="11.5" fill={colBlue}>예각</text>
          <line x1="16" y1="92" x2="68" y2="92" stroke={INK} strokeWidth="2.4" />
          <line x1="16" y1="92" x2="56" y2="52" stroke={colBlue} strokeWidth="2.4" />
          <path d="M 38 92 A 22 22 0 0 0 32 76" fill="none" stroke={colBlue} strokeWidth="2" />
          <text x="42" y="114" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.5" fill={INK}>0°~90° 사이</text>
          <text x="42" y="132" textAnchor="middle" className="font-body font-bold" fontSize="8.5" fill={colBlue}>뾰족! (예: 45°)</text>

          <rect x="84" y="8" width="72" height="145" rx="2" fill={hlBg('#FEF08A')} stroke={INK} strokeWidth="1.8" />
          <text x="120" y="26" textAnchor="middle" className="font-game" fontSize="11.5" fill={colAmber}>직각</text>
          <line x1="96" y1="92" x2="144" y2="92" stroke={INK} strokeWidth="2.4" />
          <line x1="96" y1="92" x2="96" y2="42" stroke={colAmber} strokeWidth="2.4" />
          <rect x="96" y="79" width="13" height="13" fill="none" stroke={colRed} strokeWidth="1.8" />
          <text x="120" y="114" textAnchor="middle" className="font-mono-num font-bold" fontSize="10" fill={colRed}>딱 90°!</text>
          <text x="120" y="132" textAnchor="middle" className="font-body font-bold" fontSize="8.5" fill={INK}>반듯한 기둥!</text>

          <rect x="162" y="8" width="72" height="145" rx="2" fill={hlBg('#FEE2E2')} stroke={INK} strokeWidth="1.8" />
          <text x="198" y="26" textAnchor="middle" className="font-game" fontSize="11.5" fill={colRed}>둔각</text>
          <line x1="196" y1="92" x2="228" y2="92" stroke={INK} strokeWidth="2.4" />
          <line x1="196" y1="92" x2="168" y2="54" stroke={colRed} strokeWidth="2.4" />
          <path d="M 214 92 A 18 18 0 0 0 185 77" fill="none" stroke={colRed} strokeWidth="2" />
          <text x="198" y="114" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.2" fill={INK}>90°~180° 사이</text>
          <text x="198" y="132" textAnchor="middle" className="font-body font-bold" fontSize="8.5" fill={colRed}>넓적! (예:130°)</text>

          {/* Bottom Strip with Flat 180 */}
          <rect x="6" y="160" width="228" height="62" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <line x1="22" y1="196" x2="94" y2="196" stroke={colGreen} strokeWidth="2.6" />
          <circle cx="58" cy="196" r="3" fill={colRed} />
          <path d="M 42 196 A 16 16 0 0 1 74 196" fill="none" stroke={colGreen} strokeWidth="2" />
          <text x="58" y="177" textAnchor="middle" className="font-game" fontSize="9.5" fill={colGreen}>
            일직선(평각) = 180°
          </text>
          <text x="166" y="185" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            예각 &lt; 직각(90°) &lt; 둔각 &lt; 180°
          </text>
          <text x="166" y="205" textAnchor="middle" className="font-body font-bold" fontSize="8.8" fill="#475569">
            90°보다 좁나? 넓나? 먼저 확인!
          </text>
        </svg>
      );
    }

    /* 9. [경계 함정] 90°와 180°는 예각도 둔각도 아니다! */
    case 'angle4_boundary_90_180_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />

          <rect x="8" y="7" width="224" height="28" rx="2" fill={isLight ? '#FFFFFF' : '#DC2626'} stroke={INK} strokeWidth="2" />
          <text x="120" y="25" textAnchor="middle" className="font-game" fontSize="11.2" fill={isLight ? colRed : '#FFFFFF'}>
            경계 함정: 90° · 180° 는 어디 소속?!
          </text>

          {/* Angle Number Line */}
          <rect x="8" y="42" width="224" height="106" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <line x1="22" y1="88" x2="218" y2="88" stroke={INK} strokeWidth="2.5" />

          {/* Acute zone */}
          <rect x="24" y="64" width="94" height="18" rx="2" fill={hlBg('#DBEAFE')} stroke={colBlue} strokeWidth="1.4" />
          <text x="71" y="77" textAnchor="middle" className="font-game" fontSize="9.5" fill={colBlue}>예각 (1°~89°)</text>

          {/* Obtuse zone */}
          <rect x="122" y="64" width="94" height="18" rx="2" fill={hlBg('#FEE2E2')} stroke={colRed} strokeWidth="1.4" />
          <text x="169" y="77" textAnchor="middle" className="font-game" fontSize="9.5" fill={colRed}>둔각 (91°~179°)</text>

          {/* Open circles at 0, 90, 180 */}
          <circle cx="22" cy="88" r="5" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <circle cx="120" cy="88" r="5.5" fill={hlBg('#FEF08A')} stroke={colRed} strokeWidth="2.2" />
          <circle cx="218" cy="88" r="5" fill="#FFFFFF" stroke={INK} strokeWidth="2" />

          <text x="22" y="108" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.5" fill={INK}>0°</text>
          <text x="120" y="108" textAnchor="middle" className="font-mono-num font-bold" fontSize="10.5" fill={colRed}>90° (직각)</text>
          <text x="210" y="108" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.5" fill={INK}>180°</text>

          <text x="120" y="135" textAnchor="middle" className="font-game" fontSize="10" fill={colRed}>
            89°=예각 ⭕  |  90°=직각!  |  91°=둔각 ⭕
          </text>

          {/* Bottom Rule */}
          <rect x="8" y="155" width="224" height="67" rx="2" fill={hlBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <Stickman x={28} y={170} scale={0.5} pose="panic" />
          <text x="136" y="176" textAnchor="middle" className="font-game" fontSize="10.5" fill={colRed}>
            180°는 둔각이 아니야! (❌)
          </text>
          <text x="136" y="195" textAnchor="middle" className="font-body font-bold" fontSize="9" fill={INK}>
            둔각은 90°보다 크고 180°보다 ‘작은’ 각!
          </text>
          <text x="136" y="211" textAnchor="middle" className="font-body font-bold" fontSize="8.5" fill={colBlue}>
            0° · 90° · 180° 경계값은 예각·둔각 탈락!
          </text>
        </svg>
      );
    }

    /* 10. [실생활 스페셜] 시계 바늘이 이루는 각도 */
    case 'angle4_clock_hands': {
      const clocks = [
        { title: '2시 (2칸)', deg: '60° 예각', hx: 17, hy: -10, col: colBlue, cx: 44 },
        { title: '3시 (3칸)', deg: '90° 직각', hx: 20, hy: 0, col: colGreen, cx: 120 },
        { title: '4시 (4칸)', deg: '120° 둔각', hx: 17, hy: 10, col: colRed, cx: 196 },
      ];
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />

          <rect x="8" y="8" width="224" height="32" rx="2" fill={hlBg('#EDE9FE')} stroke={INK} strokeWidth="2" />
          <text x="120" y="28" textAnchor="middle" className="font-game" fontSize="11.2" fill={colViolet}>
            시계 12칸 = 360° → 1칸 = 30°!
          </text>

          {clocks.map((c) => (
            <g key={c.title}>
              <rect x={c.cx - 34} y="48" width="68" height="106" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
              <circle cx={c.cx} cy="88" r="26" fill={hlBg('#F8FAFC')} stroke={INK} strokeWidth="2" />
              {/* 12 o'clock tick */}
              <text x={c.cx} y="70" textAnchor="middle" className="font-mono-num font-bold" fontSize="7" fill="#64748B">12</text>
              {/* Minute hand to 12, hour hand to angle */}
              <line x1={c.cx} y1="88" x2={c.cx} y2="67" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
              <line x1={c.cx} y1="88" x2={c.cx + c.hx} y2={88 + c.hy} stroke={c.col} strokeWidth="2.6" strokeLinecap="round" />
              <circle cx={c.cx} cy="88" r="2.2" fill={INK} />
              <text x={c.cx} y="130" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>
                {c.title}
              </text>
              <text x={c.cx} y="145" textAnchor="middle" className="font-game" fontSize="10" fill={c.col}>
                {c.deg}
              </text>
            </g>
          ))}

          <rect x="8" y="162" width="224" height="60" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <Stickman x={29} y={175} scale={0.5} pose="hero" />
          <text x="137" y="182" textAnchor="middle" className="font-game" fontSize="10.2" fill={colViolet}>
            공식: 30° × (긴·짧은 바늘 사이 칸 수)
          </text>
          <text x="137" y="200" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.2" fill={INK}>
            5시 = 30°×5 = 150° | 6시 = 30°×6 = 180°
          </text>
          <text x="137" y="214" textAnchor="middle" className="font-body font-bold" fontSize="8.2" fill={colRed}>
            (9시는 작은 쪽 각 3칸 = 90°로 읽기!)
          </text>
        </svg>
      );
    }

    /* 11. 각도 어림하기 — 90°와 45° 기준 */
    case 'angle4_estimate': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />

          <rect x="10" y="10" width="222" height="145" rx="2" fill={shadowInk} />
          <rect x="8" y="8" width="222" height="145" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="119" y="25" textAnchor="middle" className="font-game" fontSize="10.8" fill={colBlue}>
            기준선 90° · 45°로 1초 어림하기!
          </text>

          <g transform="translate(88, 132)">
            {/* Base */}
            <line x1="0" y1="0" x2="108" y2="0" stroke={INK} strokeWidth="2.8" />
            {/* 90 deg dashed guide */}
            <line x1="0" y1="0" x2="0" y2="-92" stroke={colRed} strokeWidth="2" strokeDasharray="4 3" />
            <text x="4" y="-85" className="font-mono-num font-bold" fontSize="9.5" fill={colRed}>90° 기준</text>
            {/* 45 deg dashed guide */}
            <line x1="0" y1="0" x2="66" y2="-66" stroke={colGreen} strokeWidth="2" strokeDasharray="4 3" />
            <text x="69" y="-66" className="font-mono-num font-bold" fontSize="9.5" fill={colGreen}>45° 기준</text>
            {/* Target 60 deg solid */}
            <line x1="0" y1="0" x2="46" y2="-80" stroke={colBlue} strokeWidth="3" />
            <text x="36" y="-84" className="font-game" fontSize="10.5" fill={colBlue}>약 60°!</text>
          </g>

          <rect x="8" y="161" width="222" height="60" rx="2" fill={hlBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <Stickman x={30} y={174} scale={0.52} pose="sunglasses" />
          <text x="138" y="182" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            45°보단 크고 90°보단 작네 → 약 60°!
          </text>
          <text x="138" y="201" textAnchor="middle" className="font-body font-bold" fontSize="8.8" fill={colBlue}>
            어림한 뒤 각도기로 재서 차이가 작을수록 고수!
          </text>
        </svg>
      );
    }

    /* 12. 각도의 합과 차 & 일직선 180° */
    case 'angle4_add_sub': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />

          {/* Left: Addition */}
          <rect x="8" y="8" width="110" height="114" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <text x="63" y="23" textAnchor="middle" className="font-game" fontSize="10" fill={colGreen}>
            ① 각도의 합 (+)
          </text>
          <line x1="20" y1="90" x2="106" y2="90" stroke={INK} strokeWidth="2.2" />
          <line x1="20" y1="90" x2="72" y2="48" stroke={colBlue} strokeWidth="2" />
          <line x1="20" y1="90" x2="34" y2="34" stroke={colRed} strokeWidth="2.2" />
          <text x="68" y="76" className="font-mono-num font-bold" fontSize="9.5" fill={colBlue}>55°</text>
          <text x="41" y="54" className="font-mono-num font-bold" fontSize="9.5" fill={colRed}>70°</text>
          <text x="63" y="111" textAnchor="middle" className="font-mono-num font-bold" fontSize="10.5" fill={colGreen}>
            55°+70°=125°
          </text>

          {/* Right: Subtraction */}
          <rect x="123" y="8" width="109" height="114" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <text x="177.5" y="23" textAnchor="middle" className="font-game" fontSize="10" fill={colBlue}>
            ② 각도의 차 (−)
          </text>
          <text x="177.5" y="50" textAnchor="middle" className="font-mono-num font-bold" fontSize="12" fill={INK}>
            110° − 35°
          </text>
          <line x1="142" y1="60" x2="212" y2="60" stroke={INK} strokeWidth="1.5" />
          <text x="177.5" y="81" textAnchor="middle" className="font-mono-num font-bold" fontSize="14.5" fill={colBlue}>
            = 75°
          </text>
          <text x="177.5" y="106" textAnchor="middle" className="font-body font-bold" fontSize="8.5" fill="#475569">
            큰 각 − 작은 각!
          </text>

          {/* Bottom: Straight line 180 - x */}
          <rect x="8" y="130" width="224" height="92" rx="2" fill={hlBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <text x="120" y="147" textAnchor="middle" className="font-game" fontSize="10.2" fill={colRed}>
            ③ 일직선 위의 빈 각 찾기 (합 = 180°)
          </text>
          <line x1="28" y1="194" x2="212" y2="194" stroke={INK} strokeWidth="2.6" />
          <line x1="120" y1="194" x2="158" y2="154" stroke={colRed} strokeWidth="2.4" />
          <text x="82" y="182" textAnchor="middle" className="font-game" fontSize="11" fill={colBlue}>
            ㄱ = ?
          </text>
          <text x="164" y="182" textAnchor="middle" className="font-mono-num font-bold" fontSize="10.5" fill={INK}>
            50°
          </text>
          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="10.5" fill={colRed}>
            180° − 50° = 130° (1초 컷!)
          </text>
        </svg>
      );
    }

    /* 13. 삼각형 세 각의 크기의 합 = 180° */
    case 'angle4_triangle_180': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />

          {/* Top-Left Triangle */}
          <rect x="8" y="8" width="112" height="122" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <polygon points="64,28 20,108 108,108" fill={hlBg('#DBEAFE')} stroke={INK} strokeWidth="2.2" />
          <text x="64" y="54" textAnchor="middle" className="font-game" fontSize="10" fill={colRed}>ㄱ</text>
          <text x="36" y="102" textAnchor="middle" className="font-game" fontSize="10" fill={colBlue}>ㄴ</text>
          <text x="90" y="102" textAnchor="middle" className="font-game" fontSize="10" fill={colGreen}>ㄷ</text>
          <text x="64" y="124" textAnchor="middle" className="font-body font-bold" fontSize="8.5" fill={INK}>
            세 귀퉁이 싹둑!
          </text>

          {/* Top-Right: Tearing & Merging to 180 */}
          <rect x="125" y="8" width="107" height="122" rx="2" fill={hlBg('#FEF08A')} stroke={INK} strokeWidth="1.8" />
          <text x="178.5" y="26" textAnchor="middle" className="font-game" fontSize="10" fill={colAmber}>
            한 점에 모으면!
          </text>
          <line x1="138" y1="88" x2="219" y2="88" stroke={INK} strokeWidth="2.4" />
          <path d="M 152 88 A 26 26 0 0 1 170 63 L 178.5 88 Z" fill={hlBg('#BFDBFE')} stroke={INK} strokeWidth="1.4" />
          <path d="M 170 63 A 26 26 0 0 1 190 65 L 178.5 88 Z" fill={hlBg('#FECACA')} stroke={INK} strokeWidth="1.4" />
          <path d="M 190 65 A 26 26 0 0 1 205 88 L 178.5 88 Z" fill={hlBg('#A7F3D0')} stroke={INK} strokeWidth="1.4" />
          <text x="178.5" y="106" textAnchor="middle" className="font-game" fontSize="12" fill={colRed}>
            딱 일직선 180°!
          </text>

          {/* Bottom Rule + Example */}
          <rect x="8" y="138" width="224" height="84" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <Stickman x={30} y={154} scale={0.55} pose="hero" />
          <text x="138" y="159" textAnchor="middle" className="font-game" fontSize="11.5" fill={colRed}>
            ㄱ + ㄴ + ㄷ = 무조건 180°!
          </text>
          <text x="138" y="180" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.8" fill={INK}>
            예: 두 각이 50°, 60°면?
          </text>
          <text x="138" y="201" textAnchor="middle" className="font-mono-num font-bold" fontSize="11" fill={colBlue}>
            180° − (50° + 60°) = 70°!
          </text>
        </svg>
      );
    }

    /* 14. 사각형 네 각의 크기의 합 = 360° */
    case 'angle4_quad_360': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />

          {/* Top-Left: Quad split into 2 triangles */}
          <rect x="8" y="8" width="124" height="132" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <polygon points="24,38 112,26 118,116 32,122" fill={hlBg('#FEF9C3')} stroke={INK} strokeWidth="2.2" />
          <line x1="24" y1="38" x2="118" y2="116" stroke={colRed} strokeWidth="2.2" strokeDasharray="4 3" />
          <text x="90" y="62" textAnchor="middle" className="font-game" fontSize="10" fill={colBlue}>180°</text>
          <text x="52" y="102" textAnchor="middle" className="font-game" fontSize="10" fill={colGreen}>180°</text>
          <text x="70" y="135" textAnchor="middle" className="font-body font-bold" fontSize="8.3" fill={colRed}>
            대각선 1개 → 삼각형 2개!
          </text>

          {/* Top-Right: 4 corners form 360 */}
          <rect x="137" y="8" width="95" height="132" rx="2" fill={hlBg('#EDE9FE')} stroke={INK} strokeWidth="1.8" />
          <text x="184.5" y="25" textAnchor="middle" className="font-game" fontSize="10" fill={colViolet}>
            4각 합치면?
          </text>
          <circle cx="184.5" cy="76" r="28" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <line x1="156.5" y1="76" x2="212.5" y2="76" stroke={colViolet} strokeWidth="1.4" />
          <line x1="184.5" y1="48" x2="184.5" y2="104" stroke={colViolet} strokeWidth="1.4" />
          <text x="184.5" y="122" textAnchor="middle" className="font-game" fontSize="12" fill={colRed}>
            한 바퀴 360°!
          </text>

          {/* Bottom Rule + Example */}
          <rect x="8" y="147" width="224" height="75" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <Stickman x={30} y={160} scale={0.52} pose="happy" />
          <text x="138" y="167" textAnchor="middle" className="font-game" fontSize="11.2" fill={colViolet}>
            사각형 네 각의 합 = 180° × 2 = 360°!
          </text>
          <text x="138" y="188" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.5" fill={INK}>
            예: 90° + 90° + 110° + □ = 360°
          </text>
          <text x="138" y="208" textAnchor="middle" className="font-mono-num font-bold" fontSize="10.8" fill={colBlue}>
            □ = 360° − 290° = 70°!
          </text>
        </svg>
      );
    }

    /* 15. [스페셜] 삼각자 각도 조합 & 일직선 콤보 */
    case 'angle4_hidden_straight_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />

          {/* Set Squares Legend */}
          <rect x="8" y="8" width="110" height="106" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <text x="63" y="22" textAnchor="middle" className="font-game" fontSize="9.8" fill={colBlue}>
            삼각자 ① (이등변)
          </text>
          <polygon points="24,96 96,96 24,32" fill={hlBg('#DBEAFE')} stroke={INK} strokeWidth="2" />
          <text x="34" y="88" className="font-mono-num font-bold" fontSize="8.5" fill={colRed}>90°</text>
          <text x="30" y="54" className="font-mono-num font-bold" fontSize="8.5" fill={colBlue}>45°</text>
          <text x="68" y="92" className="font-mono-num font-bold" fontSize="8.5" fill={colBlue}>45°</text>

          <rect x="123" y="8" width="109" height="106" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <text x="177.5" y="22" textAnchor="middle" className="font-game" fontSize="9.8" fill={colGreen}>
            삼각자 ② (길쭉)
          </text>
          <polygon points="140,96 216,96 140,48" fill={hlBg('#D1FAE5')} stroke={INK} strokeWidth="2" />
          <text x="148" y="89" className="font-mono-num font-bold" fontSize="8.5" fill={colRed}>90°</text>
          <text x="146" y="65" className="font-mono-num font-bold" fontSize="8.5" fill={colGreen}>60°</text>
          <text x="184" y="92" className="font-mono-num font-bold" fontSize="8.5" fill={colGreen}>30°</text>

          {/* Bottom Combo Example */}
          <rect x="8" y="122" width="224" height="100" rx="2" fill={hlBg('#FEF9C3')} stroke={INK} strokeWidth="2" />
          <text x="120" y="139" textAnchor="middle" className="font-game" fontSize="10.2" fill={colViolet}>
            두 삼각자를 겹쳐 붙이면?!
          </text>
          <line x1="26" y1="194" x2="214" y2="194" stroke={INK} strokeWidth="2.4" />
          <line x1="120" y1="194" x2="178" y2="152" stroke={colBlue} strokeWidth="2" />
          <line x1="120" y1="194" x2="96" y2="148" stroke={colRed} strokeWidth="2.2" />
          <text x="150" y="186" className="font-mono-num font-bold" fontSize="9.2" fill={colBlue}>30°</text>
          <text x="122" y="166" className="font-mono-num font-bold" fontSize="9.2" fill={colGreen}>45°</text>
          <text x="72" y="178" className="font-game" fontSize="10" fill={colRed}>ㄱ = ?</text>
          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            합친 각 = 45°+30° = 75° → ㄱ = 180°−75° = 105°!
          </text>
        </svg>
      );
    }

    /* 16. [최종 보스] 사각형 360° + 일직선 180° 연쇄 추리 */
    case 'angle4_boss': {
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
            최종 보스! 각도 추리 3관문
          </text>

          {/* 3 Gold-shadowed Boss Challenge Podiums */}
          <g transform="translate(46, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              1관문
            </text>
            <text x="-1" y="6" textAnchor="middle" className="font-game" fontSize="8.6" fill={INK}>
              95+85+115
            </text>
            <text x="-1" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              세 각 합?
            </text>
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              2관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="8.6" fill={INK}>
              360°−295°
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              안쪽 각?
            </text>
          </g>
          <g transform="translate(194, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              3관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              일직선180°
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              바깥 각 ㄱ?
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
            “사각형 360° &amp; 일직선 180°!”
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

    case 'angle4_praise': {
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
            4학년 1학기 2단원 완주!!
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
            멋진 도전자, 각도 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10.2" fill="#334155">
            4-1 각도 개념 포카 완전 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 각도기 마스터 챔피언 등극!!
          </text>
        </svg>
      );
    }
    default:
      return null;
  }
};
