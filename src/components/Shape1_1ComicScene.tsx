import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';
import { HeroJMan, HeroJManVariant } from './HeroJManVariants';

interface Shape1_1ComicSceneProps {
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
  blindfold?: boolean;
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
  blindfold = false,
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
      {blindfold ? (
        <g>
          <rect x={-headR + 0.5} y="-6" width={headR * 2 - 1} height="8" rx="1.5" fill="#F97316" stroke={INK} strokeWidth="1.5" />
          <path d="M -4 6 Q 0 9 4 6" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        </g>
      ) : pose === 'sunglasses' ? (
        <g>
          <rect x="-10" y="-4" width="9" height="6" rx="1" fill={INK} />
          <rect x="1" y="-4" width="9" height="6" rx="1" fill={INK} />
          <line x1="-1" y1="-1" x2="1" y2="-1" stroke={INK} strokeWidth="2" />
          <path d="M -5 6 Q 0 10 6 5" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </g>
      ) : pose === 'happy' ? (
        <g>
          <path d="M -7 -3 Q -4.5 -6 -2 -3" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M 2 -3 Q 4.5 -6 7 -3" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M -5 3 Q 0 10 5 3 Z" fill="#FCA5A5" stroke={INK} strokeWidth="1.6" />
        </g>
      ) : pose === 'headband' ? (
        <g>
          <line x1="-8" y1="-3" x2="-2" y2="-1" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="8" y1="-3" x2="2" y2="-1" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="-5" cy="1" r="1.6" fill={INK} />
          <circle cx="5" cy="1" r="1.6" fill={INK} />
          <path d="M -4 6 L 4 6" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </g>
      ) : pose === 'panic' ? (
        <g>
          <circle cx="-5" cy="-2" r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <circle cx="5" cy="-2" r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.8" />
          <circle cx="-5" cy="-2" r="1" fill={INK} />
          <circle cx="5" cy="-2" r="1" fill={INK} />
          <ellipse cx="0" cy="6" rx="3.5" ry="4" fill="#FCA5A5" stroke={INK} strokeWidth="1.6" />
        </g>
      ) : (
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

/* Crisp 3D Isometric Cube/Box */
const Box3D: React.FC<{ x: number; y: number; w?: number; h?: number; d?: number; fillFront: string; fillTop: string; fillSide: string }> = ({
  x,
  y,
  w = 34,
  h = 34,
  d = 12,
  fillFront,
  fillTop,
  fillSide,
}) => (
  <g transform={`translate(${x}, ${y})`}>
    <polygon points={`${-w / 2},${-h / 2} ${w / 2},${-h / 2} ${w / 2 + d},${-h / 2 - d * 0.7} ${-w / 2 + d},${-h / 2 - d * 0.7}`} fill={fillTop} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
    <polygon points={`${w / 2},${-h / 2} ${w / 2 + d},${-h / 2 - d * 0.7} ${w / 2 + d},${h / 2 - d * 0.7} ${w / 2},${h / 2}`} fill={fillSide} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} fill={fillFront} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
  </g>
);

/* Crisp 3D Upright Cylinder */
const Cylinder3D: React.FC<{ x: number; y: number; rx?: number; h?: number; bodyFill: string; topFill: string }> = ({
  x,
  y,
  rx = 16,
  h = 38,
  bodyFill,
  topFill,
}) => (
  <g transform={`translate(${x}, ${y})`}>
    <path d={`M ${-rx} ${-h / 2} L ${-rx} ${h / 2} A ${rx} 6 0 0 0 ${rx} ${h / 2} L ${rx} ${-h / 2} Z`} fill={bodyFill} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
    <ellipse cx="0" cy={-h / 2} rx={rx} ry="6" fill={topFill} stroke={INK} strokeWidth="2" />
  </g>
);

/* Crisp 3D Ball / Sphere */
const Ball3D: React.FC<{ x: number; y: number; r?: number; fill: string; bwMode?: boolean }> = ({
  x,
  y,
  r = 18,
  fill,
  bwMode = false,
}) => (
  <g transform={`translate(${x}, ${y})`}>
    <circle cx="0" cy="0" r={r} fill={fill} stroke={INK} strokeWidth="2.2" />
    <path d={`M ${-r * 0.72} ${-r * 0.2} Q 0 ${r * 0.4} ${r * 0.72} ${-r * 0.2}`} fill="none" stroke={bwMode ? '#64748B' : '#FFFFFF'} strokeWidth="2" opacity="0.85" />
    <path d={`M ${-r * 0.25} ${-r * 0.75} Q ${r * 0.25} 0 ${-r * 0.2} ${r * 0.78}`} fill="none" stroke={bwMode ? '#64748B' : '#FFFFFF'} strokeWidth="1.8" opacity="0.8" />
    <circle cx={-r * 0.35} cy={-r * 0.35} r={r * 0.16} fill="#FFFFFF" opacity="0.7" />
  </g>
);

export const Shape1_1ComicScene: React.FC<Shape1_1ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const isBw = inkMode === 'bw_worksheet';
  const softBg = (c: string) => (isInkSaving ? '#FFFFFF' : c);
  const shadowInk = isInkSaving ? '#CBD5E1' : INK;

  switch (sceneType) {
    /* 00: 도감 설명서 */
    case 'shape1_1_guide': {
      const legend = [
        { color: '#2563EB', tag: '기본·원리', rank: '★ N', desc: '상자 · 둥근 기둥 · 공 · 촉감 (4장)' },
        { color: '#059669', tag: '필살', rank: '★★ R', desc: '굴리기·밀기 · 쌓기 · 로봇 (3장)' },
        { color: '#D97706', tag: '핵심·도전', rank: '★★★ SR', desc: '3대장 총출동 · 다른 모양 (2장)' },
        { color: '#EA580C', tag: '함정', rank: '★★★ SR', desc: '기둥 눕히기 · 납작 상자 (2장)' },
        { color: '#0F172A', tag: '보스·칭찬', rank: '★★★★ SSR', desc: '성 쌓기 보스 · 완주 보상 (2장)' },
      ];
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F8FAFC')} />
          <g transform="translate(38, 42)">
            <Stickman x={0} y={0} scale={0.74} pose="sunglasses" armL={[-16, 12]} armR={[16, 8]} />
            <Box3D x={-21} y={4} w={13} h={13} d={5} fillFront={isBw ? '#FFFFFF' : '#93C5FD'} fillTop="#DBEAFE" fillSide="#60A5FA" />
            <Ball3D x={21} y={2} r={8.5} fill={isBw ? '#E2E8F0' : '#FACC15'} bwMode={isBw} />
          </g>
          <text x="150" y="25" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
            여러 가지 모양 도감!
          </text>
          <text x="150" y="44" textAnchor="middle" className="font-game" fontSize="10" fill={isBw ? INK : '#EA580C'}>
            상자 · 둥근 기둥 · 공 3대장!
          </text>

          <rect x="13" y="64" width="216" height="26" rx="2" fill={shadowInk} />
          <rect x="11" y="62" width="216" height="26" rx="2" fill={isInkSaving ? '#FFFFFF' : '#FEF08A'} stroke={INK} strokeWidth="2" />
          <text x="119" y="79" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            순서: 3대장 → 굴리기·쌓기 → 함정 → 성 쌓기
          </text>

          <rect x="13" y="100" width="216" height="120" rx="2" fill={shadowInk} />
          <rect x="11" y="98" width="216" height="120" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          {legend.map((row, idx) => {
            const ry = 120 + idx * 21;
            return (
              <g key={row.tag}>
                <rect x="19" y={ry - 8} width="8.5" height="8.5" rx="1" fill={row.color} stroke={INK} strokeWidth="1.2" />
                <text x="32" y={ry} className="font-game" fontSize="9.2" fill={row.color}>
                  {row.tag}
                </text>
                <text x="86" y={ry} className="font-mono-num font-bold" fontSize="7.6" fill={INK}>
                  {row.rank}
                </text>
                <text x="129" y={ry} className="font-body font-bold" fontSize="8" fill="#475569">
                  {row.desc}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    /* 01: 세 가지 모양 가족 총출동! — Hero J-man introducing floating 3D Box, Cylinder, Sphere */
    case 'shape1_1_three_families': {
      return (
        <OpenStage inkMode={inkMode} tone="gold" tipBar="입체 모양 3대장: 상자 · 둥근 기둥 · 공!" hillTop={176}>
          <Box3D
            x={42}
            y={72}
            w={34}
            h={34}
            d={12}
            fillFront={isBw ? '#FFFFFF' : '#60A5FA'}
            fillTop={isBw ? '#F8FAFC' : '#BFDBFE'}
            fillSide={isBw ? '#E2E8F0' : '#3B82F6'}
          />
          <text x="44" y="114" textAnchor="middle" className="font-game" fontSize="13" fill={isBw ? INK : '#1D4ED8'}>
            상자 모양
          </text>

          <Cylinder3D
            x={120}
            y={68}
            rx={18}
            h={36}
            bodyFill={isBw ? '#FFFFFF' : '#34D399'}
            topFill={isBw ? '#E2E8F0' : '#A7F3D0'}
          />
          <text x="120" y="114" textAnchor="middle" className="font-game" fontSize="13" fill={isBw ? INK : '#047857'}>
            둥근 기둥
          </text>

          <Ball3D x={196} y={70} r={21} fill={isBw ? '#FFFFFF' : '#FB923C'} bwMode={isBw} />
          <text x="196" y="114" textAnchor="middle" className="font-game" fontSize="13" fill={isBw ? INK : '#C2410C'}>
            공 모양
          </text>

          {/* Cheerful guide J-man presenting all 3 with wide arms */}
          <Stickman
            x={120}
            y={144}
            scale={0.72}
            pose="sunglasses"
            armL={[-24, 6]}
            armR={[24, 6]}
            legL={[-10, 46]}
            legR={[10, 46]}
          />
          <text x="44" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10" fill="#475569">
            주사위·책
          </text>
          <text x="196" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10" fill="#475569">
            축구공·구슬
          </text>
        </OpenStage>
      );
    }

    /* 02: 상자 모양 (뾰족·편평!) — J-man touching sharp vertex & flat face of tissue box */
    case 'shape1_1_box_shape': {
      return (
        <OpenStage inkMode={inkMode} tone="blue" tipBar="뾰족한 부분과 편평한 부분이 있는 상자 모양!" hillTop={178}>
          <Box3D
            x={106}
            y={94}
            w={62}
            h={54}
            d={22}
            fillFront={isBw ? '#FFFFFF' : '#93C5FD'}
            fillTop={isBw ? '#F8FAFC' : '#DBEAFE'}
            fillSide={isBw ? '#E2E8F0' : '#60A5FA'}
          />
          {/* Sharp corner highlight */}
          <circle cx="75" cy="67" r="6" fill="none" stroke="#EF4444" strokeWidth="2.4" />
          <path d="M 48 48 L 69 62" stroke="#EF4444" strokeWidth="2.4" strokeLinecap="round" />
          <text x="46" y="39" textAnchor="middle" className="font-game" fontSize="12" fill={isBw ? INK : '#DC2626'}>
            뾰족!
          </text>

          {/* Flat face palm arrow */}
          <text x="106" y="99" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            편평!
          </text>

          {/* J-man touching the flat side with hand! */}
          <Stickman
            x={198}
            y={122}
            scale={0.76}
            pose="happy"
            armL={[-38, -2]}
            armR={[14, 18]}
            legL={[-8, 50]}
            legR={[8, 50]}
          />
          <text x="44" y="160" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : '#1D4ED8'}>
            주사위 · 지우개 · 책
          </text>
        </OpenStage>
      );
    }

    /* 03: 둥근 기둥 모양 — J-man hugging giant glue-stick cylinder pointing at flat ends + round side */
    case 'shape1_1_cylinder_shape': {
      return (
        <OpenStage inkMode={inkMode} tone="blue" tipBar="위·아래는 편평! 옆은 둥근 기둥 모양!" hillTop={178}>
          <Cylinder3D
            x={96}
            y={96}
            rx={34}
            h={74}
            bodyFill={isBw ? '#FFFFFF' : '#6EE7B7'}
            topFill={isBw ? '#E2E8F0' : '#A7F3D0'}
          />
          {/* Top flat circle arrow */}
          <path d="M 150 42 L 118 54" stroke="#2563EB" strokeWidth="2.4" strokeLinecap="round" />
          <text x="188" y="45" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : '#1D4ED8'}>
            위아래=편평!
          </text>

          {/* Curved side arrow */}
          <path d="M 74 96 Q 96 108 118 96" fill="none" stroke="#EA580C" strokeWidth="2.5" strokeDasharray="3 2" />
          <text x="96" y="124" textAnchor="middle" className="font-game" fontSize="12" fill={isBw ? INK : '#C2410C'}>
            옆은 둥글둥글!
          </text>

          {/* J-man hugging/patting cylinder */}
          <Stickman
            x={186}
            y={114}
            scale={0.78}
            pose="sunglasses"
            armL={[-48, -10]}
            armR={[14, 18]}
            legL={[-8, 50]}
            legR={[8, 50]}
          />
          <text x="96" y="166" textAnchor="middle" className="font-game" fontSize="11" fill={isBw ? INK : '#047857'}>
            딱풀 · 캔 · 휴지심
          </text>
        </OpenStage>
      );
    }

    /* 04: 공 모양 — J-man balancing wobbling on top of giant soccer ball! */
    case 'shape1_1_ball_shape': {
      return (
        <OpenStage inkMode={inkMode} tone="blue" tipBar="뾰족·편평이 전혀 없이 다 둥근 공 모양!" hillTop={178}>
          {/* Giant rolling ball */}
          <Ball3D x={118} y={136} r={38} fill={isBw ? '#FFFFFF' : '#FB923C'} bwMode={isBw} />
          {/* Motion curve */}
          <path d="M 60 158 Q 48 140 58 120" fill="none" stroke="#EA580C" strokeWidth="2.2" strokeDasharray="3 3" />
          <path d="M 176 158 Q 188 140 178 120" fill="none" stroke="#EA580C" strokeWidth="2.2" strokeDasharray="3 3" />

          {/* Balancing J-man wobbling on top of ball! */}
          <Stickman
            x={118}
            y={54}
            scale={0.68}
            rotate={-8}
            pose="panic"
            sweat
            armL={[-24, 6]}
            armR={[24, 12]}
            legL={[-10, 46]}
            legR={[10, 46]}
          />
          <text x="44" y="48" textAnchor="middle" className="font-game" fontSize="12" fill={isBw ? INK : '#DC2626'}>
            미끄러져!!
          </text>
          <text x="196" y="48" textAnchor="middle" className="font-game" fontSize="12" fill={isBw ? INK : '#1D4ED8'}>
            다 둥글어!
          </text>
          <text x="192" y="166" textAnchor="middle" className="font-game" fontSize="11" fill="#475569">
            축구공 · 귤 · 구슬
          </text>
        </OpenStage>
      );
    }

    /* 05: 굴리기 vs 밀기 실험 — Ramp race! Ball & lying cylinder roll, Box slides! */
    case 'shape1_1_roll_vs_slide': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="둥글면 데굴데굴 굴림! 편평하면 슥 밀림!" hillTop={180}>
          {/* Ramp triangle */}
          <polygon points="18,168 18,68 158,168" fill={isInkSaving ? '#F8FAFC' : '#D1FAE5'} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />

          {/* J-man at top of ramp pushing */}
          <Stickman
            x={26}
            y={34}
            scale={0.56}
            pose="headband"
            armL={[-12, 16]}
            armR={[22, 12]}
            legL={[-7, 46]}
            legR={[8, 46]}
          />

          {/* Rolling Ball */}
          <Ball3D x={106} y={114} r={14} fill={isBw ? '#FFFFFF' : '#FB923C'} bwMode={isBw} />
          <path d="M 122 104 Q 134 108 130 120" fill="none" stroke="#EA580C" strokeWidth="2.2" />
          <text x="188" y="96" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#EA580C'}>
            데굴데굴!
          </text>

          {/* Sliding Box at bottom */}
          <Box3D x={182} y={148} w={26} h={24} d={8} fillFront={isBw ? '#FFFFFF' : '#60A5FA'} fillTop="#DBEAFE" fillSide="#3B82F6" />
          <line x1="138" y1="154" x2="160" y2="154" stroke="#2563EB" strokeWidth="2.4" strokeDasharray="4 2" />
          <text x="184" y="122" textAnchor="middle" className="font-game" fontSize="12" fill={isBw ? INK : '#1D4ED8'}>
            상자는 슥—!
          </text>
        </OpenStage>
      );
    }

    /* 06: 높이 쌓기 대결 — Left: Tall Box + Cylinder tower O vs Right: Box on Ball crash X! */
    case 'shape1_1_stack_tower': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="상자·세운 기둥은 튼튼! 공 위엔 와르르!" hillTop={178}>
          {/* Left stable tower */}
          <Box3D x={56} y={144} w={36} h={28} d={10} fillFront={isBw ? '#FFFFFF' : '#60A5FA'} fillTop="#DBEAFE" fillSide="#3B82F6" />
          <Cylinder3D x={58} y={102} rx={15} h={32} bodyFill={isBw ? '#FFFFFF' : '#34D399'} topFill="#A7F3D0" />
          <Ball3D x={58} y={70} r={12} fill={isBw ? '#FFFFFF' : '#FACC15'} bwMode={isBw} />
          <text x="58" y="42" textAnchor="middle" className="font-game" fontSize="14" fill={isBw ? INK : '#047857'}>
            성공! ⭕
          </text>

          <line x1="118" y1="24" x2="118" y2="174" stroke="#CBD5E1" strokeWidth="1.6" strokeDasharray="4 3" />

          {/* Right collapsing stack (Ball on bottom!) */}
          <Ball3D x={170} y={152} r={17} fill={isBw ? '#FFFFFF' : '#FB923C'} bwMode={isBw} />
          <g transform="translate(174, 114) rotate(24)">
            <Box3D x={0} y={0} w={28} h={22} d={8} fillFront={isBw ? '#FFFFFF' : '#FCA5A5'} fillTop="#FEE2E2" fillSide="#EF4444" />
          </g>
          <text x="174" y="42" textAnchor="middle" className="font-game" fontSize="14" fill={isBw ? INK : '#DC2626'}>
            와르르! ❌
          </text>
          <Stickman
            x={214}
            y={122}
            scale={0.62}
            pose="panic"
            sweat
            armL={[-16, 4]}
            armR={[14, 10]}
            legL={[-8, 46]}
            legR={[8, 46]}
          />
        </OpenStage>
      );
    }

    /* 07: 둥근 기둥의 두 얼굴 함정 — Upright = Stack O vs Sideways = Roll O */
    case 'shape1_1_cylinder_stance_trap': {
      return (
        <OpenStage inkMode={inkMode} tone="hazard" tipBar="세우면 쌓고! 눕히면 굴러가는 변신 모양!" hillTop={178}>
          {/* Left: Upright cylinder -> Stack */}
          <Cylinder3D x={52} y={76} rx={18} h={42} bodyFill={isBw ? '#FFFFFF' : '#34D399'} topFill="#A7F3D0" />
          <text x="52" y="122" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#047857'}>
            세우면 쌓기!
          </text>

          {/* Center puzzled J-man */}
          <Stickman
            x={120}
            y={104}
            scale={0.7}
            pose="panic"
            sweat
            armL={[-20, 6]}
            armR={[20, 6]}
            legL={[-8, 46]}
            legR={[8, 46]}
          />
          <text x="120" y="34" textAnchor="middle" className="font-game" fontSize="12.5" fill={isBw ? INK : '#DC2626'}>
            같은 둥근 기둥인데?!
          </text>

          {/* Right: Lying cylinder horizontally -> Rolls! */}
          <g transform="translate(188, 76) rotate(90)">
            <Cylinder3D x={0} y={0} rx={18} h={42} bodyFill={isBw ? '#FFFFFF' : '#FB923C'} topFill="#FED7AA" />
          </g>
          <path d="M 164 98 Q 188 108 212 98" fill="none" stroke="#EA580C" strokeWidth="2.2" strokeDasharray="3 2" />
          <text x="188" y="124" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#EA580C'}>
            눕히면 굴림!
          </text>
        </OpenStage>
      );
    }

    /* 08: 길쭉·납작해도 상자 모양? — Tall milk carton & flat notebook are STILL Box shapes! */
    case 'shape1_1_tall_thin_box_trap': {
      return (
        <OpenStage inkMode={inkMode} tone="hazard" tipBar="길쭉해도 납작해도 뾰족+편평이면 상자 모양!" hillTop={178}>
          {/* Tall narrow milk carton box */}
          <Box3D x={54} y={84} w={24} h={64} d={10} fillFront={isBw ? '#FFFFFF' : '#93C5FD'} fillTop="#DBEAFE" fillSide="#60A5FA" />
          <text x="58" y="138" textAnchor="middle" className="font-game" fontSize="12" fill={isBw ? INK : '#1D4ED8'}>
            길쭉 ⭕
          </text>

          {/* Thin flat notebook box */}
          <Box3D x={120} y={96} w={42} h={14} d={14} fillFront={isBw ? '#FFFFFF' : '#FDE047'} fillTop="#FEF9C3" fillSide="#FACC15" />
          <text x="122" y="138" textAnchor="middle" className="font-game" fontSize="12" fill={isBw ? INK : '#B45309'}>
            납작 ⭕
          </text>

          {/* Hero J-man stamping YES on both! */}
          <Stickman
            x={194}
            y={104}
            scale={0.72}
            pose="headband"
            armL={[-24, 2]}
            armR={[14, 16]}
            legL={[-8, 46]}
            legR={[8, 46]}
          />
          <text x="120" y="34" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#DC2626'}>
            다 똑같은 상자 모양이야!
          </text>
        </OpenStage>
      );
    }

    /* 09: 안 보고 만져서 맞히기 — Blindfolded J-man reaching into bag feeling cylinder */
    case 'shape1_1_touch_feeler_quiz': {
      return (
        <OpenStage inkMode={inkMode} tone="blue" tipBar="편평 + 둥근 촉감이 함께면? 둥근 기둥 모양!" hillTop={178}>
          {/* Blindfolded J-man reaching into Mystery Box/Bag */}
          <Stickman
            x={64}
            y={108}
            scale={0.76}
            pose="sunglasses"
            blindfold
            armL={[-16, 18]}
            armR={[44, 12]}
            legL={[-8, 48]}
            legR={[8, 48]}
          />

          {/* Open Mystery Bag / Curtain showing hidden Cylinder */}
          <path d="M 110 56 Q 112 36 164 36 Q 214 36 216 56 L 222 146 Q 164 158 104 146 Z" fill={isInkSaving ? '#F8FAFC' : '#FEF9C3'} stroke={INK} strokeWidth="2.4" strokeDasharray="5 3" />
          <Cylinder3D x={164} y={92} rx={22} h={46} bodyFill={isBw ? '#FFFFFF' : '#34D399'} topFill="#A7F3D0" />

          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="12.5" fill={isBw ? INK : '#1D4ED8'}>
            “편평한데 옆은 둥글어!”
          </text>
          <text x="164" y="168" textAnchor="middle" className="font-game" fontSize="13" fill={isBw ? INK : '#047857'}>
            정답: 둥근 기둥!
          </text>
        </OpenStage>
      );
    }

    /* 10: 모양 로봇 — Block robot made of 1 Sphere head, 3 Boxes, 4 Cylinders! */
    case 'shape1_1_robot_count': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="머리(공 1) · 몸과 발(상자 3) · 팔다리(기둥 4)!" hillTop={182}>
          {/* Cute Robot on left-center */}
          <g transform="translate(80, 96)">
            {/* Head: 1 Sphere */}
            <Ball3D x={0} y={-50} r={16} fill={isBw ? '#FFFFFF' : '#FB923C'} bwMode={isBw} />
            <circle cx="-5" cy="-52" r="2" fill={INK} />
            <circle cx="5" cy="-52" r="2" fill={INK} />
            <line x1="-5" y1="-44" x2="5" y2="-44" stroke={INK} strokeWidth="2" />
            {/* Body: 1 Big Box */}
            <Box3D x={0} y={-8} w={36} h={38} d={8} fillFront={isBw ? '#FFFFFF' : '#60A5FA'} fillTop="#DBEAFE" fillSide="#3B82F6" />
            {/* Arms: 2 Cylinders */}
            <Cylinder3D x={-29} y={-6} rx={7} h={28} bodyFill={isBw ? '#FFFFFF' : '#34D399'} topFill="#A7F3D0" />
            <Cylinder3D x={33} y={-6} rx={7} h={28} bodyFill={isBw ? '#FFFFFF' : '#34D399'} topFill="#A7F3D0" />
            {/* Legs: 2 Cylinders */}
            <Cylinder3D x={-11} y={31} rx={7} h={28} bodyFill={isBw ? '#FFFFFF' : '#34D399'} topFill="#A7F3D0" />
            <Cylinder3D x={11} y={31} rx={7} h={28} bodyFill={isBw ? '#FFFFFF' : '#34D399'} topFill="#A7F3D0" />
            {/* Feet: 2 Boxes */}
            <Box3D x={-12} y={54} w={16} h={10} d={4} fillFront={isBw ? '#FFFFFF' : '#60A5FA'} fillTop="#DBEAFE" fillSide="#3B82F6" />
            <Box3D x={12} y={54} w={16} h={10} d={4} fillFront={isBw ? '#FFFFFF' : '#60A5FA'} fillTop="#DBEAFE" fillSide="#3B82F6" />
          </g>

          {/* J-man pointing & counting on the right */}
          <Stickman x={156} y={118} scale={0.62} pose="sunglasses" armL={[-20, 4]} armR={[14, 16]} legL={[-7, 44]} legR={[7, 44]} />
          <text x="192" y="54" textAnchor="middle" className="font-game" fontSize="14.5" fill={isBw ? INK : '#EA580C'}>
            공 : 1개
          </text>
          <text x="192" y="88" textAnchor="middle" className="font-game" fontSize="14.5" fill={isBw ? INK : '#1D4ED8'}>
            상자 : 3개
          </text>
          <text x="192" y="122" textAnchor="middle" className="font-game" fontSize="14.5" fill={isBw ? INK : '#047857'}>
            기둥 : 4개
          </text>
        </OpenStage>
      );
    }

    /* 11: 다른 모양 하나를 찾아라! — Detective J-man spotting the odd sphere among 3 boxes */
    case 'shape1_1_not_belong': {
      return (
        <OpenStage inkMode={inkMode} tone="gold" tipBar="혼자 뾰족·편평이 없는 공 모양만 다른 가족!" hillTop={178}>
          <Box3D x={38} y={78} w={26} h={26} d={8} fillFront={isBw ? '#FFFFFF' : '#93C5FD'} fillTop="#DBEAFE" fillSide="#60A5FA" />
          <Box3D x={92} y={82} w={30} h={18} d={8} fillFront={isBw ? '#FFFFFF' : '#FDE047'} fillTop="#FEF9C3" fillSide="#FACC15" />

          {/* Odd one out: Sphere circled in red! */}
          <circle cx="148" cy="78" r="24" fill="none" stroke="#EF4444" strokeWidth="2.8" strokeDasharray="4 3" />
          <Ball3D x={148} y={78} r={16} fill={isBw ? '#FFFFFF' : '#FB923C'} bwMode={isBw} />

          <Box3D x={202} y={76} w={20} h={34} d={8} fillFront={isBw ? '#FFFFFF' : '#93C5FD'} fillTop="#DBEAFE" fillSide="#60A5FA" />

          {/* Detective J-man holding magnifying glass up to the sphere */}
          <Stickman
            x={96}
            y={128}
            scale={0.68}
            pose="headband"
            armL={[-14, 16]}
            armR={[24, -4]}
            legL={[-8, 46]}
            legR={[8, 46]}
          />
          <text x="168" y="138" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#DC2626'}>
            혼자 공 모양!
          </text>
          <text x="168" y="158" textAnchor="middle" className="font-body font-bold" fontSize="10.5" fill="#475569">
            나머지는 다 상자!
          </text>
        </OpenStage>
      );
    }

    /* BOSS: 튼튼 성 쌓기 미션 */
    case 'shape1_1_boss': {
      const bossText = isBw ? INK : isInkSaving ? '#B45309' : '#FDE047';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={isInkSaving ? '#FFFFFF' : '#0F172A'} />
          <text x="120" y="25" textAnchor="middle" className="font-game" fontSize="13.5" fill={bossText}>
            최종 보스! 안 무너지는 성 쌓기
          </text>

          {/* Left Boss Castle built properly: Box -> Cylinder -> Ball */}
          <Box3D x={70} y={142} w={50} h={34} d={14} fillFront="#60A5FA" fillTop="#DBEAFE" fillSide="#2563EB" />
          <Cylinder3D x={73} y={96} rx={18} h={36} bodyFill="#34D399" topFill="#A7F3D0" />
          <Ball3D x={73} y={56} r={14} fill="#FACC15" bwMode={isBw} />

          {/* Labels */}
          <text x="148" y="61" className="font-game" fontSize="12" fill={bossText}>
            3층(맨 위): 공 ⭕
          </text>
          <text x="148" y="102" className="font-game" fontSize="12" fill={isBw ? INK : isInkSaving ? '#047857' : '#34D399'}>
            2층: 세운 기둥 ⭕
          </text>
          <text x="148" y="148" className="font-game" fontSize="12" fill={isBw ? INK : isInkSaving ? '#1D4ED8' : '#93C5FD'}>
            1층(바닥): 상자 ⭕
          </text>

          <HeroJMan variant={'super_fly' as HeroJManVariant} x={198} y={168} scale={0.62} bwMode={isBw} />
          <text x="120" y="212" textAnchor="middle" className="font-game" fontSize="11.5" fill={bossText}>
            공은 꼭대기 장식으로만! 성 쌓기 클리어!
          </text>
        </svg>
      );
    }

    /* PRAISE: 완주 칭찬 포카 */
    case 'shape1_1_praise':
    default: {
      const goldAccent = isBw ? INK : isInkSaving ? '#B45309' : '#FACC15';
      const goldText = isBw ? INK : isInkSaving ? '#B45309' : '#FDE047';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={isInkSaving ? '#FFFFFF' : '#0F172A'} />
          <polygon points="103,28 106,14 114,22 120,12 126,22 134,14 137,28" fill={goldAccent} stroke={isInkSaving ? INK : '#FACC15'} strokeWidth="1.2" />
          <text x="120" y="46" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            1-1 여러 가지 모양 완주!!
          </text>
          <HeroJMan variant={'strange_dual' as HeroJManVariant} x={68} y={96} scale={0.78} bwMode={isBw} />
          <g transform="translate(174, 96)">
            <path d="M -18 -14 C -30 -14, -30 4, -15 4" fill="none" stroke={goldAccent} strokeWidth="3" strokeLinecap="round" />
            <path d="M 18 -14 C 30 -14, 30 4, 15 4" fill="none" stroke={goldAccent} strokeWidth="3" strokeLinecap="round" />
            <path d="M -20 -18 L 20 -18 L 15 8 C 12 16, -12 16, -15 8 Z" fill={isInkSaving ? '#FEF08A' : '#FACC15'} stroke={INK} strokeWidth="2.2" />
            <text x="0" y="-2" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
              SSR!
            </text>
            <rect x="-4" y="13" width="8" height="10" fill={goldAccent} stroke={INK} strokeWidth="1.6" />
            <rect x="-14" y="23" width="28" height="8" rx="1.5" fill={goldAccent} stroke={INK} strokeWidth="1.8" />
          </g>
          <rect x="22" y="146" width="196" height="44" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="120" y="165" textAnchor="middle" className="font-game" fontSize="12" fill="#1D4ED8">
            상자·둥근기둥·공 14장 올 클리어!
          </text>
          <text x="120" y="182" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>
          <text x="120" y="213" textAnchor="middle" className="font-game" fontSize="13" fill={goldText}>
            1학년 도형 박사 등극!!
          </text>
        </svg>
      );
    }
  }
};
