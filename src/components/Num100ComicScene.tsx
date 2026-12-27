import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';
import { HeroJMan } from './HeroJManVariants';

interface Num100ComicSceneProps {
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

/* Vertical 10-bundle bar */
const TenBundle: React.FC<{ x: number; y: number; h?: number; bwMode?: boolean }> = ({
  x,
  y,
  h = 44,
  bwMode = false,
}) => (
  <g transform={`translate(${x}, ${y})`}>
    <rect x="-6.5" y={-h / 2} width="13" height={h} rx="2.5" fill={bwMode ? '#E2E8F0' : '#FACC15'} stroke={INK} strokeWidth="1.7" />
    <rect x="-7.5" y="-3" width="15" height="5.5" rx="1" fill={bwMode ? '#CBD5E1' : '#EF4444'} stroke={INK} strokeWidth="1.2" />
  </g>
);

export const Num100ComicScene: React.FC<Num100ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const isBw = inkMode === 'bw_worksheet';
  const softBg = (c: string) => (isInkSaving ? '#FFFFFF' : c);
  const shadowInk = isInkSaving ? '#CBD5E1' : INK;

  switch (sceneType) {
    /* 00: 도감 설명서 */
    case 'num100_guide': {
      const legend = [
        { color: '#2563EB', tag: '기본', rank: '★ N', desc: '60~90 몇십 · 51~99 읽기 (2장)' },
        { color: '#059669', tag: '필살', rank: '★★ R', desc: '10묶음 · 배열표 · 뛰어세기 · 비교 (5장)' },
        { color: '#D97706', tag: '핵심·도전', rank: '★★★ SR', desc: '자릿값 · 99+1=100 · 짝수/홀수 (3장)' },
        { color: '#EA580C', tag: '함정', rank: '★★★ SR', desc: '읽기 섞기 · 0 빠뜨림 함정 (2장)' },
        { color: '#0F172A', tag: '보스·칭찬', rank: '★★★★ SSR', desc: '100층 금고 · 100점 정복 (2장)' },
      ];
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F8FAFC')} />
          <g transform="translate(36, 42)">
            <Stickman x={0} y={0} scale={0.72} pose="sunglasses" armL={[-16, 12]} armR={[19, -2]} />
            <rect x="17" y="-12" width="22" height="22" rx="3" fill={isBw ? '#E2E8F0' : '#FACC15'} stroke={INK} strokeWidth="2" />
            <text x="28" y="3" textAnchor="middle" className="font-game" fontSize="9.5" fill={INK}>
              100
            </text>
          </g>
          <text x="150" y="25" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>
            100까지의 수 도감!
          </text>
          <text x="150" y="44" textAnchor="middle" className="font-game" fontSize="10" fill={isBw ? INK : '#EA580C'}>
            예순부터 백까지 한눈에 마스터!
          </text>

          <rect x="13" y="64" width="216" height="26" rx="2" fill={shadowInk} />
          <rect x="11" y="62" width="216" height="26" rx="2" fill={isInkSaving ? '#FFFFFF' : '#FEF08A'} stroke={INK} strokeWidth="2" />
          <text x="119" y="79" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            목표: 100까지 수의 자리·규칙 15장 수집!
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
            함정 2장만 피하면 100점 클리어!
          </text>
        </svg>
      );
    }

