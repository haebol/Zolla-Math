import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';
import { HeroJMan } from './HeroJManVariants';

interface Mul2_1ComicSceneProps {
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

/* Group of 3 small dots inside a dashed lasso */
const GroupOf3: React.FC<{ x: number; y: number; color?: string; label?: string; bwMode?: boolean }> = ({
  x,
  y,
  color = '#FDBA74',
  label,
  bwMode = false,
}) => (
  <g transform={`translate(${x}, ${y})`}>
    <ellipse cx="0" cy="0" rx="20" ry="15" fill={bwMode ? '#FFFFFF' : '#FFF7ED'} stroke={bwMode ? INK : '#EA580C'} strokeWidth="2" strokeDasharray="3 2" />
    <circle cx="-8" cy="2" r="4.8" fill={bwMode ? '#CBD5E1' : color} stroke={INK} strokeWidth="1.4" />
    <circle cx="0" cy="-5" r="4.8" fill={bwMode ? '#CBD5E1' : color} stroke={INK} strokeWidth="1.4" />
    <circle cx="8" cy="2" r="4.8" fill={bwMode ? '#CBD5E1' : color} stroke={INK} strokeWidth="1.4" />
    {label && (
      <text x="0" y="28" textAnchor="middle" className="font-game" fontSize="11.5" fill={bwMode ? INK : '#EA580C'}>
        {label}
      </text>
    )}
  </g>
);

export const Mul2_1ComicScene: React.FC<Mul2_1ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const isBw = inkMode === 'bw_worksheet';
  const softBg = (c: string) => (isInkSaving ? '#FFFFFF' : c);
  const shadowInk = isInkSaving ? '#CBD5E1' : INK;

  switch (sceneType) {
    /* 00: 도감 설명서 */
    case 'mul2_1_guide': {
      const legend = [
        { color: '#2563EB', tag: '기본', rank: '★ N', desc: '묶어 세기 · 동수누가 덧셈식 (2장)' },
        { color: '#059669', tag: '필살', rank: '★★ R', desc: '배열 2식 · 수직선 · 생활 이야기 (3장)' },
        { color: '#D97706', tag: '핵심·도전', rank: '★★★ SR', desc: '몇 배 · × 기호 · 다른 묶음 (3장)' },
        { color: '#EA580C', tag: '함정', rank: '★★★ SR', desc: '+vs× · 자리 뜻 · + 개수 함정 (3장)' },
        { color: '#0F172A', tag: '보스·칭찬', rank: '★★★★ SSR', desc: '달걀판 보스 · 곱셈 마스터 (2장)' },
      ];
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F8FAFC')} />
          <g transform="translate(36, 42)">
            <Stickman x={0} y={0} scale={0.72} pose="sunglasses" armL={[-16, 12]} armR={[20, -4]} />
            <text x="29" y="5" textAnchor="middle" className="font-game" fontSize="24" fill={isBw ? INK : '#EA580C'}>
              ×
            </text>
          </g>
          <text x="152" y="25" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>
            2-1 곱셈 도감 설명서!
          </text>
          <text x="152" y="44" textAnchor="middle" className="font-game" fontSize="10" fill={isBw ? INK : '#EA580C'}>
            구구단 전에 원리부터 1초 컷!
          </text>

          <rect x="13" y="64" width="216" height="26" rx="2" fill={shadowInk} />
          <rect x="11" y="62" width="216" height="26" rx="2" fill={isInkSaving ? '#FFFFFF' : '#FEF08A'} stroke={INK} strokeWidth="2" />
          <text x="119" y="79" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            목표: 묶어 세기~× 기호 14장 수집!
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
            함정 3장만 피하면 구구단도 거뜬해!
          </text>
        </svg>
      );
    }

