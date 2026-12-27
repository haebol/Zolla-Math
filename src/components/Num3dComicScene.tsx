import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';
import { HeroJMan } from './HeroJManVariants';

interface Num3dComicSceneProps {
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

/* Clean 100-plate icon */
const HundredPlate: React.FC<{ x: number; y: number; size?: number; label?: string; bwMode?: boolean }> = ({
  x,
  y,
  size = 34,
  label = '100',
  bwMode = false,
}) => (
  <g transform={`translate(${x}, ${y})`}>
    <rect x={-size / 2} y={-size / 2} width={size} height={size} rx="3" fill={bwMode ? '#E2E8F0' : '#FCA5A5'} stroke={INK} strokeWidth="1.8" />
    <text x="0" y="4" textAnchor="middle" className="font-game" fontSize={size * 0.36} fill={INK}>
      {label}
    </text>
  </g>
);

export const Num3dComicScene: React.FC<Num3dComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const isBw = inkMode === 'bw_worksheet';
  const softBg = (c: string) => (isInkSaving ? '#FFFFFF' : c);
  const shadowInk = isInkSaving ? '#CBD5E1' : INK;

  switch (sceneType) {
    /* 00: 도감 설명서 */
    case 'num3d_guide': {
      const legend = [
        { color: '#2563EB', tag: '기본', rank: '★ N', desc: '몇백(200~900) · 345 쓰고 읽기 (2장)' },
        { color: '#059669', tag: '필살', rank: '★★ R', desc: '전개식 · 뛰어세기 · 동전 · 비교 (4장)' },
        { color: '#D97706', tag: '핵심·도전', rank: '★★★ SR', desc: '99+1=100 · 자릿값 · 숫자 카드 (3장)' },
        { color: '#EA580C', tag: '함정', rank: '★★★ SR', desc: '가운데 0 빠짐/읽기 · 399 점프 (3장)' },
        { color: '#0F172A', tag: '보스·칭찬', rank: '★★★★ SSR', desc: '세 자리 열차 암호 · 정복 칭찬 (2장)' },
      ];
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F8FAFC')} />
          <g transform="translate(36, 42)">
            <Stickman x={0} y={0} scale={0.72} pose="sunglasses" armL={[-16, 12]} armR={[19, -2]} />
            <HundredPlate x={28} y={-2} size={24} label="100" bwMode={isBw} />
          </g>
          <text x="150" y="25" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>
            2-1 세 자리 수 도감!
          </text>
          <text x="150" y="44" textAnchor="middle" className="font-game" fontSize="10" fill={isBw ? INK : '#EA580C'}>
            100부터 999까지 한 방에 클리어!
          </text>

          <rect x="13" y="64" width="216" height="26" rx="2" fill={shadowInk} />
          <rect x="11" y="62" width="216" height="26" rx="2" fill={isInkSaving ? '#FFFFFF' : '#FEF08A'} stroke={INK} strokeWidth="2" />
          <text x="119" y="79" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            목표: 백·십·일 자리 규칙 15장 수집!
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
            가운데 0과 399 점프 함정만 조심!
          </text>
        </svg>
      );
    }

    /* 01: 99+1 = 100 / 90+10 = 100 */
    case 'num3d_99_plus_1_100': {
      return (
        <OpenStage inkMode={inkMode} tone="gold" tipBar="99+1 = 100! 90+10 = 100! 10이 10개면 100!" hillTop={178}>
          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
            100이 되는 마법의 순간!
          </text>
          <text x="64" y="64" textAnchor="middle" className="font-game" fontSize="20" fill={INK}>
            99 + <tspan fill={isBw ? INK : '#DC2626'}>1</tspan> ={' '}
            <tspan fill={isBw ? INK : '#D97706'}>100</tspan>
          </text>
          <text x="64" y="94" textAnchor="middle" className="font-game" fontSize="20" fill={INK}>
            90 + <tspan fill={isBw ? INK : '#2563EB'}>10</tspan> ={' '}
            <tspan fill={isBw ? INK : '#D97706'}>100</tspan>
          </text>

          <HundredPlate x={178} y={76} size={56} label="100" bwMode={isBw} />
          <Stickman x={78} y={136} scale={0.78} pose="happy" armL={[-16, -6]} armR={[24, -14]} />
          <text x="166" y="150" textAnchor="middle" className="font-game" fontSize="14" fill={isBw ? INK : '#B45309'}>
            10이 10개 = 백(100)!
          </text>
        </OpenStage>
      );
    }

