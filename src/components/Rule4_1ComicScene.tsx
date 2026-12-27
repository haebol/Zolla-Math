import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';
import { HeroJMan } from './HeroJManVariants';

interface Rule4_1ComicSceneProps {
  sceneType: EpisodeSceneType;
  inkMode?: PrintInkMode;
}

const INK = '#141B29';

const LoopHair: React.FC<{ x?: number; y?: number; color?: string }> = ({ x = 0, y = -13, color = INK }) => (
  <path d={`M ${x} ${y} C ${x - 2} ${y - 8}, ${x + 7} ${y - 8}, ${x + 4.5} ${y}`} fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
);

type StickPose = 'sunglasses' | 'happy' | 'headband' | 'panic' | 'crying';

const Stickman: React.FC<{
  x: number; y: number; scale?: number; rotate?: number; pose?: StickPose;
  armL?: [number, number]; armR?: [number, number]; legL?: [number, number]; legR?: [number, number]; sweat?: boolean;
}> = ({ x, y, scale = 1, rotate = 0, pose = 'sunglasses', armL = [-14, 24], armR = [14, 10], legL = [-8, 51], legR = [8, 51], sweat = false }) => {
  const headR = 13.5;
  const hasHeadband = pose === 'headband';
  const shoeColor = hasHeadband ? '#DC2626' : '#7C3AED';
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      {hasHeadband && <path d={`M ${-headR + 1} -6 L ${-headR - 8} -9 Q ${-headR - 11} -6 ${-headR - 9} -2`} fill="none" stroke="#EF4444" strokeWidth="2.8" strokeLinecap="round" />}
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
  skyTop?: string; skyBottom?: string; rayColor?: string; hillColor?: string;
  isBw: boolean; isInkSaver: boolean; tipBar?: string; tipAccent?: string; children: React.ReactNode;
}> = ({ skyTop = '#EEF2FF', skyBottom = '#FFFBEB', rayColor = '#E0E7FF', hillColor = '#DCFCE7', isBw, isInkSaver, tipBar, tipAccent = '#2563EB', children }) => {
  const showBg = !isBw && !isInkSaver;
  return (
    <svg viewBox="0 0 240 230" className="w-full h-full select-none">
      <defs>
        <linearGradient id="r41Bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={showBg ? skyTop : '#FFFFFF'} />
          <stop offset="100%" stopColor={showBg ? skyBottom : '#FFFFFF'} />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="240" height="230" rx="14" fill="url(#r41Bg)" />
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
          <text x="110" y="16" textAnchor="middle" className="font-game" fontSize="10.2" fill={isBw ? INK : tipAccent}>{tipBar}</text>
        </g>
      )}
    </svg>
  );
};

