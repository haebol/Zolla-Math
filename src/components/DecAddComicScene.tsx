import React from 'react';
import { EpisodeSceneType, PrintInkMode } from '../types/card';
import { HeroJMan, HeroJManVariant } from './HeroJManVariants';

interface DecAddComicSceneProps {
  sceneType: EpisodeSceneType;
  inkMode?: PrintInkMode;
}

const INK = '#141B29';
const RED_WARN = '#DC2626';
const ORANGE = '#EA580C';
const EMERALD = '#059669';
const BLUE_P = '#2563EB';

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

type StickPose =
  | 'sunglasses'
  | 'happy'
  | 'headband'
  | 'hero'
  | 'panic'
  | 'crying'
  | 'strain'
  | 'punch'
  | 'thinking'
  | 'smug'
  | 'dizzy';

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
  strokeColor?: string;
}> = ({
  x,
  y,
  scale = 1,
  rotate = 0,
  pose = 'sunglasses',
  armL,
  armR,
  legL,
  legR,
  sweat = false,
  strokeColor = INK,
}) => {
  const headR = 13.5;
  const isHero = pose === 'hero';
  const hasHeadband = pose === 'headband' || isHero || pose === 'punch';

  const resolvedArmL: [number, number] = armL ?? [-14, 24];
  const resolvedArmR: [number, number] = armR ?? [14, 10];
  const resolvedLegL: [number, number] = legL ?? [-9, 50];
  const resolvedLegR: [number, number] = legR ?? [9, 50];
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

      <circle
        cx="0"
        cy="0"
        r={headR}
        fill="#FFFFFF"
        stroke={strokeColor}
        strokeWidth="2.8"
      />
      <LoopHair x={0} y={-headR} color={strokeColor} />

      {hasHeadband && (
        <path
          d={`M ${-headR + 0.5} -5.5 Q 0 -3.5 ${headR - 0.5} -5.5`}
          fill="none"
          stroke="#EF4444"
          strokeWidth="3.6"
          strokeLinecap="round"
        />
      )}

      {sweat && (
        <path
          d="M 14 -10 Q 17 -6 15 -2 Q 12 -3 14 -10 Z"
          fill="#38BDF8"
          stroke={INK}
          strokeWidth="1.2"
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
          <path d="M -7 -2 Q -4.5 -5 -2 -2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M 2 -2 Q 4.5 -5 7 -2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M -5 4.5 Q 0 10 5 4.5 Z" fill="#EF4444" stroke={INK} strokeWidth="1.5" />
        </g>
      )}
      {pose === 'panic' && (
        <g>
          <circle cx="-4.8" cy="-2" r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
          <circle cx="-4.8" cy="-2" r="1" fill={INK} />
          <circle cx="4.8" cy="-2" r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
          <circle cx="4.8" cy="-2" r="1" fill={INK} />
          <ellipse cx="0" cy="6.2" rx="3.2" ry="4" fill="#EF4444" stroke={INK} strokeWidth="1.5" />
        </g>
      )}
      {pose === 'crying' && (
        <g>
          <path d="M -7 -3 L -3.5 -0.5 L -7 2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M 7 -3 L 3.5 -0.5 L 7 2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M -7 2.5 L -11 12" stroke="#38BDF8" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M 7 2.5 L 11 12" stroke="#38BDF8" strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="-11.5" cy="15" r="1.6" fill="#38BDF8" />
          <circle cx="11.5" cy="15" r="1.6" fill="#38BDF8" />
          <ellipse cx="0" cy="7.5" rx="3" ry="2.2" fill="#EF4444" />
        </g>
      )}
      {pose === 'strain' && (
        <g>
          <polyline points="-8,-4 -3,-1 -8,2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="8,-4 3,-1 8,2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M -4 6 Q 0 3 4 6" fill="none" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
        </g>
      )}
      {(pose === 'headband' || isHero || pose === 'punch') && (
        <g>
          <line x1="-8" y1="-2" x2="-2" y2="-0.5" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <line x1="8" y1="-2" x2="2" y2="-0.5" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <circle cx="-4.8" cy="1" r="1.7" fill={INK} />
          <circle cx="4.8" cy="1" r="1.7" fill={INK} />
          <path d="M -3.5 7 Q 0 4.5 3.5 7" fill="none" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
        </g>
      )}
      {pose === 'thinking' && (
        <g>
          <line x1="-8" y1="-4.5" x2="-2" y2="-3" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <line x1="2" y1="-5" x2="8" y2="-4.5" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="-4.5" cy="-0.5" r="1.7" fill={INK} />
          <circle cx="4.5" cy="-0.5" r="1.7" fill={INK} />
          <circle cx="2" cy="6.5" r="2" fill="none" stroke={INK} strokeWidth="1.7" />
          <text x="-15" y="-12" textAnchor="middle" className="font-game" fontSize="10.5" fill={ORANGE}>
            ?
          </text>
        </g>
      )}
      {pose === 'smug' && (
        <g>
          <line x1="-8" y1="-3" x2="-2" y2="-1.5" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
          <line x1="2" y1="-1.5" x2="8" y2="-3" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
          <circle cx="-4.5" cy="0.5" r="1.7" fill={INK} />
          <circle cx="4.5" cy="0.5" r="1.7" fill={INK} />
          <path d="M -4 5.5 Q 1 9 6 4" fill="none" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
        </g>
      )}
      {pose === 'dizzy' && (
        <g>
          <path d="M -7 -4 L -2 1 M -2 -4 L -7 1" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M 2 -4 L 7 1 M 7 -4 L 2 1" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M -5 6.5 Q -2 4 0 6.5 Q 2 9 5 6.5" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}

      <line x1="0" y1={headR} x2="0" y2="34" stroke={strokeColor} strokeWidth="3.2" strokeLinecap="round" />
      <line x1="0" y1="20" x2={resolvedArmL[0]} y2={resolvedArmL[1]} stroke={strokeColor} strokeWidth="2.6" strokeLinecap="round" />
      <line x1="0" y1="20" x2={resolvedArmR[0]} y2={resolvedArmR[1]} stroke={strokeColor} strokeWidth="2.6" strokeLinecap="round" />
      <circle cx={resolvedArmL[0]} cy={resolvedArmL[1]} r="2.6" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
      <circle cx={resolvedArmR[0]} cy={resolvedArmR[1]} r="2.6" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />

      <line x1="0" y1="34" x2={resolvedLegL[0]} y2={resolvedLegL[1]} stroke={strokeColor} strokeWidth="2.8" strokeLinecap="round" />
      <line x1="0" y1="34" x2={resolvedLegR[0]} y2={resolvedLegR[1]} stroke={strokeColor} strokeWidth="2.8" strokeLinecap="round" />
      <ellipse cx={resolvedLegL[0] - 2} cy={resolvedLegL[1] + 1.5} rx="4.6" ry="2.5" fill={shoeColor} stroke={INK} strokeWidth="1.3" />
      <ellipse cx={resolvedLegR[0] + 2} cy={resolvedLegR[1] + 1.5} rx="4.6" ry="2.5" fill={shoeColor} stroke={INK} strokeWidth="1.3" />
    </g>
  );
};

