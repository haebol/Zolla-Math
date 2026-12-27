import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';
import { HeroJMan, HeroJManVariant } from './HeroJManVariants';

interface Cmp1_1ComicSceneProps {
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

const PencilSvg: React.FC<{ x: number; y: number; len: number; fill: string }> = ({ x, y, len, fill }) => (
  <g transform={`translate(${x}, ${y})`}>
    <rect x="0" y="-7" width={len - 14} height="14" rx="1.5" fill={fill} stroke={INK} strokeWidth="2" />
    <polygon points={`${len - 14},-7 ${len},0 ${len - 14},7`} fill="#FDE68A" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
    <polygon points={`${len - 5},-2.5 ${len},0 ${len - 5},2.5`} fill={INK} />
  </g>
);

export const Cmp1_1ComicScene: React.FC<Cmp1_1ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const isBw = inkMode === 'bw_worksheet';
  const softBg = (c: string) => (isInkSaving ? '#FFFFFF' : c);
  const shadowInk = isInkSaving ? '#CBD5E1' : INK;

  switch (sceneType) {
    /* 00: 도감 설명서 */
    case 'cmp1_1_guide': {
      const legend = [
        { color: '#2563EB', tag: '기본', rank: '★ N', desc: '길이 · 무게 · 넓이 · 들이 기초 (4장)' },
        { color: '#059669', tag: '필살', rank: '★★ R', desc: '줄 펴기 · 3개 추리 · 칸 세기 (3장)' },
        { color: '#D97706', tag: '핵심', rank: '★★★ SR', desc: '4대 비교 말 총출동 (1장)' },
        { color: '#EA580C', tag: '함정', rank: '★★★ SR', desc: '끝맞춤 · 왕풍선 · 키큰병 (3장)' },
        { color: '#0F172A', tag: '보스·칭찬', rank: '★★★★ SSR', desc: '4관문 보스 · 완주 보상 (2장)' },
      ];
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F8FAFC')} />
          <g transform="translate(36, 40)">
            <Stickman x={0} y={0} scale={0.74} pose="sunglasses" armL={[-20, 6]} armR={[20, 14]} />
            {/* Tiny balance beam held across shoulders */}
            <line x1="-22" y1="6" x2="22" y2="14" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
            <circle cx="-22" cy="11" r="4.5" fill={isBw ? '#FFFFFF' : '#FACC15'} stroke={INK} strokeWidth="1.4" />
            <circle cx="22" cy="19" r="5.5" fill={isBw ? '#CBD5E1' : '#EF4444'} stroke={INK} strokeWidth="1.4" />
          </g>
          <text x="150" y="25" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>
            비교하기 도감!
          </text>
          <text x="150" y="44" textAnchor="middle" className="font-game" fontSize="10" fill={isBw ? INK : '#EA580C'}>
            길이 · 무게 · 넓이 · 들이 4관문!
          </text>

          <rect x="13" y="64" width="216" height="26" rx="2" fill={shadowInk} />
          <rect x="11" y="62" width="216" height="26" rx="2" fill={isInkSaving ? '#FFFFFF' : '#FEF08A'} stroke={INK} strokeWidth="2" />
          <text x="119" y="79" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            순서: 길이 → 무게 → 넓이 → 들이 · 함정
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
                <text x="80" y={ry} className="font-mono-num font-bold" fontSize="7.6" fill={INK}>
                  {row.rank}
                </text>
                <text x="123" y={ry} className="font-body font-bold" fontSize="8" fill="#475569">
                  {row.desc}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    /* 01: 4대 비교 말 총출동! — J-man orchestrating 4 clean visual icons + exact comparison words */
    case 'cmp1_1_four_words': {
      const items = [
        { title: '길이', words: '길다 · 짧다', col: '#2563EB', x: 56, y: 54 },
        { title: '무게', words: '무겁다 · 가볍다', col: '#059669', x: 184, y: 54 },
        { title: '넓이', words: '넓다 · 좁다', col: '#D97706', x: 56, y: 146 },
        { title: '들이', words: '많다 · 적다', col: '#EA580C', x: 184, y: 146 },
      ];
      return (
        <OpenStage inkMode={inkMode} tone="gold" tipBar="비교할 때 꼭 맞는 짝꿍 말을 골라 쓰자!" hillTop={180}>
          {/* Center cheerful conductor J-man pointing to all 4 */}
          <Stickman x={120} y={82} scale={0.68} pose="sunglasses" armL={[-20, 4]} armR={[20, 4]} legL={[-8, 46]} legR={[8, 46]} />
          {items.map((it) => (
            <g key={it.title} transform={`translate(${it.x}, ${it.y})`}>
              <text x="0" y="-12" textAnchor="middle" className="font-game" fontSize="19" fill={isBw ? INK : it.col}>
                {it.title}
              </text>
              <text x="0" y="10" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
                {it.words}
              </text>
            </g>
          ))}
        </OpenStage>
      );
    }

    /* 02: 길이 기본 — J-man holding vertical start line while yellow pencil sticks past blue */
    case 'cmp1_1_length_basic': {
      return (
        <OpenStage inkMode={inkMode} tone="blue" tipBar="왼쪽 끝을 나란히 맞추니 노란 연필이 더 길어!" hillTop={178}>
          {/* Red vertical start line held by J-man */}
          <line x1="48" y1="30" x2="48" y2="162" stroke={isBw ? INK : '#EF4444'} strokeWidth="3" strokeDasharray="4 3" />
          <text x="48" y="22" textAnchor="middle" className="font-game" fontSize="11" fill={isBw ? INK : '#DC2626'}>
            출발선 딱!
          </text>

          <PencilSvg x={50} y={64} len={102} fill={isBw ? '#FFFFFF' : '#60A5FA'} />
          <PencilSvg x={50} y={108} len={156} fill={isBw ? '#E2E8F0' : '#FACC15'} />

          {/* Dotted end comparison */}
          <line x1="152" y1="64" x2="152" y2="128" stroke="#94A3B8" strokeWidth="1.8" strokeDasharray="3 3" />
          <text x="180" y="138" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#DC2626'}>
            이만큼 더 길다!
          </text>

          {/* J-man holding start pole */}
          <Stickman x={24} y={114} scale={0.7} pose="happy" armL={[-12, 16]} armR={[24, -4]} legL={[-7, 46]} legR={[7, 46]} />
        </OpenStage>
      );
    }

    /* 03: 끝을 안 맞춘 길이 함정! — Panicked J-man pointing out staggered start! */
    case 'cmp1_1_align_end_trap': {
      return (
        <OpenStage inkMode={inkMode} tone="hazard" tipBar="출발선이 다르면 반칙! 한쪽 끝부터 맞춰!" hillTop={178}>
          <text x="120" y="26" textAnchor="middle" className="font-game" fontSize="13" fill={isBw ? INK : '#DC2626'}>
            오른쪽만 나왔다고 더 길까? ❌
          </text>

          {/* Top pencil starts at x=30, len=140 -> ends 170 */}
          <PencilSvg x={30} y={66} len={140} fill={isBw ? '#E2E8F0' : '#60A5FA'} />
          {/* Bottom shorter pencil pushed right! starts at x=100, len=112 -> ends 212 */}
          <PencilSvg x={100} y={110} len={112} fill={isBw ? '#FFFFFF' : '#F87171'} />

          {/* Red dashed staggered gap */}
          <line x1="30" y1="66" x2="30" y2="126" stroke="#EF4444" strokeWidth="2.2" strokeDasharray="3 2" />
          <line x1="100" y1="110" x2="100" y2="126" stroke="#EF4444" strokeWidth="2.2" strokeDasharray="3 2" />
          <path d="M 32 122 L 98 122" stroke="#EF4444" strokeWidth="2.4" />

          <Stickman x={64} y={136} scale={0.62} pose="panic" sweat armL={[-16, 4]} armR={[20, -10]} legL={[-8, 44]} legR={[8, 44]} />
          <text x="166" y="156" textAnchor="middle" className="font-game" fontSize="13" fill={isBw ? INK : '#DC2626'}>
            출발선 삐뚤!!
          </text>
        </OpenStage>
      );
    }

    /* 04: 구부러진 줄은 쭉 펴서! — Strong J-man pulling wavy ribbon straight! */
    case 'cmp1_1_bent_rope': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="구부러진 줄은 쭈욱 펴서 길이를 비교해!" hillTop={178}>
          {/* Top straight rope */}
          <line x1="38" y1="54" x2="150" y2="54" stroke={isBw ? INK : '#64748B'} strokeWidth="6" strokeLinecap="round" />
          <text x="192" y="59" textAnchor="middle" className="font-game" fontSize="12" fill="#475569">
            곧은 줄
          </text>

          {/* Curly rope BEFORE */}
          <path d="M 38 96 Q 55 72 72 96 T 106 96 T 140 96" fill="none" stroke={isBw ? INK : '#F97316'} strokeWidth="6" strokeLinecap="round" />
          <text x="184" y="101" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : '#EA580C'}>
            어? 짧아 보이지만
          </text>

          {/* J-man pulling rope straight wide at bottom! */}
          <line x1="28" y1="154" x2="210" y2="154" stroke={isBw ? INK : '#059669'} strokeWidth="6.5" strokeLinecap="round" />
          <Stickman x={120} y={130} scale={0.62} pose="headband" armL={[-38, 24]} armR={[38, 24]} legL={[-10, 44]} legR={[10, 44]} />
          <text x="120" y="178" textAnchor="middle" className="font-game" fontSize="12.5" fill={isBw ? INK : '#047857'}>
            쭈욱 펴니 훨씬 더 길어!
          </text>
        </OpenStage>
      );
    }

    /* 05: 시소·양팔저울 무게 비교 — J-man riding up light side as heavy watermelon drops down! */
    case 'cmp1_1_weight_seesaw': {
      return (
        <OpenStage inkMode={inkMode} tone="blue" tipBar="시소·저울에서 아래로 쿵 내려간 쪽이 무거워!" hillTop={178}>
          {/* Fulcrum triangle */}
          <polygon points="120,128 102,168 138,168" fill={isBw ? '#E2E8F0' : '#93C5FD'} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />

          {/* Tilted seesaw beam (left down, right up) */}
          <g transform="translate(120, 128) rotate(-15)">
            <rect x="-86" y="-5" width="172" height="10" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            {/* Heavy Watermelon on left (down) */}
            <circle cx="-64" cy="-21" r="18" fill={isBw ? '#CBD5E1' : '#16A34A'} stroke={INK} strokeWidth="2.2" />
            <path d="M -70 -37 Q -64 -21 -70 -5 M -58 -37 Q -64 -21 -58 -5" fill="none" stroke={INK} strokeWidth="1.6" />
            {/* Light Strawberry + flying J-man on right (up) */}
            <circle cx="64" cy="-14" r="9" fill={isBw ? '#FFFFFF' : '#FB7185'} stroke={INK} strokeWidth="1.8" />
          </g>

          <Stickman x={190} y={56} scale={0.58} pose="panic" armL={[-16, 4]} armR={[16, 4]} legL={[-8, 42]} legR={[8, 42]} />
          <text x="52" y="176" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#DC2626'}>
            쿵! 더 무겁다!
          </text>
          <text x="190" y="176" textAnchor="middle" className="font-game" fontSize="12" fill={isBw ? INK : '#2563EB'}>
            붕~ 더 가볍다!
          </text>
        </OpenStage>
      );
    }

    /* 06: 왕풍선 vs 쇠구슬 함정 — Huge balloon lifted in the air vs tiny heavy steel ball dropping seesaw! */
    case 'cmp1_1_size_vs_weight_trap': {
      return (
        <OpenStage inkMode={inkMode} tone="hazard" tipBar="크기(덩치)에 속지 마! 작은 쇠구슬이 훨씬 무거워!" hillTop={178}>
          <polygon points="120,132 104,168 136,168" fill={isBw ? '#E2E8F0' : '#FDBA74'} stroke={INK} strokeWidth="2.2" />

          {/* Tilted scale: Left Balloon floats UP, Right tiny heavy ball crashes DOWN */}
          <g transform="translate(120, 132) rotate(18)">
            <line x1="-82" y1="0" x2="82" y2="0" stroke={INK} strokeWidth="5" strokeLinecap="round" />
            {/* Huge Balloon on left (light!) */}
            <circle cx="-62" cy="-36" r="32" fill={isBw ? '#FFFFFF' : '#FEF08A'} stroke={INK} strokeWidth="2.2" />
            <text x="-62" y="-32" textAnchor="middle" className="font-game" fontSize="12" fill="#B45309">
              왕풍선
            </text>
            {/* Tiny Steel Ball on right (HEAVY!) */}
            <circle cx="64" cy="-12" r="11" fill={isBw ? '#94A3B8' : '#475569'} stroke={INK} strokeWidth="2.2" />
          </g>

          {/* Panicked J-man straining to lift the tiny steel ball */}
          <Stickman x={198} y={108} scale={0.62} pose="crying" sweat armL={[-24, 16]} armR={[12, 18]} legL={[-8, 46]} legR={[8, 46]} />
          <text x="192" y="88" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : '#DC2626'}>
            으악 무거워!
          </text>
        </OpenStage>
      );
    }

    /* 07: 세 물건 무게 순서 찾기 — Two simple balance clues merging into Watermelon > Apple > Tangerine */
    case 'cmp1_1_three_weight_order': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="수박 > 사과, 사과 > 귤 → 가장 무거운 건 수박!" hillTop={178}>
          {/* Clue 1 */}
          <text x="64" y="42" textAnchor="middle" className="font-game" fontSize="14.5" fill={isBw ? INK : '#047857'}>
            수박 &gt; 사과
          </text>
          {/* Clue 2 */}
          <text x="176" y="42" textAnchor="middle" className="font-game" fontSize="14.5" fill={isBw ? INK : '#EA580C'}>
            사과 &gt; 귤
          </text>

          {/* Combined podium! */}
          <text x="120" y="96" textAnchor="middle" className="font-game" fontSize="22" fill={INK}>
            수박 &gt; 사과 &gt; 귤
          </text>
          <text x="120" y="122" textAnchor="middle" className="font-game" fontSize="13" fill={isBw ? INK : '#DC2626'}>
            1등 무거움: 수박!
          </text>

          {/* Active Hero J-man hoisting winning Watermelon! */}
          <Stickman x={74} y={136} scale={0.66} pose="headband" armL={[-14, 16]} armR={[18, 2]} legL={[-8, 44]} legR={[8, 44]} />
          <circle cx="102" cy="144" r="14" fill={isBw ? '#E2E8F0' : '#16A34A'} stroke={INK} strokeWidth="2.2" />
          <text x="172" y="160" textAnchor="middle" className="font-game" fontSize="12" fill="#475569">
            가장 가벼움: 귤
          </text>
        </OpenStage>
      );
    }

    /* 08: 넓이 겹쳐 비교하기 — J-man overlapping blue notebook on top of bigger green paper */
    case 'cmp1_1_area_overlap': {
      return (
        <OpenStage inkMode={inkMode} tone="blue" tipBar="직접 겹쳤을 때 바깥으로 남는 쪽이 더 넓어!" hillTop={178}>
          {/* Larger green sheet */}
          <rect x="44" y="42" width="128" height="92" rx="3" fill={isBw ? '#E2E8F0' : '#86EFAC'} stroke={INK} strokeWidth="2.4" />
          {/* Smaller blue sheet overlapped top-left */}
          <rect x="44" y="42" width="84" height="62" rx="3" fill={isBw ? '#FFFFFF' : '#93C5FD'} stroke={INK} strokeWidth="2.4" />
          <text x="86" y="78" textAnchor="middle" className="font-game" fontSize="13" fill={isBw ? INK : '#1E40AF'}>
            공책
          </text>

          {/* Pointing out leftover border area */}
          <text x="148" y="122" textAnchor="middle" className="font-game" fontSize="12.5" fill={isBw ? INK : '#047857'}>
            이만큼 남네!
          </text>

          <Stickman x={202} y={114} scale={0.72} pose="happy" armL={[-24, 2]} armR={[14, 18]} legL={[-8, 48]} legR={[8, 48]} />
          <text x="110" y="164" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#047857'}>
            초록 도화지가 더 넓다!
          </text>
        </OpenStage>
      );
    }

    /* 09: 칸 수 세어 넓이 비교 — 9-tile rug vs 8-tile mat! */
    case 'cmp1_1_area_tiles': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="겹치기 힘들 땐 똑같은 칸 수를 세자! (9칸 > 8칸)" hillTop={180}>
          {/* 3x3 = 9 tiles */}
          <g transform="translate(26, 46)">
            {Array.from({ length: 9 }, (_, i) => (
              <rect
                key={i}
                x={(i % 3) * 24}
                y={Math.floor(i / 3) * 24}
                width="24"
                height="24"
                fill={isBw ? '#E2E8F0' : '#6EE7B7'}
                stroke={INK}
                strokeWidth="1.8"
              />
            ))}
            <text x="36" y="96" textAnchor="middle" className="font-game" fontSize="15" fill={isBw ? INK : '#047857'}>
              9칸 (승!)
            </text>
          </g>

          {/* J-man pointing to 9 vs 8 */}
          <Stickman x={122} y={118} scale={0.62} pose="sunglasses" armL={[-20, 4]} armR={[20, 8]} legL={[-8, 46]} legR={[8, 46]} />

          {/* 4x2 = 8 tiles */}
          <g transform="translate(148, 56)">
            {Array.from({ length: 8 }, (_, i) => (
              <rect
                key={i}
                x={(i % 4) * 20}
                y={Math.floor(i / 4) * 24}
                width="20"
                height="24"
                fill={isBw ? '#FFFFFF' : '#BFDBFE'}
                stroke={INK}
                strokeWidth="1.8"
              />
            ))}
            <text x="40" y="76" textAnchor="middle" className="font-game" fontSize="14" fill="#475569">
              8칸
            </text>
          </g>
        </OpenStage>
      );
    }

    /* 10: 물 부어 들이 비교 — J-man pouring full water bottle into tall pot and space remains! */
    case 'cmp1_1_capacity_pour': {
      return (
        <OpenStage inkMode={inkMode} tone="blue" tipBar="가득 부었을 때 자리가 남으면 그 통이 더 많아!" hillTop={180}>
          {/* J-man lifting smaller cup pouring water */}
          <Stickman x={48} y={114} scale={0.7} pose="happy" armL={[-14, 16]} armR={[24, -6]} legL={[-8, 48]} legR={[8, 48]} />
          <g transform="translate(88, 66) rotate(35)">
            <rect x="-12" y="-14" width="24" height="28" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
            <rect x="-10" y="-4" width="20" height="16" fill={isBw ? '#E2E8F0' : '#38BDF8'} />
          </g>
          {/* Water arc */}
          <path d="M 104 72 Q 140 72 146 112" fill="none" stroke={isBw ? INK : '#0EA5E9'} strokeWidth="4" strokeLinecap="round" strokeDasharray="5 3" />

          {/* Big Bottle on right half-filled */}
          <rect x="128" y="64" width="60" height="92" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
          <rect x="131" y="106" width="54" height="47" rx="4" fill={isBw ? '#CBD5E1' : '#38BDF8'} />
          <text x="158" y="88" textAnchor="middle" className="font-game" fontSize="12" fill={isBw ? INK : '#DC2626'}>
            자리가 남네!
          </text>
          <text x="158" y="176" textAnchor="middle" className="font-game" fontSize="12" fill={isBw ? INK : '#1D4ED8'}>
            큰 물통이 더 많이!
          </text>
        </OpenStage>
      );
    }

    /* 11: 키 큰 병 vs 뚱뚱한 병 함정 — Tall thin flask holds 3 cups vs wide fat pot holds 5 cups! */
    case 'cmp1_1_tall_vs_wide_trap': {
      return (
        <OpenStage inkMode={inkMode} tone="hazard" tipBar="키만 보고 고르면 땡! 같은 컵 수로 세어 봐!" hillTop={178}>
          {/* Tall thin bottle = 3 cups */}
          <rect x="38" y="34" width="22" height="114" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <rect x="40" y="42" width="18" height="104" rx="3" fill={isBw ? '#E2E8F0' : '#93C5FD'} />
          <text x="49" y="168" textAnchor="middle" className="font-game" fontSize="14" fill="#475569">
            3컵
          </text>

          {/* Surprised J-man in middle */}
          <Stickman x={112} y={108} scale={0.68} pose="panic" sweat armL={[-18, 4]} armR={[18, 4]} legL={[-8, 46]} legR={[8, 46]} />
          <text x="112" y="32" textAnchor="middle" className="font-game" fontSize="12.5" fill={isBw ? INK : '#DC2626'}>
            어?! 키 큰 병이 지네?!
          </text>

          {/* Wide shorter pot = 5 cups! */}
          <rect x="152" y="76" width="66" height="72" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
          <rect x="155" y="82" width="60" height="63" rx="5" fill={isBw ? '#CBD5E1' : '#FB923C'} />
          <text x="185" y="168" textAnchor="middle" className="font-game" fontSize="15.5" fill={isBw ? INK : '#DC2626'}>
            5컵 (승!)
          </text>
        </OpenStage>
      );
    }

    /* BOSS: 4관문 보스 */
    case 'cmp1_1_boss': {
      const bossText = isBw ? INK : isInkSaving ? '#B45309' : '#FDE047';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={isInkSaving ? '#FFFFFF' : '#0F172A'} />
          <text x="120" y="25" textAnchor="middle" className="font-game" fontSize="13.5" fill={bossText}>
            최종 보스! 4대 비교 미션!
          </text>
          {[
            { label: '길이', rule: '끝 맞추고 더 긴 쪽' },
            { label: '무게', rule: '저울 아래 내려간 쪽' },
            { label: '넓이', rule: '겹쳐 남거나 칸 많은 쪽' },
            { label: '들이', rule: '같은 컵 수 많은 쪽' },
          ].map((b, i) => {
            const x = i % 2 === 0 ? 16 : 124;
            const y = i < 2 ? 42 : 104;
            return (
              <g key={b.label} transform={`translate(${x}, ${y})`}>
                <rect x="2" y="2" width="100" height="50" rx="3" fill={isInkSaving ? '#CBD5E1' : '#FACC15'} />
                <rect x="0" y="0" width="100" height="50" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
                <text x="50" y="20" textAnchor="middle" className="font-game" fontSize="12.5" fill="#DC2626">
                  {b.label}
                </text>
                <text x="50" y="39" textAnchor="middle" className="font-body font-bold" fontSize="9.8" fill="#1E293B">
                  {b.rule}
                </text>
              </g>
            );
          })}
          <HeroJMan variant={'iron_fly' as HeroJManVariant} x={48} y={178} scale={0.62} bwMode={isBw} />
          <text x="148" y="182" textAnchor="middle" className="font-game" fontSize="12.5" fill={bossText}>
            “함정 피하고 보스 격파!”
          </text>
        </svg>
      );
    }

    /* PRAISE */
    case 'cmp1_1_praise':
    default: {
      const goldAccent = isBw ? INK : isInkSaving ? '#B45309' : '#FACC15';
      const goldText = isBw ? INK : isInkSaving ? '#B45309' : '#FDE047';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={isInkSaving ? '#FFFFFF' : '#0F172A'} />
          <polygon points="103,28 106,14 114,22 120,12 126,22 134,14 137,28" fill={goldAccent} stroke={isInkSaving ? INK : '#FACC15'} strokeWidth="1.2" />
          <text x="120" y="46" textAnchor="middle" className="font-game" fontSize="14" fill={goldText}>
            1-1 비교하기 완주!!
          </text>
          <HeroJMan variant={'spider_web' as HeroJManVariant} x={68} y={96} scale={0.78} bwMode={isBw} />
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
            길이·무게·넓이·들이 14장 정복!
          </text>
          <text x="120" y="182" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>
          <text x="120" y="213" textAnchor="middle" className="font-game" fontSize="13" fill={goldText}>
            1학년 비교 대장 등극!!
          </text>
        </svg>
      );
    }
  }
};
