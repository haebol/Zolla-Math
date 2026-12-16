import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';

interface Graph6ComicSceneProps {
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

type StickPose = 'sunglasses' | 'happy' | 'headband' | 'hero' | 'panic' | 'crying' | 'shock' | 'think';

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
  const isShock = pose === 'shock';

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
      {isShock && (
        <path d="M -9 -14 L -5 -21 L 0 -15 L 5 -21 L 9 -14" fill="none" stroke="#F59E0B" strokeWidth="2" />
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
      <line x1="0" y1={headR} x2="0" y2="36" stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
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

/** Exact clockwise SVG pie-chart slice starting at 12 o'clock (0..100%) */
function pieSlicePath(
  cx: number,
  cy: number,
  r: number,
  startPct: number,
  endPct: number
): string {
  const startAngle = ((startPct / 100) * 360 - 90) * (Math.PI / 180);
  const endAngle = ((endPct / 100) * 360 - 90) * (Math.PI / 180);
  const x1 = cx + r * Math.cos(startAngle);
  const y1 = cy + r * Math.sin(startAngle);
  const x2 = cx + r * Math.cos(endAngle);
  const y2 = cy + r * Math.sin(endAngle);
  const largeArc = endPct - startPct > 50 ? 1 : 0;
  return `M ${cx.toFixed(2)} ${cy.toFixed(2)} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`;
}

function pieTickCoords(cx: number, cy: number, r1: number, r2: number, pct: number) {
  const angle = ((pct / 100) * 360 - 90) * (Math.PI / 180);
  return {
    x1: cx + r1 * Math.cos(angle),
    y1: cy + r1 * Math.sin(angle),
    x2: cx + r2 * Math.cos(angle),
    y2: cy + r2 * Math.sin(angle),
  };
}

/** Mini J-man icon used inside pictographs */
const MiniJmanIcon: React.FC<{
  x: number;
  y: number;
  scale?: number;
  fill?: string;
}> = ({ x, y, scale = 1, fill = '#FEF08A' }) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <circle cx="0" cy="-6" r="6" fill={fill} stroke={INK} strokeWidth="1.6" />
    <circle cx="-2" cy="-7" r="0.9" fill={INK} />
    <circle cx="2" cy="-7" r="0.9" fill={INK} />
    <path d="M -2 -4 Q 0 -2.2 2 -4" fill="none" stroke={INK} strokeWidth="1.1" strokeLinecap="round" />
    <line x1="0" y1="0" x2="0" y2="8.5" stroke={INK} strokeWidth="2" strokeLinecap="round" />
    <line x1="-5" y1="4" x2="5" y2="4" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
    <line x1="0" y1="8.5" x2="-3.5" y2="14" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
    <line x1="0" y1="8.5" x2="3.5" y2="14" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
  </g>
);

export const Graph6ComicScene: React.FC<Graph6ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const isBw = inkMode === 'bw_worksheet';
  const softBg = (fullColor: string) => (isInkSaving ? '#FFFFFF' : fullColor);

  switch (sceneType) {
    /* 00: 도감 설명서 */
    case 'graph6_guide': {
      const lightMode = inkMode !== 'full';
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        {
          color: "#2563EB",
          tag: "기본",
          rank: "★ N",
          desc: "기초·선수학습 (2장)"
        },
        {
          color: "#059669",
          tag: "필살",
          rank: "★★ R",
          desc: "띠·원그래프그리 (5장)"
        },
        {
          color: "#D97706",
          tag: "핵심",
          rank: "★★★ SR",
          desc: "합계100%·비율 (3장)"
        },
        {
          color: "#EA580C",
          tag: "함정",
          rank: "★★★ SR",
          desc: "인원·%착각함정 (5장)"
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
            순서: 그림 → 띠·원100% → 완주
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

    case 'graph6_prereq_bar_line': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1E3A8A">
            4학년 막대·꺾은선 → 6학년 비율그래프!
          </text>

          {/* Left: 막대그래프 */}
          <rect x="12" y="34" width="66" height="72" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="45" y="48" textAnchor="middle" className="font-game" fontSize="9.5" fill="#1D4ED8">
            막대 (크기)
          </text>
          <line x1="20" y1="96" x2="70" y2="96" stroke={INK} strokeWidth="1.6" />
          <rect x="24" y="68" width="10" height="28" fill="#60A5FA" stroke={INK} strokeWidth="1.4" />
          <rect x="40" y="56" width="10" height="40" fill="#3B82F6" stroke={INK} strokeWidth="1.4" />
          <rect x="56" y="76" width="10" height="20" fill="#93C5FD" stroke={INK} strokeWidth="1.4" />

          {/* Middle: 꺾은선그래프 */}
          <rect x="86" y="34" width="68" height="72" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="120" y="48" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">
            꺾은선 (변화)
          </text>
          <line x1="94" y1="96" x2="146" y2="96" stroke={INK} strokeWidth="1.6" />
          <polyline
            points="98,86 112,72 126,78 142,58"
            fill="none"
            stroke="#10B981"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {[
            [98, 86],
            [112, 72],
            [126, 78],
            [142, 58],
          ].map(([px, py], i) => (
            <circle key={i} cx={px} cy={py} r="2.6" fill="#FFFFFF" stroke="#047857" strokeWidth="1.8" />
          ))}

          {/* Right: 6학년 띠·원 비율! */}
          <rect x="162" y="34" width="66" height="72" rx="2" fill={softBg('#FEF3C7')} stroke="#D97706" strokeWidth="2.2" />
          <text x="195" y="48" textAnchor="middle" className="font-game" fontSize="9.5" fill="#B45309">
            6학년 (비율%)
          </text>
          <path d={pieSlicePath(195, 76, 20, 0, 50)} fill="#F59E0B" stroke={INK} strokeWidth="1.6" />
          <path d={pieSlicePath(195, 76, 20, 50, 85)} fill="#60A5FA" stroke={INK} strokeWidth="1.6" />
          <path d={pieSlicePath(195, 76, 20, 85, 100)} fill="#34D399" stroke={INK} strokeWidth="1.6" />

          {/* Confused vs Solved J-man */}
          <Stickman x={54} y={142} scale={0.9} pose="think" armL={[-13, 20]} armR={[10, 8]} />
          <rect x="84" y="124" width="144" height="62" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="156" y="143" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            “전체 중에서 몇 %인지는
          </text>
          <text x="156" y="159" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            막대만 봐선 헷갈려!”
          </text>
          <text x="156" y="177" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            → 띠 · 원그래프로 한눈에!
          </text>

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
            목적에 따라 쓰는 그래프가 달라져!
          </text>
        </svg>
      );
    }

    /* 02: [선수학습] 전체 = 100% (백분율) */
    case 'graph6_prereq_percent100': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13" fill="#B45309">
            비율그래프의 절대 법칙: 합계 = 100%!
          </text>

          {/* Formula Banner */}
          <rect x="18" y="34" width="204" height="36" rx="2" fill={INK} />
          <rect x="15" y="31" width="204" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="117" y="54" textAnchor="middle" className="font-game" fontSize="12.5" fill={INK}>
            백분율(%) = <tspan fill="#EA580C">부분</tspan> ÷ <tspan fill="#1D4ED8">전체</tspan> × 100
          </text>

          {/* Stacked 4 blocks = 100% */}
          <rect x="18" y="84" width="80" height="30" fill="#60A5FA" stroke={INK} strokeWidth="2" />
          <rect x="98" y="84" width="60" height="30" fill="#FACC15" stroke={INK} strokeWidth="2" />
          <rect x="158" y="84" width="40" height="30" fill="#34D399" stroke={INK} strokeWidth="2" />
          <rect x="198" y="84" width="24" height="30" fill="#F87171" stroke={INK} strokeWidth="2" />
          <text x="58" y="103" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>40%</text>
          <text x="128" y="103" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>30%</text>
          <text x="178" y="103" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>20%</text>
          <text x="210" y="103" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>10%</text>

          {/* Bracket & 100% */}
          <path d="M 18 118 L 18 124 L 222 124 L 222 118" fill="none" stroke="#DC2626" strokeWidth="2.2" />
          <text x="120" y="140" textAnchor="middle" className="font-game" fontSize="12.5" fill="#DC2626">
            40 + 30 + 20 + 10 = 딱 100%!
          </text>

          {/* Hero J-man lifting the 100% weight */}
          <Stickman x={54} y={160} scale={0.86} pose="headband" armL={[-16, -2]} armR={[16, -2]} />
          <rect x="92" y="154" width="134" height="44" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="159" y="172" textAnchor="middle" className="font-game" fontSize="11" fill="#1D4ED8">
            99%여도 땡! 101%여도 땡!
          </text>
          <text x="159" y="190" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            다 더해서 100% 나와야 통과!
          </text>

          <text x="120" y="220" textAnchor="middle" className="font-game" fontSize="10.5" fill="#92400E">
            (6-1-4 비와 비율에서 배운 백분율 그대로 활용!)
          </text>
        </svg>
      );
    }

