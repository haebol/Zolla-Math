import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';
import { HeroJMan, HeroJManVariant } from './HeroJManVariants';

interface Num50ComicSceneProps {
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

/* Vertical 10-bundle bar */
const TenBundle: React.FC<{ x: number; y: number; h?: number; bwMode?: boolean }> = ({
  x,
  y,
  h = 46,
  bwMode = false,
}) => (
  <g transform={`translate(${x}, ${y})`}>
    <rect x="-7" y={-h / 2} width="14" height={h} rx="3" fill={bwMode ? '#E2E8F0' : '#FACC15'} stroke={INK} strokeWidth="1.8" />
    <rect x="-8" y="-3" width="16" height="6" rx="1" fill={bwMode ? '#CBD5E1' : '#EF4444'} stroke={INK} strokeWidth="1.2" />
    <text x="0" y={h / 2 + 11} textAnchor="middle" className="font-game" fontSize="8.5" fill={INK}>
      10
    </text>
  </g>
);

export const Num50ComicScene: React.FC<Num50ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const isBw = inkMode === 'bw_worksheet';
  const softBg = (c: string) => (isInkSaving ? '#FFFFFF' : c);
  const shadowInk = isInkSaving ? '#CBD5E1' : INK;

  switch (sceneType) {
    /* 00: 도감 설명서 */
    case 'num50_guide': {
      const legend = [
        { color: '#2563EB', tag: '기본', rank: '★ N', desc: '11~19 · 20~50 몇십 읽기 (2장)' },
        { color: '#059669', tag: '필살', rank: '★★ R', desc: '10묶음 · 배열표 · ±1/±10 · 비교 (5장)' },
        { color: '#D97706', tag: '핵심·도전', rank: '★★★ SR', desc: '10 탄생 · 자릿값 · 짝수/홀수 (3장)' },
        { color: '#EA580C', tag: '함정', rank: '★★★ SR', desc: '읽기 섞기 · 0 빠뜨림 함정 (2장)' },
        { color: '#0F172A', tag: '보스·칭찬', rank: '★★★★ SSR', desc: '50 열쇠 암호 · 1-1 완주 (2장)' },
      ];
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F8FAFC')} />
          <g transform="translate(36, 42)">
            <Stickman x={0} y={0} scale={0.74} pose="sunglasses" armL={[-16, 12]} armR={[18, -2]} />
            <TenBundle x={23} y={0} h={34} bwMode={isBw} />
          </g>
          <text x="150" y="25" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>
            50까지의 수 도감!
          </text>
          <text x="150" y="44" textAnchor="middle" className="font-game" fontSize="10" fill={isBw ? INK : '#EA580C'}>
            10개씩 묶으면 50까지 1초 컷!
          </text>

          <rect x="13" y="64" width="216" height="26" rx="2" fill={shadowInk} />
          <rect x="11" y="62" width="216" height="26" rx="2" fill={isInkSaving ? '#FFFFFF' : '#FEF08A'} stroke={INK} strokeWidth="2" />
          <text x="119" y="79" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            순서: 10묶음 → 자릿값 → ±1/±10 → 짝·홀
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
                <text x="128" y={ry} className="font-body font-bold" fontSize="7.8" fill="#475569">
                  {row.desc}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    /* 01: 9 다음 수, 10 — J-man tying a red ribbon around 9 + 1 sticks to form a 10-bundle! */
    case 'num50_make_10': {
      return (
        <OpenStage inkMode={inkMode} tone="gold" tipBar="9보다 1 큰 수 = 10 (십 · 열)!" hillTop={178}>
          <text x="54" y="42" textAnchor="middle" className="font-game" fontSize="22" fill={isBw ? INK : '#2563EB'}>
            9 + 1
          </text>
          <text x="54" y="74" textAnchor="middle" className="font-game" fontSize="12" fill="#475569">
            하나 더 묶자!
          </text>

          {/* J-man cinching a bright red ribbon around the 10-bundle! */}
          <Stickman x={118} y={108} scale={0.72} pose="headband" armL={[-16, 12]} armR={[26, -2]} legL={[-8, 48]} legR={[8, 48]} />
          <path d="M 142 96 L 166 96" stroke="#EF4444" strokeWidth="2.8" strokeDasharray="3 2" />

          {/* Big Bundle 10 */}
          <TenBundle x={178} y={84} h={64} bwMode={isBw} />
          <text x="178" y="148" textAnchor="middle" className="font-game" fontSize="34" fill={isBw ? INK : '#DC2626'}>
            10
          </text>
          <text x="178" y="170" textAnchor="middle" className="font-game" fontSize="13" fill={isBw ? INK : '#B45309'}>
            십 · 열!
          </text>
        </OpenStage>
      );
    }

    /* 02: 10개씩 묶어 세기 — J-man lassoing 3 bundles of 10 + 4 singles = 34 */
    case 'num50_bundle_10_trick': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="10씩 3묶음(30) + 낱개 4개 = 34!" hillTop={180}>
          {/* 3 clean 10-bundles with lasso circles */}
          {[36, 72, 108].map((bx, i) => (
            <g key={i}>
              <TenBundle x={bx} y={66} h={46} bwMode={isBw} />
              <text x={bx} y="120" textAnchor="middle" className="font-game" fontSize="12" fill={isBw ? INK : '#047857'}>
                {(i + 1) * 10}
              </text>
            </g>
          ))}
          {/* 4 single dots */}
          {[0, 1, 2, 3].map((k) => (
            <circle
              key={k}
              cx={148 + (k % 2) * 18}
              cy={58 + Math.floor(k / 2) * 18}
              r="6.5"
              fill={isBw ? '#FFFFFF' : '#60A5FA'}
              stroke={INK}
              strokeWidth="1.8"
            />
          ))}
          <text x="157" y="120" textAnchor="middle" className="font-game" fontSize="12" fill={isBw ? INK : '#2563EB'}>
            + 4
          </text>

          {/* J-man holding the lasso rope & cheering answer 34 */}
          <Stickman x={64} y={138} scale={0.62} pose="sunglasses" armL={[-16, 12]} armR={[20, -4]} legL={[-8, 44]} legR={[8, 44]} />
          <text x="196" y="156" textAnchor="middle" className="font-game" fontSize="42" fill={isBw ? INK : '#DC2626'}>
            34
          </text>
        </OpenStage>
      );
    }

