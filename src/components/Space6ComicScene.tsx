import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';

interface Space6ComicSceneProps {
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

const MiniCube: React.FC<{ x: number; y: number; s?: number; top?: string; front?: string; side?: string }> = ({
  x,
  y,
  s = 14,
  top = '#93C5FD',
  front = '#DBEAFE',
  side = '#60A5FA',
}) => {
  const dx = s * 0.45;
  const dy = s * 0.35;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <polygon points={`0,0 ${s},0 ${s + dx},${-dy} ${dx},${-dy}`} fill={top} stroke={INK} strokeWidth="1.5" />
      <rect x="0" y="0" width={s} height={s} fill={front} stroke={INK} strokeWidth="1.5" />
      <polygon points={`${s},0 ${s + dx},${-dy} ${s + dx},${s - dy} ${s},${s}`} fill={side} stroke={INK} strokeWidth="1.5" />
    </g>
  );
};

export const Space6ComicScene: React.FC<Space6ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const softBg = (fullColor: string) => (isInkSaving ? '#FFFFFF' : fullColor);

  switch (sceneType) {
    /* 00: 도감 설명서 */
    case 'space6_guide': {
      const lightMode = inkMode !== 'full';
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        {
          color: "#2563EB",
          tag: "기본",
          rank: "★ N",
          desc: "가려진나무·방향 (2장)"
        },
        {
          color: "#059669",
          tag: "필살",
          rank: "★★ R",
          desc: "위앞옆·층별도면 (4장)"
        },
        {
          color: "#D97706",
          tag: "핵심",
          rank: "★★★ SR",
          desc: "위그림에수쓰기 (2장)"
        },
        {
          color: "#EA580C",
          tag: "함정·도전",
          rank: "★★★ SR",
          desc: "반전·최소최대 (7장)"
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
            순서: 숨은나무·3뷰 → 위수쓰기 → 완주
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

    case 'space6_prereq_cube_views': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            [선수학습] 위 · 앞 · 옆 방향 약속!
          </text>

          <rect x="14" y="34" width="212" height="114" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <MiniCube x={92} y={88} s={20} />
          <MiniCube x={112} y={88} s={20} />
          <MiniCube x={92} y={68} s={20} top="#FDE047" front="#FEF08A" side="#FACC15" />

          <text x="114" y="49" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">↓ 위 (수직 아래로!)</text>
          <text x="112" y="134" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">↑ 앞 (기준 화살표!)</text>
          <text x="186" y="92" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">← 오른쪽 옆</text>

          <rect x="14" y="158" width="212" height="52" rx="2" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2.2" />
          <text x="120" y="180" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            항상 화살표가 가리키는 방향이 ‘앞’!
          </text>
          <text x="120" y="198" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
            내 몸을 ‘앞’ 화살표 자리에 놓고 왼쪽/오른쪽을 보자!
          </text>
        </svg>
      );
    }

    /* 02: 숨은 쌓기나무 */
    case 'space6_hidden_block': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            공중부양 ✕! 2층 아래 1층 받침 찾기!
          </text>

          <rect x="14" y="34" width="212" height="114" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <MiniCube x={58} y={96} s={18} />
          <MiniCube x={76} y={96} s={18} />
          <MiniCube x={76} y={78} s={18} top="#FDE047" front="#FEF08A" side="#FACC15" />
          <MiniCube x={48} y={104} s={18} />

          <text x="164" y="76" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>보이는 블록: 4개?</text>
          <text x="164" y="98" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">숨은 1층 받침: +1개!</text>
          <text x="164" y="122" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">합계 = 5개!</text>

          <rect x="14" y="158" width="212" height="52" rx="2" fill="#FEF08A" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="180" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            2층 블록 아래 1층 자리는 안 보여도 무조건 1개 있어!
          </text>
          <text x="120" y="198" textAnchor="middle" className="font-game" fontSize="10" fill="#B45309">
            (중력 법칙: 쌓기나무는 공중에 뜰 수 없다!)
          </text>
        </svg>
      );
    }

    /* 03: 숨은 나무 함정 */
    case 'space6_hidden_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF7ED')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.2" fill="#C2410C">
            주의! 높은 탑 뒤에 숨은 1층 블록이 있나?!
          </text>

          <rect x="14" y="34" width="100" height="176" rx="2" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
          <text x="64" y="54" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">착각 (✕)</text>
          <MiniCube x={44} y={96} s={18} />
          <MiniCube x={44} y={78} s={18} />
          <MiniCube x={62} y={96} s={18} />
          <text x="64" y="138" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">“뒤엔 아무것도</text>
          <text x="64" y="154" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">없겠지?” → 함정!</text>
          <Stickman x={64} y={180} scale={0.48} pose="panic" />

          <rect x="126" y="34" width="100" height="176" rx="2" fill="#DCFCE7" stroke="#047857" strokeWidth="2.2" />
          <text x="176" y="54" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">확인 (○)</text>
          <rect x="148" y="68" width="26" height="24" fill="#A7F3D0" stroke={INK} strokeWidth="1.5" />
          <rect x="174" y="68" width="26" height="24" fill="#FDE047" stroke={INK} strokeWidth="1.5" />
          <text x="187" y="84" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">숨음!</text>
          <rect x="148" y="92" width="26" height="24" fill="#A7F3D0" stroke={INK} strokeWidth="1.5" />
          <text x="176" y="138" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">‘위에서 본 모양’</text>
          <text x="176" y="154" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">확인해야 정확해!</text>
          <Stickman x={176} y={180} scale={0.48} pose="hero" />
        </svg>
      );
    }

    /* 04: 최소 vs 최대 */
    case 'space6_max_min_guess': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            그림 1개만 볼 때: 최소 개수 vs 최대 개수!
          </text>

          <rect x="14" y="34" width="100" height="118" rx="2" fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="2" />
          <text x="64" y="54" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">최소 개수</text>
          <text x="64" y="76" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>안 보이는 뒷칸은</text>
          <text x="64" y="94" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">0개로 비우기!</text>
          <text x="64" y="132" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>(예: 5개)</text>

          <rect x="126" y="34" width="100" height="118" rx="2" fill="#ECFDF5" stroke="#047857" strokeWidth="2.2" />
          <text x="176" y="54" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">최대 개수</text>
          <text x="176" y="76" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>앞에 가려진 뒤칸도</text>
          <text x="176" y="94" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">앞 높이만큼 채우기!</text>
          <text x="176" y="132" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>(예: 7개)</text>

          <rect x="14" y="162" width="212" height="48" rx="2" fill="#FEF08A" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="191" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            가려진 곳이 없을 때만 딱 1가지 개수로 확정!
          </text>
        </svg>
      );
    }

    /* 05: 핵심 위·앞·옆 3종 세트 */
    case 'space6_three_views': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF3C7')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.8" fill="#B45309">
            ★핵심★ 위 · 앞 · 옆 3방향 모양 읽기!
          </text>

          {/* 위 */}
          <rect x="14" y="36" width="66" height="102" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="47" y="54" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">위</text>
          <rect x="27" y="66" width="20" height="20" fill="#A7F3D0" stroke={INK} strokeWidth="1.5" />
          <rect x="27" y="86" width="20" height="20" fill="#A7F3D0" stroke={INK} strokeWidth="1.5" />
          <rect x="47" y="86" width="20" height="20" fill="#A7F3D0" stroke={INK} strokeWidth="1.5" />
          <text x="47" y="126" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>바닥 전체</text>

          {/* 앞 */}
          <rect x="87" y="36" width="66" height="102" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="54" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">앞</text>
          <rect x="100" y="66" width="20" height="20" fill="#93C5FD" stroke={INK} strokeWidth="1.5" />
          <rect x="100" y="86" width="20" height="20" fill="#93C5FD" stroke={INK} strokeWidth="1.5" />
          <rect x="120" y="86" width="20" height="20" fill="#93C5FD" stroke={INK} strokeWidth="1.5" />
          <text x="120" y="126" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>세로 최고!</text>

          {/* 옆 */}
          <rect x="160" y="36" width="66" height="102" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="193" y="54" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">옆(오)</text>
          <rect x="173" y="66" width="20" height="20" fill="#FCA5A5" stroke={INK} strokeWidth="1.5" />
          <rect x="173" y="86" width="20" height="20" fill="#FCA5A5" stroke={INK} strokeWidth="1.5" />
          <rect x="193" y="86" width="20" height="20" fill="#FCA5A5" stroke={INK} strokeWidth="1.5" />
          <text x="193" y="126" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>가로 최고!</text>

          <rect x="14" y="150" width="212" height="60" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="172" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            가장 높은 층이 뒤의 낮은 층을 완전히 가려!
          </text>
          <text x="120" y="194" textAnchor="middle" className="font-game" fontSize="10.2" fill="#B45309">
            세로줄 최댓값 = 앞 / 가로줄 최댓값 = 오른쪽 옆!
          </text>
        </svg>
      );
    }

    /* 06: 오른쪽 옆 좌우 반전 함정 */
    case 'space6_front_vs_side_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF7ED')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.2" fill="#C2410C">
            주의! 오른쪽 옆에서 본 모양 좌우 반전!
          </text>

          <rect x="14" y="34" width="212" height="68" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="64" y="54" textAnchor="middle" className="font-game" fontSize="9.8" fill="#475569">위 그림 (앞줄 높은 2층)</text>
          <rect x="34" y="60" width="24" height="16" fill="#E2E8F0" stroke={INK} strokeWidth="1.4" />
          <text x="46" y="72" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>1</text>
          <rect x="34" y="76" width="24" height="16" fill="#FCA5A5" stroke={INK} strokeWidth="1.4" />
          <text x="46" y="88" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>2</text>
          <text x="154" y="74" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
            오른쪽 옆에서 보면: 앞줄(2)이 왼쪽!
          </text>

          <rect x="14" y="110" width="100" height="100" rx="2" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
          <text x="64" y="128" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">반대 (✕)</text>
          <rect x="44" y="160" width="18" height="18" fill="#FCA5A5" stroke={INK} strokeWidth="1.4" />
          <rect x="62" y="142" width="18" height="18" fill="#FCA5A5" stroke={INK} strokeWidth="1.4" />
          <rect x="62" y="160" width="18" height="18" fill="#FCA5A5" stroke={INK} strokeWidth="1.4" />
          <text x="64" y="196" textAnchor="middle" className="font-game" fontSize="9" fill="#DC2626">뒤가 왼쪽(오류!)</text>

          <rect x="126" y="110" width="100" height="100" rx="2" fill="#DCFCE7" stroke="#047857" strokeWidth="2.2" />
          <text x="176" y="128" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">정답 (○)</text>
          <rect x="156" y="142" width="18" height="18" fill="#A7F3D0" stroke={INK} strokeWidth="1.4" />
          <rect x="156" y="160" width="18" height="18" fill="#A7F3D0" stroke={INK} strokeWidth="1.4" />
          <rect x="174" y="160" width="18" height="18" fill="#A7F3D0" stroke={INK} strokeWidth="1.4" />
          <text x="176" y="196" textAnchor="middle" className="font-game" fontSize="9" fill="#047857">앞(2)이 왼쪽!</text>
        </svg>
      );
    }

    /* 07: 층별 모양 */
    case 'space6_layer_floor': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            1층 · 2층 · 3층 도면이면 개수 100% 확정!
          </text>

          {[
            { t: '1층 (5개)', cells: [1, 1, 1, 0, 1, 1], bg: '#DBEAFE' },
            { t: '2층 (2개)', cells: [1, 0, 0, 0, 1, 0], bg: '#A7F3D0' },
            { t: '3층 (1개)', cells: [1, 0, 0, 0, 0, 0], bg: '#FEF08A' },
          ].map((fl, fIdx) => (
            <g key={fIdx} transform={`translate(${14 + fIdx * 72}, 38)`}>
              <rect x="0" y="0" width="66" height="92" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
              <text x="33" y="16" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>{fl.t}</text>
              {fl.cells.map((on, cIdx) => (
                <rect
                  key={cIdx}
                  x={11 + (cIdx % 2) * 22}
                  y={24 + Math.floor(cIdx / 2) * 20}
                  width="20"
                  height="18"
                  fill={on ? fl.bg : '#F8FAFC'}
                  stroke={on ? INK : '#CBD5E1'}
                  strokeWidth={on ? 1.5 : 1}
                />
              ))}
            </g>
          ))}

          <rect x="14" y="144" width="212" height="66" rx="2" fill="#FFFFFF" stroke="#047857" strokeWidth="2.2" />
          <text x="120" y="170" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">
            전체 쌓기나무 = 5 + 2 + 1 = 8개!
          </text>
          <text x="120" y="194" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            각 층의 칸 수만 다 더하면 숨은 나무 걱정 끝!
          </text>
        </svg>
      );
    }

    /* 08: 핵심 위 그림 수 쓰기 */
    case 'space6_top_numbers': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF3C7')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.8" fill="#B45309">
            ★핵심★ 위에서 본 모양에 ‘수’ 쓰기 치트키!
          </text>

          <rect x="14" y="34" width="112" height="114" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="70" y="50" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">위 (층수 적기!)</text>
          {[
            { r: 0, c: 0, v: 3, bg: '#FEF08A' },
            { r: 0, c: 1, v: 1, bg: '#DBEAFE' },
            { r: 1, c: 0, v: 2, bg: '#A7F3D0' },
            { r: 1, c: 1, v: 2, bg: '#A7F3D0' },
            { r: 2, c: 0, v: 1, bg: '#DBEAFE' },
          ].map((cell, idx) => (
            <g key={idx}>
              <rect
                x={36 + cell.c * 34}
                y={58 + cell.r * 26}
                width="34"
                height="26"
                fill={cell.bg}
                stroke={INK}
                strokeWidth="1.8"
              />
              <text
                x={53 + cell.c * 34}
                y={76 + cell.r * 26}
                textAnchor="middle"
                className="font-game"
                fontSize="13"
                fill={INK}
              >
                {cell.v}
              </text>
            </g>
          ))}

          <rect x="134" y="34" width="92" height="114" rx="2" fill="#FEF08A" stroke={INK} strokeWidth="2" />
          <text x="180" y="58" textAnchor="middle" className="font-game" fontSize="10.2" fill="#B45309">전체 합:</text>
          <text x="180" y="80" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>3+1+2+2+1</text>
          <text x="180" y="106" textAnchor="middle" className="font-game" fontSize="15" fill="#DC2626">= 9개!</text>
          <text x="180" y="132" textAnchor="middle" className="font-game" fontSize="9.2" fill="#047857">빈칸=0 포함!</text>

          <rect x="14" y="158" width="212" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="180" textAnchor="middle" className="font-game" fontSize="10.2" fill="#1D4ED8">
            세로줄 큰 수 뽑기 = 앞 / 가로줄 큰 수 = 옆!
          </text>
          <text x="120" y="198" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">
            한 방에 전체 개수 + 앞·옆 모양까지 모두 해결!
          </text>
        </svg>
      );
    }

    /* 09: 수만 보고 앞/옆 그리기 */
    case 'space6_top_num_read_front_side': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            최댓값 뽑기: 세로=앞 / 가로=옆!
          </text>

          <rect x="14" y="34" width="212" height="92" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          {/* 2x2 숫자판 */}
          <rect x="34" y="48" width="32" height="28" fill="#FEF08A" stroke={INK} strokeWidth="1.6" />
          <text x="50" y="67" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>3</text>
          <rect x="66" y="48" width="32" height="28" fill="#DBEAFE" stroke={INK} strokeWidth="1.6" />
          <text x="82" y="67" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>1</text>
          <rect x="34" y="76" width="32" height="28" fill="#A7F3D0" stroke={INK} strokeWidth="1.6" />
          <text x="50" y="95" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>2</text>
          <rect x="66" y="76" width="32" height="28" fill="#F1F5F9" stroke={INK} strokeWidth="1.6" />
          <text x="82" y="95" textAnchor="middle" className="font-game" fontSize="13" fill="#94A3B8">0</text>

          <text x="160" y="68" textAnchor="middle" className="font-game" fontSize="10.2" fill="#1D4ED8">
            앞(세로 최댓값): 3층, 1층!
          </text>
          <text x="160" y="92" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            옆(가로 최댓값): 2층, 3층!
          </text>

          <rect x="14" y="138" width="212" height="72" rx="2" fill="#DCFCE7" stroke="#047857" strokeWidth="2.2" />
          <text x="120" y="162" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            줄마다 가장 큰 수만 고르면 높은 기둥만 남아!
          </text>
          <text x="120" y="186" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            (단, 오른쪽 옆은 앞줄 2가 왼쪽, 뒷줄 3이 오른쪽!)
          </text>
        </svg>
      );
    }

    /* 10: 2·3층 도면 함정 */
    case 'space6_floor_2_3_diff_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF7ED')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.2" fill="#C2410C">
            주의! 3층은 1·2층에도 꼭 칸이 있어야 해!
          </text>

          <rect x="14" y="34" width="100" height="176" rx="2" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
          <text x="64" y="54" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">불가능 (✕)</text>
          <text x="64" y="84" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>2층엔 빈칸인데</text>
          <text x="64" y="104" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">3층만 색칠?!</text>
          <text x="64" y="132" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">공중부양 ✕!</text>
          <Stickman x={64} y={178} scale={0.5} pose="panic" />

          <rect x="126" y="34" width="100" height="176" rx="2" fill="#DCFCE7" stroke="#047857" strokeWidth="2.2" />
          <text x="176" y="54" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">가능 (○)</text>
          <text x="176" y="84" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>3층 있는 자리는</text>
          <text x="176" y="104" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">1·2층도 모두 채움!</text>
          <text x="176" y="132" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">1층 ⊇ 2층 ⊇ 3층!</text>
          <Stickman x={176} y={178} scale={0.5} pose="hero" />
        </svg>
      );
    }

    /* 11: 위 모양 없이 앞·옆만으로 최소/최대 */
    case 'space6_missing_top_view': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.2" fill="#6D28D9">
            앞·옆만 볼 때 최소/최대 개수 찾기!
          </text>

          <rect x="14" y="34" width="100" height="114" rx="2" fill="#FFFFFF" stroke="#6D28D9" strokeWidth="2" />
          <text x="64" y="52" textAnchor="middle" className="font-game" fontSize="10.2" fill="#6D28D9">최대 (다 채움)</text>
          {[
            [2, 1],
            [2, 1],
          ].map((row, r) =>
            row.map((v, c) => (
              <g key={`${r}-${c}`}>
                <rect x={34 + c * 30} y={62 + r * 26} width="30" height="26" fill="#DDD6FE" stroke={INK} strokeWidth="1.5" />
                <text x={49 + c * 30} y={80 + r * 26} textAnchor="middle" className="font-game" fontSize="12" fill={INK}>{v}</text>
              </g>
            ))
          )}
          <text x="64" y="134" textAnchor="middle" className="font-game" fontSize="10.2" fill="#6D28D9">합 = 6개</text>

          <rect x="126" y="34" width="100" height="114" rx="2" fill="#FFFFFF" stroke="#047857" strokeWidth="2" />
          <text x="176" y="52" textAnchor="middle" className="font-game" fontSize="10.2" fill="#047857">최소 (대각선!)</text>
          {[
            [2, 0],
            [0, 1],
          ].map((row, r) =>
            row.map((v, c) => (
              <g key={`${r}-${c}`}>
                <rect x={146 + c * 30} y={62 + r * 26} width="30" height="26" fill={v ? '#A7F3D0' : '#F8FAFC'} stroke={INK} strokeWidth="1.5" />
                <text x={161 + c * 30} y={80 + r * 26} textAnchor="middle" className="font-game" fontSize="12" fill={INK}>{v || ''}</text>
              </g>
            ))
          )}
          <text x="176" y="134" textAnchor="middle" className="font-game" fontSize="10.2" fill="#047857">합 = 3개!</text>

          <rect x="14" y="158" width="212" height="52" rx="2" fill="#EDE9FE" stroke="#6D28D9" strokeWidth="2" />
          <text x="120" y="180" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            앞(2,1) · 옆(1,2)가 모두 나오도록 대각선 2칸만 쓰면 최소 3개!
          </text>
          <text x="120" y="198" textAnchor="middle" className="font-game" fontSize="9.8" fill="#6D28D9">
            모든 교차 칸을 조건 최대치로 채우면 최대 6개!
          </text>
        </svg>
      );
    }

    /* 12: 찍은 방향 추리 */
    case 'space6_photo_direction': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            어느 방향(가·나·다·라)에서 찍은 사진일까?
          </text>

          <rect x="14" y="34" width="212" height="114" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <circle cx="120" cy="92" r="24" fill="#FDE047" stroke={INK} strokeWidth="1.8" />
          <text x="120" y="96" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>모형</text>
          <rect x="106" y="72" width="12" height="12" fill="#EF4444" stroke={INK} strokeWidth="1.2" />

          <text x="120" y="54" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">가 (위/북)</text>
          <text x="120" y="136" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">다 (아래/남)</text>
          <text x="52" y="96" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">라 (왼쪽)</text>
          <text x="188" y="96" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">나 (오른쪽)</text>

          <rect x="14" y="158" width="212" height="52" rx="2" fill="#DCFCE7" stroke="#047857" strokeWidth="2.2" />
          <text x="120" y="180" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            포인트① 빨간 탑이 사진의 왼쪽? 오른쪽?
          </text>
          <text x="120" y="198" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">
            포인트② 내 앞에 가까이 보이는 건물부터 찾기!
          </text>
        </svg>
      );
    }

    /* 13: 2x2x2 정육면체 빈칸 퍼즐 */
    case 'space6_combine_blocks': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#6D28D9">
            2×2×2 = 8개 정육면체 빈칸 채우기!
          </text>

          <rect x="14" y="34" width="212" height="106" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="64" y="54" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>현재 (5개)</text>
          <rect x="34" y="64" width="28" height="24" fill="#DDD6FE" stroke={INK} strokeWidth="1.5" />
          <text x="48" y="81" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>2</text>
          <rect x="62" y="64" width="28" height="24" fill="#DDD6FE" stroke={INK} strokeWidth="1.5" />
          <text x="76" y="81" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>1</text>
          <rect x="34" y="88" width="28" height="24" fill="#DDD6FE" stroke={INK} strokeWidth="1.5" />
          <text x="48" y="105" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>2</text>
          <rect x="62" y="88" width="28" height="24" fill="#FEE2E2" stroke="#EF4444" strokeWidth="1.5" strokeDasharray="3 2" />
          <text x="76" y="105" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">0</text>

          <text x="116" y="88" textAnchor="middle" className="font-game" fontSize="14" fill="#6D28D9">+</text>

          <text x="174" y="54" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">필요한 조각 (3개)</text>
          <rect x="144" y="64" width="28" height="24" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
          <rect x="172" y="64" width="28" height="24" fill="#A7F3D0" stroke={INK} strokeWidth="1.5" />
          <text x="186" y="81" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">1</text>
          <rect x="144" y="88" width="28" height="24" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.2" />
          <rect x="172" y="88" width="28" height="24" fill="#A7F3D0" stroke={INK} strokeWidth="1.5" />
          <text x="186" y="105" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">2</text>

          <rect x="14" y="152" width="212" height="58" rx="2" fill="#FEF08A" stroke={INK} strokeWidth="2.2" />
          <text x="120" y="174" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            각 칸을 모두 ‘2층’으로 만드는 짝꿍 찾기!
          </text>
          <text x="120" y="196" textAnchor="middle" className="font-game" fontSize="10.5" fill="#6D28D9">
            (2−현재 숫자)를 쓰면 필요한 블록 모양 완성!
          </text>
        </svg>
      );
    }

    /* 14: 페인트 겉면 */
    case 'space6_surface_paint': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#6D28D9">
            쌓기나무 겉면 페인트칠하기: 면 개수!
          </text>

          <rect x="14" y="34" width="212" height="96" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <MiniCube x={78} y={78} s={20} top="#FDE047" front="#93C5FD" side="#60A5FA" />
          <MiniCube x={98} y={78} s={20} top="#FDE047" front="#93C5FD" side="#60A5FA" />
          <MiniCube x={118} y={78} s={20} top="#FDE047" front="#93C5FD" side="#60A5FA" />
          <text x="120" y="116" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            나무 3개를 일렬로 붙이면 겉면 몇 개?
          </text>

          <rect x="14" y="142" width="212" height="68" rx="2" fill="#EDE9FE" stroke="#6D28D9" strokeWidth="2.2" />
          <text x="120" y="164" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            원래 (6×3=18면) − 붙여서 숨은 4면 = 14면!
          </text>
          <text x="120" y="188" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
            ※ 바닥은 안 칠한다는 조건이 있으면 바닥 3면 더 빼기!
          </text>
        </svg>
      );
    }

    /* 15: 90도 회전 */
    case 'space6_rotate_view': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="11.5" fill="#6D28D9">
            시계 90° 회전하면 앞·옆이 바뀐다!
          </text>

          <rect x="14" y="34" width="96" height="114" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="62" y="52" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>원래</text>
          <rect x="38" y="64" width="48" height="48" fill="#EFF6FF" stroke={INK} strokeWidth="1.6" />
          <text x="62" y="126" textAnchor="middle" className="font-game" fontSize="9.8" fill="#1D4ED8">▲ 앞</text>
          <text x="98" y="92" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">옆</text>

          <text x="120" y="92" textAnchor="middle" className="font-game" fontSize="14" fill="#6D28D9">↻</text>

          <rect x="130" y="34" width="96" height="114" rx="2" fill="#EDE9FE" stroke="#6D28D9" strokeWidth="2.2" />
          <text x="178" y="52" textAnchor="middle" className="font-game" fontSize="10" fill="#6D28D9">시계 90° 후</text>
          <rect x="154" y="64" width="48" height="48" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
          <text x="178" y="126" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">원래 왼쪽→앞!</text>

          <rect x="14" y="158" width="212" height="52" rx="2" fill="#FEF08A" stroke={INK} strokeWidth="2" />
          <text x="120" y="189" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            팁: 위에서 본 모양 숫자판을 시계 90° 돌려서 읽어 봐!
          </text>
        </svg>
      );
    }

    /* 16: 보스전 */
    case 'space6_boss': {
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
            최종 보스! 공간과 입체 3관문
          </text>

          {/* 3 Gold-shadowed Boss Challenge Podiums */}
          <g transform="translate(46, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              1관문
            </text>
            <text x="-1" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              앞줄 (1,1)
            </text>
            <text x="-1" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              앞줄 합?
            </text>
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              2관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              뒷줄 (3,2)
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              뒷줄 합?
            </text>
          </g>
          <g transform="translate(194, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              3관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              전체 총합
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              모두 몇 개?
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
            “위 그림 칸마다 앞·옆 교차!”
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

    case 'space6_praise': {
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
            6학년 2학기 3단원 완주!!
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
            멋진 도전자, 공간과 입체 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10.2" fill="#334155">
            6-2 공간과 입체 개념 완전 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 3D 공간 탐정 챔피언 등극!!
          </text>
        </svg>
      );
    }
    default:
      return null;
  }
};