    /* 03: 그림그래프 읽기 */
    case 'graph6_pictograph_read': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F0F9FF')} />
          <text x="120" y="20" textAnchor="middle" className="font-game" fontSize="12.5" fill="#0369A1">
            그림그래프: 큰 그림 · 작은 그림 읽기!
          </text>

          {/* Table */}
          <rect x="14" y="30" width="212" height="92" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <line x1="66" y1="30" x2="66" y2="122" stroke={INK} strokeWidth="2" />
          <line x1="14" y1="76" x2="226" y2="76" stroke={INK} strokeWidth="1.8" />

          <text x="40" y="57" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            가 마을
          </text>
          <MiniJmanIcon x={84} y={53} scale={1.1} fill="#FDE047" />
          <MiniJmanIcon x={106} y={53} scale={1.1} fill="#FDE047" />
          <MiniJmanIcon x={128} y={53} scale={1.1} fill="#FDE047" />
          <MiniJmanIcon x={150} y={58} scale={0.7} fill="#BAE6FD" />
          <MiniJmanIcon x={164} y={58} scale={0.7} fill="#BAE6FD" />
          <MiniJmanIcon x={178} y={58} scale={0.7} fill="#BAE6FD" />
          <MiniJmanIcon x={192} y={58} scale={0.7} fill="#BAE6FD" />
          <text x="212" y="57" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            34명
          </text>

          <text x="40" y="103" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            나 마을
          </text>
          <MiniJmanIcon x={84} y={98} scale={1.1} fill="#FDE047" />
          <MiniJmanIcon x={106} y={98} scale={1.1} fill="#FDE047" />
          <MiniJmanIcon x={128} y={103} scale={0.7} fill="#BAE6FD" />
          <text x="212" y="103" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            21명
          </text>

          {/* Key Box (범례) */}
          <rect x="134" y="132" width="92" height="52" rx="2" fill={softBg('#FEF9C3')} stroke="#D97706" strokeWidth="2.2" />
          <text x="180" y="146" textAnchor="middle" className="font-game" fontSize="9.5" fill="#B45309">
            [범례] 꼭 확인!
          </text>
          <MiniJmanIcon x={152} y={165} scale={0.95} fill="#FDE047" />
          <text x="172" y="167" className="font-game" fontSize="9.5" fill={INK}>= 10명</text>
          <MiniJmanIcon x={152} y={176} scale={0.55} fill="#BAE6FD" />
          <text x="172" y="180" className="font-game" fontSize="9.5" fill={INK}>= 1명</text>