    /* 03: 11부터 19까지 읽고 쓰기 — J-man snapping 10-bundle + 4 singles -> 14 */
    case 'num50_teens_11_to_19': {
      return (
        <OpenStage inkMode={inkMode} tone="blue" tipBar="10과 4가 합치면 14 (십사 · 열넷)!" hillTop={178}>
          <TenBundle x={46} y={78} h={56} bwMode={isBw} />
          <text x="82" y="86" textAnchor="middle" className="font-game" fontSize="22" fill={INK}>
            +
          </text>
          {[0, 1, 2, 3].map((k) => (
            <rect
              key={k}
              x={102 + (k % 2) * 16}
              y={58 + Math.floor(k / 2) * 18}
              width="12"
              height="12"
              rx="2"
              fill={isBw ? '#FFFFFF' : '#60A5FA'}
              stroke={INK}
              strokeWidth="1.8"
            />
          ))}
          <text x="150" y="86" textAnchor="middle" className="font-game" fontSize="22" fill={INK}>
            =
          </text>
          <text x="194" y="96" textAnchor="middle" className="font-game" fontSize="46" fill={isBw ? INK : '#DC2626'}>
            14
          </text>
          <text x="194" y="122" textAnchor="middle" className="font-game" fontSize="13" fill={isBw ? INK : '#1D4ED8'}>
            십사 · 열넷
          </text>

          <Stickman x={74} y={134} scale={0.66} pose="happy" armL={[-16, 12]} armR={[20, -4]} legL={[-8, 44]} legR={[8, 44]} />
          <text x="152" y="162" textAnchor="middle" className="font-game" fontSize="12.5" fill="#475569">
            11 · 12 · 13 · 14 · … · 19
          </text>
        </OpenStage>
      );
    }

