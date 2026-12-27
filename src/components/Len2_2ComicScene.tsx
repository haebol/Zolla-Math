import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';
import { HeroJMan } from './HeroJManVariants';

interface Len2_2ComicSceneProps {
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

export const Len2_2ComicScene: React.FC<Len2_2ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const isBw = inkMode === 'bw_worksheet';
  const softBg = (c: string) => (isInkSaving ? '#FFFFFF' : c);
  const shadowInk = isInkSaving ? '#CBD5E1' : INK;

  switch (sceneType) {
    /* 00: 도감 설명서 */
    case 'len2_2_guide': {
      const legend = [
        { color: '#2563EB', tag: '기본', rank: '★ N', desc: 'm↔cm 바꾸기 · 1 m/2 m 어림 (2장)' },
        { color: '#059669', tag: '필살', rank: '★★ R', desc: '길이의 합·차 (올림·내림) (4장)' },
        { color: '#D97706', tag: '핵심·도전', rank: '★★★ SR', desc: '1 m = 100 cm · 겹친 테이프 (2장)' },
        { color: '#EA580C', tag: '함정', rank: '★★★ SR', desc: '0 실종 · 단위 착각 · 10 올림 (3장)' },
        { color: '#0F172A', tag: '보스·칭찬', rank: '★★★★ SSR', desc: '5 m 다리 보스 · m 정복 (2장)' },
      ];
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F8FAFC')} />
          <g transform="translate(36, 42)">
            <Stickman x={0} y={0} scale={0.72} pose="sunglasses" armL={[-16, 12]} armR={[20, -4]} />
            <text x="32" y="4" textAnchor="middle" className="font-game" fontSize="18" fill={isBw ? INK : '#059669'}>
              1m
            </text>
          </g>
          <text x="152" y="25" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>
            2-2 길이 재기 도감!
          </text>
          <text x="152" y="44" textAnchor="middle" className="font-game" fontSize="10" fill={isBw ? INK : '#059669'}>
            1 m = 100 cm 합체·덧뺄셈 마스터!
          </text>

          <rect x="13" y="64" width="216" height="26" rx="2" fill={shadowInk} />
          <rect x="11" y="62" width="216" height="26" rx="2" fill={isInkSaving ? '#FFFFFF' : '#FEF08A'} stroke={INK} strokeWidth="2" />
          <text x="119" y="79" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            목표: m·cm 변환과 올림·내림 14장!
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
            올림·내림의 열쇠는 1 m = 100 cm!
          </text>
        </svg>
      );
    }

    /* 01: 1 m = 100 cm */
    case 'len2_2_one_m_100cm': {
      return (
        <OpenStage inkMode={inkMode} tone="gold" tipBar="평생 공식: 1 m = 100 cm (1 미터)!" hillTop={178}>
          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>
            100 cm가 모이면 1 m 변신!
          </text>
          <text x="120" y="76" textAnchor="middle" className="font-game" fontSize="34" fill={INK}>
            <tspan fill={isBw ? INK : '#D97706'}>1 m</tspan> ={' '}
            <tspan fill={isBw ? INK : '#059669'}>100 cm</tspan>
          </text>
          <line x1="28" y1="98" x2="212" y2="98" stroke={isBw ? INK : '#D97706'} strokeWidth="4" strokeLinecap="round" />
          <line x1="28" y1="90" x2="28" y2="106" stroke={INK} strokeWidth="3" />
          <line x1="212" y1="90" x2="212" y2="106" stroke={INK} strokeWidth="3" />
          <Stickman x={64} y={138} scale={0.76} pose="happy" armL={[-16, -4]} armR={[24, -14]} />
          <text x="158" y="152" textAnchor="middle" className="font-game" fontSize="14.5" fill={isBw ? INK : '#92400E'}>
            읽기: 1 미터!
          </text>
        </OpenStage>
      );
    }