    /* 02: 몇백 (200 ~ 900) */
    case 'num3d_hundreds_200_900': {
      return (
        <OpenStage inkMode={inkMode} tone="blue" tipBar="100이 3개면 300(삼백), 6개면 600(육백)!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
            100 판때기가 몇 장일까?
          </text>
          {/* 3 overlapping 100 plates */}
          <g transform="translate(56, 68)">
            <HundredPlate x={0} y={0} size={32} label="100" bwMode={isBw} />
            <HundredPlate x={16} y={8} size={32} label="100" bwMode={isBw} />
            <HundredPlate x={32} y={16} size={32} label="100" bwMode={isBw} />
          </g>
          <text x="158" y="76" textAnchor="middle" className="font-game" fontSize="30" fill={isBw ? INK : '#2563EB'}>
            300
          </text>
          <text x="158" y="96" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            (삼백)
          </text>

          <Stickman x={64} y={136} scale={0.78} pose="sunglasses" armL={[-14, 14]} armR={[20, -4]} />
          <text x="158" y="148" textAnchor="middle" className="font-game" fontSize="15" fill={isBw ? INK : '#059669'}>
            6장=600 · 9장=900!
          </text>
        </OpenStage>
      );
    }

    /* 03: 세 자리 수 쓰고 읽기 (345) */
    case 'num3d_blocks_to_3digit': {
      return (
        <OpenStage inkMode={inkMode} tone="blue" tipBar="100이 3, 10이 4, 1이 5 = 345 (삼백사십오)!" hillTop={180}>
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            백 · 십 · 일 모형 3단 합체!
          </text>
          {/* 3 hundred plates */}
          <g transform="translate(36, 56)">
            <HundredPlate x={0} y={0} size={22} label="100" bwMode={isBw} />
            <HundredPlate x={8} y={6} size={22} label="100" bwMode={isBw} />
            <HundredPlate x={16} y={12} size={22} label="100" bwMode={isBw} />
            <text x="8" y="38" textAnchor="middle" className="font-game" fontSize="14" fill={isBw ? INK : '#DC2626'}>
              3
            </text>
          </g>
          {/* 4 ten bars */}
          <g transform="translate(102, 46)">
            {[0, 1, 2, 3].map((i) => (
              <rect
                key={i}
                x={i * 9}
                y="0"
                width="7"
                height="28"
                rx="1.5"
                fill={isBw ? '#E2E8F0' : '#FACC15'}
                stroke={INK}
                strokeWidth="1.4"
              />
            ))}
            <text x="17" y="48" textAnchor="middle" className="font-game" fontSize="14" fill={isBw ? INK : '#D97706'}>
              4
            </text>
          </g>
          {/* 5 ones */}
          <g transform="translate(166, 54)">
            {[0, 1, 2, 3, 4].map((i) => (
              <rect
                key={i}
                x={(i % 3) * 11}
                y={Math.floor(i / 3) * 11}
                width="8"
                height="8"
                rx="1.5"
                fill={isBw ? '#FFFFFF' : '#60A5FA'}
                stroke={INK}
                strokeWidth="1.4"
              />
            ))}
            <text x="15" y="40" textAnchor="middle" className="font-game" fontSize="14" fill={isBw ? INK : '#2563EB'}>
              5
            </text>
          </g>

          <Stickman x={60} y={136} scale={0.76} pose="happy" armL={[-14, 10]} armR={[20, -6]} />
          <text x="152" y="146" textAnchor="middle" className="font-game" fontSize="34" fill={INK}>
            <tspan fill={isBw ? INK : '#DC2626'}>3</tspan>
            <tspan fill={isBw ? INK : '#D97706'}>4</tspan>
            <tspan fill={isBw ? INK : '#2563EB'}>5</tspan>
          </text>
          <text x="152" y="166" textAnchor="middle" className="font-game" fontSize="12.5" fill={INK}>
            삼백사십오
          </text>
        </OpenStage>
      );
    }

    /* 04: 가운데 0 빼먹는 함정 */
    case 'num3d_zero_middle_trap': {
      return (
        <OpenStage inkMode={inkMode} tone="hazard" tipBar="십 모형이 0개여도 빈자리에 0을 꼭 써서 405!" hillTop={178}>
          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#DC2626'}>
            십 모형이 비었네? 몇일까!
          </text>
          <text x="48" y="64" textAnchor="middle" className="font-game" fontSize="13" fill={isBw ? INK : '#DC2626'}>
            백 4개
          </text>
          <text x="120" y="64" textAnchor="middle" className="font-game" fontSize="13" fill="#64748B">
            십 0개!
          </text>
          <text x="192" y="64" textAnchor="middle" className="font-game" fontSize="13" fill={isBw ? INK : '#2563EB'}>
            일 5개
          </text>

          {/* Wrong 45 vs Right 405 */}
          <text x="54" y="146" textAnchor="middle" className="font-game" fontSize="26" fill={isBw ? INK : '#DC2626'}>
            45?
          </text>
          <line x1="34" y1="126" x2="74" y2="150" stroke={isBw ? INK : '#DC2626'} strokeWidth="3" strokeLinecap="round" />

          <Stickman x={118} y={134} scale={0.76} pose="panic" sweat armL={[-16, -6]} armR={[16, -6]} />

          <text x="186" y="148" textAnchor="middle" className="font-game" fontSize="30" fill={isBw ? INK : '#059669'}>
            4<tspan fill={isBw ? INK : '#EA580C'}>0</tspan>5!
          </text>
        </OpenStage>
      );
    }