    /* 04: 20, 30, 40, 50 — J-man marching past 4 clear milestones: 스물·서른·마흔·쉰 */
    case 'num50_tens_20_to_50': {
      const cols = [
        { num: '20', k: '스물', h: '#60A5FA', x: 34 },
        { num: '30', k: '서른', h: '#34D399', x: 92 },
        { num: '40', k: '마흔', h: '#FBBF24', x: 150 },
        { num: '50', k: '쉰', h: '#F87171', x: 206 },
      ];
      return (
        <OpenStage inkMode={inkMode} tone="blue" tipBar="20 스물 · 30 서른 · 40 마흔 · 50 쉰!" hillTop={178}>
          {cols.map((c, idx) => (
            <g key={c.num} transform={`translate(${c.x}, 54)`}>
              {/* Mini bundle count dots */}
              {Array.from({ length: idx + 2 }, (_, k) => (
                <rect key={k} x={-16 + k * 6} y="-26" width="4.5" height="16" rx="1" fill={isBw ? '#CBD5E1' : c.h} stroke={INK} strokeWidth="1" />
              ))}
              <text x="0" y="24" textAnchor="middle" className="font-game" fontSize="26" fill={isBw ? INK : '#1E293B'}>
                {c.num}
              </text>
              <text x="0" y="46" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#DC2626'}>
                {c.k}
              </text>
            </g>
          ))}
          <Stickman x={120} y={134} scale={0.66} pose="sunglasses" armL={[-20, 4]} armR={[20, 4]} legL={[-10, 46]} legR={[10, 46]} />
        </OpenStage>
      );
    }

    /* 05: 읽기 섞기 함정 — Panicked J-man catching someone saying "서른사 ❌" */
    case 'num50_korean_read_trap': {
      return (
        <OpenStage inkMode={inkMode} tone="hazard" tipBar="삼십사 ⭕ · 서른넷 ⭕ / 섞어 읽으면 땡!" hillTop={178}>
          <text x="120" y="44" textAnchor="middle" className="font-game" fontSize="42" fill={INK}>
            34
          </text>

          {/* Left WRONG mixed reading */}
          <text x="58" y="88" textAnchor="middle" className="font-game" fontSize="18" fill="#DC2626">
            서른사 ❌
          </text>
          <text x="58" y="112" textAnchor="middle" className="font-game" fontSize="16" fill="#DC2626">
            삼십넷 ❌
          </text>

          {/* Panicked J-man waving X arms */}
          <Stickman x={120} y={120} scale={0.66} pose="panic" sweat armL={[-18, 2]} armR={[18, 2]} legL={[-8, 46]} legR={[8, 46]} />

          {/* Right CORRECT paired readings */}
          <text x="184" y="88" textAnchor="middle" className="font-game" fontSize="18" fill={isBw ? INK : '#047857'}>
            삼십사 ⭕
          </text>
          <text x="184" y="112" textAnchor="middle" className="font-game" fontSize="18" fill={isBw ? INK : '#2563EB'}>
            서른넷 ⭕
          </text>
        </OpenStage>
      );
    }

