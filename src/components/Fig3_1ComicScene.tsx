import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';
import { HeroJMan } from './HeroJManVariants';

interface Fig3_1ComicSceneProps {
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
        <linearGradient id="f31Bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={showBg ? skyTop : '#FFFFFF'} />
          <stop offset="100%" stopColor={showBg ? skyBottom : '#FFFFFF'} />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="240" height="230" rx="14" fill="url(#f31Bg)" />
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

export const Fig3_1ComicScene: React.FC<Fig3_1ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isBw = inkMode === 'bw_worksheet';
  const isInkSaver = inkMode === 'ink_saver';

  // 00: Guide
  if (sceneType === 'fig3_1_guide') {
    return (
      <OpenStage skyTop="#EFF6FF" skyBottom="#FEF3C7" rayColor="#DBEAFE" hillColor="#FEF08A" isBw={isBw} isInkSaver={isInkSaver} tipBar="선 · 각 · 직각 도형 = 15장!" tipAccent="#2563EB">
        <text x="120" y="34" textAnchor="middle" fontSize="18" fontWeight="900" fill={INK}>3-1 평면도형 도감</text>
        {/* Shapes floating openly */}
        <polygon points="34,126 34,68 92,126" fill={isBw ? '#E5E7EB' : '#34D399'} stroke={INK} strokeWidth="2.4" />
        <polyline points="34,114 46,114 46,126" fill="none" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.2" />
        <rect x="108" y="68" width="52" height="52" fill={isBw ? '#D1D5DB' : '#60A5FA'} stroke={INK} strokeWidth="2.4" />
        <polyline points="108,108 120,108 120,120" fill="none" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.2" />
        {/* Line arrow */}
        <line x1="28" y1="158" x2="146" y2="158" stroke={isBw ? INK : '#7C3AED'} strokeWidth="3.6" />
        <polygon points="144,151 158,158 144,165" fill={isBw ? INK : '#7C3AED'} />
        <circle cx="28" cy="158" r="4.5" fill={INK} />
        {/* Stickman holding blue set square presenting planar shapes */}
        <Stickman x={196} y={118} scale={0.88} rotate={-6} pose="sunglasses" armL={[-24, -4]} armR={[16, 14]} legL={[-10, 48]} legR={[10, 50]} />
        <polygon points="175,114 162,114 175,92" fill={isBw ? '#E5E7EB' : '#FDE047'} stroke={INK} strokeWidth="1.8" />
      </OpenStage>
    );
  }

  // 01: segment
  if (sceneType === 'fig3_1_segment') {
    return (
      <OpenStage skyTop="#EFF6FF" skyBottom="#ECFEFF" rayColor="#DBEAFE" hillColor="#CCFBF1" isBw={isBw} isInkSaver={isInkSaver} tipBar="선분 ㄱㄴ = 선분 ㄴㄱ (양끝 막힘)" tipAccent="#2563EB">
        <text x="120" y="34" textAnchor="middle" fontSize="16" fontWeight="900" fill={isBw ? INK : '#2563EB'}>선분: 양끝이 딱 막힌 선!</text>
        <line x1="46" y1="98" x2="194" y2="98" stroke={isBw ? INK : '#2563EB'} strokeWidth="6" strokeLinecap="round" />
        <circle cx="46" cy="98" r="8" fill={isBw ? '#9CA3AF' : '#EF4444'} stroke={INK} strokeWidth="2.4" />
        <circle cx="194" cy="98" r="8" fill={isBw ? '#9CA3AF' : '#EF4444'} stroke={INK} strokeWidth="2.4" />
        <text x="46" y="76" textAnchor="middle" fontSize="18" fontWeight="900" fill={INK}>ㄱ</text>
        <text x="194" y="76" textAnchor="middle" fontSize="18" fontWeight="900" fill={INK}>ㄴ</text>
        <text x="120" y="128" textAnchor="middle" fontSize="14" fontWeight="900" fill={INK}>길이 잴 수 있음! ✓</text>
        {/* Stickman stretching between endpoints */}
        <Stickman x={120} y={136} scale={0.76} pose="happy" armL={[-24, -10]} armR={[24, -10]} legL={[-10, 48]} legR={[10, 48]} />
      </OpenStage>
    );
  }