    /* 02: 변환 */
    case 'len2_2_convert_m_cm': {
      return (
        <OpenStage inkMode={inkMode} tone="blue" tipBar="2 m 35 cm = 235 cm! 백의 자리가 바로 m!" hillTop={178}>
          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            m ↔ cm 1초 변신술!
          </text>
          <text x="120" y="68" textAnchor="middle" className="font-game" fontSize="24" fill={INK}>
            <tspan fill={isBw ? INK : '#2563EB'}>2</tspan> m 35 cm ={' '}
            <tspan fill={isBw ? INK : '#2563EB'}>2</tspan>35 cm
          </text>
          <text x="120" y="102" textAnchor="middle" className="font-game" fontSize="22" fill={INK}>
            <tspan fill={isBw ? INK : '#059669'}>3</tspan>48 cm ={' '}
            <tspan fill={isBw ? INK : '#059669'}>3</tspan> m 48 cm
          </text>
          <Stickman x={64} y={138} scale={0.76} pose="sunglasses" armL={[-14, 12]} armR={[24, -14]} />
          <text x="160" y="152" textAnchor="middle" className="font-game" fontSize="14" fill={isBw ? INK : '#1D4ED8'}>
            100씩 끊으면 끝!
          </text>
        </OpenStage>
      );
    }

    /* 03: 가운데 0 실종 함정 */
    case 'len2_2_zero_pad_trap': {
      return (
        <OpenStage inkMode={inkMode} tone="hazard" tipBar="2 m 5 cm → 25 cm X! 가운데 0 넣어 205 cm!" hillTop={178}>
          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#DC2626'}>
            2 m 5 cm는 몇 cm일까?
          </text>
          <text x="64" y="72" textAnchor="middle" className="font-game" fontSize="24" fill={isBw ? INK : '#DC2626'}>
            25 cm? ❌
          </text>
          <line x1="20" y1="54" x2="108" y2="76" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.8" strokeLinecap="round" />

          <text x="176" y="72" textAnchor="middle" className="font-game" fontSize="28" fill={isBw ? INK : '#059669'}>
            2<tspan fill={isBw ? INK : '#EA580C'}>0</tspan>5 cm!
          </text>
          <Stickman x={66} y={138} scale={0.76} pose="panic" sweat armL={[-16, -6]} armR={[20, -10]} />
          <text x="162" y="150" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
            200 + 5 = 205!
          </text>
        </OpenStage>
      );
    }

    /* 04: 1 m / 2 m 어림 */
    case 'len2_2_estimate_m': {
      return (
        <OpenStage inkMode={inkMode} tone="blue" tipBar="어른 큰 걸음≈1 m · 교실 문 높이≈2 m!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            생활 속 1 m · 2 m 기준!
          </text>
          {/* Open arms 1m */}
          <Stickman x={64} y={102} scale={0.8} pose="happy" armL={[-28, 14]} armR={[28, 14]} />
          <line x1="36" y1="68" x2="92" y2="68" stroke={isBw ? INK : '#2563EB'} strokeWidth="2.6" />
          <text x="64" y="60" textAnchor="middle" className="font-game" fontSize="13" fill={isBw ? INK : '#2563EB'}>
            양팔 벌려 ≈ 1 m
          </text>
          {/* Classroom door 2m */}
          <g transform="translate(174, 96)">
            <rect x="-24" y="-44" width="48" height="78" rx="3" fill={isBw ? '#FFFFFF' : '#DBEAFE'} stroke={INK} strokeWidth="2.4" />
            <circle cx="14" cy="-4" r="3" fill={INK} />
            <text x="0" y="-50" textAnchor="middle" className="font-game" fontSize="13" fill={isBw ? INK : '#059669'}>
              문 높이 ≈ 2 m
            </text>
          </g>
        </OpenStage>
      );
    }

    /* 05: cm vs m 단위 착각 함정 */
    case 'len2_2_unit_pick_trap': {
      return (
        <OpenStage inkMode={inkMode} tone="hazard" tipBar="연필=18 cm, 버스=10 m! 크기에 맞는 단위 선택!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#DC2626'}>
            연필이 18 m? 거인 연필 경보!
          </text>
          <text x="120" y="64" textAnchor="middle" className="font-game" fontSize="22" fill={isBw ? INK : '#DC2626'}>
            연필 길이 18 m? ❌
          </text>
          <text x="120" y="98" textAnchor="middle" className="font-game" fontSize="22" fill={isBw ? INK : '#059669'}>
            연필 18 cm! · 버스 10 m!
          </text>
          <Stickman x={64} y={138} scale={0.76} pose="crying" armL={[-16, -4]} armR={[20, -10]} />
          <text x="160" y="152" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            cm/m 꼭 확인해!
          </text>
        </OpenStage>
      );
    }