    /* 05: 0은 읽지 않기 함정 */
    case 'num3d_read_zero_trap': {
      return (
        <OpenStage inkMode={inkMode} tone="hazard" tipBar="405는 ‘사백영오’ X! 가운데 0은 읽지 않고 ‘사백오’!" hillTop={178}>
          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#DC2626'}>
            405를 어떻게 읽을까?
          </text>
          <text x="120" y="66" textAnchor="middle" className="font-game" fontSize="36" fill={INK}>
            4<tspan fill={isBw ? INK : '#EA580C'}>0</tspan>5
          </text>
          <text x="64" y="106" textAnchor="middle" className="font-game" fontSize="15" fill={isBw ? INK : '#DC2626'}>
            사백영십오 ❌
          </text>
          <text x="176" y="106" textAnchor="middle" className="font-game" fontSize="16" fill={isBw ? INK : '#059669'}>
            사백오 O!
          </text>

          <Stickman x={82} y={136} scale={0.78} pose="crying" armL={[-16, -4]} armR={[18, -8]} />
          <text x="168" y="150" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>
            0은 입 꾹! 안 읽어!
          </text>
        </OpenStage>
      );
    }

    /* 06: 자릿값 (737) */
    case 'num3d_place_value': {
      return (
        <OpenStage inkMode={inkMode} tone="gold" tipBar="737에서 앞 7은 700, 뒤 7은 7! 자리의 힘이 100배 차이!" hillTop={178}>
          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            같은 7인데 크기가 다르다고?!
          </text>
          <text x="120" y="76" textAnchor="middle" className="font-game" fontSize="42" fill={INK}>
            <tspan fill={isBw ? INK : '#DC2626'}>7</tspan>
            <tspan fill={isBw ? INK : '#D97706'}>3</tspan>
            <tspan fill={isBw ? INK : '#2563EB'}>7</tspan>
          </text>

          <text x="64" y="114" textAnchor="middle" className="font-game" fontSize="22" fill={isBw ? INK : '#DC2626'}>
            700
          </text>
          <text x="120" y="114" textAnchor="middle" className="font-game" fontSize="20" fill={isBw ? INK : '#D97706'}>
            30
          </text>
          <text x="176" y="114" textAnchor="middle" className="font-game" fontSize="22" fill={isBw ? INK : '#2563EB'}>
            7
          </text>

          <Stickman x={64} y={138} scale={0.76} pose="headband" armL={[-12, -16]} armR={[14, -14]} />
          <text x="155" y="154" textAnchor="middle" className="font-game" fontSize="13.5" fill="#92400E">
            자리가 크기를 결정!
          </text>
        </OpenStage>
      );
    }

