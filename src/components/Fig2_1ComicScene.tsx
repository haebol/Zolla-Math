import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';
import { HeroJMan } from './HeroJManVariants';

interface Fig2_1ComicSceneProps {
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
          <path d="M -5 3 L -6 11" stroke="#38BDF8" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M 5 3 L 6 11" stroke="#38BDF8" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M -4 7 Q 0 4 4 7" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}
      <line x1="0" y1={headR} x2="0" y2="33" stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <line x1="0" y1="19" x2={armL[0]} y2={armL[1]} stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <line x1="0" y1="19" x2={armR[0]} y2={armR[1]} stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
      <circle cx={armL[0]} cy={armL[1]} r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <circle cx={armR[0]} cy={armR[1]} r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <line x1="0" y1="33" x2={legL[0]} y2={legL[1]} stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <line x1="0" y1="33" x2={legR[0]} y2={legR[1]} stroke={INK} strokeWidth="3" strokeLinecap="round" />
      <ellipse cx={legL[0] - 2} cy={legL[1] + 1} rx="5.2" ry="3" fill={shoeColor} stroke={INK} strokeWidth="1.4" />
      <ellipse cx={legR[0] + 2} cy={legR[1] + 1} rx="5.2" ry="3" fill={shoeColor} stroke={INK} strokeWidth="1.4" />
    </g>
  );
};

type StageTone = 'blue' | 'emerald' | 'gold' | 'hazard';

const STAGE_PALETTE: Record<
  StageTone,
  { skyBg: string; rayFill: string; hillBack: string; hillFront: string; barStroke: string; barText: string }
> = {
  blue: { skyBg: '#EFF6FF', rayFill: '#DBEAFE', hillBack: '#BFDBFE', hillFront: '#93C5FD', barStroke: '#2563EB', barText: '#1E40AF' },
  emerald: { skyBg: '#ECFDF5', rayFill: '#D1FAE5', hillBack: '#A7F3D0', hillFront: '#6EE7B7', barStroke: '#059669', barText: '#065F46' },
  gold: { skyBg: '#FEFCE8', rayFill: '#FEF08A', hillBack: '#FDE68A', hillFront: '#FCD34D', barStroke: '#D97706', barText: '#92400E' },
  hazard: { skyBg: '#FFF7ED', rayFill: '#FFEDD5', hillBack: '#FED7AA', hillFront: '#FDBA74', barStroke: '#EA580C', barText: '#9A3412' },
};

const OpenStage: React.FC<{
  inkMode: PrintInkMode;
  tone: StageTone;
  tipBar?: string;
  hillTop?: number;
  children: React.ReactNode;
}> = ({ inkMode, tone, tipBar, hillTop = 180, children }) => {
  const lightMode = inkMode !== 'full';
  const bwMode = inkMode === 'bw_worksheet';
  const pal = STAGE_PALETTE[tone];

  return (
    <svg viewBox="0 0 240 230" className="w-full h-full">
      <rect x="0" y="0" width="240" height="230" fill={lightMode ? '#FFFFFF' : pal.skyBg} />
      <g opacity={lightMode ? '0.45' : '0.78'}>
        <polygon points="120,104 0,0 44,0" fill={lightMode ? '#F8FAFC' : pal.rayFill} />
        <polygon points="120,104 88,0 144,0" fill={lightMode ? '#F8FAFC' : pal.rayFill} />
        <polygon points="120,104 190,0 240,0 240,34" fill={lightMode ? '#F8FAFC' : pal.rayFill} />
        <polygon points="120,104 240,68 240,122" fill={lightMode ? '#F8FAFC' : pal.rayFill} />
        <polygon points="120,104 0,68 0,122" fill={lightMode ? '#F8FAFC' : pal.rayFill} />
      </g>
      <path d={`M 0 ${hillTop} Q 72 ${hillTop - 7} 145 ${hillTop - 1} T 240 ${hillTop - 4} L 240 230 L 0 230 Z`} fill={lightMode ? '#F1F5F9' : pal.hillBack} />
      <path d={`M 0 ${hillTop + 10} Q 110 ${hillTop + 5} 240 ${hillTop + 9} L 240 230 L 0 230 Z`} fill={lightMode ? '#E2E8F0' : pal.hillFront} />
      {children}
      {tipBar && (
        <g transform="translate(10, 198)">
          <rect x="1.5" y="1.5" width="220" height="23" rx="4" fill={lightMode ? '#CBD5E1' : INK} />
          <rect x="0" y="0" width="220" height="23" rx="4" fill="#FFFFFF" stroke={bwMode ? INK : pal.barStroke} strokeWidth="2" />
          <text x="110" y="15.5" textAnchor="middle" className="font-game" fontSize="9.8" fill={bwMode ? INK : pal.barText}>
            {tipBar}
          </text>
        </g>
      )}
    </svg>
  );
};