    /* 06: 십의 자리 vs 일의 자리 — J-man holding up giant 36 splitting 3 -> 30 and 6 -> 6! */
    case 'num50_place_value': {
      return (
        <OpenStage inkMode={inkMode} tone="gold" tipBar="36의 3은 진짜 값 30! 6은 6! (3+6=9 아님!)" hillTop={178}>
          <text x="92" y="76" textAnchor="middle" className="font-game" fontSize="58" fill={isBw ? INK : '#DC2626'}>
            3
          </text>
          <text x="148" y="76" textAnchor="middle" className="font-game" fontSize="58" fill={isBw ? INK : '#2563EB'}>
            6
          </text>

          {/* Place headers */}
          <text x="92" y="24" textAnchor="middle" className="font-game" fontSize="12" fill={isBw ? INK : '#DC2626'}>
            십의 자리
          </text>
          <text x="148" y="24" textAnchor="middle" className="font-game" fontSize="12" fill={isBw ? INK : '#2563EB'}>
            일의 자리
          </text>

          {/* Arrows spreading out */}
          <path d="M 86 88 L 48 118" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.8" strokeLinecap="round" />
          <path d="M 154 88 L 192 118" stroke={isBw ? INK : '#2563EB'} strokeWidth="2.8" strokeLinecap="round" />

          <text x="48" y="146" textAnchor="middle" className="font-game" fontSize="28" fill={isBw ? INK : '#DC2626'}>
            30
          </text>
          <text x="48" y="168" textAnchor="middle" className="font-game" fontSize="10.5" fill="#475569">
            10이 3개!
          </text>

          <Stickman x={120} y={118} scale={0.68} pose="headband" armL={[-20, 6]} armR={[20, 6]} legL={[-8, 46]} legR={[8, 46]} />

          <text x="192" y="146" textAnchor="middle" className="font-game" fontSize="28" fill={isBw ? INK : '#2563EB'}>
            6
          </text>
          <text x="192" y="168" textAnchor="middle" className="font-game" fontSize="10.5" fill="#475569">
            1이 6개!
          </text>
        </OpenStage>
      );
    }

    /* 07: 자리 바뀜 · 0 빠뜨림 함정 — Crying J-man warning 40 != 4 & 23 != 32 */
    case 'num50_bundle_swap_trap': {
      return (
        <OpenStage inkMode={inkMode} tone="hazard" tipBar="낱개 없어도 일의 자리 0 채워 40! 23≠32!" hillTop={178}>
          <text x="64" y="42" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            10이 4개, 1이 0개?
          </text>
          <text x="48" y="88" textAnchor="middle" className="font-game" fontSize="34" fill="#94A3B8">
            4 ❌
          </text>
          <text x="108" y="88" textAnchor="middle" className="font-game" fontSize="38" fill={isBw ? INK : '#DC2626'}>
            40 ⭕
          </text>

          <line x1="18" y1="108" x2="222" y2="108" stroke="#FDBA74" strokeWidth="2" />

          <Stickman x={46} y={128} scale={0.62} pose="crying" sweat armL={[-14, 16]} armR={[20, 4]} legL={[-8, 44]} legR={[8, 44]} />
          <text x="150" y="148" textAnchor="middle" className="font-game" fontSize="28" fill={isBw ? INK : '#2563EB'}>
            23 ≠ 32
          </text>
          <text x="150" y="172" textAnchor="middle" className="font-game" fontSize="11.5" fill="#9A3412">
            십의 자리가 다르면 완전 다른 수!
          </text>
        </OpenStage>
      );
    }

