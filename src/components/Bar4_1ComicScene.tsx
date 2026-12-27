import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';
import { HeroJMan } from './HeroJManVariants';

interface Bar4_1ComicSceneProps {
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
  const shoeColor = '#7C3AED';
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
        <linearGradient id="b41Bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={showBg ? skyTop : '#FFFFFF'} />
          <stop offset="100%" stopColor={showBg ? skyBottom : '#FFFFFF'} />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="240" height="230" rx="14" fill="url(#b41Bg)" />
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

export const Bar4_1ComicScene: React.FC<Bar4_1ComicSceneProps> = ({ sceneType, inkMode = 'full' }) => {
  const isBw = inkMode === 'bw_worksheet';
  const isInkSaver = inkMode === 'ink_saver';

  // 00: Guide
  if (sceneType === 'bar4_1_guide') {
    return (
      <OpenStage skyTop="#FEF3C7" skyBottom="#EFF6FF" rayColor="#FDE68A" hillColor="#DBEAFE" isBw={isBw} isInkSaver={isInkSaver} tipBar="눈금 1칸 · 막대 · 비교 = 14장!" tipAccent="#D97706">
        <text x="120" y="34" textAnchor="middle" fontSize="17" fontWeight="900" fill={INK}>4-1 막대그래프 도감</text>
        <g transform="translate(30, 56)">
          {[0, 25, 50, 75, 100].map((y) => <line key={y} x1="0" y1={y} x2="128" y2={y} stroke={isBw ? '#9CA3AF' : '#CBD5E1'} strokeWidth={y === 100 ? 2.8 : 1.2} />)}
          <rect x="14" y="48" width="24" height="52" fill={isBw ? '#D1D5DB' : '#60A5FA'} stroke={INK} strokeWidth="2" />
          <rect x="52" y="16" width="24" height="84" fill={isBw ? '#9CA3AF' : '#F472B6'} stroke={INK} strokeWidth="2" />
          <rect x="90" y="64" width="24" height="36" fill={isBw ? '#E5E7EB' : '#34D399'} stroke={INK} strokeWidth="2" />
        </g>
        {/* Stickman holding giant ruler presenting bar chart */}
        <Stickman x={196} y={118} scale={0.86} rotate={-6} pose="sunglasses" armL={[-24, -10]} armR={[16, 14]} legL={[-10, 48]} legR={[10, 50]} />
        <line x1="175" y1="110" x2="152" y2="96" stroke={isBw ? INK : '#D97706'} strokeWidth="3.6" strokeLinecap="round" />
      </OpenStage>
    );
  }

  // 01: bar_birth
  if (sceneType === 'bar4_1_bar_birth') {
    return (
      <OpenStage skyTop="#EFF6FF" skyBottom="#ECFEFF" rayColor="#DBEAFE" hillColor="#CCFBF1" isBw={isBw} isInkSaver={isInkSaver} tipBar="막대 길이만 봐도 크기 비교 1초!" tipAccent="#2563EB">
        <text x="120" y="26" textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>좋아하는 계절 막대그래프</text>
        <g transform="translate(38, 44)">
          <line x1="0" y1="0" x2="0" y2="116" stroke={INK} strokeWidth="2.4" />
          <line x1="0" y1="116" x2="146" y2="116" stroke={INK} strokeWidth="2.4" />
          {[0, 1, 2, 3, 4].map((n) => (
            <g key={n}>
              <line x1="0" y1={116 - n * 26} x2="146" y2={116 - n * 26} stroke={isBw ? '#CBD5E1' : '#CBD5E1'} strokeWidth="1" />
              <text x="-6" y={120 - n * 26} textAnchor="end" fontSize="10" fontWeight="800" fill={INK}>{n * 5}</text>
            </g>
          ))}
          <rect x="14" y="64" width="24" height="52" fill={isBw ? '#E5E7EB' : '#F472B6'} stroke={INK} strokeWidth="2" />
          <rect x="48" y="38" width="24" height="78" fill={isBw ? '#9CA3AF' : '#3B82F6'} stroke={INK} strokeWidth="2" />
          <rect x="82" y="12" width="24" height="104" fill={isBw ? '#D1D5DB' : '#F59E0B'} stroke={INK} strokeWidth="2" />
          <rect x="116" y="90" width="24" height="26" fill={isBw ? '#F3F4F6' : '#34D399'} stroke={INK} strokeWidth="2" />
          <text x="26" y="132" textAnchor="middle" fontSize="11" fontWeight="900" fill={INK}>봄</text>
          <text x="60" y="132" textAnchor="middle" fontSize="11" fontWeight="900" fill={INK}>여름</text>
          <text x="94" y="132" textAnchor="middle" fontSize="11" fontWeight="900" fill={INK}>가을</text>
          <text x="128" y="132" textAnchor="middle" fontSize="11" fontWeight="900" fill={INK}>겨울</text>
        </g>
        <Stickman x={208} y={118} scale={0.8} pose="happy" armL={[-18, -4]} armR={[12, 16]} legL={[-8, 48]} legR={[8, 48]} />
      </OpenStage>
    );
  }

  // 02: one_tick
  if (sceneType === 'bar4_1_one_tick') {
    return (
      <OpenStage skyTop="#FEF3C7" skyBottom="#FFFBEB" rayColor="#FDE68A" hillColor="#FEF08A" isBw={isBw} isInkSaver={isInkSaver} tipBar="5칸이 10 → 1칸 = 10÷5 = 2!" tipAccent="#B45309">
        <text x="120" y="28" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#B45309'}>제일 먼저 눈금 한 칸 체크!</text>
        {/* Big magnified vertical scale */}
        <g transform="translate(56, 44)">
          <line x1="0" y1="0" x2="0" y2="120" stroke={INK} strokeWidth="3.2" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <line key={i} x1="-6" y1={120 - i * 24} x2="26" y2={120 - i * 24} stroke={INK} strokeWidth={i === 0 || i === 5 ? 3 : 2} />
          ))}
          <text x="-12" y="125" textAnchor="end" fontSize="15" fontWeight="900" fill={INK}>0</text>
          <text x="-12" y="7" textAnchor="end" fontSize="15" fontWeight="900" fill={isBw ? INK : '#DC2626'}>10</text>
          {/* Bracket showing 1 tick = 2 */}
          <path d="M 32 96 L 44 96 L 44 120 L 32 120" fill="none" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.8" />
          <text x="52" y="114" fontSize="18" fontWeight="900" fill={isBw ? INK : '#DC2626'}>1칸 = 2!</text>
          <text x="52" y="54" fontSize="15" fontWeight="900" fill={INK}>총 5칸</text>
          <text x="52" y="76" fontSize="16" fontWeight="900" fill={isBw ? INK : '#2563EB'}>10 ÷ 5 = 2</text>
        </g>
        {/* Stickman detective peering through magnifying glass at 1 tick */}
        <Stickman x={196} y={120} scale={0.82} rotate={-8} pose="sunglasses" armL={[-22, 4]} armR={[16, 18]} legL={[-9, 46]} legR={[11, 50]} />
        <circle cx="174" cy="123" r="8.5" fill={isBw ? '#FFFFFF' : '#FEF3C7'} fillOpacity="0.65" stroke={INK} strokeWidth="2.2" />
        <line x1="168" y1="129" x2="161" y2="136" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
      </OpenStage>
    );
  }

  // 03: one_tick_trap
  if (sceneType === 'bar4_1_one_tick_trap') {
    return (
      <OpenStage skyTop="#FEE2E2" skyBottom="#FEF3C7" rayColor="#FECACA" hillColor="#FEE2E2" isBw={isBw} isInkSaver={isInkSaver} tipBar="1칸=2 × 6칸 = 12명! (6명 ✗)" tipAccent="#DC2626">
        <text x="120" y="26" textAnchor="middle" fontSize="14" fontWeight="900" fill={isBw ? INK : '#DC2626'}>
          6칸 올라갔다고 6명이 아니야!
        </text>
        <g transform="translate(46, 40)">
          <line x1="0" y1="0" x2="0" y2="120" stroke={INK} strokeWidth="2.6" />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <line key={i} x1="-5" y1={120 - i * 20} x2="54" y2={120 - i * 20} stroke={isBw ? '#9CA3AF' : '#CBD5E1'} strokeWidth="1.2" />
          ))}
          <text x="-8" y="124" textAnchor="end" fontSize="11" fontWeight="900" fill={INK}>0</text>
          <text x="-8" y="24" textAnchor="end" fontSize="12" fontWeight="900" fill={isBw ? INK : '#2563EB'}>10</text>
          <rect x="14" y="0" width="32" height="120" fill={isBw ? '#9CA3AF' : '#EF4444'} stroke={INK} strokeWidth="2.4" />
          <text x="30" y="64" textAnchor="middle" fontSize="13" fontWeight="900" fill="#FFFFFF">6칸</text>
        </g>
        <text x="158" y="76" textAnchor="middle" fontSize="18" fontWeight="900" fill={isBw ? INK : '#DC2626'}>6명? ✗</text>
        <text x="158" y="106" textAnchor="middle" fontSize="18" fontWeight="900" fill={isBw ? INK : '#059669'}>6×2 = 12명!</text>
        {/* Stickman jumping back shocked at 6 vs 12 */}
        <Stickman x={198} y={124} scale={0.78} rotate={10} pose="panic" sweat armL={[-24, -14]} armR={[18, -8]} legL={[-12, 44]} legR={[11, 50]} />
      </OpenStage>
    );
  }

  // 04: axis_swap
  if (sceneType === 'bar4_1_axis_swap') {
    return (
      <OpenStage skyTop="#ECFDF5" skyBottom="#EFF6FF" rayColor="#D1FAE5" hillColor="#DCFCE7" isBw={isBw} isInkSaver={isInkSaver} tipBar="세로·가로 막대, 읽는 법 똑같아!" tipAccent="#059669">
        <text x="120" y="28" textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>서 있어도! 누워 있어도!</text>
        {/* Left: Vertical */}
        <g transform="translate(22, 54)">
          <line x1="0" y1="0" x2="0" y2="76" stroke={INK} strokeWidth="2.4" />
          <line x1="0" y1="76" x2="72" y2="76" stroke={INK} strokeWidth="2.4" />
          <rect x="10" y="34" width="16" height="42" fill={isBw ? '#D1D5DB' : '#60A5FA'} stroke={INK} strokeWidth="1.8" />
          <rect x="34" y="12" width="16" height="64" fill={isBw ? '#9CA3AF' : '#34D399'} stroke={INK} strokeWidth="1.8" />
          <text x="36" y="94" textAnchor="middle" fontSize="12" fontWeight="900" fill={INK}>세로 막대</text>
        </g>
        <text x="116" y="96" textAnchor="middle" fontSize="22" fontWeight="900" fill={isBw ? INK : '#059669'}>=</text>
        {/* Right: Horizontal */}
        <g transform="translate(136, 54)">
          <line x1="0" y1="0" x2="0" y2="76" stroke={INK} strokeWidth="2.4" />
          <line x1="0" y1="76" x2="82" y2="76" stroke={INK} strokeWidth="2.4" />
          <rect x="0" y="14" width="44" height="16" fill={isBw ? '#D1D5DB' : '#60A5FA'} stroke={INK} strokeWidth="1.8" />
          <rect x="0" y="42" width="68" height="16" fill={isBw ? '#9CA3AF' : '#34D399'} stroke={INK} strokeWidth="1.8" />
          <text x="41" y="94" textAnchor="middle" fontSize="12" fontWeight="900" fill={INK}>가로 막대</text>
        </g>
        <Stickman x={120} y={136} scale={0.72} pose="happy" armL={[-20, 4]} armR={[20, 4]} legL={[-8, 46]} legR={[8, 46]} />
      </OpenStage>
    );
  }

  // 05: read_between
  if (sceneType === 'bar4_1_read_between') {
    return (
      <OpenStage skyTop="#F5F3FF" skyBottom="#ECFEFF" rayColor="#DDD6FE" hillColor="#CCFBF1" isBw={isBw} isInkSaver={isInkSaver} tipBar="4와 6 사이 딱 절반 = 5명!" tipAccent="#7C3AED">
        <text x="120" y="28" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#7C3AED'}>선 사이에 딱 멈췄다면?</text>
        <g transform="translate(48, 46)">
          <line x1="0" y1="0" x2="0" y2="112" stroke={INK} strokeWidth="2.8" />
          <line x1="0" y1="16" x2="72" y2="16" stroke={isBw ? '#9CA3AF' : '#CBD5E1'} strokeWidth="1.6" />
          <line x1="0" y1="64" x2="72" y2="64" stroke={isBw ? '#9CA3AF' : '#CBD5E1'} strokeWidth="1.6" />
          <line x1="0" y1="112" x2="72" y2="112" stroke={INK} strokeWidth="2.4" />
          <text x="-8" y="21" textAnchor="end" fontSize="14" fontWeight="900" fill={INK}>6</text>
          <text x="-8" y="69" textAnchor="end" fontSize="14" fontWeight="900" fill={INK}>4</text>
          <text x="-8" y="117" textAnchor="end" fontSize="14" fontWeight="900" fill={INK}>2</text>
          {/* Bar ending at exact halfway y=40 */}
          <rect x="18" y="40" width="34" height="72" fill={isBw ? '#D1D5DB' : '#A78BFA'} stroke={INK} strokeWidth="2.4" />
          <line x1="-10" y1="40" x2="88" y2="40" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.4" strokeDasharray="5 3" />
          <text x="118" y="46" textAnchor="middle" fontSize="22" fontWeight="900" fill={isBw ? INK : '#DC2626'}>= 5명!</text>
        </g>
        {/* Stickman holding horizontal level bar aligned to halfway 5 */}
        <Stickman x={194} y={120} scale={0.82} rotate={-6} pose="headband" armL={[-26, -12]} armR={[14, 20]} legL={[-10, 46]} legR={[10, 48]} />
        <line x1="172" y1="110" x2="146" y2="110" stroke={isBw ? INK : '#7C3AED'} strokeWidth="3.2" strokeLinecap="round" />
      </OpenStage>
    );
  }

  // 06: pick_scale
  if (sceneType === 'bar4_1_pick_scale') {
    return (
      <OpenStage skyTop="#FEF3C7" skyBottom="#ECFDF5" rayColor="#FDE68A" hillColor="#D1FAE5" isBw={isBw} isInkSaver={isInkSaver} tipBar="최대 50명 ÷ 10칸 → 1칸 = 5명!" tipAccent="#B45309">
        <text x="120" y="30" textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>적절한 눈금 고르기!</text>
        <text x="120" y="70" textAnchor="middle" fontSize="20" fontWeight="900" fill={isBw ? INK : '#2563EB'}>
          가장 큰 수 = 50명
        </text>
        <text x="120" y="98" textAnchor="middle" fontSize="16" fontWeight="900" fill={INK}>눈금 10칸 안에 넣으려면?</text>
        <text x="120" y="138" textAnchor="middle" fontSize="26" fontWeight="900" fill={isBw ? INK : '#DC2626'}>
          1칸 = 5명!
        </text>
        <Stickman x={44} y={124} scale={0.84} pose="happy" armL={[-12, 20]} armR={[20, 0]} legL={[-8, 50]} legR={[8, 50]} />
      </OpenStage>
    );
  }

  // 07: huge_scale_trap
  if (sceneType === 'bar4_1_huge_scale_trap') {
    return (
      <OpenStage skyTop="#FEE2E2" skyBottom="#F8FAFC" rayColor="#FECACA" hillColor="#E2E8F0" isBw={isBw} isInkSaver={isInkSaver} tipBar="1칸이 너무 크면 막대가 납작!" tipAccent="#DC2626">
        <text x="120" y="28" textAnchor="middle" fontSize="14" fontWeight="900" fill={isBw ? INK : '#DC2626'}>최대 8명인데 1칸 = 10명?!</text>
        <g transform="translate(30, 48)">
          <line x1="0" y1="0" x2="0" y2="108" stroke={INK} strokeWidth="2.6" />
          <line x1="0" y1="108" x2="144" y2="108" stroke={INK} strokeWidth="2.6" />
          <line x1="0" y1="72" x2="144" y2="72" stroke={isBw ? '#9CA3AF' : '#CBD5E1'} strokeWidth="1.4" />
          <line x1="0" y1="36" x2="144" y2="36" stroke={isBw ? '#9CA3AF' : '#CBD5E1'} strokeWidth="1.4" />
          <text x="-6" y="112" textAnchor="end" fontSize="11" fontWeight="800" fill={INK}>0</text>
          <text x="-6" y="76" textAnchor="end" fontSize="11" fontWeight="800" fill={isBw ? INK : '#DC2626'}>10</text>
          <text x="-6" y="40" textAnchor="end" fontSize="11" fontWeight="800" fill={INK}>20</text>
          {/* Tiny squished bars */}
          <rect x="14" y="88" width="28" height="20" fill={isBw ? '#D1D5DB' : '#EF4444'} stroke={INK} strokeWidth="1.8" />
          <rect x="56" y="82" width="28" height="26" fill={isBw ? '#9CA3AF' : '#EF4444'} stroke={INK} strokeWidth="1.8" />
          <rect x="98" y="92" width="28" height="16" fill={isBw ? '#E5E7EB' : '#EF4444'} stroke={INK} strokeWidth="1.8" />
          <text x="72" y="60" textAnchor="middle" fontSize="14" fontWeight="900" fill={isBw ? INK : '#DC2626'}>비교가 안 돼! ✗</text>
        </g>
        {/* Stickman squinting low at tiny squished bars */}
        <Stickman x={198} y={122} scale={0.8} rotate={-14} pose="crying" sweat armL={[-24, 12]} armR={[16, 4]} legL={[-11, 46]} legR={[10, 48]} />
      </OpenStage>
    );
  }

  // 08: draw_steps
  if (sceneType === 'bar4_1_draw_steps') {
    const steps = ['① 가로·세로 축 정하기', '② 눈금 한 칸 정하기', '③ 막대 그리기', '④ 제목·단위 적기!'];
    return (
      <OpenStage skyTop="#EFF6FF" skyBottom="#FEF3C7" rayColor="#DBEAFE" hillColor="#FEF08A" isBw={isBw} isInkSaver={isInkSaver} tipBar="축 → 눈금 1칸 → 막대 → 제목!" tipAccent="#2563EB">
        <text x="120" y="28" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#2563EB'}>막대그래프 4단계 공식!</text>
        {steps.map((s, i) => (
          <g key={s} transform={`translate(24, ${54 + i * 32})`}>
            <text x="0" y="0" fontSize="15" fontWeight="900" fill={i === 1 || i === 3 ? (isBw ? INK : '#DC2626') : INK}>{s}</text>
          </g>
        ))}
        {/* Stickman ticking checklist clipboard with pencil */}
        <Stickman x={198} y={116} scale={0.82} rotate={-4} pose="happy" armL={[-20, 8]} armR={[18, -10]} legL={[-8, 46]} legR={[11, 48]} />
        <rect x="171" y="116" width="14" height="19" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
        <line x1="174" y1="122" x2="182" y2="122" stroke={isBw ? INK : '#2563EB'} strokeWidth="1.8" />
        <line x1="174" y1="128" x2="181" y2="128" stroke={isBw ? INK : '#059669'} strokeWidth="1.8" />
      </OpenStage>
    );
  }

  // 09: most_least_diff
  if (sceneType === 'bar4_1_most_least_diff') {
    return (
      <OpenStage skyTop="#ECFDF5" skyBottom="#FEF9C3" rayColor="#D1FAE5" hillColor="#DCFCE7" isBw={isBw} isInkSaver={isInkSaver} tipBar="최대 18 − 최소 6 = 12명 차이!" tipAccent="#059669">
        <g transform="translate(26, 40)">
          <line x1="0" y1="118" x2="146" y2="118" stroke={INK} strokeWidth="2.6" />
          <rect x="14" y="20" width="28" height="98" fill={isBw ? '#9CA3AF' : '#F59E0B'} stroke={INK} strokeWidth="2.2" />
          <text x="28" y="13" textAnchor="middle" fontSize="13" fontWeight="900" fill={isBw ? INK : '#B45309'}>18</text>
          <rect x="58" y="54" width="28" height="64" fill={isBw ? '#D1D5DB' : '#60A5FA'} stroke={INK} strokeWidth="2.2" />
          <text x="72" y="47" textAnchor="middle" fontSize="13" fontWeight="900" fill={INK}>12</text>
          <rect x="102" y="84" width="28" height="34" fill={isBw ? '#E5E7EB' : '#34D399'} stroke={INK} strokeWidth="2.2" />
          <text x="116" y="77" textAnchor="middle" fontSize="13" fontWeight="900" fill={isBw ? INK : '#059669'}>6</text>
          <text x="72" y="138" textAnchor="middle" fontSize="14" fontWeight="900" fill={isBw ? INK : '#DC2626'}>차이: 18 − 6 = 12</text>
        </g>
        {/* Stickman measuring the height gap with outstretched arms */}
        <Stickman x={198} y={118} scale={0.82} rotate={8} pose="sunglasses" armL={[-20, -18]} armR={[14, 22]} legL={[-9, 48]} legR={[10, 48]} />
        <line x1="181" y1="103" x2="181" y2="136" stroke={isBw ? INK : '#059669'} strokeWidth="2.2" strokeDasharray="3 2" />
      </OpenStage>
    );
  }

  // 10: survey_to_bar
  if (sceneType === 'bar4_1_survey_to_bar') {
    return (
      <OpenStage skyTop="#FEF9C3" skyBottom="#EFF6FF" rayColor="#FEF08A" hillColor="#DBEAFE" isBw={isBw} isInkSaver={isInkSaver} tipBar="1칸=5 → 10·15·5는 2·3·1칸!" tipAccent="#D97706">
        <text x="120" y="28" textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>표의 수 → 막대 칸 수 변신!</text>
        <g transform="translate(22, 54)">
          <rect x="0" y="0" width="76" height="86" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <line x1="0" y1="28" x2="76" y2="28" stroke={INK} strokeWidth="1.5" />
          <line x1="0" y1="57" x2="76" y2="57" stroke={INK} strokeWidth="1.5" />
          <line x1="38" y1="0" x2="38" y2="86" stroke={INK} strokeWidth="1.5" />
          <text x="19" y="19" textAnchor="middle" fontSize="12" fontWeight="900" fill={INK}>가</text>
          <text x="57" y="19" textAnchor="middle" fontSize="13" fontWeight="900" fill={isBw ? INK : '#2563EB'}>10</text>
          <text x="19" y="47" textAnchor="middle" fontSize="12" fontWeight="900" fill={INK}>나</text>
          <text x="57" y="47" textAnchor="middle" fontSize="13" fontWeight="900" fill={isBw ? INK : '#DC2626'}>15</text>
          <text x="19" y="76" textAnchor="middle" fontSize="12" fontWeight="900" fill={INK}>다</text>
          <text x="57" y="76" textAnchor="middle" fontSize="13" fontWeight="900" fill={isBw ? INK : '#059669'}>5</text>
        </g>
        <path d="M 104 96 L 126 96" stroke={isBw ? INK : '#D97706'} strokeWidth="4" strokeLinecap="round" />
        <polygon points="124,88 136,96 124,104" fill={isBw ? INK : '#D97706'} />
        <g transform="translate(142, 54)">
          <line x1="0" y1="86" x2="80" y2="86" stroke={INK} strokeWidth="2.4" />
          <rect x="6" y="38" width="18" height="48" fill={isBw ? '#D1D5DB' : '#60A5FA'} stroke={INK} strokeWidth="1.8" />
          <rect x="31" y="14" width="18" height="72" fill={isBw ? '#9CA3AF' : '#EF4444'} stroke={INK} strokeWidth="1.8" />
          <rect x="56" y="62" width="18" height="24" fill={isBw ? '#E5E7EB' : '#34D399'} stroke={INK} strokeWidth="1.8" />
          <text x="15" y="102" textAnchor="middle" fontSize="11" fontWeight="900" fill={INK}>2칸</text>
          <text x="40" y="102" textAnchor="middle" fontSize="11" fontWeight="900" fill={INK}>3칸</text>
          <text x="65" y="102" textAnchor="middle" fontSize="11" fontWeight="900" fill={INK}>1칸</text>
        </g>
        <Stickman x={120} y={136} scale={0.72} pose="happy" armL={[-18, 2]} armR={[18, 2]} legL={[-8, 46]} legR={[8, 46]} />
      </OpenStage>
    );
  }

  // 11: double_compare
  if (sceneType === 'bar4_1_double_compare') {
    return (
      <OpenStage skyTop="#F5F3FF" skyBottom="#FEF3C7" rayColor="#DDD6FE" hillColor="#FDE68A" isBw={isBw} isInkSaver={isInkSaver} tipBar="두 그래프 비교 전 눈금 크기 체크!" tipAccent="#7C3AED">
        <text x="120" y="28" textAnchor="middle" fontSize="14.5" fontWeight="900" fill={isBw ? INK : '#7C3AED'}>1반 vs 2반 비교 체크!</text>
        {/* Graph 1 */}
        <g transform="translate(24, 54)">
          <text x="34" y="-6" textAnchor="middle" fontSize="12" fontWeight="900" fill={INK}>1반 (1칸=2)</text>
          <line x1="0" y1="86" x2="72" y2="86" stroke={INK} strokeWidth="2.2" />
          <rect x="8" y="34" width="22" height="52" fill={isBw ? '#D1D5DB' : '#60A5FA'} stroke={INK} strokeWidth="2" />
          <rect x="38" y="54" width="22" height="32" fill={isBw ? '#E5E7EB' : '#A78BFA'} stroke={INK} strokeWidth="2" />
        </g>
        <text x="120" y="104" textAnchor="middle" fontSize="18" fontWeight="900" fill={isBw ? INK : '#DC2626'}>vs</text>
        {/* Graph 2 */}
        <g transform="translate(144, 54)">
          <text x="34" y="-6" textAnchor="middle" fontSize="12" fontWeight="900" fill={INK}>2반 (1칸=2)</text>
          <line x1="0" y1="86" x2="72" y2="86" stroke={INK} strokeWidth="2.2" />
          <rect x="8" y="58" width="22" height="28" fill={isBw ? '#D1D5DB' : '#60A5FA'} stroke={INK} strokeWidth="2" />
          <rect x="38" y="22" width="22" height="64" fill={isBw ? '#9CA3AF' : '#A78BFA'} stroke={INK} strokeWidth="2" />
        </g>
        <text x="120" y="168" textAnchor="middle" fontSize="13" fontWeight="900" fill={isBw ? INK : '#059669'}>눈금이 같아야 바로 비교 OK!</text>
      </OpenStage>
    );
  }

  // 12: boss
  if (sceneType === 'bar4_1_boss') {
    return (
      <OpenStage skyTop="#FEE2E2" skyBottom="#FEF3C7" rayColor="#FECACA" hillColor="#FDE68A" isBw={isBw} isInkSaver={isInkSaver} tipBar="1칸=5: 25 − 10 = 15명 격파!" tipAccent="#DC2626">
        <text x="120" y="28" textAnchor="middle" fontSize="14" fontWeight="900" fill={isBw ? INK : '#DC2626'}>BOSS! 1칸=5 막대 격파!</text>
        <HeroJMan variant="karate_kick" x={66} y={114} scale={0.86} bwMode={isBw} />
        <polygon points="122,94 132,78 138,92 152,84 142,100 156,108 140,112 142,126 130,112 118,120 124,104 112,96" fill={isBw ? '#FFFFFF' : '#FACC15'} stroke={INK} strokeWidth="1.8" />
        <g transform="translate(152, 62)">
          <rect x="0" y="10" width="22" height="76" fill={isBw ? '#9CA3AF' : '#EF4444'} stroke={INK} strokeWidth="2.2" />
          <text x="11" y="4" textAnchor="middle" fontSize="13" fontWeight="900" fill={isBw ? INK : '#DC2626'}>25</text>
          <rect x="34" y="54" width="22" height="32" fill={isBw ? '#E5E7EB' : '#3B82F6'} stroke={INK} strokeWidth="2.2" />
          <text x="45" y="48" textAnchor="middle" fontSize="13" fontWeight="900" fill={INK}>10</text>
          <line x1="-6" y1="86" x2="64" y2="86" stroke={INK} strokeWidth="2.4" />
        </g>
        <text x="150" y="174" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#DC2626'}>25 − 10 = 15명!</text>
      </OpenStage>
    );
  }

  // 13: praise
  return (
    <OpenStage skyTop="#FEF3C7" skyBottom="#ECFDF5" rayColor="#FDE68A" hillColor="#D1FAE5" isBw={isBw} isInkSaver={isInkSaver} tipBar="막대그래프 14장 완전 정복!" tipAccent="#D97706">
      <text x="120" y="32" textAnchor="middle" fontSize="17" fontWeight="900" fill={isBw ? INK : '#B45309'}>막대그래프 마스터!</text>
      <HeroJMan variant="super_stand" x={76} y={118} scale={0.92} bwMode={isBw} />
      <g transform="translate(132, 66)">
        <rect x="0" y="52" width="18" height="38" rx="3" fill={isBw ? '#E5E7EB' : '#FDE047'} stroke={INK} strokeWidth="2" />
        <rect x="24" y="28" width="18" height="62" rx="3" fill={isBw ? '#D1D5DB' : '#FACC15'} stroke={INK} strokeWidth="2" />
        <rect x="48" y="6" width="18" height="84" rx="3" fill={isBw ? '#9CA3AF' : '#F59E0B'} stroke={INK} strokeWidth="2" />
        <line x1="-6" y1="90" x2="72" y2="90" stroke={INK} strokeWidth="2.6" />
        <text x="57" y="-2" textAnchor="middle" fontSize="16" fontWeight="900" fill={isBw ? INK : '#D97706'}>★</text>
      </g>
      <text x="166" y="176" textAnchor="middle" fontSize="14" fontWeight="900" fill={isBw ? INK : '#059669'}>14 / 14 CLEAR!</text>
    </OpenStage>
  );
};