    /* 01: 60, 70, 80, 90 몇십 읽기 */
    case 'num100_tens_60_to_90': {
      const tens = [
        { num: '60', han: '육십', kor: '예순', c: '#2563EB', x: 35, y: 52 },
        { num: '70', han: '칠십', kor: '일흔', c: '#059669', x: 145, y: 52 },
        { num: '80', han: '팔십', kor: '여든', c: '#D97706', x: 35, y: 126 },
        { num: '90', han: '구십', kor: '아흔', c: '#DC2626', x: 145, y: 126 },
      ];
      return (
        <OpenStage inkMode={inkMode} tone="blue" tipBar="60 예순 · 70 일흔 · 80 여든 · 90 아흔!" hillTop={182}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            10이 6~9개 모이면 몇십!
          </text>
          {tens.map((item) => (
            <g key={item.num} transform={`translate(${item.x}, ${item.y})`}>
              <TenBundle x={0} y={8} h={34} bwMode={isBw} />
              <text x="15" y="-2" className="font-game" fontSize="22" fill={isBw ? INK : item.c}>
                {item.num}
              </text>
              <text x="16" y="16" className="font-game" fontSize="11" fill="#475569">
                {item.han} ·{' '}
                <tspan fill={isBw ? INK : item.c}>{item.kor}</tspan>
              </text>
            </g>
          ))}
          <Stickman x={122} y={142} scale={0.74} pose="happy" armL={[-16, -4]} armR={[16, -4]} />
        </OpenStage>
      );
    }

    /* 02: 51~99 읽고 쓰기 */
    case 'num100_make_60_to_99': {
      return (
        <OpenStage inkMode={inkMode} tone="blue" tipBar="10묶음 7개(70) + 낱개 5개 = 75 (일흔다섯)" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            10묶음 + 낱개 합체!
          </text>
          {/* 7 ten-bundles */}
          <g transform="translate(26, 78)">
            {Array.from({ length: 7 }).map((_, i) => (
              <TenBundle key={i} x={i * 15} y={0} h={42} bwMode={isBw} />
            ))}
            <text x="45" y="34" textAnchor="middle" className="font-game" fontSize="13" fill={isBw ? INK : '#B45309'}>
              70
            </text>
          </g>
          <text x="142" y="84" textAnchor="middle" className="font-game" fontSize="20" fill={INK}>
            +
          </text>
          {/* 5 ones cubes */}
          <g transform="translate(160, 56)">
            {Array.from({ length: 5 }).map((_, i) => {
              const cx = (i % 2) * 16;
              const cy = Math.floor(i / 2) * 15;
              return (
                <rect
                  key={i}
                  x={cx}
                  y={cy}
                  width="12"
                  height="12"
                  rx="2.5"
                  fill={isBw ? '#E2E8F0' : '#38BDF8'}
                  stroke={INK}
                  strokeWidth="1.6"
                />
              );
            })}
            <text x="15" y="56" textAnchor="middle" className="font-game" fontSize="13" fill={isBw ? INK : '#2563EB'}>
              5
            </text>
          </g>

          {/* Big result number + active Stickman holding 75 */}
          <Stickman x={64} y={136} scale={0.78} pose="sunglasses" armL={[-14, 14]} armR={[20, -2]} />
          <text x="148" y="152" textAnchor="middle" className="font-game" fontSize="34" fill={isBw ? INK : '#2563EB'}>
            75
          </text>
          <text x="148" y="172" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            칠십오 · 일흔다섯
          </text>
        </OpenStage>
      );
    }

    /* 03: 두 가지 읽기 짝짓기 함정 */
    case 'num100_korean_mix_trap': {
      return (
        <OpenStage inkMode={inkMode} tone="hazard" tipBar="70은 일흔! 칠십사 또는 일흔넷만 정답!" hillTop={178}>
          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="14.5" fill={isBw ? INK : '#DC2626'}>
            74를 어떻게 읽을까?
          </text>
          {/* Wrong reading */}
          <g transform="translate(24, 52)">
            <text x="38" y="18" textAnchor="middle" className="font-game" fontSize="17" fill={isBw ? INK : '#DC2626'}>
              여든넷!
            </text>
            <line x1="8" y1="6" x2="68" y2="24" stroke={isBw ? INK : '#DC2626'} strokeWidth="3" strokeLinecap="round" />
            <line x1="68" y1="6" x2="8" y2="24" stroke={isBw ? INK : '#DC2626'} strokeWidth="3" strokeLinecap="round" />
            <text x="38" y="42" textAnchor="middle" className="font-game" fontSize="10.5" fill="#64748B">
              여든은 80이야!
            </text>
          </g>
          {/* Right readings */}
          <g transform="translate(132, 48)">
            <text x="45" y="20" textAnchor="middle" className="font-game" fontSize="18" fill={isBw ? INK : '#059669'}>
              칠십사 O
            </text>
            <text x="45" y="45" textAnchor="middle" className="font-game" fontSize="18" fill={isBw ? INK : '#059669'}>
              일흔넷 O
            </text>
          </g>
          {/* Mixed mistake warning */}
          <text x="64" y="132" textAnchor="middle" className="font-game" fontSize="14" fill="#64748B">
            칠십넷 ❌
          </text>
          <Stickman x={115} y={134} scale={0.76} pose="panic" sweat armL={[-18, -8]} armR={[18, -8]} />
          <text x="180" y="140" textAnchor="middle" className="font-game" fontSize="28" fill={INK}>
            74
          </text>
        </OpenStage>
      );
    }

