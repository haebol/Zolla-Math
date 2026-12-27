import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';
import { HeroJMan } from './HeroJManVariants';

interface Poly4_2ComicSceneProps {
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
        <linearGradient id="p42Bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={showBg ? skyTop : '#FFFFFF'} />
          <stop offset="100%" stopColor={showBg ? skyBottom : '#FFFFFF'} />
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="240" height="230" rx="14" fill="url(#p42Bg)" />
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

// Regular polygon helper
function polyPoints(cx: number, cy: number, r: number, n: number, startAngle = -Math.PI / 2): Array<[number, number]> {
  return Array.from({ length: n }).map((_, i) => {
    const a = startAngle + (i * 2 * Math.PI) / n;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });
}
function ptsStr(pts: Array<[number, number]>): string {
  return pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
}

export const Poly4_2ComicScene: React.FC<Poly4_2ComicSceneProps> = ({ sceneType, inkMode = 'full' }) => {
  const isBw = inkMode === 'bw_worksheet';
  const isInkSaver = inkMode === 'ink_saver';

  if (sceneType === 'poly4_2_guide') {
    const pent = polyPoints(58, 108, 34, 5);
    const hex = polyPoints(126, 108, 34, 6);
    return (
      <OpenStage skyTop="#FEF3C7" skyBottom="#F5F3FF" rayColor="#FDE68A" hillColor="#E9D5FF" isBw={isBw} isInkSaver={isInkSaver} tipBar="다각형 · 정다각형 · 대각선 14장!" tipAccent="#D97706">
        <text x="120" y="34" textAnchor="middle" fontSize="18" fontWeight="900" fill={INK}>4-2 다각형 도감</text>
        <polygon points={ptsStr(pent)} fill={isBw ? '#E5E7EB' : '#60A5FA'} stroke={INK} strokeWidth="2.6" />
        <polygon points={ptsStr(hex)} fill={isBw ? '#D1D5DB' : '#A78BFA'} stroke={INK} strokeWidth="2.6" />
        <line x1={hex[0][0]} y1={hex[0][1]} x2={hex[3][0]} y2={hex[3][1]} stroke={isBw ? INK : '#DC2626'} strokeWidth="2.4" strokeDasharray="4 3" />
        {/* Stickman holding triangle set square presenting polygons */}
        <Stickman x={196} y={118} scale={0.86} rotate={-6} pose="sunglasses" armL={[-24, -8]} armR={[16, 14]} legL={[-10, 48]} legR={[10, 50]} />
        <polygon points="175,112 162,112 175,92" fill={isBw ? '#E5E7EB' : '#FDE047'} stroke={INK} strokeWidth="1.8" />
      </OpenStage>
    );
  }

  if (sceneType === 'poly4_2_polygon_birth') {
    const pent = polyPoints(92, 108, 46, 5);
    return (
      <OpenStage skyTop="#EFF6FF" skyBottom="#ECFEFF" rayColor="#DBEAFE" hillColor="#CCFBF1" isBw={isBw} isInkSaver={isInkSaver} tipBar="선분으로만 닫힌 도형 = 다각형!" tipAccent="#2563EB">
        <text x="120" y="30" textAnchor="middle" fontSize="16" fontWeight="900" fill={isBw ? INK : '#2563EB'}>빈틈없이 선분 울타리!</text>
        <polygon points={ptsStr(pent)} fill={isBw ? '#E5E7EB' : '#93C5FD'} stroke={INK} strokeWidth="3.2" />
        {pent.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="4.5" fill={isBw ? '#9CA3AF' : '#EF4444'} stroke={INK} strokeWidth="1.6" />)}
        <text x="92" y="114" textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>OK! ○</text>
        {/* Stickman hammering the last vertex shut with a mallet */}
        <Stickman x={190} y={116} scale={0.84} rotate={-12} pose="headband" armL={[-24, -4]} armR={[16, -8]} legL={[-11, 48]} legR={[9, 46]} />
        <line x1="168" y1="112" x2="152" y2="96" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
        <rect x="145" y="90" width="12" height="7" rx="2" fill={isBw ? '#9CA3AF' : '#DC2626'} stroke={INK} strokeWidth="1.4" transform="rotate(-40 151 93)" />
      </OpenStage>
    );
  }

