import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';
import { HeroJMan, HeroJManVariant } from './HeroJManVariants';

interface Num1_1ComicSceneProps {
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

type StickPose = 'sunglasses' | 'happy' | 'headband' | 'hero' | 'panic' | 'crying';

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
  const isHero = pose === 'hero';
  const hasHeadband = pose === 'headband' || isHero;
  const shoeColor = isHero ? '#FACC15' : '#7C3AED';

  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      {isHero && (
        <polygon
          points="-2,16 -22,34 -13,44 -1,31"
          fill="#EF4444"
          stroke={INK}
          strokeWidth="2"
          strokeLinejoin="round"
        />
      )}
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
      {(pose === 'headband' || pose === 'hero') && (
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
  {
    skyBg: string;
    rayFill: string;
    hillBack: string;
    hillFront: string;
    barStroke: string;
    barText: string;
  }
> = {
  blue: {
    skyBg: '#EFF6FF',
    rayFill: '#DBEAFE',
    hillBack: '#BFDBFE',
    hillFront: '#93C5FD',
    barStroke: '#2563EB',
    barText: '#1E40AF',
  },
  emerald: {
    skyBg: '#ECFDF5',
    rayFill: '#D1FAE5',
    hillBack: '#A7F3D0',
    hillFront: '#6EE7B7',
    barStroke: '#059669',
    barText: '#065F46',
  },
  gold: {
    skyBg: '#FEFCE8',
    rayFill: '#FEF08A',
    hillBack: '#FDE68A',
    hillFront: '#FCD34D',
    barStroke: '#D97706',
    barText: '#92400E',
  },
  hazard: {
    skyBg: '#FFF7ED',
    rayFill: '#FFEDD5',
    hillBack: '#FED7AA',
    hillFront: '#FDBA74',
    barStroke: '#EA580C',
    barText: '#9A3412',
  },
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
      <path
        d={`M 0 ${hillTop} Q 72 ${hillTop - 7} 145 ${hillTop - 1} T 240 ${hillTop - 4} L 240 230 L 0 230 Z`}
        fill={lightMode ? '#F1F5F9' : pal.hillBack}
      />
      <path
        d={`M 0 ${hillTop + 10} Q 110 ${hillTop + 5} 240 ${hillTop + 9} L 240 230 L 0 230 Z`}
        fill={lightMode ? '#E2E8F0' : pal.hillFront}
      />

      {children}

      {tipBar && (
        <g transform="translate(10, 198)">
          <rect x="1.5" y="1.5" width="220" height="23" rx="4" fill={lightMode ? '#CBD5E1' : INK} />
          <rect
            x="0"
            y="0"
            width="220"
            height="23"
            rx="4"
            fill="#FFFFFF"
            stroke={bwMode ? INK : pal.barStroke}
            strokeWidth="2"
          />
          <text
            x="110"
            y="15.5"
            textAnchor="middle"
            className="font-game"
            fontSize="9.8"
            fill={bwMode ? INK : pal.barText}
          >
            {tipBar}
          </text>
        </g>
      )}
    </svg>
  );
};

const AppleIcon: React.FC<{ x: number; y: number; scale?: number; bwMode?: boolean }> = ({
  x,
  y,
  scale = 1,
  bwMode = false,
}) => (
  <g transform={`translate(${x}, ${y}) scale(${scale})`}>
    <path d="M 0 -7 Q 4 -12 7 -9 Q 4 -5 0 -7 Z" fill={bwMode ? '#E2E8F0' : '#22C55E'} stroke={INK} strokeWidth="1.2" />
    <line x1="0" y1="-6" x2="0" y2="-10" stroke={INK} strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="0" cy="0" r="7.5" fill={bwMode ? '#FFFFFF' : '#EF4444'} stroke={INK} strokeWidth="1.7" />
    <circle cx="-2.4" cy="-2.2" r="1.4" fill="#FFFFFF" opacity="0.7" />
  </g>
);

const StarIcon: React.FC<{ x: number; y: number; r?: number; fill: string }> = ({ x, y, r = 8.5, fill }) => {
  const pts = Array.from({ length: 10 }, (_, idx) => {
    const rad = idx % 2 === 0 ? r : r * 0.46;
    const ang = (-Math.PI / 2) + (idx * Math.PI) / 5;
    return `${(x + Math.cos(ang) * rad).toFixed(1)},${(y + Math.sin(ang) * rad).toFixed(1)}`;
  }).join(' ');
  return <polygon points={pts} fill={fill} stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />;
};

const SpeechBubble: React.FC<{
  x: number;
  y: number;
  text: string;
  tailX?: number;
  stroke?: string;
  textColor?: string;
  w?: number;
}> = ({ x, y, text, tailX = 0, stroke = INK, textColor = INK, w }) => {
  const bw = w ?? Math.max(58, Math.min(116, text.length * 8.4 + 14));
  const half = bw / 2;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x={-half} y="-12" width={bw} height="20" rx="4" fill="#FFFFFF" stroke={stroke} strokeWidth="1.8" />
      <polygon
        points={`${tailX - 4},8 ${tailX + 4},8 ${tailX},14`}
        fill="#FFFFFF"
        stroke={stroke}
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <line x1={tailX - 3.2} y1="8" x2={tailX + 3.2} y2="8" stroke="#FFFFFF" strokeWidth="2.4" />
      <text x="0" y="2" textAnchor="middle" className="font-game" fontSize="9.4" fill={textColor}>
        {text}
      </text>
    </g>
  );
};

export const Num1_1ComicScene: React.FC<Num1_1ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const isBw = inkMode === 'bw_worksheet';
  const softBg = (c: string) => (isInkSaving ? '#FFFFFF' : c);
  const shadowInk = isInkSaving ? '#CBD5E1' : INK;

