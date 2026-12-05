import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';

interface Solid6ComicSceneProps {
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

export const Solid6ComicScene: React.FC<Solid6ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const softBg = (fullColor: string) => (isInkSaving ? '#FFFFFF' : fullColor);

  switch (sceneType) {
    /* 00: 도감 설명서 */
    case 'solid6_guide': {
      const lightMode = inkMode !== 'full';
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        {
          color: "#2563EB",
          tag: "기본",
          rank: "★ N",
          desc: "기둥·뿔·구기초 (4장)"
        },
        {
          color: "#059669",
          tag: "필살",
          rank: "★★ R",
          desc: "회전체·단면비교 (3장)"
        },
        {
          color: "#D97706",
          tag: "핵심",
          rank: "★★★ SR",
          desc: "옆면가로=원주 (2장)"
        },
        {
          color: "#EA580C",
          tag: "함정·도전",
          rank: "★★★ SR",
          desc: "모선>높이·회전 (6장)"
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
            순서: 원기둥·전개도 → 원뿔·구 → 회전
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

    case 'solid6_prereq_prism_vs_cylinder': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            [선수학습] 각진 밑면 vs 둥근 원 밑면!
          </text>

          {/* 왼쪽: 6-1 각기둥/각뿔 */}
          <rect x="14" y="34" width="98" height="148" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="63" y="51" textAnchor="middle" className="font-game" fontSize="10" fill="#475569">
            6-1 각기둥·각뿔
          </text>
          {/* 삼각기둥 */}
          <polygon points="38,76 63,62 88,76" fill="#E2E8F0" stroke={INK} strokeWidth="1.8" />
          <polygon points="38,76 63,76 63,116 38,116" fill="#CBD5E1" stroke={INK} strokeWidth="1.8" />
          <polygon points="63,76 88,76 88,116 63,116" fill="#94A3B8" stroke={INK} strokeWidth="1.8" />
          {/* 사각뿔 */}
          <polygon points="63,128 40,156 86,156" fill="#E2E8F0" stroke={INK} strokeWidth="1.8" />
          <text x="63" y="174" textAnchor="middle" className="font-game" fontSize="9.2" fill="#334155">
            밑면 = 다각형 (각짐)
          </text>

          {/* 오른쪽: 6-2 원기둥/원뿔/구 */}
          <rect x="128" y="34" width="98" height="148" rx="2" fill="#FEFCE8" stroke="#1D4ED8" strokeWidth="2.2" />
          <text x="177" y="51" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
            6-2 원기둥·원뿔·구
          </text>
          {/* 원기둥 */}
          <ellipse cx="155" cy="108" rx="14" ry="5" fill="#93C5FD" stroke={INK} strokeWidth="1.6" />
          <rect x="141" y="72" width="28" height="36" fill="#BFDBFE" />
          <line x1="141" y1="72" x2="141" y2="108" stroke={INK} strokeWidth="1.8" />
          <line x1="169" y1="72" x2="169" y2="108" stroke={INK} strokeWidth="1.8" />
          <ellipse cx="155" cy="72" rx="14" ry="5" fill="#60A5FA" stroke={INK} strokeWidth="1.6" />

          {/* 원뿔 */}
          <ellipse cx="198" cy="108" rx="14" ry="5" fill="#6EE7B7" stroke={INK} strokeWidth="1.6" />
          <path d="M 184 108 L 198 68 L 212 108" fill="#A7F3D0" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />

          {/* 구 */}
          <circle cx="177" cy="140" r="15" fill="#FDE047" stroke={INK} strokeWidth="1.8" />
          <text x="177" y="174" textAnchor="middle" className="font-game" fontSize="9.2" fill="#EA580C">
            밑면·겉면 = 둥근 원!
          </text>

          <rect x="18" y="192" width="204" height="28" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="210" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
            선분 대신 ‘원’과 ‘굽은 면’으로 변신한 입체도형!
          </text>
        </svg>
      );
    }

    /* 02: 원기둥의 뜻과 구성 요소 */
    case 'solid6_cylinder_def': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            원기둥 = 평행·합동인 두 원 + 굽은 옆면!
          </text>

          {/* 큰 원기둥 */}
          <g transform="translate(105, 118)">
            {/* 아래 밑면 (뒤쪽 점선) */}
            <path d="M -38 42 A 38 13 0 0 1 38 42" fill="none" stroke={INK} strokeWidth="1.6" strokeDasharray="4 3" />
            <rect x="-38" y="-42" width="76" height="84" fill="#DBEAFE" />
            <path d="M -38 42 A 38 13 0 0 0 38 42" fill="#93C5FD" stroke={INK} strokeWidth="2.4" />
            <line x1="-38" y1="-42" x2="-38" y2="42" stroke={INK} strokeWidth="2.4" />
            <line x1="38" y1="-42" x2="38" y2="42" stroke={INK} strokeWidth="2.4" />
            {/* 위 밑면 */}
            <ellipse cx="0" cy="-42" rx="38" ry="13" fill="#60A5FA" stroke={INK} strokeWidth="2.4" />

            {/* 수직 높이 표시선 */}
            <line x1="48" y1="-42" x2="48" y2="42" stroke="#DC2626" strokeWidth="2.4" />
            <line x1="42" y1="-42" x2="54" y2="-42" stroke="#DC2626" strokeWidth="2" />
            <line x1="42" y1="42" x2="54" y2="42" stroke="#DC2626" strokeWidth="2" />
            {/* 직각 표시 */}
            <polyline points="48,34 40,34 40,42" fill="none" stroke="#DC2626" strokeWidth="1.8" />
          </g>

          {/* 라벨 화살표 */}
          <line x1="143" y1="68" x2="165" y2="54" stroke="#1D4ED8" strokeWidth="1.8" />
          <text x="195" y="55" textAnchor="middle" className="font-game" fontSize="10.2" fill="#1D4ED8">
            밑면 (위·아래)
          </text>
          <text x="195" y="68" textAnchor="middle" className="font-game" fontSize="8.8" fill="#475569">
            평행 &amp; 합동인 원!
          </text>

          <text x="182" y="122" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            높이 (수직!)
          </text>

          <line x1="65" y1="115" x2="40" y2="115" stroke="#047857" strokeWidth="1.8" />
          <text x="24" y="110" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">
            옆면
          </text>
          <text x="24" y="124" textAnchor="middle" className="font-game" fontSize="8.5" fill="#475569">
            (굽은 면)
          </text>

          <rect x="16" y="186" width="208" height="32" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="206" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            옆면 1개 + 합동인 밑면 2개 → 총 면 3개!
          </text>
        </svg>
      );
    }

    /* 03: 비스듬한 기둥·크기 다른 원 탈락 함정 */
    case 'solid6_cylinder_tilt_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF7ED')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            주의! 닮았지만 원기둥이 아닌 3가지 함정!
          </text>

          {/* 1. 크기 다른 원 (원뿔대) */}
          <g transform="translate(46, 92)">
            <rect x="-32" y="-52" width="64" height="104" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2" />
            <ellipse cx="0" cy="24" rx="22" ry="7" fill="#FCA5A5" stroke={INK} strokeWidth="1.8" />
            <path d="M -22 24 L -12 -22 L 12 -22 L 22 24 Z" fill="#FECACA" stroke={INK} strokeWidth="1.8" />
            <ellipse cx="0" cy="-22" rx="12" ry="4.5" fill="#F87171" stroke={INK} strokeWidth="1.8" />
            <text x="0" y="-36" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">
              ✕ 합동 아님!
            </text>
            <text x="0" y="44" textAnchor="middle" className="font-game" fontSize="8.8" fill="#475569">
              (종이컵 모양)
            </text>
          </g>

          {/* 2. 기울어진 기둥 */}
          <g transform="translate(120, 92)">
            <rect x="-32" y="-52" width="64" height="104" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2" />
            <ellipse cx="-6" cy="24" rx="16" ry="5.5" fill="#FCA5A5" stroke={INK} strokeWidth="1.8" />
            <path d="M -22 24 L -10 -22 L 22 -22 L 10 24 Z" fill="#FECACA" stroke={INK} strokeWidth="1.8" />
            <ellipse cx="6" cy="-22" rx="16" ry="5.5" fill="#F87171" stroke={INK} strokeWidth="1.8" />
            <text x="0" y="-36" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">
              ✕ 비스듬!
            </text>
            <text x="0" y="44" textAnchor="middle" className="font-game" fontSize="8.8" fill="#475569">
              (수직 아님)
            </text>
          </g>

          {/* 3. 평행하지 않은 면 */}
          <g transform="translate(194, 92)">
            <rect x="-32" y="-52" width="64" height="104" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2" />
            <ellipse cx="0" cy="24" rx="17" ry="6" fill="#FCA5A5" stroke={INK} strokeWidth="1.8" />
            <path d="M -17 24 L -17 -26 L 17 -12 L 17 24 Z" fill="#FECACA" stroke={INK} strokeWidth="1.8" />
            <ellipse cx="0" cy="-19" rx="18" ry="6" transform="rotate(22 0 -19)" fill="#F87171" stroke={INK} strokeWidth="1.8" />
            <text x="0" y="-36" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">
              ✕ 평행 아님!
            </text>
            <text x="0" y="44" textAnchor="middle" className="font-game" fontSize="8.8" fill="#475569">
              (삐딱한 면)
            </text>
          </g>

          <Stickman x={44} y={176} scale={0.7} pose="panic" />
          <rect x="76" y="158" width="150" height="54" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="151" y="179" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            원기둥 합격 조건 3박자:
          </text>
          <text x="151" y="198" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            ① 원 ② 평행+합동 ③ 수직!
          </text>
        </svg>
      );
    }

    /* 04: 원기둥의 전개도 */
    case 'solid6_cylinder_net': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            원기둥을 싹둑 펼쳐 보자! (전개도)
          </text>

          {/* 왼쪽: 원기둥 + 가위질 선 */}
          <g transform="translate(52, 114)">
            <ellipse cx="0" cy="34" rx="22" ry="8" fill="#6EE7B7" stroke={INK} strokeWidth="2" />
            <rect x="-22" y="-32" width="44" height="66" fill="#A7F3D0" />
            <line x1="-22" y1="-32" x2="-22" y2="34" stroke={INK} strokeWidth="2" />
            <line x1="22" y1="-32" x2="22" y2="34" stroke={INK} strokeWidth="2" />
            <ellipse cx="0" cy="-32" rx="22" ry="8" fill="#34D399" stroke={INK} strokeWidth="2" />
            <line x1="0" y1="-24" x2="0" y2="42" stroke="#DC2626" strokeWidth="2" strokeDasharray="3 2" />
            <text x="0" y="56" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">
              싹둑!
            </text>
          </g>

          <path d="M 82 114 L 106 114" stroke={INK} strokeWidth="2.6" />
          <polygon points="103,109 112,114 103,119" fill={INK} />

          {/* 오른쪽: 전개도 (원 + 직사각형 + 원) */}
          <g transform="translate(168, 114)">
            <circle cx="-18" cy="-54" r="18" fill="#6EE7B7" stroke={INK} strokeWidth="2.2" />
            <rect x="-48" y="-36" width="96" height="68" fill="#D1FAE5" stroke={INK} strokeWidth="2.2" />
            <circle cx="16" cy="50" r="18" fill="#6EE7B7" stroke={INK} strokeWidth="2.2" />
            <text x="0" y="-4" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
              옆면 =
            </text>
            <text x="0" y="13" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
              직사각형!
            </text>
          </g>

          <rect x="16" y="190" width="208" height="28" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="208" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            합동인 원 2개(위·아래) + 직사각형 1개 = 3조각!
          </text>
        </svg>
      );
    }

    /* 05: 옆면 직사각형 가로 = 밑면 둘레(원주) */
    case 'solid6_net_width_cheat': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <text x="120" y="20" textAnchor="middle" className="font-game" fontSize="11.5" fill="#B45309">
            ★시험 1순위★ 옆면 가로 = 밑면 둘레(원주)!
          </text>

          {/* 전개도 */}
          <g transform="translate(120, 102)">
            {/* 위쪽 원 */}
            <circle cx="0" cy="-48" r="22" fill="#FEF08A" stroke="#DC2626" strokeWidth="2.6" />
            <line x1="-22" y1="-48" x2="22" y2="-48" stroke="#1D4ED8" strokeWidth="2" strokeDasharray="3 2" />
            <text x="0" y="-52" textAnchor="middle" className="font-game" fontSize="9" fill="#1D4ED8">
              지름 4cm
            </text>

            {/* 옆면 직사각형 */}
            <rect x="-78" y="-26" width="156" height="62" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <line x1="-78" y1="-26" x2="78" y2="-26" stroke="#DC2626" strokeWidth="3.6" />
            {/* 아래쪽 원 */}
            <circle cx="0" cy="58" r="22" fill="#FEF08A" stroke={INK} strokeWidth="2" />

            <text x="0" y="0" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
              가로 = 원주 = 4 × 3.14 = 12.56cm!
            </text>
            <text x="0" y="18" textAnchor="middle" className="font-game" fontSize="9.8" fill="#475569">
              (원 테두리를 쫙 펴면 가로와 딱 일치!)
            </text>

            {/* 높이 화살표 */}
            <line x1="88" y1="-26" x2="88" y2="36" stroke="#047857" strokeWidth="2.4" />
            <text x="103" y="8" textAnchor="middle" className="font-game" fontSize="9.8" fill="#047857">
              높이
            </text>
          </g>

          <rect x="16" y="188" width="208" height="32" rx="2" fill={INK} />
          <rect x="14" y="186" width="208" height="32" rx="2" fill="#FEF08A" stroke={INK} strokeWidth="2" />
          <text x="118" y="206" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            옆면 가로 = 지름 × 원주율 | 옆면 세로 = 높이!
          </text>
        </svg>
      );
    }

    /* 06: 전개도 성립 불가 2가지 함정 */
    case 'solid6_net_overlap_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            주의! 절대 원기둥이 안 되는 전개도 2종!
          </text>

          {/* 함정 1: 두 원이 같은 쪽 */}
          <rect x="14" y="34" width="100" height="122" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.2" />
          <text x="64" y="51" textAnchor="middle" className="font-game" fontSize="9.8" fill="#DC2626">
            함정 ① 같은 쪽에 2개!
          </text>
          <circle cx="42" cy="74" r="14" fill="#FECACA" stroke={INK} strokeWidth="1.8" />
          <circle cx="86" cy="74" r="14" fill="#FECACA" stroke={INK} strokeWidth="1.8" />
          <rect x="24" y="88" width="80" height="44" fill="#FEE2E2" stroke={INK} strokeWidth="1.8" />
          <text x="64" y="147" textAnchor="middle" className="font-game" fontSize="9" fill="#DC2626">
            아래 뚜껑 없음! ✕
          </text>

          {/* 함정 2: 가로 길이 불일치 */}
          <rect x="126" y="34" width="100" height="122" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.2" />
          <text x="176" y="51" textAnchor="middle" className="font-game" fontSize="9.8" fill="#DC2626">
            함정 ② 길이 안 맞음!
          </text>
          <circle cx="176" cy="74" r="14" fill="#FECACA" stroke={INK} strokeWidth="1.8" />
          <rect x="158" y="88" width="36" height="44" fill="#FEE2E2" stroke={INK} strokeWidth="1.8" />
          <circle cx="176" cy="142" r="14" fill="#FECACA" stroke={INK} strokeWidth="1.8" />
          <text x="176" y="114" textAnchor="middle" className="font-game" fontSize="8.5" fill="#DC2626">
            너무 짧음!
          </text>

          <Stickman x={44} y={176} scale={0.7} pose="crying" />
          <rect x="78" y="164" width="148" height="48" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="152" y="184" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
            ① 원은 위·아래 반대편!
          </text>
          <text x="152" y="202" textAnchor="middle" className="font-game" fontSize="9.8" fill="#DC2626">
            ② 가로 = 원주 길이 필수!
          </text>
        </svg>
      );
    }

    /* 07: 직사각형 360도 회전 -> 원기둥 */
    case 'solid6_cylinder_rotate': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            직사각형을 한 바퀴 돌리면 원기둥 변신!
          </text>

          {/* 왼쪽: 회전축 + 직사각형 */}
          <g transform="translate(56, 108)">
            <line x1="-18" y1="-52" x2="-18" y2="54" stroke="#DC2626" strokeWidth="2.2" strokeDasharray="4 3" />
            <path d="M -30 -44 C -24 -54, -10 -54, -6 -44" fill="none" stroke="#DC2626" strokeWidth="2" />
            <polygon points="-8,-46 -3,-40 -10,-41" fill="#DC2626" />
            <rect x="-18" y="-36" width="38" height="72" fill="#A7F3D0" stroke={INK} strokeWidth="2.2" />
            <text x="1" y="4" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">
              4cm
            </text>
            <text x="33" y="4" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
              7cm
            </text>
            <text x="0" y="68" textAnchor="middle" className="font-game" fontSize="9" fill="#DC2626">
              회전축 360°!
            </text>
          </g>

          <path d="M 102 108 L 126 108" stroke={INK} strokeWidth="2.6" />
          <polygon points="123,103 132,108 123,113" fill={INK} />

          {/* 오른쪽: 만들어진 원기둥 */}
          <g transform="translate(178, 108)">
            <ellipse cx="0" cy="36" rx="36" ry="11" fill="#6EE7B7" stroke={INK} strokeWidth="2.2" />
            <rect x="-36" y="-36" width="72" height="72" fill="#A7F3D0" opacity="0.85" />
            <line x1="-36" y1="-36" x2="-36" y2="36" stroke={INK} strokeWidth="2.2" />
            <line x1="36" y1="-36" x2="36" y2="36" stroke={INK} strokeWidth="2.2" />
            <ellipse cx="0" cy="-36" rx="36" ry="11" fill="#34D399" stroke={INK} strokeWidth="2.2" />
            <line x1="0" y1="-36" x2="0" y2="36" stroke="#DC2626" strokeWidth="1.8" strokeDasharray="3 2" />
            <line x1="0" y1="36" x2="36" y2="36" stroke="#047857" strokeWidth="2.2" />
            <text x="18" y="31" textAnchor="middle" className="font-game" fontSize="9" fill="#047857">
              반지름 4!
            </text>
            <text x="0" y="64" textAnchor="middle" className="font-game" fontSize="9.8" fill="#DC2626">
              지름 = 4×2 = 8cm!
            </text>
          </g>

          <rect x="16" y="188" width="208" height="30" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="207" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            가로(4cm) = 반지름 → 밑면 지름은 항상 ×2 (8cm)!
          </text>
        </svg>
      );
    }

    /* 08: 원뿔의 뜻과 구성 요소 */
    case 'solid6_cone_def': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            원뿔 = 밑면 원 1개 + 뾰족한 원뿔의 꼭짓점!
          </text>

          <g transform="translate(92, 118)">
            {/* 뒷면 점선 반원 */}
            <path d="M -42 36 A 42 13 0 0 1 42 36" fill="none" stroke={INK} strokeWidth="1.6" strokeDasharray="4 3" />
            <path d="M -42 36 L 0 -54 L 42 36 A 42 13 0 0 1 -42 36 Z" fill="#DBEAFE" stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
            <ellipse cx="0" cy="36" rx="42" ry="13" fill="#93C5FD" opacity="0.65" stroke={INK} strokeWidth="2" />

            {/* 높이 수직선 */}
            <line x1="0" y1="-54" x2="0" y2="36" stroke="#DC2626" strokeWidth="2.4" strokeDasharray="4 2" />
            <polyline points="0,28 8,28 8,36" fill="none" stroke="#DC2626" strokeWidth="1.8" />

            {/* 모선 강조 */}
            <line x1="0" y1="-54" x2="42" y2="36" stroke="#047857" strokeWidth="3.2" />
            {/* 원뿔의 꼭짓점 */}
            <circle cx="0" cy="-54" r="4.5" fill="#FACC15" stroke={INK} strokeWidth="1.8" />
          </g>

          {/* 라벨 */}
          <text x="172" y="58" textAnchor="middle" className="font-game" fontSize="10" fill="#B45309">
            원뿔의 꼭짓점
          </text>
          <line x1="100" y1="64" x2="132" y2="56" stroke="#B45309" strokeWidth="1.8" />

          <text x="178" y="102" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            모선 (비스듬!)
          </text>
          <line x1="120" y1="106" x2="145" y2="100" stroke="#047857" strokeWidth="1.8" />

          <text x="38" y="114" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            높이 (수직)
          </text>
          <line x1="64" y1="112" x2="89" y2="112" stroke="#DC2626" strokeWidth="1.8" />

          <text x="178" y="152" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
            밑면 (원 1개!)
          </text>
          <line x1="136" y1="154" x2="146" y2="152" stroke="#1D4ED8" strokeWidth="1.8" />

          <rect x="16" y="186" width="208" height="32" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="206" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            모선은 셀 수 없이 많고, 모든 모선의 길이는 같아!
          </text>
        </svg>
      );
    }

    /* 09: 모선 길이 != 원뿔의 높이 함정 */
    case 'solid6_cone_slant_vs_height_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF7ED')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            주의! 모선 5cm를 ‘높이 5cm’라고 하면 땡!
          </text>

          <g transform="translate(86, 108)">
            <ellipse cx="0" cy="36" rx="38" ry="11" fill="#FDE68A" stroke={INK} strokeWidth="2" />
            <path d="M -38 36 L 0 -52 L 38 36" fill="#FEF3C7" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
            <line x1="0" y1="-52" x2="0" y2="36" stroke="#1D4ED8" strokeWidth="2.8" />
            <polyline points="0,28 8,28 8,36" fill="none" stroke="#1D4ED8" strokeWidth="1.8" />
            <line x1="0" y1="-52" x2="38" y2="36" stroke="#DC2626" strokeWidth="3.2" />
            <text x="-16" y="4" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">
              4cm
            </text>
            <text x="32" y="-4" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
              5cm
            </text>
            <text x="19" y="31" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">
              3cm
            </text>
          </g>

          <Stickman x={190} y={96} scale={0.78} pose="panic" armL={[-18, 6]} />

          <rect x="16" y="166" width="208" height="50" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="187" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            빗변(모선 5cm) &gt; 수직선(높이 4cm)!
          </text>
          <text x="120" y="206" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
            원뿔의 높이는 반드시 직각(⊥)으로 잰 4cm!
          </text>
        </svg>
      );
    }

    /* 10: 직각삼각형 회전 -> 원뿔 */
    case 'solid6_cone_rotate': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            직각삼각형을 한 바퀴 돌리면 원뿔 변신!
          </text>

          {/* 왼쪽: 회전축 + 직각삼각형 */}
          <g transform="translate(56, 112)">
            <line x1="-18" y1="-54" x2="-18" y2="48" stroke="#DC2626" strokeWidth="2.2" strokeDasharray="4 3" />
            <path d="M -30 -46 C -24 -56, -10 -56, -6 -46" fill="none" stroke="#DC2626" strokeWidth="2" />
            <polygon points="-8,-48 -3,-42 -10,-43" fill="#DC2626" />
            <polygon points="-18,-36 -18,32 24,32" fill="#A7F3D0" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
            <polyline points="-18,24 -10,24 -10,32" fill="none" stroke={INK} strokeWidth="1.6" />
            <text x="-28" y="4" textAnchor="middle" className="font-game" fontSize="9.5" fill="#1D4ED8">
              높이
            </text>
            <text x="3" y="45" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">
              반지름
            </text>
            <text x="14" y="-6" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">
              모선
            </text>
          </g>

          <path d="M 98 112 L 122 112" stroke={INK} strokeWidth="2.6" />
          <polygon points="119,107 128,112 119,117" fill={INK} />

          {/* 오른쪽: 원뿔 */}
          <g transform="translate(178, 112)">
            <ellipse cx="0" cy="32" rx="42" ry="12" fill="#6EE7B7" stroke={INK} strokeWidth="2.2" />
            <path d="M -42 32 L 0 -36 L 42 32" fill="#A7F3D0" opacity="0.88" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
            <line x1="0" y1="-36" x2="0" y2="32" stroke="#1D4ED8" strokeWidth="2" strokeDasharray="3 2" />
            <line x1="0" y1="32" x2="42" y2="32" stroke="#047857" strokeWidth="2.2" />
            <text x="0" y="60" textAnchor="middle" className="font-game" fontSize="9.8" fill="#047857">
              완벽한 원뿔 완성!
            </text>
          </g>

          <rect x="16" y="188" width="208" height="30" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="207" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            축 = 높이 | 바닥 직각변 = 반지름 | 빗변 = 모선!
          </text>
        </svg>
      );
    }

    /* 11: 구의 뜻과 구성 요소 */
    case 'solid6_sphere_def': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            반원을 한 바퀴 돌리면 완벽한 ‘구’!
          </text>

          {/* 왼쪽: 반원 회전 */}
          <g transform="translate(52, 108)">
            <line x1="0" y1="-48" x2="0" y2="48" stroke="#DC2626" strokeWidth="2.2" strokeDasharray="4 3" />
            <path d="M -12 -42 C -6 -52, 8 -52, 12 -42" fill="none" stroke="#DC2626" strokeWidth="2" />
            <path d="M 0 -36 A 36 36 0 0 1 0 36 Z" fill="#BFDBFE" stroke={INK} strokeWidth="2.2" />
            <text x="16" y="54" textAnchor="middle" className="font-game" fontSize="9.5" fill="#1D4ED8">
              반원 360°!
            </text>
          </g>

          <path d="M 96 108 L 118 108" stroke={INK} strokeWidth="2.6" />
          <polygon points="115,103 124,108 115,113" fill={INK} />

          {/* 오른쪽: 구 */}
          <g transform="translate(174, 106)">
            <circle cx="0" cy="0" r="42" fill="#DBEAFE" stroke={INK} strokeWidth="2.4" />
            <ellipse cx="0" cy="0" rx="42" ry="12" fill="none" stroke="#60A5FA" strokeWidth="1.6" strokeDasharray="4 3" />
            <circle cx="0" cy="0" r="3.5" fill="#DC2626" />
            <line x1="0" y1="0" x2="36" y2="-21" stroke="#047857" strokeWidth="2.4" />
            <text x="-2" y="14" textAnchor="middle" className="font-game" fontSize="9" fill="#DC2626">
              구의 중심
            </text>
            <text x="20" y="-18" textAnchor="middle" className="font-game" fontSize="9.2" fill="#047857">
              반지름
            </text>
          </g>

          <rect x="16" y="186" width="208" height="32" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="206" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            구의 중심에서 겉면까지 모든 반지름 길이는 항상 같아!
          </text>
        </svg>
      );
    }

    /* 12: 원 vs 구 & 모서리·꼭짓점 개수 함정 */
    case 'solid6_circle_vs_sphere_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF7ED')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            주의! 모서리·꼭짓점 개수 실수 1위!
          </text>

          {/* 비교 카드 3장 */}
          <rect x="14" y="34" width="212" height="122" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <line x1="14" y1="62" x2="226" y2="62" stroke={INK} strokeWidth="1.8" />
          <line x1="76" y1="34" x2="76" y2="156" stroke={INK} strokeWidth="1.6" />
          <line x1="152" y1="34" x2="152" y2="156" stroke={INK} strokeWidth="1.6" />

          <text x="45" y="52" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            입체도형
          </text>
          <text x="114" y="52" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
            꼭짓점 수
          </text>
          <text x="189" y="52" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
            모서리 수
          </text>

          {/* 원기둥 */}
          <text x="45" y="84" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            원기둥
          </text>
          <text x="114" y="84" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            0개
          </text>
          <text x="189" y="84" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            0개
          </text>
          <line x1="14" y1="94" x2="226" y2="94" stroke="#E2E8F0" strokeWidth="1.4" />

          {/* 원뿔 */}
          <text x="45" y="114" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            원뿔
          </text>
          <text x="114" y="114" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            1개 (꼭짓점!)
          </text>
          <text x="189" y="114" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            0개
          </text>
          <line x1="14" y1="125" x2="226" y2="125" stroke="#E2E8F0" strokeWidth="1.4" />

          {/* 구 */}
          <text x="45" y="145" textAnchor="middle" className="font-game" fontSize="10.5" fill="#B45309">
            구
          </text>
          <text x="114" y="145" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            0개
          </text>
          <text x="189" y="145" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            0개
          </text>

          <Stickman x={44} y={178} scale={0.68} pose="headband" />
          <rect x="76" y="166" width="150" height="46" rx="2" fill="#FEF3C7" stroke={INK} strokeWidth="2" />
          <text x="151" y="185" textAnchor="middle" className="font-game" fontSize="9.8" fill="#DC2626">
            모서리는 ‘면과 면의 선분’!
          </text>
          <text x="151" y="203" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>
            둥근 원 테두리는 모서리가 아니야!
          </text>
        </svg>
      );
    }

    /* 13: 앞·위에서 본 모양 3대장 비교 */
    case 'solid6_three_views': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <text x="120" y="20" textAnchor="middle" className="font-game" fontSize="11.5" fill="#B45309">
            앞에서 본 모양 vs 위에서 본 모양 3대장!
          </text>

          <rect x="14" y="30" width="212" height="150" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <line x1="14" y1="54" x2="226" y2="54" stroke={INK} strokeWidth="1.8" />
          <line x1="68" y1="30" x2="68" y2="180" stroke={INK} strokeWidth="1.6" />
          <line x1="147" y1="30" x2="147" y2="180" stroke={INK} strokeWidth="1.6" />

          <text x="41" y="46" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            도형
          </text>
          <text x="108" y="46" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
            앞에서 보면
          </text>
          <text x="187" y="46" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">
            위에서 보면
          </text>

          {/* 원기둥 */}
          <text x="41" y="80" textAnchor="middle" className="font-game" fontSize="10.2" fill="#1D4ED8">
            원기둥
          </text>
          <rect x="92" y="62" width="32" height="26" fill="#BFDBFE" stroke={INK} strokeWidth="1.8" />
          <circle cx="187" cy="75" r="13" fill="#BFDBFE" stroke={INK} strokeWidth="1.8" />
          <line x1="14" y1="95" x2="226" y2="95" stroke="#E2E8F0" strokeWidth="1.4" />

          {/* 원뿔 */}
          <text x="41" y="122" textAnchor="middle" className="font-game" fontSize="10.2" fill="#047857">
            원뿔
          </text>
          <polygon points="108,101 91,131 125,131" fill="#A7F3D0" stroke={INK} strokeWidth="1.8" />
          <circle cx="187" cy="116" r="13" fill="#A7F3D0" stroke={INK} strokeWidth="1.8" />
          <circle cx="187" cy="116" r="2.6" fill="#DC2626" />
          <line x1="14" y1="138" x2="226" y2="138" stroke="#E2E8F0" strokeWidth="1.4" />

          {/* 구 */}
          <text x="41" y="164" textAnchor="middle" className="font-game" fontSize="10.2" fill="#B45309">
            구
          </text>
          <circle cx="108" cy="159" r="13" fill="#FDE68A" stroke={INK} strokeWidth="1.8" />
          <circle cx="187" cy="159" r="13" fill="#FDE68A" stroke={INK} strokeWidth="1.8" />

          <rect x="16" y="188" width="208" height="30" rx="2" fill="#FEF3C7" stroke={INK} strokeWidth="2" />
          <text x="120" y="207" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            포인트! 원뿔을 위에서 보면 가운데 꼭짓점 점(•)이 찍혀!
          </text>
        </svg>
      );
    }

    /* 14: 칼로 싹둑 단면 모양 비교 */
    case 'solid6_slice_cross_section': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#6D28D9">
            회전축 포함 세로 자르기 vs 수직 가로 자르기!
          </text>

          {/* 위 줄: 회전축 포함 자르기 */}
          <rect x="14" y="32" width="212" height="84" rx="2" fill="#FFFFFF" stroke="#7C3AED" strokeWidth="2" />
          <text x="120" y="48" textAnchor="middle" className="font-game" fontSize="9.8" fill="#6D28D9">
            ① 세로(회전축 포함)로 싹둑! → 원래 돌린 도형×2
          </text>
          <rect x="34" y="58" width="42" height="36" fill="#DDD6FE" stroke={INK} strokeWidth="1.8" />
          <text x="55" y="109" textAnchor="middle" className="font-game" fontSize="9" fill={INK}>
            직사각형
          </text>
          <polygon points="120,58 98,96 142,96" fill="#DDD6FE" stroke={INK} strokeWidth="1.8" />
          <text x="120" y="109" textAnchor="middle" className="font-game" fontSize="9" fill={INK}>
            이등변삼각형
          </text>
          <circle cx="185" cy="77" r="19" fill="#DDD6FE" stroke={INK} strokeWidth="1.8" />
          <text x="185" y="109" textAnchor="middle" className="font-game" fontSize="9" fill={INK}>
            가장 큰 원
          </text>

          {/* 아래 줄: 회전축 수직 자르기 */}
          <rect x="14" y="124" width="212" height="72" rx="2" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
          <text x="120" y="140" textAnchor="middle" className="font-game" fontSize="9.8" fill="#047857">
            ② 가로(회전축에 수직)로 싹둑! → 셋 다 무조건 원!
          </text>
          <circle cx="55" cy="166" r="16" fill="#A7F3D0" stroke={INK} strokeWidth="1.8" />
          <circle cx="120" cy="166" r="14" fill="#A7F3D0" stroke={INK} strokeWidth="1.8" />
          <circle cx="185" cy="166" r="15" fill="#A7F3D0" stroke={INK} strokeWidth="1.8" />

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="9.8" fill="#6D28D9">
            어떤 높이에서 가로로 잘라도 단면은 100% 원이야!
          </text>
        </svg>
      );
    }

    /* 15: 원기둥 전개도 테두리·옆면 넓이 계산 */
    case 'solid6_cylinder_wrap_ribbon': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.2" fill="#6D28D9">
            반지름 3cm, 높이 5cm (원주율 3) 옆면 넓이?
          </text>

          <g transform="translate(120, 96)">
            <circle cx="0" cy="-42" r="20" fill="#EDE9FE" stroke={INK} strokeWidth="2" />
            <line x1="0" y1="-42" x2="20" y2="-42" stroke="#DC2626" strokeWidth="2.2" />
            <text x="10" y="-46" textAnchor="middle" className="font-game" fontSize="8.5" fill="#DC2626">
              3cm
            </text>

            <rect x="-74" y="-22" width="148" height="54" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
            <text x="0" y="0" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">
              가로 = (3×2) × 3 = 18cm!
            </text>
            <text x="0" y="18" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
              세로(높이) = 5cm
            </text>
          </g>

          <rect x="16" y="146" width="208" height="68" rx="2" fill={INK} />
          <rect x="14" y="144" width="208" height="68" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="118" y="165" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            1단계: 반지름 3 → 지름 6 먼저 구하기!
          </text>
          <text x="118" y="184" textAnchor="middle" className="font-game" fontSize="10.2" fill="#1D4ED8">
            2단계: 옆면 가로 = 6 × 3 = 18cm
          </text>
          <text x="118" y="203" textAnchor="middle" className="font-game" fontSize="10.8" fill="#6D28D9">
            3단계: 옆면 넓이 = 18 × 5 = 90cm²!
          </text>
        </svg>
      );
    }

    /* 16: 보스전 */
    case 'solid6_boss': {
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
            최종 보스! 회전체 원뿔 3관문
          </text>

          {/* 3 Gold-shadowed Boss Challenge Podiums */}
          <g transform="translate(46, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              1관문
            </text>
            <text x="-1" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              4cm 축회전
            </text>
            <text x="-1" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              원뿔 높이?
            </text>
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              2관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              빗변 5cm
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              모선 길이?
            </text>
          </g>
          <g transform="translate(194, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              3관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              밑변 3cm
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              밑면 지름?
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
            “축=높이 · 빗변=모선 · 바닥×2!”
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

    case 'solid6_praise':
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
            6학년 2학기 6단원 완주!!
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
            멋진 도전자, 원기둥·뿔·구 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10.2" fill="#334155">
            6-2 원기둥·원뿔·구 완전 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 입체도형 3D 챔피언 등극!!
          </text>
        </svg>
      );
    }
  }
};
