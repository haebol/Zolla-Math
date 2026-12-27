import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';
import { HeroJMan } from './HeroJManVariants';

interface Sort2_1ComicSceneProps {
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

type StageTone = 'blue' | 'emerald' | 'gold' | 'hazard' | 'violet';

const STAGE_PALETTE: Record<
  StageTone,
  { skyBg: string; rayFill: string; hillBack: string; hillFront: string; barStroke: string; barText: string }
> = {
  blue: { skyBg: '#EFF6FF', rayFill: '#DBEAFE', hillBack: '#BFDBFE', hillFront: '#93C5FD', barStroke: '#2563EB', barText: '#1E40AF' },
  emerald: { skyBg: '#ECFDF5', rayFill: '#D1FAE5', hillBack: '#A7F3D0', hillFront: '#6EE7B7', barStroke: '#059669', barText: '#065F46' },
  gold: { skyBg: '#FEFCE8', rayFill: '#FEF08A', hillBack: '#FDE68A', hillFront: '#FCD34D', barStroke: '#D97706', barText: '#92400E' },
  hazard: { skyBg: '#FFF7ED', rayFill: '#FFEDD5', hillBack: '#FED7AA', hillFront: '#FDBA74', barStroke: '#EA580C', barText: '#9A3412' },
  violet: { skyBg: '#F5F3FF', rayFill: '#EDE9FE', hillBack: '#DDD6FE', hillFront: '#C4B5FD', barStroke: '#7C3AED', barText: '#5B21B6' },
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

export const Sort2_1ComicScene: React.FC<Sort2_1ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const isBw = inkMode === 'bw_worksheet';
  const softBg = (c: string) => (isInkSaving ? '#FFFFFF' : c);
  const shadowInk = isInkSaving ? '#CBD5E1' : INK;

  switch (sceneType) {
    /* 00: 도감 설명서 */
    case 'sort2_1_guide': {
      const legend = [
        { color: '#2563EB', tag: '기본', rank: '★ N', desc: '색깔 · 모양 · 크기 기준 분류 (3장)' },
        { color: '#059669', tag: '필살', rank: '★★ R', desc: '체크 세기 · 표 · 많고적음 · 2기준 (4장)' },
        { color: '#D97706', tag: '핵심·도전', rank: '★★★ SR', desc: '분류의 뜻 · 기준 추론하기 (2장)' },
        { color: '#EA580C', tag: '함정', rank: '★★★ SR', desc: '주관적 기준 · 합계 검산 실수 (2장)' },
        { color: '#0F172A', tag: '보스·칭찬', rank: '★★★★ SSR', desc: '사라진 과일 검산 · 분류 왕 (2장)' },
      ];
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F8FAFC')} />
          <g transform="translate(36, 42)">
            <Stickman x={0} y={0} scale={0.72} pose="sunglasses" armL={[-16, 12]} armR={[20, -4]} />
            <circle cx="26" cy="-10" r="6" fill={isBw ? '#E2E8F0' : '#EF4444'} stroke={INK} strokeWidth="1.6" />
            <rect x="20" y="0" width="12" height="12" fill={isBw ? '#FFFFFF' : '#3B82F6'} stroke={INK} strokeWidth="1.6" />
          </g>
          <text x="152" y="25" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>
            2-1 분류하기 도감!
          </text>
          <text x="152" y="44" textAnchor="middle" className="font-game" fontSize="10" fill={isBw ? INK : '#7C3AED'}>
            기준 세우고 깔끔하게 정리하자!
          </text>

          <rect x="13" y="64" width="216" height="26" rx="2" fill={shadowInk} />
          <rect x="11" y="62" width="216" height="26" rx="2" fill={isInkSaving ? '#FFFFFF' : '#FEF08A'} stroke={INK} strokeWidth="2" />
          <text x="119" y="79" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            목표: 기준·표·합계 검산 14장 수집!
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
            합계 = 처음 전체 개수 검산 필수!
          </text>
        </svg>
      );
    }

    /* 01: 분류하기의 뜻 */
    case 'sort2_1_meaning': {
      return (
        <OpenStage inkMode={inkMode} tone="gold" tipBar="정한 기준대로 같은 것끼리 모으기 = 분류하기!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
            뒤섞인 물건, 기준대로 착착!
          </text>
          {/* Mixed left */}
          <circle cx="38" cy="60" r="8" fill={isBw ? '#CBD5E1' : '#EF4444'} stroke={INK} strokeWidth="1.8" />
          <rect x="52" y="54" width="14" height="14" fill={isBw ? '#FFFFFF' : '#3B82F6'} stroke={INK} strokeWidth="1.8" />
          <polygon points="48,96 38,80 58,80" fill={isBw ? '#CBD5E1' : '#EF4444'} stroke={INK} strokeWidth="1.8" />

          {/* Big arrow */}
          <path d="M 80 74 L 112 74" stroke={isBw ? INK : '#D97706'} strokeWidth="3.2" strokeLinecap="round" />
          <polygon points="118,74 109,68 109,80" fill={isBw ? INK : '#D97706'} />

          {/* Sorted two circles */}
          <ellipse cx="152" cy="74" rx="22" ry="26" fill={isBw ? '#F1F5F9' : '#FEE2E2'} stroke={isBw ? INK : '#DC2626'} strokeWidth="2" strokeDasharray="3 2" />
          <circle cx="152" cy="62" r="7.5" fill={isBw ? '#CBD5E1' : '#EF4444'} stroke={INK} strokeWidth="1.6" />
          <polygon points="152,92 143,78 161,78" fill={isBw ? '#CBD5E1' : '#EF4444'} stroke={INK} strokeWidth="1.6" />

          <ellipse cx="204" cy="74" rx="20" ry="26" fill={isBw ? '#F1F5F9' : '#DBEAFE'} stroke={isBw ? INK : '#2563EB'} strokeWidth="2" strokeDasharray="3 2" />
          <rect x="197" y="66" width="14" height="14" fill={isBw ? '#FFFFFF' : '#3B82F6'} stroke={INK} strokeWidth="1.6" />

          <Stickman x={64} y={136} scale={0.76} pose="happy" armL={[-16, 4]} armR={[24, -14]} />
          <text x="158" y="152" textAnchor="middle" className="font-game" fontSize="14.5" fill={isBw ? INK : '#92400E'}>
            정리하니 한눈에 쏙!
          </text>
        </OpenStage>
      );
    }

    /* 02: 주관적 기준 함정 */
    case 'sort2_1_bad_criteria_trap': {
      return (
        <OpenStage inkMode={inkMode} tone="hazard" tipBar="“예쁜·맛있는” ❌ → 색·모양·크기처럼 분명한 기준 O!" hillTop={178}>
          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#DC2626'}>
            분류 기준으로 쓰면 안 되는 말!
          </text>
          <text x="64" y="68" textAnchor="middle" className="font-game" fontSize="17" fill={isBw ? INK : '#DC2626'}>
            “예쁜 것” ❌
          </text>
          <text x="64" y="92" textAnchor="middle" className="font-game" fontSize="15" fill={isBw ? INK : '#DC2626'}>
            “맛있는 것” ❌
          </text>

          <text x="176" y="68" textAnchor="middle" className="font-game" fontSize="17" fill={isBw ? INK : '#059669'}>
            “색깔” O!
          </text>
          <text x="176" y="92" textAnchor="middle" className="font-game" fontSize="17" fill={isBw ? INK : '#059669'}>
            “모양·크기” O!
          </text>

          <Stickman x={120} y={136} scale={0.78} pose="panic" sweat armL={[-18, -6]} armR={[18, -6]} />
          <text x="120" y="176" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
            누가 나누어도 똑같이 나와야 해!
          </text>
        </OpenStage>
      );
    }

    /* 03: 색깔별 분류 */
    case 'sort2_1_by_color': {
      return (
        <OpenStage inkMode={inkMode} tone="blue" tipBar="색깔 기준 → 모양 무시하고 빨강 4개 · 파랑 3개!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            기준 ①: 색깔로 모여라!
          </text>
          {/* Red group */}
          <g transform="translate(64, 78)">
            <ellipse cx="0" cy="0" rx="40" ry="32" fill={isBw ? '#F1F5F9' : '#FEE2E2'} stroke={isBw ? INK : '#DC2626'} strokeWidth="2.2" strokeDasharray="4 2" />
            <circle cx="-16" cy="-10" r="8" fill={isBw ? '#CBD5E1' : '#EF4444'} stroke={INK} strokeWidth="1.6" />
            <rect x="6" y="-18" width="15" height="15" fill={isBw ? '#CBD5E1' : '#EF4444'} stroke={INK} strokeWidth="1.6" />
            <polygon points="-14,18 -24,3 -4,3" fill={isBw ? '#CBD5E1' : '#EF4444'} stroke={INK} strokeWidth="1.6" />
            <circle cx="14" cy="12" r="8" fill={isBw ? '#CBD5E1' : '#EF4444'} stroke={INK} strokeWidth="1.6" />
            <text x="0" y="48" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#DC2626'}>
              빨강 4개
            </text>
          </g>
          {/* Blue group */}
          <g transform="translate(174, 78)">
            <ellipse cx="0" cy="0" rx="38" ry="32" fill={isBw ? '#FFFFFF' : '#DBEAFE'} stroke={isBw ? INK : '#2563EB'} strokeWidth="2.2" strokeDasharray="4 2" />
            <rect x="-20" y="-16" width="15" height="15" fill={isBw ? '#FFFFFF' : '#3B82F6'} stroke={INK} strokeWidth="1.6" />
            <circle cx="12" cy="-8" r="8" fill={isBw ? '#FFFFFF' : '#3B82F6'} stroke={INK} strokeWidth="1.6" />
            <polygon points="0,18 -10,3 10,3" fill={isBw ? '#FFFFFF' : '#3B82F6'} stroke={INK} strokeWidth="1.6" />
            <text x="0" y="48" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#2563EB'}>
              파랑 3개
            </text>
          </g>
          <Stickman x={120} y={138} scale={0.7} pose="sunglasses" armL={[-20, -4]} armR={[20, -4]} />
        </OpenStage>
      );
    }

    /* 04: 모양별 분류 */
    case 'sort2_1_by_shape': {
      return (
        <OpenStage inkMode={inkMode} tone="blue" tipBar="모양 기준 → 색깔 무시하고 □ 2개 · △ 2개 · ○ 3개!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            기준 ②: 모양으로 모여라!
          </text>
          <g transform="translate(46, 74)">
            <rect x="-12" y="-22" width="14" height="14" fill={isBw ? '#CBD5E1' : '#EF4444'} stroke={INK} strokeWidth="1.6" />
            <rect x="-12" y="2" width="14" height="14" fill={isBw ? '#FFFFFF' : '#3B82F6'} stroke={INK} strokeWidth="1.6" />
            <text x="-5" y="36" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>
              □ 2개
            </text>
          </g>
          <g transform="translate(118, 74)">
            <polygon points="0,-24 -10,-8 10,-8" fill={isBw ? '#CBD5E1' : '#EF4444'} stroke={INK} strokeWidth="1.6" />
            <polygon points="0,0 -10,16 10,16" fill={isBw ? '#FFFFFF' : '#3B82F6'} stroke={INK} strokeWidth="1.6" />
            <text x="0" y="36" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>
              △ 2개
            </text>
          </g>
          <g transform="translate(190, 74)">
            <circle cx="-10" cy="-14" r="7" fill={isBw ? '#CBD5E1' : '#EF4444'} stroke={INK} strokeWidth="1.6" />
            <circle cx="10" cy="-14" r="7" fill={isBw ? '#CBD5E1' : '#EF4444'} stroke={INK} strokeWidth="1.6" />
            <circle cx="0" cy="6" r="7" fill={isBw ? '#FFFFFF' : '#3B82F6'} stroke={INK} strokeWidth="1.6" />
            <text x="0" y="36" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>
              ○ 3개
            </text>
          </g>
          <Stickman x={120} y={138} scale={0.72} pose="happy" armL={[-18, -6]} armR={[18, -6]} />
        </OpenStage>
      );
    }

    /* 05: 크기별 분류 */
    case 'sort2_1_by_size': {
      return (
        <OpenStage inkMode={inkMode} tone="blue" tipBar="크기 기준 → 큰 것 2개 · 작은 것 4개!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            기준 ③: 큰 것 vs 작은 것!
          </text>
          <g transform="translate(64, 76)">
            <circle cx="-16" cy="0" r="14" fill={isBw ? '#E2E8F0' : '#93C5FD'} stroke={INK} strokeWidth="2.2" />
            <circle cx="16" cy="0" r="14" fill={isBw ? '#CBD5E1' : '#FCA5A5'} stroke={INK} strokeWidth="2.2" />
            <text x="0" y="38" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#1D4ED8'}>
              큰 것 2개
            </text>
          </g>
          <g transform="translate(174, 76)">
            {[
              [-14, -8],
              [10, -8],
              [-14, 12],
              [10, 12],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="6.5" fill={isBw ? '#FFFFFF' : '#FDE047'} stroke={INK} strokeWidth="1.8" />
            ))}
            <text x="-2" y="38" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#D97706'}>
              작은 것 4개
            </text>
          </g>
          <Stickman x={120} y={138} scale={0.72} pose="sunglasses" armL={[-18, -6]} armR={[18, -6]} />
        </OpenStage>
      );
    }