type DecAddStageTone = 'blue' | 'emerald' | 'gold' | 'hazard';
type DecAddColKey = 'ones' | 'tenth' | 'hund';

const DA_COL_X: Record<DecAddColKey, number> = {
  ones: 74,
  tenth: 118,
  hund: 152,
};
const DA_DOT_X = 96;
const DA_OP_X = 40;

const DA_PALETTE: Record<
  DecAddStageTone,
  {
    skyBg: string;
    rayFill: string;
    hillBack: string;
    hillFront: string;
    activeFill: string;
    barStroke: string;
    barText: string;
  }
> = {
  blue: {
    skyBg: '#BAE6FD',
    rayFill: '#E0F2FE',
    hillBack: '#86EFAC',
    hillFront: '#4ADE80',
    activeFill: '#2563EB',
    barStroke: '#2563EB',
    barText: '#1E40AF',
  },
  emerald: {
    skyBg: '#BAE6FD',
    rayFill: '#E0F2FE',
    hillBack: '#86EFAC',
    hillFront: '#4ADE80',
    activeFill: '#059669',
    barStroke: '#059669',
    barText: '#065F46',
  },
  gold: {
    skyBg: '#BAE6FD',
    rayFill: '#E0F2FE',
    hillBack: '#86EFAC',
    hillFront: '#4ADE80',
    activeFill: '#D97706',
    barStroke: '#D97706',
    barText: '#92400E',
  },
  hazard: {
    skyBg: '#FED7AA',
    rayFill: '#FFEDD5',
    hillBack: '#86EFAC',
    hillFront: '#4ADE80',
    activeFill: '#DC2626',
    barStroke: '#EA580C',
    barText: '#9A3412',
  },
};

