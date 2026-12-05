import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';

interface Prism6ComicSceneProps {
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

export const Prism6ComicScene: React.FC<Prism6ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const softBg = (fullColor: string) => (isInkSaving ? '#FFFFFF' : fullColor);

  switch (sceneType) {
    /* 00: 도감 설명서 */
    case 'prism6_guide': {
      const lightMode = inkMode !== 'full';
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        {
          color: "#2563EB",
          tag: "기본",
          rank: "★ N",
          desc: "각기둥·각뿔기초 (3장)"
        },
        {
          color: "#059669",
          tag: "필살",
          rank: "★★ R",
          desc: "면·꼭·모 공식 (3장)"
        },
        {
          color: "#D97706",
          tag: "핵심",
          rank: "★★★ SR",
          desc: "전개도·밑면주의 (3장)"
        },
        {
          color: "#EA580C",
          tag: "함정·도전",
          rank: "★★★ SR",
          desc: "눕힌도형·모서리 (6장)"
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
            순서: 기둥·뿔 → (+2,×2,×3) → 완주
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

    case 'prism6_prereq_poly': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            [선수학습] 2D 평면도형 vs 3D 입체도형!
          </text>

          <rect x="14" y="34" width="100" height="114" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="64" y="52" textAnchor="middle" className="font-game" fontSize="10.2" fill="#475569">
            평면도형 (2D)
          </text>
          <polygon points="44,104 64,66 84,104" fill="#E2E8F0" stroke={INK} strokeWidth="2" />
          <text x="64" y="128" textAnchor="middle" className="font-game" fontSize="9.5" fill="#475569">
            종이처럼 납작해!
          </text>

          <rect x="126" y="34" width="100" height="114" rx="2" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2.2" />
          <text x="176" y="52" textAnchor="middle" className="font-game" fontSize="10.2" fill="#1D4ED8">
            입체도형 (3D)
          </text>
          <polygon points="154,74 176,62 198,74 176,86" fill="#93C5FD" stroke={INK} strokeWidth="1.8" />
          <polygon points="154,74 176,86 176,114 154,102" fill="#60A5FA" stroke={INK} strokeWidth="1.8" />
          <polygon points="176,86 198,74 198,102 176,114" fill="#3B82F6" stroke={INK} strokeWidth="1.8" />
          <text x="176" y="132" textAnchor="middle" className="font-game" fontSize="9.5" fill="#1D4ED8">
            면·모서리·꼭짓점!
          </text>

          <rect x="16" y="160" width="208" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="182" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            선분으로 둘러싸인 평면도형(다각형)을 쌓으면
          </text>
          <text x="120" y="200" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            각기둥과 각뿔 같은 입체도형이 돼!
          </text>
        </svg>
      );
    }

    /* 02: 각기둥의 뜻 */
    case 'prism6_prism_def': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            각기둥 = 평행·합동인 두 밑면 + 직사각형 옆면!
          </text>

          {/* 삼각기둥 */}
          <g transform="translate(96, 108)">
            <polygon points="-36,-38 0,-56 36,-38" fill="#60A5FA" stroke={INK} strokeWidth="2.2" />
            <polygon points="-36,-38 0,-38 0,34 -36,34" fill="#DBEAFE" stroke={INK} strokeWidth="2.2" />
            <polygon points="0,-38 36,-38 36,34 0,34" fill="#BFDBFE" stroke={INK} strokeWidth="2.2" />
            <polygon points="-36,34 0,16 36,34" fill="none" stroke={INK} strokeWidth="1.6" strokeDasharray="3 2" />
            <line x1="-36" y1="34" x2="36" y2="34" stroke={INK} strokeWidth="2.2" />
          </g>

          <line x1="114" y1="62" x2="150" y2="54" stroke="#1D4ED8" strokeWidth="1.8" />
          <text x="186" y="54" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            밑면 (위·아래)
          </text>
          <text x="186" y="68" textAnchor="middle" className="font-game" fontSize="8.8" fill="#475569">
            평행 &amp; 합동!
          </text>

          <line x1="132" y1="108" x2="154" y2="108" stroke="#047857" strokeWidth="1.8" />
          <text x="188" y="106" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            옆면
          </text>
          <text x="188" y="120" textAnchor="middle" className="font-game" fontSize="9" fill="#047857">
            (모두 직사각형!)
          </text>

          <rect x="16" y="166" width="208" height="48" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="187" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            두 밑면이 수직으로 만나는 옆면 = 직사각형!
          </text>
          <text x="120" y="204" textAnchor="middle" className="font-game" fontSize="9.8" fill="#1D4ED8">
            밑면과 옆면은 언제나 서로 수직(⊥)!
          </text>
        </svg>
      );
    }

    /* 03: 각기둥 이름 짓기 */
    case 'prism6_prism_naming': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            밑면 모양이 각기둥의 이름을 정한다!
          </text>

          {/* 3종 */}
          <rect x="14" y="34" width="66" height="114" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <polygon points="47,50 26,82 68,82" fill="#A7F3D0" stroke={INK} strokeWidth="2" />
          <text x="47" y="106" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            삼각형
          </text>
          <text x="47" y="128" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            → 삼각기둥
          </text>

          <rect x="87" y="34" width="66" height="114" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <rect x="102" y="50" width="36" height="32" fill="#93C5FD" stroke={INK} strokeWidth="2" />
          <text x="120" y="106" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            사각형
          </text>
          <text x="120" y="128" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            → 사각기둥
          </text>

          <rect x="160" y="34" width="66" height="114" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <polygon points="193,46 173,62 181,84 205,84 213,62" fill="#FDE68A" stroke={INK} strokeWidth="2" />
          <text x="193" y="106" textAnchor="middle" className="font-game" fontSize="10.5" fill="#B45309">
            오각형
          </text>
          <text x="193" y="128" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            → 오각기둥
          </text>

          <rect x="16" y="160" width="208" height="54" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="182" textAnchor="middle" className="font-game" fontSize="10.2" fill="#047857">
            옆면은 다 똑같은 직사각형!
          </text>
          <text x="120" y="201" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            오직 평행·합동인 두 밑면 모양만 보면 끝!
          </text>
        </svg>
      );
    }

    /* 04: 눕혀 놓은 밑면 함정 */
    case 'prism6_prism_side_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF7ED')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            주의! 바닥에 닿았다고 무조건 밑면 아님!!
          </text>

          {/* 눕힌 삼각기둥 */}
          <rect x="20" y="34" width="200" height="106" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.2" />
          <polygon points="48,118 74,64 100,118" fill="#FACC15" stroke={INK} strokeWidth="2.2" />
          <polygon points="74,64 166,64 192,118 100,118" fill="#E2E8F0" stroke={INK} strokeWidth="2" />
          <polygon points="140,118 166,64 192,118" fill="#FACC15" opacity="0.55" stroke={INK} strokeWidth="1.6" strokeDasharray="3 2" />
          <text x="74" y="106" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">
            밑면!
          </text>
          <text x="135" y="96" textAnchor="middle" className="font-game" fontSize="9.8" fill="#475569">
            옆면(직사각형)
          </text>

          <Stickman x={46} y={176} scale={0.72} pose="panic" />
          <rect x="78" y="152" width="148" height="60" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="152" y="175" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            바닥(직사각형)은 옆면이야!
          </text>
          <text x="152" y="195" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            평행·합동인 두 삼각형이 진짜 밑면!
          </text>
        </svg>
      );
    }

    /* 05: 각기둥 전개도 */
    case 'prism6_prism_net': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            삼각기둥 전개도: 삼각형 2 + 직사각형 3!
          </text>

          <rect x="20" y="34" width="200" height="122" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          {/* 전개도 */}
          <g transform="translate(120, 96)">
            <rect x="-54" y="-28" width="36" height="56" fill="#D1FAE5" stroke={INK} strokeWidth="1.8" />
            <rect x="-18" y="-28" width="36" height="56" fill="#A7F3D0" stroke={INK} strokeWidth="1.8" />
            <rect x="18" y="-28" width="36" height="56" fill="#D1FAE5" stroke={INK} strokeWidth="1.8" />
            <polygon points="-18,-28 18,-28 0,-56" fill="#6EE7B7" stroke={INK} strokeWidth="1.8" />
            <polygon points="-18,28 18,28 0,56" fill="#6EE7B7" stroke={INK} strokeWidth="1.8" />
            <text x="0" y="4" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">
              옆면 3개
            </text>
          </g>

          <rect x="16" y="166" width="208" height="48" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="187" textAnchor="middle" className="font-game" fontSize="10.2" fill="#047857">
            밑면 변 수 = 직사각형 옆면 개수!
          </text>
          <text x="120" y="204" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            접었을 때 맞닿는 두 모서리 길이는 항상 같아!
          </text>
        </svg>
      );
    }

    /* 06: 각기둥 전개도 함정 */
    case 'prism6_prism_net_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            주의! 각기둥이 안 되는 전개도 2대장!
          </text>

          <rect x="14" y="34" width="100" height="118" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.2" />
          <text x="64" y="52" textAnchor="middle" className="font-game" fontSize="9.8" fill="#DC2626">
            ① 같은 쪽에 밑면 2개!
          </text>
          <polygon points="34,80 54,80 44,62" fill="#FECACA" stroke={INK} strokeWidth="1.6" />
          <polygon points="74,80 94,80 84,62" fill="#FECACA" stroke={INK} strokeWidth="1.6" />
          <rect x="34" y="80" width="60" height="40" fill="#FEE2E2" stroke={INK} strokeWidth="1.8" />
          <text x="64" y="138" textAnchor="middle" className="font-game" fontSize="9" fill="#DC2626">
            뚜껑 겹치고 바닥 뚫림 ✕
          </text>

          <rect x="126" y="34" width="100" height="118" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.2" />
          <text x="176" y="52" textAnchor="middle" className="font-game" fontSize="9.8" fill="#DC2626">
            ② 맞닿는 길이 다름!
          </text>
          <rect x="150" y="64" width="52" height="18" fill="#FECACA" stroke={INK} strokeWidth="1.6" />
          <rect x="150" y="82" width="26" height="36" fill="#FEE2E2" stroke={INK} strokeWidth="1.6" />
          <rect x="176" y="82" width="26" height="36" fill="#FEE2E2" stroke={INK} strokeWidth="1.6" />
          <text x="176" y="138" textAnchor="middle" className="font-game" fontSize="9" fill="#DC2626">
            접으면 길이 안 맞음 ✕
          </text>

          <Stickman x={44} y={178} scale={0.68} pose="crying" />
          <rect x="76" y="166" width="150" height="46" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="151" y="193" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            반대편 밑면 + 맞닿는 길이 일치 필수!
          </text>
        </svg>
      );
    }

    /* 07: n각기둥 공식 */
    case 'prism6_prism_elements_formula': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#B45309">
            ★만능 공식★ n각기둥: (+2, ×2, ×3)!!
          </text>

          <rect x="14" y="34" width="212" height="114" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="60" textAnchor="middle" className="font-game" fontSize="13.5" fill="#1D4ED8">
            면의 수 = n + 2 <tspan fontSize="10" fill="#475569">(위·아래 2 + 옆 n)</tspan>
          </text>
          <line x1="24" y1="72" x2="216" y2="72" stroke="#E2E8F0" strokeWidth="1.5" />
          <text x="120" y="98" textAnchor="middle" className="font-game" fontSize="13.5" fill="#047857">
            꼭짓점 = n × 2 <tspan fontSize="10" fill="#475569">(위 n + 아래 n)</tspan>
          </text>
          <line x1="24" y1="110" x2="216" y2="110" stroke="#E2E8F0" strokeWidth="1.5" />
          <text x="120" y="136" textAnchor="middle" className="font-game" fontSize="13.5" fill="#DC2626">
            모서리 = n × 3 <tspan fontSize="10" fill="#475569">(위n+아래n+기둥n)</tspan>
          </text>

          <rect x="16" y="158" width="208" height="56" rx="2" fill="#FEF3C7" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="180" textAnchor="middle" className="font-game" fontSize="10.5" fill="#B45309">
            예) 오각기둥 (n = 5)
          </text>
          <text x="120" y="200" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            면 7개 | 꼭짓점 10개 | 모서리 15개!
          </text>
        </svg>
      );
    }

    /* 08: 각뿔의 뜻 */
    case 'prism6_pyramid_def': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            각뿔 = 밑면 다각형 1개 + 삼각형 옆면!
          </text>

          <g transform="translate(96, 108)">
            <polygon points="-42,36 -18,16 42,16 18,36" fill="#93C5FD" stroke={INK} strokeWidth="2" />
            <polygon points="0,-52 -42,36 18,36" fill="#DBEAFE" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
            <polygon points="0,-52 18,36 42,16" fill="#BFDBFE" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
            <line x1="0" y1="-52" x2="-18" y2="16" stroke={INK} strokeWidth="1.5" strokeDasharray="3 2" />
            <circle cx="0" cy="-52" r="4" fill="#FACC15" stroke={INK} strokeWidth="1.6" />
          </g>

          <text x="178" y="64" textAnchor="middle" className="font-game" fontSize="10" fill="#B45309">
            각뿔의 꼭짓점
          </text>
          <text x="178" y="102" textAnchor="middle" className="font-game" fontSize="10.2" fill="#047857">
            옆면 = 삼각형!
          </text>
          <text x="178" y="142" textAnchor="middle" className="font-game" fontSize="10.2" fill="#1D4ED8">
            밑면 = 1개!
          </text>

          <rect x="16" y="166" width="208" height="48" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="187" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            사각형 밑면 1개 위에 삼각형이 모이면 사각뿔!
          </text>
          <text x="120" y="204" textAnchor="middle" className="font-game" fontSize="9.8" fill="#1D4ED8">
            삼각형 뾰족한 뿔 모양을 기억하자!
          </text>
        </svg>
      );
    }

    /* 09: 각뿔의 꼭짓점과 높이 */
    case 'prism6_pyramid_naming_height': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            각뿔의 높이 = 꼭짓점에서 밑면에 수직(⊥)!
          </text>

          <g transform="translate(96, 108)">
            <polygon points="-44,36 -18,16 44,16 18,36" fill="#A7F3D0" stroke={INK} strokeWidth="2" />
            <polygon points="0,-52 -44,36 18,36" fill="#D1FAE5" opacity="0.85" stroke={INK} strokeWidth="2.2" />
            <polygon points="0,-52 18,36 44,16" fill="#6EE7B7" opacity="0.85" stroke={INK} strokeWidth="2.2" />
            <line x1="0" y1="-52" x2="0" y2="26" stroke="#DC2626" strokeWidth="2.6" />
            <polyline points="0,18 8,18 8,26" fill="none" stroke="#DC2626" strokeWidth="1.8" />
            <circle cx="0" cy="-52" r="4.5" fill="#FACC15" stroke={INK} strokeWidth="1.6" />
          </g>

          <text x="176" y="72" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            수직 높이 (⊥)
          </text>
          <line x1="100" y1="84" x2="144" y2="70" stroke="#DC2626" strokeWidth="1.8" />

          <rect x="16" y="166" width="208" height="48" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="187" textAnchor="middle" className="font-game" fontSize="10.2" fill="#047857">
            각뿔의 꼭짓점에서 밑면에 수직으로 내린
          </text>
          <text x="120" y="204" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            수선의 길이가 바로 각뿔의 높이!
          </text>
        </svg>
      );
    }

    /* 10: 옆모서리 != 높이 함정 */
    case 'prism6_pyramid_slant_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF7ED')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            주의! 비스듬한 옆모서리 ≠ 높이!!
          </text>

          <g transform="translate(86, 108)">
            <polygon points="-40,34 0,-50 40,34" fill="#FEF3C7" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
            <line x1="0" y1="-50" x2="0" y2="34" stroke="#1D4ED8" strokeWidth="2.8" />
            <polyline points="0,26 8,26 8,34" fill="none" stroke="#1D4ED8" strokeWidth="1.8" />
            <line x1="0" y1="-50" x2="40" y2="34" stroke="#DC2626" strokeWidth="3.2" />
            <text x="-15" y="4" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
              4cm
            </text>
            <text x="34" y="-4" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
              5cm
            </text>
          </g>

          <Stickman x={188} y={96} scale={0.76} pose="panic" armL={[-18, 6]} />

          <rect x="16" y="164" width="208" height="50" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="185" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            옆모서리(5cm) &gt; 높이(4cm)!
          </text>
          <text x="120" y="204" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
            각뿔의 높이는 반드시 직각(⊥) 4cm!
          </text>
        </svg>
      );
    }

    /* 11: n각뿔 공식 */
    case 'prism6_pyramid_elements_formula': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#B45309">
            ★만능 공식★ n각뿔: (+1, +1, ×2)!!
          </text>

          <rect x="14" y="34" width="212" height="114" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="60" textAnchor="middle" className="font-game" fontSize="13.5" fill="#1D4ED8">
            면의 수 = n + 1 <tspan fontSize="10" fill="#475569">(밑면 1 + 옆면 n)</tspan>
          </text>
          <line x1="24" y1="72" x2="216" y2="72" stroke="#E2E8F0" strokeWidth="1.5" />
          <text x="120" y="98" textAnchor="middle" className="font-game" fontSize="13.5" fill="#047857">
            꼭짓점 = n + 1 <tspan fontSize="10" fill="#475569">(바닥 n + 맨위 1)</tspan>
          </text>
          <line x1="24" y1="110" x2="216" y2="110" stroke="#E2E8F0" strokeWidth="1.5" />
          <text x="120" y="136" textAnchor="middle" className="font-game" fontSize="13.5" fill="#DC2626">
            모서리 = n × 2 <tspan fontSize="10" fill="#475569">(바닥 n + 옆 n)</tspan>
          </text>

          <rect x="16" y="158" width="208" height="56" rx="2" fill="#FEF3C7" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="180" textAnchor="middle" className="font-game" fontSize="10.5" fill="#B45309">
            예) 사각뿔 (n = 4)
          </text>
          <text x="120" y="200" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            면 5개 | 꼭짓점 5개 | 모서리 8개!
          </text>
        </svg>
      );
    }

    /* 12: 각기둥 vs 각뿔 비교표 */
    case 'prism6_prism_vs_pyramid': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <text x="120" y="20" textAnchor="middle" className="font-game" fontSize="11.5" fill="#B45309">
            각기둥 vs 각뿔 끝판 비교표!
          </text>

          <rect x="14" y="30" width="212" height="150" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <line x1="14" y1="54" x2="226" y2="54" stroke={INK} strokeWidth="1.8" />
          <line x1="80" y1="30" x2="80" y2="180" stroke={INK} strokeWidth="1.6" />
          <line x1="153" y1="30" x2="153" y2="180" stroke={INK} strokeWidth="1.6" />

          <text x="47" y="46" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            비교
          </text>
          <text x="116" y="46" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
            n각기둥
          </text>
          <text x="190" y="46" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">
            n각뿔
          </text>

          <text x="47" y="74" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            밑면 수
          </text>
          <text x="116" y="74" textAnchor="middle" className="font-game" fontSize="10.2" fill="#1D4ED8">
            2개
          </text>
          <text x="190" y="74" textAnchor="middle" className="font-game" fontSize="10.2" fill="#047857">
            1개
          </text>
          <line x1="14" y1="84" x2="226" y2="84" stroke="#E2E8F0" strokeWidth="1.4" />

          <text x="47" y="102" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            옆면
          </text>
          <text x="116" y="102" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
            직사각형
          </text>
          <text x="190" y="102" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">
            삼각형
          </text>
          <line x1="14" y1="112" x2="226" y2="112" stroke="#E2E8F0" strokeWidth="1.4" />

          <text x="47" y="130" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            면·꼭
          </text>
          <text x="116" y="130" textAnchor="middle" className="font-game" fontSize="10.2" fill="#1D4ED8">
            n+2 / n×2
          </text>
          <text x="190" y="130" textAnchor="middle" className="font-game" fontSize="10.2" fill="#047857">
            n+1 / n+1
          </text>
          <line x1="14" y1="140" x2="226" y2="140" stroke="#E2E8F0" strokeWidth="1.4" />

          <text x="47" y="162" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            모서리
          </text>
          <text x="116" y="162" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            n × 3
          </text>
          <text x="190" y="162" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            n × 2
          </text>

          <rect x="16" y="188" width="208" height="28" rx="2" fill="#FEF3C7" stroke={INK} strokeWidth="2" />
          <text x="120" y="206" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            이 표 1장만 머리에 찍으면 6-1 기하 백점!
          </text>
        </svg>
      );
    }

    /* 13: 면 6개 = 사각기둥 vs 오각뿔 함정 */
    case 'prism6_same_n_diff_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            주의! “면이 6개인 도형” 육각뿔이라 쓰면 땡!
          </text>

          <rect x="14" y="34" width="100" height="114" rx="2" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2.2" />
          <text x="64" y="54" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            각기둥이면 (-2)
          </text>
          <text x="64" y="84" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
            6 − 2 = 4
          </text>
          <text x="64" y="114" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">
            사각기둥!
          </text>
          <text x="64" y="136" textAnchor="middle" className="font-game" fontSize="9" fill="#475569">
            (4 + 2 = 6면)
          </text>

          <rect x="126" y="34" width="100" height="114" rx="2" fill="#ECFDF5" stroke="#059669" strokeWidth="2.2" />
          <text x="176" y="54" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            각뿔이면 (-1)
          </text>
          <text x="176" y="84" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
            6 − 1 = 5
          </text>
          <text x="176" y="114" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">
            오각뿔!
          </text>
          <text x="176" y="136" textAnchor="middle" className="font-game" fontSize="9" fill="#475569">
            (5 + 1 = 6면)
          </text>

          <Stickman x={46} y={178} scale={0.7} pose="panic" />
          <rect x="78" y="160" width="148" height="54" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="152" y="182" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            면 개수에서 밑면 수를 빼야 해!
          </text>
          <text x="152" y="200" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            기둥은 -2, 뿔은 -1 기억하기!
          </text>
        </svg>
      );
    }

    /* 14: 모서리 개수 역추리 */
    case 'prism6_reverse_from_edges': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#6D28D9">
            모서리 개수로 이름 거꾸로 찾기!
          </text>

          <rect x="16" y="34" width="208" height="72" rx="2" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2" />
          <text x="120" y="56" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">
            ① 모서리가 18개인 각기둥은?
          </text>
          <text x="120" y="84" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>
            18 ÷ <tspan fill="#DC2626">3</tspan> = <tspan fill="#1D4ED8">6 → 육각기둥!</tspan>
          </text>

          <rect x="16" y="114" width="208" height="72" rx="2" fill="#FFFFFF" stroke="#059669" strokeWidth="2" />
          <text x="120" y="136" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            ② 모서리가 14개인 각뿔은?
          </text>
          <text x="120" y="164" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>
            14 ÷ <tspan fill="#DC2626">2</tspan> = <tspan fill="#047857">7 → 칠각뿔!</tspan>
          </text>

          <text x="120" y="210" textAnchor="middle" className="font-game" fontSize="10.2" fill="#6D28D9">
            기둥 모서리는 ÷3, 각뿔 모서리는 ÷2!
          </text>
        </svg>
      );
    }

    /* 15: 철사/모서리 합 */
    case 'prism6_wireframe_length': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#6D28D9">
            삼각기둥 모든 모서리 길이 합 구하기!
          </text>

          <g transform="translate(72, 92)">
            <polygon points="-28,-32 0,-46 28,-32" fill="#EDE9FE" stroke="#1D4ED8" strokeWidth="2.2" />
            <polygon points="-28,32 0,18 28,32" fill="#EDE9FE" stroke="#1D4ED8" strokeWidth="2" />
            <line x1="-28" y1="-32" x2="-28" y2="32" stroke="#DC2626" strokeWidth="2.4" />
            <line x1="0" y1="-46" x2="0" y2="18" stroke="#DC2626" strokeWidth="1.8" strokeDasharray="3 2" />
            <line x1="28" y1="-32" x2="28" y2="32" stroke="#DC2626" strokeWidth="2.4" />
            <text x="-20" y="-44" textAnchor="middle" className="font-game" fontSize="9.5" fill="#1D4ED8">
              4cm
            </text>
            <text x="42" y="4" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">
              7cm
            </text>
          </g>

          <rect x="124" y="44" width="102" height="94" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="175" y="66" textAnchor="middle" className="font-game" fontSize="9.8" fill="#1D4ED8">
            밑면 모서리 (6개)
          </text>
          <text x="175" y="84" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            4 × 6 = 24cm
          </text>
          <text x="175" y="106" textAnchor="middle" className="font-game" fontSize="9.8" fill="#DC2626">
            높이 기둥 (3개)
          </text>
          <text x="175" y="124" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            7 × 3 = 21cm
          </text>

          <rect x="16" y="156" width="208" height="54" rx="2" fill="#EDE9FE" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="179" textAnchor="middle" className="font-game" fontSize="11" fill="#6D28D9">
            전체 모서리 9개 길이 합:
          </text>
          <text x="120" y="199" textAnchor="middle" className="font-game" fontSize="13.5" fill="#DC2626">
            24 + 21 = 45cm!
          </text>
        </svg>
      );
    }

    /* 16: 보스전 */
    case 'prism6_boss': {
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
            최종 보스! 각기둥·각뿔 3관문
          </text>

          {/* 3 Gold-shadowed Boss Challenge Podiums */}
          <g transform="translate(46, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              1관문
            </text>
            <text x="-1" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              오각기둥
            </text>
            <text x="-1" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              면+꼭+모=?
            </text>
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              2관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              사각뿔
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              면+꼭+모=?
            </text>
          </g>
          <g transform="translate(194, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              3관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              기둥 − 뿔
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              두 값의 차?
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

          <text x="144" y="120" textAnchor="middle" className="font-game" fontSize="9.4" fill={bossTextColor}>
            “기둥 +2·×2·×3, 뿔 +1·+1·×2!”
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

    case 'prism6_praise':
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
            6학년 1학기 2단원 완주!!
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
            멋진 도전자, 각기둥과 각뿔 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10.2" fill="#334155">
            6-1 각기둥과 각뿔 개념 완전 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 기둥·뿔 공식 챔피언 등극!!
          </text>
        </svg>
      );
    }
  }
};