  // 02: ray
  if (sceneType === 'fig3_1_ray') {
    return (
      <OpenStage skyTop="#FEF3C7" skyBottom="#FFF7ED" rayColor="#FDE68A" hillColor="#FFEDD5" isBw={isBw} isInkSaver={isInkSaver} tipBar="반직선 ㄱㄴ: ㄱ에서 ㄴ 쪽으로 쭉!" tipAccent="#D97706">
        <text x="120" y="34" textAnchor="middle" fontSize="16" fontWeight="900" fill={isBw ? INK : '#D97706'}>반직선: 한쪽만 레이저!</text>
        <line x1="68" y1="98" x2="212" y2="98" stroke={isBw ? INK : '#F59E0B'} strokeWidth="6" strokeLinecap="round" />
        <polygon points="206,86 228,98 206,110" fill={isBw ? INK : '#EA580C'} />
        <circle cx="68" cy="98" r="8" fill={isBw ? '#9CA3AF' : '#2563EB'} stroke={INK} strokeWidth="2.4" />
        <circle cx="146" cy="98" r="5" fill={INK} />
        <text x="68" y="76" textAnchor="middle" fontSize="18" fontWeight="900" fill={isBw ? INK : '#2563EB'}>ㄱ(시작)</text>
        <text x="146" y="76" textAnchor="middle" fontSize="18" fontWeight="900" fill={INK}>ㄴ</text>
        {/* Stickman shooting laser beam from point ㄱ */}
        <Stickman x={40} y={108} scale={0.86} pose="sunglasses" armL={[-14, 18]} armR={[24, -8]} legL={[-10, 50]} legR={[10, 50]} />
        <text x="150" y="138" textAnchor="middle" fontSize="14" fontWeight="900" fill={isBw ? INK : '#EA580C'}>끝없이 쭉 →</text>
      </OpenStage>
    );
  }

  // 03: ray_order_trap
  if (sceneType === 'fig3_1_ray_order_trap') {
    return (
      <OpenStage skyTop="#FEE2E2" skyBottom="#FEF3C7" rayColor="#FECACA" hillColor="#FEE2E2" isBw={isBw} isInkSaver={isInkSaver} tipBar="반직선 ㄱㄴ ≠ 반직선 ㄴㄱ!" tipAccent="#DC2626">
        <text x="120" y="28" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#DC2626'}>
          순서 바꾸면 방향 정반대!
        </text>
        {/* Ray ㄱㄴ */}
        <g transform="translate(0, 62)">
          <line x1="72" y1="0" x2="206" y2="0" stroke={isBw ? INK : '#2563EB'} strokeWidth="5" />
          <polygon points="202,-8 218,0 202,8" fill={isBw ? INK : '#2563EB'} />
          <circle cx="72" cy="0" r="6" fill={isBw ? '#9CA3AF' : '#2563EB'} stroke={INK} strokeWidth="2" />
          <circle cx="156" cy="0" r="4" fill={INK} />
          <text x="72" y="-12" textAnchor="middle" fontSize="13" fontWeight="900" fill={isBw ? INK : '#2563EB'}>ㄱ</text>
          <text x="156" y="-12" textAnchor="middle" fontSize="13" fontWeight="900" fill={INK}>ㄴ</text>
          <text x="36" y="5" textAnchor="middle" fontSize="12" fontWeight="900" fill={isBw ? INK : '#2563EB'}>ㄱㄴ</text>
        </g>
        <text x="120" y="96" textAnchor="middle" fontSize="22" fontWeight="900" fill={isBw ? INK : '#DC2626'}>≠</text>
        {/* Ray ㄴㄱ */}
        <g transform="translate(0, 124)">
          <line x1="34" y1="0" x2="168" y2="0" stroke={isBw ? INK : '#DC2626'} strokeWidth="5" />
          <polygon points="38,-8 22,0 38,8" fill={isBw ? INK : '#DC2626'} />
          <circle cx="168" cy="0" r="6" fill={isBw ? '#9CA3AF' : '#DC2626'} stroke={INK} strokeWidth="2" />
          <circle cx="84" cy="0" r="4" fill={INK} />
          <text x="168" y="-12" textAnchor="middle" fontSize="13" fontWeight="900" fill={isBw ? INK : '#DC2626'}>ㄴ</text>
          <text x="84" y="-12" textAnchor="middle" fontSize="13" fontWeight="900" fill={INK}>ㄱ</text>
          <text x="204" y="5" textAnchor="middle" fontSize="12" fontWeight="900" fill={isBw ? INK : '#DC2626'}>ㄴㄱ</text>
        </g>
        <Stickman x={120} y={136} scale={0.74} pose="panic" sweat armL={[-20, -6]} armR={[20, -6]} legL={[-8, 46]} legR={[8, 46]} />
      </OpenStage>
    );
  }