const DecAddVideoFinalCapture: React.FC<{
  inkMode: PrintInkMode;
  tone: DecAddStageTone;
  op: '+' | '−';
  showHund: boolean;
  row1: { ones: string; tenth?: string; hund?: string };
  row2: { ones: string; tenth?: string; hund?: string };
  ans: { ones: string; tenth?: string; hund?: string };
  orangeRow1Cols?: DecAddColKey[];
  emeraldAnsCols?: DecAddColKey[];
  carries?: DecAddColKey[];
  borrows?: { col: DecAddColKey; val: string; crossRow1?: boolean; isTenPill?: boolean; extraTenPill?: boolean }[];
  bibleBorrow?: { col: 'tenth' | 'hund'; midVal: string };
  trailingSlashCols?: ('dot' | 'tenth' | 'hund')[];
  cleanResultLabel?: string;
  trapBanner?: string;
  showPadlock?: boolean;
  jollaman: {
    variant?: HeroJManVariant;
    pose?: StickPose;
    flip?: boolean;
    sweat?: boolean;
    armL?: [number, number];
    armR?: [number, number];
  };
  tipBar: string;
}> = ({
  inkMode,
  tone,
  op,
  showHund,
  row1,
  row2,
  ans,
  orangeRow1Cols = [],
  emeraldAnsCols = [],
  carries = [],
  borrows = [],
  bibleBorrow,
  trailingSlashCols = [],
  cleanResultLabel,
  trapBanner,
  showPadlock = false,
  jollaman,
  tipBar,
}) => {
  const lightMode = inkMode !== 'full';
  const bwMode = inkMode === 'bw_worksheet';
  const pal = DA_PALETTE[tone];
  const activeFill = bwMode ? INK : pal.activeFill;
  const hillTop = 186;

  // Shift columns slightly left when showing 2-decimal 1-2-6-08 Bible parabolic arrows so arrows clear Stickman on right
  const shiftLeftForBible = Boolean(bibleBorrow && showHund);
  const colX: Record<DecAddColKey, number> = shiftLeftForBible
    ? { ones: 56, tenth: 96, hund: 128 }
    : DA_COL_X;
  const dotX = shiftLeftForBible ? 76 : DA_DOT_X;
  const opX = shiftLeftForBible ? 28 : DA_OP_X;

  const headerY = trapBanner ? 34 : 20;
  const topMarkY = trapBanner ? 56 : 46;
  const row1Y = trapBanner ? 88 : 80;
  const row2Y = trapBanner ? 122 : 116;
  const lineY = trapBanner ? 134 : 128;
  const ansY = trapBanner ? 166 : 162;

  const activeCols: { key: DecAddColKey; label: string }[] = [
    { key: 'ones', label: '일' },
    { key: 'tenth', label: '.1' },
    ...(showHund ? [{ key: 'hund' as const, label: '.01' }] : []),
  ];
  const barRightX = showHund ? (shiftLeftForBible ? 148 : 174) : 140;

  const renderCellDigit = (
    col: DecAddColKey,
    y: number,
    digit: string | undefined,
    color: string,
    brickVariant?: 'orange' | 'emerald',
    crossed = false
  ) => {
    if (!digit) return null;
    const x = colX[col];
    if (brickVariant) {
      const fill = bwMode ? '#FFFFFF' : brickVariant === 'emerald' ? '#D1FAE5' : '#FFEDD5';
      const stroke = bwMode ? INK : brickVariant === 'emerald' ? EMERALD : ORANGE;
      return (
        <g transform={`translate(${x}, ${y - 7})`}>
          <rect x="-10" y="-10" width="20" height="20" rx="3.5" fill={fill} stroke={stroke} strokeWidth="1.7" />
          <text x="0" y="6" textAnchor="middle" className="font-mono-num font-bold" fontSize="16" fill={stroke}>
            {digit}
          </text>
          {crossed && (
            <line x1="-8" y1="-9" x2="8" y2="9" stroke={bwMode ? INK : RED_WARN} strokeWidth="2.1" strokeLinecap="round" />
          )}
        </g>
      );
    }
    return (
      <g>
        <text
          x={x}
          y={y}
          textAnchor="middle"
          className="font-mono-num font-bold"
          fontSize="24"
          fill={crossed ? '#94A3B8' : color}
          stroke="#FFFFFF"
          strokeWidth="3.6"
          paintOrder="stroke"
        >
          {digit}
        </text>
        {crossed && (
          <line x1={x - 9} y1={y - 2} x2={x + 9} y2={y - 18} stroke={bwMode ? INK : RED_WARN} strokeWidth="2.2" strokeLinecap="round" />
        )}
      </g>
    );
  };

  const arrowColX = bibleBorrow ? colX[bibleBorrow.col] : 0;

  return (
    <svg viewBox="0 0 240 230" className="w-full h-full">
      <rect x="0" y="0" width="240" height="230" fill={lightMode ? '#FFFFFF' : pal.skyBg} />

      <g opacity={lightMode ? '0.5' : '0.68'}>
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

      {/* Place-Value Guide Rails & Headers */}
      {activeCols.map((c) => (
        <g key={`da-hdr-${c.key}`}>
          <line
            x1={colX[c.key]}
            y1={headerY + 8}
            x2={colX[c.key]}
            y2={hillTop + 4}
            stroke={lightMode ? '#E2E8F0' : 'rgba(255,255,255,0.68)'}
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <rect
            x={colX[c.key] - 12}
            y={headerY - 7}
            width="24"
            height="13"
            rx="3"
            fill="#FFFFFF"
            stroke={bwMode ? INK : '#94A3B8'}
            strokeWidth="1.2"
          />
          <text x={colX[c.key]} y={headerY + 2.5} textAnchor="middle" className="font-game" fontSize="7.4" fill={INK}>
            {c.label}
          </text>
        </g>
      ))}

      {/* Vertical Decimal Point Alignment Track */}
      <rect
        x={dotX - 7}
        y={headerY + 10}
        width="14"
        height={ansY - headerY}
        rx="4"
        fill={bwMode ? '#F8FAFC' : 'rgba(239, 68, 68, 0.14)'}
        stroke={bwMode ? INK : RED_WARN}
        strokeWidth="1.3"
        strokeDasharray="3 2"
      />
      <text x={dotX} y={headerY + 2.5} textAnchor="middle" className="font-game" fontSize="7.4" fill={bwMode ? INK : RED_WARN}>
        점!
      </text>
      {showPadlock && (
        <g transform={`translate(${dotX}, ${topMarkY - 2}) scale(0.55)`}>
          <path d="M -5 -4 L -5 -9 A 5 5 0 0 1 5 -9 L 5 -4" fill="none" stroke={bwMode ? INK : '#B45309'} strokeWidth="2.8" strokeLinecap="round" />
          <rect x="-8" y="-4" width="16" height="12" rx="3" fill={bwMode ? '#FFFFFF' : '#FACC15'} stroke={INK} strokeWidth="2" />
          <circle cx="0" cy="2" r="1.8" fill={INK} />
        </g>
      )}

      {/* Optional Top Trap Banner */}
      {trapBanner && (
        <g transform="translate(12, 6)">
          <rect x="0" y="0" width="152" height="19" rx="4" fill={bwMode ? '#FFFFFF' : '#FEE2E2'} stroke={bwMode ? INK : RED_WARN} strokeWidth="1.5" />
          <text x="76" y="12.5" textAnchor="middle" className="font-game" fontSize="8.8" fill={bwMode ? INK : RED_WARN}>
            {trapBanner}
          </text>
        </g>
      )}

      {/* Carries */}
      {carries.map((c) => (
        <g key={`da-c-${c}`} transform={`translate(${colX[c]}, ${topMarkY})`}>
          <circle cx="0" cy="0" r="8" fill={bwMode ? '#FFFFFF' : '#FEF08A'} stroke={bwMode ? INK : ORANGE} strokeWidth="1.6" />
          <text x="0" y="3.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="11" fill={bwMode ? INK : RED_WARN}>
            1
          </text>
        </g>
      ))}

      {/* Borrows (Yellow 10 pill & Red reduced digits) */}
      {borrows.map((b) => {
        const bx = colX[b.col];
        if (b.isTenPill) {
          return (
            <g key={`da-b-${b.col}`} transform={`translate(${bx}, ${topMarkY - 2})`}>
              <rect
                x="-11"
                y="-7"
                width="22"
                height="13.5"
                rx="6"
                fill={bwMode ? '#FFFFFF' : '#FEF08A'}
                stroke={bwMode ? INK : '#D97706'}
                strokeWidth="1.4"
              />
              <text x="0" y="3" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.2" fill={bwMode ? INK : '#B45309'}>
                {b.val}
              </text>
            </g>
          );
        }
        if (b.extraTenPill) {
          return (
            <g key={`da-b-${b.col}`} transform={`translate(${bx}, ${topMarkY - 1})`}>
              <g transform="translate(-6, 0)">
                <rect
                  x="-9"
                  y="-6.5"
                  width="18"
                  height="12.5"
                  rx="5.5"
                  fill={bwMode ? '#FFFFFF' : '#FEF08A'}
                  stroke={bwMode ? INK : '#D97706'}
                  strokeWidth="1.3"
                />
                <text x="0" y="2.8" textAnchor="middle" className="font-mono-num font-bold" fontSize="8.4" fill={bwMode ? INK : '#B45309'}>
                  10
                </text>
              </g>
              <text
                x="10"
                y="3.5"
                textAnchor="middle"
                className="font-mono-num font-bold"
                fontSize="11"
                fill={bwMode ? INK : RED_WARN}
                stroke="#FFFFFF"
                strokeWidth="2.4"
                paintOrder="stroke"
              >
                {b.val}
              </text>
            </g>
          );
        }
        return (
          <g key={`da-b-${b.col}`} transform={`translate(${bx}, ${topMarkY + 2})`}>
            <text
              x="0"
              y="2.5"
              textAnchor="middle"
              className="font-mono-num font-bold"
              fontSize="11.5"
              fill={bwMode ? INK : RED_WARN}
              stroke="#FFFFFF"
              strokeWidth="2.5"
              paintOrder="stroke"
            >
              {b.val}
            </text>
          </g>
        );
      })}

      {/* Row 1 */}
      {renderCellDigit(
        'ones',
        row1Y,
        row1.ones,
        INK,
        orangeRow1Cols.includes('ones') ? 'orange' : undefined,
        borrows.some((b) => b.col === 'ones' && b.crossRow1)
      )}
      {(row1.tenth !== undefined || row1.hund !== undefined) && (
        <circle cx={dotX} cy={row1Y - 2.5} r="3" fill={bwMode ? INK : RED_WARN} stroke="#FFFFFF" strokeWidth="1" />
      )}
      {renderCellDigit(
        'tenth',
        row1Y,
        row1.tenth,
        INK,
        orangeRow1Cols.includes('tenth') ? 'orange' : undefined,
        borrows.some((b) => b.col === 'tenth' && b.crossRow1)
      )}
      {renderCellDigit(
        'hund',
        row1Y,
        row1.hund,
        INK,
        orangeRow1Cols.includes('hund') ? 'orange' : undefined,
        borrows.some((b) => b.col === 'hund' && b.crossRow1)
      )}

      {/* Operator + Row 2 */}
      <g transform={`translate(${opX}, ${row2Y - 7})`}>
        <circle cx="0" cy="0" r="8.5" fill={bwMode ? '#FFFFFF' : '#FEF08A'} stroke={bwMode ? INK : ORANGE} strokeWidth="1.5" />
        <text x="0" y="4.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="14.5" fill={INK}>
          {op}
        </text>
      </g>
      {renderCellDigit('ones', row2Y, row2.ones, INK)}
      <circle cx={dotX} cy={row2Y - 2.5} r="3" fill={bwMode ? INK : RED_WARN} stroke="#FFFFFF" strokeWidth="1" />
      {renderCellDigit('tenth', row2Y, row2.tenth, bibleBorrow?.col === 'tenth' && !bwMode ? BLUE_P : INK)}
      {renderCellDigit('hund', row2Y, row2.hund, bibleBorrow?.col === 'hund' && !bwMode ? BLUE_P : INK)}

      {/* 1-2-6-08 Bible Blue Downward (-) & Red Upward (+) Parabolic Arrows */}
      {bibleBorrow && (
        <g>
          {/* Blue Downward Arrow (10 -> bottom) */}
          <path
            d={`M ${arrowColX + 13} ${topMarkY - 2} C ${arrowColX + 62} ${topMarkY}, ${arrowColX + 62} ${row2Y - 7}, ${arrowColX + 13} ${row2Y - 6}`}
            fill="none"
            stroke={bwMode ? INK : BLUE_P}
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <polygon
            points={`${arrowColX + 9},${row2Y - 6} ${arrowColX + 16},${row2Y - 9.5} ${arrowColX + 16},${row2Y - 2.5}`}
            fill={bwMode ? INK : BLUE_P}
          />
          <g transform={`translate(${arrowColX + 49}, ${(topMarkY + row2Y) / 2 - 4})`}>
            <circle cx="0" cy="0" r="6" fill={bwMode ? '#FFFFFF' : '#DBEAFE'} stroke={bwMode ? INK : BLUE_P} strokeWidth="1.4" />
            <text x="0" y="3" textAnchor="middle" className="font-mono-num font-bold" fontSize="10" fill={bwMode ? INK : BLUE_P}>
              -
            </text>
          </g>

          {/* Red Intermediate Digit (10 - below) */}
          <text
            x={arrowColX + 30}
            y={row2Y - 12}
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="14.5"
            fill={bwMode ? INK : RED_WARN}
            stroke="#FFFFFF"
            strokeWidth="3"
            paintOrder="stroke"
          >
            {bibleBorrow.midVal}
          </text>

          {/* Red Upward Arrow (mid -> top) */}
          <path
            d={`M ${arrowColX + 29} ${row2Y - 25} Q ${arrowColX + 26} ${row1Y - 18} ${arrowColX + 13} ${row1Y - 9}`}
            fill="none"
            stroke={bwMode ? INK : RED_WARN}
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <polygon
            points={`${arrowColX + 9},${row1Y - 8} ${arrowColX + 14},${row1Y - 12.5} ${arrowColX + 16},${row1Y - 6}`}
            fill={bwMode ? INK : RED_WARN}
          />
          <g transform={`translate(${arrowColX + 24}, ${row1Y - 15})`}>
            <circle cx="0" cy="0" r="5.8" fill={bwMode ? '#FFFFFF' : '#FEE2E2'} stroke={bwMode ? INK : RED_WARN} strokeWidth="1.4" />
            <text x="0" y="2.8" textAnchor="middle" className="font-mono-num font-bold" fontSize="9.5" fill={bwMode ? INK : RED_WARN}>
              +
            </text>
          </g>
        </g>
      )}

      {/* Horizontal Bar */}
      <line x1={shiftLeftForBible ? 18 : 28} y1={lineY} x2={barRightX} y2={lineY} stroke="#FFFFFF" strokeWidth="4.2" strokeLinecap="round" />
      <line x1={shiftLeftForBible ? 18 : 28} y1={lineY} x2={barRightX} y2={lineY} stroke={INK} strokeWidth="2.3" strokeLinecap="round" />

      {/* Answer Row */}
      {renderCellDigit('ones', ansY, ans.ones, activeFill, emeraldAnsCols.includes('ones') ? 'emerald' : undefined)}
      <g opacity={trailingSlashCols.includes('dot') ? 0.45 : 1}>
        <circle cx={dotX} cy={ansY - 2.5} r="3.2" fill={bwMode ? INK : RED_WARN} stroke="#FFFFFF" strokeWidth="1" />
      </g>
      <g opacity={trailingSlashCols.includes('tenth') ? 0.45 : 1}>
        {renderCellDigit('tenth', ansY, ans.tenth, activeFill, undefined, trailingSlashCols.includes('tenth'))}
      </g>
      <g opacity={trailingSlashCols.includes('hund') ? 0.45 : 1}>
        {renderCellDigit('hund', ansY, ans.hund, activeFill, undefined, trailingSlashCols.includes('hund'))}
      </g>

      {cleanResultLabel && (
        <g transform={`translate(148, ${ansY - 3})`}>
          <rect x="-24" y="-12" width="48" height="20" rx="4" fill={bwMode ? '#FFFFFF' : '#ECFDF5'} stroke={bwMode ? INK : EMERALD} strokeWidth="1.6" />
          <text x="0" y="2" textAnchor="middle" className="font-game" fontSize="9.2" fill={bwMode ? INK : EMERALD}>
            {cleanResultLabel}
          </text>
        </g>
      )}

      {/* Right-Side J-man / HeroJMan */}
      {jollaman.variant ? (
        <HeroJMan
          variant={jollaman.variant}
          x={208}
          y={136}
          scale={0.62}
          flip={jollaman.flip}
          bwMode={bwMode}
        />
      ) : (
        <Stickman
          x={208}
          y={136}
          scale={0.66}
          pose={jollaman.pose ?? 'sunglasses'}
          sweat={jollaman.sweat}
          armL={jollaman.armL}
          armR={jollaman.armR}
        />
      )}

      {/* Bottom Summary Bar */}
      {(() => {
        const tipFontSize = tipBar.length > 32 ? 7.9 : tipBar.length > 27 ? 8.5 : 9.2;
        return (
          <g transform="translate(10, 198)">
            <rect x="1.5" y="1.5" width="220" height="23" rx="4" fill={lightMode ? '#CBD5E1' : INK} />
            <rect x="0" y="0" width="220" height="23" rx="4" fill="#FFFFFF" stroke={bwMode ? INK : pal.barStroke} strokeWidth="1.8" />
            <text x="110" y="14.5" textAnchor="middle" className="font-game" fontSize={tipFontSize} fill={bwMode ? INK : pal.barText}>
              {tipBar}
            </text>
          </g>
        );
      })()}
    </svg>
  );
};