    /* 07: 세 자리 수 쪼개기 */
    case 'num3d_expanded_form': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="528 = 500 + 20 + 8! 백·십·일 합체 식!" hillTop={178}>
          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            528을 3단으로 쪼개 봐!
          </text>
          <text x="120" y="72" textAnchor="middle" className="font-game" fontSize="34" fill={isBw ? INK : '#059669'}>
            528
          </text>
          <text x="120" y="96" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
            ↓ 쪼개기 ↓
          </text>
          <text x="120" y="128" textAnchor="middle" className="font-game" fontSize="22" fill={INK}>
            <tspan fill={isBw ? INK : '#DC2626'}>500</tspan> +{' '}
            <tspan fill={isBw ? INK : '#D97706'}>20</tspan> +{' '}
            <tspan fill={isBw ? INK : '#2563EB'}>8</tspan>
          </text>
          <Stickman x={46} y={138} scale={0.74} pose="sunglasses" armL={[-14, 10]} armR={[20, -10]} />
        </OpenStage>
      );
    }

    /* 08: 뛰어 세기 */
    case 'num3d_skip_100_10_1': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="100씩 → 백의 자리 +1! 10씩 → 십의 자리 +1!" hillTop={180}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            변하는 자리만 쏙쏙 점프!
          </text>
          <text x="120" y="58" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
            100씩: <tspan fill={isBw ? INK : '#DC2626'}>2</tspan>54 →{' '}
            <tspan fill={isBw ? INK : '#DC2626'}>3</tspan>54 →{' '}
            <tspan fill={isBw ? INK : '#DC2626'}>4</tspan>54
          </text>
          <text x="120" y="92" textAnchor="middle" className="font-game" fontSize="15" fill={INK}>
            10씩: 4<tspan fill={isBw ? INK : '#059669'}>6</tspan>8 → 4
            <tspan fill={isBw ? INK : '#059669'}>7</tspan>8 → 4
            <tspan fill={isBw ? INK : '#059669'}>8</tspan>8
          </text>

          <path d="M 48 166 Q 112 132 178 164" fill="none" stroke={isBw ? INK : '#059669'} strokeWidth="2.2" strokeDasharray="4 3" />
          <Stickman x={112} y={132} scale={0.72} rotate={-10} pose="happy" armL={[-16, -8]} armR={[16, -8]} legL={[-12, 42]} legR={[14, 38]} />
        </OpenStage>
      );
    }

    /* 09: 399 -> 400 자리올림 함정 */
    case 'num3d_boundary_jump_trap': {
      return (
        <OpenStage inkMode={inkMode} tone="hazard" tipBar="399 다음 수는 3100 X! 백의 자리 올라가서 400!" hillTop={178}>
          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#DC2626'}>
            399보다 1 큰 수는?
          </text>
          <text x="64" y="72" textAnchor="middle" className="font-game" fontSize="28" fill={INK}>
            399 + 1
          </text>
          <text x="174" y="72" textAnchor="middle" className="font-game" fontSize="24" fill={isBw ? INK : '#DC2626'}>
            3100? ❌
          </text>
          <line x1="140" y1="54" x2="206" y2="76" stroke={isBw ? INK : '#DC2626'} strokeWidth="3" strokeLinecap="round" />

          <Stickman x={74} y={136} scale={0.78} pose="panic" sweat armL={[-16, -4]} armR={[20, -10]} />
          <text x="166" y="148" textAnchor="middle" className="font-game" fontSize="34" fill={isBw ? INK : '#059669'}>
            400! O
          </text>
        </OpenStage>
      );
    }

    /* 10: 동전 세 자리 수 */
    case 'num3d_money_100_10_1': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="10원 10개 → 100원 1개로 바꾸면 324원!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            10원 10개는 100원 1개로 변신!
          </text>
          {/* Coins */}
          <g transform="translate(52, 66)">
            <circle cx="-12" cy="0" r="15" fill={isBw ? '#E2E8F0' : '#FACC15'} stroke={INK} strokeWidth="2" />
            <text x="-12" y="4" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>
              100
            </text>
            <circle cx="16" cy="0" r="15" fill={isBw ? '#E2E8F0' : '#FACC15'} stroke={INK} strokeWidth="2" />
            <text x="16" y="4" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>
              100
            </text>
            <text x="2" y="28" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
              200원
            </text>
          </g>

          <g transform="translate(154, 66)">
            <circle cx="0" cy="0" r="16" fill={isBw ? '#F1F5F9' : '#FED7AA'} stroke={isBw ? INK : '#EA580C'} strokeWidth="2" strokeDasharray="3 2" />
            <text x="0" y="-2" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>
              10원×12
            </text>
            <text x="0" y="10" textAnchor="middle" className="font-game" fontSize="8.5" fill={isBw ? INK : '#EA580C'}>
              → 120원!
            </text>
            <text x="36" y="4" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
              + 4원
            </text>
          </g>

          <Stickman x={64} y={136} scale={0.78} pose="sunglasses" armL={[-14, 12]} armR={[20, -6]} />
          <text x="160" y="150" textAnchor="middle" className="font-game" fontSize="28" fill={isBw ? INK : '#059669'}>
            = 324원!
          </text>
        </OpenStage>
      );
    }

    /* 11: 크기 비교 */
    case 'num3d_compare_size': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="백의 자리부터 비교! 489 < 512, 642 < 671!" hillTop={178}>
          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            백 → 십 → 일 순서로 심판!
          </text>
          <text x="120" y="64" textAnchor="middle" className="font-game" fontSize="26" fill={INK}>
            <tspan fill="#64748B">4</tspan>89{' '}
            <tspan fill={isBw ? INK : '#EA580C'}>{'<'}</tspan>{' '}
            <tspan fill={isBw ? INK : '#059669'}>5</tspan>12
          </text>
          <text x="120" y="96" textAnchor="middle" className="font-game" fontSize="24" fill={INK}>
            6<tspan fill="#64748B">4</tspan>2{' '}
            <tspan fill={isBw ? INK : '#EA580C'}>{'<'}</tspan> 6
            <tspan fill={isBw ? INK : '#2563EB'}>7</tspan>1
          </text>

          <Stickman x={66} y={136} scale={0.78} pose="headband" armL={[-16, -4]} armR={[18, -10]} />
          <text x="158" y="150" textAnchor="middle" className="font-game" fontSize="14.5" fill={isBw ? INK : '#059669'}>
            앞자리부터 싸우자!
          </text>
        </OpenStage>
      );
    }

    /* 12: 숫자 카드 도전 */
    case 'num3d_card_max_min': {
      return (
        <OpenStage inkMode={inkMode} tone="violet" tipBar="가장 큰 수 840 · 가장 작은 수 408 (맨 앞 0 금지)!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            숫자 카드 [0] [4] [8] 도전!
          </text>
          {/* 3 number cards */}
          {[
            { ch: '0', x: 74, c: '#E2E8F0' },
            { ch: '4', x: 120, c: '#DDD6FE' },
            { ch: '8', x: 166, c: '#DDD6FE' },
          ].map((card) => (
            <g key={card.ch} transform={`translate(${card.x}, 60)`}>
              <rect x="-16" y="-20" width="32" height="38" rx="4" fill={isBw ? '#FFFFFF' : card.c} stroke={INK} strokeWidth="2.2" />
              <text x="0" y="8" textAnchor="middle" className="font-game" fontSize="22" fill={INK}>
                {card.ch}
              </text>
            </g>
          ))}

          <text x="156" y="114" textAnchor="middle" className="font-game" fontSize="16" fill={isBw ? INK : '#2563EB'}>
            가장 큰 수: 840
          </text>
          <text x="156" y="140" textAnchor="middle" className="font-game" fontSize="16" fill={isBw ? INK : '#7C3AED'}>
            가장 작은 수: 408
          </text>
          <text x="156" y="160" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : '#DC2626'}>
            (048 안 됨!)
          </text>
          <Stickman x={54} y={136} scale={0.78} pose="sunglasses" armL={[-12, 14]} armR={[20, -10]} />
        </OpenStage>
      );
    }

    /* 13: 최종 보스 */
    case 'num3d_boss': {
      return (
        <OpenStage inkMode={inkMode} tone="hazard" tipBar="백 6 + 십 0 + 일 9 → 열차 암호 609!" hillTop={178}>
          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#DC2626'}>
            보스 미션: 세 자리 열차 암호!
          </text>
          <text x="26" y="54" className="font-game" fontSize="12" fill={INK}>
            ① 백의 자리는 6, 십의 자리는 0!
          </text>
          <text x="26" y="76" className="font-game" fontSize="12" fill={isBw ? INK : '#2563EB'}>
            ② 일의 자리는 8보다 1 큰 수!
          </text>

          <g transform="translate(174, 134)">
            <rect x="-36" y="-32" width="72" height="58" rx="10" fill={isBw ? '#E2E8F0' : '#334155'} stroke={INK} strokeWidth="2.6" />
            <rect x="-26" y="-16" width="52" height="28" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
            <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="22" fill={isBw ? INK : '#DC2626'}>
              609
            </text>
          </g>

          <HeroJMan variant="karate_kick" x={66} y={136} scale={0.85} bwMode={isBw} />
        </OpenStage>
      );
    }

    /* 14: 칭찬 카드 */
    case 'num3d_praise':
    default: {
      return (
        <OpenStage inkMode={inkMode} tone="gold" tipBar="100~999 세 자리 수 100점 정복! 축하해!" hillTop={178}>
          <text x="120" y="25" textAnchor="middle" className="font-game" fontSize="15.5" fill={isBw ? INK : '#B45309'}>
            2-1 세 자리 수 완전 정복!
          </text>
          <HeroJMan variant="super_stand" x={84} y={132} scale={0.92} bwMode={isBw} />
          <text x="172" y="102" textAnchor="middle" className="font-game" fontSize="36" fill={isBw ? INK : '#EA580C'}>
            999
          </text>
          <text x="172" y="128" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            백의 자리 마스터!
          </text>
          <text x="48" y="64" className="font-game" fontSize="16" fill={isBw ? INK : '#D97706'}>
            ★
          </text>
          <text x="198" y="60" className="font-game" fontSize="16" fill={isBw ? INK : '#D97706'}>
            ★
          </text>
        </OpenStage>
      );
    }
  }
};