  // 04: line
  if (sceneType === 'fig3_1_line') {
    return (
      <OpenStage skyTop="#ECFDF5" skyBottom="#EFF6FF" rayColor="#D1FAE5" hillColor="#DCFCE7" isBw={isBw} isInkSaver={isInkSaver} tipBar="직선 ㄱㄴ = 직선 ㄴㄱ (양쪽 무한)" tipAccent="#059669">
        <text x="120" y="34" textAnchor="middle" fontSize="16" fontWeight="900" fill={isBw ? INK : '#059669'}>직선: 양쪽으로 끝없이!</text>
        <line x1="24" y1="98" x2="216" y2="98" stroke={isBw ? INK : '#10B981'} strokeWidth="6" />
        <polygon points="30,86 10,98 30,110" fill={isBw ? INK : '#059669'} />
        <polygon points="210,86 230,98 210,110" fill={isBw ? INK : '#059669'} />
        <circle cx="80" cy="98" r="6" fill={INK} />
        <circle cx="160" cy="98" r="6" fill={INK} />
        <text x="80" y="76" textAnchor="middle" fontSize="18" fontWeight="900" fill={INK}>ㄱ</text>
        <text x="160" y="76" textAnchor="middle" fontSize="18" fontWeight="900" fill={INK}>ㄴ</text>
        <text x="120" y="128" textAnchor="middle" fontSize="13" fontWeight="900" fill={isBw ? INK : '#059669'}>← 끝이 없어 길이 못 재 →</text>
        <Stickman x={120} y={136} scale={0.76} pose="happy" armL={[-24, 0]} armR={[24, 0]} legL={[-10, 48]} legR={[10, 48]} />
      </OpenStage>
    );
  }

  // 05: line_triple_cmp
  if (sceneType === 'fig3_1_line_triple_cmp') {
    return (
      <OpenStage skyTop="#F5F3FF" skyBottom="#EFF6FF" rayColor="#DDD6FE" hillColor="#E0E7FF" isBw={isBw} isInkSaver={isInkSaver} tipBar="화살표 0=선분 · 1=반직선 · 2=직선" tipAccent="#7C3AED">
        <text x="120" y="28" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#7C3AED'}>선 3총사 한눈 비교!</text>
        {/* 1. 선분 */}
        <g transform="translate(0, 66)">
          <text x="38" y="5" textAnchor="middle" fontSize="13" fontWeight="900" fill={isBw ? INK : '#2563EB'}>선분</text>
          <line x1="76" y1="0" x2="188" y2="0" stroke={isBw ? INK : '#2563EB'} strokeWidth="5" />
          <circle cx="76" cy="0" r="6" fill={INK} />
          <circle cx="188" cy="0" r="6" fill={INK} />
          <text x="214" y="5" textAnchor="middle" fontSize="12" fontWeight="900" fill={INK}>0개</text>
        </g>
        {/* 2. 반직선 */}
        <g transform="translate(0, 108)">
          <text x="38" y="5" textAnchor="middle" fontSize="13" fontWeight="900" fill={isBw ? INK : '#D97706'}>반직선</text>
          <line x1="76" y1="0" x2="184" y2="0" stroke={isBw ? INK : '#F59E0B'} strokeWidth="5" />
          <circle cx="76" cy="0" r="6" fill={INK} />
          <polygon points="180,-7 196,0 180,7" fill={isBw ? INK : '#F59E0B'} />
          <text x="214" y="5" textAnchor="middle" fontSize="12" fontWeight="900" fill={INK}>1개</text>
        </g>
        {/* 3. 직선 */}
        <g transform="translate(0, 150)">
          <text x="38" y="5" textAnchor="middle" fontSize="13" fontWeight="900" fill={isBw ? INK : '#059669'}>직선</text>
          <line x1="80" y1="0" x2="184" y2="0" stroke={isBw ? INK : '#10B981'} strokeWidth="5" />
          <polygon points="84,-7 68,0 84,7" fill={isBw ? INK : '#10B981'} />
          <polygon points="180,-7 196,0 180,7" fill={isBw ? INK : '#10B981'} />
          <text x="214" y="5" textAnchor="middle" fontSize="12" fontWeight="900" fill={INK}>2개</text>
        </g>
        <text x="120" y="182" textAnchor="middle" fontSize="12.5" fontWeight="900" fill={isBw ? INK : '#7C3AED'}>화살표 개수로 1초 구별!</text>
      </OpenStage>
    );
  }