  if (sceneType === 'poly4_2_not_polygon_trap') {
    return (
      <OpenStage skyTop="#FEE2E2" skyBottom="#F8FAFC" rayColor="#FECACA" hillColor="#E2E8F0" isBw={isBw} isInkSaver={isInkSaver} tipBar="곡선·뚫린 도형은 다각형 ✗!" tipAccent="#DC2626">
        <text x="120" y="30" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#DC2626'}>이건 다각형이 아니야!</text>
        {/* Circle (curve) */}
        <circle cx="62" cy="96" r="30" fill={isBw ? '#E5E7EB' : '#FCA5A5'} stroke={INK} strokeWidth="2.8" />
        <text x="62" y="146" textAnchor="middle" fontSize="13" fontWeight="900" fill={isBw ? INK : '#DC2626'}>곡선! ✗</text>
        {/* Open shape */}
        <polyline points="122,70 122,124 176,124 176,72" fill="none" stroke={INK} strokeWidth="3.2" />
        <text x="149" y="72" textAnchor="middle" fontSize="13" fontWeight="900" fill={isBw ? INK : '#DC2626'}>뚫림!</text>
        <text x="149" y="146" textAnchor="middle" fontSize="13" fontWeight="900" fill={isBw ? INK : '#DC2626'}>열림! ✗</text>
        {/* Stickman trying to plug the open top gap, crying */}
        <Stickman x={208} y={118} scale={0.76} rotate={10} pose="crying" sweat armL={[-22, -16]} armR={[16, 4]} legL={[-12, 46]} legR={[10, 48]} />
      </OpenStage>
    );
  }

  if (sceneType === 'poly4_2_names_by_sides') {
    const items = [
      { n: 5, label: '오각형', x: 48, c: '#60A5FA' },
      { n: 6, label: '육각형', x: 120, c: '#34D399' },
      { n: 8, label: '팔각형', x: 192, c: '#F59E0B' },
    ];
    return (
      <OpenStage skyTop="#ECFDF5" skyBottom="#FEF9C3" rayColor="#D1FAE5" hillColor="#DCFCE7" isBw={isBw} isInkSaver={isInkSaver} tipBar="변 5=오 · 6=육 · 8=팔각형!" tipAccent="#059669">
        <text x="120" y="30" textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>변의 개수가 곧 이름!</text>
        {items.map((it) => (
          <g key={it.n}>
            <polygon points={ptsStr(polyPoints(it.x, 102, 28, it.n))} fill={isBw ? '#E5E7EB' : it.c} stroke={INK} strokeWidth="2.4" />
            <text x={it.x} y="108" textAnchor="middle" fontSize="16" fontWeight="900" fill={INK}>{it.n}</text>
            <text x={it.x} y="152" textAnchor="middle" fontSize="14" fontWeight="900" fill={INK}>{it.label}</text>
          </g>
        ))}
      </OpenStage>
    );
  }

  if (sceneType === 'poly4_2_regular_polygon') {
    const pent = polyPoints(92, 104, 46, 5);
    return (
      <OpenStage skyTop="#FEF3C7" skyBottom="#FFFBEB" rayColor="#FDE68A" hillColor="#FEF08A" isBw={isBw} isInkSaver={isInkSaver} tipBar="변 모두 같음 + 각 모두 같음!" tipAccent="#B45309">
        <text x="120" y="28" textAnchor="middle" fontSize="16" fontWeight="900" fill={isBw ? INK : '#B45309'}>정오각형: 완벽 2관왕!</text>
        <polygon points={ptsStr(pent)} fill={isBw ? '#E5E7EB' : '#FDE047'} stroke={INK} strokeWidth="3.2" />
        <text x="92" y="104" textAnchor="middle" fontSize="12.5" fontWeight="900" fill={INK}>변 5개 =</text>
        <text x="92" y="122" textAnchor="middle" fontSize="12.5" fontWeight="900" fill={isBw ? INK : '#DC2626'}>각 5개 =</text>
        {/* Stickman raising crown & cheering perfection */}
        <Stickman x={192} y={118} scale={0.84} pose="happy" armL={[-20, -14]} armR={[20, -14]} legL={[-11, 48]} legR={[11, 48]} />
        <polygon points="184,96 187,86 192,93 197,86 200,96" fill={isBw ? '#D1D5DB' : '#FACC15'} stroke={INK} strokeWidth="1.6" />
      </OpenStage>
    );
  }

