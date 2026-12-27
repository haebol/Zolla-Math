import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';
import { HeroJMan } from './HeroJManVariants';

interface Len2_1ComicSceneProps {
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

/* Reusable clean ruler bar */
const RulerBar: React.FC<{
  x: number;
  y: number;
  width: number;
  startNum: number;
  count: number;
  bwMode?: boolean;
  edgePad?: number;
  highlightIdx?: number[];
  brokenLeft?: boolean;
}> = ({ x, y, width, startNum, count, bwMode = false, edgePad = 10, highlightIdx = [], brokenLeft = false }) => {
  const step = (width - edgePad * 2) / count;
  return (
    <g transform={`translate(${x}, ${y})`}>
      {brokenLeft ? (
        <polygon
          points={`-4,0 ${width},0 ${width},28 -4,28 2,21 -4,14 2,7`}
          fill={bwMode ? '#FFFFFF' : '#FEF08A'}
          stroke={INK}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      ) : (
        <rect x="0" y="0" width={width} height="28" rx="3" fill={bwMode ? '#FFFFFF' : '#FEF08A'} stroke={INK} strokeWidth="2" />
      )}
      {Array.from({ length: count + 1 }).map((_, i) => {
        const tx = edgePad + i * step;
        const num = startNum + i;
        const isHi = highlightIdx.includes(num);
        return (
          <g key={i}>
            <line x1={tx} y1="0" x2={tx} y2={isHi ? 14 : 10} stroke={isHi && !bwMode ? '#DC2626' : INK} strokeWidth={isHi ? 2.4 : 1.5} />
            {i < count && (
              <line x1={tx + step / 2} y1="0" x2={tx + step / 2} y2="6" stroke="#64748B" strokeWidth="1" />
            )}
            <text
              x={tx}
              y="22.5"
              textAnchor="middle"
              className="font-game"
              fontSize="9.5"
              fill={isHi && !bwMode ? '#DC2626' : INK}
            >
              {num}
            </text>
          </g>
        );
      })}
    </g>
  );
};

export const Len2_1ComicScene: React.FC<Len2_1ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const isBw = inkMode === 'bw_worksheet';
  const softBg = (c: string) => (isInkSaving ? '#FFFFFF' : c);
  const shadowInk = isInkSaving ? '#CBD5E1' : INK;

  switch (sceneType) {
    /* 00: 도감 설명서 */
    case 'len2_1_guide': {
      const legend = [
        { color: '#2563EB', tag: '기본', rank: '★ N', desc: '뼘·클립 재기 · 내 손 어림 (2장)' },
        { color: '#059669', tag: '필살', rank: '★★ R', desc: '눈금 0 · 선분 긋기 · 약 ○ cm · 생활 (4장)' },
        { color: '#D97706', tag: '핵심·도전', rank: '★★★ SR', desc: '1 cm 탄생 · 띠 길이 비교 (2장)' },
        { color: '#EA580C', tag: '함정', rank: '★★★ SR', desc: '다른 뼘 · 자 끝 · 부러진 자 (3장)' },
        { color: '#0F172A', tag: '보스·칭찬', rank: '★★★★ SSR', desc: '부러진 자 암호 · cm 정복 (2장)' },
      ];
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F8FAFC')} />
          <g transform="translate(36, 42)">
            <Stickman x={0} y={0} scale={0.72} pose="sunglasses" armL={[-16, 12]} armR={[20, -4]} />
            <rect x="17" y="-12" width="28" height="10" rx="2" fill={isBw ? '#E2E8F0' : '#FACC15'} stroke={INK} strokeWidth="1.6" />
          </g>
          <text x="152" y="25" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>
            2-1 길이 재기 도감!
          </text>
          <text x="152" y="44" textAnchor="middle" className="font-game" fontSize="10" fill={isBw ? INK : '#059669'}>
            뼘부터 1 cm 자 사용까지 마스터!
          </text>

          <rect x="13" y="64" width="216" height="26" rx="2" fill={shadowInk} />
          <rect x="11" y="62" width="216" height="26" rx="2" fill={isInkSaving ? '#FFFFFF' : '#FEF08A'} stroke={INK} strokeWidth="2" />
          <text x="119" y="79" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            목표: cm 읽기·긋기·어림 14장 수집!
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
            눈금 0과 부러진 자 함정만 피하자!
          </text>
        </svg>
      );
    }