  // 06: angle_birth
  if (sceneType === 'fig3_1_angle_birth') {
    return (
      <OpenStage skyTop="#FEF9C3" skyBottom="#ECFDF5" rayColor="#FEF08A" hillColor="#D1FAE5" isBw={isBw} isInkSaver={isInkSaver} tipBar="꼭짓점 ㄴ + 두 반직선 = 각 ㄱㄴㄷ" tipAccent="#B45309">
        <text x="120" y="28" textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>각(∠)의 구성 요소!</text>
        {/* Angle lines */}
        <line x1="56" y1="142" x2="196" y2="142" stroke={isBw ? INK : '#2563EB'} strokeWidth="5" strokeLinecap="round" />
        <line x1="56" y1="142" x2="152" y2="54" stroke={isBw ? INK : '#2563EB'} strokeWidth="5" strokeLinecap="round" />
        {/* Angle arc */}
        <path d="M 96 142 A 40 40 0 0 0 84 114" fill="none" stroke={isBw ? INK : '#EF4444'} strokeWidth="3.5" />
        <text x="108" y="128" fontSize="13" fontWeight="900" fill={isBw ? INK : '#EF4444'}>각</text>
        <circle cx="56" cy="142" r="7" fill={isBw ? '#9CA3AF' : '#EF4444'} stroke={INK} strokeWidth="2" />
        <text x="40" y="150" fontSize="16" fontWeight="900" fill={isBw ? INK : '#DC2626'}>ㄴ</text>
        <text x="48" y="170" fontSize="11.5" fontWeight="900" fill={isBw ? INK : '#DC2626'}>꼭짓점</text>
        <text x="158" y="50" fontSize="16" fontWeight="900" fill={INK}>ㄱ (변)</text>
        <text x="200" y="148" fontSize="16" fontWeight="900" fill={INK}>ㄷ</text>
        <text x="148" y="160" textAnchor="middle" fontSize="12" fontWeight="900" fill={isBw ? INK : '#2563EB'}>변 ㄴㄷ</text>
        {/* Stickman waving pointer down at the angle vertex ㄴ */}
        <Stickman x={198} y={88} scale={0.78} rotate={-8} pose="headband" armL={[-24, 6]} armR={[14, 18]} legL={[-10, 44]} legR={[10, 46]} />
        <line x1="178" y1="92" x2="152" y2="108" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.4" strokeLinecap="round" />
      </OpenStage>
    );
  }

  // 07: angle_read_trap
  if (sceneType === 'fig3_1_angle_read_trap') {
    return (
      <OpenStage skyTop="#FEE2E2" skyBottom="#FFF7ED" rayColor="#FECACA" hillColor="#FFEDD5" isBw={isBw} isInkSaver={isInkSaver} tipBar="꼭짓점 ㄴ은 무조건 한가운데!" tipAccent="#DC2626">
        <text x="120" y="30" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#DC2626'}>꼭짓점은 센터 자리 고정!</text>
        <text x="120" y="76" textAnchor="middle" fontSize="24" fontWeight="900" fill={isBw ? INK : '#059669'}>
          각 ㄱ<tspan fill={isBw ? INK : '#DC2626'}>ㄴ</tspan>ㄷ ○
        </text>
        <text x="120" y="110" textAnchor="middle" fontSize="24" fontWeight="900" fill={isBw ? INK : '#059669'}>
          각 ㄷ<tspan fill={isBw ? INK : '#DC2626'}>ㄴ</tspan>ㄱ ○
        </text>
        <text x="120" y="146" textAnchor="middle" fontSize="24" fontWeight="900" fill={isBw ? INK : '#DC2626'}>
          각 ㄴㄱㄷ ✗
        </text>
        <line x1="60" y1="138" x2="180" y2="138" stroke={isBw ? INK : '#DC2626'} strokeWidth="3" />
        <Stickman x={40} y={118} scale={0.82} pose="panic" sweat armL={[-16, -2]} armR={[18, 2]} legL={[-8, 48]} legR={[8, 48]} />
      </OpenStage>
    );
  }