export const Rule4_1ComicScene: React.FC<Rule4_1ComicSceneProps> = ({ sceneType, inkMode = 'full' }) => {
  const isBw = inkMode === 'bw_worksheet';
  const isInkSaver = inkMode === 'ink_saver';

  if (sceneType === 'rule4_1_guide') {
    return (
      <OpenStage skyTop="#FEF3C7" skyBottom="#F5F3FF" rayColor="#FDE68A" hillColor="#E9D5FF" isBw={isBw} isInkSaver={isInkSaver} tipBar="수 배열 · 도형 수 · 계산식 = 14장!" tipAccent="#D97706">
        <text x="120" y="34" textAnchor="middle" fontSize="17" fontWeight="900" fill={INK}>4-1 규칙 찾기 도감</text>
        <text x="90" y="84" textAnchor="middle" fontSize="22" fontWeight="900" fill={isBw ? INK : '#2563EB'}>1 · 4 · 9 · 16</text>
        <text x="90" y="120" textAnchor="middle" fontSize="18" fontWeight="900" fill={isBw ? INK : '#7C3AED'}>111×111 = 12321</text>
        <text x="90" y="154" textAnchor="middle" fontSize="17" fontWeight="900" fill={isBw ? INK : '#059669'}>600÷200 = 3</text>
        {/* Stickman detective aiming magnifying glass at pattern equations */}
        <Stickman x={196} y={118} scale={0.86} rotate={-8} pose="sunglasses" armL={[-24, -6]} armR={[16, 16]} legL={[-10, 48]} legR={[10, 50]} />
        <circle cx="174" cy="112" r="9" fill={isBw ? '#FFFFFF' : '#FEF08A'} fillOpacity="0.6" stroke={INK} strokeWidth="2.2" />
        <line x1="167" y1="119" x2="160" y2="127" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
      </OpenStage>
    );
  }

  if (sceneType === 'rule4_1_num_grid_jump') {
    return (
      <OpenStage skyTop="#EFF6FF" skyBottom="#ECFEFF" rayColor="#DBEAFE" hillColor="#CCFBF1" isBw={isBw} isInkSaver={isInkSaver} tipBar="→ +100씩 · ↓ +1000씩 점프!" tipAccent="#2563EB">
        <text x="120" y="28" textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>수 배열표 방향별 규칙!</text>
        <g transform="translate(24, 48)">
          <rect x="0" y="0" width="136" height="92" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <line x1="68" y1="0" x2="68" y2="92" stroke={INK} strokeWidth="2" />
          <line x1="0" y1="46" x2="136" y2="46" stroke={INK} strokeWidth="2" />
          <text x="34" y="29" textAnchor="middle" fontSize="16" fontWeight="900" fill={INK}>1100</text>
          <text x="102" y="29" textAnchor="middle" fontSize="16" fontWeight="900" fill={isBw ? INK : '#2563EB'}>1200</text>
          <text x="34" y="75" textAnchor="middle" fontSize="16" fontWeight="900" fill={isBw ? INK : '#059669'}>2100</text>
          <text x="102" y="75" textAnchor="middle" fontSize="16" fontWeight="900" fill={isBw ? INK : '#DC2626'}>2200</text>
        </g>
        <text x="92" y="164" textAnchor="middle" fontSize="14" fontWeight="900" fill={isBw ? INK : '#2563EB'}>→ +100 / ↓ +1000</text>
        {/* Stickman hopping right/down pointing at +100 / +1000 jumps */}
        <Stickman x={198} y={116} scale={0.82} rotate={8} pose="happy" armL={[-22, -12]} armR={[18, 8]} legL={[-12, 42]} legR={[12, 48]} />
      </OpenStage>
    );
  }

  if (sceneType === 'rule4_1_seq_diff') {
    const nums = [1, 3, 6, 10, 15];
    const diffs = ['+2', '+3', '+4', '+5'];
    return (
      <OpenStage skyTop="#FEF3C7" skyBottom="#FFFBEB" rayColor="#FDE68A" hillColor="#FEF08A" isBw={isBw} isInkSaver={isInkSaver} tipBar="차이도 규칙! +2, +3, +4, +5!" tipAccent="#B45309">
        <text x="120" y="34" textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>점점 커지는 차이 수열!</text>
        {nums.map((n, i) => (
          <g key={n}>
            <circle cx={30 + i * 45} cy="108" r="16" fill={isBw ? '#E5E7EB' : '#FDE047'} stroke={INK} strokeWidth="2.2" />
            <text x={30 + i * 45} y="114" textAnchor="middle" fontSize="16" fontWeight="900" fill={INK}>{n}</text>
            {i < 4 && (
              <g>
                <path d={`M ${38 + i * 45} 90 Q ${52 + i * 45} 66 ${66 + i * 45} 90`} fill="none" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.4" />
                <text x={52 + i * 45} y="72" textAnchor="middle" fontSize="12.5" fontWeight="900" fill={isBw ? INK : '#DC2626'}>{diffs[i]}</text>
              </g>
            )}
          </g>
        ))}
        <Stickman x={120} y={136} scale={0.78} pose="sunglasses" armL={[-18, 2]} armR={[18, 2]} legL={[-10, 46]} legR={[10, 46]} />
      </OpenStage>
    );
  }

  if (sceneType === 'rule4_1_seq_const_trap') {
    return (
      <OpenStage skyTop="#FEE2E2" skyBottom="#FFF7ED" rayColor="#FECACA" hillColor="#FFEDD5" isBw={isBw} isInkSaver={isInkSaver} tipBar="첫 차이만 보지 말고 끝까지 체크!" tipAccent="#DC2626">
        <text x="120" y="30" textAnchor="middle" fontSize="14.5" fontWeight="900" fill={isBw ? INK : '#DC2626'}>앞 2개만 보고 +2라고 단정?!</text>
        <text x="120" y="76" textAnchor="middle" fontSize="22" fontWeight="900" fill={INK}>
          1 <tspan fill={isBw ? INK : '#DC2626'} fontSize="15">+2</tspan> 3 <tspan fill={isBw ? INK : '#2563EB'} fontSize="15">+3</tspan> 6 <tspan fill={isBw ? INK : '#059669'} fontSize="15">+4</tspan> 10
        </text>
        <text x="120" y="114" textAnchor="middle" fontSize="16" fontWeight="900" fill={isBw ? INK : '#DC2626'}>다음 수는 12가 아니라 15!</text>
        <Stickman x={48} y={128} scale={0.82} pose="panic" sweat armL={[-16, -2]} armR={[18, 2]} legL={[-8, 48]} legR={[8, 48]} />
        <text x="150" y="156" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#059669'}>최소 3~4칸 확인!</text>
      </OpenStage>
    );
  }

  if (sceneType === 'rule4_1_shape_square') {
    const grids = [
      { s: 1, x: 24, n: 1 },
      { s: 2, x: 60, n: 4 },
      { s: 3, x: 108, n: 9 },
      { s: 4, x: 168, n: 16 },
    ];
    return (
      <OpenStage skyTop="#F5F3FF" skyBottom="#FEF9C3" rayColor="#DDD6FE" hillColor="#FEF08A" isBw={isBw} isInkSaver={isInkSaver} tipBar="정사각형 배열: 순서 × 순서!" tipAccent="#7C3AED">
        <text x="120" y="28" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#7C3AED'}>제곱수 타일 마법!</text>
        {grids.map((g) => (
          <g key={g.s} transform={`translate(${g.x}, ${126 - g.s * 12})`}>
            {Array.from({ length: g.s }).map((_, r) =>
              Array.from({ length: g.s }).map((__, c) => (
                <rect key={`${r}-${c}`} x={c * 12} y={r * 12} width="11" height="11" rx="2" fill={isBw ? '#D1D5DB' : g.s === 4 ? '#A78BFA' : '#60A5FA'} stroke={INK} strokeWidth="1.3" />
              ))
            )}
            <text x={(g.s * 12) / 2} y={g.s * 12 + 18} textAnchor="middle" fontSize="13" fontWeight="900" fill={INK}>{g.n}</text>
            <text x={(g.s * 12) / 2} y={g.s * 12 + 32} textAnchor="middle" fontSize="10.5" fontWeight="900" fill={isBw ? INK : '#7C3AED'}>{g.s}×{g.s}</text>
          </g>
        ))}
        <text x="120" y="180" textAnchor="middle" fontSize="13" fontWeight="900" fill={isBw ? INK : '#DC2626'}>5번째는 5×5 = 25개!</text>
      </OpenStage>
    );
  }

  if (sceneType === 'rule4_1_shape_stair') {
    return (
      <OpenStage skyTop="#ECFDF5" skyBottom="#EFF6FF" rayColor="#D1FAE5" hillColor="#DCFCE7" isBw={isBw} isInkSaver={isInkSaver} tipBar="계단 4층 = 1+2+3+4 = 10개!" tipAccent="#059669">
        <text x="120" y="28" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#059669'}>계단 쌓기 규칙!</text>
        <g transform="translate(36, 134)">
          {[0, 1, 2, 3].map((col) =>
            Array.from({ length: col + 1 }).map((_, row) => (
              <rect key={`${col}-${row}`} x={col * 24} y={-row * 24} width="22" height="22" rx="3" fill={isBw ? '#D1D5DB' : col === 3 ? '#F59E0B' : '#34D399'} stroke={INK} strokeWidth="2" />
            ))
          )}
          <text x="11" y="34" textAnchor="middle" fontSize="12" fontWeight="900" fill={INK}>1</text>
          <text x="35" y="34" textAnchor="middle" fontSize="12" fontWeight="900" fill={INK}>+2</text>
          <text x="59" y="34" textAnchor="middle" fontSize="12" fontWeight="900" fill={INK}>+3</text>
          <text x="83" y="34" textAnchor="middle" fontSize="12" fontWeight="900" fill={isBw ? INK : '#DC2626'}>+4</text>
        </g>
        <text x="184" y="102" textAnchor="middle" fontSize="22" fontWeight="900" fill={isBw ? INK : '#059669'}>= 10!</text>
        <Stickman x={188} y={120} scale={0.82} pose="happy" armL={[-16, -4]} armR={[16, -4]} legL={[-8, 48]} legR={[8, 48]} />
      </OpenStage>
    );
  }

  if (sceneType === 'rule4_1_calc_add_rule') {
    return (
      <OpenStage skyTop="#EFF6FF" skyBottom="#FEF3C7" rayColor="#DBEAFE" hillColor="#FEF08A" isBw={isBw} isInkSaver={isInkSaver} tipBar="변하는 자리만 보면 답이 보여!" tipAccent="#2563EB">
        <text x="120" y="30" textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>덧셈식 자릿수 규칙!</text>
        <g transform="translate(106, 72)" textAnchor="middle" fontSize="20" fontWeight="900" fill={INK}>
          <text x="0" y="0">1 + 9 = <tspan fill={isBw ? INK : '#2563EB'}>10</tspan></text>
          <text x="0" y="34">11 + 99 = <tspan fill={isBw ? INK : '#2563EB'}>110</tspan></text>
          <text x="0" y="68">111 + 999 = <tspan fill={isBw ? INK : '#DC2626'}>1110</tspan></text>
        </g>
        {/* Stickman pointing wand at growing trailing digits */}
        <Stickman x={202} y={118} scale={0.8} rotate={-10} pose="headband" armL={[-24, -14]} armR={[14, 20]} legL={[-10, 46]} legR={[10, 48]} />
        <line x1="181" y1="106" x2="165" y2="92" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.6" strokeLinecap="round" />
      </OpenStage>
    );
  }

  if (sceneType === 'rule4_1_calc_mul_11') {
    return (
      <OpenStage skyTop="#FEF3C7" skyBottom="#F5F3FF" rayColor="#FDE68A" hillColor="#E9D5FF" isBw={isBw} isInkSaver={isInkSaver} tipBar="111 × 111 = 12321 피라미드!" tipAccent="#B45309">
        <text x="120" y="30" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#B45309'}>곱셈식 피라미드 마법!</text>
        <g transform="translate(108, 70)" textAnchor="middle" fontSize="19" fontWeight="900" fill={INK}>
          <text x="0" y="0">1 × 1 = <tspan fill={isBw ? INK : '#2563EB'}>1</tspan></text>
          <text x="0" y="32">11 × 11 = <tspan fill={isBw ? INK : '#059669'}>121</tspan></text>
          <text x="0" y="64">111 × 111 = <tspan fill={isBw ? INK : '#DC2626'}>12321</tspan></text>
          <text x="0" y="96" fontSize="15" fill={isBw ? INK : '#7C3AED'}>1111×1111 = 1234321!</text>
        </g>
        {/* Stickman cheering atop pyramid peak */}
        <Stickman x={206} y={116} scale={0.76} rotate={6} pose="happy" armL={[-18, -14]} armR={[18, -14]} legL={[-11, 44]} legR={[11, 44]} />
      </OpenStage>
    );
  }

  if (sceneType === 'rule4_1_calc_div_rule') {
    return (
      <OpenStage skyTop="#ECFDF5" skyBottom="#EFF6FF" rayColor="#D1FAE5" hillColor="#DCFCE7" isBw={isBw} isInkSaver={isInkSaver} tipBar="둘 다 10배 커져도 몫은 3 고정!" tipAccent="#059669">
        <text x="120" y="30" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#059669'}>나눗셈식 불변의 몫!</text>
        <g transform="translate(102, 74)" textAnchor="middle" fontSize="22" fontWeight="900" fill={INK}>
          <text x="0" y="0">6 ÷ 2 = <tspan fill={isBw ? INK : '#059669'}>3</tspan></text>
          <text x="0" y="36">60 ÷ 20 = <tspan fill={isBw ? INK : '#059669'}>3</tspan></text>
          <text x="0" y="72">600 ÷ 200 = <tspan fill={isBw ? INK : '#059669'}>3</tspan></text>
        </g>
        {/* Stickman holding balanced green = shield showing constant quotient 3 */}
        <Stickman x={198} y={120} scale={0.82} rotate={-4} pose="sunglasses" armL={[-20, 4]} armR={[18, -8]} legL={[-9, 48]} legR={[10, 48]} />
        <rect x="172" y="114" width="14" height="16" rx="3" fill={isBw ? '#E5E7EB' : '#34D399'} stroke={INK} strokeWidth="1.6" />
        <text x="179" y="126" textAnchor="middle" fontSize="11" fontWeight="900" fill={INK}>3</text>
      </OpenStage>
    );
  }

  if (sceneType === 'rule4_1_calc_div_trap') {
    return (
      <OpenStage skyTop="#FEE2E2" skyBottom="#FFF7ED" rayColor="#FECACA" hillColor="#FFEDD5" isBw={isBw} isInkSaver={isInkSaver} tipBar="나누는 수만 10배 → 몫은 1/10!" tipAccent="#DC2626">
        <text x="120" y="28" textAnchor="middle" fontSize="14.5" fontWeight="900" fill={isBw ? INK : '#DC2626'}>나누는 사람만 늘면 몫은 줄어!</text>
        <g transform="translate(106, 74)" textAnchor="middle" fontSize="22" fontWeight="900" fill={INK}>
          <text x="0" y="0">60 ÷ 2 = <tspan fill={isBw ? INK : '#2563EB'}>30개</tspan></text>
          <text x="0" y="40">60 ÷ 20 = <tspan fill={isBw ? INK : '#DC2626'}>3개!</tspan></text>
        </g>
        <text x="106" y="152" textAnchor="middle" fontSize="14" fontWeight="900" fill={isBw ? INK : '#DC2626'}>300개가 아니라 3개!! ✗</text>
        <Stickman x={200} y={118} scale={0.82} pose="panic" sweat armL={[-16, -2]} armR={[16, -2]} legL={[-8, 48]} legR={[8, 48]} />
      </OpenStage>
    );
  }

  if (sceneType === 'rule4_1_predict_big') {
    return (
      <OpenStage skyTop="#F5F3FF" skyBottom="#FEF3C7" rayColor="#DDD6FE" hillColor="#FDE68A" isBw={isBw} isInkSaver={isInkSaver} tipBar="10번째 = 10 × 10 = 100!" tipAccent="#7C3AED">
        <text x="120" y="30" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#7C3AED'}>규칙 식으로 10번째 예측!</text>
        <text x="120" y="72" textAnchor="middle" fontSize="18" fontWeight="900" fill={INK}>1, 4, 9, 16 … (순서×순서)</text>
        <path d="M 120 84 L 120 108" stroke={isBw ? INK : '#7C3AED'} strokeWidth="3.6" />
        <polygon points="113,106 120,117 127,106" fill={isBw ? INK : '#7C3AED'} />
        <text x="132" y="152" textAnchor="middle" fontSize="24" fontWeight="900" fill={isBw ? INK : '#DC2626'}>10 × 10 = 100!</text>
        <Stickman x={40} y={128} scale={0.8} pose="happy" armL={[-12, 20]} armR={[20, 0]} legL={[-8, 48]} legR={[8, 48]} />
      </OpenStage>
    );
  }

  if (sceneType === 'rule4_1_find_wrong_term') {
    return (
      <OpenStage skyTop="#FEF9C3" skyBottom="#FEE2E2" rayColor="#FEF08A" hillColor="#FECACA" isBw={isBw} isInkSaver={isInkSaver} tipBar="×2 규칙! 범인은 15 → 진짜는 16" tipAccent="#D97706">
        <text x="120" y="28" textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>규칙 파괴범을 잡아라!</text>
        <g transform="translate(0, 92)" textAnchor="middle" fontSize="22" fontWeight="900">
          <text x="32" y="0" fill={INK}>2</text>
          <text x="72" y="0" fill={INK}>4</text>
          <text x="112" y="0" fill={INK}>8</text>
          <circle cx="156" cy="-7" r="19" fill={isBw ? '#9CA3AF' : '#FCA5A5'} stroke={isBw ? INK : '#DC2626'} strokeWidth="2.6" />
          <text x="156" y="0" fill={isBw ? INK : '#DC2626'}>15</text>
          <text x="202" y="0" fill={INK}>32</text>
        </g>
        <text x="148" y="136" textAnchor="middle" fontSize="16" fontWeight="900" fill={isBw ? INK : '#059669'}>8 × 2 = 16! (15가 범인)</text>
        <Stickman x={48} y={128} scale={0.8} pose="sunglasses" armL={[-12, 20]} armR={[20, 4]} legL={[-8, 48]} legR={[8, 48]} />
      </OpenStage>
    );
  }

  if (sceneType === 'rule4_1_boss') {
    return (
      <OpenStage skyTop="#FEE2E2" skyBottom="#FEF3C7" rayColor="#FECACA" hillColor="#FDE68A" isBw={isBw} isInkSaver={isInkSaver} tipBar="25 · 12321 · 3 클리어!" tipAccent="#DC2626">
        <text x="120" y="28" textAnchor="middle" fontSize="14" fontWeight="900" fill={isBw ? INK : '#DC2626'}>BOSS! 규칙 3연격 격파!</text>
        <HeroJMan variant="karate_kick" x={66} y={114} scale={0.86} bwMode={isBw} />
        <polygon points="122,94 132,78 138,92 152,84 142,100 156,108 140,112 142,126 130,112 118,120 124,104 112,96" fill={isBw ? '#FFFFFF' : '#FACC15'} stroke={INK} strokeWidth="1.8" />
        <g transform="translate(178, 72)" textAnchor="middle" fontSize="15" fontWeight="900">
          <text x="0" y="0" fill={isBw ? INK : '#7C3AED'}>5×5 = 25!</text>
          <text x="0" y="34" fill={isBw ? INK : '#B45309'}>12321!</text>
          <text x="0" y="68" fill={isBw ? INK : '#059669'}>600÷200=3!</text>
        </g>
      </OpenStage>
    );
  }

  return (
    <OpenStage skyTop="#FEF3C7" skyBottom="#ECFDF5" rayColor="#FDE68A" hillColor="#D1FAE5" isBw={isBw} isInkSaver={isInkSaver} tipBar="규칙 찾기 & 4-1 올클리어!" tipAccent="#D97706">
      <text x="120" y="32" textAnchor="middle" fontSize="17" fontWeight="900" fill={isBw ? INK : '#B45309'}>4-1 전 단원 올클리어!</text>
      <HeroJMan variant="super_stand" x={76} y={118} scale={0.92} bwMode={isBw} />
      <g transform="translate(166, 98)">
        <circle cx="0" cy="-8" r="26" fill={isBw ? '#E5E7EB' : '#FDE047'} stroke={INK} strokeWidth="2.8" />
        <text x="0" y="-1" textAnchor="middle" fontSize="22" fontWeight="900" fill={isBw ? INK : '#B45309'}>★</text>
      </g>
      <text x="166" y="168" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#059669'}>14 / 14 CLEAR!</text>
    </OpenStage>
  );
};