    /* 01: 묶어 세기 */
    case 'mul2_1_group_count': {
      return (
        <OpenStage inkMode={inkMode} tone="blue" tipBar="3개씩 4묶음 → 3, 6, 9, 12로 뛰어 세기!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            3개씩 올가미로 묶어 세자!
          </text>
          <GroupOf3 x={42} y={64} label="3" bwMode={isBw} />
          <GroupOf3 x={94} y={64} label="6" bwMode={isBw} />
          <GroupOf3 x={146} y={64} label="9" bwMode={isBw} />
          <GroupOf3 x={198} y={64} label="12" bwMode={isBw} />
          <Stickman x={64} y={138} scale={0.76} pose="happy" armL={[-16, 4]} armR={[24, -14]} />
          <text x="158" y="152" textAnchor="middle" className="font-game" fontSize="22" fill={isBw ? INK : '#1D4ED8'}>
            모두 12개!
          </text>
        </OpenStage>
      );
    }

    /* 02: 동수누가 덧셈식 */
    case 'mul2_1_repeated_add': {
      return (
        <OpenStage inkMode={inkMode} tone="blue" tipBar="3개씩 4묶음 = 3 + 3 + 3 + 3 = 12!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            같은 수 3을 4번 더하기!
          </text>
          <GroupOf3 x={42} y={60} bwMode={isBw} />
          <GroupOf3 x={94} y={60} bwMode={isBw} />
          <GroupOf3 x={146} y={60} bwMode={isBw} />
          <GroupOf3 x={198} y={60} bwMode={isBw} />
          <text x="120" y="106" textAnchor="middle" className="font-game" fontSize="22" fill={isBw ? INK : '#2563EB'}>
            3 + 3 + 3 + 3 = 12
          </text>
          <Stickman x={64} y={142} scale={0.72} pose="sunglasses" armL={[-14, 10]} armR={[24, -14]} />
          <text x="158" y="154" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            3이 딱 4번 등장!
          </text>
        </OpenStage>
      );
    }

    /* 03: 몇의 몇 배 */
    case 'mul2_1_times_as_many': {
      return (
        <OpenStage inkMode={inkMode} tone="gold" tipBar="3의 4배 = 3이 4묶음 = 12!" hillTop={178}>
          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>
            ‘3의 4배’는 무슨 뜻일까?
          </text>
          <GroupOf3 x={42} y={66} label="1배" bwMode={isBw} />
          <GroupOf3 x={94} y={66} label="2배" bwMode={isBw} />
          <GroupOf3 x={146} y={66} label="3배" bwMode={isBw} />
          <GroupOf3 x={198} y={66} label="4배" bwMode={isBw} />
          <Stickman x={64} y={140} scale={0.76} pose="headband" armL={[-12, 14]} armR={[24, -14]} />
          <text x="158" y="150" textAnchor="middle" className="font-game" fontSize="22" fill={isBw ? INK : '#D97706'}>
            3의 4배 = 12!
          </text>
        </OpenStage>
      );
    }

    /* 04: × 기호 탄생 */
    case 'mul2_1_x_symbol_birth': {
      return (
        <OpenStage inkMode={inkMode} tone="gold" tipBar="3+3+3+3 = 3 × 4 = 12 (3 곱하기 4는 12)!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            길쭉한 덧셈식을 1초로 줄이기!
          </text>
          <text x="120" y="54" textAnchor="middle" className="font-game" fontSize="18" fill="#64748B">
            3 + 3 + 3 + 3 = 12
          </text>
          <text x="120" y="76" textAnchor="middle" className="font-game" fontSize="16" fill={isBw ? INK : '#EA580C'}>
            ↓ × 기호 변신! ↓
          </text>
          <text x="120" y="112" textAnchor="middle" className="font-game" fontSize="34" fill={INK}>
            <tspan fill={isBw ? INK : '#2563EB'}>3</tspan>{' '}
            <tspan fill={isBw ? INK : '#EA580C'}>×</tspan>{' '}
            <tspan fill={isBw ? INK : '#059669'}>4</tspan> = 12
          </text>
          <Stickman x={54} y={140} scale={0.74} pose="happy" armL={[-14, 10]} armR={[24, -14]} />
          <text x="156" y="154" textAnchor="middle" className="font-game" fontSize="12.5" fill={INK}>
            3 곱하기 4는 12와 같습니다
          </text>
        </OpenStage>
      );
    }