    /* 01: 임의 단위(뼘, 클립) */
    case 'len2_1_body_units': {
      return (
        <OpenStage inkMode={inkMode} tone="blue" tipBar="같은 물건(클립·지우개·뼘)을 빈틈없이 이어서 재기!" hillTop={178}>
          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            클립을 나란히 이어 붙여 봐!
          </text>
          {/* Pencil */}
          <g transform="translate(36, 56)">
            <rect x="0" y="0" width="144" height="16" rx="2" fill={isBw ? '#E2E8F0' : '#FDE047'} stroke={INK} strokeWidth="2" />
            <polygon points="144,0 166,8 144,16" fill={isBw ? '#FFFFFF' : '#FDBA74'} stroke={INK} strokeWidth="2" />
            <polygon points="160,5.8 166,8 160,10.2" fill={INK} />
          </g>
          {/* 4 clips aligned right below */}
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={`translate(${36 + i * 41.5}, 84)`}>
              <rect x="0" y="0" width="40" height="14" rx="7" fill="none" stroke={isBw ? INK : '#2563EB'} strokeWidth="2.8" />
              <text x="20" y="28" textAnchor="middle" className="font-game" fontSize="11" fill={isBw ? INK : '#2563EB'}>
                {i + 1}
              </text>
            </g>
          ))}
          <Stickman x={54} y={136} scale={0.76} pose="happy" armL={[-16, 4]} armR={[24, -14]} />
          <text x="152" y="152" textAnchor="middle" className="font-game" fontSize="20" fill={isBw ? INK : '#1D4ED8'}>
            클립 4개 길이!
          </text>
        </OpenStage>
      );
    }

    /* 02: 사람마다 뼘이 달라지는 함정 */
    case 'len2_1_different_span_trap': {
      return (
        <OpenStage inkMode={inkMode} tone="hazard" tipBar="단위가 다르면 숫자가 달라! 모두가 같은 cm 필요!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#DC2626'}>
            같은 책상인데 왜 숫자가 달라?!
          </text>
          {/* Desk bar */}
          <rect x="28" y="48" width="184" height="16" rx="3" fill={isBw ? '#E2E8F0' : '#FDBA74'} stroke={INK} strokeWidth="2" />
          {/* Big spans (3) */}
          <g transform="translate(28, 72)">
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M ${i * 61.3 + 2} 8 Q ${i * 61.3 + 30.6} -4 ${i * 61.3 + 59} 8`} fill="none" stroke={isBw ? INK : '#2563EB'} strokeWidth="2.6" />
            ))}
            <text x="92" y="22" textAnchor="middle" className="font-game" fontSize="12" fill={isBw ? INK : '#2563EB'}>
              어른 3뼘 (큰 단위 → 숫자 ↓)
            </text>
          </g>
          {/* Small spans (5) */}
          <g transform="translate(28, 102)">
            {[0, 1, 2, 3, 4].map((i) => (
              <path key={i} d={`M ${i * 36.8 + 2} 8 Q ${i * 36.8 + 18.4} -2 ${i * 36.8 + 35} 8`} fill="none" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.4" />
            ))}
            <text x="92" y="22" textAnchor="middle" className="font-game" fontSize="12" fill={isBw ? INK : '#DC2626'}>
              아이 5뼘 (작은 단위 → 숫자 ↑)
            </text>
          </g>

          <Stickman x={64} y={142} scale={0.72} pose="panic" sweat armL={[-16, -6]} armR={[16, -6]} />
          <text x="158" y="160" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>
            공통 단위 cm 탄생!
          </text>
        </OpenStage>
      );
    }

    /* 03: 1 cm 약속 */
    case 'len2_1_one_cm': {
      return (
        <OpenStage inkMode={inkMode} tone="gold" tipBar="1 cm = 1 센티미터! 새끼손가락 폭과 비슷해!" hillTop={178}>
          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>
            약속! 세계 공통 1 cm!
          </text>
          {/* Magnified 1 cm span */}
          <g transform="translate(120, 76)">
            <line x1="-54" y1="0" x2="54" y2="0" stroke={isBw ? INK : '#D97706'} strokeWidth="4" strokeLinecap="round" />
            <line x1="-54" y1="-16" x2="-54" y2="16" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
            <line x1="54" y1="-16" x2="54" y2="16" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
            <text x="0" y="-16" textAnchor="middle" className="font-game" fontSize="28" fill={isBw ? INK : '#EA580C'}>
              1 cm
            </text>
            <text x="0" y="26" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
              읽기: 1 센티미터
            </text>
          </g>
          <Stickman x={54} y={134} scale={0.78} pose="sunglasses" armL={[-12, 14]} armR={[24, -14]} />
          <text x="158" y="152" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#92400E'}>
            새끼손가락 너비 ≈ 1 cm
          </text>
        </OpenStage>
      );
    }

    /* 04: 자로 길이 재기 (0 맞춤) */
    case 'len2_1_ruler_zero': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="한쪽 끝을 눈금 0에 딱! 반대쪽 숫자 7 → 7 cm!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            눈금 0에 딱 맞춰 재기!
          </text>
          {/* Crayon from 0 to 7 */}
          <g transform="translate(30, 56)">
            <rect x="0" y="0" width="160" height="18" rx="3" fill={isBw ? '#E2E8F0' : '#34D399'} stroke={INK} strokeWidth="2.2" />
            <line x1="0" y1="18" x2="0" y2="30" stroke={isBw ? INK : '#DC2626'} strokeWidth="2" strokeDasharray="3 2" />
            <line x1="160" y1="18" x2="160" y2="30" stroke={isBw ? INK : '#059669'} strokeWidth="2" strokeDasharray="3 2" />
          </g>
          <RulerBar x={20} y={84} width={180} startNum={0} count={7} edgePad={10} highlightIdx={[0, 7]} bwMode={isBw} />
          <Stickman x={54} y={138} scale={0.74} pose="happy" armL={[-16, 4]} armR={[24, -14]} />
          <text x="152" y="152" textAnchor="middle" className="font-game" fontSize="26" fill={isBw ? INK : '#059669'}>
            7 cm!
          </text>
        </OpenStage>
      );
    }

    /* 05: 자 맨 끝(모서리)에 맞추는 함정 */
    case 'len2_1_ruler_edge_trap': {
      return (
        <OpenStage inkMode={inkMode} tone="hazard" tipBar="자 플라스틱 끝 ❌ → 숫자 0 눈금선에 딱 맞추기!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#DC2626'}>
            자 맨 끝에 맞추면 땡!
          </text>
          {/* Stick wrongly aligned to x=20 (plastic edge) instead of x=34 (0 mark) */}
          <rect x="20" y="56" width="110" height="16" rx="2" fill={isBw ? '#CBD5E1' : '#FCA5A5'} stroke={isBw ? INK : '#DC2626'} strokeWidth="2.2" />
          <line x1="20" y1="50" x2="20" y2="86" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.2" strokeDasharray="2 2" />
          <text x="48" y="46" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : '#DC2626'}>
            여기 ❌ (끝)
          </text>
          <text x="130" y="46" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : '#059669'}>
            0선 맞추기!
          </text>
          <RulerBar x={20} y={84} width={196} startNum={0} count={6} edgePad={18} highlightIdx={[0]} bwMode={isBw} />
          <Stickman x={74} y={140} scale={0.74} pose="crying" armL={[-16, -4]} armR={[20, -14]} />
          <text x="166" y="152" textAnchor="middle" className="font-game" fontSize="14.5" fill={isBw ? INK : '#DC2626'}>
            꼭 ‘0’에 맞춰!
          </text>
        </OpenStage>
      );
    }

    /* 06: 부러진 자 함정 (2 -> 7) */
    case 'len2_1_broken_ruler_trap': {
      return (
        <OpenStage inkMode={inkMode} tone="hazard" tipBar="2에서 7까지 → 7 cm X! 7 − 2 = 5 cm!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#DC2626'}>
            0이 없는 부러진 자! 몇 cm?
          </text>
          {/* Object from 2 to 7 */}
          <rect x="30" y="54" width="150" height="17" rx="3" fill={isBw ? '#E2E8F0' : '#FDBA74'} stroke={INK} strokeWidth="2.2" />
          <line x1="30" y1="71" x2="30" y2="82" stroke={isBw ? INK : '#DC2626'} strokeWidth="2" strokeDasharray="2 2" />
          <line x1="180" y1="71" x2="180" y2="82" stroke={isBw ? INK : '#DC2626'} strokeWidth="2" strokeDasharray="2 2" />
          <RulerBar x={18} y={82} width={202} startNum={2} count={6} edgePad={12} highlightIdx={[2, 7]} brokenLeft bwMode={isBw} />
          <Stickman x={54} y={138} scale={0.74} pose="panic" sweat armL={[-16, -4]} armR={[20, -10]} />
          <text x="152" y="148" textAnchor="middle" className="font-game" fontSize="24" fill={isBw ? INK : '#059669'}>
            7 − 2 = 5 cm!
          </text>
          <text x="152" y="168" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : '#DC2626'}>
            (7 cm라고 쓰면 땡 ❌)
          </text>
        </OpenStage>
      );
    }

    /* 07: 선분 긋기 (0 -> 8) */
    case 'len2_1_draw_length': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="0과 8에 점 콕콕 찍고 반듯하게 이으면 8 cm!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            8 cm 선분 긋는 3단계!
          </text>
          <line x1="28" y1="62" x2="212" y2="62" stroke={isBw ? INK : '#059669'} strokeWidth="4.2" strokeLinecap="round" />
          <circle cx="28" cy="62" r="5.5" fill={isBw ? INK : '#DC2626'} stroke="#FFFFFF" strokeWidth="1.5" />
          <circle cx="212" cy="62" r="5.5" fill={isBw ? INK : '#DC2626'} stroke="#FFFFFF" strokeWidth="1.5" />
          <text x="120" y="50" textAnchor="middle" className="font-game" fontSize="14.5" fill={isBw ? INK : '#059669'}>
            8 cm 딱 완성!
          </text>
          <RulerBar x={18} y={80} width={204} startNum={0} count={8} edgePad={10} highlightIdx={[0, 8]} bwMode={isBw} />
          <Stickman x={64} y={140} scale={0.74} pose="headband" armL={[-12, 14]} armR={[24, -18]} />
          <text x="160" y="150" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            점 콕! 자로 쫙!
          </text>
        </OpenStage>
      );
    }

    /* 08: 약 ○ cm */
    case 'len2_1_about_cm': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="5와 6 사이에서 6에 더 가까우면 ‘약 6 cm’!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            딱 안 맞을 땐 가까운 눈금!
          </text>
          {/* Bar ending at ~5.8 */}
          <rect x="28" y="54" width="166" height="17" rx="3" fill={isBw ? '#E2E8F0' : '#6EE7B7'} stroke={INK} strokeWidth="2.2" />
          <line x1="194" y1="50" x2="194" y2="86" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.2" strokeDasharray="3 2" />
          <text x="194" y="45" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : '#059669'}>
            6에 가깝다!
          </text>
          <RulerBar x={18} y={82} width={204} startNum={0} count={6} edgePad={10} highlightIdx={[5, 6]} bwMode={isBw} />
          <Stickman x={54} y={140} scale={0.74} pose="sunglasses" armL={[-14, 10]} armR={[22, -10]} />
          <text x="152" y="154" textAnchor="middle" className="font-game" fontSize="24" fill={isBw ? INK : '#059669'}>
            약 6 cm!
          </text>
        </OpenStage>
      );
    }

    /* 09: 내 손으로 어림하기 */
    case 'len2_1_estimate_body': {
      return (
        <OpenStage inkMode={inkMode} tone="blue" tipBar="새끼손가락≈1 cm · 한 뼘≈12~15 cm 기억!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            내 몸에 숨은 센티미터!
          </text>
          <g transform="translate(56, 76)">
            <rect x="-10" y="-26" width="20" height="44" rx="10" fill={isBw ? '#FFFFFF' : '#DBEAFE'} stroke={INK} strokeWidth="2.2" />
            <line x1="-14" y1="-34" x2="14" y2="-34" stroke={isBw ? INK : '#2563EB'} strokeWidth="2.6" />
            <text x="0" y="-42" textAnchor="middle" className="font-game" fontSize="12" fill={isBw ? INK : '#2563EB'}>
              약 1 cm
            </text>
            <text x="0" y="34" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
              새끼손가락 폭
            </text>
          </g>
          <g transform="translate(174, 78)">
            <path d="M -38 0 L 38 0" stroke={isBw ? INK : '#EA580C'} strokeWidth="3.2" strokeLinecap="round" />
            <line x1="-38" y1="-10" x2="-38" y2="10" stroke={INK} strokeWidth="2.4" />
            <line x1="38" y1="-10" x2="38" y2="10" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-14" textAnchor="middle" className="font-game" fontSize="14" fill={isBw ? INK : '#EA580C'}>
              약 12~15 cm
            </text>
            <text x="0" y="26" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
              쫙 편 한 뼘
            </text>
          </g>
          <Stickman x={118} y={138} scale={0.72} pose="happy" armL={[-20, -4]} armR={[20, -4]} />
        </OpenStage>
      );
    }

    /* 10: 생활 물건 길이 어림 */
    case 'len2_1_estimate_objects': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="지우개≈5 cm · 크레파스≈8 cm · 연필≈18 cm!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            우리 필통 속 길이 감각!
          </text>
          {/* Eraser */}
          <rect x="28" y="48" width="44" height="16" rx="2" fill={isBw ? '#FFFFFF' : '#93C5FD'} stroke={INK} strokeWidth="2" />
          <text x="138" y="61" className="font-game" fontSize="14" fill={isBw ? INK : '#2563EB'}>
            지우개 ≈ 5 cm
          </text>
          {/* Crayon */}
          <rect x="28" y="80" width="66" height="14" rx="2" fill={isBw ? '#E2E8F0' : '#FCA5A5'} stroke={INK} strokeWidth="2" />
          <text x="138" y="92" className="font-game" fontSize="14" fill={isBw ? INK : '#EA580C'}>
            크레파스 ≈ 8 cm
          </text>
          {/* Pencil */}
          <rect x="28" y="112" width="112" height="12" rx="2" fill={isBw ? '#CBD5E1' : '#FDE047'} stroke={INK} strokeWidth="2" />
          <polygon points="140,112 154,118 140,124" fill={isBw ? '#FFFFFF' : '#FDBA74'} stroke={INK} strokeWidth="1.8" />
          <text x="166" y="123" className="font-game" fontSize="12.5" fill={isBw ? INK : '#059669'}>
            ≈18cm
          </text>

          <Stickman x={64} y={142} scale={0.7} pose="sunglasses" armL={[-16, 4]} armR={[24, -10]} />
        </OpenStage>
      );
    }

    /* 11: 색종이 띠 길이 비교 */
    case 'len2_1_compare_tapes': {
      return (
        <OpenStage inkMode={inkMode} tone="violet" tipBar="12 cm − 9 cm = 빨간 띠가 3 cm 더 길어!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            얼마나 더 길까? 빼기 비교!
          </text>
          {/* Red tape 12 cm */}
          <rect x="28" y="48" width="168" height="22" rx="3" fill={isBw ? '#CBD5E1' : '#FCA5A5'} stroke={INK} strokeWidth="2" />
          <text x="92" y="64" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>
            12 cm
          </text>
          {/* Blue tape 9 cm */}
          <rect x="28" y="80" width="126" height="22" rx="3" fill={isBw ? '#FFFFFF' : '#93C5FD'} stroke={INK} strokeWidth="2" />
          <text x="91" y="96" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>
            9 cm
          </text>
          {/* Difference bracket */}
          <line x1="154" y1="74" x2="196" y2="74" stroke={isBw ? INK : '#7C3AED'} strokeWidth="2.8" />
          <text x="175" y="100" textAnchor="middle" className="font-game" fontSize="13" fill={isBw ? INK : '#7C3AED'}>
            +3 cm!
          </text>
          <Stickman x={64} y={136} scale={0.76} pose="headband" armL={[-12, 12]} armR={[24, -14]} />
          <text x="156" y="152" textAnchor="middle" className="font-game" fontSize="20" fill={isBw ? INK : '#7C3AED'}>
            12 − 9 = 3 cm
          </text>
        </OpenStage>
      );
    }

    /* 12: 최종 보스 */
    case 'len2_1_boss': {
      return (
        <OpenStage inkMode={inkMode} tone="hazard" tipBar="4에서 11까지 → 11 − 4 = 7 cm 열쇠 완성!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#DC2626'}>
            보스 미션: 부러진 자의 열쇠!
          </text>
          <rect x="28" y="50" width="176" height="16" rx="4" fill={isBw ? '#E2E8F0' : '#FACC15'} stroke={INK} strokeWidth="2.2" />
          <text x="116" y="45" textAnchor="middle" className="font-game" fontSize="12" fill={isBw ? INK : '#DC2626'}>
            4부터 11까지! 진짜 길이는?
          </text>
          <RulerBar x={18} y={76} width={206} startNum={4} count={7} edgePad={10} highlightIdx={[4, 11]} brokenLeft bwMode={isBw} />
          <HeroJMan variant="karate_kick" x={66} y={140} scale={0.82} bwMode={isBw} />
          <text x="164" y="150" textAnchor="middle" className="font-game" fontSize="22" fill={isBw ? INK : '#DC2626'}>
            11−4 = 7 cm!
          </text>
        </OpenStage>
      );
    }

    /* 13: 칭찬 카드 */
    case 'len2_1_praise':
    default: {
      return (
        <OpenStage inkMode={inkMode} tone="gold" tipBar="cm 측정부터 어림까지 100점 클리어! 축하해!" hillTop={178}>
          <text x="120" y="25" textAnchor="middle" className="font-game" fontSize="15.5" fill={isBw ? INK : '#B45309'}>
            2-1 길이 재기 완전 정복!
          </text>
          <HeroJMan variant="super_stand" x={84} y={132} scale={0.92} bwMode={isBw} />
          <text x="172" y="102" textAnchor="middle" className="font-game" fontSize="34" fill={isBw ? INK : '#059669'}>
            1 cm
          </text>
          <text x="172" y="128" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
            자 사용 마스터!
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