export const DecAddComicScene: React.FC<DecAddComicSceneProps> = ({
  sceneType,
  inkMode = 'full',
}) => {
  const isLightPrint = inkMode !== 'full';
  const softBg = (color: string) => (isLightPrint ? '#FFFFFF' : color);

  switch (sceneType) {
    /* 00: 소수의 덧셈과 뺄셈 도감 설명서 */
    case 'decadd_guide': {
      const lightMode = inkMode !== 'full';
      const guideShadow = lightMode ? '#CBD5E1' : INK;
      const legend = [
        {
          color: '#2563EB',
          tag: '기본',
          rank: '★ N',
          desc: '덧셈·뺄셈 기초 (2장)',
        },
        {
          color: '#059669',
          tag: '필살',
          rank: '★★ R',
          desc: '올림·끝0·0채움 (4장)',
        },
        {
          color: '#D97706',
          tag: '핵심',
          rank: '★★★ SR',
          desc: '점줄맞춤·자연수 (2장)',
        },
        {
          color: '#EA580C',
          tag: '함정·도전',
          rank: '★★★ SR',
          desc: '오답3종·빈칸퍼즐 (4장)',
        },
        {
          color: '#0F172A',
          tag: '보스·칭찬',
          rank: '★★★★ SSR',
          desc: '최종보스·완주보상 (2장)',
        },
      ];
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={lightMode ? '#FFFFFF' : '#F8FAFC'} />

          {/* Header with Exact Bible Mini Mascot Jollaman */}
          <g transform="translate(28, 28) scale(0.7)">
            <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke={INK} strokeWidth="3" />
            <path d="M 0 -14 C -2 -23, 8 -23, 5 -14" fill="none" stroke={INK} strokeWidth="2.4" strokeLinecap="round" />
            <rect x="-10" y="-4" width="9" height="5" rx="1.2" fill={INK} />
            <rect x="1" y="-4" width="9" height="5" rx="1.2" fill={INK} />
            <path d="M -4 6 Q 0 9 4 6" fill="none" stroke={INK} strokeWidth="2" />
            <line x1="0" y1="14" x2="0" y2="36" stroke={INK} strokeWidth="4.2" strokeLinecap="round" />
            <path d="M 0 20 L 16 10" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            <path d="M 0 20 L -14 26" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            <line x1="0" y1="36" x2="-7" y2="52" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
            <line x1="0" y1="36" x2="7" y2="52" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
            <ellipse cx="-9" cy="54" rx="5" ry="2.8" fill="#7C3AED" stroke={INK} strokeWidth="1.2" />
            <ellipse cx="9" cy="54" rx="5" ry="2.8" fill="#7C3AED" stroke={INK} strokeWidth="1.2" />
          </g>

          <text x="136" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            J-man 포카 도감!
          </text>
          <text x="136" y="40" textAnchor="middle" className="font-game" fontSize="9.8" fill="#EA580C">
            오늘도 숫자한테 당하는 J-man 모으기!
          </text>

          {/* 1. Order bar */}
          <rect x="12" y="54" width="220" height="30" rx="2" fill={guideShadow} />
          <rect x="10" y="52" width="220" height="30" rx="2" fill={lightMode ? '#FFFFFF' : '#FEF08A'} stroke={INK} strokeWidth="2.2" />
          <text x="120" y="71" textAnchor="middle" className="font-game" fontSize="9.6" fill={INK}>
            순서: 소수자릿값 → 소수점맞춤 → 완주
          </text>

          {/* 2. Role & Rarity Table */}
          <rect x="12" y="94" width="220" height="128" rx="2" fill={guideShadow} />
          <rect x="10" y="92" width="220" height="128" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="20" y="109" className="font-game" fontSize="10.5" fill={INK}>
            역할 &amp; 희귀도 피라미드 (표지 1 + 14장)
          </text>
          {legend.map((row, idx) => {
            const ry = 127 + idx * 20;
            return (
              <g key={row.tag}>
                <rect x="16" y={ry - 7.5} width="9" height="9" rx="1" fill={row.color} stroke={INK} strokeWidth="1.3" />
                <text x="29" y={ry} className="font-game" fontSize="8.8" fill={row.color}>
                  {row.tag}
                </text>
                <text x="76" y={ry} className="font-mono-num font-bold" fontSize="7.4" fill={INK}>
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

    /* 01: 소수 덧·뺄셈 1원칙: 소수점 세로 줄맞춤! */
    case 'decadd_align_dot_rule': {
      return (
        <DecAddVideoFinalCapture
          inkMode={inkMode}
          tone="gold"
          op="+"
          showHund
          showPadlock
          row1={{ ones: '1', tenth: '4', hund: '0' }}
          row2={{ ones: '0', tenth: '2', hund: '5' }}
          ans={{ ones: '1', tenth: '6', hund: '5' }}
          orangeRow1Cols={['hund']}
          jollaman={{ pose: 'sunglasses', armL: [-15, 16], armR: [15, -4] }}
          tipBar="1.40 + 0.25 = 1.65 (소수점 자물쇠 일렬!)"
        />
      );
    }

    /* 02: 곱셈이랑 반대! 오른쪽 끝 맞추면 땡!! */
    case 'decadd_right_align_trap': {
      return (
        <DecAddVideoFinalCapture
          inkMode={inkMode}
          tone="hazard"
          op="+"
          showHund
          showPadlock
          row1={{ ones: '1', tenth: '4', hund: '0' }}
          row2={{ ones: '0', tenth: '2', hund: '5' }}
          ans={{ ones: '1', tenth: '6', hund: '5' }}
          orangeRow1Cols={['hund']}
          trapBanner="0.39 ❌ → 1.65 ⭕"
          jollaman={{ pose: 'sunglasses', armL: [-15, 16], armR: [15, -4] }}
          tipBar="덧뺄셈은 점 줄맞춤! 곱셈만 오른쪽 끝!"
        />
      );
    }

    /* 03: 소수 첫째·둘째 자리 덧셈 기본 */
    case 'decadd_add_basic': {
      return (
        <DecAddVideoFinalCapture
          inkMode={inkMode}
          tone="blue"
          op="+"
          showHund
          showPadlock
          row1={{ ones: '0', tenth: '2', hund: '4' }}
          row2={{ ones: '0', tenth: '3', hund: '5' }}
          ans={{ ones: '0', tenth: '5', hund: '9' }}
          jollaman={{ pose: 'sunglasses', armL: [-15, 16], armR: [15, -4] }}
          tipBar="0.24 + 0.35 = 0.59 (소수점 자물쇠 줄맞춤!)"
        />
      );
    }

    /* 04: 소수점 넘어서 받아올림! (0.7 + 0.8 = 1.5) */
    case 'decadd_add_carry_point': {
      return (
        <DecAddVideoFinalCapture
          inkMode={inkMode}
          tone="emerald"
          op="+"
          showHund={false}
          showPadlock
          row1={{ ones: '0', tenth: '7' }}
          row2={{ ones: '0', tenth: '8' }}
          ans={{ ones: '1', tenth: '5' }}
          carries={['ones']}
          jollaman={{ pose: 'sunglasses', armL: [-15, 16], armR: [15, -4] }}
          tipBar="0.7 + 0.8 = 1.5 (0.1이 10개 → 자연수 1!)"
        />
      );
    }

    /* 05: 더한 뒤 소수 끝자리 0은 생략하기! */
    case 'decadd_trailing_zero_drop': {
      return (
        <DecAddVideoFinalCapture
          inkMode={inkMode}
          tone="emerald"
          op="+"
          showHund
          showPadlock
          row1={{ ones: '1', tenth: '3', hund: '5' }}
          row2={{ ones: '0', tenth: '6', hund: '5' }}
          ans={{ ones: '2', tenth: '0', hund: '0' }}
          carries={['ones', 'tenth']}
          trailingSlashCols={['dot', 'tenth', 'hund']}
          cleanResultLabel="→ 딱 2!"
          jollaman={{ pose: 'sunglasses', armL: [-15, 16], armR: [15, -4] }}
          tipBar="1.35 + 0.65 = 2.00 → 끝 0 삭제해 2!"
        />
      );
    }

    /* 06: 자릿수 다른 소수 덧셈 (2.4 + 1.37) */
    case 'decadd_diff_places_add': {
      return (
        <DecAddVideoFinalCapture
          inkMode={inkMode}
          tone="emerald"
          op="+"
          showHund
          showPadlock
          row1={{ ones: '2', tenth: '4', hund: '0' }}
          row2={{ ones: '1', tenth: '3', hund: '7' }}
          ans={{ ones: '3', tenth: '7', hund: '7' }}
          orangeRow1Cols={['hund']}
          jollaman={{ pose: 'sunglasses', armL: [-15, 16], armR: [15, -4] }}
          tipBar="2.4 뒤에 0 채워 2.40 + 1.37 = 3.77!"
        />
      );
    }

    /* 07: 소수의 뺄셈과 받아내림 (1.5 - 0.8 = 0.7, 1-2-6-08 바이블 계산완료 화면) */
    case 'decadd_sub_basic': {
      return (
        <DecAddVideoFinalCapture
          inkMode={inkMode}
          tone="blue"
          op="−"
          showHund={false}
          showPadlock
          row1={{ ones: '1', tenth: '5' }}
          row2={{ ones: '0', tenth: '8' }}
          ans={{ ones: '0', tenth: '7' }}
          emeraldAnsCols={['ones']}
          borrows={[
            { col: 'ones', val: '0', crossRow1: true },
            { col: 'tenth', val: '10', isTenPill: true },
          ]}
          bibleBorrow={{ col: 'tenth', midVal: '2' }}
          jollaman={{ pose: 'sunglasses', armL: [-15, 16], armR: [15, -4] }}
          tipBar="1.5 − 0.8 = 0.7 (10−8=2, 2+5=7!)"
        />
      );
    }

    /* 08: 자릿수 다른 소수 뺄셈 (3.2 - 1.45 = 1.75, 1-2-6-08 바이블 계산완료 화면) */
    case 'decadd_diff_places_sub': {
      return (
        <DecAddVideoFinalCapture
          inkMode={inkMode}
          tone="emerald"
          op="−"
          showHund
          showPadlock
          row1={{ ones: '3', tenth: '2', hund: '0' }}
          row2={{ ones: '1', tenth: '4', hund: '5' }}
          ans={{ ones: '1', tenth: '7', hund: '5' }}
          orangeRow1Cols={['hund']}
          borrows={[
            { col: 'ones', val: '2', crossRow1: true },
            { col: 'tenth', val: '1', crossRow1: true, extraTenPill: true },
            { col: 'hund', val: '10', isTenPill: true },
          ]}
          bibleBorrow={{ col: 'hund', midVal: '5' }}
          jollaman={{ pose: 'sunglasses', armL: [-15, 16], armR: [15, -4] }}
          tipBar="3.20 − 1.45 = 1.75 (0 채워 10 빌림!)"
        />
      );
    }

    /* 09: 3.2 - 1.45에서 5를 그냥 내리면 땡!! (1-2-6-08 바이블 계산완료 화면) */
    case 'decadd_drop_digit_trap': {
      return (
        <DecAddVideoFinalCapture
          inkMode={inkMode}
          tone="hazard"
          op="−"
          showHund
          showPadlock
          row1={{ ones: '3', tenth: '2', hund: '0' }}
          row2={{ ones: '1', tenth: '4', hund: '5' }}
          ans={{ ones: '1', tenth: '7', hund: '5' }}
          orangeRow1Cols={['hund']}
          borrows={[
            { col: 'ones', val: '2', crossRow1: true },
            { col: 'tenth', val: '1', crossRow1: true, extraTenPill: true },
            { col: 'hund', val: '10', isTenPill: true },
          ]}
          bibleBorrow={{ col: 'hund', midVal: '5' }}
          trapBanner="1.85 ❌ → 1.75 ⭕"
          jollaman={{ pose: 'sunglasses', armL: [-15, 16], armR: [15, -4] }}
          tipBar="5 그냥 내림 금지! 10−5=5 꼭 계산!"
        />
      );
    }

    /* 10: (자연수) - (소수) 필살기! (3 - 1.45 = 1.55, 1-2-6-08 바이블 계산완료 화면) */
    case 'decadd_whole_minus_dec': {
      return (
        <DecAddVideoFinalCapture
          inkMode={inkMode}
          tone="gold"
          op="−"
          showHund
          showPadlock
          row1={{ ones: '3', tenth: '0', hund: '0' }}
          row2={{ ones: '1', tenth: '4', hund: '5' }}
          ans={{ ones: '1', tenth: '5', hund: '5' }}
          orangeRow1Cols={['tenth', 'hund']}
          borrows={[
            { col: 'ones', val: '2', crossRow1: true },
            { col: 'tenth', val: '9', crossRow1: true },
            { col: 'hund', val: '10', isTenPill: true },
          ]}
          bibleBorrow={{ col: 'hund', midVal: '5' }}
          jollaman={{ pose: 'sunglasses', armL: [-15, 16], armR: [15, -4] }}
          tipBar="3.00 − 1.45 = 1.55 (3→2·9·10 빌림!)"
        />
      );
    }

    /* 11: 자연수 - 소수 함정! 소수 그대로 붙이지 마! (1-2-6-08 바이블 계산완료 화면) */
    case 'decadd_whole_sub_trap': {
      return (
        <DecAddVideoFinalCapture
          inkMode={inkMode}
          tone="hazard"
          op="−"
          showHund
          showPadlock
          row1={{ ones: '3', tenth: '0', hund: '0' }}
          row2={{ ones: '1', tenth: '4', hund: '5' }}
          ans={{ ones: '1', tenth: '5', hund: '5' }}
          orangeRow1Cols={['tenth', 'hund']}
          borrows={[
            { col: 'ones', val: '2', crossRow1: true },
            { col: 'tenth', val: '9', crossRow1: true },
            { col: 'hund', val: '10', isTenPill: true },
          ]}
          bibleBorrow={{ col: 'hund', midVal: '5' }}
          trapBanner="2.45 ❌ → 1.55 ⭕"
          jollaman={{ pose: 'sunglasses', armL: [-15, 16], armR: [15, -4] }}
          tipBar="2.45 ❌! 3.00 채워 10 빌려 1.55!"
        />
      );
    }

    /* 12: 거꾸로 계산! □ 안에 알맞은 소수 구하기 */
    case 'decadd_missing_box_puzzle': {
      const bw = inkMode === 'bw_worksheet';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={softBg('#F5F3FF')} />

          <text x="120" y="21" textAnchor="middle" className="font-game" fontSize="13.2" fill={bw ? INK : '#5B21B6'}>
            거꾸로 계산! □ 안의 소수 찾기!
          </text>

          {/* Case 1: □ + 1.35 = 4.1 */}
          <rect x="12" y="34" width="166" height="68" rx="4" fill="#FFFFFF" stroke={bw ? INK : '#7C3AED'} strokeWidth="2.2" />
          <text x="95" y="57" textAnchor="middle" className="font-game" fontSize="14.2" fill={INK}>
            □ + 1.35 = 4.1
          </text>
          <text x="95" y="83" textAnchor="middle" className="font-game" fontSize="12.2" fill={bw ? INK : '#059669'}>
            → □ = 4.10 − 1.35 = 2.75!
          </text>

          {/* Case 2: 5 - □ = 2.64 */}
          <rect x="12" y="114" width="166" height="68" rx="4" fill="#FFFFFF" stroke={bw ? INK : '#EA580C'} strokeWidth="2.2" />
          <text x="95" y="137" textAnchor="middle" className="font-game" fontSize="14.2" fill={INK}>
            5 − □ = 2.64
          </text>
          <text x="95" y="163" textAnchor="middle" className="font-game" fontSize="12.2" fill={bw ? INK : '#EA580C'}>
            → □ = 5.00 − 2.64 = 2.36!
          </text>

          {/* Detective Thinking J-man solving the puzzle */}
          <Stickman
            x={208}
            y={114}
            scale={0.68}
            pose="thinking"
            sweat
            armL={[-19, 8]}
            armR={[8, -2]}
            legL={[-8, 50]}
            legR={[9, 50]}
          />

          <text x="120" y="209" textAnchor="middle" className="font-game" fontSize="11.2" fill={bw ? INK : '#5B21B6'}>
            □+A=B는 B−A! A−□=B는 A−B!
          </text>
        </svg>
      );
    }

    /* 16: 최종 보스! 소수의 덧셈과 뺄셈 3관문 */
    case 'decadd_boss': {
      const lightMode = inkMode !== 'full';
      const bwMode = inkMode === 'bw_worksheet';
      const bossStroke = lightMode ? INK : '#FFFFFF';
      const bossTextColor = bwMode ? INK : lightMode ? '#B45309' : '#FDE047';
      const bossShadow = lightMode ? '#CBD5E1' : '#FACC15';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={lightMode ? '#FFFFFF' : '#0F172A'} />
          <polygon points="0,0 50,0 120,120 0,90" fill={lightMode ? '#F8FAFC' : '#1E293B'} opacity="0.65" />
          <polygon points="240,0 190,0 120,120 240,90" fill={lightMode ? '#F8FAFC' : '#1E293B'} opacity="0.65" />
          <path d="M 16 18 L 26 30 L 18 32 L 28 45" fill="none" stroke={bwMode ? INK : lightMode ? '#D97706' : '#FACC15'} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 224 18 L 214 30 L 222 32 L 212 45" fill="none" stroke={bwMode ? INK : lightMode ? '#D97706' : '#FACC15'} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

          <text x="120" y="24" textAnchor="middle" className="font-game" fontSize="12.2" fill={bwMode ? INK : lightMode ? '#B45309' : '#FACC15'}>
            최종 보스! 소수 덧·뺄셈 3관문
          </text>

          {/* 3 Gold-shadowed Boss Challenge Podiums */}
          <g transform="translate(46, 66)">
            <rect x="-31" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-34" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="-1" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              1관문
            </text>
            <text x="-1" y="6" textAnchor="middle" className="font-game" fontSize="8.6" fill={INK}>
              2.4 + 1.37
            </text>
            <text x="-1" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              점 줄맞춤!
            </text>
          </g>
          <g transform="translate(120, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              2관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="9.2" fill={INK}>
              3 − 1.45
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="8.6" fill="#2563EB">
              3.00 변신!
            </text>
          </g>
          <g transform="translate(194, 66)">
            <rect x="-30" y="-23" width="66" height="52" rx="2" fill={bossShadow} />
            <rect x="-33" y="-26" width="66" height="52" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <text x="0" y="-10" textAnchor="middle" className="font-game" fontSize="9.2" fill="#DC2626">
              3관문
            </text>
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="8.6" fill={INK}>
              0.9 ○ 0.12
            </text>
            <text x="0" y="19" textAnchor="middle" className="font-game" fontSize="9.2" fill="#2563EB">
              크기 비교!
            </text>
          </g>

          {/* Exact Bible Hero Jollaman with yellow face outline & red headband */}
          <g transform="translate(36, 134) scale(0.76)">
            <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke={lightMode ? INK : '#FACC15'} strokeWidth="3" />
            <path d="M 0 -14 C -2 -23, 8 -23, 5 -14" fill="none" stroke={lightMode ? INK : '#FACC15'} strokeWidth="2.4" strokeLinecap="round" />
            <rect x="-13" y="-7" width="26" height="4" rx="1" fill="#EF4444" />
            <path d="M -13 -5 L -22 -9 M -13 -3 L -21 -2" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="-4" cy="0" r="1.8" fill={INK} />
            <circle cx="4" cy="0" r="1.8" fill={INK} />
            <path d="M -4 6 Q 0 9 4 6" fill="none" stroke={INK} strokeWidth="1.8" />
            <line x1="0" y1="14" x2="0" y2="38" stroke={bossStroke} strokeWidth="4.4" strokeLinecap="round" />
            <path d="M 0 21 L 24 16" stroke={bossStroke} strokeWidth="3.2" strokeLinecap="round" />
            <path d="M 0 21 L -14 29" stroke={bossStroke} strokeWidth="3.2" strokeLinecap="round" />
            <line x1="0" y1="38" x2="-9" y2="55" stroke={bossStroke} strokeWidth="3.4" strokeLinecap="round" />
            <line x1="0" y1="38" x2="9" y2="55" stroke={bossStroke} strokeWidth="3.4" strokeLinecap="round" />
            <ellipse cx="-11" cy="57" rx="5.5" ry="3.2" fill="#7C3AED" stroke={lightMode ? INK : '#FFFFFF'} strokeWidth="1.2" />
            <ellipse cx="11" cy="57" rx="5.5" ry="3.2" fill="#7C3AED" stroke={lightMode ? INK : '#FFFFFF'} strokeWidth="1.2" />
          </g>

          <text x="144" y="120" textAnchor="middle" className="font-game" fontSize="10.2" fill={bossTextColor}>
            “소수점 세로 줄맞춤 + 빈칸 .00!”
          </text>

          {/* Crisp white podium for blank boxes */}
          <rect x="64" y="132" width="164" height="60" rx="2" fill={bossShadow} />
          <rect x="61" y="129" width="164" height="60" rx="2" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <g transform="translate(91, 159)">
            <rect x="-18" y="-14" width="36" height="28" rx="2" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2" strokeDasharray="3 2" />
            <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="14" fill="#DC2626">
              ?
            </text>
          </g>
          <g transform="translate(143, 159)">
            <rect x="-18" y="-14" width="36" height="28" rx="2" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2" strokeDasharray="3 2" />
            <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="14" fill="#DC2626">
              ?
            </text>
          </g>
          <g transform="translate(195, 159)">
            <circle cx="0" cy="0" r="14" fill="#FFF7ED" stroke="#EA580C" strokeWidth="2" strokeDasharray="3 2" />
            <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="13.5" fill="#DC2626">
              ?
            </text>
          </g>

          <text x="120" y="214" textAnchor="middle" className="font-game" fontSize="12" fill={bossTextColor}>
            빈칸 3개 정답을 머릿속으로 외쳐 보자!
          </text>
        </svg>
      );
    }

    case 'decadd_praise':
    default: {
      const lightMode = inkMode !== 'full';
      const bwMode = inkMode === 'bw_worksheet';
      const goldAccent = bwMode ? INK : lightMode ? '#B45309' : '#FACC15';
      const goldText = bwMode ? INK : lightMode ? '#B45309' : '#FDE047';
      const rayFill = lightMode ? '#F8FAFC' : '#332C14';
      return (
        <svg viewBox="0 0 240 230" className="w-full h-full">
          <rect x="0" y="0" width="240" height="230" fill={lightMode ? '#FFFFFF' : '#0F172A'} />

          <g opacity={lightMode ? '0.6' : '0.45'}>
            <polygon points="120,96 0,0 38,0" fill={rayFill} />
            <polygon points="120,96 76,0 112,0" fill={rayFill} />
            <polygon points="120,96 142,0 176,0" fill={rayFill} />
            <polygon points="120,96 208,0 240,0 240,34" fill={rayFill} />
            <polygon points="120,96 240,70 240,115" fill={rayFill} />
            <polygon points="120,96 0,68 0,112" fill={rayFill} />
          </g>

          <path d="M 8 20 L 8 8 L 20 8" fill="none" stroke={goldAccent} strokeWidth="2.4" />
          <path d="M 220 8 L 232 8 L 232 20" fill="none" stroke={goldAccent} strokeWidth="2.4" />
          <path d="M 8 210 L 8 222 L 20 222" fill="none" stroke={goldAccent} strokeWidth="2.4" />
          <path d="M 220 222 L 232 222 L 232 210" fill="none" stroke={goldAccent} strokeWidth="2.4" />

          <polygon
            points="103,28 106,14 114,22 120,12 126,22 134,14 137,28"
            fill={goldAccent}
            stroke={lightMode ? INK : '#FACC15'}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          <text x="120" y="46" textAnchor="middle" className="font-game" fontSize="14.5" fill={goldText}>
            4학년 2학기 3단원 완주!!
          </text>

          {/* Exact Bible Champion Sunglasses Jollaman with gold halo & red hero cape */}
          <g transform="translate(64, 90)">
            <path d="M -16 24 Q 0 14 16 24 L 22 36 L -22 36 Z" fill="#EF4444" stroke={INK} strokeWidth="1.8" />
            <circle cx="0" cy="0" r="17" fill="#FFFFFF" stroke={goldAccent} strokeWidth="3.2" />
            <path d="M 0 -17 C -2 -26, 8 -26, 5 -17" fill="none" stroke={goldAccent} strokeWidth="2.4" strokeLinecap="round" />
            <rect x="-11" y="-5" width="9.5" height="5.5" rx="1.5" fill={INK} />
            <rect x="1.5" y="-5" width="9.5" height="5.5" rx="1.5" fill={INK} />
            <line x1="-1.5" y1="-2.2" x2="1.5" y2="-2.2" stroke={INK} strokeWidth="1.6" />
            <path d="M -5 6 Q 0 11 5 6" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
            <path d="M 14 21 L 26 8" stroke={goldAccent} strokeWidth="3.4" strokeLinecap="round" />
            <circle cx="27" cy="7" r="3.6" fill="#FFFFFF" stroke={goldAccent} strokeWidth="1.8" />
          </g>

          {/* Exact Bible Golden SSR Champion Trophy */}
          <g transform="translate(174, 88)">
            <path d="M -18 -14 C -30 -14, -30 4, -15 4" fill="none" stroke={goldAccent} strokeWidth="3" strokeLinecap="round" />
            <path d="M 18 -14 C 30 -14, 30 4, 15 4" fill="none" stroke={goldAccent} strokeWidth="3" strokeLinecap="round" />
            <path
              d="M -20 -18 L 20 -18 L 15 8 C 12 16, -12 16, -15 8 Z"
              fill={lightMode ? '#FEF08A' : '#FACC15'}
              stroke={INK}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <text x="0" y="-2" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
              SSR!
            </text>
            <rect x="-4" y="13" width="8" height="10" fill={goldAccent} stroke={INK} strokeWidth="1.6" />
            <rect x="-14" y="23" width="28" height="8" rx="1.5" fill={goldAccent} stroke={INK} strokeWidth="1.8" />
          </g>

          {/* Center-lower Master Certificate Box */}
          <rect x="23" y="121" width="198" height="68" rx="4" fill={lightMode ? '#CBD5E1' : '#000000'} />
          <rect x="20" y="118" width="198" height="68" rx="4" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="119" y="138" textAnchor="middle" className="font-game" fontSize="12.5" fill="#1D4ED8">
            멋진 도전자, 소수 덧·뺄셈 올 클리어!
          </text>
          <text x="119" y="156" textAnchor="middle" className="font-body font-bold" fontSize="10.2" fill="#334155">
            4-2 소수 덧·뺄셈 개념 완전 정복!
          </text>
          <text x="119" y="174" textAnchor="middle" className="font-game" fontSize="10.2" fill="#DC2626">
            ★ J-man수학 공식 마스터 인증 ★
          </text>

          <text x="120" y="211" textAnchor="middle" className="font-game" fontSize="13.5" fill={goldText}>
            전설의 소수 계산 챔피언 등극!!
          </text>
        </svg>
      );
    }
  }
};
