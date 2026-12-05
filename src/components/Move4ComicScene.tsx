import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';

interface Move4ComicSceneProps {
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

type JmanPose = 'sunglasses' | 'happy' | 'headband' | 'hero' | 'panic' | 'crying' | 'shock' | 'think' | 'smirk' | 'dizzy';

const Jman: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  flipX?: boolean;
  flipY?: boolean;
  pose?: JmanPose;
  armL?: [number, number];
  armR?: [number, number];
  sweat?: boolean;
  anger?: boolean;
}> = ({
  x,
  y,
  scale = 1,
  rotate = 0,
  flipX = false,
  flipY = false,
  pose = 'sunglasses',
  armL = [-14, 24],
  armR = [14, 10],
  sweat = false,
  anger = false,
}) => {
  const headR = 13.5;
  const isHero = pose === 'hero';
  const hasHeadband = pose === 'headband' || isHero;
  const shoeColor = isHero ? '#FACC15' : '#7C3AED';
  const isShock = pose === 'shock';
  const sx = flipX ? -scale : scale;
  const sy = flipY ? -scale : scale;

  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${sx}, ${sy})`}>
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
      {isShock && (
        <path d="M -9 -14 L -5 -21 L 0 -15 L 5 -21 L 9 -14" fill="none" stroke="#F59E0B" strokeWidth="2" />
      )}
      {sweat && <ellipse cx="-16" cy="-10" rx="2" ry="3.4" fill="#38BDF8" />}
      {anger && (
        <path
          d="M 16 -14 L 21 -14 L 21 -19 M 14 -9 L 19 -9 L 19 -4"
          fill="none"
          stroke="#EF4444"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      <circle cx="0" cy="0" r={headR} fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
      {!isShock && <LoopHair x={0} y={-headR} />}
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
      ) : pose === 'smirk' ? (
        <g>
          <rect x="-10" y="-4" width="8.8" height="5" rx="1.2" fill={INK} />
          <rect x="1.2" y="-4" width="8.8" height="5" rx="1.2" fill={INK} />
          <line x1="-1.2" y1="-1.5" x2="1.2" y2="-1.5" stroke={INK} strokeWidth="1.6" />
          <path d="M -3 6.5 Q 2 7.5 6 3.5" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        </g>
      ) : pose === 'dizzy' ? (
        <g>
          <path d="M -6.5 -3 L -3 -0.5 L -6.5 2 M -2.5 -3 L -5 -0.5 L -2.5 2" fill="none" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
          <path d="M 3 -3 L 6.5 -0.5 L 3 2 M 7 -3 L 4.5 -0.5 L 7 2" fill="none" stroke={INK} strokeWidth="1.4" strokeLinecap="round" />
          <path d="M -4 6 Q -1.5 3.5 0 6 Q 1.5 8.5 4 6" fill="none" stroke={INK} strokeWidth="1.7" strokeLinecap="round" />
        </g>
      ) : pose === 'panic' || pose === 'crying' || isShock ? (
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
      ) : pose === 'think' ? (
        <g>
          <line x1="-7.5" y1="-5" x2="-2.5" y2="-6.5" stroke={INK} strokeWidth="1.5" strokeLinecap="round" />
          <line x1="2.5" y1="-4.5" x2="7.5" y2="-3.5" stroke={INK} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="-4.5" cy="-1.5" r="1.7" fill={INK} />
          <circle cx="4.5" cy="-1.5" r="1.7" fill={INK} />
          <path d="M -3 5 Q 1 4 4 6" fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
        </g>
      ) : (
        <g>
          <circle cx="-4.6" cy="-1.8" r="1.9" fill={INK} />
          <circle cx="4.6" cy="-1.8" r="1.9" fill={INK} />
          <path d="M -4 4.8 Q 0 8.2 4 4.8" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}
      <line x1="0" y1={headR} x2="0" y2="36" stroke={INK} strokeWidth="3.8" strokeLinecap="round" />
      {isShock && (
        <>
          <line x1="-6" y1="20" x2="6" y2="20" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
          <line x1="-5" y1="26" x2="5" y2="26" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
          <line x1="-4" y1="32" x2="4" y2="32" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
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

/** Signature asymmetric ㄱ/F flag shape with red nose dot so flips vs rotations are unmistakable */
const GiyeokFlagShape: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotate?: number;
  flipX?: boolean;
  flipY?: boolean;
  fill?: string;
  dotFill?: string;
  dashed?: boolean;
}> = ({
  x,
  y,
  scale = 1,
  rotate = 0,
  flipX = false,
  flipY = false,
  fill = '#FDE047',
  dotFill = '#EF4444',
  dashed = false,
}) => {
  const sx = flipX ? -scale : scale;
  const sy = flipY ? -scale : scale;
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${sx}, ${sy})`}>
      <path
        d="M -14 -20 L 16 -20 L 16 -8 L -2 -8 L -2 20 L -14 20 Z"
        fill={fill}
        stroke={INK}
        strokeWidth="2.2"
        strokeLinejoin="round"
        strokeDasharray={dashed ? '3.5 2.5' : undefined}
      />
      {/* Asymmetric beak tip + red orientation dot */}
      <circle cx="10" cy="-14" r="3" fill={dotFill} stroke={INK} strokeWidth="1.2" />
      <path d="M -8 14 L -8 -14 L 3 -14" fill="none" stroke={INK} strokeWidth="1.4" strokeLinecap="round" opacity="0.45" />
    </g>
  );
};

