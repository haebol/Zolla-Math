import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';
import { HeroJMan } from './HeroJManVariants';

interface Graph2_2ComicSceneProps {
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

type StickPose = 'sunglasses' | 'happy' | 'headband' | 'panic' | 'crying';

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
}> = ({
  x,
  y,
  scale = 1,
  rotate = 0,
  pose = 'sunglasses',
  armL = [-14, 24],
  armR = [14, 10],
  legL = [-8, 51],
  legR = [8, 51],
  sweat = false,
}) => {
  const headR = 13.5;
  const hasHeadband = pose === 'headband';
  const shoeColor = '#7C3AED';

  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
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
      {sweat && (
        <path
          d="M 14 -10 Q 17 -6 15 -2 Q 12 -3 14 -10 Z"
          fill="#38BDF8"
          stroke={INK}
          strokeWidth="1.2"
        />
      )}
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
      {pose === 'headband' && (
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
          <path d="M -5 7 Q 0 3 5 7" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M -7 2 L -8 10" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
          <path d="M 7 2 L 8 10" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      <line x1="0" y1={headR} x2="0" y2="34" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
      <line x1="0" y1="19" x2={armL[0]} y2={armL[1]} stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <line x1="0" y1="19" x2={armR[0]} y2={armR[1]} stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <circle cx={armL[0]} cy={armL[1]} r="2.4" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <circle cx={armR[0]} cy={armR[1]} r="2.4" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <line x1="0" y1="34" x2={legL[0]} y2={legL[1]} stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
      <line x1="0" y1="34" x2={legR[0]} y2={legR[1]} stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
      <ellipse cx={legL[0] - 2} cy={legL[1] + 2} rx="5" ry="2.8" fill={shoeColor} stroke={INK} strokeWidth="1.6" />
      <ellipse cx={legR[0] + 2} cy={legR[1] + 2} rx="5" ry="2.8" fill={shoeColor} stroke={INK} strokeWidth="1.6" />
    </g>
  );
};

const OpenStage: React.FC<{
  skyTop?: string;
  skyBottom?: string;
  rayColor?: string;
  hillColor?: string;
  isBw: boolean;
  isInkSaver: boolean;
  tipBar?: string;
  tipAccent?: string;
  children: React.ReactNode;
}> = ({
  skyTop = '#EEF2FF',
  skyBottom = '#FFFBEB',
  rayColor = '#E0E7FF',
  hillColor = '#DCFCE7',
  isBw,
  isInkSaver,
  tipBar,
  tipAccent = '#2563EB',
  children,
}) => {
  const showBg = !isBw && !isInkSaver;
  return (
    <svg viewBox="0 0 240 230" className="w-full h-full select-none">
      <defs>
        <linearGradient id="g22Bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={showBg ? skyTop : '#FFFFFF'} />
          <stop offset="100%" stopColor={showBg ? skyBottom : '#FFFFFF'} />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="240" height="230" rx="14" fill="url(#g22Bg)" />
      {showBg && (
        <g opacity="0.55">
          <polygon points="120,108 0,0 50,0" fill={rayColor} />
          <polygon points="120,108 98,0 142,0" fill={rayColor} />
          <polygon points="120,108 190,0 240,0" fill={rayColor} />
          <polygon points="120,108 0,100 0,165" fill={rayColor} />
          <polygon points="120,108 240,100 240,165" fill={rayColor} />
        </g>
      )}
      {showBg && (
        <path d="M 0 184 Q 120 166 240 184 L 240 230 L 0 230 Z" fill={hillColor} />
      )}
      {isBw && (
        <rect x="2" y="2" width="236" height="226" rx="12" fill="none" stroke={INK} strokeWidth="2" />
      )}
      {children}
      {tipBar && (
        <g transform="translate(10, 196)">
          <rect x="1.5" y="1.5" width="220" height="24" rx="4" fill={isInkSaver || isBw ? '#CBD5E1' : INK} />
          <rect x="0" y="0" width="220" height="24" rx="4" fill="#FFFFFF" stroke={isBw ? INK : tipAccent} strokeWidth="2" />
          <text
            x="110"
            y="16"
            textAnchor="middle"
            className="font-game"
            fontSize="10.2"
            fill={isBw ? INK : tipAccent}
          >
            {tipBar}
          </text>
        </g>
      )}
    </svg>
  );
};

// Mini fruit icons for table_birth
const AppleDot: React.FC<{ x: number; y: number; r?: number; isBw: boolean }> = ({ x, y, r = 7, isBw }) => (
  <g transform={`translate(${x}, ${y})`}>
    <circle cx="0" cy="0" r={r} fill={isBw ? '#D1D5DB' : '#EF4444'} stroke={INK} strokeWidth="1.5" />
    <line x1="0" y1={-r} x2="2" y2={-r - 3} stroke={INK} strokeWidth="1.5" strokeLinecap="round" />
  </g>
);
const BananaDot: React.FC<{ x: number; y: number; isBw: boolean }> = ({ x, y, isBw }) => (
  <path
    d={`M ${x - 7} ${y + 3} Q ${x} ${y - 8} ${x + 7} ${y + 2} Q ${x} ${y - 1} ${x - 7} ${y + 3} Z`}
    fill={isBw ? '#F3F4F6' : '#FACC15'}
    stroke={INK}
    strokeWidth="1.5"
  />
);
const GrapeDot: React.FC<{ x: number; y: number; isBw: boolean }> = ({ x, y, isBw }) => (
  <g transform={`translate(${x}, ${y})`} fill={isBw ? '#9CA3AF' : '#A855F7'} stroke={INK} strokeWidth="1.1">
    <circle cx="-3" cy="-2" r="3" />
    <circle cx="3" cy="-2" r="3" />
    <circle cx="0" cy="3" r="3" />
  </g>
);

export const Graph2_2ComicScene: React.FC<Graph2_2ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isBw = inkMode === 'bw_worksheet';
  const isInkSaver = inkMode === 'ink_saver';

  // 00: Guide
  if (sceneType === 'graph2_2_guide') {
    return (
      <OpenStage
        skyTop="#FEF3C7"
        skyBottom="#EFF6FF"
        rayColor="#FDE68A"
        hillColor="#DBEAFE"
        isBw={isBw}
        isInkSaver={isInkSaver}
        tipBar="표 + ○ 그래프 + 함정 3장 = 14장!"
        tipAccent="#D97706"
      >
        <text x="120" y="34" textAnchor="middle" fontSize="18" fontWeight="900" fill={INK}>
          표와 그래프 도감
        </text>
        {/* Mini visual bars floating openly */}
        <g transform="translate(22, 62)">
          <rect x="0" y="64" width="22" height="32" rx="4" fill={isBw ? '#D1D5DB' : '#60A5FA'} stroke={INK} strokeWidth="2" />
          <rect x="30" y="28" width="22" height="68" rx="4" fill={isBw ? '#9CA3AF' : '#F472B6'} stroke={INK} strokeWidth="2" />
          <rect x="60" y="46" width="22" height="50" rx="4" fill={isBw ? '#E5E7EB' : '#34D399'} stroke={INK} strokeWidth="2" />
          <line x1="-6" y1="96" x2="90" y2="96" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
        </g>
        {/* Mini 正 tally */}
        <text x="132" y="106" fontSize="34" fontWeight="900" fill={isBw ? INK : '#EF4444'}>
          正
        </text>
        <text x="168" y="103" fontSize="18" fontWeight="900" fill={INK}>
          = 5
        </text>
        {/* Active stickman pointing up at chart */}
        <Stickman x={175} y={130} scale={0.9} pose="sunglasses" armL={[-20, 4]} armR={[16, 20]} legL={[-10, 50]} legR={[10, 50]} />
        <text x="120" y="182" textAnchor="middle" fontSize="13" fontWeight="900" fill={isBw ? INK : '#1D4ED8'}>
          정리하고 · 세고 · 한눈에 비교!
        </text>
      </OpenStage>
    );
  }

  // 01: table_birth
  if (sceneType === 'graph2_2_table_birth') {
    return (
      <OpenStage
        skyTop="#FEF9C3"
        skyBottom="#ECFDF5"
        rayColor="#FEF08A"
        hillColor="#D1FAE5"
        isBw={isBw}
        isInkSaver={isInkSaver}
        tipBar="같은 것끼리 모아 수 적기 = 표!"
        tipAccent="#B45309"
      >
        {/* Left: messy pile */}
        <text x="48" y="28" textAnchor="middle" fontSize="12" fontWeight="900" fill={isBw ? INK : '#DC2626'}>
          뒤죽박죽!
        </text>
        <AppleDot x={24} y={48} isBw={isBw} />
        <BananaDot x={54} y={46} isBw={isBw} />
        <GrapeDot x={76} y={56} isBw={isBw} />
        <AppleDot x={38} y={70} isBw={isBw} />
        <AppleDot x={66} y={76} isBw={isBw} />
        <BananaDot x={22} y={84} isBw={isBw} />
        <AppleDot x={46} y={96} isBw={isBw} />
        <GrapeDot x={72} y={102} isBw={isBw} />
        <BananaDot x={28} y={110} isBw={isBw} />

        {/* Arrow */}
        <path d="M 92 78 L 114 78" stroke={isBw ? INK : '#2563EB'} strokeWidth="4" strokeLinecap="round" />
        <polygon points="112,70 124,78 112,86" fill={isBw ? INK : '#2563EB'} />

        {/* Right: clean table */}
        <g transform="translate(128, 36)">
          <rect x="0" y="0" width="96" height="92" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <line x1="0" y1="24" x2="96" y2="24" stroke={INK} strokeWidth="2" />
          <line x1="0" y1="47" x2="96" y2="47" stroke={INK} strokeWidth="1.5" />
          <line x1="0" y1="70" x2="96" y2="70" stroke={INK} strokeWidth="1.5" />
          <line x1="56" y1="0" x2="56" y2="92" stroke={INK} strokeWidth="2" />
          <text x="28" y="16" textAnchor="middle" fontSize="11" fontWeight="900" fill={INK}>과일</text>
          <text x="76" y="16" textAnchor="middle" fontSize="11" fontWeight="900" fill={INK}>수</text>
          <text x="28" y="40" textAnchor="middle" fontSize="11" fontWeight="800" fill={isBw ? INK : '#DC2626'}>사과</text>
          <text x="76" y="41" textAnchor="middle" fontSize="14" fontWeight="900" fill={INK}>4</text>
          <text x="28" y="63" textAnchor="middle" fontSize="11" fontWeight="800" fill={isBw ? INK : '#CA8A04'}>바나나</text>
          <text x="76" y="64" textAnchor="middle" fontSize="14" fontWeight="900" fill={INK}>3</text>
          <text x="28" y="85" textAnchor="middle" fontSize="11" fontWeight="800" fill={isBw ? INK : '#7E22CE'}>포도</text>
          <text x="76" y="86" textAnchor="middle" fontSize="14" fontWeight="900" fill={INK}>2</text>
        </g>

        {/* Active Stickman sorting with broom/hands */}
        <Stickman x={92} y={136} scale={0.85} pose="happy" armL={[-18, 12]} armR={[22, 6]} legL={[-10, 50]} legR={[10, 50]} />
        <text x="166" y="158" textAnchor="middle" fontSize="14" fontWeight="900" fill={isBw ? INK : '#059669'}>
          합계 9개!
        </text>
      </OpenStage>
    );
  }

  // 02: tally_five
  if (sceneType === 'graph2_2_tally_five') {
    return (
      <OpenStage
        skyTop="#EFF6FF"
        skyBottom="#FEF3C7"
        rayColor="#DBEAFE"
        hillColor="#E0E7FF"
        isBw={isBw}
        isInkSaver={isInkSaver}
        tipBar="正 = 5획! 5 + 5 + 2 = 12명"
        tipAccent="#2563EB"
      >
        <text x="120" y="34" textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>
          바를 정(正)자 = 5개 묶음!
        </text>
        {/* Big tally glyphs floating */}
        <g transform="translate(26, 94)">
          <text x="0" y="0" fontSize="54" fontWeight="900" fill={isBw ? INK : '#2563EB'}>正</text>
          <text x="27" y="22" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#2563EB'}>5</text>
          <text x="64" y="-8" fontSize="22" fontWeight="900" fill={INK}>+</text>
          <text x="80" y="0" fontSize="54" fontWeight="900" fill={isBw ? INK : '#2563EB'}>正</text>
          <text x="107" y="22" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#2563EB'}>5</text>
          <text x="144" y="-8" fontSize="22" fontWeight="900" fill={INK}>+</text>
          {/* Partial 2 strokes (丅) */}
          <g transform="translate(160, -34)">
            <line x1="2" y1="6" x2="36" y2="6" stroke={isBw ? INK : '#EF4444'} strokeWidth="6" strokeLinecap="round" />
            <line x1="19" y1="6" x2="19" y2="34" stroke={isBw ? INK : '#EF4444'} strokeWidth="6" strokeLinecap="round" />
          </g>
          <text x="179" y="22" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#EF4444'}>2</text>
        </g>

        {/* Big answer + Stickman holding giant brush */}
        <Stickman x={60} y={136} scale={0.86} pose="sunglasses" armL={[-14, 24]} armR={[24, 2]} legL={[-9, 50]} legR={[9, 50]} />
        <line x1="82" y1="138" x2="98" y2="112" stroke={isBw ? INK : '#92400E'} strokeWidth="4" strokeLinecap="round" />
        <circle cx="99" cy="110" r="4" fill={isBw ? INK : '#EF4444'} />
        <text x="160" y="162" textAnchor="middle" fontSize="28" fontWeight="900" fill={isBw ? INK : '#DC2626'}>
          = 12명!
        </text>
      </OpenStage>
    );
  }

  // 03: sum_check_trap
  if (sceneType === 'graph2_2_sum_check_trap') {
    return (
      <OpenStage
        skyTop="#FEE2E2"
        skyBottom="#FEF3C7"
        rayColor="#FECACA"
        hillColor="#FEE2E2"
        isBw={isBw}
        isInkSaver={isInkSaver}
        tipBar="합계 ≠ 전체 수? 1명 놓쳤다!"
        tipAccent="#DC2626"
      >
        <text x="120" y="30" textAnchor="middle" fontSize="14" fontWeight="900" fill={isBw ? INK : '#DC2626'}>
          전체 15명인데 왜 14명?!
        </text>
        {/* Clean sum equation floating */}
        <g transform="translate(120, 74)">
          <text x="0" y="0" textAnchor="middle" fontSize="26" fontWeight="900" fill={INK}>
            6 + 5 + 3 ={' '}
            <tspan fill={isBw ? INK : '#DC2626'}>14</tspan>
          </text>
          <text x="0" y="28" textAnchor="middle" fontSize="18" fontWeight="900" fill={isBw ? INK : '#2563EB'}>
            전체 15명 ≠ 14명!
          </text>
        </g>

        {/* Panic Stickman searching + peeking missing student */}
        <Stickman x={64} y={132} scale={0.88} pose="panic" sweat armL={[-16, 6]} armR={[20, 12]} legL={[-10, 50]} legR={[10, 50]} />
        {/* Missing student silhouette waving */}
        <g transform="translate(174, 134)">
          <circle cx="0" cy="0" r="12" fill={isBw ? '#E5E7EB' : '#FDE68A'} stroke={INK} strokeWidth="2.4" strokeDasharray="3 2" />
          <text x="0" y="4" textAnchor="middle" fontSize="13" fontWeight="900" fill={INK}>?</text>
          <line x1="0" y1="12" x2="0" y2="30" stroke={INK} strokeWidth="2.6" strokeDasharray="3 2" />
          <line x1="0" y1="18" x2="-15" y2="6" stroke={INK} strokeWidth="2.4" />
          <line x1="0" y1="18" x2="14" y2="24" stroke={INK} strokeWidth="2.4" />
          <text x="0" y="48" textAnchor="middle" fontSize="12" fontWeight="900" fill={isBw ? INK : '#DC2626'}>
            나 빠졌어!
          </text>
        </g>
        {/* Big X mismatch mark */}
        <text x="120" y="148" textAnchor="middle" fontSize="28" fontWeight="900" fill={isBw ? INK : '#EF4444'}>
          ✗
        </text>
      </OpenStage>
    );
  }

  // 04: graph_birth
  if (sceneType === 'graph2_2_graph_birth') {
    const colData = [
      { label: '개', n: 4, color: '#3B82F6', x: 52 },
      { label: '고양이', n: 6, color: '#F43F5E', x: 112 },
      { label: '토끼', n: 2, color: '#10B981', x: 172 },
    ];
    return (
      <OpenStage
        skyTop="#F5F3FF"
        skyBottom="#ECFEFF"
        rayColor="#DDD6FE"
        hillColor="#CCFBF1"
        isBw={isBw}
        isInkSaver={isInkSaver}
        tipBar="아래 기준선부터 같은 ○ 쌓기!"
        tipAccent="#7C3AED"
      >
        <text x="120" y="24" textAnchor="middle" fontSize="14" fontWeight="900" fill={INK}>
          좋아하는 동물 ○ 그래프
        </text>
        {/* Baseline & horizontal ticks */}
        {[0, 1, 2, 3, 4, 5, 6].map((n) => (
          <g key={n}>
            <line x1="26" y1={156 - n * 19} x2="206" y2={156 - n * 19} stroke={isBw ? '#9CA3AF' : '#CBD5E1'} strokeWidth={n === 0 ? 2.8 : 1} />
            {n > 0 && <text x="18" y={160 - n * 19} textAnchor="end" fontSize="10" fontWeight="800" fill={INK}>{n}</text>}
          </g>
        ))}
        <line x1="26" y1="156" x2="206" y2="156" stroke={INK} strokeWidth="2.8" />
        {/* Circles */}
        {colData.map((col) => (
          <g key={col.label}>
            {Array.from({ length: col.n }).map((_, i) => (
              <circle
                key={i}
                cx={col.x}
                cy={146.5 - i * 19}
                r="7.8"
                fill={isBw ? '#E5E7EB' : col.color}
                stroke={INK}
                strokeWidth="1.8"
              />
            ))}
            <text x={col.x} y="174" textAnchor="middle" fontSize="12" fontWeight="900" fill={INK}>
              {col.label}
            </text>
          </g>
        ))}
        {/* Stickman placing top circle on cat */}
        {/* Stickman reaching high placing the top circle on cat */}
        <Stickman x={212} y={132} scale={0.78} rotate={-10} pose="happy" armL={[-24, -12]} armR={[14, 18]} legL={[-10, 44]} legR={[10, 48]} />
      </OpenStage>
    );
  }

  // 05: align_baseline_trap
  if (sceneType === 'graph2_2_align_baseline_trap') {
    return (
      <OpenStage
        skyTop="#FEE2E2"
        skyBottom="#FFF7ED"
        rayColor="#FECACA"
        hillColor="#FFEDD5"
        isBw={isBw}
        isInkSaver={isInkSaver}
        tipBar="○ 크기·간격 똑같이! 아래부터!"
        tipAccent="#DC2626"
      >
        <text x="120" y="26" textAnchor="middle" fontSize="14" fontWeight="900" fill={isBw ? INK : '#DC2626'}>
          3개가 4개보다 높아 보여?!
        </text>
        {/* Baseline */}
        <line x1="26" y1="158" x2="210" y2="158" stroke={INK} strokeWidth="2.6" />
        {/* Left: BAD (3 big spaced circles) */}
        <g transform="translate(66, 0)">
          <circle cx="0" cy="138" r="12" fill={isBw ? '#9CA3AF' : '#EF4444'} stroke={INK} strokeWidth="2" />
          <circle cx="0" cy="98" r="12" fill={isBw ? '#9CA3AF' : '#EF4444'} stroke={INK} strokeWidth="2" />
          <circle cx="0" cy="58" r="12" fill={isBw ? '#9CA3AF' : '#EF4444'} stroke={INK} strokeWidth="2" />
          <text x="0" y="175" textAnchor="middle" fontSize="12" fontWeight="900" fill={isBw ? INK : '#DC2626'}>
            3개 (반칙 ✗)
          </text>
        </g>
        {/* Right: GOOD (4 neat circles) */}
        <g transform="translate(136, 0)">
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} cx="0" cy={148 - i * 18} r="7.5" fill={isBw ? '#E5E7EB' : '#10B981'} stroke={INK} strokeWidth="1.8" />
          ))}
          <text x="0" y="175" textAnchor="middle" fontSize="12" fontWeight="900" fill={isBw ? INK : '#059669'}>
            4개 (정답 ○)
          </text>
        </g>
        {/* Panic stickman looking at uneven heights */}
        {/* Panic stickman leaning back holding uneven ruler */}
        <Stickman x={196} y={118} scale={0.82} rotate={8} pose="panic" sweat armL={[-24, -12]} armR={[16, 16]} legL={[-11, 46]} legR={[10, 50]} />
        <line x1="172" y1="108" x2="152" y2="96" stroke={isBw ? INK : '#DC2626'} strokeWidth="3.2" strokeLinecap="round" />
      </OpenStage>
    );
  }

  // 06: most_least
  if (sceneType === 'graph2_2_most_least') {
    const bars = [
      { label: '피자', n: 7, h: 105, c: '#F59E0B', x: 46 },
      { label: '떡볶이', n: 5, h: 75, c: '#EF4444', x: 96 },
      { label: '김밥', n: 2, h: 30, c: '#3B82F6', x: 146 },
    ];
    return (
      <OpenStage
        skyTop="#ECFDF5"
        skyBottom="#FEF9C3"
        rayColor="#D1FAE5"
        hillColor="#DCFCE7"
        isBw={isBw}
        isInkSaver={isInkSaver}
        tipBar="가장 높은 줄=최대 · 낮은 줄=최소"
        tipAccent="#059669"
      >
        <line x1="22" y1="160" x2="180" y2="160" stroke={INK} strokeWidth="2.8" />
        {bars.map((b) => (
          <g key={b.label}>
            <rect
              x={b.x - 16}
              y={160 - b.h}
              width="32"
              height={b.h}
              rx="6"
              fill={isBw ? '#E5E7EB' : b.c}
              stroke={INK}
              strokeWidth="2.2"
            />
            <text x={b.x} y={154 - b.h} textAnchor="middle" fontSize="14" fontWeight="900" fill={INK}>
              {b.n}
            </text>
            <text x={b.x} y="177" textAnchor="middle" fontSize="11.5" fontWeight="900" fill={INK}>
              {b.label}
            </text>
          </g>
        ))}
        {/* Crown on tallest */}
        <path
          d="M 34 38 L 38 24 L 46 32 L 54 24 L 58 38 Z"
          fill={isBw ? '#D1D5DB' : '#FACC15'}
          stroke={INK}
          strokeWidth="1.8"
        />
        <text x="46" y="18" textAnchor="middle" fontSize="11" fontWeight="900" fill={isBw ? INK : '#B45309'}>
          최대!
        </text>
        {/* Flag label on shortest */}
        <text x="146" y="110" textAnchor="middle" fontSize="11" fontWeight="900" fill={isBw ? INK : '#2563EB'}>
          최소!
        </text>
        {/* Active stickman cheering with arms up */}
        <Stickman x={202} y={128} scale={0.82} pose="happy" armL={[-18, -6]} armR={[18, -6]} legL={[-8, 50]} legR={[8, 50]} />
      </OpenStage>
    );
  }

  // 07: diff_count
  if (sceneType === 'graph2_2_diff_count') {
    return (
      <OpenStage
        skyTop="#E0F2FE"
        skyBottom="#F0FDF4"
        rayColor="#BAE6FD"
        hillColor="#DCFCE7"
        isBw={isBw}
        isInkSaver={isInkSaver}
        tipBar="차이 = 큰 수 − 작은 수 (7−3=4)"
        tipAccent="#0284C7"
      >
        <line x1="22" y1="162" x2="178" y2="162" stroke={INK} strokeWidth="2.8" />
        {/* Soccer: 7 */}
        {Array.from({ length: 7 }).map((_, i) => (
          <circle
            key={`s${i}`}
            cx="54"
            cy={152 - i * 18}
            r="7.4"
            fill={isBw ? (i >= 3 ? '#9CA3AF' : '#E5E7EB') : i >= 3 ? '#F97316' : '#38BDF8'}
            stroke={INK}
            strokeWidth="1.8"
          />
        ))}
        <text x="54" y="180" textAnchor="middle" fontSize="12" fontWeight="900" fill={INK}>축구 7</text>
        {/* Basketball: 3 */}
        {Array.from({ length: 3 }).map((_, i) => (
          <circle
            key={`b${i}`}
            cx="128"
            cy={152 - i * 18}
            r="7.4"
            fill={isBw ? '#E5E7EB' : '#38BDF8'}
            stroke={INK}
            strokeWidth="1.8"
          />
        ))}
        <text x="128" y="180" textAnchor="middle" fontSize="12" fontWeight="900" fill={INK}>농구 3</text>
        {/* Dashed equality cut line */}
        <line x1="36" y1="107" x2="148" y2="107" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.2" strokeDasharray="5 3" />
        {/* Gap bracket showing 4 extra */}
        <path d="M 80 38 L 92 38 L 92 104 L 80 104" fill="none" stroke={isBw ? INK : '#EA580C'} strokeWidth="2.4" />
        <text x="116" y="72" textAnchor="middle" fontSize="18" fontWeight="900" fill={isBw ? INK : '#EA580C'}>
          +4!
        </text>
        <text x="126" y="92" textAnchor="middle" fontSize="12" fontWeight="900" fill={INK}>
          7 − 3 = 4
        </text>
        <Stickman x={198} y={128} scale={0.85} pose="sunglasses" armL={[-18, 6]} armR={[14, 22]} legL={[-9, 50]} legR={[9, 50]} />
      </OpenStage>
    );
  }

  // 08: table_vs_graph
  if (sceneType === 'graph2_2_table_vs_graph') {
    return (
      <OpenStage
        skyTop="#FFF7ED"
        skyBottom="#EFF6FF"
        rayColor="#FED7AA"
        hillColor="#DBEAFE"
        isBw={isBw}
        isInkSaver={isInkSaver}
        tipBar="정확한 수=표 · 한눈 비교=그래프"
        tipAccent="#EA580C"
      >
        {/* Divider */}
        <line x1="120" y1="20" x2="120" y2="180" stroke={isBw ? INK : '#CBD5E1'} strokeWidth="2" strokeDasharray="5 4" />
        {/* Left: Table */}
        <text x="60" y="34" textAnchor="middle" fontSize="16" fontWeight="900" fill={isBw ? INK : '#2563EB'}>
          표
        </text>
        <g transform="translate(20, 48)">
          <rect x="0" y="0" width="80" height="58" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <line x1="0" y1="29" x2="80" y2="29" stroke={INK} strokeWidth="1.8" />
          <line x1="40" y1="0" x2="40" y2="58" stroke={INK} strokeWidth="1.8" />
          <text x="20" y="20" textAnchor="middle" fontSize="12" fontWeight="900" fill={INK}>가</text>
          <text x="60" y="20" textAnchor="middle" fontSize="13" fontWeight="900" fill={isBw ? INK : '#2563EB'}>12</text>
          <text x="20" y="49" textAnchor="middle" fontSize="12" fontWeight="900" fill={INK}>합</text>
          <text x="60" y="49" textAnchor="middle" fontSize="13" fontWeight="900" fill={isBw ? INK : '#DC2626'}>30</text>
        </g>
        <text x="60" y="132" textAnchor="middle" fontSize="12" fontWeight="900" fill={INK}>
          정확한 수·합계
        </text>
        <Stickman x={60} y={144} scale={0.62} pose="sunglasses" armL={[-16, 8]} armR={[16, 8]} legL={[-8, 48]} legR={[8, 48]} />

        {/* Right: Graph */}
        <text x="180" y="34" textAnchor="middle" fontSize="16" fontWeight="900" fill={isBw ? INK : '#EA580C'}>
          그래프
        </text>
        <g transform="translate(142, 48)">
          <rect x="4" y="30" width="18" height="28" rx="3" fill={isBw ? '#D1D5DB' : '#60A5FA'} stroke={INK} strokeWidth="1.8" />
          <rect x="29" y="6" width="18" height="52" rx="3" fill={isBw ? '#9CA3AF' : '#FB923C'} stroke={INK} strokeWidth="1.8" />
          <rect x="54" y="22" width="18" height="36" rx="3" fill={isBw ? '#E5E7EB' : '#34D399'} stroke={INK} strokeWidth="1.8" />
          <line x1="-2" y1="58" x2="78" y2="58" stroke={INK} strokeWidth="2.4" />
        </g>
        <text x="180" y="132" textAnchor="middle" fontSize="12" fontWeight="900" fill={INK}>
          많고 적음 비교
        </text>
        <Stickman x={180} y={144} scale={0.62} pose="happy" armL={[-16, 4]} armR={[16, 4]} legL={[-8, 48]} legR={[8, 48]} />
      </OpenStage>
    );
  }

  // 09: title_missing_trap
  if (sceneType === 'graph2_2_title_missing_trap') {
    return (
      <OpenStage
        skyTop="#FEE2E2"
        skyBottom="#F8FAFC"
        rayColor="#FECACA"
        hillColor="#E2E8F0"
        isBw={isBw}
        isInkSaver={isInkSaver}
        tipBar="제목 · 항목 · 단위 3가지 필수!"
        tipAccent="#DC2626"
      >
        <text x="120" y="30" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#DC2626'}>
          제목: ( ? ? ? )
        </text>
        <text x="36" y="60" fontSize="12" fontWeight="900" fill={isBw ? INK : '#DC2626'}>
          단위?
        </text>
        {/* Mystery bars */}
        <line x1="36" y1="150" x2="176" y2="150" stroke={INK} strokeWidth="2.6" />
        <rect x="52" y="88" width="24" height="62" rx="4" fill={isBw ? '#D1D5DB' : '#94A3B8'} stroke={INK} strokeWidth="2" />
        <rect x="92" y="64" width="24" height="86" rx="4" fill={isBw ? '#9CA3AF' : '#64748B'} stroke={INK} strokeWidth="2" />
        <rect x="132" y="106" width="24" height="44" rx="4" fill={isBw ? '#E5E7EB' : '#CBD5E1'} stroke={INK} strokeWidth="2" />
        <text x="64" y="168" textAnchor="middle" fontSize="14" fontWeight="900" fill={isBw ? INK : '#DC2626'}>?</text>
        <text x="104" y="168" textAnchor="middle" fontSize="14" fontWeight="900" fill={isBw ? INK : '#DC2626'}>?</text>
        <text x="144" y="168" textAnchor="middle" fontSize="14" fontWeight="900" fill={isBw ? INK : '#DC2626'}>?</text>
        {/* Crying stickman holding blank sign searching for title */}
        <Stickman x={200} y={118} scale={0.82} rotate={-8} pose="crying" sweat armL={[-22, -10]} armR={[18, -6]} legL={[-10, 46]} legR={[10, 50]} />
        <rect x="171" y="96" width="16" height="12" rx="2" fill="#FFFFFF" stroke={isBw ? INK : '#DC2626'} strokeWidth="1.6" />
        <text x="179" y="106" textAnchor="middle" fontSize="10" fontWeight="900" fill={isBw ? INK : '#DC2626'}>?</text>
        <text x="104" y="185" textAnchor="middle" fontSize="11.5" fontWeight="900" fill={isBw ? INK : '#DC2626'}>
          이게 무슨 그래프야?!
        </text>
      </OpenStage>
    );
  }

  // 10: missing_value
  if (sceneType === 'graph2_2_missing_value') {
    return (
      <OpenStage
        skyTop="#F3E8FF"
        skyBottom="#FEF9C3"
        rayColor="#E9D5FF"
        hillColor="#FDE68A"
        isBw={isBw}
        isInkSaver={isInkSaver}
        tipBar="합계 − 아는 칸 = 숨은 칸(5)"
        tipAccent="#7C3AED"
      >
        <text x="120" y="28" textAnchor="middle" fontSize="14" fontWeight="900" fill={INK}>
          전체 합계 = <tspan fill={isBw ? INK : '#7C3AED'}>20명</tspan>
        </text>
        {/* Clean open table */}
        <g transform="translate(20, 44)">
          <rect x="0" y="0" width="200" height="58" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <line x1="0" y1="26" x2="200" y2="26" stroke={INK} strokeWidth="2" />
          {[40, 80, 120, 160].map((lx) => (
            <line key={lx} x1={lx} y1="0" x2={lx} y2="58" stroke={INK} strokeWidth="1.6" />
          ))}
          <text x="20" y="17" textAnchor="middle" fontSize="11" fontWeight="900" fill={INK}>봄</text>
          <text x="60" y="17" textAnchor="middle" fontSize="11" fontWeight="900" fill={INK}>여름</text>
          <text x="100" y="17" textAnchor="middle" fontSize="11" fontWeight="900" fill={INK}>가을</text>
          <text x="140" y="17" textAnchor="middle" fontSize="11" fontWeight="900" fill={INK}>겨울</text>
          <text x="180" y="17" textAnchor="middle" fontSize="11" fontWeight="900" fill={isBw ? INK : '#7C3AED'}>합계</text>
          <text x="20" y="48" textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>5</text>
          <text x="60" y="48" textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>7</text>
          <text x="100" y="48" textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>3</text>
          <text x="140" y="48" textAnchor="middle" fontSize="18" fontWeight="900" fill={isBw ? INK : '#DC2626'}>□</text>
          <text x="180" y="48" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#7C3AED'}>20</text>
        </g>

        <text x="150" y="132" textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>
          5 + 7 + 3 = 15
        </text>
        <text x="150" y="160" textAnchor="middle" fontSize="22" fontWeight="900" fill={isBw ? INK : '#DC2626'}>
          □ = 20 − 15 = 5!
        </text>
        {/* Active Stickman detective with magnifying glass */}
        <Stickman x={54} y={136} scale={0.82} pose="sunglasses" armL={[-12, 22]} armR={[20, 6]} legL={[-8, 48]} legR={[8, 48]} />
        <circle cx="80" cy="134" r="9" fill="none" stroke={INK} strokeWidth="2.4" />
        <line x1="86" y1="141" x2="93" y2="148" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      </OpenStage>
    );
  }

  // 11: survey_design
  if (sceneType === 'graph2_2_survey_design') {
    return (
      <OpenStage
        skyTop="#ECFDF5"
        skyBottom="#EFF6FF"
        rayColor="#D1FAE5"
        hillColor="#DCFCE7"
        isBw={isBw}
        isInkSaver={isInkSaver}
        tipBar="한 사람당 딱 한 곳! 빠짐없이!"
        tipAccent="#059669"
      >
        <text x="120" y="30" textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>
          좋은 조사 보기 만들기!
        </text>
        {/* Check marks */}
        <g transform="translate(24, 58)">
          <circle cx="10" cy="0" r="9" fill={isBw ? '#E5E7EB' : '#10B981'} stroke={INK} strokeWidth="1.8" />
          <text x="10" y="4" textAnchor="middle" fontSize="11" fontWeight="900" fill={isBw ? INK : '#FFFFFF'}>✓</text>
          <text x="28" y="5" fontSize="14" fontWeight="900" fill={INK}>겹치지 않기!</text>
        </g>
        <g transform="translate(24, 92)">
          <circle cx="10" cy="0" r="9" fill={isBw ? '#E5E7EB' : '#10B981'} stroke={INK} strokeWidth="1.8" />
          <text x="10" y="4" textAnchor="middle" fontSize="11" fontWeight="900" fill={isBw ? INK : '#FFFFFF'}>✓</text>
          <text x="28" y="5" fontSize="14" fontWeight="900" fill={INK}>‘기타’ 꼭 넣기!</text>
        </g>
        <g transform="translate(24, 126)">
          <circle cx="10" cy="0" r="9" fill={isBw ? '#E5E7EB' : '#EF4444'} stroke={INK} strokeWidth="1.8" />
          <text x="10" y="4" textAnchor="middle" fontSize="11" fontWeight="900" fill={isBw ? INK : '#FFFFFF'}>✗</text>
          <text x="28" y="5" fontSize="14" fontWeight="900" fill={isBw ? INK : '#DC2626'}>두 곳 중복 금지!</text>
        </g>
        {/* Stickman holding clipboard & raising hand */}
        <Stickman x={196} y={118} scale={0.9} pose="happy" armL={[-18, 12]} armR={[14, -4]} legL={[-8, 50]} legR={[8, 50]} />
        <rect x="164" y="122" width="16" height="22" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
        <line x1="168" y1="128" x2="176" y2="128" stroke={INK} strokeWidth="1.4" />
        <line x1="168" y1="133" x2="176" y2="133" stroke={INK} strokeWidth="1.4" />
        <text x="110" y="172" textAnchor="middle" fontSize="13" fontWeight="900" fill={isBw ? INK : '#059669'}>
          정확한 표의 시작 = 좋은 질문!
        </text>
      </OpenStage>
    );
  }

  // 12: boss
  if (sceneType === 'graph2_2_boss') {
    return (
      <OpenStage
        skyTop="#FEE2E2"
        skyBottom="#FEF3C7"
        rayColor="#FECACA"
        hillColor="#FDE68A"
        isBw={isBw}
        isInkSaver={isInkSaver}
        tipBar="□=8명! 최대−최소 = 8−4 = 4명"
        tipAccent="#DC2626"
      >
        <text x="120" y="28" textAnchor="middle" fontSize="14" fontWeight="900" fill={isBw ? INK : '#DC2626'}>
          BOSS! 6 + 4 + □ = 18
        </text>
        {/* HeroJMan karate kick */}
        <HeroJMan variant="karate_kick" x={66} y={112} scale={0.86} bwMode={isBw} />
        {/* Impact burst */}
        <polygon
          points="126,96 134,82 140,94 152,88 144,102 156,108 142,110 144,124 134,112 122,120 126,106 114,100"
          fill={isBw ? '#FFFFFF' : '#FACC15'}
          stroke={INK}
          strokeWidth="1.8"
        />
        {/* Floating Boss Bar Chart */}
        <g transform="translate(154, 62)">
          <rect x="0" y="42" width="16" height="44" rx="3" fill={isBw ? '#D1D5DB' : '#60A5FA'} stroke={INK} strokeWidth="2" />
          <rect x="22" y="56" width="16" height="30" rx="3" fill={isBw ? '#E5E7EB' : '#34D399'} stroke={INK} strokeWidth="2" />
          <rect x="44" y="14" width="18" height="72" rx="3" fill={isBw ? '#9CA3AF' : '#EF4444'} stroke={INK} strokeWidth="2" />
          <text x="53" y="10" textAnchor="middle" fontSize="14" fontWeight="900" fill={isBw ? INK : '#DC2626'}>8!</text>
          <line x1="-6" y1="86" x2="68" y2="86" stroke={INK} strokeWidth="2.4" />
        </g>
        <text x="148" y="176" textAnchor="middle" fontSize="16" fontWeight="900" fill={isBw ? INK : '#DC2626'}>
          차이: 8 − 4 = 4명!
        </text>
      </OpenStage>
    );
  }

  // 13: praise
  return (
    <OpenStage
      skyTop="#FEF3C7"
      skyBottom="#ECFDF5"
      rayColor="#FDE68A"
      hillColor="#D1FAE5"
      isBw={isBw}
      isInkSaver={isInkSaver}
      tipBar="표와 그래프 14장 완전 정복!"
      tipAccent="#D97706"
    >
      <text x="120" y="32" textAnchor="middle" fontSize="17" fontWeight="900" fill={isBw ? INK : '#B45309'}>
        자료 정리 마스터!
      </text>
      <HeroJMan variant="super_stand" x={76} y={118} scale={0.92} bwMode={isBw} />
      {/* Golden ascending bar trophy */}
      <g transform="translate(132, 66)">
        <rect x="0" y="54" width="18" height="36" rx="4" fill={isBw ? '#E5E7EB' : '#FDE047'} stroke={INK} strokeWidth="2" />
        <rect x="24" y="32" width="18" height="58" rx="4" fill={isBw ? '#D1D5DB' : '#FACC15'} stroke={INK} strokeWidth="2" />
        <rect x="48" y="8" width="18" height="82" rx="4" fill={isBw ? '#9CA3AF' : '#F59E0B'} stroke={INK} strokeWidth="2" />
        <line x1="-6" y1="90" x2="72" y2="90" stroke={INK} strokeWidth="2.6" />
        <text x="57" y="-2" textAnchor="middle" fontSize="16" fontWeight="900" fill={isBw ? INK : '#D97706'}>★</text>
      </g>
      <text x="166" y="176" textAnchor="middle" fontSize="14" fontWeight="900" fill={isBw ? INK : '#059669'}>
        14 / 14 CLEAR!
      </text>
    </OpenStage>
  );
};