  // 08: right_angle
  if (sceneType === 'fig3_1_right_angle') {
    return (
      <OpenStage skyTop="#EFF6FF" skyBottom="#FEF3C7" rayColor="#DBEAFE" hillColor="#FDE68A" isBw={isBw} isInkSaver={isInkSaver} tipBar="반듯한 ㄱ자 표시 = 직각!" tipAccent="#2563EB">
        <text x="120" y="30" textAnchor="middle" fontSize="16" fontWeight="900" fill={isBw ? INK : '#2563EB'}>삼각자에 딱 맞는 각 = 직각!</text>
        {/* Right angle with square marker */}
        <line x1="54" y1="154" x2="174" y2="154" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        <line x1="54" y1="154" x2="54" y2="54" stroke={INK} strokeWidth="5" strokeLinecap="round" />
        {/* Red right-angle square */}
        <polyline points="54,126 82,126 82,154" fill={isBw ? '#E5E7EB' : '#FEE2E2'} stroke={isBw ? INK : '#DC2626'} strokeWidth="3.5" />
        <text x="116" y="114" fontSize="22" fontWeight="900" fill={isBw ? INK : '#DC2626'}>직각!</text>
        {/* Set square overlay hint */}
        <polygon points="56,152 134,152 56,74" fill={isBw ? 'none' : '#93C5FD'} opacity="0.35" stroke={isBw ? INK : '#2563EB'} strokeWidth="1.5" strokeDasharray="4 3" />
        {/* Stickman pressing a big triangular set square snugly into the corner */}
        <Stickman x={190} y={120} scale={0.84} rotate={-10} pose="happy" armL={[-26, -6]} armR={[14, 16]} legL={[-10, 48]} legR={[9, 50]} />
        <polygon points="168,116 154,116 168,94" fill={isBw ? '#E5E7EB' : '#60A5FA'} stroke={INK} strokeWidth="1.8" />
      </OpenStage>
    );
  }

  // 09: right_triangle
  if (sceneType === 'fig3_1_right_triangle') {
    return (
      <OpenStage skyTop="#ECFDF5" skyBottom="#FEF9C3" rayColor="#D1FAE5" hillColor="#DCFCE7" isBw={isBw} isInkSaver={isInkSaver} tipBar="직각이 1개 있는 삼각형!" tipAccent="#059669">
        <text x="120" y="30" textAnchor="middle" fontSize="16" fontWeight="900" fill={isBw ? INK : '#059669'}>직각삼각형 발견!</text>
        <polygon points="44,158 172,158 44,54" fill={isBw ? '#E5E7EB' : '#34D399'} stroke={INK} strokeWidth="3.2" />
        <polyline points="44,132 70,132 70,158" fill={isBw ? '#FFFFFF' : '#FEE2E2'} stroke={isBw ? INK : '#DC2626'} strokeWidth="3.2" />
        <text x="98" y="142" fontSize="14" fontWeight="900" fill={isBw ? INK : '#DC2626'}>직각 1개!</text>
        {/* Stickman stamping the red right-angle square badge */}
        <Stickman x={196} y={118} scale={0.82} rotate={-6} pose="sunglasses" armL={[-22, 8]} armR={[18, -12]} legL={[-11, 46]} legR={[9, 50]} />
        <rect x="171" y="120" width="11" height="11" fill={isBw ? '#E5E7EB' : '#FEE2E2'} stroke={isBw ? INK : '#DC2626'} strokeWidth="2" />
      </OpenStage>
    );
  }