/** Sharp drop-shadow comic speech bubble matching 3-2-4 분수 */
const ComicBubble: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  shadowColor?: string;
  tailPoints?: string;
  children: React.ReactNode;
}> = ({ x, y, w, h, shadowColor = '#FACC15', tailPoints, children }) => (
  <g>
    <rect x={x + 3} y={y + 3} width={w} height={h} rx="2" fill={shadowColor} />
    <rect x={x} y={y} width={w} height={h} rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.3" />
    {tailPoints && (
      <>
        <polygon points={tailPoints} fill="#FFFFFF" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        {/* clean join cover line inside bubble */}
        <line x1={x + 4} y1={y + h} x2={x + w - 4} y2={y + h} stroke="#FFFFFF" strokeWidth="2.6" />
      </>
    )}
    {children}
  </g>
);

export const Move4ComicScene: React.FC<Move4ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const isBw = inkMode === 'bw_worksheet';
  const softBg = (fullColor: string) => (isInkSaving ? '#FFFFFF' : fullColor);
  const shadowInk = isInkSaving ? '#CBD5E1' : INK;
  const bubbleShadow = isInkSaving ? '#E2E8F0' : '#FACC15';

  switch (sceneType) {
    /* 00: 도감 설명서 — J-man이 ㄱ도형을 밀고·뒤집고·돌리는 만화 표지 */
    case 'move4_guide': {
      const lightMode = inkMode !== 'full';
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        {
          color: "#2563EB",
          tag: "기본",
          rank: "★ N",
          desc: "밀기·뒤집기·돌림 (6장)"
        },
        {
          color: "#059669",
          tag: "필살",
          rank: "★★ R",
          desc: "90·180°회전 (4장)"
        },
        {
          color: "#D97706",
          tag: "핵심",
          rank: "★★★ SR",
          desc: "무늬규칙·원리 (3장)"
        },
        {
          color: "#EA580C",
          tag: "함정",
          rank: "★★★ SR",
          desc: "시계반시계·뒤집 (4장)"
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
            순서: 밀기 → 뒤집기 → 돌리기·완주
          </text>

          {/* 2. Role & Rarity Table */}
          <rect x="12" y="94" width="220" height="128" rx="2" fill={guideShadow} />
          <rect x="10" y="92" width="220" height="128" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="20" y="109" className="font-game" fontSize="10.5" fill={INK}>
            역할 &amp; 희귀도 피라미드 (표지 1 + 19장)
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

    case 'move4_prereq_dir': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.5" />

          {/* Left: Baby J-man holding 4-way sign */}
          <text x="64" y="24" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            ① 직선 4방향!
          </text>
          {/* 4-direction cross */}
          <g transform="translate(64, 96)">
            <path d="M 0 -46 L 0 -22" stroke="#2563EB" strokeWidth="3.5" strokeLinecap="round" />
            <polygon points="-5,-42 0,-52 5,-42" fill="#2563EB" />
            <text x="0" y="-56" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">위</text>

            <path d="M 0 22 L 0 46" stroke="#2563EB" strokeWidth="3.5" strokeLinecap="round" />
            <polygon points="-5,42 0,52 5,42" fill="#2563EB" />
            <text x="0" y="64" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">아래</text>

            <path d="M -22 0 L -46 0" stroke="#EA580C" strokeWidth="3.5" strokeLinecap="round" />
            <polygon points="-42,-5 -52,0 -42,5" fill="#EA580C" />
            <text x="-48" y="-10" textAnchor="middle" className="font-game" fontSize="11" fill="#EA580C">왼</text>

            <path d="M 22 0 L 46 0" stroke="#EA580C" strokeWidth="3.5" strokeLinecap="round" />
            <polygon points="42,-5 52,0 42,5" fill="#EA580C" />
            <text x="48" y="-10" textAnchor="middle" className="font-game" fontSize="11" fill="#EA580C">오</text>

            <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <LoopHair x={0} y={-14} />
            <circle cx="-4" cy="-2" r="1.6" fill={INK} />
            <circle cx="4" cy="-2" r="1.6" fill={INK} />
            <path d="M -3 4 Q 0 7 3 4" fill="none" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
          </g>

          <line x1="124" y1="24" x2="124" y2="180" stroke="#FDE68A" strokeWidth="2.2" strokeDasharray="4 3" />

          {/* Right: Clock Dial + spinning J-man */}
          <text x="182" y="24" textAnchor="middle" className="font-game" fontSize="11.5" fill="#B45309">
            ② 회전 2방향!
          </text>
          <g transform="translate(182, 86)">
            <circle cx="0" cy="0" r="38" fill="#FFFFFF" stroke={INK} strokeWidth="2.5" />
            <text x="0" y="-25" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>12</text>
            <text x="27" y="4" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>3</text>
            <text x="0" y="32" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>6</text>
            <text x="-27" y="4" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>9</text>
            {/* Clockwise red arrow */}
            <path d="M 10 -20 A 22 22 0 0 1 22 4" fill="none" stroke="#DC2626" strokeWidth="2.8" strokeLinecap="round" />
            <polygon points="18,4 26,6 24,-2" fill="#DC2626" />
            {/* Counter-clockwise blue arrow */}
            <path d="M -10 -20 A 22 22 0 0 0 -22 4" fill="none" stroke="#2563EB" strokeWidth="2.8" strokeLinecap="round" />
            <polygon points="-18,4 -26,6 -24,-2" fill="#2563EB" />
            <circle cx="0" cy="0" r="3" fill={INK} />
          </g>

          <rect x="136" y="134" width="94" height="44" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="183" y="152" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            ▶ 시계 방향 (12→3)
          </text>
          <text x="183" y="170" textAnchor="middle" className="font-game" fontSize="10.5" fill="#2563EB">
            ◀ 반대 방향 (12→9)
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            어디로 가고 어느 쪽으로 도는지 방향부터 딱!
          </text>
        </svg>
      );
    }

    /* 02: 도형 밀기 ① 바나나 껍질 쓱~ 미끄러져도 모양·방향 불변! */
    case 'move4_slide_birth': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          {/* Ice floor */}
          <rect x="0" y="182" width="240" height="48" fill={softBg('#DBEAFE')} />
          <line x1="0" y1="182" x2="240" y2="182" stroke={INK} strokeWidth="2.5" />

          {/* Ghost original position */}
          <GiyeokFlagShape x={46} y={96} scale={0.9} fill="#FFFFFF" dotFill="#94A3B8" dashed />
          {/* Speed motion lines */}
          <line x1="72" y1="84" x2="122" y2="84" stroke="#38BDF8" strokeWidth="2.4" strokeDasharray="5 3" />
          <line x1="72" y1="98" x2="128" y2="98" stroke="#2563EB" strokeWidth="3" />
          <polygon points="124,93 134,98 124,103" fill="#2563EB" />
          <line x1="72" y1="112" x2="118" y2="112" stroke="#38BDF8" strokeWidth="2.4" strokeDasharray="5 3" />

          {/* Slid shape (identical!) */}
          <GiyeokFlagShape x={160} y={96} scale={0.9} fill={softBg('#FDE047')} />

          {/* J-man slipping on banana peel pushing it */}
          <Jman x={198} y={128} scale={0.86} pose="panic" armL={[-20, 4]} armR={[14, 18]} sweat />
          {/* Banana peel */}
          <path d="M 186 180 Q 198 172 212 180 Q 204 185 190 183 Z" fill={softBg('#FACC15')} stroke={INK} strokeWidth="1.6" />

          {/* Speech bubble */}
          <ComicBubble x={14} y={12} w={212} h={42} shadowColor={bubbleShadow}>
            <text x="120" y="30" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">
              “끼야악!! 얼음판 위에서 쓱~ 밀렸다!”
            </text>
            <text x="120" y="46" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
              위치만 이동! 모양·크기·방향은 100% 그대로!
            </text>
          </ComicBubble>

          <text x="120" y="212" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1E40AF">
            밀기는 고개 안 돌리고 위치만 쓱 옮기기!
          </text>
        </svg>
      );
    }

    /* 03: 필살! 모눈종이 밀기 = 꼭짓점 한 개만 점 찍어 이동! */
    case 'move4_slide_count_dots': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />

          {/* Grid background */}
          {Array.from({ length: 10 }, (_, i) => (
            <line key={`v-${i}`} x1={20 + i * 22} y1="42" x2={20 + i * 22} y2="176" stroke="#CBD5E1" strokeWidth="1" />
          ))}
          {Array.from({ length: 7 }, (_, i) => (
            <line key={`h-${i}`} x1="20" y1={42 + i * 22} x2="218" y2={42 + i * 22} stroke="#CBD5E1" strokeWidth="1" />
          ))}
          <rect x="20" y="42" width="198" height="132" fill="none" stroke={INK} strokeWidth="2" />

          {/* Original triangle */}
          <polygon points="42,64 42,108 86,108" fill={softBg('#BAE6FD')} stroke={INK} strokeWidth="2.2" />
          {/* Red tracking dot at top vertex (42, 64) */}
          <circle cx="42" cy="64" r="5" fill="#EF4444" stroke={INK} strokeWidth="1.4" />

          {/* Red path: right 4 grid units (42 -> 130), down 2 grid units (64 -> 108) */}
          <path d="M 47 64 L 125 64" stroke="#EF4444" strokeWidth="2.6" strokeDasharray="4 2" />
          <text x="86" y="57" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            오른쪽 4칸!
          </text>
          <path d="M 130 68 L 130 102" stroke="#EF4444" strokeWidth="2.6" strokeDasharray="4 2" />
          <polygon points="126,99 130,106 134,99" fill="#EF4444" />
          <text x="157" y="88" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            아래 2칸!
          </text>

          {/* Target triangle */}
          <polygon points="130,108 130,152 174,152" fill={softBg('#86EFAC')} stroke={INK} strokeWidth="2.4" />
          <circle cx="130" cy="108" r="5" fill="#EF4444" stroke={INK} strokeWidth="1.4" />

          {/* Smug sunglasses J-man */}
          <Jman x={202} y={118} scale={0.76} pose="sunglasses" armL={[-16, 8]} armR={[12, 16]} />

          <ComicBubble x={12} y={8} w={216} h={28} shadowColor={bubbleShadow}>
            <text x="120" y="27" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">
              비법: 빨간 점 하나만 찍고 칸 수 세어!
            </text>
          </ComicBubble>

          <text x="120" y="206" textAnchor="middle" className="font-game" fontSize="12.5" fill="#047857">
            꼭짓점 한 개 이동 → 나머지 변 슥 이어 그리면 끝!
          </text>
        </svg>
      );
    }

    /* 04: 함정! 밀었는데 돌아가면 땡! 해골 감전 J-man */
    case 'move4_slide_trap': {
      const skelStroke = isInkSaving ? INK : '#FFFFFF';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={isInkSaving ? '#FFFFFF' : '#1E293B'} />
          <rect x="0" y="186" width="240" height="44" fill={isInkSaving ? '#F8FAFC' : '#334155'} />
          <line x1="0" y1="186" x2="240" y2="186" stroke={isInkSaving ? INK : '#94A3B8'} strokeWidth="2" />

          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="12.5" fill={isBw ? INK : isInkSaving ? '#DC2626' : '#FEF08A'}>
            “오른쪽으로 밀었는데... 왜 누워있냐?!”
          </text>

          {/* Left: original shape */}
          <GiyeokFlagShape x={48} y={76} scale={0.85} fill={softBg('#FDE047')} />
          <path d="M 76 76 L 118 76" stroke={isBw ? INK : '#38BDF8'} strokeWidth="3" />
          <polygon points="114,71 124,76 114,81" fill={isBw ? INK : '#38BDF8'} />

          {/* Right: rotated fake! with big red X */}
          <GiyeokFlagShape x={166} y={76} scale={0.85} rotate={90} fill={softBg('#FCA5A5')} />
          <line x1="138" y1="48" x2="196" y2="104" stroke="#EF4444" strokeWidth="4.5" strokeLinecap="round" />
          <line x1="196" y1="48" x2="138" y2="104" stroke="#EF4444" strokeWidth="4.5" strokeLinecap="round" />
          <text x="167" y="122" textAnchor="middle" className="font-game" fontSize="11" fill={isInkSaving ? '#DC2626' : '#FCA5A5'}>
            이건 돌리기 사기!
          </text>

          {/* Lightning + Skeleton Shock J-man */}
          <path d="M 52 106 L 42 118 L 54 120 L 44 132" fill="none" stroke={isBw ? INK : '#FACC15'} strokeWidth="2.8" strokeLinecap="round" />
          <g transform="translate(46, 138)">
            <path d="M -9 -14 L -5 -21 L 0 -15 L 5 -21 L 9 -14" fill="none" stroke={skelStroke} strokeWidth="2" />
            <circle cx="0" cy="0" r="13" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
            <circle cx="-4.5" cy="-2" r="2" fill={INK} />
            <circle cx="4.5" cy="-2" r="2" fill={INK} />
            <line x1="0" y1="13" x2="0" y2="34" stroke={skelStroke} strokeWidth="3.8" strokeLinecap="round" />
            <line x1="-6" y1="20" x2="6" y2="20" stroke={skelStroke} strokeWidth="2.2" />
            <line x1="-5" y1="26" x2="5" y2="26" stroke={skelStroke} strokeWidth="2.2" />
            <path d="M 0 18 L -16 11 M 0 18 L 16 11" stroke={skelStroke} strokeWidth="3" strokeLinecap="round" />
            <line x1="0" y1="34" x2="-8" y2="48" stroke={skelStroke} strokeWidth="3.2" strokeLinecap="round" />
            <line x1="0" y1="34" x2="8" y2="48" stroke={skelStroke} strokeWidth="3.2" strokeLinecap="round" />
            <ellipse cx="-10" cy="49" rx="5" ry="2.8" fill="#7C3AED" stroke={INK} strokeWidth="1.2" />
            <ellipse cx="10" cy="49" rx="5" ry="2.8" fill="#7C3AED" stroke={INK} strokeWidth="1.2" />
          </g>

          <ComicBubble x={86} y={132} w={142} h={46} shadowColor={bubbleShadow}>
            <text x="157" y="151" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
              찌릿!! 밀기는 절대
            </text>
            <text x="157" y="168" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
              고개(방향) 안 바뀜!!
            </text>
          </ComicBubble>

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="12" fill={isBw ? INK : isInkSaving ? '#B45309' : '#FEF08A'}>
            살짝이라도 돌아가면 무조건 밀기 땡!
          </text>
        </svg>
      );
    }

    /* 05: 도형 뒤집기 ① 거울 데칼코마니! */
    case 'move4_flip_mirror': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.5" />

          {/* Folded sketchbook / mirror line */}
          <rect x="20" y="42" width="200" height="122" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <line x1="120" y1="34" x2="120" y2="174" stroke="#EF4444" strokeWidth="3" strokeDasharray="5 3" />
          <text x="120" y="28" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
            거울선(접는 선)!
          </text>

          {/* Left butterfly wing / flag close to mirror */}
          <GiyeokFlagShape x={82} y={102} scale={0.95} fill={softBg('#FDE047')} dotFill="#2563EB" />
          {/* Right decalcomania mirror image */}
          <GiyeokFlagShape x={158} y={102} scale={0.95} flipX fill={softBg('#FCA5A5')} dotFill="#2563EB" />

          {/* Distance match arrows */}
          <path d="M 98 88 L 120 88" stroke="#2563EB" strokeWidth="2" />
          <path d="M 120 88 L 142 88" stroke="#2563EB" strokeWidth="2" />
          <text x="109" y="81" textAnchor="middle" className="font-game" fontSize="9.5" fill="#1D4ED8">딱 붙음</text>
          <text x="132" y="81" textAnchor="middle" className="font-game" fontSize="9.5" fill="#1D4ED8">딱 붙음</text>

          {/* Cute peeking J-man holding edge of paper */}
          <Jman x={34} y={142} scale={0.74} pose="happy" armL={[-10, 14]} armR={[16, -2]} />

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="12.5" fill="#B45309">
            거울선에 가까운 쪽은 가깝게 데칼코마니 짝!
          </text>
        </svg>
      );
    }

    /* 06: 왼쪽·오른쪽으로 뒤집기 — 거울 속 하이파이브 개그! */
    case 'move4_flip_lr': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.5" />

          {/* Mirror in center */}
          <line x1="120" y1="18" x2="120" y2="192" stroke="#2563EB" strokeWidth="3" strokeDasharray="6 3" />
          <text x="120" y="14" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">
            왼 ◀ 거울 ▶ 오
          </text>

          {/* Left J-man raising RIGHT arm */}
          <Jman x={64} y={120} scale={0.86} pose="sunglasses" armL={[-14, 24]} armR={[20, -4]} />
          <text x="64" y="62" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            오른손 번쩍!
          </text>
          {/* Real ㄱ shape */}
          <GiyeokFlagShape x={64} y={40} scale={0.65} fill={softBg('#FDE047')} />

          {/* Right Mirror J-man raising LEFT arm! */}
          <Jman x={176} y={120} scale={0.86} flipX pose="smirk" armL={[-14, 24]} armR={[20, -4]} />
          <text x="176" y="62" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            거울 속은 왼손?!
          </text>
          <GiyeokFlagShape x={176} y={40} scale={0.65} flipX fill={softBg('#BAE6FD')} />

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="12.5" fill={INK}>
            좌우 뒤집기 = 위아래 그대로, 왼·오만 반전!
          </text>
        </svg>
      );
    }

    /* 07: 위·아래로 뒤집기 — 바닥 거울 물구나무 쿵! */
    case 'move4_flip_ud': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />

          {/* Upper half: Normal J-man + ㄱ */}
          <GiyeokFlagShape x={62} y={54} scale={0.78} fill={softBg('#FDE047')} />
          <Jman x={150} y={42} scale={0.74} pose="happy" armL={[-16, 10]} armR={[16, 10]} />

          {/* Lake / Horizontal Mirror */}
          <rect x="8" y="103" width="224" height="10" fill={softBg('#BAE6FD')} />
          <line x1="8" y1="108" x2="232" y2="108" stroke="#2563EB" strokeWidth="2.8" strokeDasharray="5 3" />
          <text x="206" y="99" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
            위▲ / 아래▼
          </text>

          {/* Lower half: Upside down reflection! */}
          <GiyeokFlagShape x={62} y={162} scale={0.78} flipY fill={softBg('#A7F3D0')} />
          <Jman x={150} y={170} scale={0.74} flipY pose="panic" armL={[-16, 10]} armR={[16, 10]} />
          <text x="196" y="152" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            머리 쿵!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="12.5" fill={INK}>
            위·아래 뒤집기 = 좌우는 그대로, 위·아래만 쿵!
          </text>
        </svg>
      );
    }

    /* 08: 함정! 위로 뒤집기 = 아래로 뒤집기 똑같다! */
    case 'move4_flip_same_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.5" />

          {/* Left: Crying J-man */}
          <ComicBubble x={10} y={10} w={116} h={42} shadowColor={bubbleShadow}>
            <text x="68" y="28" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
              위로 뒤집으랬는데
            </text>
            <text x="68" y="44" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
              아래로 뒤집었어 ㅠ
            </text>
          </ComicBubble>
          <Jman x={46} y={120} scale={0.86} pose="crying" armL={[-12, 10]} armR={[12, 10]} />

          {/* Center: Both UP and DOWN flip give the EXACT same ㄴ! */}
          <GiyeokFlagShape x={118} y={76} scale={0.68} flipY fill={softBg('#FDE047')} />
          <text x="118" y="114" textAnchor="middle" className="font-game" fontSize="16" fill="#059669">
            =
          </text>
          <GiyeokFlagShape x={118} y={150} scale={0.68} flipY fill={softBg('#A7F3D0')} />
          <text x="118" y="180" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">
            100% 똑같음!
          </text>

          {/* Right: Smirking Sunglasses J-man */}
          <ComicBubble x={136} y={10} w={94} h={42} shadowColor={bubbleShadow}>
            <text x="183" y="28" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
              바보야 둘 다
            </text>
            <text x="183" y="44" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
              똑같은 거야 ㅋㅋ
            </text>
          </ComicBubble>
          <Jman x={190} y={120} scale={0.88} pose="smirk" armL={[-16, 10]} armR={[14, 18]} />

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="12.5" fill="#DC2626">
            위 ↔ 아래 같고 · 왼쪽 ↔ 오른쪽도 서로 같음!
          </text>
        </svg>
      );
    }

    /* 09: 함정! 글자 · 숫자 · 화살표 뒤집기 반전 */
    case 'move4_flip_sym_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF7ED')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.5" />

          {/* Left card: "가" */}
          <rect x="18" y="28" width="66" height="72" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="51" y="76" textAnchor="middle" className="font-game" fontSize="34" fill="#1D4ED8">
            가
          </text>

          <line x1="98" y1="22" x2="98" y2="112" stroke="#EF4444" strokeWidth="2.5" strokeDasharray="4 3" />

          {/* Right WRONG card: normal "가" */}
          <rect x="112" y="18" width="54" height="44" rx="4" fill="#FFFFFF" stroke="#DC2626" strokeWidth="2" />
          <text x="139" y="50" textAnchor="middle" className="font-game" fontSize="24" fill={INK}>
            가
          </text>
          <line x1="118" y1="22" x2="160" y2="58" stroke="#EF4444" strokeWidth="3.2" />
          <line x1="160" y1="22" x2="118" y2="58" stroke="#EF4444" strokeWidth="3.2" />

          {/* Right CORRECT card: mirrored "가" */}
          <rect x="112" y="70" width="54" height="48" rx="4" fill={softBg('#DCFCE7')} stroke="#059669" strokeWidth="2.2" />
          <g transform="translate(139, 102) scale(-1, 1)">
            <text x="0" y="0" textAnchor="middle" className="font-game" fontSize="28" fill="#047857">
              가
            </text>
          </g>
          <circle cx="176" cy="94" r="9" fill="none" stroke="#059669" strokeWidth="2.6" />

          {/* J-man holding rubber stamp */}
          <Jman x={56} y={136} scale={0.84} pose="shock" armL={[-12, 16]} armR={[18, 4]} anger />
          <ComicBubble x={96} y={128} w={132} h={48} shadowColor={bubbleShadow}>
            <text x="162" y="148" textAnchor="middle" className="font-game" fontSize="11.5" fill="#DC2626">
              도장 잉크 비춰 보듯
            </text>
            <text x="162" y="166" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
              글자도 좌우 반전!!
            </text>
          </ComicBubble>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="12" fill="#DC2626">
            네모 틀 안의 글자·별·화살표도 같이 뒤집자!
          </text>
        </svg>
      );
    }

    /* 10: 도형 돌리기 ① 시계 방향 90° — 3시에 꽈당 눕기! */
    case 'move4_rotate_90_cw': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.5" />

          {/* Standing J-man at 12 o'clock */}
          <GiyeokFlagShape x={48} y={64} scale={0.82} fill={softBg('#FDE047')} />
          <Jman x={48} y={132} scale={0.78} pose="happy" armL={[-12, 16]} armR={[14, 8]} />

          {/* Curved 90° CW arrow */}
          <path d="M 80 42 Q 118 22 146 56" fill="none" stroke="#2563EB" strokeWidth="3.2" strokeLinecap="round" />
          <polygon points="140,56 149,61 149,50" fill="#2563EB" />
          <text x="116" y="24" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">
            시계 90° 꽈당!
          </text>

          {/* Rotated 90° CW shape + J-man lying sideways! */}
          <GiyeokFlagShape x={176} y={70} scale={0.82} rotate={90} fill={softBg('#BAE6FD')} />
          <Jman x={182} y={142} scale={0.78} rotate={90} pose="panic" armL={[-12, 16]} armR={[14, 8]} />
          <text x="130" y="162" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            쿵! 옆으로 누웠다!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1E40AF">
            시계 방향 90° = 12시 → 3시, 직각 1번 눕기!
          </text>
        </svg>
      );
    }

    /* 11: 시계 방향 180° 돌리기 — 박쥐처럼 거꾸로 대롱대롱! */
    case 'move4_rotate_180': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.5" />

          {/* Left: Upright */}
          <GiyeokFlagShape x={50} y={62} scale={0.82} fill={softBg('#FDE047')} />
          <Jman x={50} y={132} scale={0.78} pose="sunglasses" armL={[-12, 16]} armR={[14, 10]} />

          {/* Giant 180° half circle arrow */}
          <path d="M 86 58 A 34 34 0 0 1 154 58" fill="none" stroke="#059669" strokeWidth="3.2" strokeLinecap="round" />
          <polygon points="148,57 156,64 158,53" fill="#059669" />
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="12.5" fill="#047857">
            180° (12시 → 6시!)
          </text>

          {/* Right: 180° rotated upside down + left-right flipped! */}
          <GiyeokFlagShape x={184} y={62} scale={0.82} rotate={180} fill={softBg('#86EFAC')} />
          {/* Ceiling bar + hanging upside-down J-man */}
          <line x1="154" y1="98" x2="214" y2="98" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
          <Jman x={184} y={154} scale={0.78} rotate={180} pose="crying" armL={[-12, 16]} armR={[14, 10]} />

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="12.5" fill="#047857">
            180° 돌리면 위아래 + 좌우 둘 다 거꾸로!
          </text>
        </svg>
      );
    }

    /* 12: 필살! 시계 270° = 시계 반대 90° */
    case 'move4_rotate_270_trick': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.5" />

          {/* Left: Dizzy friend spinning 3 times */}
          <text x="58" y="22" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            시계 270° (3번 핑핑)
          </text>
          <path d="M 32 42 A 24 24 0 1 1 30 66" fill="none" stroke="#EF4444" strokeWidth="2.6" strokeDasharray="4 2" />
          <Jman x={58} y={120} scale={0.84} pose="dizzy" armL={[-16, 6]} armR={[16, 6]} />
          <text x="58" y="76" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
            어지러워 😵
          </text>

          <text x="118" y="114" textAnchor="middle" className="font-game" fontSize="22" fill="#047857">
            =
          </text>

          {/* Right: Genius J-man doing 1-shot CCW 90° */}
          <text x="178" y="22" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            반시계 90° (1번 컷!)
          </text>
          <GiyeokFlagShape x={178} y={60} scale={0.72} rotate={-90} fill={softBg('#86EFAC')} />
          <path d="M 206 54 A 24 24 0 0 0 182 32" fill="none" stroke="#059669" strokeWidth="2.8" />
          <polygon points="184,27 177,32 184,37" fill="#059669" />
          <Jman x={178} y={120} scale={0.86} pose="sunglasses" armL={[-14, 18]} armR={[18, 2]} />

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="12.5" fill="#047857">
            3번 돌지 말고 거꾸로 1번(90°)만 돌리자!
          </text>
        </svg>
      );
    }

    /* 13: 360° 돌리기 & 2번 뒤집기 = 제자리 원위치! */
    case 'move4_rotate_360': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.5" />

          {/* Left: Full 360 loop around shape */}
          <GiyeokFlagShape x={62} y={84} scale={0.88} fill={softBg('#FDE047')} />
          <circle cx="62" cy="84" r="36" fill="none" stroke="#2563EB" strokeWidth="2.6" strokeDasharray="5 3" />
          <polygon points="57,44 66,48 57,52" fill="#2563EB" />
          <text x="62" y="28" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">
            360° 한 바퀴!
          </text>
          <text x="62" y="142" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            = 똑같음!
          </text>

          {/* Right: J-man with smirking "어? 제자리네" */}
          <Jman x={166} y={126} scale={0.9} pose="smirk" armL={[-16, 10]} armR={[16, 10]} />
          <ComicBubble x={118} y={24} w={110} h={46} shadowColor={bubbleShadow}>
            <text x="173" y="43" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
              어? 한 바퀴 핑~
            </text>
            <text x="173" y="60" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
              돌아도 그대로네!
            </text>
          </ComicBubble>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            360° 돌리기 &amp; 같은 쪽 2번 뒤집기 = 제자리!
          </text>
        </svg>
      );
    }

    /* 14: 최다 오답! 아래 뒤집기 vs 180° 돌리기 쌍둥이 감별! */
    case 'move4_flip_vs_rot180': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.5" />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#DC2626">
            원래 ‘ㄱ’을 움직이면 누가 다를까?!
          </text>

          {/* Top original mini ㄱ */}
          <GiyeokFlagShape x={120} y={48} scale={0.56} fill={softBg('#FDE047')} />

          {/* Left: Flip Down -> dot stays on RIGHT! */}
          <rect x="14" y="76" width="96" height="92" rx="2" fill={shadowInk} />
          <rect x="11" y="73" width="96" height="92" rx="2" fill="#FFFFFF" stroke="#2563EB" strokeWidth="2.4" />
          <text x="59" y="92" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
            아래로 뒤집기
          </text>
          <GiyeokFlagShape x={59} y={128} scale={0.78} flipY fill={softBg('#BAE6FD')} />
          <text x="59" y="159" textAnchor="middle" className="font-game" fontSize="9.5" fill="#1D4ED8">
            빨간 점 오른쪽!
          </text>

          {/* != vs sign */}
          <text x="121" y="126" textAnchor="middle" className="font-game" fontSize="18" fill="#DC2626">
            ≠
          </text>

          {/* Right: Rotate 180 -> dot moves to LEFT! */}
          <rect x="134" y="76" width="96" height="92" rx="2" fill={shadowInk} />
          <rect x="131" y="73" width="96" height="92" rx="2" fill="#FFFFFF" stroke="#059669" strokeWidth="2.4" />
          <text x="179" y="92" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            180° 돌리기
          </text>
          <GiyeokFlagShape x={179} y={128} scale={0.78} rotate={180} fill={softBg('#A7F3D0')} />
          <text x="179" y="159" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">
            빨간 점 왼쪽!!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="12" fill="#B45309">
            뒤집기는 위아래만, 180° 돌리기는 좌우도 바뀜!
          </text>
        </svg>
      );
    }

    /* 15: 함정! 시계 vs 시계 반대 방향 낚시 */
    case 'move4_rotate_axis_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.5" />

          <ComicBubble x={14} y={10} w={212} h={34} shadowColor={bubbleShadow}>
            <text x="120" y="32" textAnchor="middle" className="font-game" fontSize="12.5" fill="#DC2626">
              문제: “시계 반대 방향으로 90°!”
            </text>
          </ComicBubble>

          {/* Center clock arrow confusion */}
          <GiyeokFlagShape x={120} y={84} scale={0.72} fill={softBg('#FDE047')} />

          {/* Left: Correct CCW 90 */}
          <path d="M 96 68 Q 66 56 54 78" fill="none" stroke="#059669" strokeWidth="2.8" />
          <polygon points="50,74 52,83 60,78" fill="#059669" />
          <GiyeokFlagShape x={46} y={114} scale={0.68} rotate={-90} fill={softBg('#86EFAC')} />
          <text x="46" y="154" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            반시계 정답 O
          </text>

          {/* Right: Wrong CW 90 with panic J-man */}
          <path d="M 144 68 Q 174 56 186 78" fill="none" stroke="#EF4444" strokeWidth="2.8" strokeDasharray="3 2" />
          <GiyeokFlagShape x={194} y={114} scale={0.68} rotate={90} fill={softBg('#FCA5A5')} />
          <line x1="176" y1="94" x2="212" y2="132" stroke="#EF4444" strokeWidth="3.2" />
          <line x1="212" y1="94" x2="176" y2="132" stroke="#EF4444" strokeWidth="3.2" />

          <Jman x={120} y={128} scale={0.72} pose="panic" armL={[-16, 4]} armR={[16, 4]} sweat />

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="12.5" fill="#DC2626">
            시계인지 반시계인지 동그라미부터 치고 돌려!
          </text>
        </svg>
      );
    }

    /* 16: 무늬 만들기 ① 밀기로 도장 쾅쾅 벽지! */
    case 'move4_pattern_slide': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.5" />

          {/* 3x2 Wallpaper Grid of slid identical flags */}
          <rect x="16" y="20" width="144" height="96" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          {[0, 1, 2].map((col) =>
            [0, 1].map((row) => (
              <g key={`${col}-${row}`}>
                <rect
                  x={16 + col * 48}
                  y={20 + row * 48}
                  width="48"
                  height="48"
                  fill="none"
                  stroke="#CBD5E1"
                  strokeWidth="1.2"
                />
                <GiyeokFlagShape
                  x={40 + col * 48}
                  y={44 + row * 48}
                  scale={0.62}
                  fill={softBg((col + row) % 2 === 0 ? '#BAE6FD' : '#FDE047')}
                />
              </g>
            ))
          )}

          {/* J-man stamping wallpaper */}
          <Jman x={196} y={118} scale={0.86} pose="happy" armL={[-20, 0]} armR={[14, 18]} />
          <text x="196" y="54" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">
            도장 쾅!
          </text>
          <text x="196" y="72" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">
            쾅! 쾅!
          </text>

          <ComicBubble x={16} y={128} w={144} h={46} shadowColor={bubbleShadow}>
            <text x="88" y="147" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1D4ED8">
              모든 칸이 똑같은 방향!
            </text>
            <text x="88" y="164" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
              = 밀기 규칙 벽지!
            </text>
          </ComicBubble>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="12.5" fill={INK}>
            밀기로 무늬를 만들면 방향이 전부 똑같아!
          </text>
        </svg>
      );
    }

    /* 17: 무늬 만들기 ② 바람개비 4칸 회전 무늬! */
    case 'move4_pattern_flip_rot': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <line x1="0" y1="194" x2="240" y2="194" stroke={INK} strokeWidth="2.5" />

          {/* 2x2 Pinwheel rotation grid */}
          <rect x="18" y="20" width="120" height="120" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <line x1="78" y1="20" x2="78" y2="140" stroke={INK} strokeWidth="1.8" />
          <line x1="18" y1="80" x2="138" y2="80" stroke={INK} strokeWidth="1.8" />

          {/* Top-left: 0° */}
          <GiyeokFlagShape x={48} y={50} scale={0.72} rotate={0} fill={softBg('#FDE047')} />
          {/* Top-right: 90° CW */}
          <GiyeokFlagShape x={108} y={50} scale={0.72} rotate={90} fill={softBg('#A7F3D0')} />
          {/* Bottom-right: 180° CW */}
          <GiyeokFlagShape x={108} y={110} scale={0.72} rotate={180} fill={softBg('#BAE6FD')} />
          {/* Bottom-left: ? Mystery blank (270° CW) */}
          <rect x="24" y="86" width="48" height="48" rx="4" fill={softBg('#FEF9C3')} stroke="#D97706" strokeWidth="2" strokeDasharray="3 2" />
          <text x="48" y="117" textAnchor="middle" className="font-game" fontSize="22" fill="#DC2626">
            ?
          </text>

          {/* CW arrow at center */}
          <circle cx="78" cy="80" r="10" fill="#FFFFFF" stroke="#059669" strokeWidth="2" />
          <text x="78" y="84" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">
            90°
          </text>

          <Jman x={190} y={116} scale={0.84} pose="think" armL={[-16, 6]} armR={[10, 8]} />
          <ComicBubble x={144} y={18} w={88} h={52} shadowColor={bubbleShadow}>
            <text x="188" y="39" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
              시계 90°씩
            </text>
            <text x="188" y="57" textAnchor="middle" className="font-game" fontSize="11" fill="#DC2626">
              다음 칸은?
            </text>
          </ComicBubble>

          {/* Answer hint */}
          <text x="78" y="166" textAnchor="middle" className="font-game" fontSize="12" fill="#047857">
            정답: 시계 270° (반시계 90°) 조각!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="12.5" fill={INK}>
            주변 칸의 뒤집기·90° 돌리기 규칙을 찾아 빈칸 채우기!
          </text>
        </svg>
      );
    }

    /* 18: 최종 보스! 밀기 → 뒤집기 → 돌리기 3단 콤보 */
    case 'move4_boss': {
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
            최종 보스! 도형 이동 3관문
          </text>

          {/* 3 Gold-shadowed Boss Challenge Podiums */}
          <g transform="translate(46, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              1관문
            </text>
            <text x="-1" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              1단계
            </text>
            <text x="-1" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              오른쪽 밀기
            </text>
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              2관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              2단계
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              아래 뒤집기
            </text>
          </g>
          <g transform="translate(194, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              3관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
              3단계
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              시계 90°!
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
            “암산 금지! 한 단계씩 그리기!”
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

    case 'move4_praise':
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
            4학년 1학기 4단원 완주!!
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
            멋진 도전자, 도형의 이동 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10.2" fill="#334155">
            4-1 평면도형의 이동 완전 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 도형 이동 챔피언 등극!!
          </text>
        </svg>
      );
    }
  }
};
