import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';
import { HeroJMan } from './HeroJManVariants';

interface Shape1_2ComicSceneProps {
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
          <rect x="-12" y="-5" width="24" height="7" rx="2" fill="#3B82F6" stroke={INK} strokeWidth="1.5" />
          <path d="M -4 6 Q 0 9 5 5" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
        </g>
      ) : (
        <>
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
        </>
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

export const Shape1_2ComicScene: React.FC<Shape1_2ComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isInkSaving = inkMode !== 'full';
  const isBw = inkMode === 'bw_worksheet';
  const softBg = (c: string) => (isInkSaving ? '#FFFFFF' : c);
  const shadowInk = isInkSaving ? '#CBD5E1' : INK;

  switch (sceneType) {
    /* 00: 도감 설명서 */
    case 'shape1_2_guide': {
      const legend = [
        { color: '#2563EB', tag: '기본', rank: '★ N', desc: '□ 네모 · △ 세모 · ○ 동그라미 (3장)' },
        { color: '#059669', tag: '필살', rank: '★★ R', desc: '생활 찾기 · 만지기 · 그림 세기 · 규칙 (4장)' },
        { color: '#D97706', tag: '핵심·도전', rank: '★★★ SR', desc: '입체 본뜨기 · 점판 그리기 (2장)' },
        { color: '#EA580C', tag: '함정', rank: '★★★ SR', desc: '기울어진 모양 · 끊긴 선 함정 (2장)' },
        { color: '#0F172A', tag: '보스·칭찬', rank: '★★★★ SSR', desc: '성문 열쇠 · 모양 박사 (2장)' },
      ];
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F8FAFC')} />
          <g transform="translate(36, 42)">
            <Stickman x={0} y={0} scale={0.72} pose="sunglasses" armL={[-16, 12]} armR={[19, -2]} />
            <rect x="17" y="-12" width="12" height="12" fill={isBw ? '#E2E8F0' : '#3B82F6'} stroke={INK} strokeWidth="1.8" />
            <polygon points="33,-12 45,-12 39,-22" fill={isBw ? '#E2E8F0' : '#FACC15'} stroke={INK} strokeWidth="1.8" />
            <circle cx="38" cy="4" r="6" fill={isBw ? '#E2E8F0' : '#10B981'} stroke={INK} strokeWidth="1.8" />
          </g>
          <text x="152" y="25" textAnchor="middle" className="font-game" fontSize="14.5" fill={INK}>
            여러 가지 모양 도감!
          </text>
          <text x="152" y="44" textAnchor="middle" className="font-game" fontSize="10" fill={isBw ? INK : '#2563EB'}>
            평평한 □ · △ · ○ 대탐험!
          </text>

          <rect x="13" y="64" width="216" height="26" rx="2" fill={shadowInk} />
          <rect x="11" y="62" width="216" height="26" rx="2" fill={isInkSaving ? '#FFFFFF' : '#FEF08A'} stroke={INK} strokeWidth="2" />
          <text x="119" y="79" textAnchor="middle" className="font-game" fontSize="10" fill={INK}>
            목표: 뾰족 점·선·규칙 14장 다 모으기!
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
            함정 2장을 피하면 평면도형 박사!
          </text>
        </svg>
      );
    }

    /* 01: 입체 본뜨기 */
    case 'shape1_2_stamp_blocks': {
      return (
        <OpenStage inkMode={inkMode} tone="gold" tipBar="입체 물건의 평평한 면을 본뜨면 □ △ ○!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            물건 도장 꾹! 무슨 모양?
          </text>
          {/* Cube -> Square */}
          <g transform="translate(42, 60)">
            <rect x="-14" y="-12" width="24" height="24" fill={isBw ? '#E2E8F0' : '#93C5FD'} stroke={INK} strokeWidth="2" />
            <polygon points="-14,-12 -6,-20 18,-20 10,-12" fill={isBw ? '#F1F5F9' : '#BFDBFE'} stroke={INK} strokeWidth="1.8" />
            <polygon points="10,-12 18,-20 18,4 10,12" fill={isBw ? '#CBD5E1' : '#60A5FA'} stroke={INK} strokeWidth="1.8" />
            <text x="2" y="30" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
              ↓
            </text>
            <rect x="-13" y="38" width="26" height="26" fill={isBw ? '#FFFFFF' : '#3B82F6'} stroke={INK} strokeWidth="2.4" />
            <text x="0" y="79" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
              네모
            </text>
          </g>
          {/* Triangular prism -> Triangle */}
          <g transform="translate(120, 60)">
            <polygon points="-14,12 14,12 0,-14" fill={isBw ? '#E2E8F0' : '#FDE047'} stroke={INK} strokeWidth="2" />
            <polygon points="0,-14 14,-20 26,6 14,12" fill={isBw ? '#CBD5E1' : '#FACC15'} stroke={INK} strokeWidth="1.8" />
            <text x="0" y="30" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
              ↓
            </text>
            <polygon points="-15,64 15,64 0,38" fill={isBw ? '#FFFFFF' : '#F59E0B'} stroke={INK} strokeWidth="2.4" />
            <text x="0" y="79" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
              세모
            </text>
          </g>
          {/* Cylinder -> Circle */}
          <g transform="translate(194, 60)">
            <rect x="-13" y="-12" width="26" height="24" fill={isBw ? '#E2E8F0' : '#6EE7B7'} stroke={INK} strokeWidth="2" />
            <ellipse cx="0" cy="-12" rx="13" ry="5" fill={isBw ? '#F1F5F9' : '#A7F3D0'} stroke={INK} strokeWidth="1.8" />
            <text x="0" y="30" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
              ↓
            </text>
            <circle cx="0" cy="51" r="14" fill={isBw ? '#FFFFFF' : '#10B981'} stroke={INK} strokeWidth="2.4" />
            <text x="0" y="79" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
              동그라미
            </text>
          </g>
          <Stickman x={120} y={142} scale={0.62} pose="happy" armL={[-18, -6]} armR={[18, -6]} />
        </OpenStage>
      );
    }

    /* 02: 네모 모양 */
    case 'shape1_2_square_four': {
      return (
        <OpenStage inkMode={inkMode} tone="blue" tipBar="□(네모): 곧은 선 4개 · 뾰족한 곳 4군데!" hillTop={178}>
          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="14.5" fill={isBw ? INK : '#1D4ED8'}>
            □ 네모 모양의 비밀!
          </text>
          <g transform="translate(135, 92)">
            <rect x="-42" y="-34" width="84" height="68" fill={isBw ? '#FFFFFF' : '#DBEAFE'} stroke={isBw ? INK : '#2563EB'} strokeWidth="4" />
            {/* 4 red corner dots */}
            {[
              [-42, -34],
              [42, -34],
              [42, 34],
              [-42, 34],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="5.5" fill={isBw ? INK : '#EA580C'} stroke="#FFFFFF" strokeWidth="1.4" />
            ))}
            <text x="0" y="7" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
              곧은 선 4
            </text>
            <text x="0" y="54" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#EA580C'}>
              뾰족한 곳 4군데!
            </text>
          </g>
          <Stickman x={48} y={130} scale={0.78} pose="sunglasses" armL={[-12, 16]} armR={[24, -14]} />
        </OpenStage>
      );
    }

    /* 03: 세모 모양 */
    case 'shape1_2_triangle_three': {
      return (
        <OpenStage inkMode={inkMode} tone="blue" tipBar="△(세모): 곧은 선 3개 · 뾰족한 곳 3군데!" hillTop={178}>
          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="14.5" fill={isBw ? INK : '#1D4ED8'}>
            △ 세모 모양의 비밀!
          </text>
          <g transform="translate(136, 94)">
            <polygon points="0,-42 -44,32 44,32" fill={isBw ? '#FFFFFF' : '#FEF08A'} stroke={isBw ? INK : '#D97706'} strokeWidth="4" strokeLinejoin="round" />
            {[
              [0, -42],
              [-44, 32],
              [44, 32],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="5.5" fill={isBw ? INK : '#DC2626'} stroke="#FFFFFF" strokeWidth="1.4" />
            ))}
            <text x="0" y="16" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
              곧은 선 3
            </text>
            <text x="0" y="54" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#DC2626'}>
              뾰족한 곳 3군데!
            </text>
          </g>
          <Stickman x={48} y={130} scale={0.78} pose="headband" armL={[-14, 14]} armR={[24, -18]} />
        </OpenStage>
      );
    }

    /* 04: 동그라미 모양 */
    case 'shape1_2_circle_round': {
      return (
        <OpenStage inkMode={inkMode} tone="blue" tipBar="○(동그라미): 굽은 선 1개 · 뾰족한 곳 0군데!" hillTop={178}>
          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="14.5" fill={isBw ? INK : '#059669'}>
            ○ 동그라미의 비밀!
          </text>
          <g transform="translate(136, 94)">
            <circle cx="0" cy="0" r="38" fill={isBw ? '#FFFFFF' : '#D1FAE5'} stroke={isBw ? INK : '#059669'} strokeWidth="4" />
            <text x="0" y="-4" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
              굽은 선!
            </text>
            <text x="0" y="16" textAnchor="middle" className="font-game" fontSize="12.5" fill={isBw ? INK : '#059669'}>
              뾰족 0군데
            </text>
            {/* Rolling motion streaks */}
            <path d="M 44 -14 Q 54 0 44 14" fill="none" stroke={isBw ? INK : '#059669'} strokeWidth="2.4" strokeLinecap="round" />
          </g>
          <Stickman x={52} y={130} scale={0.78} pose="happy" armL={[-14, 10]} armR={[24, -4]} />
        </OpenStage>
      );
    }

    /* 05: 기울어진 모양 함정 */
    case 'shape1_2_tilted_trap': {
      return (
        <OpenStage inkMode={inkMode} tone="hazard" tipBar="기울여 놓아도 곧은 선 4개면 □, 3개면 △!" hillTop={178}>
          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="14" fill={isBw ? INK : '#DC2626'}>
            삐딱하게 돌려도 같은 모양!
          </text>
          {/* Tilted square (diamond) */}
          <g transform="translate(64, 78)">
            <rect x="-22" y="-22" width="44" height="44" transform="rotate(45)" fill={isBw ? '#FFFFFF' : '#DBEAFE'} stroke={isBw ? INK : '#2563EB'} strokeWidth="3.2" />
            <text x="0" y="4" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
              네모!
            </text>
            <text x="0" y="44" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : '#2563EB'}>
              돌려도 □ ○
            </text>
          </g>
          {/* Upside-down triangle */}
          <g transform="translate(174, 76)">
            <polygon points="-30,-20 30,-20 0,28" fill={isBw ? '#FFFFFF' : '#FEF08A'} stroke={isBw ? INK : '#D97706'} strokeWidth="3.2" strokeLinejoin="round" />
            <text x="0" y="-2" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
              세모!
            </text>
            <text x="0" y="46" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : '#D97706'}>
              거꾸로도 △ ○
            </text>
          </g>
          {/* Stickman tilting head! */}
          <Stickman x={120} y={136} scale={0.76} rotate={20} pose="panic" sweat armL={[-16, -4]} armR={[16, -4]} />
        </OpenStage>
      );
    }

    /* 06: 끊긴 선 함정 */
    case 'shape1_2_open_gap_trap': {
      return (
        <OpenStage inkMode={inkMode} tone="hazard" tipBar="선이 끊기거나 삐져나오면 가짜! 빈틈없이 닫아야 진짜!" hillTop={178}>
          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#DC2626'}>
            구멍 뚫린 가짜 모양 조심!
          </text>
          {/* Open triangle */}
          <g transform="translate(56, 78)">
            <polyline points="-24,22 0,-22 18,10" fill="none" stroke={isBw ? INK : '#DC2626'} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx="20" cy="18" r="7" fill="none" stroke={isBw ? INK : '#DC2626'} strokeWidth="1.8" strokeDasharray="2 2" />
            <text x="0" y="44" textAnchor="middle" className="font-game" fontSize="12" fill={isBw ? INK : '#DC2626'}>
              열려서 땡! ❌
            </text>
          </g>
          {/* Wobbly oval/cut circle */}
          <g transform="translate(178, 78)">
            <path d="M -24 6 A 24 24 0 1 1 24 6 Z" fill="none" stroke={isBw ? INK : '#DC2626'} strokeWidth="3.4" strokeLinejoin="round" />
            <text x="0" y="44" textAnchor="middle" className="font-game" fontSize="12" fill={isBw ? INK : '#DC2626'}>
              곧은선 섞여 땡! ❌
            </text>
          </g>

          <Stickman x={118} y={136} scale={0.76} pose="crying" armL={[-16, -6]} armR={[16, -6]} />
        </OpenStage>
      );
    }

    /* 07: 생활 속 모양 찾기 */
    case 'shape1_2_find_in_life': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="창문=□ · 삼각김밥=△ · 시계=○! 주변에서 찾아봐!" hillTop={180}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            생활 속 □ △ ○ 보물찾기!
          </text>
          {/* Window □ */}
          <g transform="translate(45, 76)">
            <rect x="-22" y="-22" width="44" height="44" rx="2" fill={isBw ? '#FFFFFF' : '#DBEAFE'} stroke={INK} strokeWidth="2.4" />
            <line x1="0" y1="-22" x2="0" y2="22" stroke={INK} strokeWidth="1.8" />
            <line x1="-22" y1="0" x2="22" y2="0" stroke={INK} strokeWidth="1.8" />
            <text x="0" y="38" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : '#2563EB'}>
              창문 (□)
            </text>
          </g>
          {/* Samgak-gimbap △ */}
          <g transform="translate(120, 76)">
            <polygon points="0,-24 -24,20 24,20" fill={isBw ? '#E2E8F0' : '#334155'} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
            <rect x="-8" y="-3" width="16" height="14" rx="2" fill="#FFFFFF" />
            <text x="0" y="38" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : '#EA580C'}>
              김밥 (△)
            </text>
          </g>
          {/* Clock ○ */}
          <g transform="translate(194, 76)">
            <circle cx="0" cy="0" r="22" fill={isBw ? '#FFFFFF' : '#FEF08A'} stroke={INK} strokeWidth="2.4" />
            <line x1="0" y1="0" x2="0" y2="-13" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
            <line x1="0" y1="0" x2="10" y2="0" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
            <text x="0" y="38" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : '#059669'}>
              시계 (○)
            </text>
          </g>

          <Stickman x={120} y={142} scale={0.68} pose="sunglasses" armL={[-18, -8]} armR={[18, -8]} />
        </OpenStage>
      );
    }

    /* 08: 눈 감고 만져서 맞히기 */
    case 'shape1_2_touch_feel_game': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="손끝 레이더: 뾰족 3=△ · 뾰족 4=□ · 매끈=○!" hillTop={178}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            안대 쓰고 만져서 맞히기!
          </text>
          <Stickman x={64} y={120} scale={0.85} blindfold armL={[-14, 16]} armR={[34, -8]} />
          {/* Mystery wooden box & triangle felt */}
          <g transform="translate(148, 76)">
            <rect x="-26" y="-22" width="52" height="46" rx="6" fill={isBw ? '#F1F5F9' : '#D1FAE5'} stroke={INK} strokeWidth="2.4" />
            <polygon points="0,-13 -15,13 15,13" fill={isBw ? '#CBD5E1' : '#FACC15'} stroke={INK} strokeWidth="2" />
            <text x="0" y="38" textAnchor="middle" className="font-game" fontSize="11.5" fill={isBw ? INK : '#059669'}>
              뾰족 3군데 → △!
            </text>
          </g>
          <text x="152" y="152" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>
            따끔! 몇 군데지?
          </text>
        </OpenStage>
      );
    }

    /* 09: 모양 그림에서 개수 세기 */
    case 'shape1_2_picture_mosaic': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="모양별로 1, 2, 3 표시하며 세면 실수 제로! (□2 △3 ○2)" hillTop={180}>
          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            로켓 그림에 모양이 몇 개?
          </text>
          {/* Rocket made of 3 triangles, 2 squares, 2 circles */}
          <g transform="translate(76, 108)">
            {/* Nose △ */}
            <polygon points="0,-66 -18,-36 18,-36" fill={isBw ? '#E2E8F0' : '#EF4444'} stroke={INK} strokeWidth="2" />
            {/* Body 2 squares □ */}
            <rect x="-18" y="-36" width="36" height="28" fill={isBw ? '#FFFFFF' : '#DBEAFE'} stroke={INK} strokeWidth="2" />
            <rect x="-18" y="-8" width="36" height="28" fill={isBw ? '#FFFFFF' : '#93C5FD'} stroke={INK} strokeWidth="2" />
            {/* 2 windows ○ */}
            <circle cx="0" cy="-22" r="7" fill={isBw ? '#CBD5E1' : '#FACC15'} stroke={INK} strokeWidth="1.6" />
            <circle cx="0" cy="6" r="7" fill={isBw ? '#CBD5E1' : '#FACC15'} stroke={INK} strokeWidth="1.6" />
            {/* 2 side fins △ */}
            <polygon points="-18,-4 -32,20 -18,20" fill={isBw ? '#CBD5E1' : '#F59E0B'} stroke={INK} strokeWidth="2" />
            <polygon points="18,-4 32,20 18,20" fill={isBw ? '#CBD5E1' : '#F59E0B'} stroke={INK} strokeWidth="2" />
          </g>

          {/* Count tally on right */}
          <g transform="translate(152, 62)">
            <text x="0" y="0" className="font-game" fontSize="17" fill={isBw ? INK : '#2563EB'}>
              □ : 2개
            </text>
            <text x="0" y="30" className="font-game" fontSize="17" fill={isBw ? INK : '#EA580C'}>
              △ : 3개
            </text>
            <text x="0" y="60" className="font-game" fontSize="17" fill={isBw ? INK : '#059669'}>
              ○ : 2개
            </text>
          </g>

          <Stickman x={198} y={138} scale={0.72} pose="sunglasses" armL={[-20, -10]} armR={[10, 14]} />
        </OpenStage>
      );
    }

    /* 10: 모양 규칙 찾기 */
    case 'shape1_2_pattern_next': {
      return (
        <OpenStage inkMode={inkMode} tone="emerald" tipBar="반복 마디 (□ △ ○)를 묶으면 다음엔 □!" hillTop={178}>
          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            다음에 올 모양을 맞혀라!
          </text>
          {/* Sequence: □ △ ○ | □ △ ○ | [?] */}
          <g transform="translate(16, 62)">
            <rect x="0" y="0" width="20" height="20" fill={isBw ? '#FFFFFF' : '#3B82F6'} stroke={INK} strokeWidth="2" />
            <polygon points="40,0 29,20 51,20" fill={isBw ? '#FFFFFF' : '#FACC15'} stroke={INK} strokeWidth="2" />
            <circle cx="70" cy="10" r="10" fill={isBw ? '#FFFFFF' : '#10B981'} stroke={INK} strokeWidth="2" />

            <line x1="88" y1="-6" x2="88" y2="28" stroke={isBw ? INK : '#059669'} strokeWidth="2" strokeDasharray="3 2" />

            <rect x="96" y="0" width="20" height="20" fill={isBw ? '#FFFFFF' : '#3B82F6'} stroke={INK} strokeWidth="2" />
            <polygon points="136,0 125,20 147,20" fill={isBw ? '#FFFFFF' : '#FACC15'} stroke={INK} strokeWidth="2" />
            <circle cx="166" cy="10" r="10" fill={isBw ? '#FFFFFF' : '#10B981'} stroke={INK} strokeWidth="2" />

            <line x1="183" y1="-6" x2="183" y2="28" stroke={isBw ? INK : '#059669'} strokeWidth="2" strokeDasharray="3 2" />

            {/* Question mark -> □ */}
            <text x="198" y="17" textAnchor="middle" className="font-game" fontSize="20" fill={isBw ? INK : '#DC2626'}>
              ?
            </text>
          </g>

          <Stickman x={68} y={134} scale={0.78} pose="happy" armL={[-14, 14]} armR={[24, -10]} />
          <text x="158" y="140" textAnchor="middle" className="font-game" fontSize="24" fill={isBw ? INK : '#2563EB'}>
            정답: □!
          </text>
          <text x="158" y="162" textAnchor="middle" className="font-game" fontSize="12" fill={INK}>
            3개씩 반복돼!
          </text>
        </OpenStage>
      );
    }

    /* 11: 점판에 그리기 */
    case 'shape1_2_draw_on_dots': {
      return (
        <OpenStage inkMode={inkMode} tone="violet" tipBar="점판에서 점 3·4개를 곧은 선으로 연결해 완성!" hillTop={180}>
          <text x="120" y="22" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            자 대고 점과 점을 쫙!
          </text>
          {/* 5x4 Dot grid with □ and △ drawn cleanly */}
          <g transform="translate(36, 44)">
            {[0, 1, 2, 3, 4, 5].map((c) =>
              [0, 1, 2, 3].map((r) => (
                <circle key={`${c}-${r}`} cx={c * 24} cy={r * 24} r="2.2" fill={INK} />
              ))
            )}
            {/* Drawn Square */}
            <rect x="0" y="0" width="48" height="48" fill="none" stroke={isBw ? INK : '#2563EB'} strokeWidth="3" />
            {/* Drawn Triangle */}
            <polygon points="96,0 72,72 120,72" fill="none" stroke={isBw ? INK : '#EA580C'} strokeWidth="3" strokeLinejoin="round" />
          </g>

          <Stickman x={198} y={128} scale={0.76} pose="headband" armL={[-22, -8]} armR={[10, 16]} />
          <text x="96" y="156" textAnchor="middle" className="font-game" fontSize="13" fill={isBw ? INK : '#7C3AED'}>
            삐뚤빼뚤 금지!
          </text>
        </OpenStage>
      );
    }

    /* 12: 최종 보스 */
    case 'shape1_2_boss': {
      return (
        <OpenStage inkMode={inkMode} tone="hazard" tipBar="곧은 선 3개 + 뾰족 3군데 = 성문 열쇠 △!" hillTop={178}>
          <text x="120" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill={isBw ? INK : '#DC2626'}>
            보스 미션: 모양 성문을 열어라!
          </text>
          <text x="26" y="54" className="font-game" fontSize="12" fill={INK}>
            ① 곧은 선으로만 되어 있고
          </text>
          <text x="26" y="75" className="font-game" fontSize="12" fill={isBw ? INK : '#EA580C'}>
            ② 뾰족한 곳이 3군데인 모양은?
          </text>

          {/* Gate Lock with Triangle keyhole */}
          <g transform="translate(174, 134)">
            <rect x="-32" y="-34" width="64" height="62" rx="8" fill={isBw ? '#E2E8F0' : '#334155'} stroke={INK} strokeWidth="2.6" />
            <polygon points="0,-19 -20,16 20,16" fill="#FEF08A" stroke={INK} strokeWidth="2.2" />
            <text x="0" y="11" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
              △
            </text>
          </g>

          <HeroJMan variant="karate_kick" x={66} y={136} scale={0.85} bwMode={isBw} />
        </OpenStage>
      );
    }

    /* 13: 칭찬 카드 */
    case 'shape1_2_praise':
    default: {
      return (
        <OpenStage inkMode={inkMode} tone="gold" tipBar="□ 네모 · △ 세모 · ○ 동그라미 완벽 마스터!" hillTop={178}>
          <text x="120" y="25" textAnchor="middle" className="font-game" fontSize="15.5" fill={isBw ? INK : '#B45309'}>
            1-2 여러 가지 모양 완전 정복!
          </text>
          <HeroJMan variant="super_stand" x={84} y={132} scale={0.92} bwMode={isBw} />
          <g transform="translate(170, 96)">
            <rect x="-34" y="-22" width="22" height="22" fill={isBw ? '#FFFFFF' : '#3B82F6'} stroke={INK} strokeWidth="2" />
            <polygon points="10,-24 -2,-2 22,-2" fill={isBw ? '#FFFFFF' : '#FACC15'} stroke={INK} strokeWidth="2" />
            <circle cx="-10" cy="18" r="11" fill={isBw ? '#FFFFFF' : '#10B981'} stroke={INK} strokeWidth="2" />
          </g>
          <text x="170" y="148" textAnchor="middle" className="font-game" fontSize="14" fill={INK}>
            모양 박사 등극!
          </text>
        </OpenStage>
      );
    }
  }
};