    /* 05: + vs × 함정 */
    case 'mul2_1_plus_vs_mul_trap': {
      return (
        <OpenStage inkMode={inkMode} tone="hazard" tipBar="3 × 4는 3 + 4(7) X! 3을 4번 더한 12 O!" hillTop={178}>
          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="14" fill={isBw ? INK : '#DC2626'}>
            + 와 × 를 절대 헷갈리지 마!
          </text>
          <text x="64" y="72" textAnchor="middle" className="font-game" fontSize="22" fill={isBw ? INK : '#DC2626'}>
            3 + 4 = 7 ❌
          </text>
          <line x1="22" y1="54" x2="106" y2="76" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.8" strokeLinecap="round" />

          <text x="174" y="72" textAnchor="middle" className="font-game" fontSize="24" fill={isBw ? INK : '#059669'}>
            3 × 4 = 12 O
          </text>
          <Stickman x={74} y={136} scale={0.78} pose="panic" sweat armL={[-18, -6]} armR={[18, -6]} />
          <text x="166" y="150" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
            3+3+3+3 = 12야!
          </text>
        </OpenStage>
      );
    }

    /* 06: 앞/뒤 숫자 뜻 함정 */
    case 'mul2_1_order_meaning_trap': {
      return (
        <OpenStage inkMode={inkMode} tone="hazard" tipBar="(한 묶음 크기) × (묶음 수) → 3개씩 4접시 = 3 × 4!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#EA580C'}>
            앞자리·뒷자리 뜻 구분하기!
          </text>
          <text x="120" y="76" textAnchor="middle" className="font-game" fontSize="38" fill={INK}>
            <tspan fill={isBw ? INK : '#2563EB'}>3</tspan> ×{' '}
            <tspan fill={isBw ? INK : '#059669'}>4</tspan>
          </text>
          <text x="72" y="106" textAnchor="middle" className="font-game" fontSize="12.5" fill={isBw ? INK : '#2563EB'}>
            한 접시에 3개
          </text>
          <text x="168" y="106" textAnchor="middle" className="font-game" fontSize="12.5" fill={isBw ? INK : '#059669'}>
            접시 4묶음
          </text>
          <Stickman x={64} y={140} scale={0.74} pose="crying" armL={[-16, -4]} armR={[20, -14]} />
          <text x="158" y="152" textAnchor="middle" className="font-game" fontSize="14" fill={isBw ? INK : '#DC2626'}>
            4 × 3 (의미 다름!)
          </text>
        </OpenStage>
      );
    }

    /* 07: + 기호 개수 세기 함정 */
    case 'mul2_1_count_plus_trap': {
      return (
        <OpenStage inkMode={inkMode} tone="hazard" tipBar="5 + 5 + 5 → ‘+’는 2개여도 숫자 5는 3개! 5 × 3!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#DC2626'}>
            ‘+’ 개수만 세면 낚인다!
          </text>
          <text x="120" y="66" textAnchor="middle" className="font-game" fontSize="28" fill={INK}>
            <tspan fill={isBw ? INK : '#2563EB'}>5</tspan> +{' '}
            <tspan fill={isBw ? INK : '#2563EB'}>5</tspan> +{' '}
            <tspan fill={isBw ? INK : '#2563EB'}>5</tspan>
          </text>
          <text x="64" y="106" textAnchor="middle" className="font-game" fontSize="18" fill={isBw ? INK : '#DC2626'}>
            5 × 2? ❌
          </text>
          <text x="174" y="106" textAnchor="middle" className="font-game" fontSize="20" fill={isBw ? INK : '#059669'}>
            5 × 3 = 15 O!
          </text>
          <Stickman x={120} y={140} scale={0.74} pose="panic" sweat armL={[-16, -6]} armR={[16, -6]} />
        </OpenStage>
      );
    }