  switch (sceneType) {
    /* 00: 도감 설명서 — Hero J-man holding big numeral 9 + clean legend */
    case 'num1_1_guide': {
      const legend = [
        { color: '#2563EB', tag: '기본·원리', rank: '★ N', desc: '1~9 세기 · 읽기 · 순서 (4장)' },
        { color: '#059669', tag: '필살', rank: '★★ R', desc: '5묶음 · 1큰/작 · 비교 (4장)' },
        { color: '#D97706', tag: '핵심·도전', rank: '★★★ SR', desc: '0의 뜻 · 몇째 · 사이 수 (3장)' },
        { color: '#EA580C', tag: '함정', rank: '★★★ SR', desc: '6/9 뒤집힘 · 앞뒤 낚시 (2장)' },
        { color: '#0F172A', tag: '보스·칭찬', rank: '★★★★ SSR', desc: '열차 암호 · 완주 트로피 (2장)' },
      ];
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F8FAFC')} />
          <g transform="translate(36, 40)">
            <Stickman
              x={0}
              y={0}
              scale={0.78}
              pose="sunglasses"
              armL={[-16, 16]}
              armR={[18, -4]}
            />
            <text x="27" y="4" textAnchor="middle" className="font-game" fontSize="26" fill={isBw ? INK : '#2563EB'}>
              9
            </text>
          </g>
          <text x="150" y="25" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>
            9까지의 수 도감!
          </text>
          <text x="150" y="44" textAnchor="middle" className="font-game" fontSize="10.2" fill={isBw ? INK : '#EA580C'}>
            0부터 9까지 한 번에 마스터!
          </text>

          <rect x="13" y="64" width="216" height="26" rx="2" fill={shadowInk} />
          <rect x="11" y="62" width="216" height="26" rx="2" fill={isInkSaving ? '#FFFFFF' : '#FEF08A'} stroke={INK} strokeWidth="2" />
          <text x="119" y="79" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            순서: 세기 → 0과 순서 → 몇째 → 비교 · 보스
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
                <text x="129" y={ry} className="font-body font-bold" fontSize="8.2" fill="#475569">
                  {row.desc}
                </text>
              </g>
            );
          })}
        </svg>
      );
    }

    /* 01: 1부터 5까지 수 세기 — J-man jumping across 1~5 stepping stones with apples above */
    case 'num1_1_1to5_count': {
      const nums = [1, 2, 3, 4, 5];
      const colors = ['#EF4444', '#F97316', '#16A34A', '#2563EB', '#7C3AED'];
      const xs = [28, 74, 120, 166, 212];
      return (
        <OpenStage inkMode={inkMode} tone="blue" tipBar="하나씩 짚으며 1, 2, 3, 4, 5!" hillTop={168}>
          {/* Hopping dotted arc up to stone 3 where J-man jumps */}
          <path d="M 28 84 Q 51 54 74 84 Q 97 54 120 84" fill="none" stroke={isBw ? INK : '#3B82F6'} strokeWidth="2.2" strokeDasharray="4 3" />
          <path d="M 120 84 Q 143 54 166 84" fill="none" stroke={isBw ? INK : '#93C5FD'} strokeWidth="2" strokeDasharray="3 3" />

          {/* Jumping J-man mid-air above 3! */}
          <SpeechBubble x={120} y={24} text="하나, 둘, 셋!" stroke={isBw ? INK : '#2563EB'} textColor={isBw ? INK : '#1D4ED8'} />
          <Stickman
            x={120}
            y={52}
            scale={0.62}
            pose="happy"
            armL={[-18, 6]}
            armR={[18, 4]}
            legL={[-13, 44]}
            legR={[13, 42]}
          />

          {nums.map((num, idx) => {
            const cx = xs[idx];
            const fillCol = isBw ? INK : colors[idx];
            return (
              <g key={num}>
                {/* Big open bold numeral */}
                <text x={cx} y="128" textAnchor="middle" className="font-game" fontSize="34" fill={fillCol}>
                  {num}
                </text>
                {/* Matching apple count in clean column/cluster below */}
                <g transform={`translate(${cx}, 152)`}>
                  {Array.from({ length: num }, (_, k) => {
                    const row = Math.floor(k / 3);
                    const col = k % 3;
                    const countInRow = row === 0 ? Math.min(num, 3) : num - 3;
                    const ox = (col - (countInRow - 1) / 2) * 12;
                    const oy = row * 14 - (num > 3 ? 6 : 0);
                    return <AppleIcon key={k} x={ox} y={oy} scale={0.62} bwMode={isBw} />;
                  })}
                </g>
                <text x={cx} y="186" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
                  {['하나', '둘', '셋', '넷', '다섯'][idx]}
                </text>
              </g>
            );
          })}
        </OpenStage>
      );
    }

    /* 02: 수 읽는 두 가지 방법 — Strong J-man lifting giant 3, splitting into 개수(셋) vs 번호(삼) */
    case 'num1_1_read_write': {
      return (
        <OpenStage inkMode={inkMode} tone="blue" tipBar="개수는 하나·둘·셋 / 번호는 일·이·삼!" hillTop={176}>
          {/* Center J-man holding giant numeral 3 overhead */}
          <Stickman
            x={120}
            y={80}
            scale={0.72}
            pose="sunglasses"
            armL={[-16, -2]}
            armR={[16, -2]}
            legL={[-10, 50]}
            legR={[10, 50]}
          />
          <text x="120" y="58" textAnchor="middle" className="font-game" fontSize="54" fill={isBw ? INK : '#EA580C'} stroke="#FFFFFF" strokeWidth="2.5">
            3
          </text>

          {/* Left branch: Counting items (사과 셋) */}
          <path d="M 92 64 Q 58 60 44 82" fill="none" stroke={isBw ? INK : '#16A34A'} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M 41 75 L 43 84 L 51 80" fill="none" stroke={isBw ? INK : '#16A34A'} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <text x="48" y="34" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : '#047857'}>
            개수 셀 때
          </text>
          <AppleIcon x={26} y={102} scale={0.78} bwMode={isBw} />
          <AppleIcon x={46} y={102} scale={0.78} bwMode={isBw} />
          <AppleIcon x={66} y={102} scale={0.78} bwMode={isBw} />
          <text x="46" y="136" textAnchor="middle" className="font-game" fontSize="22" fill={isBw ? INK : '#047857'}>
            셋!
          </text>
          <text x="46" y="156" textAnchor="middle" className="font-body font-bold" fontSize="9.5" fill="#475569">
            하나·둘·셋·넷·다섯
          </text>

          {/* Right branch: Numbering/Order (3번, 삼!) */}
          <path d="M 148 64 Q 182 60 196 82" fill="none" stroke={isBw ? INK : '#2563EB'} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M 189 80 L 197 84 L 199 75" fill="none" stroke={isBw ? INK : '#2563EB'} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <text x="192" y="34" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : '#1D4ED8'}>
            번호 읽을 때
          </text>
          {/* Athlete jersey bib 3 */}
          <polygon points="178,90 206,90 210,115 174,115" fill="#FFFFFF" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
          <text x="192" y="109" textAnchor="middle" className="font-game" fontSize="15" fill={isBw ? INK : '#1D4ED8'}>
            3번
          </text>
          <text x="192" y="136" textAnchor="middle" className="font-game" fontSize="22" fill={isBw ? INK : '#1D4ED8'}>
            삼!
          </text>
          <text x="192" y="156" textAnchor="middle" className="font-body font-bold" fontSize="9.5" fill="#475569">
            일·이·삼·사·오
          </text>
        </OpenStage>
      );
    }

    /* 03: 6, 7, 8, 9 (5개 묶음 + 낱개!) — J-man holding a 5-star plate + tossing 3 stars = 8 */
    case 'num1_1_6to9_count': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="5개 묶고 3개 더 세면 바로 8(여덟)!" hillTop={178}>
          {/* Active J-man holding giant 5-star tray on left and tossing 3 stars on right */}
          <Stickman
            x={108}
            y={104}
            scale={0.72}
            pose="headband"
            armL={[-24, 6]}
            armR={[24, -4]}
            legL={[-10, 48]}
            legR={[10, 48]}
          />
          <SpeechBubble x={112} y={56} text="5부터 이어 세기!" stroke={isBw ? INK : '#059669'} textColor={isBw ? INK : '#065F46'} />

          {/* Left: 5 stars grouped cleanly in one big golden oval */}
          <ellipse
            cx="50"
            cy="92"
            rx="38"
            ry="24"
            fill={isInkSaving ? '#FFFFFF' : '#FEF9C3'}
            stroke={isBw ? INK : '#D97706'}
            strokeWidth="2.4"
          />
          <StarIcon x={30} y={84} r={7.5} fill={isBw ? '#E2E8F0' : '#FACC15'} />
          <StarIcon x={50} y={84} r={7.5} fill={isBw ? '#E2E8F0' : '#FACC15'} />
          <StarIcon x={70} y={84} r={7.5} fill={isBw ? '#E2E8F0' : '#FACC15'} />
          <StarIcon x={40} y={102} r={7.5} fill={isBw ? '#E2E8F0' : '#FACC15'} />
          <StarIcon x={60} y={102} r={7.5} fill={isBw ? '#E2E8F0' : '#FACC15'} />
          <text x="50" y="136" textAnchor="middle" className="font-game" fontSize="22" fill={isBw ? INK : '#D97706'}>
            5개
          </text>

          {/* Plus sign */}
          <text x="108" y="34" textAnchor="middle" className="font-game" fontSize="20" fill={INK}>
            5 + 3 = 8
          </text>

          {/* Right: 3 extra stars counted 6, 7, 8! */}
          <StarIcon x={156} y={76} r={8} fill={isBw ? '#FFFFFF' : '#FB923C'} />
          <text x="156" y="99" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : '#EA580C'}>
            6
          </text>
          <StarIcon x={184} y={64} r={8} fill={isBw ? '#FFFFFF' : '#FB923C'} />
          <text x="184" y="87" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : '#EA580C'}>
            7
          </text>
          <StarIcon x={212} y={76} r={8} fill={isBw ? '#FFFFFF' : '#EF4444'} />
          <text x="212" y="99" textAnchor="middle" className="font-game" fontSize="13" fill={isBw ? INK : '#DC2626'}>
            8!
          </text>

          {/* Big bold answer 8 */}
          <text x="186" y="146" textAnchor="middle" className="font-game" fontSize="42" fill={isBw ? INK : '#047857'}>
            8
          </text>
          <text x="186" y="166" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
            여덟 · 팔
          </text>
        </OpenStage>
      );
    }

    /* 04: 6 vs 9 함정 — Handstand upside-down J-man sweating in shock as 6 rotates 180deg into 9! */
    case 'num1_1_6_vs_9_trap': {
      return (
        <OpenStage inkMode={inkMode} tone="hazard" tipBar="배가 아래면 6! 머리가 위면 9!" hillTop={178}>
          <text x="120" y="25" textAnchor="middle" className="font-game" fontSize="13" fill={isBw ? INK : '#DC2626'}>
            물구나무 서면 큰일 난다?!
          </text>

          {/* Left: Proper upright 6 (tail UP, round belly DOWN) */}
          <text x="48" y="114" textAnchor="middle" className="font-game" fontSize="66" fill={isBw ? INK : '#2563EB'}>
            6
          </text>
          <path d="M 48 128 L 48 144" stroke={isBw ? INK : '#2563EB'} strokeWidth="2.4" />
          <text x="48" y="160" textAnchor="middle" className="font-game" fontSize="11" fill={isBw ? INK : '#1D4ED8'}>
            배가 아래 = 6
          </text>

          {/* Center: Upside-down panicked J-man spinning in the middle! */}
          <SpeechBubble x={120} y={48} text="어?! 똑같잖아!!" stroke="#DC2626" textColor="#DC2626" />
          <Stickman
            x={120}
            y={128}
            scale={0.68}
            rotate={180}
            pose="panic"
            sweat
            armL={[-15, 22]}
            armR={[15, 22]}
            legL={[-10, 48]}
            legR={[10, 48]}
          />

          {/* Curved flip arrow */}
          <path d="M 74 72 Q 120 56 166 72" fill="none" stroke="#EF4444" strokeWidth="2.4" strokeDasharray="4 3" />
          <path d="M 160 66 L 168 72 L 161 78" fill="none" stroke="#EF4444" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

          {/* Right: Proper upright 9 (round head UP, tail DOWN) */}
          <text x="192" y="114" textAnchor="middle" className="font-game" fontSize="66" fill={isBw ? INK : '#DC2626'}>
            9
          </text>
          <path d="M 192 128 L 192 144" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.4" />
          <text x="192" y="160" textAnchor="middle" className="font-game" fontSize="11" fill={isBw ? INK : '#B91C1C'}>
            머리가 위 = 9
          </text>
        </OpenStage>
      );
    }

    /* 05: 아무것도 없는 수, 0 — J-man shaking upside-down empty cookie jar with falling crumb! */
    case 'num1_1_zero_meaning': {
      return (
        <OpenStage inkMode={inkMode} tone="gold" tipBar="하나도 남지 않았을 때 쓰는 수 = 0!" hillTop={178}>
          {/* Top sequence 3 -> 2 -> 1 -> 0 */}
          {[3, 2, 1, 0].map((val, idx) => {
            const x = 32 + idx * 42;
            const isZero = val === 0;
            return (
              <g key={val}>
                <text
                  x={x}
                  y={isZero ? 58 : 54}
                  textAnchor="middle"
                  className="font-game"
                  fontSize={isZero ? 32 : 24}
                  fill={isZero ? (isBw ? INK : '#DC2626') : '#64748B'}
                >
                  {val}
                </text>
                {idx < 3 && (
                  <text x={x + 21} y="52" textAnchor="middle" className="font-game" fontSize="16" fill="#94A3B8">
                    →
                  </text>
                )}
              </g>
            );
          })}

          {/* Shaking empty cookie jar held by crying J-man */}
          <Stickman
            x={64}
            y={122}
            scale={0.74}
            pose="crying"
            armL={[-14, 18]}
            armR={[24, -4]}
            legL={[-9, 50]}
            legR={[9, 50]}
          />
          <g transform="translate(106, 98) rotate(26)">
            <rect x="-15" y="-18" width="30" height="36" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <ellipse cx="0" cy="-18" rx="11" ry="3.5" fill="#E2E8F0" stroke={INK} strokeWidth="1.8" />
            <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="10" fill="#94A3B8">
              텅~
            </text>
          </g>
          {/* Tiny empty plate underneath */}
          <ellipse cx="118" cy="166" rx="22" ry="6" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
          <path d="M 112 136 L 112 146 M 120 132 L 120 144" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="2 2" />

          {/* Giant smiling 0 hero number */}
          <text x="190" y="138" textAnchor="middle" className="font-game" fontSize="86" fill={isBw ? INK : '#D97706'}>
            0
          </text>
          <text x="190" y="164" textAnchor="middle" className="font-game" fontSize="12" fill={isBw ? INK : '#B45309'}>
            영 또는 공!
          </text>
        </OpenStage>
      );
    }

    /* 06: 1 큰 수 · 1 작은 수 — J-man jumping left (-1 -> 4) & right (+1 -> 6) from stone 5 */
    case 'num1_1_one_more_less': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="5보다 1 작은 수 4 · 5보다 1 큰 수 6!" hillTop={170}>
          {/* Stepping stone stream 4, 5, 6 */}
          <ellipse cx="46" cy="154" rx="28" ry="16" fill="#FFFFFF" stroke={isBw ? INK : '#2563EB'} strokeWidth="2.6" />
          <text x="46" y="163" textAnchor="middle" className="font-game" fontSize="30" fill={isBw ? INK : '#2563EB'}>
            4
          </text>

          <ellipse cx="120" cy="152" rx="31" ry="18" fill={isInkSaving ? '#FFFFFF' : '#FEF08A'} stroke={INK} strokeWidth="2.8" />
          <text x="120" y="162" textAnchor="middle" className="font-game" fontSize="34" fill={INK}>
            5
          </text>

          <ellipse cx="194" cy="154" rx="28" ry="16" fill="#FFFFFF" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.6" />
          <text x="194" y="163" textAnchor="middle" className="font-game" fontSize="30" fill={isBw ? INK : '#DC2626'}>
            6
          </text>

          {/* Left jump arc (-1) */}
          <path d="M 106 126 Q 76 78 48 128" fill="none" stroke={isBw ? INK : '#2563EB'} strokeWidth="2.8" strokeLinecap="round" />
          <path d="M 46 120 L 47 130 L 56 125" fill="none" stroke={isBw ? INK : '#2563EB'} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <text x="58" y="84" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#1D4ED8'}>
            1 작은 수
          </text>

          {/* Right jump arc (+1) */}
          <path d="M 134 126 Q 164 78 192 128" fill="none" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.8" strokeLinecap="round" />
          <path d="M 184 125 L 193 130 L 194 120" fill="none" stroke={isBw ? INK : '#DC2626'} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <text x="182" y="84" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#DC2626'}>
            1 큰 수
          </text>

          {/* Center J-man standing ready on stone 5 pointing both ways */}
          <Stickman
            x={120}
            y={82}
            scale={0.68}
            pose="sunglasses"
            armL={[-22, 16]}
            armR={[22, 16]}
            legL={[-8, 48]}
            legR={[8, 48]}
          />
          <SpeechBubble x={120} y={32} text="1씩 점프!" stroke={isBw ? INK : '#059669'} textColor={isBw ? INK : '#065F46'} />
        </OpenStage>
      );
    }

    /* 07: 0부터 9까지 수의 순서 — J-man climbing 0→9 stairs planting flag 9 at summit! */
    case 'num1_1_order_stairs': {
      return (
        <OpenStage inkMode={inkMode} tone="blue" tipBar="0부터 9까지 차례대로 커지는 계단!" hillTop={184}>
          {/* 10 rising staircase columns from 0 to 9 */}
          {Array.from({ length: 10 }, (_, idx) => {
            const x = 16 + idx * 20.5;
            const h = 22 + idx * 13;
            const y = 180 - h;
            const isTop = idx === 9;
            return (
              <g key={idx}>
                <rect
                  x={x}
                  y={y}
                  width="19"
                  height={h}
                  rx="2"
                  fill={isTop ? (isBw ? '#E2E8F0' : '#FDE047') : isInkSaving ? '#FFFFFF' : '#DBEAFE'}
                  stroke={INK}
                  strokeWidth="1.6"
                />
                <text
                  x={x + 9.5}
                  y={y + 15}
                  textAnchor="middle"
                  className="font-game"
                  fontSize="11.5"
                  fill={isTop ? '#DC2626' : INK}
                >
                  {idx}
                </text>
              </g>
            );
          })}

          {/* Climbing arrow */}
          <path d="M 28 134 L 184 30" fill="none" stroke={isBw ? INK : '#EA580C'} strokeWidth="2.6" strokeDasharray="5 3" />
          <path d="M 176 28 L 186 29 L 181 38" fill="none" stroke={isBw ? INK : '#EA580C'} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <text x="88" y="64" transform="rotate(-33 88 64)" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : '#EA580C'}>
            1씩 커져요!
          </text>

          {/* Hero J-man standing at summit step 8/9 holding victory flag */}
          <Stickman
            x={198}
            y={28}
            scale={0.56}
            pose="happy"
            armL={[-14, 18]}
            armR={[18, 2]}
            legL={[-7, 46]}
            legR={[8, 42]}
          />
          <line x1="210" y1="30" x2="210" y2="8" stroke={INK} strokeWidth="2" />
          <polygon points="210,8 228,14 210,20" fill={isBw ? '#CBD5E1' : '#EF4444'} stroke={INK} strokeWidth="1.5" />
        </OpenStage>
      );
    }

    /* 08: 몇째 vs 몇 명 — Top: 3명(lasso around 1,2,3) vs Bottom: 셋째(spotlight flag on #3 ONLY!) */
    case 'num1_1_ordinal_cardinal': {
      const xs = [46, 86, 126, 166, 206];
      return (
        <OpenStage inkMode={inkMode} tone="gold" tipBar="3명은 모두 세 명! 셋째는 3번 딱 한 명!" hillTop={182}>
          {/* Row 1: 앞에서 3명 (1, 2, 3 all circled in green bracket) */}
          <text x="20" y="25" className="font-game" fontSize="12" fill={isBw ? INK : '#047857'}>
            ① 앞에서 3명 = 모두 3명!
          </text>
          <rect x="28" y="34" width="116" height="48" rx="18" fill={isInkSaving ? '#F8FAFC' : '#DCFCE7'} stroke={isBw ? INK : '#16A34A'} strokeWidth="2.4" />
          {xs.map((cx, i) => (
            <g key={`top-${i}`} transform={`translate(${cx}, 52)`}>
              <circle cx="0" cy="0" r="10.5" fill={i < 3 ? '#FFFFFF' : '#E2E8F0'} stroke={INK} strokeWidth="2" />
              <text x="0" y="4" textAnchor="middle" className="font-game" fontSize="11.5" fill={i < 3 ? (isBw ? INK : '#047857') : '#94A3B8'}>
                {i + 1}
              </text>
            </g>
          ))}
          <text x="86" y="76" textAnchor="middle" className="font-game" fontSize="9.5" fill={isBw ? INK : '#047857'}>
            1번, 2번, 3번 전부!
          </text>

          {/* Divider */}
          <line x1="18" y1="98" x2="222" y2="98" stroke="#FDE68A" strokeWidth="2" />

          {/* Row 2: 앞에서 셋째 (ONLY #3 wearing crown + J-man waving flag!) */}
          <text x="20" y="119" className="font-game" fontSize="12" fill={isBw ? INK : '#DC2626'}>
            ② 앞에서 셋째 = 딱 1명!
          </text>
          {xs.map((cx, i) => {
            const isThird = i === 2;
            return (
              <g key={`bot-${i}`} transform={`translate(${cx}, 148)`}>
                {isThird ? (
                  <>
                    <polygon points="-10,-16 -7,-25 0,-19 7,-25 10,-16" fill={isBw ? '#E2E8F0' : '#FACC15'} stroke={INK} strokeWidth="1.4" />
                    <Stickman x={0} y={0} scale={0.54} pose="happy" armL={[-16, 6]} armR={[16, 6]} legL={[-7, 42]} legR={[7, 42]} />
                  </>
                ) : (
                  <g>
                    <circle cx="0" cy="0" r="10.5" fill="#F1F5F9" stroke="#94A3B8" strokeWidth="1.8" />
                    <text x="0" y="4" textAnchor="middle" className="font-game" fontSize="11.5" fill="#94A3B8">
                      {i + 1}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </OpenStage>
      );
    }

    /* 09: 앞에서 셋째? 뒤에서 셋째? — Confused J-man checking Front vs Back arrows on 6 train cars */
    case 'num1_1_direction_trap': {
      const cars = ['가', '나', '다', '라', '마', '바'];
      const xs = [26, 64, 102, 140, 178, 216];
      return (
        <OpenStage inkMode={inkMode} tone="hazard" tipBar="앞에서인지 뒤에서인지 화살표부터 긋기!" hillTop={178}>
          {/* Front vs Back directional arrows */}
          <text x="20" y="30" className="font-game" fontSize="12" fill={isBw ? INK : '#2563EB'}>
            앞에서 →
          </text>
          <text x="220" y="30" textAnchor="end" className="font-game" fontSize="12" fill={isBw ? INK : '#DC2626'}>
            ← 뒤에서
          </text>

          {/* Panicked J-man standing between "다" and "라" looking both ways! */}
          <Stickman
            x={120}
            y={54}
            scale={0.62}
            pose="panic"
            sweat
            armL={[-18, 12]}
            armR={[18, 12]}
            legL={[-8, 44]}
            legR={[8, 44]}
          />
          <SpeechBubble x={120} y={18} text="누가 셋째지?!" stroke="#EA580C" textColor="#C2410C" />

          {/* 6 train cars */}
          <line x1="16" y1="142" x2="224" y2="142" stroke={INK} strokeWidth="3" />
          {cars.map((ch, idx) => {
            const cx = xs[idx];
            const isFront3 = idx === 2;
            const isBack3 = idx === 3;
            return (
              <g key={ch} transform={`translate(${cx}, 122)`}>
                <rect
                  x="-15"
                  y="-14"
                  width="30"
                  height="28"
                  rx="4"
                  fill={isFront3 ? (isBw ? '#E2E8F0' : '#DBEAFE') : isBack3 ? (isBw ? '#CBD5E1' : '#FEE2E2') : '#FFFFFF'}
                  stroke={isFront3 ? (isBw ? INK : '#2563EB') : isBack3 ? (isBw ? INK : '#DC2626') : INK}
                  strokeWidth={isFront3 || isBack3 ? '2.4' : '1.8'}
                />
                <circle cx="-8" cy="17" r="3.5" fill={INK} />
                <circle cx="8" cy="17" r="3.5" fill={INK} />
                <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
                  {ch}
                </text>
                {isFront3 && (
                  <text x="0" y="38" textAnchor="middle" className="font-game" fontSize="10" fill={isBw ? INK : '#2563EB'}>
                    앞 셋째!
                  </text>
                )}
                {isBack3 && (
                  <text x="0" y="38" textAnchor="middle" className="font-game" fontSize="10" fill={isBw ? INK : '#DC2626'}>
                    뒤 셋째!
                  </text>
                )}
              </g>
            );
          })}
        </OpenStage>
      );
    }

    /* 10: 짝 지어서 수 크기 비교 — J-man tying 1:1 matching lines between 7 frogs & 5 hats */
    case 'num1_1_compare_match': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="하나씩 짝짓고 남는 7이 더 크다! (7 > 5)" hillTop={180}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="12.5" fill={isBw ? INK : '#047857'}>
            하나씩 짝지어 보니 2마리가 남네!
          </text>

          {/* Left column: 7 green circles/frogs */}
          <text x="46" y="42" textAnchor="middle" className="font-game" fontSize="16" fill={isBw ? INK : '#16A34A'}>
            개구리 7
          </text>
          {/* Right column: 5 hats */}
          <text x="186" y="42" textAnchor="middle" className="font-game" fontSize="16" fill={isBw ? INK : '#2563EB'}>
            모자 5
          </text>

          {Array.from({ length: 7 }, (_, i) => {
            const fy = 58 + i * 19;
            const paired = i < 5;
            return (
              <g key={i}>
                {/* Frog dot */}
                <circle cx="46" cy={fy} r="7.5" fill={paired ? (isBw ? '#E2E8F0' : '#4ADE80') : isBw ? '#CBD5E1' : '#FACC15'} stroke={INK} strokeWidth="1.7" />
                <circle cx="43.5" cy={fy - 2} r="1.3" fill={INK} />
                <circle cx="48.5" cy={fy - 2} r="1.3" fill={INK} />
                {paired ? (
                  <>
                    <line x1="55" y1={fy} x2="174" y2={fy} stroke={isBw ? INK : '#059669'} strokeWidth="2" strokeDasharray="4 3" />
                    {/* Hat */}
                    <path d={`M 176 ${fy + 3} L 196 ${fy + 3} L 192 ${fy - 5} L 180 ${fy - 5} Z`} fill={isBw ? '#FFFFFF' : '#60A5FA'} stroke={INK} strokeWidth="1.6" />
                  </>
                ) : (
                  <text x="66" y={fy + 4} className="font-game" fontSize="11" fill={isBw ? INK : '#DC2626'}>
                    남음!
                  </text>
                )}
              </g>
            );
          })}

          {/* J-man holding the matching rope */}
          <Stickman
            x={124}
            y={128}
            scale={0.68}
            pose="happy"
            armL={[-20, 8]}
            armR={[20, 8]}
            legL={[-8, 48]}
            legR={[8, 48]}
          />
        </OpenStage>
      );
    }

    /* 11: 크다(>), 작다(<) 악어 입 — J-man puppeteering giant Crocodile mouth eating the bigger 8! */
    case 'num1_1_compare_symbols': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="악어 입은 무조건 더 큰 수를 향해 벌려!" hillTop={178}>
          {/* Big 8 > 4 */}
          <text x="52" y="88" textAnchor="middle" className="font-game" fontSize="54" fill={isBw ? INK : '#DC2626'}>
            8
          </text>
          <text x="190" y="88" textAnchor="middle" className="font-game" fontSize="34" fill="#64748B">
            4
          </text>

          {/* Giant Crocodile Mouth '>' opening LEFT toward 8 */}
          <g transform="translate(120, 72)">
            <path d="M -26 -24 L 22 0 L -26 24" fill="none" stroke={isBw ? INK : '#059669'} strokeWidth="8.5" strokeLinecap="round" strokeLinejoin="round" />
            {/* Crocodile teeth */}
            <polygon points="-20,-20 -13,-17 -17,-11" fill="#FFFFFF" stroke={INK} strokeWidth="1" />
            <polygon points="-8,-13 -1,-10 -5,-5" fill="#FFFFFF" stroke={INK} strokeWidth="1" />
            <polygon points="-20,20 -13,17 -17,11" fill="#FFFFFF" stroke={INK} strokeWidth="1" />
            <polygon points="-8,13 -1,10 -5,5" fill="#FFFFFF" stroke={INK} strokeWidth="1" />
          </g>

          {/* J-man standing below cheering and pointing at open jaws */}
          <Stickman
            x={52}
            y={128}
            scale={0.62}
            pose="sunglasses"
            armL={[-16, 16]}
            armR={[20, -4]}
            legL={[-8, 46]}
            legR={[8, 46]}
          />
          <text x="150" y="138" textAnchor="middle" className="font-game" fontSize="13" fill={isBw ? INK : '#047857'}>
            8이 더 크니까 냠!
          </text>
          <text x="150" y="164" textAnchor="middle" className="font-game" fontSize="22" fill={isBw ? INK : '#1D4ED8'}>
            3 &lt; 6
          </text>
        </OpenStage>
      );
    }

    /* 12: 빈칸 추리! 사이 수 찾기 — Detective J-man with magnifying glass over stepping bridge 4-?-6-?-8 */
    case 'num1_1_neighbor_puzzle': {
      const items = [
        { val: '4', missing: false },
        { val: '5', missing: true },
        { val: '6', missing: false },
        { val: '7', missing: true },
        { val: '8', missing: false },
      ];
      const xs = [28, 74, 120, 166, 212];
      return (
        <OpenStage inkMode={inkMode} tone="gold" tipBar="4와 6 사이는 5! 6과 8 사이는 7!" hillTop={178}>
          {/* J-man inspecting with giant magnifying glass */}
          <Stickman
            x={72}
            y={58}
            scale={0.66}
            pose="headband"
            armL={[-16, 16]}
            armR={[24, 6]}
            legL={[-8, 46]}
            legR={[8, 46]}
          />
          <circle cx="110" cy="64" r="14" fill="#FFFFFF" fillOpacity="0.6" stroke={INK} strokeWidth="2.8" />
          <line x1="99" y1="74" x2="90" y2="83" stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
          <SpeechBubble x={170} y={42} text="사이 수 딱 걸렸어!" stroke={isBw ? INK : '#D97706'} textColor={isBw ? INK : '#92400E'} />

          {/* Number track with dashes */}
          <line x1="28" y1="142" x2="212" y2="142" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
          {items.map((it, idx) => {
            const cx = xs[idx];
            return (
              <g key={idx}>
                <circle
                  cx={cx}
                  cy="142"
                  r="19"
                  fill={it.missing ? (isInkSaving ? '#FFFFFF' : '#FEF08A') : '#FFFFFF'}
                  stroke={it.missing ? (isBw ? INK : '#DC2626') : INK}
                  strokeWidth={it.missing ? '2.8' : '2.2'}
                  strokeDasharray={it.missing ? '4 2' : undefined}
                />
                <text
                  x={cx}
                  y="151"
                  textAnchor="middle"
                  className="font-game"
                  fontSize="24"
                  fill={it.missing ? (isBw ? INK : '#DC2626') : INK}
                >
                  {it.val}
                </text>
              </g>
            );
          })}
          <text x="120" y="182" textAnchor="middle" className="font-game" fontSize="11" fill={isBw ? INK : '#B45309'}>
            앞뒤 숫자를 보면 가운데 수가 보여!
          </text>
        </OpenStage>
      );
    }

    /* BOSS: 최종 보스! 0~9 열차 암호 풀기 */
    case 'num1_1_boss': {
      const bossText = isBw ? INK : isInkSaving ? '#B45309' : '#FDE047';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={isInkSaving ? '#FFFFFF' : '#0F172A'} />
          <polygon points="0,0 52,0 120,120 0,88" fill={isInkSaving ? '#F8FAFC' : '#1E293B'} opacity="0.65" />
          <polygon points="240,0 188,0 120,120 240,88" fill={isInkSaving ? '#F8FAFC' : '#1E293B'} opacity="0.65" />

          <text x="120" y="25" textAnchor="middle" className="font-game" fontSize="13.5" fill={bossText}>
            최종 보스! 3관문 암호 풀기
          </text>

          {/* 3 clean boss challenge cards */}
          {[
            { label: '1관문', q: '5와 2', a: '7' },
            { label: '2관문', q: '앞 셋째', a: '3번' },
            { label: '3관문', q: '8 + 1', a: '9' },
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
                <text x="32" y="61" textAnchor="middle" className="font-game" fontSize="19" fill="#DC2626">
                  {b.a}
                </text>
              </g>
            );
          })}

          <HeroJMan variant={'karate_kick' as HeroJManVariant} x={56} y={154} scale={0.76} bwMode={isBw} />
          <text x="164" y="160" textAnchor="middle" className="font-game" fontSize="13" fill={bossText}>
            “3관문 한 번에 격파!!”
          </text>
          <text x="120" y="212" textAnchor="middle" className="font-game" fontSize="11.5" fill={bossText}>
            세기 · 순서 · 1 큰 수 모두 통과!
          </text>
        </svg>
      );
    }

    /* PRAISE: 완주 칭찬 포카 */
    case 'num1_1_praise':
    default: {
      const goldAccent = isBw ? INK : isInkSaving ? '#B45309' : '#FACC15';
      const goldText = isBw ? INK : isInkSaving ? '#B45309' : '#FDE047';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={isInkSaving ? '#FFFFFF' : '#0F172A'} />
          <polygon
            points="103,28 106,14 114,22 120,12 126,22 134,14 137,28"
            fill={goldAccent}
            stroke={isInkSaving ? INK : '#FACC15'}
            strokeWidth="1.2"
          />
          <text x="120" y="46" textAnchor="middle" className="font-game" fontSize="14" fill={goldText}>
            1-1 9까지의 수 완주!!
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
            0~9 세기 · 몇째 · 비교 올 클리어!
          </text>
          <text x="120" y="182" textAnchor="middle" className="font-game" fontSize="10" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>
          <text x="120" y="213" textAnchor="middle" className="font-game" fontSize="13" fill={goldText}>
            1학년 수 마스터 등극!!
          </text>
        </svg>
      );
    }
  }
};