          {/* J-man magnifying glass pointing at Key */}
          <Stickman x={38} y={154} scale={0.85} pose="happy" armL={[-12, 20]} armR={[24, 14]} />
          <circle cx="72" cy="166" r="13" fill="#E0F2FE" fillOpacity="0.65" stroke={INK} strokeWidth="2.4" />
          <line x1="81" y1="175" x2="90" y2="184" stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
          <text x="72" y="170" textAnchor="middle" className="font-game" fontSize="9.5" fill="#0369A1">
            30+4
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
            큰 그림(10)×3 + 작은 그림(1)×4 = 34명!
          </text>
        </svg>
      );
    }

    /* 04: [함정] 큰 그림은 무조건 10명? 땡! 범례 확인! */
    case 'graph6_pictograph_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={isInkSaving ? '#FFFFFF' : '#1E293B'} />
          <rect x="0" y="186" width="240" height="44" fill={isInkSaving ? '#F8FAFC' : '#334155'} />
          <line x1="0" y1="186" x2="240" y2="186" stroke={isInkSaving ? INK : '#94A3B8'} strokeWidth="2" />

          <text x="120" y="19" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : isInkSaving ? '#DC2626' : '#FEF08A'}>
            함정! 큰 그림이 언제나 10명일까?!
          </text>

          {/* Graph row */}
          <rect x="14" y="30" width="128" height="58" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="78" y="45" textAnchor="middle" className="font-game" fontSize="9.5" fill="#475569">
            우리 학교 전체 학생 수
          </text>
          <MiniJmanIcon x={36} y={66} scale={1.1} fill="#FDE047" />
          <MiniJmanIcon x={58} y={66} scale={1.1} fill="#FDE047" />
          <MiniJmanIcon x={82} y={71} scale={0.7} fill="#BAE6FD" />
          <MiniJmanIcon x={96} y={71} scale={0.7} fill="#BAE6FD" />
          <MiniJmanIcon x={110} y={71} scale={0.7} fill="#BAE6FD" />

          {/* Glowing Red Key Box */}
          <rect x="148" y="30" width="78" height="58" rx="3" fill="#FEF2F2" stroke="#EF4444" strokeWidth="2.8" />
          <text x="187" y="45" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">
            오늘의 범례!
          </text>
          <text x="187" y="61" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            큰 = <tspan fill="#DC2626">100명!</tspan>
          </text>
          <text x="187" y="78" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            작은 = <tspan fill="#1D4ED8">10명!</tspan>
          </text>

          {/* Shocked J-man */}
          <Stickman x={44} y={136} scale={0.9} pose="shock" armL={[-16, 10]} armR={[16, 10]} />
          <path d="M 66 92 L 56 106 L 68 108 L 58 120" fill="none" stroke={isBw ? INK : '#FACC15'} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />

          {/* Wrong 23명 vs Right 230명 */}
          <g transform="translate(108, 138)">
            <text x="0" y="0" textAnchor="middle" className="font-game" fontSize="26" fill={isInkSaving ? '#CBD5E1' : '#94A3B8'}>
              23명
            </text>
            <line x1="-26" y1="-22" x2="26" y2="4" stroke="#EF4444" strokeWidth="3.6" strokeLinecap="round" />
            <line x1="26" y1="-22" x2="-26" y2="4" stroke="#EF4444" strokeWidth="3.6" strokeLinecap="round" />
            <text x="0" y="20" textAnchor="middle" className="font-game" fontSize="9.5" fill={isInkSaving ? '#DC2626' : '#FCA5A5'}>
              범례 안 봄!
            </text>
          </g>

          <rect x="150" y="103" width="78" height="66" rx="3" fill="#FFFFFF" stroke="#22C55E" strokeWidth="2.6" />
          <text x="189" y="122" textAnchor="middle" className="font-game" fontSize="10" fill="#15803D">
            정답은!
          </text>
          <text x="189" y="144" textAnchor="middle" className="font-game" fontSize="18" fill="#15803D">
            230명
          </text>
          <text x="189" y="160" textAnchor="middle" className="font-game" fontSize="8.8" fill={INK}>
            200 + 30!
          </text>

          <text x="120" y="213" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : isInkSaving ? '#B45309' : '#FEF08A'}>
            “끄악! 큰 그림이 100명짜리였다니!!”
          </text>
        </svg>
      );
    }

    /* 05: 그림그래프 그리기: 백·십·일 쪼개기 */
    case 'graph6_pictograph_draw': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#065F46">
            235명 그림그래프로 그리기: 자릿수 쪼개기!
          </text>

          {/* Split 235 into 200 + 30 + 5 */}
          <rect x="20" y="34" width="200" height="40" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="54" y="60" textAnchor="middle" className="font-game" fontSize="20" fill={INK}>
            235
          </text>
          <text x="82" y="59" textAnchor="middle" className="font-game" fontSize="15" fill="#64748B">
            =
          </text>
          <text x="116" y="59" textAnchor="middle" className="font-game" fontSize="14" fill="#DC2626">
            100×2
          </text>
          <text x="148" y="59" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>+</text>
          <text x="174" y="59" textAnchor="middle" className="font-game" fontSize="14" fill="#2563EB">
            10×3
          </text>
          <text x="200" y="59" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>+</text>
          <text x="212" y="59" textAnchor="middle" className="font-game" fontSize="14" fill="#059669">
            5
          </text>

          {/* 3 Stamp Rows */}
          <rect x="14" y="84" width="212" height="94" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="42" y="106" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">100(왕)</text>
          <MiniJmanIcon x={86} y={102} scale={1.15} fill="#FCA5A5" />
          <MiniJmanIcon x={110} y={102} scale={1.15} fill="#FCA5A5" />
          <text x="165" y="106" className="font-game" fontSize="10" fill={INK}>→ 2개 (200)</text>

          <line x1="20" y1="120" x2="220" y2="120" stroke="#E2E8F0" strokeWidth="1.5" />
          <text x="42" y="138" textAnchor="middle" className="font-game" fontSize="10.5" fill="#2563EB">10(중)</text>
          <MiniJmanIcon x={84} y={136} scale={0.85} fill="#93C5FD" />
          <MiniJmanIcon x={102} y={136} scale={0.85} fill="#93C5FD" />
          <MiniJmanIcon x={120} y={136} scale={0.85} fill="#93C5FD" />
          <text x="165" y="138" className="font-game" fontSize="10" fill={INK}>→ 3개 (30)</text>

          <line x1="20" y1="150" x2="220" y2="150" stroke="#E2E8F0" strokeWidth="1.5" />
          <text x="42" y="167" textAnchor="middle" className="font-game" fontSize="10.5" fill="#059669">1(꼬마)</text>
          {[0, 1, 2, 3, 4].map((i) => (
            <MiniJmanIcon key={i} x={80 + i * 14} y={166} scale={0.58} fill="#86EFAC" />
          ))}
          <text x="165" y="167" className="font-game" fontSize="10" fill={INK}>→ 5개 (5)</text>

          {/* J-man stamping */}
          <Stickman x={44} y={196} scale={0.55} pose="happy" armL={[-12, 16]} armR={[16, 4]} />
          <text x="144" y="210" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">
            자릿수만큼 크기별로 도장 쾅쾅!
          </text>
        </svg>
      );
    }

    /* 06: 띠그래프 탄생! */
    case 'graph6_ribbon_birth': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#B45309">
            띠그래프: 전체(100%)를 길쭉한 띠로!
          </text>

          {/* Ruler ticks 0..100 */}
          {[0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((v) => {
            const tx = 16 + v * 2.08;
            const isMajor = v % 20 === 0 || v === 50;
            return (
              <g key={v}>
                <line x1={tx} y1={isMajor ? 52 : 56} x2={tx} y2="62" stroke={INK} strokeWidth={isMajor ? 1.8 : 1.1} />
                {isMajor && (
                  <text x={tx} y="47" textAnchor="middle" className="font-game" fontSize="9" fill="#475569">
                    {v}
                  </text>
                )}
              </g>
            );
          })}

          {/* Ribbon blocks */}
          <rect x="16" y="62" width="83.2" height="44" fill="#60A5FA" stroke={INK} strokeWidth="2.2" />
          <rect x="99.2" y="62" width="62.4" height="44" fill="#FACC15" stroke={INK} strokeWidth="2.2" />
          <rect x="161.6" y="62" width="41.6" height="44" fill="#34D399" stroke={INK} strokeWidth="2.2" />
          <rect x="203.2" y="62" width="20.8" height="44" fill="#CBD5E1" stroke={INK} strokeWidth="2.2" />

          <text x="57.6" y="81" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>축구</text>
          <text x="57.6" y="96" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>(40%)</text>
          <text x="130.4" y="81" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>농구</text>
          <text x="130.4" y="96" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>(30%)</text>
          <text x="182.4" y="81" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>피구</text>
          <text x="182.4" y="96" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>(20%)</text>
          <text x="213.6" y="81" textAnchor="middle" className="font-game" fontSize="8.5" fill={INK}>기타</text>
          <text x="213.6" y="96" textAnchor="middle" className="font-game" fontSize="8" fill={INK}>10%</text>

          {/* J-man holding tape measure */}
          <Stickman x={52} y={146} scale={0.88} pose="sunglasses" armL={[-14, 22]} armR={[20, 8]} />
          <rect x="86" y="130" width="138" height="58" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="155" y="148" textAnchor="middle" className="font-game" fontSize="10.5" fill="#1D4ED8">
            전체 길이는 언제나 100%!
          </text>
          <text x="155" y="165" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">
            • 비율이 큰 순서대로 왼쪽부터!
          </text>
          <text x="155" y="180" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
            • ‘기타’는 맨 오른쪽 끝!
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
            각 항목 비율(%)이 길쭉한 막대 길이가 돼!
          </text>
        </svg>
      );
    }

    /* 07: 띠그래프 그리기 4단계 정석 */
    case 'graph6_ribbon_make_steps': {
      const steps = [
        { num: '1', text: '항목별 백분율(%) 구하기', color: '#EFF6FF', border: '#2563EB' },
        { num: '2', text: '다 더해서 딱 100% 확인!', color: '#ECFDF5', border: '#059669' },
        { num: '3', text: '큰 항목부터 선 긋기 (기타 맨 끝)', color: '#FFFBEB', border: '#D97706' },
        { num: '4', text: '칸 안에 항목 이름 + (%) 적기', color: '#FDF2F8', border: '#DB2777' },
      ];
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="20" textAnchor="middle" className="font-game" fontSize="12.5" fill="#065F46">
            띠그래프 그리기 4단계 정석 콤보!
          </text>

          {steps.map((st, idx) => {
            const y = 32 + idx * 38;
            return (
              <g key={st.num}>
                <rect x="16" y={y + 2} width="160" height="31" rx="2" fill={INK} />
                <rect x="14" y={y} width="160" height="31" rx="2" fill={softBg(st.color)} stroke={st.border} strokeWidth="2" />
                <circle cx="30" cy={y + 15.5} r="10" fill={st.border} />
                <text x="30" y={y + 19.5} textAnchor="middle" className="font-game" fontSize="11" fill="#FFFFFF">
                  {st.num}
                </text>
                <text x="46" y={y + 19.5} className="font-game" fontSize="9.8" fill={INK}>
                  {st.text}
                </text>
              </g>
            );
          })}

          {/* Cheerleader / Headband J-man on right */}
          <Stickman x={206} y={118} scale={0.88} pose="headband" armL={[-16, 4]} armR={[14, 18]} />
          <rect x="183" y="42" width="46" height="42" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <text x="206" y="59" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">
            순서대로
          </text>
          <text x="206" y="75" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
            클리어!
          </text>

          <text x="120" y="206" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
            특히 3단계: 큰 순서(기타는 맨 뒤) 잊지 마!
          </text>
          <text x="120" y="222" textAnchor="middle" className="font-game" fontSize="9.5" fill="#047857">
            칸이 좁으면 선을 빼서 밖에 적어 주면 센스 100점!
          </text>
        </svg>
      );
    }

    /* 08: [함정] 농구 70%? 땡! 끝 - 시작 = 30%! */
    case 'graph6_ribbon_read_diff_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={isInkSaving ? '#FFFFFF' : '#1E293B'} />
          <rect x="0" y="186" width="240" height="44" fill={isInkSaving ? '#F8FAFC' : '#334155'} />
          <line x1="0" y1="186" x2="240" y2="186" stroke={isInkSaving ? INK : '#94A3B8'} strokeWidth="2" />

          <text x="120" y="19" textAnchor="middle" className="font-game" fontSize="12" fill={isBw ? INK : isInkSaving ? '#DC2626' : '#FEF08A'}>
            함정! 농구가 몇 %냐고?!
          </text>

          {/* Top scale 0, 40, 70, 100 */}
          {[
            { v: 0, x: 16 },
            { v: 40, x: 99.2 },
            { v: 70, x: 161.6 },
            { v: 100, x: 224 },
          ].map((pt) => (
            <text
              key={pt.v}
              x={pt.x}
              y="39"
              textAnchor="middle"
              className="font-game"
              fontSize="11"
              fill={pt.v === 70 ? '#EF4444' : isBw ? INK : '#E2E8F0'}
            >
              {pt.v}
            </text>
          ))}

          {/* Ribbon */}
          <rect x="16" y="46" width="83.2" height="36" fill="#93C5FD" stroke={INK} strokeWidth="2.2" />
          <rect x="99.2" y="46" width="62.4" height="36" fill="#FDE047" stroke="#EF4444" strokeWidth="2.8" />
          <rect x="161.6" y="46" width="62.4" height="36" fill="#86EFAC" stroke={INK} strokeWidth="2.2" />
          <text x="57.6" y="69" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>축구</text>
          <text x="130.4" y="69" textAnchor="middle" className="font-game" fontSize="12" fill="#B91C1C">농구(?)</text>
          <text x="192.8" y="69" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>피구</text>

          {/* Span bracket showing 70 - 40 = 30 */}
          <path d="M 100 86 L 100 94 L 161 94 L 161 86" fill="none" stroke="#22C55E" strokeWidth="2.5" />
          <text x="130.5" y="109" textAnchor="middle" className="font-game" fontSize="12" fill="#22C55E">
            70 - 40 = 30%!
          </text>

          {/* Shocked J-man */}
          <Stickman x={44} y={138} scale={0.88} pose="shock" armL={[-15, 12]} armR={[15, 12]} />

          {/* Crossed out 70% */}
          <g transform="translate(105, 150)">
            <text x="0" y="0" textAnchor="middle" className="font-game" fontSize="24" fill={isInkSaving ? '#CBD5E1' : '#94A3B8'}>
              70%
            </text>
            <line x1="-22" y1="-20" x2="22" y2="4" stroke="#EF4444" strokeWidth="3.6" strokeLinecap="round" />
            <line x1="22" y1="-20" x2="-22" y2="4" stroke="#EF4444" strokeWidth="3.6" strokeLinecap="round" />
            <text x="0" y="18" textAnchor="middle" className="font-game" fontSize="9.5" fill={isInkSaving ? '#DC2626' : '#FCA5A5'}>
              끝 눈금 착시!
            </text>
          </g>

          {/* Right Answer Box */}
          <rect x="148" y="116" width="80" height="58" rx="3" fill="#FFFFFF" stroke="#22C55E" strokeWidth="2.4" />
          <text x="188" y="135" textAnchor="middle" className="font-game" fontSize="10" fill="#15803D">
            진짜 농구 비율
          </text>
          <text x="188" y="158" textAnchor="middle" className="font-game" fontSize="18" fill="#15803D">
            30%
          </text>

          <text x="120" y="213" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : isInkSaving ? '#B45309' : '#FEF08A'}>
            “70이 아니라 70 - 40 = 30%라고!!”
          </text>
        </svg>
      );
    }

    /* 09: 원그래프 탄생! */
    case 'graph6_pie_birth': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFFBEB')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#B45309">
            원그래프 탄생: 띠를 동그랗게 말면 완성!
          </text>

          {/* Top Ribbon */}
          <rect x="20" y="34" width="100" height="22" fill="#60A5FA" stroke={INK} strokeWidth="2" />
          <rect x="120" y="34" width="60" height="22" fill="#FACC15" stroke={INK} strokeWidth="2" />
          <rect x="180" y="34" width="40" height="22" fill="#34D399" stroke={INK} strokeWidth="2" />
          <text x="70" y="49" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>50%</text>
          <text x="150" y="49" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>30%</text>
          <text x="200" y="49" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>20%</text>

          {/* Curved morph arrow */}
          <path d="M 120 60 Q 120 74 120 79" fill="none" stroke="#EA580C" strokeWidth="3" strokeLinecap="round" />
          <path d="M 114 74 L 120 82 L 126 74" fill="none" stroke="#EA580C" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />

          {/* Pie Chart centered at (136, 134) */}
          <g>
            <path d={pieSlicePath(136, 134, 44, 0, 50)} fill="#60A5FA" stroke={INK} strokeWidth="2.2" />
            <path d={pieSlicePath(136, 134, 44, 50, 80)} fill="#FACC15" stroke={INK} strokeWidth="2.2" />
            <path d={pieSlicePath(136, 134, 44, 80, 100)} fill="#34D399" stroke={INK} strokeWidth="2.2" />
            <text x="158" y="138" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>50%</text>
            <text x="115" y="156" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>30%</text>
            <text x="117" y="114" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>20%</text>
            {/* 0/100 marker at top */}
            <text x="136" y="84" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">
              0 (100)
            </text>
            {/* Clockwise arrow around top right */}
            <path d="M 164 93 A 34 34 0 0 1 182 118" fill="none" stroke="#EA580C" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M 178 114 L 182 120 L 186 113" fill="none" stroke="#EA580C" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </g>

          {/* Happy J-man */}
          <Stickman x={44} y={136} scale={0.9} pose="happy" armL={[-12, 20]} armR={[24, 6]} />
          <text x="44" y="202" textAnchor="middle" className="font-game" fontSize="9.5" fill="#1D4ED8">
            시계 방향으로!
          </text>

          <text x="144" y="212" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            0과 100이 12시에서 찰싹!
          </text>
        </svg>
      );
    }

    /* 10: [함정] 60칸? 360°? 원그래프는 무조건 100칸! */
    case 'graph6_pie_100ticks_trap': {
      const ticks = Array.from({ length: 20 }, (_, i) => i * 5);
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FEF2F2')} />
          <text x="120" y="20" textAnchor="middle" className="font-game" fontSize="12" fill="#B91C1C">
            함정! 한 바퀴가 60칸? 360°? 땡! 100칸!
          </text>

          {/* Center Circle with 100-tick ring (20 ticks of 5%) */}
          <g>
            <path d={pieSlicePath(122, 114, 48, 0, 25)} fill="#FDE047" stroke={INK} strokeWidth="2.2" />
            <path d={pieSlicePath(122, 114, 48, 25, 50)} fill="#93C5FD" stroke={INK} strokeWidth="2.2" />
            <path d={pieSlicePath(122, 114, 48, 50, 100)} fill="#E2E8F0" stroke={INK} strokeWidth="2.2" />
            {ticks.map((pct) => {
              const isTen = pct % 10 === 0;
              const c = pieTickCoords(122, 114, isTen ? 42 : 45, 48, pct);
              return (
                <line
                  key={pct}
                  x1={c.x1}
                  y1={c.y1}
                  x2={c.x2}
                  y2={c.y2}
                  stroke={INK}
                  strokeWidth={isTen ? 1.8 : 1}
                />
              );
            })}
            <text x="122" y="61" textAnchor="middle" className="font-game" fontSize="9.5" fill="#DC2626">0(100)</text>
            <text x="180" y="118" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">25</text>
            <text x="122" y="176" textAnchor="middle" className="font-game" fontSize="10" fill="#047857">50</text>
            <text x="64" y="118" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>75</text>

            <text x="142" y="99" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>25%</text>
            <text x="142" y="135" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>25%</text>
            <text x="97" y="119" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>50%</text>
          </g>

          {/* Left: crossed 60 / 360 badges */}
          <rect x="10" y="42" width="46" height="44" rx="3" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2" />
          <text x="33" y="59" textAnchor="middle" className="font-game" fontSize="10" fill="#64748B">60칸 ❌</text>
          <text x="33" y="77" textAnchor="middle" className="font-game" fontSize="10" fill="#64748B">360° ❌</text>

          {/* J-man cheering on right */}
          <Stickman x={208} y={136} scale={0.78} pose="sunglasses" armL={[-15, 8]} armR={[12, 22]} />
          <text x="120" y="200" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
            눈금 1칸 = 1%! 직각(1/4) = 25%, 반원 = 50%!
          </text>
          <text x="120" y="218" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
            작은 눈금 10칸(큰 눈금 1칸) = 10%!
          </text>
        </svg>
      );
    }

    /* 11: [함정] 원그래프도 끝 눈금 ❌ 칸 수 세기 ⭕ */
    case 'graph6_pie_read_sector_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={isInkSaving ? '#FFFFFF' : '#1E293B'} />
          <rect x="0" y="186" width="240" height="44" fill={isInkSaving ? '#F8FAFC' : '#334155'} />
          <line x1="0" y1="186" x2="240" y2="186" stroke={isInkSaving ? INK : '#94A3B8'} strokeWidth="2" />

          <text x="120" y="19" textAnchor="middle" className="font-game" fontSize="11.8" fill={isBw ? INK : isInkSaving ? '#DC2626' : '#FEF08A'}>
            함정! 노란색(25~60)은 60%가 아님!!
          </text>

          {/* Pie chart at (72, 106) */}
          <g>
            <path d={pieSlicePath(72, 106, 44, 0, 25)} fill="#93C5FD" stroke={INK} strokeWidth="2" />
            <path d={pieSlicePath(72, 106, 44, 25, 60)} fill="#FACC15" stroke="#EF4444" strokeWidth="2.8" />
            <path d={pieSlicePath(72, 106, 44, 60, 100)} fill="#86EFAC" stroke={INK} strokeWidth="2" />
            <text x="125" y="110" className="font-game" fontSize="10" fill={isBw ? INK : '#93C5FD'}>25</text>
            <text x="41" y="156" className="font-game" fontSize="10" fill="#EF4444">60</text>
            <text x="72" y="132" textAnchor="middle" className="font-game" fontSize="11.5" fill="#B91C1C">
              ?%
            </text>
          </g>

          {/* Crossed 60% */}
          <g transform="translate(174, 72)">
            <text x="0" y="0" textAnchor="middle" className="font-game" fontSize="24" fill={isInkSaving ? '#CBD5E1' : '#94A3B8'}>
              60%
            </text>
            <line x1="-22" y1="-20" x2="22" y2="4" stroke="#EF4444" strokeWidth="3.6" strokeLinecap="round" />
            <line x1="22" y1="-20" x2="-22" y2="4" stroke="#EF4444" strokeWidth="3.6" strokeLinecap="round" />
          </g>

          {/* Right Answer Box */}
          <rect x="136" y="96" width="90" height="72" rx="3" fill="#FFFFFF" stroke="#22C55E" strokeWidth="2.5" />
          <text x="181" y="116" textAnchor="middle" className="font-game" fontSize="10.5" fill="#15803D">
            끝 - 시작!
          </text>
          <text x="181" y="136" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            60 - 25 =
          </text>
          <text x="181" y="158" textAnchor="middle" className="font-game" fontSize="18" fill="#15803D">
            35%
          </text>

          <Stickman x={26} y={142} scale={0.75} pose="panic" armL={[-12, 12]} armR={[14, 12]} />

          <text x="120" y="213" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : isInkSaving ? '#B45309' : '#FEF08A'}>
            원그래프도 칸 수를 세거나 (끝-시작) 빼자!
          </text>
        </svg>
      );
    }

    /* 12: 백분율로 실제 수 구하기 (전체 × %) */
    case 'graph6_percent_to_count': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#ECFDF5')} />
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="12.5" fill="#065F46">
            전체 200명 중 35% = 몇 명일까?
          </text>

          {/* Pie showing 35% of 200 */}
          <path d={pieSlicePath(58, 84, 38, 0, 35)} fill="#34D399" stroke={INK} strokeWidth="2.2" />
          <path d={pieSlicePath(58, 84, 38, 35, 100)} fill="#E2E8F0" stroke={INK} strokeWidth="2.2" />
          <text x="74" y="80" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>35%</text>
          <text x="58" y="136" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            전체 200명
          </text>

          {/* Method 1: 정석 */}
          <rect x="108" y="36" width="120" height="58" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="168" y="53" textAnchor="middle" className="font-game" fontSize="10" fill="#1D4ED8">
            정석: 전체 × 100분의 %
          </text>
          <text x="168" y="73" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            200 × 35/100 = <tspan fill="#DC2626">70명!</tspan>
          </text>
          <text x="168" y="88" textAnchor="middle" className="font-game" fontSize="9" fill="#64748B">
            (분모 100과 200 약분→2)
          </text>

          {/* Method 2: J-man 1% 치트키 */}
          <rect x="108" y="104" width="120" height="66" rx="2" fill={softBg('#FEF9C3')} stroke="#D97706" strokeWidth="2.2" />
          <text x="168" y="121" textAnchor="middle" className="font-game" fontSize="10" fill="#B45309">
            J-man 암산 치트: 1%부터!
          </text>
          <text x="168" y="140" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            100% = 200 → <tspan fill="#DC2626">1% = 2명!</tspan>
          </text>
          <text x="168" y="159" textAnchor="middle" className="font-game" fontSize="11.5" fill="#047857">
            35% = 2 × 35 = 70명!
          </text>

          <Stickman x={48} y={164} scale={0.78} pose="sunglasses" armL={[-12, 18]} armR={[20, 4]} />
          <text x="130" y="206" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
            1%가 몇 명인지 구하면 암산 3초 컷!
          </text>
        </svg>
      );
    }

    /* 13: 일부와 %로 전체 수 역추적하기 */
    case 'graph6_count_to_percent': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#EFF6FF')} />
          <text x="120" y="20" textAnchor="middle" className="font-game" fontSize="12" fill="#1E3A8A">
            역추적! 15%가 30명일 때 전체 학생은?
          </text>

          {/* Question ribbon */}
          <rect x="18" y="32" width="204" height="36" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <rect x="22" y="37" width="44" height="26" fill="#FDE047" stroke={INK} strokeWidth="1.6" />
          <text x="44" y="54" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>15%</text>
          <text x="136" y="55" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
            미술반 = <tspan fill="#DC2626">30명</tspan> → 전체(100%) = <tspan fill="#1D4ED8">?</tspan>
          </text>

          {/* Detective J-man */}
          <Stickman x={44} y={118} scale={0.86} pose="sunglasses" armL={[-12, 20]} armR={[24, 10]} />
          <circle cx="74" cy="126" r="12" fill="#E0F2FE" fillOpacity="0.65" stroke={INK} strokeWidth="2.2" />
          <line x1="82" y1="135" x2="90" y2="143" stroke={INK} strokeWidth="3" strokeLinecap="round" />

          {/* 2-step detective solution */}
          <rect x="98" y="82" width="128" height="94" rx="2" fill={INK} />
          <rect x="95" y="79" width="128" height="94" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="159" y="98" textAnchor="middle" className="font-game" fontSize="10.5" fill="#B45309">
            1단계: 1%부터 구하자!
          </text>
          <text x="159" y="116" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
            15% = 30명 → <tspan fill="#DC2626">1% = 2명</tspan>
          </text>
          <line x1="106" y1="125" x2="212" y2="125" stroke="#E2E8F0" strokeWidth="1.5" />
          <text x="159" y="142" textAnchor="middle" className="font-game" fontSize="10.5" fill="#047857">
            2단계: 100배 뻥튀기!
          </text>
          <text x="159" y="162" textAnchor="middle" className="font-game" fontSize="13" fill="#1D4ED8">
            100% = 2 × 100 = 200명!
          </text>

          <text x="120" y="206" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
            일부 ÷ 비율(30 ÷ 0.15 = 200)과 똑같아!
          </text>
        </svg>
      );
    }

    /* 14: [함정] 반올림했더니 99%·101%? 100% 맞추기! */
    case 'graph6_round_sum_100_trap': {
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#FFF7ED')} />
          <text x="120" y="20" textAnchor="middle" className="font-game" fontSize="12" fill="#C2410C">
            함정! 반올림 합이 99%·101%일 땐?
          </text>

          {/* Left: Gap 99% */}
          <rect x="14" y="34" width="100" height="84" rx="2" fill="#FFFFFF" stroke="#EF4444" strokeWidth="2.2" />
          <text x="64" y="51" textAnchor="middle" className="font-game" fontSize="10.5" fill="#DC2626">
            반올림했더니 99%?!
          </text>
          <text x="64" y="70" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            42 + 28 + 19 + 10
          </text>
          <text x="64" y="88" textAnchor="middle" className="font-game" fontSize="12.5" fill="#EF4444">
            = 99% (1% 빵꾸!)
          </text>
          {/* Mini broken ribbon */}
          <rect x="24" y="96" width="76" height="12" fill="#FCA5A5" stroke={INK} strokeWidth="1.5" />
          <rect x="100" y="96" width="5" height="12" fill="#FFFFFF" stroke="#EF4444" strokeDasharray="2 1" />

          {/* Right: Fixed 100% */}
          <rect x="126" y="34" width="100" height="84" rx="2" fill="#FFFFFF" stroke="#22C55E" strokeWidth="2.2" />
          <text x="176" y="51" textAnchor="middle" className="font-game" fontSize="10.5" fill="#15803D">
            해결: 큰 칸(기타) +1%!
          </text>
          <text x="176" y="70" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            <tspan fill="#15803D">43</tspan> + 28 + 19 + 10
          </text>
          <text x="176" y="88" textAnchor="middle" className="font-game" fontSize="12.5" fill="#15803D">
            = 딱 100% 완성!
          </text>
          <rect x="136" y="96" width="80" height="12" fill="#86EFAC" stroke={INK} strokeWidth="1.5" />

          {/* J-man hammering the 1% gap closed */}
          <Stickman x={54} y={148} scale={0.85} pose="headband" armL={[-12, 20]} armR={[20, 4]} />
          <rect x="92" y="132" width="134" height="54" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <text x="159" y="151" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            99%면 가장 큰 항목(기타) <tspan fill="#15803D">+1%</tspan>
          </text>
          <text x="159" y="170" textAnchor="middle" className="font-game" fontSize="10.5" fill={INK}>
            101%면 가장 큰 항목(기타) <tspan fill="#DC2626">-1%</tspan>
          </text>

          <text x="120" y="216" textAnchor="middle" className="font-game" fontSize="11.5" fill="#9A3412">
            반올림 그래프도 반드시 합계 100% 맞추기!
          </text>
        </svg>
      );
    }

    /* 15: 상황에 맞는 그래프 고르기 대결! */
    case 'graph6_compare_pick_best': {
      const rows = [
        { need: '지역별 학생 수 비교', pick: '그림그래프', bg: '#EFF6FF', border: '#2563EB' },
        { need: '여러 학급 비율(%) 비교', pick: '띠그래프', bg: '#ECFDF5', border: '#059669' },
        { need: '전체 중 차지 비율 한눈에', pick: '원그래프', bg: '#FFFBEB', border: '#D97706' },
        { need: '시간별 기온 변화 흐름', pick: '꺾은선그래프', bg: '#F5F3FF', border: '#7C3AED' },
      ];
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F8FAFC')} />
          <text x="120" y="20" textAnchor="middle" className="font-game" fontSize="12.5" fill={INK}>
            상황에 찰떡인 그래프 고르기!
          </text>

          {rows.map((r, i) => {
            const y = 32 + i * 38;
            return (
              <g key={r.pick}>
                <rect x="14" y={y} width="136" height="30" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
                <text x="82" y={y + 19} textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
                  {r.need}
                </text>
                <text x="156" y={y + 19} textAnchor="middle" className="font-game" fontSize="11" fill="#64748B">
                  →
                </text>
                <rect x="164" y={y} width="64" height="30" rx="2" fill={softBg(r.bg)} stroke={r.border} strokeWidth="2" />
                <text x="196" y={y + 19} textAnchor="middle" className="font-game" fontSize="10" fill={r.border}>
                  {r.pick}
                </text>
              </g>
            );
          })}

          <Stickman x={34} y={196} scale={0.5} pose="sunglasses" armL={[-12, 16]} armR={[14, 6]} />
          <text x="136" y="210" textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
            비율 비교는 띠·원! 시간 변화는 꺾은선!
          </text>
        </svg>
      );
    }

    /* 16: 최종보스: 기타 ?% 찾고 학생 수 구하기! */
    case 'graph6_boss': {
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
            최종 보스! 띠·원그래프 3관문
          </text>

          {/* 3 Gold-shadowed Boss Challenge Podiums */}
          <g transform="translate(46, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              1관문
            </text>
            <text x="-1" y="6" textAnchor="middle" className="font-game" fontSize="8.6" fill={INK}>
              40+25+20%
            </text>
            <text x="-1" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              세 항목 합?
            </text>
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              2관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              100%−85%
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              기타 몇 %?
            </text>
          </g>
          <g transform="translate(194, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              3관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              400명×15%
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              기타 몇 명?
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
            “합계 100% &amp; 1%=전체÷100!”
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

    case 'graph6_praise':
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
            6학년 1학기 5단원 완주!!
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
            멋진 도전자, 여러 그래프 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="9.6" fill="#334155">
            6-1 자료와 여러 가지 그래프 완전 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 그래프 탐정 챔피언 등극!!
          </text>
        </svg>
      );
    }
  }
};