  if (sceneType === 'poly4_2_rhombus_trap') {
    return (
      <OpenStage skyTop="#FEE2E2" skyBottom="#FEF3C7" rayColor="#FECACA" hillColor="#FEE2E2" isBw={isBw} isInkSaver={isInkSaver} tipBar="마름모: 변(○) 각(✗) → 탈락!" tipAccent="#DC2626">
        <text x="120" y="28" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#DC2626'}>마름모는 정다각형이 아냐!</text>
        <polygon points="96,52 146,104 96,156 46,104" fill={isBw ? '#E5E7EB' : '#FCA5A5'} stroke={INK} strokeWidth="3" />
        <text x="96" y="102" textAnchor="middle" fontSize="13" fontWeight="900" fill={INK}>변 같음 ○</text>
        <text x="96" y="120" textAnchor="middle" fontSize="13" fontWeight="900" fill={isBw ? INK : '#DC2626'}>각 다름 ✗</text>
        {/* Stickman holding unequal angle sign ≠ */}
        <Stickman x={196} y={120} scale={0.82} rotate={8} pose="panic" sweat armL={[-24, -6]} armR={[18, 12]} legL={[-10, 46]} legR={[12, 50]} />
        <text x="169" y="114" textAnchor="middle" fontSize="18" fontWeight="900" fill={isBw ? INK : '#DC2626'}>≠</text>
      </OpenStage>
    );
  }

  if (sceneType === 'poly4_2_rect_trap') {
    return (
      <OpenStage skyTop="#FEE2E2" skyBottom="#FFF7ED" rayColor="#FECACA" hillColor="#FFEDD5" isBw={isBw} isInkSaver={isInkSaver} tipBar="직사각형: 각(○) 변(✗) → 탈락!" tipAccent="#DC2626">
        <text x="120" y="28" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#DC2626'}>직사각형도 정다각형이 아냐!</text>
        <rect x="34" y="68" width="124" height="72" fill={isBw ? '#E5E7EB' : '#93C5FD'} stroke={INK} strokeWidth="3" />
        <text x="96" y="100" textAnchor="middle" fontSize="13" fontWeight="900" fill={INK}>각 90° 같음 ○</text>
        <text x="96" y="118" textAnchor="middle" fontSize="13" fontWeight="900" fill={isBw ? INK : '#DC2626'}>변 길이 다름 ✗</text>
        {/* Stickman stretching arms wide measuring long side vs short side */}
        <Stickman x={198} y={120} scale={0.82} rotate={-6} pose="crying" sweat armL={[-26, 2]} armR={[20, -14]} legL={[-9, 46]} legR={[10, 50]} />
        <line x1="168" y1="118" x2="178" y2="118" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.4" strokeDasharray="3 2" />
      </OpenStage>
    );
  }

  if (sceneType === 'poly4_2_diagonal_birth') {
    const pent = polyPoints(96, 108, 48, 5);
    return (
      <OpenStage skyTop="#F5F3FF" skyBottom="#ECFEFF" rayColor="#DDD6FE" hillColor="#CCFBF1" isBw={isBw} isInkSaver={isInkSaver} tipBar="이웃 아닌 두 꼭짓점 = 대각선!" tipAccent="#7C3AED">
        <text x="120" y="28" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#7C3AED'}>대각선: 건너편 꼭짓점 직통!</text>
        <polygon points={ptsStr(pent)} fill={isBw ? '#E5E7EB' : '#DDD6FE'} stroke={INK} strokeWidth="2.8" />
        <line x1={pent[0][0]} y1={pent[0][1]} x2={pent[2][0]} y2={pent[2][1]} stroke={isBw ? INK : '#DC2626'} strokeWidth="3.6" />
        <line x1={pent[0][0]} y1={pent[0][1]} x2={pent[3][0]} y2={pent[3][1]} stroke={isBw ? INK : '#DC2626'} strokeWidth="3.6" />
        <circle cx={pent[0][0]} cy={pent[0][1]} r="6" fill={isBw ? '#9CA3AF' : '#DC2626'} stroke={INK} strokeWidth="2" />
        {/* Stickman lassoing a red diagonal rope across the pentagon */}
        <Stickman x={194} y={116} scale={0.84} rotate={-10} pose="headband" armL={[-24, -14]} armR={[16, 16]} legL={[-12, 48]} legR={[8, 46]} />
        <line x1="172" y1="104" x2="142" y2="94" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.8" strokeDasharray="4 2" strokeLinecap="round" />
      </OpenStage>
    );
  }