    /* 04: 십의 자리 vs 일의 자리 */
    case 'num100_place_value': {
      return (
        <OpenStage inkMode={inkMode} tone="gold" tipBar="84에서 앞 8은 80, 뒤 4는 4를 나타내!" hillTop={178}>
          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
            자리가 다르면 힘도 달라!
          </text>
          {/* Stickman lifting giant 80 */}
          <Stickman x={64} y={132} scale={0.8} pose="headband" armL={[-12, -16]} armR={[12, -16]} />
          <text x="66" y="78" textAnchor="middle" className="font-game" fontSize="42" fill={isBw ? INK : '#DC2626'}>
            8
          </text>
          <text x="66" y="98" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : '#DC2626'}>
            십의 자리
          </text>

          <text x="132" y="78" textAnchor="middle" className="font-game" fontSize="42" fill={isBw ? INK : '#2563EB'}>
            4
          </text>
          <text x="132" y="98" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : '#2563EB'}>
            일의 자리
          </text>

          {/* True values floating below right */}
          <text x="150" y="145" textAnchor="middle" className="font-game" fontSize="22" fill={isBw ? INK : '#DC2626'}>
            80
          </text>
          <text x="176" y="145" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>
            +
          </text>
          <text x="198" y="145" textAnchor="middle" className="font-game" fontSize="22" fill={isBw ? INK : '#2563EB'}>
            4
          </text>
          <text x="174" y="170" textAnchor="middle" className="font-game" fontSize="14" fill="#92400E">
            = 84!
          </text>
        </OpenStage>
      );
    }

    /* 05: 0 빼먹는 함정 */
    case 'num100_missing_zero_trap': {
      return (
        <OpenStage inkMode={inkMode} tone="hazard" tipBar="낱개가 0개면 일의 자리 0을 꼭 써서 90!" hillTop={178}>
          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            10묶음 9개, 낱개는 0개!
          </text>
          {/* 9 ten bundles */}
          <g transform="translate(22, 68)">
            {Array.from({ length: 9 }).map((_, i) => (
              <TenBundle key={i} x={i * 15} y={0} h={38} bwMode={isBw} />
            ))}
          </g>
          <text x="188" y="75" textAnchor="middle" className="font-game" fontSize="11.5" fill="#64748B">
            낱개 0개
          </text>
          {/* Wrong 9 vs Right 90 */}
          <text x="48" y="148" textAnchor="middle" className="font-game" fontSize="28" fill={isBw ? INK : '#DC2626'}>
            9?
          </text>
          <line x1="28" y1="126" x2="66" y2="152" stroke={isBw ? INK : '#DC2626'} strokeWidth="3" strokeLinecap="round" />

          <Stickman x={115} y={136} scale={0.78} pose="crying" armL={[-16, -4]} armR={[18, -6]} />

          <text x="184" y="152" textAnchor="middle" className="font-game" fontSize="34" fill={isBw ? INK : '#059669'}>
            90!
          </text>
          <circle cx="197" cy="140" r="16" fill="none" stroke={isBw ? INK : '#059669'} strokeWidth="2.4" strokeDasharray="3 2" />
        </OpenStage>
      );
    }

    /* 06: 99 다음 수 100 */
    case 'num100_ninety_nine_plus_one': {
      return (
        <OpenStage inkMode={inkMode} tone="gold" tipBar="99에 1을 더하면 10이 10개 모인 100(백)!" hillTop={180}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
            99 + 1 = 드디어 100!
          </text>
          <text x="36" y="76" textAnchor="middle" className="font-game" fontSize="24" fill={INK}>
            99
          </text>
          <text x="72" y="75" textAnchor="middle" className="font-game" fontSize="18" fill={isBw ? INK : '#EA580C'}>
            + 1
          </text>
          <path d="M 94 70 L 112 70" stroke={INK} strokeWidth="2.8" strokeLinecap="round" />
          <polygon points="118,70 110,65 110,75" fill={INK} />

          {/* Big 10x10 100-plate */}
          <g transform="translate(130, 38)">
            <rect x="0" y="0" width="70" height="70" rx="4" fill={isBw ? '#F1F5F9' : '#FEF08A'} stroke={INK} strokeWidth="2.2" />
            {Array.from({ length: 9 }).map((_, i) => (
              <g key={i}>
                <line x1={(i + 1) * 7} y1="0" x2={(i + 1) * 7} y2="70" stroke={isBw ? '#94A3B8' : '#EAB308'} strokeWidth="0.9" />
                <line x1="0" y1={(i + 1) * 7} x2="70" y2={(i + 1) * 7} stroke={isBw ? '#94A3B8' : '#EAB308'} strokeWidth="0.9" />
              </g>
            ))}
            <text x="35" y="43" textAnchor="middle" className="font-game" fontSize="24" fill={isBw ? INK : '#D97706'}>
              100
            </text>
          </g>

          <Stickman x={64} y={136} scale={0.78} pose="happy" armL={[-16, -6]} armR={[18, -10]} />
          <text x="155" y="152" textAnchor="middle" className="font-game" fontSize="20" fill={isBw ? INK : '#D97706'}>
            백 (10이 10개!)
          </text>
        </OpenStage>
      );
    }

    /* 07: 10개씩 묶어 세기 전략 */
    case 'num100_bundle_count_fast': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="10씩 6묶음(60) + 남은 3개 = 63 초스피드!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            올가미로 10묶음씩 쏙쏙!
          </text>
          {/* 6 lassoed circles with '10' */}
          {[
            { cx: 40, cy: 62 },
            { cx: 88, cy: 62 },
            { cx: 136, cy: 62 },
            { cx: 40, cy: 104 },
            { cx: 88, cy: 104 },
            { cx: 136, cy: 104 },
          ].map((g, idx) => (
            <g key={idx} transform={`translate(${g.cx}, ${g.cy})`}>
              <ellipse cx="0" cy="0" rx="19" ry="15" fill={isBw ? '#F1F5F9' : '#D1FAE5'} stroke={isBw ? INK : '#059669'} strokeWidth="2" strokeDasharray="3.5 2" />
              <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="13" fill={isBw ? INK : '#065F46'}>
                10
              </text>
            </g>
          ))}
          {/* 3 leftover balls */}
          <g transform="translate(185, 68)">
            <circle cx="0" cy="0" r="6" fill={isBw ? '#E2E8F0' : '#FACC15'} stroke={INK} strokeWidth="1.6" />
            <circle cx="16" cy="4" r="6" fill={isBw ? '#E2E8F0' : '#FACC15'} stroke={INK} strokeWidth="1.6" />
            <circle cx="8" cy="18" r="6" fill={isBw ? '#E2E8F0' : '#FACC15'} stroke={INK} strokeWidth="1.6" />
            <text x="8" y="37" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
              낱개 3
            </text>
          </g>

          <Stickman x={64} y={142} scale={0.72} pose="sunglasses" armL={[-15, 6]} armR={[20, -14]} />
          <text x="155" y="162" textAnchor="middle" className="font-game" fontSize="24" fill={isBw ? INK : '#059669'}>
            60 + 3 = 63!
          </text>
        </OpenStage>
      );
    }

    /* 08: 수 배열표 규칙 */
    case 'num100_number_chart': {
      const rows = [
        [51, 52, 53, 54],
        [61, 62, 63, 64],
        [71, 72, 73, 74],
      ];
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="오른쪽 → +1씩! 아래쪽 ↓ +10씩 커져!" hillTop={180}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            수 배열표 비밀 지도!
          </text>
          {/* Mini clean grid */}
          <g transform="translate(22, 38)">
            {rows.map((r, ri) =>
              r.map((val, ci) => {
                const x = ci * 36;
                const y = ri * 30;
                const hiRow = ri === 0;
                const hiCol = ci === 0;
                return (
                  <g key={val}>
                    <rect
                      x={x}
                      y={y}
                      width="36"
                      height="30"
                      fill={
                        isBw
                          ? hiRow || hiCol
                            ? '#E2E8F0'
                            : '#FFFFFF'
                          : hiRow
                          ? '#FEF08A'
                          : hiCol
                          ? '#A7F3D0'
                          : '#FFFFFF'
                      }
                      stroke={INK}
                      strokeWidth="1.5"
                    />
                    <text x={x + 18} y={y + 20} textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
                      {val}
                    </text>
                  </g>
                );
              })
            )}
            {/* Arrow Right +1 */}
            <path d="M 10 -8 L 132 -8" stroke={isBw ? INK : '#EA580C'} strokeWidth="2.4" strokeLinecap="round" />
            <polygon points="138,-8 129,-12 129,-4" fill={isBw ? INK : '#EA580C'} />
            {/* Arrow Down +10 */}
            <path d="M -9 8 L -9 76" stroke={isBw ? INK : '#059669'} strokeWidth="2.4" strokeLinecap="round" />
            <polygon points="-9,82 -13,73 -5,73" fill={isBw ? INK : '#059669'} />
          </g>

          <Stickman x={198} y={128} scale={0.76} pose="sunglasses" armL={[-20, -10]} armR={[12, 16]} />
          <text x="198" y="64" textAnchor="middle" className="font-game" fontSize="14" fill={isBw ? INK : '#EA580C'}>
            → +1
          </text>
          <text x="198" y="88" textAnchor="middle" className="font-game" fontSize="14" fill={isBw ? INK : '#059669'}>
            ↓ +10
          </text>
        </OpenStage>
      );
    }

    /* 09: 2씩 5씩 10씩 뛰어 세기 */
    case 'num100_skip_count_2_5_10': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="52-54-56(2씩) · 55-60-65(5씩) · 43-53-63(10씩)!" hillTop={180}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            규칙을 타면 점프가 빨라!
          </text>
          {/* Row 1: +2 */}
          <text x="24" y="54" className="font-game" fontSize="11.5" fill={isBw ? INK : '#2563EB'}>
            2씩 →
          </text>
          <text x="135" y="54" textAnchor="middle" className="font-game" fontSize="15.5" fill={INK}>
            52 · 54 · <tspan fill={isBw ? INK : '#2563EB'}>56</tspan> · 58
          </text>
          {/* Row 2: +5 */}
          <text x="24" y="90" className="font-game" fontSize="11.5" fill={isBw ? INK : '#EA580C'}>
            5씩 →
          </text>
          <text x="135" y="90" textAnchor="middle" className="font-game" fontSize="15.5" fill={INK}>
            55 · 60 · <tspan fill={isBw ? INK : '#EA580C'}>65</tspan> · 70
          </text>
          {/* Row 3: +10 */}
          <text x="24" y="126" className="font-game" fontSize="11.5" fill={isBw ? INK : '#059669'}>
            10씩→
          </text>
          <text x="135" y="126" textAnchor="middle" className="font-game" fontSize="15.5" fill={INK}>
            43 · 53 · <tspan fill={isBw ? INK : '#059669'}>63</tspan> · 73
          </text>

          {/* Stickman leaping with curved jump arc */}
          <path d="M 48 172 Q 112 138 175 168" fill="none" stroke={isBw ? INK : '#059669'} strokeWidth="2.2" strokeDasharray="4 3" />
          <Stickman x={112} y={136} scale={0.72} rotate={-12} pose="happy" armL={[-18, -8]} armR={[18, -8]} legL={[-12, 44]} legR={[14, 40]} />
        </OpenStage>
      );
    }

    /* 10: 1큰수/1작은수 & 10큰수/10작은수 */
    case 'num100_one_ten_more_less': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="가운데 67 기준 좌우 ±1, 위아래 ±10!" hillTop={180}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            십자가 4방향 이웃 수!
          </text>
          {/* Cross layout centered around (128, 102) */}
          <g transform="translate(132, 104)">
            {/* Center 67 */}
            <circle cx="0" cy="0" r="21" fill={isBw ? '#E2E8F0' : '#FEF08A'} stroke={INK} strokeWidth="2.2" />
            <text x="0" y="7" textAnchor="middle" className="font-game" fontSize="20" fill={INK}>
              67
            </text>
            {/* Up 57 (-10) */}
            <text x="0" y="-42" textAnchor="middle" className="font-game" fontSize="18" fill={isBw ? INK : '#059669'}>
              57
            </text>
            <text x="30" y="-43" className="font-game" fontSize="10" fill="#64748B">
              -10
            </text>
            {/* Down 77 (+10) */}
            <text x="0" y="54" textAnchor="middle" className="font-game" fontSize="18" fill={isBw ? INK : '#059669'}>
              77
            </text>
            <text x="30" y="53" className="font-game" fontSize="10" fill="#64748B">
              +10
            </text>
            {/* Left 66 (-1) */}
            <text x="-52" y="7" textAnchor="middle" className="font-game" fontSize="18" fill={isBw ? INK : '#2563EB'}>
              66
            </text>
            <text x="-52" y="-12" textAnchor="middle" className="font-game" fontSize="9.5" fill="#64748B">
              -1
            </text>
            {/* Right 68 (+1) */}
            <text x="52" y="7" textAnchor="middle" className="font-game" fontSize="18" fill={isBw ? INK : '#2563EB'}>
              68
            </text>
            <text x="52" y="-12" textAnchor="middle" className="font-game" fontSize="9.5" fill="#64748B">
              +1
            </text>
          </g>
          <Stickman x={34} y={136} scale={0.76} pose="sunglasses" armL={[-12, 16]} armR={[20, -10]} />
        </OpenStage>
      );
    }

    /* 11: 크기 비교 */
    case 'num100_compare_size': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="69 vs 71 → 십의 자리 7이 크므로 69 < 71!" hillTop={178}>
          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            앞자리(십의 자리)가 왕!
          </text>
          {/* 69 vs 71 on tilted seesaw */}
          <line x1="34" y1="126" x2="206" y2="148" stroke={INK} strokeWidth="4" strokeLinecap="round" />
          <polygon points="120,137 110,162 130,162" fill={isBw ? '#CBD5E1' : '#059669'} stroke={INK} strokeWidth="2" />

          {/* Left 69 (lighter) */}
          <text x="56" y="102" textAnchor="middle" className="font-game" fontSize="34" fill={INK}>
            <tspan fill={isBw ? INK : '#64748B'}>6</tspan>9
          </text>
          {/* Crocodile mouth < */}
          <text x="120" y="104" textAnchor="middle" className="font-game" fontSize="30" fill={isBw ? INK : '#EA580C'}>
            {'<'}
          </text>
          {/* Right 71 (heavier!) */}
          <text x="184" y="120" textAnchor="middle" className="font-game" fontSize="36" fill={INK}>
            <tspan fill={isBw ? INK : '#059669'}>7</tspan>1
          </text>
          <text x="184" y="76" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : '#059669'}>
            7이 더 크다!
          </text>

          <Stickman x={56} y={142} scale={0.68} pose="headband" armL={[-12, 10]} armR={[18, -14]} />
        </OpenStage>
      );
    }

    /* 12: 짝수와 홀수 */
    case 'num100_even_odd_100': {
      return (
        <OpenStage inkMode={inkMode} tone="violet" tipBar="끝자리 0·2·4·6·8 = 짝수! 1·3·5·7·9 = 홀수!" hillTop={178}>
          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            큰 수도 맨 끝자리만 확인!
          </text>
          {/* Even 78 */}
          <text x="64" y="74" textAnchor="middle" className="font-game" fontSize="32" fill={INK}>
            7<tspan fill={isBw ? INK : '#2563EB'}>8</tspan>
          </text>
          <text x="64" y="96" textAnchor="middle" className="font-game" fontSize="13" fill={isBw ? INK : '#2563EB'}>
            짝수 (둘씩 딱!)
          </text>

          {/* Odd 89 */}
          <text x="176" y="74" textAnchor="middle" className="font-game" fontSize="32" fill={INK}>
            8<tspan fill={isBw ? INK : '#EA580C'}>9</tspan>
          </text>
          <text x="176" y="96" textAnchor="middle" className="font-game" fontSize="13" fill={isBw ? INK : '#EA580C'}>
            홀수 (1개 남음!)
          </text>

          {/* 100 */}
          <text x="178" y="152" textAnchor="middle" className="font-game" fontSize="22" fill={isBw ? INK : '#059669'}>
            100 → 짝수!
          </text>

          {/* Stickman holding magnifying glass inspecting */}
          <Stickman x={64} y={136} scale={0.78} pose="sunglasses" armL={[-16, 10]} armR={[20, -10]} />
          <circle cx="94" cy="118" r="11" fill={isBw ? '#FFFFFF' : '#EDE9FE'} stroke={INK} strokeWidth="2.2" />
          <line x1="84" y1="126" x2="88" y2="123" stroke={INK} strokeWidth="2.6" strokeLinecap="round" />
        </OpenStage>
      );
    }

    /* 13: 최종 보스 */
    case 'num100_boss': {
      return (
        <OpenStage inkMode={inkMode} tone="hazard" tipBar="80과 90 사이 + 일의 자리 6 = 암호 86!" hillTop={178}>
          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#DC2626'}>
            보스 미션: 100층 금고 암호!
          </text>
          {/* Clues floating clearly */}
          <text x="32" y="54" className="font-game" fontSize="12" fill={INK}>
            ① 80보다 크고 90보다 작아!
          </text>
          <text x="32" y="76" className="font-game" fontSize="12" fill={isBw ? INK : '#2563EB'}>
            ② 일의 자리는 6이야!
          </text>

          {/* Vault Lock */}
          <g transform="translate(174, 134)">
            <rect x="-34" y="-34" width="68" height="62" rx="10" fill={isBw ? '#E2E8F0' : '#334155'} stroke={INK} strokeWidth="2.6" />
            <circle cx="0" cy="-4" r="21" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
            <text x="0" y="4" textAnchor="middle" className="font-game" fontSize="22" fill={isBw ? INK : '#DC2626'}>
              86
            </text>
          </g>

          <HeroJMan variant="karate_kick" x={66} y={136} scale={0.85} bwMode={isBw} />
        </OpenStage>
      );
    }

    /* 14: 칭찬 카드 */
    case 'num100_praise':
    default: {
      return (
        <OpenStage inkMode={inkMode} tone="gold" tipBar="1부터 100까지 100점 정복! 축하해!" hillTop={178}>
          <text x="120" y="25" textAnchor="middle" className="font-game" fontSize="16" fill={isBw ? INK : '#B45309'}>
            100까지의 수 100점 클리어!
          </text>
          <HeroJMan variant="super_stand" x={84} y={132} scale={0.92} bwMode={isBw} />
          <text x="172" y="102" textAnchor="middle" className="font-game" fontSize="42" fill={isBw ? INK : '#EA580C'}>
            100
          </text>
          <text x="172" y="128" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            예순~백 완주!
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