    /* 08: 가로·세로 배열 곱셈식 2개 */
    case 'mul2_1_array_two_ways': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="가로로 보면 4 × 3 = 12, 세로로 보면 3 × 4 = 12!" hillTop={178}>
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            가로·세로 2가지 곱셈식!
          </text>
          {/* 3 rows x 4 cols dot array */}
          <g transform="translate(50, 44)">
            {[0, 1, 2].map((r) =>
              [0, 1, 2, 3].map((c) => (
                <circle
                  key={`${r}-${c}`}
                  cx={c * 24}
                  cy={r * 22}
                  r="7.5"
                  fill={isBw ? '#E2E8F0' : '#34D399'}
                  stroke={INK}
                  strokeWidth="1.8"
                />
              ))
            )}
          </g>
          <text x="178" y="60" textAnchor="middle" className="font-game" fontSize="14.5" fill={isBw ? INK : '#059669'}>
            가로: 4 × 3
          </text>
          <text x="178" y="84" textAnchor="middle" className="font-game" fontSize="14.5" fill={isBw ? INK : '#2563EB'}>
            세로: 3 × 4
          </text>
          <Stickman x={64} y={140} scale={0.74} pose="sunglasses" armL={[-14, 10]} armR={[24, -14]} />
          <text x="160" y="152" textAnchor="middle" className="font-game" fontSize="22" fill={isBw ? INK : '#059669'}>
            둘 다 = 12!
          </text>
        </OpenStage>
      );
    }

    /* 09: 수직선 뛰어 세기 */
    case 'mul2_1_number_line_jump': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="0에서 5칸씩 3번 점프 → 5 × 3 = 15!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            수직선 5칸씩 점프!
          </text>
          {/* Number line 0..15 */}
          <g transform="translate(24, 92)">
            <line x1="0" y1="0" x2="192" y2="0" stroke={INK} strokeWidth="2.6" />
            {[0, 5, 10, 15].map((num, idx) => {
              const x = idx * 62;
              return (
                <g key={num}>
                  <line x1={x} y1="-6" x2={x} y2="6" stroke={INK} strokeWidth="2.2" />
                  <text x={x} y="20" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
                    {num}
                  </text>
                </g>
              );
            })}
            {/* 3 jump arcs */}
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <path
                  d={`M ${i * 62} -2 Q ${i * 62 + 31} -36 ${(i + 1) * 62} -2`}
                  fill="none"
                  stroke={isBw ? INK : '#059669'}
                  strokeWidth="2.4"
                  strokeDasharray="4 2"
                />
                <text x={i * 62 + 31} y="-26" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : '#059669'}>
                  +5
                </text>
              </g>
            ))}
          </g>
          <Stickman x={64} y={142} scale={0.72} rotate={-10} pose="happy" armL={[-16, -6]} armR={[16, -6]} legL={[-10, 42]} legR={[12, 38]} />
          <text x="158" y="156" textAnchor="middle" className="font-game" fontSize="22" fill={isBw ? INK : '#059669'}>
            5 × 3 = 15!
          </text>
        </OpenStage>
      );
    }

    /* 10: 생활 속 곱셈 이야기 */
    case 'mul2_1_story_to_mul': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="자전거 1대에 바퀴 2개 × 4대 = 2 × 4 = 8개!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            자전거 4대의 바퀴는 몇 개?
          </text>
          {/* 4 pairs of bicycle wheels */}
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(${40 + i * 52}, 68)`}>
              <circle cx="-10" cy="0" r="8" fill={isBw ? '#FFFFFF' : '#D1FAE5'} stroke={INK} strokeWidth="2.2" />
              <circle cx="10" cy="0" r="8" fill={isBw ? '#FFFFFF' : '#D1FAE5'} stroke={INK} strokeWidth="2.2" />
              <line x1="-10" y1="0" x2="10" y2="0" stroke={isBw ? INK : '#059669'} strokeWidth="2" />
              <text x="0" y="22" textAnchor="middle" className="font-game" fontSize="10.5" fill={isBw ? INK : '#059669'}>
                2개
              </text>
            </g>
          ))}
          <Stickman x={64} y={138} scale={0.74} pose="sunglasses" armL={[-14, 12]} armR={[24, -14]} />
          <text x="158" y="152" textAnchor="middle" className="font-game" fontSize="24" fill={isBw ? INK : '#059669'}>
            2 × 4 = 8개!
          </text>
        </OpenStage>
      );
    }

    /* 11: 묶음 크기 다르면 불가 */
    case 'mul2_1_unequal_group_check': {
      return (
        <OpenStage inkMode={inkMode} tone="violet" tipBar="2 + 2 + 3은 수가 달라서 곱셈식 X! 같은 수만 가능!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            곱셈식으로 바로 바꿀 수 있을까?
          </text>
          <text x="120" y="64" textAnchor="middle" className="font-game" fontSize="24" fill={INK}>
            2 + 2 + <tspan fill={isBw ? INK : '#DC2626'}>3</tspan> = 7
          </text>
          <text x="120" y="96" textAnchor="middle" className="font-game" fontSize="15.5" fill={isBw ? INK : '#7C3AED'}>
            묶음 수가 달라서 2 × 3 ❌!
          </text>
          <Stickman x={64} y={138} scale={0.76} pose="headband" armL={[-16, -4]} armR={[20, -10]} />
          <text x="160" y="152" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>
            같은 수일 때만 ×!
          </text>
        </OpenStage>
      );
    }

    /* 12: 최종 보스 */
    case 'mul2_1_boss': {
      return (
        <OpenStage inkMode={inkMode} tone="hazard" tipBar="달걀 6개씩 3줄 → 6 × 3 = 18개! 보스 클리어!" hillTop={178}>
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#DC2626'}>
            보스 미션: 달걀판 총 개수는?
          </text>
          {/* 3 x 6 egg tray */}
          <g transform="translate(46, 38)">
            <rect x="-10" y="-8" width="164" height="62" rx="6" fill={isBw ? '#F1F5F9' : '#FED7AA'} stroke={INK} strokeWidth="2.2" />
            {[0, 1, 2].map((r) =>
              [0, 1, 2, 3, 4, 5].map((c) => (
                <ellipse
                  key={`${r}-${c}`}
                  cx={c * 24 + 12}
                  cy={r * 18 + 6}
                  rx="7.5"
                  ry="6"
                  fill="#FFFFFF"
                  stroke={INK}
                  strokeWidth="1.6"
                />
              ))
            )}
          </g>
          <HeroJMan variant="karate_kick" x={66} y={140} scale={0.82} bwMode={isBw} />
          <text x="164" y="150" textAnchor="middle" className="font-game" fontSize="22" fill={isBw ? INK : '#DC2626'}>
            6 × 3 = 18!
          </text>
        </OpenStage>
      );
    }

    /* 13: 칭찬 카드 */
    case 'mul2_1_praise':
    default: {
      return (
        <OpenStage inkMode={inkMode} tone="gold" tipBar="묶어 세기부터 × 기호까지 100점 정복! 축하해!" hillTop={178}>
          <text x="120" y="25" textAnchor="middle" className="font-game" fontSize="15.5" fill={isBw ? INK : '#B45309'}>
            2-1 곱셈 완전 정복!
          </text>
          <HeroJMan variant="super_stand" x={84} y={132} scale={0.92} bwMode={isBw} />
          <text x="172" y="102" textAnchor="middle" className="font-game" fontSize="40" fill={isBw ? INK : '#EA580C'}>
            ×
          </text>
          <text x="172" y="128" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            구구단 출동 준비 끝!
          </text>
        </OpenStage>
      );
    }
  }
};
