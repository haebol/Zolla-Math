import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';
import { HeroJMan } from './HeroJManVariants';

interface Rule2_2ComicSceneProps {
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
        <path d={`M ${-headR + 1} -6 L ${-headR - 8} -9 Q ${-headR - 11} -6 ${-headR - 9} -2`} fill="none" stroke="#EF4444" strokeWidth="2.8" strokeLinecap="round" />
      )}
      <circle cx="0" cy="0" r={headR} fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
      <LoopHair x={0} y={-headR} />
      {sweat && <path d="M 14 -10 Q 17 -6 15 -2 Q 12 -3 14 -10 Z" fill="#38BDF8" stroke={INK} strokeWidth="1.2" />}
      {hasHeadband && <path d={`M ${-headR + 0.5} -5.5 Q 0 -3.5 ${headR - 0.5} -5.5`} fill="none" stroke="#EF4444" strokeWidth="3.6" strokeLinecap="round" />}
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
        <linearGradient id="r22Bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={showBg ? skyTop : '#FFFFFF'} />
          <stop offset="100%" stopColor={showBg ? skyBottom : '#FFFFFF'} />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="240" height="230" rx="14" fill="url(#r22Bg)" />
      {showBg && (
        <g opacity="0.55">
          <polygon points="120,108 0,0 50,0" fill={rayColor} />
          <polygon points="120,108 98,0 142,0" fill={rayColor} />
          <polygon points="120,108 190,0 240,0" fill={rayColor} />
          <polygon points="120,108 0,100 0,165" fill={rayColor} />
          <polygon points="120,108 240,100 240,165" fill={rayColor} />
        </g>
      )}
      {showBg && <path d="M 0 184 Q 120 166 240 184 L 240 230 L 0 230 Z" fill={hillColor} />}
      {isBw && <rect x="2" y="2" width="236" height="226" rx="12" fill="none" stroke={INK} strokeWidth="2" />}
      {children}
      {tipBar && (
        <g transform="translate(10, 196)">
          <rect x="1.5" y="1.5" width="220" height="24" rx="4" fill={isInkSaver || isBw ? '#CBD5E1' : INK} />
          <rect x="0" y="0" width="220" height="24" rx="4" fill="#FFFFFF" stroke={isBw ? INK : tipAccent} strokeWidth="2" />
          <text x="110" y="16" textAnchor="middle" className="font-game" fontSize="10.2" fill={isBw ? INK : tipAccent}>
            {tipBar}
          </text>
        </g>
      )}
    </svg>
  );
};