  // 10: two_right_angle_trap
  if (sceneType === 'fig3_1_two_right_angle_trap') {
    return (
      <OpenStage skyTop="#FEE2E2" skyBottom="#F8FAFC" rayColor="#FECACA" hillColor="#E2E8F0" isBw={isBw} isInkSaver={isInkSaver} tipBar="직각 2개면 두 선이 절대 안 만나!" tipAccent="#DC2626">
        <text x="120" y="28" textAnchor="middle" fontSize="14" fontWeight="900" fill={isBw ? INK : '#DC2626'}>
          직각 2개짜리 삼각형? 불가능!
        </text>
        {/* Two vertical parallel lines with right angles */}
        <line x1="56" y1="154" x2="156" y2="154" stroke={INK} strokeWidth="4.5" />
        <line x1="56" y1="154" x2="56" y2="52" stroke={isBw ? INK : '#DC2626'} strokeWidth="4.5" />
        <line x1="156" y1="154" x2="156" y2="52" stroke={isBw ? INK : '#DC2626'} strokeWidth="4.5" />
        <polyline points="56,134 76,134 76,154" fill="none" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.8" />
        <polyline points="136,154 136,134 156,134" fill="none" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.8" />
        <text x="106" y="78" textAnchor="middle" fontSize="14" fontWeight="900" fill={isBw ? INK : '#DC2626'}>안 만나!! ✗</text>
        <text x="106" y="100" textAnchor="middle" fontSize="13" fontWeight="900" fill={INK}>↔ 나란함</text>
        {/* Stickman desperately trying to push two parallel walls together */}
        <Stickman x={198} y={118} scale={0.82} rotate={-12} pose="crying" sweat armL={[-26, -6]} armR={[12, 16]} legL={[-12, 46]} legR={[10, 50]} />
      </OpenStage>
    );
  }

  // 11: rectangle
  if (sceneType === 'fig3_1_rectangle') {
    return (
      <OpenStage skyTop="#EFF6FF" skyBottom="#ECFEFF" rayColor="#DBEAFE" hillColor="#CCFBF1" isBw={isBw} isInkSaver={isInkSaver} tipBar="네 각이 모두 직각 = 직사각형!" tipAccent="#2563EB">
        <text x="120" y="30" textAnchor="middle" fontSize="16" fontWeight="900" fill={isBw ? INK : '#2563EB'}>직사각형: 직각 4관왕!</text>
        <g transform="translate(36, 56)">
          <rect x="0" y="0" width="136" height="86" fill={isBw ? '#E5E7EB' : '#60A5FA'} stroke={INK} strokeWidth="3.2" />
          {/* 4 right angle markers */}
          <polyline points="0,18 18,18 18,0" fill="none" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.8" />
          <polyline points="118,0 118,18 136,18" fill="none" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.8" />
          <polyline points="0,68 18,68 18,86" fill="none" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.8" />
          <polyline points="118,86 118,68 136,68" fill="none" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.8" />
          <text x="68" y="49" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#FFFFFF'}>마주 보는 변 =</text>
        </g>
        <text x="104" y="168" textAnchor="middle" fontSize="13.5" fontWeight="900" fill={isBw ? INK : '#2563EB'}>직각이 4개 모두 완벽!</text>
        {/* Stickman cheering with both hands verifying 4 right angles */}
        <Stickman x={202} y={120} scale={0.8} rotate={6} pose="happy" armL={[-22, -16]} armR={[20, -14]} legL={[-10, 46]} legR={[10, 46]} />
      </OpenStage>
    );
  }