    /* 08: 50까지 수 배열표 규칙 — J-man sliding right (+1) and dropping down (+10) on clean mini grid */
    case 'num50_skip_count_table': {
      const cells = [
        { x: 56, y: 58, val: '24', hi: true },
        { x: 112, y: 58, val: '25', hi: false },
        { x: 168, y: 58, val: '26', hi: false },
        { x: 56, y: 116, val: '34', hi: false },
        { x: 112, y: 116, val: '35', hi: false },
        { x: 168, y: 116, val: '36', hi: false },
      ];
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="배열표 오른쪽은 +1! 아래 칸은 +10!" hillTop={178}>
          {cells.map((c) => (
            <g key={c.val} transform={`translate(${c.x}, ${c.y})`}>
              <rect
                x="-22"
                y="-20"
                width="44"
                height="40"
                rx="4"
                fill={c.hi ? (isInkSaving ? '#FFFFFF' : '#FEF08A') : '#FFFFFF'}
                stroke={INK}
                strokeWidth="2.2"
              />
              <text x="0" y="9" textAnchor="middle" className="font-game" fontSize="22" fill={INK}>
                {c.val}
              </text>
            </g>
          ))}

          {/* +1 arrow right */}
          <path d="M 80 58 L 90 58" stroke="#2563EB" strokeWidth="3.2" strokeLinecap="round" />
          <text x="84" y="31" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#2563EB'}>
            +1 →
          </text>

          {/* +10 arrow down */}
          <path d="M 56 80 L 56 94" stroke="#DC2626" strokeWidth="3.2" strokeLinecap="round" />
          <text x="20" y="92" textAnchor="middle" className="font-game" fontSize="12.5" fill={isBw ? INK : '#DC2626'}>
            +10
          </text>

          <Stickman x={208} y={118} scale={0.68} pose="happy" armL={[-20, 4]} armR={[14, 16]} legL={[-8, 46]} legR={[8, 46]} />
          <text x="112" y="168" textAnchor="middle" className="font-game" fontSize="12" fill={isBw ? INK : '#047857'}>
            오른쪽(+1)=25 · 아래(+10)=34!
          </text>
        </OpenStage>
      );
    }

    /* 09: 1 큰 수 · 1 작은 수 (29->30) — J-man jumping over hurdle 29 -> 30 */
    case 'num50_one_more_less': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="29보다 1 큰 수는 다음 묶음 30! (210 ❌)" hillTop={176}>
          <text x="46" y="146" textAnchor="middle" className="font-game" fontSize="34" fill={isBw ? INK : '#2563EB'}>
            28
          </text>
          <text x="120" y="146" textAnchor="middle" className="font-game" fontSize="36" fill={INK}>
            29
          </text>
          <text x="194" y="146" textAnchor="middle" className="font-game" fontSize="38" fill={isBw ? INK : '#DC2626'}>
            30
          </text>

          <path d="M 102 106 Q 76 68 48 106" fill="none" stroke="#2563EB" strokeWidth="2.6" />
          <text x="68" y="74" textAnchor="middle" className="font-game" fontSize="12.5" fill={isBw ? INK : '#2563EB'}>
            -1
          </text>

          <path d="M 134 106 Q 164 62 192 106" fill="none" stroke="#DC2626" strokeWidth="2.8" />
          <text x="172" y="66" textAnchor="middle" className="font-game" fontSize="14" fill={isBw ? INK : '#DC2626'}>
            +1 껑충!
          </text>

          <Stickman x={158} y={40} scale={0.62} pose="happy" armL={[-16, 4]} armR={[18, 2]} legL={[-10, 42]} legR={[10, 38]} />
        </OpenStage>
      );
    }

    /* 10: 10 큰 수 · 10 작은 수 — Iron J-man flying vertically through 25 <- 35 -> 45 */
    case 'num50_ten_jump': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="10씩 점프할 땐 앞(십의 자리) 숫자만 ±1!" hillTop={180}>
          <text x="108" y="46" textAnchor="middle" className="font-game" fontSize="30" fill={isBw ? INK : '#2563EB'}>
            25
          </text>
          <text x="108" y="106" textAnchor="middle" className="font-game" fontSize="38" fill={INK}>
            35
          </text>
          <text x="108" y="166" textAnchor="middle" className="font-game" fontSize="32" fill={isBw ? INK : '#DC2626'}>
            45
          </text>

          <text x="52" y="74" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#2563EB'}>
            10 작음 ↑
          </text>
          <text x="52" y="138" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#DC2626'}>
            10 큼 ↓
          </text>

          <HeroJMan variant={'iron_fly' as HeroJManVariant} x={186} y={96} scale={0.78} bwMode={isBw} />
          <text x="184" y="164" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : '#047857'}>
            뒤 5는 그대로!
          </text>
        </OpenStage>
      );
    }

    /* 11: 50까지의 수 크기 비교 — J-man highlighting tens digits 4 > 3 in 42 > 39! */
    case 'num50_compare_size': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="십의 자리(10묶음)부터 먼저 비교! 42 > 39!" hillTop={178}>
          {/* 42 */}
          <circle cx="48" cy="70" r="22" fill={isInkSaving ? '#FFFFFF' : '#FEE2E2'} stroke="#DC2626" strokeWidth="2.4" />
          <text x="48" y="84" textAnchor="middle" className="font-game" fontSize="48" fill={isBw ? INK : '#DC2626'}>
            4
          </text>
          <text x="78" y="84" textAnchor="middle" className="font-game" fontSize="42" fill={INK}>
            2
          </text>

          {/* > symbol */}
          <text x="120" y="86" textAnchor="middle" className="font-game" fontSize="42" fill={isBw ? INK : '#059669'}>
            &gt;
          </text>

          {/* 39 */}
          <circle cx="162" cy="70" r="22" fill={isInkSaving ? '#FFFFFF' : '#DBEAFE'} stroke="#2563EB" strokeWidth="2.4" />
          <text x="162" y="84" textAnchor="middle" className="font-game" fontSize="48" fill={isBw ? INK : '#2563EB'}>
            3
          </text>
          <text x="192" y="84" textAnchor="middle" className="font-game" fontSize="42" fill={INK}>
            9
          </text>

          <Stickman x={120} y={132} scale={0.68} pose="headband" armL={[-26, 2]} armR={[26, 2]} legL={[-8, 46]} legR={[8, 46]} />
          <text x="120" y="122" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : '#047857'}>
            앞자리 4 &gt; 3 승!!
          </text>
        </OpenStage>
      );
    }

    /* 12: 짝수·홀수 비밀 — J-man pairing shoes by 2s! */
    case 'num50_even_odd_secret': {
      return (
        <OpenStage inkMode={inkMode} tone="gold" tipBar="끝자리 0·2·4·6·8은 짝수! 1·3·5·7·9는 홀수!" hillTop={180}>
          {/* Left: Even (짝수) */}
          <text x="58" y="34" textAnchor="middle" className="font-game" fontSize="18" fill={isBw ? INK : '#2563EB'}>
            짝수 (딱 맞음!)
          </text>
          {[0, 1].map((row) => (
            <g key={row} transform={`translate(58, ${62 + row * 28})`}>
              <circle cx="-12" cy="0" r="8" fill={isBw ? '#E2E8F0' : '#93C5FD'} stroke={INK} strokeWidth="1.6" />
              <circle cx="12" cy="0" r="8" fill={isBw ? '#E2E8F0' : '#93C5FD'} stroke={INK} strokeWidth="1.6" />
              <line x1="-12" y1="0" x2="12" y2="0" stroke="#2563EB" strokeWidth="2.4" />
            </g>
          ))}
          <text x="58" y="130" textAnchor="middle" className="font-game" fontSize="15" fill={isBw ? INK : '#1D4ED8'}>
            0, 2, 4, 6, 8
          </text>

          <line x1="120" y1="24" x2="120" y2="174" stroke="#FDE68A" strokeWidth="2" />

          {/* Right: Odd (홀수) */}
          <text x="182" y="34" textAnchor="middle" className="font-game" fontSize="18" fill={isBw ? INK : '#DC2626'}>
            홀수 (1개 남음!)
          </text>
          <g transform="translate(174, 62)">
            <circle cx="-12" cy="0" r="8" fill={isBw ? '#E2E8F0' : '#FCA5A5'} stroke={INK} strokeWidth="1.6" />
            <circle cx="12" cy="0" r="8" fill={isBw ? '#E2E8F0' : '#FCA5A5'} stroke={INK} strokeWidth="1.6" />
            <line x1="-12" y1="0" x2="12" y2="0" stroke="#DC2626" strokeWidth="2.4" />
          </g>
          <circle cx="174" cy="90" r="8" fill={isBw ? '#FFFFFF' : '#FACC15'} stroke="#DC2626" strokeWidth="2" />
          <text x="200" y="94" className="font-game" fontSize="11" fill="#DC2626">
            외톨이!
          </text>
          <text x="182" y="130" textAnchor="middle" className="font-game" fontSize="15" fill={isBw ? INK : '#DC2626'}>
            1, 3, 5, 7, 9
          </text>

          <Stickman x={120} y={136} scale={0.58} pose="sunglasses" armL={[-18, 6]} armR={[18, 6]} legL={[-8, 42]} legR={[8, 42]} />
        </OpenStage>
      );
    }

    /* BOSS */
    case 'num50_boss': {
      const bossText = isBw ? INK : isInkSaving ? '#B45309' : '#FDE047';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={isInkSaving ? '#FFFFFF' : '#0F172A'} />
          <text x="120" y="25" textAnchor="middle" className="font-game" fontSize="13.5" fill={bossText}>
            최종 보스! 50 열쇠 암호
          </text>
          {[
            { label: '1관문', q: '10×4 + 7', a: '47' },
            { label: '2관문', q: '39 + 1', a: '40' },
            { label: '3관문', q: '38 ○ 41', a: '<' },
          ].map((b, i) => {
            const x = 16 + i * 72;
            return (
              <g key={b.label} transform={`translate(${x}, 44)`}>
                <rect x="2" y="2" width="64" height="72" rx="3" fill={isInkSaving ? '#CBD5E1' : '#FACC15'} />
                <rect x="0" y="0" width="64" height="72" rx="3" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
                <text x="32" y="18" textAnchor="middle" className="font-game" fontSize="10.5" fill="#B45309">
                  {b.label}
                </text>
                <text x="32" y="37" textAnchor="middle" className="font-body font-bold" fontSize="10.5" fill="#334155">
                  {b.q}
                </text>
                <text x="32" y="61" textAnchor="middle" className="font-game" fontSize="20" fill="#DC2626">
                  {b.a}
                </text>
              </g>
            );
          })}
          <HeroJMan variant={'strange_shield' as HeroJManVariant} x={56} y={154} scale={0.76} bwMode={isBw} />
          <text x="164" y="160" textAnchor="middle" className="font-game" fontSize="13" fill={bossText}>
            “마흔일곱 1초 컷!”
          </text>
          <text x="120" y="212" textAnchor="middle" className="font-game" fontSize="11.5" fill={bossText}>
            1학년 1학기 5단원 보스 격파!!
          </text>
        </svg>
      );
    }

    /* PRAISE */
    case 'num50_praise':
    default: {
      const goldAccent = isBw ? INK : isInkSaving ? '#B45309' : '#FACC15';
      const goldText = isBw ? INK : isInkSaving ? '#B45309' : '#FDE047';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={isInkSaving ? '#FFFFFF' : '#0F172A'} />
          <polygon points="103,28 106,14 114,22 120,12 126,22 134,14 137,28" fill={goldAccent} stroke={isInkSaving ? INK : '#FACC15'} strokeWidth="1.2" />
          <text x="120" y="46" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            1-1 50까지의 수 완주!!
          </text>
          <HeroJMan variant={'super_stand' as HeroJManVariant} x={68} y={96} scale={0.8} bwMode={isBw} />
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
            1-1 50까지의 수 15장 올 클리어!
          </text>
          <text x="120" y="182" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
            ★ 1학년 1학기 수학 완전 정복 ★
          </text>
          <text x="120" y="213" textAnchor="middle" className="font-game" fontSize="13" fill={goldText}>
            전설의 1-1 챔피언 등극!!
          </text>
        </svg>
      );
    }
  }
};