  if (sceneType === 'poly4_2_side_not_diag_trap') {
    return (
      <OpenStage skyTop="#FEE2E2" skyBottom="#F8FAFC" rayColor="#FECACA" hillColor="#E2E8F0" isBw={isBw} isInkSaver={isInkSaver} tipBar="삼각형은 대각선이 0개!" tipAccent="#DC2626">
        <text x="120" y="30" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#DC2626'}>삼각형엔 대각선이 없다!</text>
        <polygon points="94,54 146,148 42,148" fill={isBw ? '#E5E7EB' : '#FCA5A5'} stroke={INK} strokeWidth="3" />
        <text x="94" y="122" textAnchor="middle" fontSize="22" fontWeight="900" fill={isBw ? INK : '#DC2626'}>0개!</text>
        {/* Stickman searching inside triangle with empty hands shrugged */}
        <Stickman x={196} y={120} scale={0.82} rotate={6} pose="crying" sweat armL={[-22, -4]} armR={[22, -4]} legL={[-11, 48]} legR={[11, 48]} />
        <text x="196" y="96" textAnchor="middle" fontSize="14" fontWeight="900" fill={isBw ? INK : '#DC2626'}>?</text>
      </OpenStage>
    );
  }

  if (sceneType === 'poly4_2_diag_count_formula') {
    const hex = polyPoints(84, 108, 46, 6);
    return (
      <OpenStage skyTop="#FEF3C7" skyBottom="#EFF6FF" rayColor="#FDE68A" hillColor="#DBEAFE" isBw={isBw} isInkSaver={isInkSaver} tipBar="한 점 대각선 = n − 3 (6−3=3)" tipAccent="#B45309">
        <text x="120" y="28" textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>나 + 양옆 2개 = 3개 제외!</text>
        <polygon points={ptsStr(hex)} fill={isBw ? '#E5E7EB' : '#FDE68A'} stroke={INK} strokeWidth="2.8" />
        {[2, 3, 4].map((idx) => (
          <line key={idx} x1={hex[0][0]} y1={hex[0][1]} x2={hex[idx][0]} y2={hex[idx][1]} stroke={isBw ? INK : '#DC2626'} strokeWidth="3" />
        ))}
        <circle cx={hex[0][0]} cy={hex[0][1]} r="6" fill={isBw ? '#9CA3AF' : '#DC2626'} stroke={INK} strokeWidth="2" />
        <text x="180" y="96" textAnchor="middle" fontSize="20" fontWeight="900" fill={isBw ? INK : '#DC2626'}>6 − 3</text>
        <text x="180" y="124" textAnchor="middle" fontSize="22" fontWeight="900" fill={isBw ? INK : '#2563EB'}>= 3개!</text>
        {/* Stickman flashing 3-finger salute jump */}
        <Stickman x={198} y={144} scale={0.72} rotate={-8} pose="sunglasses" armL={[-20, -10]} armR={[14, 18]} legL={[-10, 42]} legR={[10, 46]} />
      </OpenStage>
    );
  }