    /* 06: 체크하며 세기 */
    case 'sort2_1_check_mark_count': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="그림마다 ✓ 체크하며 세면 빼먹기·중복 실수 제로!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            빗금·체크(✓)로 완벽 카운팅!
          </text>
          {/* 5 balls with red check slashes */}
          {[0, 1, 2, 3, 4].map((i) => {
            const cx = 46 + i * 36;
            return (
              <g key={i} transform={`translate(${cx}, 68)`}>
                <circle cx="0" cy="0" r="12" fill={isBw ? '#FFFFFF' : '#A7F3D0'} stroke={INK} strokeWidth="2" />
                <line x1="-10" y1="10" x2="10" y2="-10" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.8" strokeLinecap="round" />
                <text x="0" y="28" textAnchor="middle" className="font-game" fontSize="12" fill={isBw ? INK : '#059669'}>
                  {i + 1}
                </text>
              </g>
            );
          })}
          <Stickman x={64} y={138} scale={0.76} pose="headband" armL={[-14, 12]} armR={[24, -14]} />
          <text x="158" y="150" textAnchor="middle" className="font-game" fontSize="18" fill={isBw ? INK : '#059669'}>
            중복·누락 0번!
          </text>
        </OpenStage>
      );
    }

    /* 07: 합계 검산 함정 */
    case 'sort2_1_missing_sum_trap': {
      return (
        <OpenStage inkMode={inkMode} tone="hazard" tipBar="전체 10개인데 4+5=9개 → 1개 실종! 합계 검산!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#DC2626'}>
            어?! 합계가 안 맞아! 경보!
          </text>
          <text x="120" y="64" textAnchor="middle" className="font-game" fontSize="22" fill={INK}>
            처음 전체: <tspan fill={isBw ? INK : '#2563EB'}>10개</tspan>
          </text>
          <text x="120" y="96" textAnchor="middle" className="font-game" fontSize="24" fill={isBw ? INK : '#DC2626'}>
            4 + 5 = 9개? ❌
          </text>
          <Stickman x={66} y={138} scale={0.76} pose="crying" armL={[-16, -4]} armR={[20, -10]} />
          <text x="160" y="150" textAnchor="middle" className="font-game" fontSize="16" fill={isBw ? INK : '#059669'}>
            숨은 1개 찾아!
          </text>
        </OpenStage>
      );
    }

    /* 08: 표로 정리하기 */
    case 'sort2_1_make_table': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="표에는 종류 · 개수 · 합계 3가지를 깔끔하게!" hillTop={182}>
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            분류 결과를 표로 한눈에!
          </text>
          {/* Clean simple table */}
          <g transform="translate(22, 42)">
            <rect x="0" y="0" width="196" height="62" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
            <line x1="0" y1="30" x2="196" y2="30" stroke={INK} strokeWidth="1.8" />
            <line x1="50" y1="0" x2="50" y2="62" stroke={INK} strokeWidth="1.6" />
            <line x1="98" y1="0" x2="98" y2="62" stroke={INK} strokeWidth="1.6" />
            <line x1="146" y1="0" x2="146" y2="62" stroke={INK} strokeWidth="1.6" />

            <text x="25" y="20" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
              종류
            </text>
            <text x="74" y="20" textAnchor="middle" className="font-game" fontSize="12" fill={isBw ? INK : '#DC2626'}>
              사과
            </text>
            <text x="122" y="20" textAnchor="middle" className="font-game" fontSize="12" fill={isBw ? INK : '#EA580C'}>
              귤
            </text>
            <text x="171" y="20" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : '#059669'}>
              합계
            </text>

            <text x="25" y="51" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
              개수
            </text>
            <text x="74" y="51" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
              4
            </text>
            <text x="122" y="51" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
              5
            </text>
            <text x="171" y="51" textAnchor="middle" className="font-game" fontSize="14" fill={isBw ? INK : '#059669'}>
              9
            </text>
          </g>
          <Stickman x={64} y={138} scale={0.74} pose="sunglasses" armL={[-12, 14]} armR={[24, -14]} />
          <text x="158" y="152" textAnchor="middle" className="font-game" fontSize="14.5" fill={isBw ? INK : '#059669'}>
            합계 칸 필수!
          </text>
        </OpenStage>
      );
    }

    /* 09: 가장 많은 것/적은 것 */
    case 'sort2_1_most_least': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="가장 많은 사과(6) − 가장 적은 배(2) = 차이 4개!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            1등과 꼴등의 차이는?
          </text>
          {/* Simple bars */}
          <g transform="translate(36, 46)">
            <rect x="0" y="16" width="38" height="60" rx="3" fill={isBw ? '#CBD5E1' : '#FCA5A5'} stroke={INK} strokeWidth="2" />
            <text x="19" y="12" textAnchor="middle" className="font-game" fontSize="12" fill={isBw ? INK : '#DC2626'}>
              6
            </text>
            <text x="19" y="92" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
              사과
            </text>

            <rect x="64" y="56" width="38" height="20" rx="3" fill={isBw ? '#FFFFFF' : '#FDE047'} stroke={INK} strokeWidth="2" />
            <text x="83" y="52" textAnchor="middle" className="font-game" fontSize="12" fill={isBw ? INK : '#D97706'}>
              2
            </text>
            <text x="83" y="92" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
              배
            </text>

            <rect x="128" y="36" width="38" height="40" rx="3" fill={isBw ? '#E2E8F0' : '#FDBA74'} stroke={INK} strokeWidth="2" />
            <text x="147" y="32" textAnchor="middle" className="font-game" fontSize="12" fill={isBw ? INK : '#EA580C'}>
              4
            </text>
            <text x="147" y="92" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
              귤
            </text>
          </g>
          <Stickman x={54} y={144} scale={0.68} pose="happy" armL={[-16, 4]} armR={[24, -14]} />
          <text x="152" y="164" textAnchor="middle" className="font-game" fontSize="18" fill={isBw ? INK : '#059669'}>
            6 − 2 = 4개 차이!
          </text>
        </OpenStage>
      );
    }

    /* 10: 두 가지 기준 */
    case 'sort2_1_two_criteria': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="두 조건(빨강+□)이 만나는 칸을 콕 집어 찾기!" hillTop={180}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            빨강이면서 네모인 것은?
          </text>
          {/* 2x2 matrix */}
          <g transform="translate(36, 42)">
            <rect x="0" y="0" width="168" height="84" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
            <line x1="0" y1="42" x2="168" y2="42" stroke={INK} strokeWidth="1.6" />
            <line x1="84" y1="0" x2="84" y2="84" stroke={INK} strokeWidth="1.6" />
            {/* Highlight top-left: red square */}
            <rect x="2" y="2" width="80" height="38" fill={isBw ? '#E2E8F0' : '#FEF08A'} />
            <rect x="30" y="11" width="22" height="22" fill={isBw ? '#CBD5E1' : '#EF4444'} stroke={INK} strokeWidth="1.8" />
            <circle cx="126" cy="21" r="11" fill={isBw ? '#CBD5E1' : '#EF4444'} stroke={INK} strokeWidth="1.8" />
            <rect x="30" y="53" width="22" height="22" fill={isBw ? '#FFFFFF' : '#3B82F6'} stroke={INK} strokeWidth="1.8" />
            <circle cx="126" cy="64" r="11" fill={isBw ? '#FFFFFF' : '#3B82F6'} stroke={INK} strokeWidth="1.8" />
          </g>
          <Stickman x={64} y={142} scale={0.7} pose="sunglasses" armL={[-14, 12]} armR={[24, -18]} />
          <text x="158" y="156" textAnchor="middle" className="font-game" fontSize="15" fill={isBw ? INK : '#059669'}>
            만나는 칸 = 빨강 □!
          </text>
        </OpenStage>
      );
    }

    /* 11: 기준 거꾸로 추론 */
    case 'sort2_1_guess_criteria': {
      return (
        <OpenStage inkMode={inkMode} tone="violet" tipBar="묶음의 공통점을 찾으면 숨은 분류 기준 발견!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            어떤 기준으로 나눴을까?
          </text>
          <g transform="translate(64, 72)">
            <ellipse cx="0" cy="0" rx="44" ry="26" fill={isBw ? '#FFFFFF' : '#EDE9FE'} stroke={isBw ? INK : '#7C3AED'} strokeWidth="2.2" />
            <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>
              버스 · 자전거
            </text>
            <text x="0" y="42" textAnchor="middle" className="font-game" fontSize="12" fill={isBw ? INK : '#7C3AED'}>
              바퀴 O!
            </text>
          </g>
          <g transform="translate(174, 72)">
            <ellipse cx="0" cy="0" rx="44" ry="26" fill={isBw ? '#F1F5F9' : '#F3E8FF'} stroke={isBw ? INK : '#7C3AED'} strokeWidth="2.2" />
            <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>
              배 · 비행기
            </text>
            <text x="0" y="42" textAnchor="middle" className="font-game" fontSize="12" fill={isBw ? INK : '#7C3AED'}>
              바퀴 X!
            </text>
          </g>
          <Stickman x={120} y={136} scale={0.76} pose="sunglasses" armL={[-16, -6]} armR={[16, -6]} />
          <text x="120" y="176" textAnchor="middle" className="font-game" fontSize="12" fill={isBw ? INK : '#5B21B6'}>
            정답 기준: 바퀴가 있는가?
          </text>
        </OpenStage>
      );
    }

    /* 12: 최종 보스 */
    case 'sort2_1_boss': {
      return (
        <OpenStage inkMode={inkMode} tone="hazard" tipBar="전체 12 − (사과 5 + 배 3) = 남은 귤 4개!" hillTop={178}>
          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#DC2626'}>
            보스 미션: 사라진 귤의 개수!
          </text>
          <text x="120" y="54" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
            전체 과일 12개! 사과 5 + 배 3 + 귤 ?
          </text>
          <text x="120" y="84" textAnchor="middle" className="font-game" fontSize="24" fill={isBw ? INK : '#DC2626'}>
            12 − 8 = 4개!
          </text>
          <HeroJMan variant="karate_kick" x={66} y={138} scale={0.85} bwMode={isBw} />
          <g transform="translate(174, 134)">
            <circle cx="0" cy="0" r="24" fill={isBw ? '#E2E8F0' : '#FDBA74'} stroke={INK} strokeWidth="2.6" />
            <text x="0" y="7" textAnchor="middle" className="font-game" fontSize="19" fill={INK}>
              귤 4
            </text>
          </g>
        </OpenStage>
      );
    }

    /* 13: 칭찬 카드 */
    case 'sort2_1_praise':
    default: {
      return (
        <OpenStage inkMode={inkMode} tone="gold" tipBar="분류 · 표 정리 · 합계 검산 100점 정복!" hillTop={178}>
          <text x="120" y="25" textAnchor="middle" className="font-game" fontSize="15.5" fill={isBw ? INK : '#B45309'}>
            2-1 분류하기 완전 정복!
          </text>
          <HeroJMan variant="super_stand" x={84} y={132} scale={0.92} bwMode={isBw} />
          <text x="172" y="102" textAnchor="middle" className="font-game" fontSize="30" fill={isBw ? INK : '#7C3AED'}>
            ✓ 100%
          </text>
          <text x="172" y="128" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
            정리정돈 왕!
          </text>
        </OpenStage>
      );
    }
  }
};