    /* 06: 길이의 합 (기본) */
    case 'len2_2_add_simple': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="m끼리(2+1=3), cm끼리(30+45=75) → 3 m 75 cm!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            m는 m끼리, cm는 cm끼리!
          </text>
          <text x="120" y="62" textAnchor="middle" className="font-game" fontSize="20" fill={INK}>
            <tspan fill={isBw ? INK : '#2563EB'}>2 m</tspan>{' '}
            <tspan fill={isBw ? INK : '#059669'}>30 cm</tspan>
          </text>
          <text x="120" y="88" textAnchor="middle" className="font-game" fontSize="20" fill={INK}>
            + <tspan fill={isBw ? INK : '#2563EB'}>1 m</tspan>{' '}
            <tspan fill={isBw ? INK : '#059669'}>45 cm</tspan>
          </text>
          <line x1="48" y1="98" x2="192" y2="98" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="128" textAnchor="middle" className="font-game" fontSize="26" fill={isBw ? INK : '#059669'}>
            3 m 75 cm!
          </text>
          <Stickman x={46} y={138} scale={0.74} pose="happy" armL={[-12, 14]} armR={[22, -10]} />
        </OpenStage>
      );
    }

    /* 07: 길이의 합 (받아올림) */
    case 'len2_2_add_carry': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="70+50 = 120 cm → 1 m 받아올림 → 4 m 20 cm!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            100 cm가 넘으면 1 m 받아올림!
          </text>
          <text x="90" y="42" textAnchor="middle" className="font-game" fontSize="13" fill={isBw ? INK : '#DC2626'}>
            +1 m ↑
          </text>
          <text x="120" y="64" textAnchor="middle" className="font-game" fontSize="20" fill={INK}>
            1 m 70 cm
          </text>
          <text x="120" y="88" textAnchor="middle" className="font-game" fontSize="20" fill={INK}>
            + 2 m 50 cm
          </text>
          <line x1="48" y1="98" x2="192" y2="98" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="128" textAnchor="middle" className="font-game" fontSize="26" fill={isBw ? INK : '#059669'}>
            4 m 20 cm!
          </text>
          <Stickman x={46} y={138} scale={0.74} pose="headband" armL={[-14, 12]} armR={[22, -14]} />
        </OpenStage>
      );
    }

    /* 08: 10으로 올림 함정 */
    case 'len2_2_carry_10_trap': {
      return (
        <OpenStage inkMode={inkMode} tone="hazard" tipBar="1 m = 100 cm! 100 넘을 때만 1 m 받아올림!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#DC2626'}>
            10 cm 아니고 100 cm가 1 m!
          </text>
          <text x="120" y="68" textAnchor="middle" className="font-game" fontSize="26" fill={isBw ? INK : '#059669'}>
            120 cm = 1 m 20 cm!
          </text>
          <text x="120" y="102" textAnchor="middle" className="font-game" fontSize="15" fill={isBw ? INK : '#DC2626'}>
            100 cm 묶어 1 m로 올려!
          </text>
          <Stickman x={120} y={140} scale={0.76} pose="panic" sweat armL={[-16, -6]} armR={[16, -6]} />
        </OpenStage>
      );
    }

    /* 09: 길이의 차 (기본) */
    case 'len2_2_sub_simple': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="3−1 = 2 m, 80−30 = 50 cm → 2 m 50 cm!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            뺄셈도 같은 단위끼리 쏙!
          </text>
          <text x="120" y="62" textAnchor="middle" className="font-game" fontSize="20" fill={INK}>
            3 m 80 cm
          </text>
          <text x="120" y="88" textAnchor="middle" className="font-game" fontSize="20" fill={INK}>
            − 1 m 30 cm
          </text>
          <line x1="48" y1="98" x2="192" y2="98" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="128" textAnchor="middle" className="font-game" fontSize="26" fill={isBw ? INK : '#059669'}>
            2 m 50 cm!
          </text>
          <Stickman x={46} y={138} scale={0.74} pose="sunglasses" armL={[-14, 10]} armR={[22, -10]} />
        </OpenStage>
      );
    }

    /* 10: 길이의 차 (받아내림) */
    case 'len2_2_sub_borrow': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="1 m 빌려 120 − 50 = 70 cm → 1 m 70 cm!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            못 빼면 1 m(=100 cm) 빌리기!
          </text>
          <text x="120" y="44" textAnchor="middle" className="font-game" fontSize="13" fill={isBw ? INK : '#DC2626'}>
            2 m · 120 cm
          </text>
          <text x="120" y="66" textAnchor="middle" className="font-game" fontSize="20" fill={INK}>
            <tspan textDecoration="line-through" fill="#64748B">3 m 20 cm</tspan>
          </text>
          <text x="120" y="88" textAnchor="middle" className="font-game" fontSize="20" fill={INK}>
            − 1 m 50 cm
          </text>
          <line x1="48" y1="98" x2="192" y2="98" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="128" textAnchor="middle" className="font-game" fontSize="26" fill={isBw ? INK : '#059669'}>
            1 m 70 cm!
          </text>
          <Stickman x={46} y={138} scale={0.74} pose="headband" armL={[-14, 10]} armR={[22, -10]} />
        </OpenStage>
      );
    }

    /* 11: 겹친 테이프 빼기 */
    case 'len2_2_overlap_tape': {
      return (
        <OpenStage inkMode={inkMode} tone="violet" tipBar="80 + 70 − 20(겹침) = 130 cm = 1 m 30 cm!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            겹친 부분은 한 번 꼭 빼기!
          </text>
          {/* Overlapping tapes */}
          <rect x="26" y="48" width="110" height="20" rx="3" fill={isBw ? '#E2E8F0' : '#FCA5A5'} stroke={INK} strokeWidth="2" />
          <rect x="104" y="60" width="108" height="20" rx="3" fill={isBw ? '#FFFFFF' : '#93C5FD'} stroke={INK} strokeWidth="2" />
          <rect x="104" y="60" width="32" height="8" fill={isBw ? '#CBD5E1' : '#7C3AED'} />
          <text x="120" y="96" textAnchor="middle" className="font-game" fontSize="12" fill={isBw ? INK : '#7C3AED'}>
            겹친 20 cm 빼기!
          </text>
          <text x="120" y="126" textAnchor="middle" className="font-game" fontSize="20" fill={INK}>
            80 + 70 − 20 = 130 cm
          </text>
          <Stickman x={48} y={142} scale={0.7} pose="sunglasses" armL={[-12, 12]} armR={[22, -10]} />
          <text x="160" y="156" textAnchor="middle" className="font-game" fontSize="16" fill={isBw ? INK : '#7C3AED'}>
            = 1 m 30 cm!
          </text>
        </OpenStage>
      );
    }

    /* 12: 최종 보스 */
    case 'len2_2_boss': {
      return (
        <OpenStage inkMode={inkMode} tone="hazard" tipBar="5 m(4 m 100 cm) − 3 m 40 cm = 1 m 60 cm!" hillTop={178}>
          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#DC2626'}>
            보스 미션: 5 m 다리 완성하기!
          </text>
          <text x="120" y="54" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>
            5 m − 3 m 40 cm = ?
          </text>
          <text x="120" y="84" textAnchor="middle" className="font-game" fontSize="22" fill={isBw ? INK : '#DC2626'}>
            4m 100cm − 3m 40cm
          </text>
          <HeroJMan variant="karate_kick" x={66} y={138} scale={0.85} bwMode={isBw} />
          <text x="168" y="150" textAnchor="middle" className="font-game" fontSize="22" fill={isBw ? INK : '#DC2626'}>
            1 m 60 cm!
          </text>
        </OpenStage>
      );
    }

    /* 13: 칭찬 카드 */
    case 'len2_2_praise':
    default: {
      return (
        <OpenStage inkMode={inkMode} tone="gold" tipBar="m·cm 변환 & 덧뺄셈 100점 정복! 축하해!" hillTop={178}>
          <text x="120" y="25" textAnchor="middle" className="font-game" fontSize="15.5" fill={isBw ? INK : '#B45309'}>
            2-2 길이 재기 완전 정복!
          </text>
          <HeroJMan variant="super_stand" x={84} y={132} scale={0.92} bwMode={isBw} />
          <text x="172" y="102" textAnchor="middle" className="font-game" fontSize="34" fill={isBw ? INK : '#059669'}>
            1 m
          </text>
          <text x="172" y="128" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
            = 100 cm 마스터!
          </text>
        </OpenStage>
      );
    }
  }
};