  if (sceneType === 'poly4_2_diag_per_shape') {
    const drawAllDiags = (pts: Array<[number, number]>, color: string) => {
      const lines: React.ReactNode[] = [];
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 2; j < pts.length; j++) {
          if (i === 0 && j === pts.length - 1) continue;
          lines.push(<line key={`${i}-${j}`} x1={pts[i][0]} y1={pts[i][1]} x2={pts[j][0]} y2={pts[j][1]} stroke={isBw ? INK : color} strokeWidth="1.6" />);
        }
      }
      return lines;
    };
    const sq = polyPoints(44, 98, 28, 4, -Math.PI / 4);
    const pt = polyPoints(120, 98, 28, 5);
    const hx = polyPoints(196, 98, 28, 6);
    return (
      <OpenStage skyTop="#EFF6FF" skyBottom="#FEF9C3" rayColor="#DBEAFE" hillColor="#FEF08A" isBw={isBw} isInkSaver={isInkSaver} tipBar="대각선 총 수: 사 2 · 오 5 · 육 9" tipAccent="#2563EB">
        <text x="120" y="30" textAnchor="middle" fontSize="15" fontWeight="900" fill={INK}>전체 대각선 황금 숫자!</text>
        <polygon points={ptsStr(sq)} fill={isBw ? '#F3F4F6' : '#DBEAFE'} stroke={INK} strokeWidth="2.4" />
        {drawAllDiags(sq, '#2563EB')}
        <text x="44" y="150" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#2563EB'}>2개</text>
        <polygon points={ptsStr(pt)} fill={isBw ? '#F3F4F6' : '#FCE7F3'} stroke={INK} strokeWidth="2.4" />
        {drawAllDiags(pt, '#DC2626')}
        <text x="120" y="150" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#DC2626'}>5개</text>
        <polygon points={ptsStr(hx)} fill={isBw ? '#F3F4F6' : '#EDE9FE'} stroke={INK} strokeWidth="2.4" />
        {drawAllDiags(hx, '#7C3AED')}
        <text x="196" y="150" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#7C3AED'}>9개</text>
      </OpenStage>
    );
  }

  if (sceneType === 'poly4_2_make_shapes') {
    const hex = polyPoints(92, 108, 48, 6);
    return (
      <OpenStage skyTop="#ECFDF5" skyBottom="#FEF3C7" rayColor="#D1FAE5" hillColor="#DCFCE7" isBw={isBw} isInkSaver={isInkSaver} tipBar="정육각형 = 정삼각형 6조각!" tipAccent="#059669">
        <text x="120" y="28" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#059669'}>피자처럼 딱 6등분!</text>
        <polygon points={ptsStr(hex)} fill={isBw ? '#E5E7EB' : '#6EE7B7'} stroke={INK} strokeWidth="2.8" />
        {hex.map(([x, y], i) => (
          <line key={i} x1="92" y1="108" x2={x} y2={y} stroke={INK} strokeWidth="2.2" />
        ))}
        <text x="178" y="96" textAnchor="middle" fontSize="16" fontWeight="900" fill={isBw ? INK : '#059669'}>정삼각형</text>
        <text x="178" y="122" textAnchor="middle" fontSize="22" fontWeight="900" fill={isBw ? INK : '#DC2626'}>6개!</text>
        {/* Stickman serving a green triangle pizza slice */}
        <Stickman x={198} y={142} scale={0.74} rotate={-6} pose="happy" armL={[-22, 0]} armR={[16, 12]} legL={[-8, 44]} legR={[10, 42]} />
        <polygon points="180,142 164,132 168,150" fill={isBw ? '#D1D5DB' : '#6EE7B7'} stroke={INK} strokeWidth="1.6" />
      </OpenStage>
    );
  }

  if (sceneType === 'poly4_2_boss') {
    const hex = polyPoints(178, 108, 36, 6);
    return (
      <OpenStage skyTop="#FEE2E2" skyBottom="#FEF3C7" rayColor="#FECACA" hillColor="#FDE68A" isBw={isBw} isInkSaver={isInkSaver} tipBar="육각형 한 점 3개 · 전체 9개!" tipAccent="#DC2626">
        <text x="120" y="28" textAnchor="middle" fontSize="14" fontWeight="900" fill={isBw ? INK : '#DC2626'}>BOSS! 육각형 대각선 9개!</text>
        <HeroJMan variant="karate_kick" x={66} y={114} scale={0.86} bwMode={isBw} />
        <polygon points="118,94 128,78 134,92 146,84 138,100 150,108 136,112 138,126 126,112 114,120 120,104 108,96" fill={isBw ? '#FFFFFF' : '#FACC15'} stroke={INK} strokeWidth="1.8" />
        <polygon points={ptsStr(hex)} fill={isBw ? '#E5E7EB' : '#FDE047'} stroke={INK} strokeWidth="2.8" />
        {[2, 3, 4].map((idx) => (
          <line key={idx} x1={hex[0][0]} y1={hex[0][1]} x2={hex[idx][0]} y2={hex[idx][1]} stroke={isBw ? INK : '#DC2626'} strokeWidth="2.4" />
        ))}
        <text x="178" y="168" textAnchor="middle" fontSize="15" fontWeight="900" fill={isBw ? INK : '#DC2626'}>전체 9개 격파!</text>
      </OpenStage>
    );
  }

  return (
    <OpenStage skyTop="#FEF3C7" skyBottom="#ECFDF5" rayColor="#FDE68A" hillColor="#D1FAE5" isBw={isBw} isInkSaver={isInkSaver} tipBar="초등 전 단원 도감 100% 완성!" tipAccent="#D97706">
      <text x="120" y="32" textAnchor="middle" fontSize="16.5" fontWeight="900" fill={isBw ? INK : '#B45309'}>전 단원 도감 완성!</text>
      <HeroJMan variant="super_stand" x={76} y={118} scale={0.92} bwMode={isBw} />
      <polygon points={ptsStr(polyPoints(168, 102, 34, 6))} fill={isBw ? '#E5E7EB' : '#FDE047'} stroke={INK} strokeWidth="2.8" />
      <text x="168" y="109" textAnchor="middle" fontSize="22" fontWeight="900" fill={isBw ? INK : '#B45309'}>★</text>
      <text x="168" y="168" textAnchor="middle" fontSize="14.5" fontWeight="900" fill={isBw ? INK : '#059669'}>ALL UNITS CLEAR!</text>
    </OpenStage>
  );
};