export const Rule2_2ComicScene: React.FC<Rule2_2ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isBw = inkMode === 'bw_worksheet';
  const isInkSaver = inkMode === 'ink_saver';

  // 00: Guide
  if (sceneType === 'rule2_2_guide') {
    return (
      <OpenStage skyTop="#FEF3C7" skyBottom="#F3E8FF" rayColor="#FDE68A" hillColor="#E9D5FF" isBw={isBw} isInkSaver={isInkSaver} tipBar="표 · 무늬 · 달력 규칙 14장!" tipAccent="#D97706">
        <text x="120" y="34" textAnchor="middle" fontSize="18" fontWeight="900" fill={INK}>규칙 찾기 도감</text>
        {/* Pattern shapes */}
        <g transform="translate(26, 66)">
          <polygon points="14,0 28,24 0,24" fill={isBw ? '#D1D5DB' : '#EF4444'} stroke={INK} strokeWidth="2" />
          <circle cx="48" cy="12" r="12" fill={isBw ? '#9CA3AF' : '#3B82F6'} stroke={INK} strokeWidth="2" />
          <rect x="70" y="0" width="24" height="24" rx="3" fill={isBw ? '#E5E7EB' : '#10B981'} stroke={INK} strokeWidth="2" />
          <text x="114" y="20" fontSize="22" fontWeight="900" fill={INK}>→ ?</text>
        </g>
        <text x="80" y="132" textAnchor="middle" fontSize="18" fontWeight="900" fill={isBw ? INK : '#7C3AED'}>
          +1 · +7 · 3×7
        </text>
        {/* Active detective stickman */}
        <Stickman x={178} y={118} scale={0.92} pose="sunglasses" armL={[-20, 4]} armR={[16, 18]} legL={[-10, 50]} legR={[10, 50]} />
        <circle cx="152" cy="116" r="10" fill="none" stroke={INK} strokeWidth="2.4" />
        <line x1="145" y1="123" x2="138" y2="132" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
        <text x="86" y="168" textAnchor="middle" fontSize="13" fontWeight="900" fill={isBw ? INK : '#2563EB'}>
          숨은 비밀번호를 찾아라!
        </text>
      </OpenStage>
    );
  }

  // 01: add_pattern
  if (sceneType === 'rule2_2_add_pattern') {
    const rows = [
      [2, 3, 4, 5],
      [3, 4, 5, 6],
      [4, 5, 6, 7],
    ];
    return (
      <OpenStage skyTop="#EFF6FF" skyBottom="#ECFEFF" rayColor="#DBEAFE" hillColor="#CCFBF1" isBw={isBw} isInkSaver={isInkSaver} tipBar="덧셈표 →, ↓ 방향마다 +1씩!" tipAccent="#2563EB">
        <text x="120" y="28" textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>덧셈표 계단 규칙</text>
        <g transform="translate(26, 44)">
          <rect x="0" y="0" width="128" height="96" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          {[32, 64, 96].map((x) => <line key={x} x1={x} y1="0" x2={x} y2="96" stroke={INK} strokeWidth="1.5" />)}
          {[32, 64].map((y) => <line key={y} x1="0" y1={y} x2="128" y2={y} stroke={INK} strokeWidth="1.5" />)}
          {rows.map((r, ri) => r.map((v, ci) => (
            <text key={`${ri}-${ci}`} x={ci * 32 + 16} y={ri * 32 + 21} textAnchor="middle" fontSize="15" fontWeight="900" fill={ri === 0 ? (isBw ? INK : '#2563EB') : ci === 0 ? (isBw ? INK : '#059669') : INK}>
              {v}
            </text>
          )))}
          {/* +1 arrows */}
          <path d="M 16 112 L 110 112" stroke={isBw ? INK : '#2563EB'} strokeWidth="3.2" strokeLinecap="round" />
          <polygon points="108,106 118,112 108,118" fill={isBw ? INK : '#2563EB'} />
          <text x="64" y="130" textAnchor="middle" fontSize="13" fontWeight="900" fill={isBw ? INK : '#2563EB'}>+1 씩 커져!</text>
          <path d="M -14 14 L -14 82" stroke={isBw ? INK : '#059669'} strokeWidth="3.2" strokeLinecap="round" />
          <polygon points="-20,80 -14,90 -8,80" fill={isBw ? INK : '#059669'} />
        </g>
        {/* Stickman climbing +1 stair pointing left at grid */}
        <Stickman x={196} y={114} scale={0.84} rotate={-8} pose="happy" armL={[-24, -6]} armR={[14, 18]} legL={[-12, 44]} legR={[10, 50]} />
      </OpenStage>
    );
  }

  // 02: diag_same
  if (sceneType === 'rule2_2_diag_same') {
    const rows = [
      [4, 5, 6],
      [5, 6, 7],
      [6, 7, 8],
    ];
    return (
      <OpenStage skyTop="#FEF3C7" skyBottom="#FFFBEB" rayColor="#FDE68A" hillColor="#FEF08A" isBw={isBw} isInkSaver={isInkSaver} tipBar="↗ 대각선은 숫자가 모두 똑같아!" tipAccent="#B45309">
        <text x="120" y="28" textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>덧셈표 ↗ 대각선 마법!</text>
        <g transform="translate(26, 44)">
          <rect x="0" y="0" width="114" height="114" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          {[38, 76].map((d) => (
            <g key={d}>
              <line x1={d} y1="0" x2={d} y2="114" stroke={INK} strokeWidth="1.5" />
              <line x1="0" y1={d} x2="114" y2={d} stroke={INK} strokeWidth="1.5" />
            </g>
          ))}
          {/* Highlight diagonal 6-6-6 */}
          {[0, 1, 2].map((i) => (
            <rect key={i} x={i * 38 + 2} y={(2 - i) * 38 + 2} width="34" height="34" rx="5" fill={isBw ? '#D1D5DB' : '#FDE047'} />
          ))}
          {rows.map((r, ri) => r.map((v, ci) => (
            <text key={`${ri}-${ci}`} x={ci * 38 + 19} y={ri * 38 + 25} textAnchor="middle" fontSize="17" fontWeight="900" fill={ri + ci === 2 ? (isBw ? INK : '#B45309') : INK}>
              {v}
            </text>
          )))}
          <path d="M 10 104 L 104 10" stroke={isBw ? INK : '#EA580C'} strokeWidth="2.8" strokeDasharray="5 3" />
        </g>
        <text x="186" y="76" textAnchor="middle" fontSize="14" fontWeight="900" fill={INK}>1+5 = 6</text>
        <text x="186" y="96" textAnchor="middle" fontSize="14" fontWeight="900" fill={INK}>2+4 = 6</text>
        <text x="186" y="116" textAnchor="middle" fontSize="14" fontWeight="900" fill={isBw ? INK : '#EA580C'}>3+3 = 6</text>
        {/* Stickman pointing wand up along the diagonal 6-6-6 */}
        <Stickman x={188} y={136} scale={0.76} rotate={-6} pose="sunglasses" armL={[-22, -10]} armR={[14, 18]} legL={[-8, 46]} legR={[10, 44]} />
        <line x1="168" y1="128" x2="150" y2="112" stroke={isBw ? INK : '#EA580C'} strokeWidth="2.4" strokeLinecap="round" />
      </OpenStage>
    );
  }

  // 03: diag_jump_trap
  if (sceneType === 'rule2_2_diag_jump_trap') {
    const rows = [
      [2, 3, 4],
      [3, 4, 5],
      [4, 5, 6],
    ];
    return (
      <OpenStage skyTop="#FEE2E2" skyBottom="#FFF7ED" rayColor="#FECACA" hillColor="#FFEDD5" isBw={isBw} isInkSaver={isInkSaver} tipBar="↗는 똑같고, ↘는 +2씩 점프!" tipAccent="#DC2626">
        <text x="120" y="28" textAnchor="middle" fontSize="14" fontWeight="900" fill={isBw ? INK : '#DC2626'}>
          ↘ 방향은 똑같은 게 아니야!
        </text>
        <g transform="translate(26, 44)">
          <rect x="0" y="0" width="114" height="114" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          {[38, 76].map((d) => (
            <g key={d}>
              <line x1={d} y1="0" x2={d} y2="114" stroke={INK} strokeWidth="1.5" />
              <line x1="0" y1={d} x2="114" y2={d} stroke={INK} strokeWidth="1.5" />
            </g>
          ))}
          {[0, 1, 2].map((i) => (
            <rect key={i} x={i * 38 + 2} y={i * 38 + 2} width="34" height="34" rx="5" fill={isBw ? '#9CA3AF' : '#FCA5A5'} />
          ))}
          {rows.map((r, ri) => r.map((v, ci) => (
            <text key={`${ri}-${ci}`} x={ci * 38 + 19} y={ri * 38 + 25} textAnchor="middle" fontSize="17" fontWeight="900" fill={INK}>
              {v}
            </text>
          )))}
          <path d="M 10 10 L 104 104" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.8" />
        </g>
        <text x="188" y="72" textAnchor="middle" fontSize="18" fontWeight="900" fill={isBw ? INK : '#DC2626'}>2→4→6</text>
        <text x="188" y="96" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#DC2626'}>+2씩!!</text>
        <Stickman x={188} y={118} scale={0.84} pose="panic" sweat armL={[-18, 0]} armR={[18, 0]} legL={[-8, 50]} legR={[8, 50]} />
      </OpenStage>
    );
  }

  // 04: mul_table_rule
  if (sceneType === 'rule2_2_mul_table_rule') {
    const nums = [3, 6, 9, 12, 15];
    return (
      <OpenStage skyTop="#ECFDF5" skyBottom="#EFF6FF" rayColor="#D1FAE5" hillColor="#DCFCE7" isBw={isBw} isInkSaver={isInkSaver} tipBar="3단 줄은 +3씩! 뛰어세기!" tipAccent="#059669">
        <text x="120" y="34" textAnchor="middle" fontSize="16" fontWeight="900" fill={isBw ? INK : '#059669'}>3단 뛰어세기 점프!</text>
        {/* Jump arcs */}
        {nums.map((n, i) => (
          <g key={n}>
            <circle cx={32 + i * 44} cy="112" r="16" fill={isBw ? '#E5E7EB' : '#34D399'} stroke={INK} strokeWidth="2.2" />
            <text x={32 + i * 44} y="118" textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>{n}</text>
            {i < 4 && (
              <g>
                <path d={`M ${40 + i * 44} 92 Q ${54 + i * 44} 68 ${68 + i * 44} 92`} fill="none" stroke={isBw ? INK : '#059669'} strokeWidth="2.6" />
                <text x={54 + i * 44} y="74" textAnchor="middle" fontSize="12" fontWeight="900" fill={isBw ? INK : '#DC2626'}>+3</text>
              </g>
            )}
          </g>
        ))}
        {/* Stickman hopping along */}
        <Stickman x={120} y={136} scale={0.78} pose="happy" armL={[-18, -4]} armR={[18, -4]} legL={[-12, 42]} legR={[12, 34]} />
      </OpenStage>
    );
  }

  // 05: mul_symmetry
  if (sceneType === 'rule2_2_mul_symmetry') {
    return (
      <OpenStage skyTop="#F5F3FF" skyBottom="#FEF3C7" rayColor="#DDD6FE" hillColor="#E9D5FF" isBw={isBw} isInkSaver={isInkSaver} tipBar="거울 대칭: 3×7 = 7×3 = 21!" tipAccent="#7C3AED">
        <text x="120" y="30" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#7C3AED'}>곱셈표 데칼코마니!</text>
        {/* Fold mirror line */}
        <line x1="120" y1="48" x2="120" y2="162" stroke={isBw ? INK : '#7C3AED'} strokeWidth="2.8" strokeDasharray="6 4" />
        <text x="64" y="88" textAnchor="middle" fontSize="22" fontWeight="900" fill={isBw ? INK : '#2563EB'}>3 × 7</text>
        <text x="64" y="116" textAnchor="middle" fontSize="22" fontWeight="900" fill={INK}>= 21</text>
        <text x="176" y="88" textAnchor="middle" fontSize="22" fontWeight="900" fill={isBw ? INK : '#DC2626'}>7 × 3</text>
        <text x="176" y="116" textAnchor="middle" fontSize="22" fontWeight="900" fill={INK}>= 21</text>
        {/* Curved fold arrow */}
        <path d="M 86 64 Q 120 42 154 64" fill="none" stroke={isBw ? INK : '#D97706'} strokeWidth="2.8" />
        <polygon points="150,56 160,66 146,66" fill={isBw ? INK : '#D97706'} />
        <Stickman x={120} y={136} scale={0.78} pose="sunglasses" armL={[-24, 6]} armR={[24, 6]} legL={[-10, 48]} legR={[10, 48]} />
      </OpenStage>
    );
  }

  // 06: mul_missing_box
  if (sceneType === 'rule2_2_mul_missing_box') {
    return (
      <OpenStage skyTop="#EFF6FF" skyBottom="#FFF7ED" rayColor="#DBEAFE" hillColor="#E0E7FF" isBw={isBw} isInkSaver={isInkSaver} tipBar="가로 4 × 세로 6 = □(24)!" tipAccent="#2563EB">
        <text x="120" y="28" textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>십자 교차점으로 빈칸 찾기!</text>
        <g transform="translate(46, 46)">
          <rect x="0" y="0" width="108" height="108" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          {[36, 72].map((d) => (
            <g key={d}>
              <line x1={d} y1="0" x2={d} y2="108" stroke={INK} strokeWidth="1.6" />
              <line x1="0" y1={d} x2="108" y2={d} stroke={INK} strokeWidth="1.6" />
            </g>
          ))}
          {/* Highlight cross */}
          <rect x="2" y="38" width="104" height="32" fill={isBw ? '#E5E7EB' : '#DBEAFE'} opacity="0.8" />
          <rect x="74" y="2" width="32" height="104" fill={isBw ? '#E5E7EB' : '#DBEAFE'} opacity="0.8" />
          <rect x="74" y="38" width="32" height="32" rx="4" fill={isBw ? '#D1D5DB' : '#FDE047'} stroke={isBw ? INK : '#D97706'} strokeWidth="2" />
          <text x="18" y="24" textAnchor="middle" fontSize="14" fontWeight="900" fill={INK}>×</text>
          <text x="54" y="24" textAnchor="middle" fontSize="14" fontWeight="900" fill={INK}>5</text>
          <text x="90" y="24" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#DC2626'}>6</text>
          <text x="18" y="60" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#2563EB'}>4</text>
          <text x="54" y="60" textAnchor="middle" fontSize="14" fontWeight="900" fill={INK}>20</text>
          <text x="90" y="61" textAnchor="middle" fontSize="18" fontWeight="900" fill={isBw ? INK : '#B45309'}>□</text>
          <text x="18" y="96" textAnchor="middle" fontSize="14" fontWeight="900" fill={INK}>5</text>
          <text x="54" y="96" textAnchor="middle" fontSize="14" fontWeight="900" fill={INK}>25</text>
          <text x="90" y="96" textAnchor="middle" fontSize="14" fontWeight="900" fill={INK}>30</text>
        </g>
        <text x="120" y="178" textAnchor="middle" fontSize="16" fontWeight="900" fill={isBw ? INK : '#2563EB'}>4 × 6 = 24!</text>
        {/* Stickman aiming laser pointer right into cross cell □ */}
        <Stickman x={198} y={118} scale={0.8} rotate={-10} pose="headband" armL={[-26, -8]} armR={[14, 22]} legL={[-10, 46]} legR={[10, 48]} />
        <line x1="176" y1="108" x2="156" y2="96" stroke={isBw ? INK : '#D97706'} strokeWidth="2.6" strokeDasharray="4 2" />
      </OpenStage>
    );
  }

  // 07: even_odd_trap
  if (sceneType === 'rule2_2_even_odd_trap') {
    return (
      <OpenStage skyTop="#FEE2E2" skyBottom="#FEF3C7" rayColor="#FECACA" hillColor="#FEE2E2" isBw={isBw} isInkSaver={isInkSaver} tipBar="5단 끝 5·0 / 짝수단 끝 모두 짝수!" tipAccent="#DC2626">
        <text x="120" y="30" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#DC2626'}>끝자리 비밀번호!</text>
        {/* 5 times table ending digits */}
        <g transform="translate(22, 54)">
          <text x="0" y="18" fontSize="16" fontWeight="900" fill={isBw ? INK : '#2563EB'}>5단:</text>
          <text x="48" y="18" fontSize="18" fontWeight="900" fill={INK}>5, 1<tspan fill={isBw ? INK : '#DC2626'}>0</tspan>, 1<tspan fill={isBw ? INK : '#DC2626'}>5</tspan>, 2<tspan fill={isBw ? INK : '#DC2626'}>0</tspan></text>
          <text x="0" y="60" fontSize="16" fontWeight="900" fill={isBw ? INK : '#059669'}>4단:</text>
          <text x="48" y="60" fontSize="18" fontWeight="900" fill={INK}><tspan fill={isBw ? INK : '#059669'}>4</tspan>, <tspan fill={isBw ? INK : '#059669'}>8</tspan>, 1<tspan fill={isBw ? INK : '#059669'}>2</tspan>, 1<tspan fill={isBw ? INK : '#059669'}>6</tspan></text>
        </g>
        <text x="86" y="156" textAnchor="middle" fontSize="14" fontWeight="900" fill={isBw ? INK : '#DC2626'}>4단에 홀수는 없다!</text>
        {/* Stickman jumping back shocked at missing odd digits */}
        <Stickman x={194} y={120} scale={0.8} rotate={10} pose="panic" sweat armL={[-22, -12]} armR={[18, -6]} legL={[-11, 46]} legR={[10, 50]} />
      </OpenStage>
    );
  }

  // 08: shape_grow
  if (sceneType === 'rule2_2_shape_grow') {
    const groups = [
      { n: 1, x: 24, blocks: [[0, 0]] },
      { n: 3, x: 64, blocks: [[0, 0], [1, 0], [0, -1]] },
      { n: 5, x: 112, blocks: [[0, 0], [1, 0], [2, 0], [0, -1], [0, -2]] },
      { n: 7, x: 170, blocks: [[0, 0], [1, 0], [2, 0], [3, 0], [0, -1], [0, -2], [0, -3]] },
    ];
    return (
      <OpenStage skyTop="#FEF9C3" skyBottom="#ECFDF5" rayColor="#FEF08A" hillColor="#D1FAE5" isBw={isBw} isInkSaver={isInkSaver} tipBar="1 → 3 → 5 → 7 (+2씩 증가!)" tipAccent="#B45309">
        <text x="120" y="28" textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>점점 커지는 L자 블록!</text>
        {groups.map((g, gi) => (
          <g key={gi} transform={`translate(${g.x}, 126)`}>
            {g.blocks.map(([bx, by], bi) => (
              <rect
                key={bi}
                x={bx * 12}
                y={by * 12}
                width="11"
                height="11"
                rx="2"
                fill={isBw ? (bi === 0 ? '#9CA3AF' : '#E5E7EB') : g.n === 7 ? '#F59E0B' : '#38BDF8'}
                stroke={INK}
                strokeWidth="1.5"
              />
            ))}
            <text x={gi * 6 + 6} y="28" textAnchor="middle" fontSize="14" fontWeight="900" fill={g.n === 7 ? (isBw ? INK : '#DC2626') : INK}>
              {g.n}개
            </text>
          </g>
        ))}
        <text x="120" y="176" textAnchor="middle" fontSize="13" fontWeight="900" fill={isBw ? INK : '#059669'}>매번 +2개씩 길어져!</text>
        <Stickman x={198} y={62} scale={0.56} pose="happy" armL={[-16, -2]} armR={[16, -2]} legL={[-8, 46]} legR={[8, 46]} />
      </OpenStage>
    );
  }

  // 09: repeat_block
  if (sceneType === 'rule2_2_repeat_block') {
    const drawShape = (kind: number, cx: number, cy: number) => {
      if (kind === 0) return <polygon key={cx} points={`${cx},${cy - 10} ${cx + 10},${cy + 9} ${cx - 10},${cy + 9}`} fill={isBw ? '#D1D5DB' : '#EF4444'} stroke={INK} strokeWidth="2" />;
      if (kind === 1) return <circle key={cx} cx={cx} cy={cy} r="9.5" fill={isBw ? '#9CA3AF' : '#3B82F6'} stroke={INK} strokeWidth="2" />;
      return <rect key={cx} x={cx - 9} y={cy - 9} width="18" height="18" rx="2" fill={isBw ? '#E5E7EB' : '#10B981'} stroke={INK} strokeWidth="2" />;
    };
    return (
      <OpenStage skyTop="#ECFDF5" skyBottom="#FEF3C7" rayColor="#D1FAE5" hillColor="#DCFCE7" isBw={isBw} isInkSaver={isInkSaver} tipBar="반복 마디 (▲ ● ■) 찾기!" tipAccent="#059669">
        <text x="120" y="34" textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>한 묶음(마디)에 네모 쳐!</text>
        {/* Repeat unit box 1 */}
        <rect x="18" y="66" width="96" height="44" rx="8" fill={isBw ? '#F3F4F6' : '#FEF08A'} stroke={isBw ? INK : '#D97706'} strokeWidth="2.6" strokeDasharray="5 3" />
        {/* Repeat unit box 2 */}
        <rect x="126" y="66" width="96" height="44" rx="8" fill={isBw ? '#FFFFFF' : '#E0F2FE'} stroke={isBw ? INK : '#2563EB'} strokeWidth="2.2" strokeDasharray="5 3" />
        {[0, 1, 2].map((k) => drawShape(k, 38 + k * 28, 88))}
        {[0, 1, 2].map((k) => drawShape(k, 146 + k * 28, 88))}
        <text x="66" y="130" textAnchor="middle" fontSize="12" fontWeight="900" fill={isBw ? INK : '#B45309'}>1묶음</text>
        <text x="174" y="130" textAnchor="middle" fontSize="12" fontWeight="900" fill={isBw ? INK : '#2563EB'}>2묶음</text>
        <Stickman x={120} y={134} scale={0.78} pose="sunglasses" armL={[-20, 4]} armR={[20, 4]} legL={[-8, 48]} legR={[8, 48]} />
      </OpenStage>
    );
  }

  // 10: nth_shape_trap
  if (sceneType === 'rule2_2_nth_shape_trap') {
    return (
      <OpenStage skyTop="#FEE2E2" skyBottom="#EFF6FF" rayColor="#FECACA" hillColor="#DBEAFE" isBw={isBw} isInkSaver={isInkSaver} tipBar="3개씩 3번=9 → 10번째는 ▲!" tipAccent="#DC2626">
        <text x="120" y="28" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#DC2626'}>
          10번째 모양, 다 그릴래?!
        </text>
        <text x="120" y="62" textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>
          3번째 ■ · 6번째 ■ · 9번째 ■
        </text>
        <path d="M 120 74 L 120 94" stroke={isBw ? INK : '#2563EB'} strokeWidth="3.4" strokeLinecap="round" />
        <polygon points="113,92 120,103 127,92" fill={isBw ? INK : '#2563EB'} />
        <text x="90" y="128" textAnchor="middle" fontSize="17" fontWeight="900" fill={isBw ? INK : '#DC2626'}>
          10번째 =
        </text>
        <polygon points="152,102 172,138 132,138" fill={isBw ? '#D1D5DB' : '#EF4444'} stroke={INK} strokeWidth="2.6" />
        <text x="152" y="160" textAnchor="middle" fontSize="13" fontWeight="900" fill={isBw ? INK : '#DC2626'}>새 묶음 첫째!</text>
        <Stickman x={48} y={132} scale={0.82} pose="sunglasses" armL={[-12, 22]} armR={[20, 6]} legL={[-8, 48]} legR={[8, 48]} />
      </OpenStage>
    );
  }

  // 11: calendar_rule
  if (sceneType === 'rule2_2_calendar_rule') {
    return (
      <OpenStage skyTop="#F3E8FF" skyBottom="#ECFEFF" rayColor="#E9D5FF" hillColor="#CCFBF1" isBw={isBw} isInkSaver={isInkSaver} tipBar="달력: →+1 · ↓+7 · ↘+8!" tipAccent="#7C3AED">
        <text x="120" y="28" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#7C3AED'}>달력 속 +7의 마법!</text>
        <g transform="translate(36, 46)">
          <rect x="0" y="0" width="112" height="112" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <line x1="56" y1="0" x2="56" y2="112" stroke={INK} strokeWidth="2" />
          <line x1="0" y1="56" x2="112" y2="56" stroke={INK} strokeWidth="2" />
          <text x="28" y="34" textAnchor="middle" fontSize="20" fontWeight="900" fill={INK}>8</text>
          <text x="84" y="34" textAnchor="middle" fontSize="20" fontWeight="900" fill={isBw ? INK : '#2563EB'}>9</text>
          <text x="28" y="90" textAnchor="middle" fontSize="20" fontWeight="900" fill={isBw ? INK : '#059669'}>15</text>
          <text x="84" y="90" textAnchor="middle" fontSize="20" fontWeight="900" fill={isBw ? INK : '#DC2626'}>16</text>
        </g>
        <text x="190" y="72" textAnchor="middle" fontSize="14" fontWeight="900" fill={isBw ? INK : '#2563EB'}>→ +1</text>
        <text x="190" y="96" textAnchor="middle" fontSize="14" fontWeight="900" fill={isBw ? INK : '#059669'}>↓ +7</text>
        <text x="190" y="120" textAnchor="middle" fontSize="14" fontWeight="900" fill={isBw ? INK : '#DC2626'}>↘ +8</text>
        {/* Stickman leaping down a whole week (+7) */}
        <Stickman x={190} y={136} scale={0.76} rotate={8} pose="happy" armL={[-18, -12]} armR={[20, -10]} legL={[-12, 42]} legR={[11, 46]} />
      </OpenStage>
    );
  }

  // 12: boss
  if (sceneType === 'rule2_2_boss') {
    return (
      <OpenStage skyTop="#FEE2E2" skyBottom="#FEF3C7" rayColor="#FECACA" hillColor="#FDE68A" isBw={isBw} isInkSaver={isInkSaver} tipBar="22일 · 4×6=24 · 10번째=▲!" tipAccent="#DC2626">
        <text x="120" y="28" textAnchor="middle" fontSize="14" fontWeight="900" fill={isBw ? INK : '#DC2626'}>BOSS! 규칙 3콤보 격파!</text>
        <HeroJMan variant="karate_kick" x={68} y={114} scale={0.86} bwMode={isBw} />
        <polygon points="122,94 132,78 138,92 152,84 142,100 156,108 140,112 142,126 130,112 118,120 124,104 112,96" fill={isBw ? '#FFFFFF' : '#FACC15'} stroke={INK} strokeWidth="1.8" />
        <g transform="translate(178, 72)">
          <text x="0" y="0" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#059669'}>15+7=22!</text>
          <text x="0" y="34" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#2563EB'}>4×6=24!</text>
          <text x="0" y="68" textAnchor="middle" fontSize="16" fontWeight="900" fill={isBw ? INK : '#DC2626'}>10번째=▲!</text>
        </g>
      </OpenStage>
    );
  }

  // 13: praise
  return (
    <OpenStage skyTop="#FEF3C7" skyBottom="#ECFDF5" rayColor="#FDE68A" hillColor="#D1FAE5" isBw={isBw} isInkSaver={isInkSaver} tipBar="규칙 찾기 & 2-2 올클리어!" tipAccent="#D97706">
      <text x="120" y="32" textAnchor="middle" fontSize="17" fontWeight="900" fill={isBw ? INK : '#B45309'}>규칙 탐정 마스터!</text>
      <HeroJMan variant="super_stand" x={76} y={118} scale={0.92} bwMode={isBw} />
      {/* Big golden magnifying trophy */}
      <g transform="translate(166, 98)">
        <circle cx="0" cy="-10" r="24" fill={isBw ? '#E5E7EB' : '#FDE047'} stroke={INK} strokeWidth="2.8" />
        <text x="0" y="-4" textAnchor="middle" fontSize="22" fontWeight="900" fill={isBw ? INK : '#B45309'}>★</text>
        <line x1="16" y1="8" x2="34" y2="30" stroke={INK} strokeWidth="6" strokeLinecap="round" />
      </g>
      <text x="166" y="168" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#059669'}>2학년 완주 CLEAR!</text>
    </OpenStage>
  );
};