/* Clean isometric cube for 쌓기나무 */
const IsoCube: React.FC<{ x: number; y: number; s?: number; fillTop?: string; fillLeft?: string; fillRight?: string; bwMode?: boolean }> = ({
  x,
  y,
  s = 16,
  fillTop = '#FEF08A',
  fillLeft = '#FACC15',
  fillRight = '#EAB308',
  bwMode = false,
}) => {
  const dx = s;
  const dy = s * 0.55;
  const h = s * 0.95;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <polygon points={`0,${-dy} ${dx},0 0,${dy} ${-dx},0`} fill={bwMode ? '#FFFFFF' : fillTop} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <polygon points={`${-dx},0 0,${dy} 0,${dy + h} ${-dx},${h}`} fill={bwMode ? '#E2E8F0' : fillLeft} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <polygon points={`0,${dy} ${dx},0 ${dx},${h} 0,${dy + h}`} fill={bwMode ? '#CBD5E1' : fillRight} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
    </g>
  );
};

export const Fig2_1ComicScene: React.FC<Fig2_1ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const isBw = inkMode === 'bw_worksheet';
  const softBg = (c: string) => (isInkSaving ? '#FFFFFF' : c);
  const shadowInk = isInkSaving ? '#CBD5E1' : INK;

  switch (sceneType) {
    /* 00: 도감 설명서 */
    case 'fig2_1_guide': {
      const legend = [
        { color: '#2563EB', tag: '기본', rank: '★ N', desc: '원 · 사각형 · 오각/육각형 (3장)' },
        { color: '#059669', tag: '필살', rank: '★★ R', desc: '칠교판 · 쌓기나무 · 위치 · 모눈 (4장)' },
        { color: '#D97706', tag: '핵심', rank: '★★★ SR', desc: '삼각형 · 변 vs 꼭짓점 (2장)' },
        { color: '#EA580C', tag: '함정', rank: '★★★ SR', desc: '굽은 변 · 오목 사각 · 숨은 블록 (3장)' },
        { color: '#0F172A', tag: '보스·칭찬', rank: '★★★★ SSR', desc: '오각 방패 & 블록 · 도형 정복 (2장)' },
      ];
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F8FAFC')} />
          <g transform="translate(36, 42)">
            <Stickman x={0} y={0} scale={0.72} pose="sunglasses" armL={[-16, 12]} armR={[19, -2]} />
            <polygon points="28,-14 18,-6 22,6 34,6 38,-6" fill={isBw ? '#E2E8F0' : '#A7F3D0'} stroke={INK} strokeWidth="1.8" />
          </g>
          <text x="150" y="25" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>
            2-1 여러 가지 도형 도감!
          </text>
          <text x="150" y="44" textAnchor="middle" className="font-game" fontSize="10" fill={isBw ? INK : '#2563EB'}>
            변 · 꼭짓점부터 쌓기나무까지!
          </text>

          <rect x="13" y="64" width="216" height="26" rx="2" fill={shadowInk} />
          <rect x="11" y="62" width="216" height="26" rx="2" fill={isInkSaving ? '#FFFFFF' : '#FEF08A'} stroke={INK} strokeWidth="2" />
          <text x="119" y="79" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            목표: 원~육각형·쌓기나무 15장 수집!
          </text>

          {legend.map((row, idx) => {
            const y = 94 + idx * 24;
            return (
              <g key={row.tag} transform={`translate(11, ${y})`}>
                <rect x="1.5" y="1.5" width="216" height="20" rx="2" fill={shadowInk} />
                <rect x="0" y="0" width="216" height="20" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
                <rect x="3" y="3" width="44" height="14" rx="2" fill={isBw ? '#E2E8F0' : row.color} />
                <text x="25" y="13" textAnchor="middle" className="font-game" fontSize="7.6" fill={isBw ? INK : '#FFFFFF'}>
                  {row.tag}
                </text>
                <text x="53" y="13" className="font-game" fontSize="7.6" fill={isBw ? INK : row.color}>
                  {row.rank}
                </text>
                <text x="95" y="13" className="font-body font-bold" fontSize="8.3" fill={INK}>
                  {row.desc}
                </text>
              </g>
            );
          })}
          <text x="120" y="222" textAnchor="middle" className="font-game" fontSize="9.2" fill={isBw ? INK : '#475569'}>
            숨은 1층 블록만 안 빼먹으면 100점!
          </text>
        </svg>
      );
    }

    /* 01: 원 */
    case 'fig2_1_circle': {
      return (
        <OpenStage inkMode={inkMode} tone="blue" tipBar="원: 어느 쪽에서 봐도 둥글고, 변·꼭짓점이 0개!" hillTop={178}>
          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="14.5" fill={isBw ? INK : '#1D4ED8'}>
            어디서 봐도 똑같이 둥근 ‘원’!
          </text>
          <circle cx="144" cy="96" r="40" fill={isBw ? '#FFFFFF' : '#DBEAFE'} stroke={isBw ? INK : '#2563EB'} strokeWidth="4" />
          <text x="144" y="92" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
            변 0개
          </text>
          <text x="144" y="112" textAnchor="middle" className="font-game" fontSize="14" fill={isBw ? INK : '#2563EB'}>
            꼭짓점 0개
          </text>
          <Stickman x={54} y={132} scale={0.78} pose="happy" armL={[-14, 12]} armR={[24, -4]} />
        </OpenStage>
      );
    }

    /* 02: 삼각형 */
    case 'fig2_1_triangle': {
      return (
        <OpenStage inkMode={inkMode} tone="gold" tipBar="삼각형: 곧은 변 3개, 뾰족한 꼭짓점 3개!" hillTop={178}>
          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>
            변 3개 · 꼭짓점 3개 = 삼각형!
          </text>
          <g transform="translate(142, 98)">
            <polygon points="0,-44 -48,34 48,34" fill={isBw ? '#FFFFFF' : '#FEF08A'} stroke={isBw ? INK : '#D97706'} strokeWidth="4" strokeLinejoin="round" />
            {[
              [0, -44],
              [-48, 34],
              [48, 34],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="5.5" fill={isBw ? INK : '#DC2626'} stroke="#FFFFFF" strokeWidth="1.4" />
            ))}
            <text x="0" y="16" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
              변 3 · 점 3
            </text>
          </g>
          <Stickman x={48} y={132} scale={0.78} pose="sunglasses" armL={[-14, 12]} armR={[24, -14]} />
        </OpenStage>
      );
    }

    /* 03: 사각형 */
    case 'fig2_1_quadrilateral': {
      return (
        <OpenStage inkMode={inkMode} tone="blue" tipBar="사각형: 곧은 변 4개 · 꼭짓점 4개로 둘러싸인 도형!" hillTop={178}>
          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>
            변 4개 · 꼭짓점 4개 = 사각형!
          </text>
          {/* Irregular trapezoid/quadrilateral to prove any 4 straight sides = 사각형! */}
          <g transform="translate(144, 96)">
            <polygon points="-36,-32 42,-20 48,34 -48,26" fill={isBw ? '#FFFFFF' : '#DBEAFE'} stroke={isBw ? INK : '#2563EB'} strokeWidth="4" strokeLinejoin="round" />
            {[
              [-36, -32],
              [42, -20],
              [48, 34],
              [-48, 26],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="5.2" fill={isBw ? INK : '#EA580C'} stroke="#FFFFFF" strokeWidth="1.4" />
            ))}
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>
              변 4 · 점 4
            </text>
          </g>
          <Stickman x={48} y={132} scale={0.78} pose="headband" armL={[-14, 12]} armR={[24, -14]} />
        </OpenStage>
      );
    }

    /* 04: 오각형과 육각형 */
    case 'fig2_1_pentagon_hexagon': {
      return (
        <OpenStage inkMode={inkMode} tone="blue" tipBar="변·꼭짓점 5개 = 오각형! 6개 = 육각형!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            변 개수로 이름 붙이기!
          </text>
          {/* Pentagon */}
          <g transform="translate(64, 80)">
            <polygon points="0,-32 -30,-8 -19,28 19,28 30,-8" fill={isBw ? '#FFFFFF' : '#A7F3D0'} stroke={isBw ? INK : '#059669'} strokeWidth="3.2" strokeLinejoin="round" />
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
              5
            </text>
            <text x="0" y="48" textAnchor="middle" className="font-game" fontSize="14" fill={isBw ? INK : '#059669'}>
              오각형
            </text>
          </g>
          {/* Hexagon */}
          <g transform="translate(174, 80)">
            <polygon points="0,-32 -28,-16 -28,16 0,32 28,16 28,-16" fill={isBw ? '#FFFFFF' : '#FED7AA'} stroke={isBw ? INK : '#EA580C'} strokeWidth="3.2" strokeLinejoin="round" />
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
              6
            </text>
            <text x="0" y="48" textAnchor="middle" className="font-game" fontSize="14" fill={isBw ? INK : '#EA580C'}>
              육각형
            </text>
          </g>
          <Stickman x={120} y={138} scale={0.72} pose="sunglasses" armL={[-18, -6]} armR={[18, -6]} />
        </OpenStage>
      );
    }

    /* 05: 변과 꼭짓점 구별 */
    case 'fig2_1_side_vs_vertex': {
      return (
        <OpenStage inkMode={inkMode} tone="gold" tipBar="곧은 선분 = ‘변’! 두 변이 만난 뾰족한 점 = ‘꼭짓점’!" hillTop={178}>
          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            변과 꼭짓점, 헷갈리지 마!
          </text>
          <g transform="translate(134, 96)">
            <rect x="-42" y="-32" width="84" height="64" fill={isBw ? '#FFFFFF' : '#FEF9C3'} stroke={INK} strokeWidth="3.5" />
            {/* Highlight top side */}
            <line x1="-42" y1="-32" x2="42" y2="-32" stroke={isBw ? INK : '#2563EB'} strokeWidth="5.5" />
            <text x="0" y="-42" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#2563EB'}>
              곧은 선 = 변!
            </text>
            {/* Highlight right-bottom vertex */}
            <circle cx="42" cy="32" r="7.5" fill={isBw ? INK : '#DC2626'} stroke="#FFFFFF" strokeWidth="1.6" />
            <text x="42" y="54" textAnchor="middle" className="font-game" fontSize="13" fill={isBw ? INK : '#DC2626'}>
              뾰족 점 = 꼭짓점!
            </text>
          </g>
          <Stickman x={46} y={132} scale={0.78} pose="headband" armL={[-12, 16]} armR={[24, -18]} />
        </OpenStage>
      );
    }

    /* 06: 굽은 선/끊긴 선 가짜 도형 함정 */
    case 'fig2_1_open_or_curved_trap': {
      return (
        <OpenStage inkMode={inkMode} tone="hazard" tipBar="선이 휘거나 끊겨 있으면 삼각형·사각형 아니야!" hillTop={178}>
          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#DC2626'}>
            이건 삼각형·사각형이 아냐!
          </text>
          {/* Curved bottom side */}
          <g transform="translate(62, 78)">
            <path d="M 0 -26 L -28 20 Q 0 36 28 20 Z" fill="none" stroke={isBw ? INK : '#DC2626'} strokeWidth="3.2" strokeLinejoin="round" />
            <text x="0" y="48" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : '#DC2626'}>
              굽은 선 땡! ❌
            </text>
          </g>
          {/* Open quadrilateral */}
          <g transform="translate(178, 78)">
            <polyline points="-26,-22 26,-22 26,22 -14,22" fill="none" stroke={isBw ? INK : '#DC2626'} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
            <text x="0" y="48" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : '#DC2626'}>
              열려서 땡! ❌
            </text>
          </g>
          <Stickman x={120} y={136} scale={0.76} pose="panic" sweat armL={[-16, -6]} armR={[16, -6]} />
        </OpenStage>
      );
    }

    /* 07: 오목 사각형 함정 */
    case 'fig2_1_concave_quad_trap': {
      return (
        <OpenStage inkMode={inkMode} tone="hazard" tipBar="안쪽으로 쏙 들어가도 곧은 변 4개면 당당한 사각형!" hillTop={178}>
          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#EA580C'}>
            부메랑처럼 생겨도 사각형?!
          </text>
          <g transform="translate(142, 92)">
            <polygon points="0,-38 44,30 0,6 -44,30" fill={isBw ? '#FFFFFF' : '#FFEDD5'} stroke={isBw ? INK : '#EA580C'} strokeWidth="3.6" strokeLinejoin="round" />
            {[
              [0, -38],
              [44, 30],
              [0, 6],
              [-44, 30],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="4.8" fill={isBw ? INK : '#DC2626'} stroke="#FFFFFF" strokeWidth="1.2" />
            ))}
            <text x="0" y="54" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#059669'}>
              변 4개 · 점 4개 = 사각형 O!
            </text>
          </g>
          <Stickman x={50} y={132} scale={0.76} pose="crying" armL={[-14, 14]} armR={[24, -10]} />
        </OpenStage>
      );
    }

    /* 08: 칠교판 */
    case 'fig2_1_tangram_pieces': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="칠교판 7조각(△5 + □2)을 돌려 맞추면 새 도형!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            칠교판 7조각 변신 마술!
          </text>
          {/* Tangram square divided cleanly */}
          <g transform="translate(46, 54)">
            <rect x="0" y="0" width="76" height="76" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <polygon points="0,0 76,0 38,38" fill={isBw ? '#E2E8F0' : '#FCA5A5'} stroke={INK} strokeWidth="1.8" />
            <polygon points="0,0 38,38 0,76" fill={isBw ? '#F1F5F9' : '#93C5FD'} stroke={INK} strokeWidth="1.8" />
            <polygon points="76,0 76,38 57,19" fill={isBw ? '#CBD5E1' : '#FDE047'} stroke={INK} strokeWidth="1.8" />
            <polygon points="57,19 76,38 57,57 38,38" fill={isBw ? '#FFFFFF' : '#6EE7B7'} stroke={INK} strokeWidth="1.8" />
            <polygon points="38,38 57,57 19,57" fill={isBw ? '#E2E8F0' : '#C4B5FD'} stroke={INK} strokeWidth="1.8" />
            <polygon points="0,76 19,57 57,57 38,76" fill={isBw ? '#CBD5E1' : '#FDBA74'} stroke={INK} strokeWidth="1.8" />
            <polygon points="76,38 76,76 38,76" fill={isBw ? '#F1F5F9' : '#F9A8D4'} stroke={INK} strokeWidth="1.8" />
          </g>

          <Stickman x={174} y={128} scale={0.76} pose="happy" armL={[-20, -10]} armR={[14, 14]} />
          <text x="174" y="68" textAnchor="middle" className="font-game" fontSize="15" fill={isBw ? INK : '#059669'}>
            △ 5개
          </text>
          <text x="174" y="92" textAnchor="middle" className="font-game" fontSize="15" fill={isBw ? INK : '#2563EB'}>
            □ 2개
          </text>
        </OpenStage>
      );
    }

    /* 09: 똑같은 쌓기나무로 다른 모양 */
    case 'fig2_1_blocks_build': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="쌓기나무 4개로 ㄱ자 · 계단 · 기둥 여러 모양!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            똑같은 4개로 다른 모양 변신!
          </text>
          {/* Shape A: L-shape of 4 cubes */}
          <g transform="translate(56, 86)">
            <IsoCube x={0} y={-14} s={12} bwMode={isBw} />
            <IsoCube x={0} y={0} s={12} bwMode={isBw} />
            <IsoCube x={12} y={7} s={12} bwMode={isBw} />
            <IsoCube x={24} y={14} s={12} bwMode={isBw} />
            <text x="8" y="42" textAnchor="middle" className="font-game" fontSize="12" fill={isBw ? INK : '#059669'}>
              4개 ㄴ자
            </text>
          </g>
          {/* Shape B: Tower of 4 cubes */}
          <g transform="translate(174, 98)">
            <IsoCube x={0} y={-36} s={12} bwMode={isBw} />
            <IsoCube x={0} y={-24} s={12} bwMode={isBw} />
            <IsoCube x={0} y={-12} s={12} bwMode={isBw} />
            <IsoCube x={0} y={0} s={12} bwMode={isBw} />
            <text x="0" y="30" textAnchor="middle" className="font-game" fontSize="12" fill={isBw ? INK : '#2563EB'}>
              4개 기둥
            </text>
          </g>
          <Stickman x={118} y={134} scale={0.76} pose="sunglasses" armL={[-18, -6]} armR={[18, -6]} />
        </OpenStage>
      );
    }

    /* 10: 숨은 쌓기나무 함정 */
    case 'fig2_1_blocks_count_hidden': {
      return (
        <OpenStage inkMode={inkMode} tone="hazard" tipBar="눈에 보이는 3개 + 2층 아래 숨은 1개 = 총 4개!" hillTop={178}>
          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#DC2626'}>
            보이는 것만 세면 함정! 몇 개?
          </text>
          {/* 3-base + 1 on top back cube */}
          <g transform="translate(152, 92)">
            {/* Hidden back column indicator */}
            <IsoCube x={0} y={0} s={15} fillTop="#FCA5A5" fillLeft="#EF4444" fillRight="#DC2626" bwMode={isBw} />
            <IsoCube x={0} y={-14} s={15} bwMode={isBw} />
            <IsoCube x={-15} y={8} s={15} bwMode={isBw} />
            <IsoCube x={15} y={8} s={15} bwMode={isBw} />
            <text x="0" y="42" textAnchor="middle" className="font-game" fontSize="13" fill={isBw ? INK : '#DC2626'}>
              숨은 1층 + 보이는 3 = 4개!
            </text>
          </g>

          <Stickman x={64} y={132} scale={0.78} pose="panic" sweat armL={[-14, 10]} armR={[24, -12]} />
        </OpenStage>
      );
    }

    /* 11: 위치 말로 설명하기 */
    case 'fig2_1_blocks_describe': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="기준 블록 정하고 위 · 아래 · 앞 · 뒤 · 왼 · 오른!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            말로만 듣고 똑같이 쌓기!
          </text>
          <g transform="translate(148, 96)">
            <IsoCube x={0} y={0} s={16} fillTop="#93C5FD" fillLeft="#60A5FA" fillRight="#3B82F6" bwMode={isBw} />
            <IsoCube x={0} y={-15} s={16} bwMode={isBw} />
            <IsoCube x={16} y={9} s={16} bwMode={isBw} />
            <text x="-28" y="-12" className="font-game" fontSize="12.5" fill={isBw ? INK : '#EA580C'}>
              위 ↑
            </text>
            <text x="34" y="22" className="font-game" fontSize="12.5" fill={isBw ? INK : '#059669'}>
              오른쪽 →
            </text>
          </g>
          <Stickman x={54} y={132} scale={0.78} pose="sunglasses" armL={[-14, 12]} armR={[22, -10]} />
        </OpenStage>
      );
    }

    /* 12: 모눈종이 그리기 */
    case 'fig2_1_grid_draw': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="꼭짓점 먼저 콕콕 찍고 자 대고 곧은 변 잇기!" hillTop={180}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            모눈종이에 도형 반듯하게!
          </text>
          {/* Mini clean grid */}
          <g transform="translate(32, 38)">
            <rect x="0" y="0" width="120" height="96" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
            {[1, 2, 3, 4].map((c) => (
              <line key={`v-${c}`} x1={c * 24} y1="0" x2={c * 24} y2="96" stroke="#CBD5E1" strokeWidth="1" />
            ))}
            {[1, 2, 3].map((r) => (
              <line key={`h-${r}`} x1="0" y1={r * 24} x2="120" y2={r * 24} stroke="#CBD5E1" strokeWidth="1" />
            ))}
            {/* Pentagon drawn cleanly */}
            <polygon points="48,24 96,24 96,72 24,72 24,48" fill={isBw ? 'none' : '#D1FAE5'} stroke={isBw ? INK : '#059669'} strokeWidth="2.8" />
            {[
              [48, 24],
              [96, 24],
              [96, 72],
              [24, 72],
              [24, 48],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="3.6" fill={isBw ? INK : '#DC2626'} />
            ))}
          </g>
          <Stickman x={196} y={128} scale={0.76} pose="headband" armL={[-22, -12]} armR={[10, 14]} />
        </OpenStage>
      );
    }

    /* 13: 최종 보스 */
    case 'fig2_1_boss': {
      return (
        <OpenStage inkMode={inkMode} tone="hazard" tipBar="변 5개 = 오각형! 숨은 블록 포함 쌓기나무 = 5개!" hillTop={178}>
          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#DC2626'}>
            보스 미션: 오각 방패 & 블록!
          </text>
          <text x="24" y="52" className="font-game" fontSize="12" fill={INK}>
            ① 변 5개 도형 = 오각형!
          </text>
          <text x="24" y="72" className="font-game" fontSize="12" fill={isBw ? INK : '#2563EB'}>
            ② 숨은 1층까지 총 몇 개?
          </text>

          {/* 5-cube tower + base stack */}
          <g transform="translate(174, 128)">
            <IsoCube x={0} y={-20} s={14} bwMode={isBw} />
            <IsoCube x={0} y={-7} s={14} bwMode={isBw} />
            <IsoCube x={-14} y={8} s={14} bwMode={isBw} />
            <IsoCube x={14} y={8} s={14} bwMode={isBw} />
            <text x="0" y="38" textAnchor="middle" className="font-game" fontSize="16" fill={isBw ? INK : '#DC2626'}>
              정답: 5개!
            </text>
          </g>

          <HeroJMan variant="karate_kick" x={66} y={136} scale={0.85} bwMode={isBw} />
        </OpenStage>
      );
    }

    /* 14: 칭찬 카드 */
    case 'fig2_1_praise':
    default: {
      return (
        <OpenStage inkMode={inkMode} tone="gold" tipBar="원~육각형 · 칠교판 · 쌓기나무까지 100점 정복!" hillTop={178}>
          <text x="120" y="25" textAnchor="middle" className="font-game" fontSize="15.5" fill={isBw ? INK : '#B45309'}>
            2-1 여러 가지 도형 완전 정복!
          </text>
          <HeroJMan variant="super_stand" x={84} y={132} scale={0.92} bwMode={isBw} />
          <g transform="translate(170, 96)">
            <polygon points="0,-24 -22,-8 -14,18 14,18 22,-8" fill={isBw ? '#FFFFFF' : '#FDE047'} stroke={INK} strokeWidth="2.4" />
            <text x="0" y="3" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
              ★
            </text>
          </g>
          <text x="170" y="142" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>
            도형 건축가!
          </text>
        </OpenStage>
      );
    }
  }
};