  // 12: square
  if (sceneType === 'fig3_1_square') {
    return (
      <OpenStage skyTop="#F5F3FF" skyBottom="#FEF3C7" rayColor="#DDD6FE" hillColor="#FDE68A" isBw={isBw} isInkSaver={isInkSaver} tipBar="직각 4개 + 변 4개 모두 같음!" tipAccent="#7C3AED">
        <text x="120" y="28" textAnchor="middle" fontSize="16" fontWeight="900" fill={isBw ? INK : '#7C3AED'}>정사각형: 완벽 4관왕!</text>
        <g transform="translate(56, 48)">
          <rect x="0" y="0" width="96" height="96" fill={isBw ? '#E5E7EB' : '#A78BFA'} stroke={INK} strokeWidth="3.2" />
          <polyline points="0,16 16,16 16,0" fill="none" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.6" />
          <polyline points="80,0 80,16 96,16" fill="none" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.6" />
          <polyline points="0,80 16,80 16,96" fill="none" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.6" />
          <polyline points="80,96 80,80 96,80" fill="none" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.6" />
          {/* Equal side ticks */}
          <line x1="48" y1="-6" x2="48" y2="6" stroke={isBw ? INK : '#FACC15'} strokeWidth="3.4" />
          <line x1="48" y1="90" x2="48" y2="102" stroke={isBw ? INK : '#FACC15'} strokeWidth="3.4" />
          <line x1="-6" y1="48" x2="6" y2="48" stroke={isBw ? INK : '#FACC15'} strokeWidth="3.4" />
          <line x1="90" y1="48" x2="102" y2="48" stroke={isBw ? INK : '#FACC15'} strokeWidth="3.4" />
          <text x="48" y="54" textAnchor="middle" fontSize="14" fontWeight="900" fill={isBw ? INK : '#FFFFFF'}>4변 똑같음!</text>
        </g>
        <text x="104" y="170" textAnchor="middle" fontSize="13" fontWeight="900" fill={isBw ? INK : '#7C3AED'}>직각 4개 + 변 4개 같음!</text>
        {/* Stickman holding golden ruler comparing equal sides */}
        <Stickman x={198} y={120} scale={0.8} rotate={-8} pose="headband" armL={[-24, -10]} armR={[18, 8]} legL={[-9, 46]} legR={[12, 48]} />
        <line x1="176" y1="112" x2="154" y2="112" stroke={isBw ? INK : '#D97706'} strokeWidth="4" strokeLinecap="round" />
      </OpenStage>
    );
  }

  // 13: boss
  if (sceneType === 'fig3_1_boss') {
    return (
      <OpenStage skyTop="#FEE2E2" skyBottom="#FEF3C7" rayColor="#FECACA" hillColor="#FDE68A" isBw={isBw} isInkSaver={isInkSaver} tipBar="ㄱㄴ≠ㄴㄱ · 꼭짓점 ㄴ · 정사각형!" tipAccent="#DC2626">
        <text x="120" y="28" textAnchor="middle" fontSize="14" fontWeight="900" fill={isBw ? INK : '#DC2626'}>BOSS! 평면도형 3단 격파!</text>
        <HeroJMan variant="karate_kick" x={66} y={114} scale={0.86} bwMode={isBw} />
        <polygon points="122,94 132,78 138,92 152,84 142,100 156,108 140,112 142,126 130,112 118,120 124,104 112,96" fill={isBw ? '#FFFFFF' : '#FACC15'} stroke={INK} strokeWidth="1.8" />
        <g transform="translate(178, 72)">
          <text x="0" y="0" textAnchor="middle" fontSize="14" fontWeight="900" fill={isBw ? INK : '#DC2626'}>반직선 ㄱㄴ≠ㄴㄱ</text>
          <text x="0" y="34" textAnchor="middle" fontSize="14" fontWeight="900" fill={isBw ? INK : '#2563EB'}>각 ㄱㄴㄷ 센터=ㄴ</text>
          <text x="0" y="68" textAnchor="middle" fontSize="14" fontWeight="900" fill={isBw ? INK : '#7C3AED'}>직각4+변4=정사각형</text>
        </g>
      </OpenStage>
    );
  }

  // 14: praise
  return (
    <OpenStage skyTop="#FEF3C7" skyBottom="#ECFDF5" rayColor="#FDE68A" hillColor="#D1FAE5" isBw={isBw} isInkSaver={isInkSaver} tipBar="평면도형 & 1~3학년 올클리어!" tipAccent="#D97706">
      <text x="120" y="32" textAnchor="middle" fontSize="17" fontWeight="900" fill={isBw ? INK : '#B45309'}>1~3학년 전 단원 완주!</text>
      <HeroJMan variant="super_stand" x={76} y={118} scale={0.92} bwMode={isBw} />
      {/* Golden right-angle trophy */}
      <g transform="translate(136, 68)">
        <rect x="0" y="14" width="60" height="60" fill={isBw ? '#E5E7EB' : '#FDE047'} stroke={INK} strokeWidth="2.8" />
        <polyline points="0,30 16,30 16,14" fill="none" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.4" />
        <text x="30" y="51" textAnchor="middle" fontSize="22" fontWeight="900" fill={isBw ? INK : '#B45309'}>★</text>
      </g>
      <text x="166" y="168" textAnchor="middle" fontSize="14" fontWeight="900" fill={isBw ? INK : '#059669'}>15 / 15 CLEAR!</text>
    </OpenStage>
  );
};
