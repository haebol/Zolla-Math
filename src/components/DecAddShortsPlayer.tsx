import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Gauge,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { cartoonAudio } from '../utils/cartoonAudioEngine';
import { DecAddLessonId, getDecAddLessonConfig } from '../data/decAddLessonConfigs';
import { ShortsCompactControlBar } from './ShortsCompactControlBar';

interface DecAddShortsPlayerProps {
  lessonId: DecAddLessonId;
  onClose: () => void;
  closeLabel?: string;
  isModal?: boolean;
}

interface LessonStepMeta {
  step: number;
  tipBar: string;
}

const INK = '#141B29';
const BLUE_P = '#2563EB';
const EMERALD = '#059669';
const RED_WARN = '#DC2626';
const ORANGE = '#EA580C';
const GOLD_SUM = '#FACC15';

// Vertical Place-Value Geometry (viewBox 360 x 480)
const OP_X = 68;
const COL_ONES_X = 132;
const DOT_X = 166;
const COL_TENTH_X = 200;
const COL_HUND_X = 256;

const HEADER_Y = 64;
const BORROW_Y = 108;
const CARRY_Y = 104;
const ROW1_Y = 162;
const ROW2_Y = 224;
const LINE_Y = 246;
const ANS_Y = 304;

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * clamp01(t);
const easeOutCubic = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
const easeInOutCubic = (t: number) => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};
const seg = (p: number, a: number, b: number) => clamp01((p - a) / Math.max(0.0001, b - a));
const easeOutBack = (t: number) => {
  const x = clamp01(t);
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};
const stageShake = (p: number, hitP: number, amp = 7) => {
  if (p < hitP || p > hitP + 0.16) return { x: 0, y: 0 };
  const decay = 1 - (p - hitP) / 0.16;
  const phase = (p - hitP) * 95;
  return {
    x: Math.sin(phase) * amp * decay,
    y: Math.cos(phase * 1.3) * amp * 0.65 * decay,
  };
};

function renderImpactBurst(
  x: number,
  y: number,
  t: number,
  label: string,
  color = '#EF4444',
  size = 1
) {
  if (t <= 0 || t >= 1) return null;
  const scale = easeOutBack(clamp01(t * 2.1)) * (1 - Math.max(0, t - 0.65) * 0.45) * size;
  const opacity = t < 0.72 ? 1 : 1 - (t - 0.72) / 0.28;
  const sparks = [
    { a: -2.4, r: 24 + t * 22 },
    { a: -1.6, r: 22 + t * 24 },
    { a: -0.7, r: 26 + t * 20 },
    { a: 0.2, r: 22 + t * 18 },
    { a: 2.3, r: 20 + t * 20 },
  ];
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      {sparks.map((sp, i) => (
        <polygon
          key={`da-ib-${i}`}
          points="0,-5 2.4,0 0,5 -2.4,0"
          fill={i % 2 === 0 ? GOLD_SUM : color}
          stroke={INK}
          strokeWidth="0.9"
          transform={`translate(${Math.cos(sp.a) * sp.r}, ${Math.sin(sp.a) * sp.r}) rotate(${sp.a * 57})`}
        />
      ))}
      <polygon
        points="-22,-6 -9,-10 -3,-22 5,-10 19,-14 14,-2 26,5 12,9 14,21 2,12 -9,22 -9,9 -24,6 -12,-1"
        fill="#FFFFFF"
        stroke={color}
        strokeWidth="2.4"
      />
      <text
        x="0"
        y="4.5"
        textAnchor="middle"
        className="font-game"
        fontSize="11.5"
        fill={color}
      >
        {label}
      </text>
    </g>
  );
}

function renderChampionSparks(cx: number, cy: number, p: number) {
  const dots = [
    { a: -2.6, r: 34, c: GOLD_SUM },
    { a: -1.9, r: 42, c: '#38BDF8' },
    { a: -1.1, r: 38, c: '#F472B6' },
    { a: -0.4, r: 44, c: '#34D399' },
    { a: 0.3, r: 32, c: GOLD_SUM },
    { a: -2.2, r: 52, c: '#FFFFFF' },
    { a: -0.8, r: 50, c: GOLD_SUM },
  ];
  return (
    <g>
      {dots.map((d, i) => {
        const pulse = (Math.sin(p * Math.PI * 6 + i * 1.1) + 1) * 0.5;
        const rr = d.r + pulse * 10;
        return (
          <g
            key={`da-cs-${i}`}
            transform={`translate(${cx + Math.cos(d.a) * rr}, ${cy + Math.sin(d.a) * rr}) scale(${0.65 + pulse * 0.55})`}
            opacity={0.55 + pulse * 0.45}
          >
            <polygon points="0,-6 1.8,-1.8 6,0 1.8,1.8 0,6 -1.8,1.8 -6,0 -1.8,-1.8" fill={d.c} />
          </g>
        );
      })}
    </g>
  );
}

function renderMiniCard(
  x: number,
  y: number,
  text: string,
  fill: string,
  stroke: string,
  textColor: string,
  opts?: { width?: number; height?: number; rotate?: number; scale?: number; fontSize?: number }
) {
  const w = opts?.width ?? Math.max(30, text.length * 10 + 14);
  const h = opts?.height ?? 26;
  return (
    <g transform={`translate(${x}, ${y}) rotate(${opts?.rotate ?? 0}) scale(${opts?.scale ?? 1})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx="6" fill={fill} stroke={stroke} strokeWidth="2.2" />
      <text
        x="0"
        y="5"
        textAnchor="middle"
        className="font-mono-num font-bold"
        fontSize={opts?.fontSize ?? 13}
        fill={textColor}
      >
        {text}
      </text>
    </g>
  );
}

type JollamanPose = 'normal' | 'panic' | 'strain' | 'happy';

const JOLLA_PURPLE = '#7C3AED';

function renderDecPadlock(x: number, y: number, scale = 1, rotate = 0) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      <path d="M -6 -5 L -6 -11 A 6 6 0 0 1 6 -11 L 6 -5" fill="none" stroke="#B45309" strokeWidth="3.2" strokeLinecap="round" />
      <rect x="-10" y="-5" width="20" height="15" rx="3.5" fill="#FACC15" stroke={INK} strokeWidth="2" />
      <circle cx="0" cy="1.5" r="2.2" fill={INK} />
      <rect x="-1.1" y="2.5" width="2.2" height="4" rx="0.8" fill={INK} />
    </g>
  );
}

function renderDecSignboard(x: number, y: number, rotate = 0, scale = 1, label = '소수점 고정!') {
  const w = Math.max(96, label.length * 11.5 + 22);
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      <line x1="0" y1="0" x2="0" y2="-32" stroke="#92400E" strokeWidth="3.4" strokeLinecap="round" />
      <rect x={-w / 2 + 1.5} y="-62" width={w} height="32" rx="5.5" fill={INK} />
      <rect x={-w / 2 - 1} y="-64" width={w} height="32" rx="5.5" fill="#FEF08A" stroke={INK} strokeWidth="2.2" />
      <text x="-1" y="-42.5" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
        {label}
      </text>
    </g>
  );
}

function renderJollaman(
  x: number,
  y: number,
  rotate: number,
  scaleX: number,
  scaleY: number,
  isChampion: boolean,
  pose: JollamanPose = 'normal',
  sweat = false,
  armLeft?: [number, number],
  armRight?: [number, number],
  legLeft?: [number, number],
  legRight?: [number, number],
  signLabel?: string,
  opts?: {
    carryNode?: React.ReactNode;
    bonkHammer?: { swing: number };
  }
) {
  const isPanic = !isChampion && pose === 'panic';
  const isStrain = !isChampion && pose === 'strain';
  const isHappy = !isChampion && pose === 'happy';
  const alX = armLeft?.[0] ?? (isChampion ? -16 : isPanic ? -17 : isStrain ? -18 : -14);
  const alY = armLeft?.[1] ?? (isChampion ? 10 : isPanic ? 2 : isStrain ? 8 : 28);
  const arX = armRight?.[0] ?? (isChampion ? 18 : isPanic ? 17 : isStrain ? 18 : 15);
  const arY = armRight?.[1] ?? (isChampion ? 4 : isPanic ? 2 : isStrain ? 8 : 15);
  const llX = legLeft?.[0] ?? -9;
  const llY = legLeft?.[1] ?? 56;
  const rlX = legRight?.[0] ?? 9;
  const rlY = legRight?.[1] ?? 56;
  const headStroke = isChampion ? GOLD_SUM : INK;
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scaleX}, ${scaleY})`}>
      {isChampion && (
        <path d="M -14 22 Q 0 13 14 22 L 20 38 L -20 38 Z" fill="#EF4444" stroke={INK} strokeWidth="2" />
      )}
      {!isChampion && (
        <path d="M -13 -5 L -22 -9 M -13 -3 L -21 -1" stroke={JOLLA_PURPLE} strokeWidth="2.8" strokeLinecap="round" />
      )}
      <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke={headStroke} strokeWidth="2.8" />
      <path
        d="M 0 -14 C -2 -23, 8 -23, 5 -14"
        fill="none"
        stroke={headStroke}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {!isChampion && <rect x="-13" y="-6.5" width="26" height="4.2" rx="1" fill={JOLLA_PURPLE} />}
      {(sweat || isStrain) && !isChampion && (
        <path d="M 15 -9 Q 18 -5 16 -1 Q 13 -2 15 -9 Z" fill="#38BDF8" stroke={INK} strokeWidth="1.2" />
      )}
      {isChampion ? (
        <>
          <rect x="-10" y="-4" width="8.5" height="5" rx="1.2" fill={INK} />
          <rect x="1.5" y="-4" width="8.5" height="5" rx="1.2" fill={INK} />
          <line x1="-1.5" y1="-1.5" x2="1.5" y2="-1.5" stroke={INK} strokeWidth="1.6" />
          <path d="M -5 5 Q 0 10 5 5" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        </>
      ) : isPanic ? (
        <>
          <circle cx="-4.5" cy="-1" r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
          <circle cx="-4.5" cy="-1" r="1" fill={INK} />
          <circle cx="4.5" cy="-1" r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
          <circle cx="4.5" cy="-1" r="1" fill={INK} />
          <ellipse cx="0" cy="6.5" rx="3.2" ry="4" fill="#EF4444" stroke={INK} strokeWidth="1.4" />
        </>
      ) : isStrain ? (
        <>
          <polyline points="-8,-4 -3,-1 -8,2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="8,-4 3,-1 8,2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M -4 6 Q 0 3 4 6" fill="none" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
        </>
      ) : isHappy ? (
        <>
          <path d="M -7 -1.5 Q -4.5 -5 -2 -1.5" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M 2 -1.5 Q 4.5 -5 7 -1.5" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M -5 4.5 Q 0 10 5 4.5 Z" fill="#EF4444" stroke={INK} strokeWidth="1.4" />
        </>
      ) : (
        <>
          <circle cx="-4.5" cy="0" r="1.9" fill={INK} />
          <circle cx="4.5" cy="0" r="1.9" fill={INK} />
          <path d="M -4 5.5 Q 0 9 4 5.5" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}
      <line x1="0" y1="14" x2="0" y2="38" stroke={headStroke} strokeWidth="4" strokeLinecap="round" />
      <line x1="0" y1="21" x2={alX} y2={alY} stroke={headStroke} strokeWidth="3" strokeLinecap="round" />
      <line x1="0" y1="21" x2={arX} y2={arY} stroke={headStroke} strokeWidth="3" strokeLinecap="round" />
      {signLabel && !isChampion && renderDecSignboard(alX, alY, -10, 1.05, signLabel)}
      <circle cx={alX} cy={alY} r="3.2" fill="#FFFFFF" stroke={headStroke} strokeWidth="1.6" />
      <circle cx={arX} cy={arY} r="3.2" fill="#FFFFFF" stroke={headStroke} strokeWidth="1.6" />
      <line x1="0" y1="38" x2={llX} y2={llY} stroke={headStroke} strokeWidth="3.5" strokeLinecap="round" />
      <line x1="0" y1="38" x2={rlX} y2={rlY} stroke={headStroke} strokeWidth="3.5" strokeLinecap="round" />
      <ellipse cx={llX - 2} cy={llY + 2} rx="6" ry="3.2" fill={isChampion ? GOLD_SUM : JOLLA_PURPLE} stroke={headStroke} strokeWidth="1.4" />
      <ellipse cx={rlX + 2} cy={rlY + 2} rx="6" ry="3.2" fill={isChampion ? GOLD_SUM : JOLLA_PURPLE} stroke={headStroke} strokeWidth="1.4" />
      {opts?.bonkHammer && (
        <g transform={`translate(${alX}, ${alY}) rotate(${lerp(28, -98, opts.bonkHammer.swing)})`}>
          <line x1="0" y1="0" x2="0" y2="-26" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
          <rect x="-12" y="-38" width="24" height="14" rx="4" fill="#EF4444" stroke={INK} strokeWidth="2.2" />
          <rect x="-12" y="-38" width="5" height="14" rx="2" fill={GOLD_SUM} />
          <rect x="7" y="-38" width="5" height="14" rx="2" fill={GOLD_SUM} />
        </g>
      )}
      {opts?.carryNode && (
        <g transform={`translate(${(alX + arX) / 2}, ${Math.min(alY, arY) - 16})`}>
          {opts.carryNode}
        </g>
      )}
    </g>
  );
}

function renderShatterShards(cx: number, cy: number, p: number, startP: number, endP: number) {
  if (p < startP || p > endP) return null;
  const t = clamp01((p - startP) / (endP - startP));
  const offsets = [
    { vx: -48, vy: -52, rot: -180 },
    { vx: 22, vy: -68, rot: 210 },
    { vx: 50, vy: -40, rot: -200 },
    { vx: -26, vy: 28, rot: 170 },
  ];
  return (
    <g>
      {offsets.map((o, i) => (
        <polygon
          key={`da-sh-${i}`}
          points="-6,-4 5,-6 7,4 -4,6"
          fill={RED_WARN}
          stroke="#FFFFFF"
          strokeWidth="1.2"
          opacity={clamp01(1 - t * 1.08)}
          transform={`translate(${cx + o.vx * t}, ${cy + o.vy * t + 72 * t * t}) rotate(${o.rot * t})`}
        />
      ))}
    </g>
  );
}

function renderBonkFist(
  fromX: number,
  fromY: number,
  targetX: number,
  targetY: number,
  p: number,
  startP: number,
  endP: number
) {
  if (p < startP || p > endP) return null;
  const localT = clamp01((p - startP) / (endP - startP));
  const punchCurve = Math.sin(localT * Math.PI);
  const fistX = lerp(fromX, targetX, Math.min(1, punchCurve * 1.25));
  const fistY = lerp(fromY, targetY, Math.min(1, punchCurve * 1.25));
  const impactScale =
    localT >= 0.35 && localT <= 0.85 ? 0.82 + Math.sin(((localT - 0.35) / 0.5) * Math.PI) * 0.5 : 0;

  return (
    <g pointerEvents="none">
      <line x1={fromX} y1={fromY} x2={fistX} y2={fistY} stroke="#FFFFFF" strokeWidth="7.5" strokeLinecap="round" />
      <line x1={fromX} y1={fromY} x2={fistX} y2={fistY} stroke={INK} strokeWidth="4.2" strokeLinecap="round" />
      <g transform={`translate(${fistX}, ${fistY})`}>
        <circle cx="0" cy="0" r="12" fill="#FEF08A" stroke={INK} strokeWidth="2.4" />
        <text x="0" y="3.8" textAnchor="middle" className="font-game" fontSize="10.2" fill={RED_WARN}>
          퍽!
        </text>
      </g>
      {impactScale > 0 && (
        <g transform={`translate(${targetX}, ${targetY}) scale(${impactScale})`}>
          <polygon
            points="0,-20 6,-7 20,-10 10,1 18,14 4,9 -2,20 -8,7 -20,10 -10,-2 -18,-14 -5,-8"
            fill="#FDE047"
            stroke={RED_WARN}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <text x="0" y="3.5" textAnchor="middle" className="font-game" fontSize="11" fill={RED_WARN}>
            꿀밤!
          </text>
        </g>
      )}
    </g>
  );
}

function renderZeroBrick(
  x: number,
  y: number,
  isChampion: boolean,
  scale = 1,
  variant: 'orange' | 'emerald' = 'orange'
) {
  const fill = isChampion ? '#FEF08A' : variant === 'emerald' ? '#D1FAE5' : '#FFEDD5';
  const stroke = isChampion ? '#CA8A04' : variant === 'emerald' ? EMERALD : ORANGE;
  const txt = isChampion ? '#92400E' : variant === 'emerald' ? EMERALD : ORANGE;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <rect x="-17" y="-17" width="34" height="34" rx="6" fill={fill} stroke={stroke} strokeWidth="2.6" />
      <text x="0" y="11" textAnchor="middle" className="font-mono-num font-bold" fontSize="29" fill={txt}>
        0
      </text>
    </g>
  );
}

function renderDigit(
  x: number,
  y: number,
  ch: string,
  color: string,
  isChampion: boolean,
  size = 42,
  crossed = false
) {
  return (
    <g>
      <text
        x={x}
        y={y}
        textAnchor="middle"
        className="font-mono-num font-bold"
        fontSize={size}
        fill={color}
        stroke={isChampion ? INK : '#FFFFFF'}
        strokeWidth="5.4"
        paintOrder="stroke"
      >
        {ch}
      </text>
      {crossed && (
        <line
          x1={x - 15}
          y1={y - 26}
          x2={x + 15}
          y2={y + 2}
          stroke={RED_WARN}
          strokeWidth="3.4"
          strokeLinecap="round"
        />
      )}
    </g>
  );
}

function renderDotMark(x: number, y: number, color: string, isChampion: boolean, radius = 5.4) {
  return (
    <circle
      cx={x}
      cy={y - 4}
      r={radius}
      fill={color}
      stroke={isChampion ? INK : '#FFFFFF'}
      strokeWidth="2"
    />
  );
}

function renderOperatorCircle(op: '+' | '−', y: number, isChampion: boolean) {
  return (
    <g transform={`translate(${OP_X}, ${y})`}>
      <circle
        cx="0"
        cy="-11"
        r="15"
        fill={isChampion ? 'rgba(250, 204, 21, 0.25)' : 'rgba(254, 240, 138, 0.85)'}
        stroke={isChampion ? GOLD_SUM : ORANGE}
        strokeWidth="2.2"
      />
      <text
        x="0"
        y="-1"
        textAnchor="middle"
        className="font-mono-num font-bold"
        fontSize="28"
        fill={isChampion ? GOLD_SUM : INK}
        stroke={isChampion ? INK : '#FFFFFF'}
        strokeWidth="3.5"
        paintOrder="stroke"
      >
        {op}
      </text>
    </g>
  );
}

function renderHorizontalBar(leftX: number, rightX: number, y: number, isChampion: boolean) {
  return (
    <g>
      <line x1={leftX} y1={y} x2={rightX} y2={y} stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
      <line x1={leftX} y1={y} x2={rightX} y2={y} stroke={isChampion ? GOLD_SUM : INK} strokeWidth="3.8" strokeLinecap="round" />
    </g>
  );
}

function renderBorrowBadge(x: number, y: number, val: string, color: string, isChampion: boolean) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect
        x="-16"
        y="-13"
        width="32"
        height="24"
        rx="6"
        fill={isChampion ? '#1E293B' : '#FEF9C3'}
        stroke={isChampion ? GOLD_SUM : color}
        strokeWidth="2"
      />
      <text
        x="0"
        y="5.5"
        textAnchor="middle"
        className="font-mono-num font-bold"
        fontSize="17.5"
        fill={isChampion ? GOLD_SUM : color}
      >
        {val}
      </text>
    </g>
  );
}

function renderCarryCircle(x: number, y: number, isChampion: boolean) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <circle
        cx="0"
        cy="0"
        r="13.5"
        fill="#FEF08A"
        stroke={isChampion ? '#FFFFFF' : ORANGE}
        strokeWidth="2.6"
      />
      <text
        x="0"
        y="6"
        textAnchor="middle"
        className="font-mono-num font-bold"
        fontSize="19"
        fill={RED_WARN}
      >
        1
      </text>
    </g>
  );
}

function renderYellowTenPill(x: number, y: number, isChampion: boolean) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect
        x="-19"
        y="-13"
        width="38"
        height="24"
        rx="11"
        fill={isChampion ? '#1E293B' : '#FEF08A'}
        stroke={isChampion ? GOLD_SUM : '#D97706'}
        strokeWidth="2.2"
      />
      <text
        x="0"
        y="4.5"
        textAnchor="middle"
        className="font-mono-num font-bold"
        fontSize="16"
        fill={isChampion ? GOLD_SUM : '#B45309'}
      >
        10
      </text>
    </g>
  );
}

function renderBibleBorrowArrows(opts: {
  colX: number;
  tenY: number;
  topY: number;
  botY: number;
  midVal: string;
  blueDrawT: number;
  showMinusBadge: boolean;
  showMidVal: boolean;
  midPopT: number;
  redDrawT: number;
  showPlusBadge: boolean;
  blinkAddGroup: boolean;
  blinkOn: boolean;
  isChampion: boolean;
}) {
  const {
    colX,
    tenY,
    topY,
    botY,
    midVal,
    blueDrawT,
    showMinusBadge,
    showMidVal,
    midPopT,
    redDrawT,
    showPlusBadge,
    blinkAddGroup,
    blinkOn,
    isChampion,
  } = opts;
  const startX = colX + 21;
  const ctrlX = colX + 104;
  const endBlueY = botY - 12;
  const badgeX = colX + 86;
  const badgeY = (tenY + endBlueY) * 0.5;
  const midX = colX + 52;
  const midY = (topY + botY) * 0.5 + 4;
  const pulseScale = blinkAddGroup ? (blinkOn ? 1.15 : 1) : 1;

  return (
    <g>
      {blueDrawT > 0 && (
        <g>
          <path
            d={`M ${startX} ${tenY} C ${ctrlX} ${tenY + 4}, ${ctrlX} ${endBlueY - 4}, ${startX} ${endBlueY}`}
            fill="none"
            stroke={isChampion ? '#93C5FD' : BLUE_P}
            strokeWidth="3"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray={blueDrawT < 1 ? 100 : undefined}
            strokeDashoffset={blueDrawT < 1 ? 100 * (1 - blueDrawT) : undefined}
          />
          {blueDrawT >= 0.9 && (
            <polygon
              points={`${startX - 6},${endBlueY} ${startX + 5},${endBlueY - 5.5} ${startX + 4},${endBlueY + 5.5}`}
              fill={isChampion ? '#93C5FD' : BLUE_P}
            />
          )}
        </g>
      )}
      {showMinusBadge && (
        <g transform={`translate(${badgeX}, ${badgeY})`}>
          <circle
            cx="0"
            cy="0"
            r="10.5"
            fill={isChampion ? '#1E3A8A' : '#DBEAFE'}
            stroke={isChampion ? '#93C5FD' : BLUE_P}
            strokeWidth="2"
          />
          <text
            x="0"
            y="5"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="17"
            fill={isChampion ? '#FFFFFF' : '#1D4ED8'}
          >
            -
          </text>
        </g>
      )}
      {showMidVal && (
        <g transform={`translate(${midX}, ${midY}) scale(${(0.6 + midPopT * 0.4) * pulseScale})`}>
          {blinkAddGroup && (
            <circle cx="0" cy="-7" r="16" fill="#FEF08A" opacity={blinkOn ? 0.85 : 0.35} />
          )}
          <text
            x="0"
            y="0"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="22"
            fill={blinkAddGroup && blinkOn ? '#D97706' : isChampion ? '#FCA5A5' : RED_WARN}
            stroke={isChampion ? INK : '#FFFFFF'}
            strokeWidth="4.2"
            paintOrder="stroke"
          >
            {midVal}
          </text>
        </g>
      )}
      {redDrawT > 0 && (
        <g>
          <path
            d={`M ${midX - 2} ${midY - 20} Q ${midX - 10} ${topY - 26} ${startX} ${topY - 14}`}
            fill="none"
            stroke={isChampion ? '#FCA5A5' : RED_WARN}
            strokeWidth="2.8"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray={redDrawT < 1 ? 100 : undefined}
            strokeDashoffset={redDrawT < 1 ? 100 * (1 - redDrawT) : undefined}
          />
          {redDrawT >= 0.9 && (
            <polygon
              points={`${startX - 6},${topY - 12} ${startX + 2},${topY - 20} ${startX + 5},${topY - 9}`}
              fill={isChampion ? '#FCA5A5' : RED_WARN}
            />
          )}
        </g>
      )}
      {showPlusBadge && (
        <g transform={`translate(${midX - 10}, ${topY - 22}) scale(${pulseScale})`}>
          {blinkAddGroup && (
            <circle cx="0" cy="0" r="13" fill="#FEF08A" opacity={blinkOn ? 0.85 : 0.35} />
          )}
          <circle
            cx="0"
            cy="0"
            r="9.5"
            fill={blinkAddGroup && blinkOn ? '#FEF08A' : isChampion ? '#7F1D1D' : '#FEE2E2'}
            stroke={blinkAddGroup && blinkOn ? '#D97706' : isChampion ? '#FCA5A5' : RED_WARN}
            strokeWidth="2"
          />
          <text
            x="0"
            y="4.5"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="15"
            fill={blinkAddGroup && blinkOn ? '#B45309' : isChampion ? '#FFFFFF' : RED_WARN}
          >
            +
          </text>
        </g>
      )}
    </g>
  );
}

export const DecAddShortsPlayer: React.FC<DecAddShortsPlayerProps> = ({
  lessonId,
  onClose,
  closeLabel = '목록',
  isModal = false,
}) => {
  const config = getDecAddLessonConfig(lessonId);

  const [step, setStep] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [slowMode, setSlowMode] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [blinkOn, setBlinkOn] = useState<boolean>(true);
  const [animProgress, setAnimProgress] = useState<number>(0);

  const animAudioCueRef = useRef<Set<string>>(new Set());
  const animProgressRef = useRef<number>(0);
  const pendingSeekProgressRef = useRef<number | null>(null);
  const lastAnimStepKeyRef = useRef<string>('');

  useEffect(() => {
    pendingSeekProgressRef.current = 0;
    animProgressRef.current = 0;
    lastAnimStepKeyRef.current = '';
    setStep(0);
    setAnimProgress(0);
    setIsPlaying(true);
  }, [lessonId]);

  const stepsMeta = useMemo<LessonStepMeta[]>(() => {
    switch (lessonId) {
      case 'decadd_14_p_025':
        return [
          { step: 0, tipBar: '0단계 · 1.4+0.25, 소수점 세로 정렬!' },
          { step: 1, tipBar: '1단계 · 빈칸 주황 0 채워 1.40!' },
          { step: 2, tipBar: '2단계 · 0+5=5, 4+2=6, 점 콕!' },
          { step: 3, tipBar: '3단계 · 일의 자리 1+0=1 → 1.65!' },
          { step: 4, tipBar: '4단계 · 검산: 1.65−0.25 = 1.4 ✓' },
        ];
      case 'decadd_right_align_trap':
        return [
          { step: 0, tipBar: '0단계 · 1.4+0.25, 끝 맞추면?' },
          { step: 1, tipBar: '1단계 · 앗! 0.39 ❌ 꿀밤!' },
          { step: 2, tipBar: '2단계 · 소수점 고정! 1.40+0.25=1.65' },
          { step: 3, tipBar: '3단계 · 검산: 덧뺄셈=소수점 정렬 ✓' },
        ];
      case 'decadd_024_p_035':
        return [
          { step: 0, tipBar: '0단계 · 0.24+0.35, 줄부터 맞추자!' },
          { step: 1, tipBar: '1단계 · 소수점 자물쇠 찰칵 정렬!' },
          { step: 2, tipBar: '2단계 · 4+5=9, 2+3=5, 점 콕!' },
          { step: 3, tipBar: '3단계 · 일의 자리 0 → 정답 0.59!' },
          { step: 4, tipBar: '4단계 · 검산: 0.59−0.35 = 0.24 ✓' },
        ];
      case 'decadd_07_p_08':
        return [
          { step: 0, tipBar: '0단계 · 0.7+0.8, 10 넘으면?' },
          { step: 1, tipBar: '1단계 · 7+8=15! 자연수 +1 점프!' },
          { step: 2, tipBar: '2단계 · 점 콕! 1+0+0=1 → 1.5!' },
          { step: 3, tipBar: '3단계 · 검산: 0.1×15 = 1.5 ✓' },
        ];
      case 'decadd_135_p_065':
        return [
          { step: 0, tipBar: '0단계 · 1.35+0.65, 도미노 올림!' },
          { step: 1, tipBar: '1단계 · 5+5=10 → 0, +1 점프!' },
          { step: 2, tipBar: '2단계 · 1+3+6=10 → 2.00!' },
          { step: 3, tipBar: '3단계 · 끝 00 싹뚝 → 딱 자연수 2!' },
          { step: 4, tipBar: '4단계 · 검산: 1.35+0.65 = 2 ✓' },
        ];
      case 'decadd_24_p_137':
        return [
          { step: 0, tipBar: '0단계 · 2.4+1.37, 자릿수 다르면?' },
          { step: 1, tipBar: '1단계 · 주황 0 소환 → 2.40 변신!' },
          { step: 2, tipBar: '2단계 · 0+7=7, 4+3=7, 점 콕!' },
          { step: 3, tipBar: '3단계 · 2+1=3 → 정답 3.77!' },
          { step: 4, tipBar: '4단계 · 검산: 3.77−1.37 = 2.4 ✓' },
        ];
      case 'decadd_15_m_08':
        return [
          { step: 0, tipBar: '0단계 · 1.5−0.8, 소수점 짝 뺄셈!' },
          { step: 1, tipBar: '1단계 · 8−5=3 ❌ 꿀밤! 10 빌려!' },
          { step: 2, tipBar: '2단계 · 1→0 빌려와 10 점프!' },
          { step: 3, tipBar: '3단계 · 파랑↓ 10−8=2, +5!' },
          { step: 4, tipBar: '4단계 · 2+5=7 → 정답 0.7!' },
        ];
      case 'decadd_32_m_145':
        return [
          { step: 0, tipBar: '0단계 · 3.2−1.45, 먼저 0 채워!' },
          { step: 1, tipBar: '1단계 · 1.85 ❌ 꿀밤! 0 채워 빌려!' },
          { step: 2, tipBar: '2단계 · 2→1! 10−5=5 → .01은 5!' },
          { step: 3, tipBar: '3단계 · 3→2! 10−4+1=7 → 1.75!' },
          { step: 4, tipBar: '4단계 · 검산: 1.45+1.75 = 3.2 ✓' },
        ];
      case 'decadd_drop_digit_trap':
        return [
          { step: 0, tipBar: '0단계 · 3.2−1.45, 5 내리면?' },
          { step: 1, tipBar: '1단계 · 1.85 ❌ 꿀밤! 0부터 채워!' },
          { step: 2, tipBar: '2단계 · 3.20 채우고 10−5=5!' },
          { step: 3, tipBar: '3단계 · 10−4=6, +1=7 → 1.75!' },
          { step: 4, tipBar: '4단계 · 빈칸은 무조건 0−5 빌림 ✓' },
        ];
      case 'decadd_3_m_145':
        return [
          { step: 0, tipBar: '0단계 · 3−1.45, 숨은 .00 깨워!' },
          { step: 1, tipBar: '1단계 · 2.45 ❌ 꿀밤! 3.00 채워!' },
          { step: 2, tipBar: '2단계 · 3→2, 0→9! 10−5=5!' },
          { step: 3, tipBar: '3단계 · 9−4=5, 2−1=1 → 1.55!' },
          { step: 4, tipBar: '4단계 · 검산: 1.45+1.55 = 3 ✓' },
        ];
      case 'decadd_whole_sub_trap':
        return [
          { step: 0, tipBar: '0단계 · 3−1.45, .45 붙이면?' },
          { step: 1, tipBar: '1단계 · 2.45 ❌ 꿀밤! 뒤 .00!' },
          { step: 2, tipBar: '2단계 · 3.00 변신! 10−5=5!' },
          { step: 3, tipBar: '3단계 · 9−4=5, 2−1=1 → 1.55 ⭕' },
          { step: 4, tipBar: '4단계 · 자연수는 .00 붙여 빼기 ✓' },
        ];
    }
  }, [lessonId]);

  const maxStep = stepsMeta.length - 1;
  const activeMeta = stepsMeta[Math.min(step, maxStep)] ?? stepsMeta[0];
  const isChampion = step === maxStep;
  const isBibleSubLesson =
    lessonId === 'decadd_15_m_08' ||
    lessonId === 'decadd_32_m_145' ||
    lessonId === 'decadd_drop_digit_trap' ||
    lessonId === 'decadd_3_m_145' ||
    lessonId === 'decadd_whole_sub_trap';

  const isTrapWarningStep = useMemo(() => {
    if (
      lessonId === 'decadd_right_align_trap' ||
      lessonId === 'decadd_15_m_08' ||
      lessonId === 'decadd_32_m_145' ||
      lessonId === 'decadd_drop_digit_trap' ||
      lessonId === 'decadd_3_m_145' ||
      lessonId === 'decadd_whole_sub_trap'
    ) {
      return step === 1;
    }
    return false;
  }, [lessonId, step]);

  useEffect(() => {
    const t = window.setInterval(() => setBlinkOn((b) => !b), 220);
    return () => window.clearInterval(t);
  }, []);

  useEffect(() => {
    if (!isModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isModal, onClose]);

  const getStepDurationMs = (s: number) => {
    const factor = slowMode ? 1.85 : 1;
    if (s === 0) return 2000 * factor;
    if (isBibleSubLesson) {
      if (s === 1) return 5400 * factor;
      if (s === 2 || s === 3) return 4400 * factor;
      return 4200 * factor;
    }
    if (s === maxStep) return 3800 * factor;
    if (lessonId === 'decadd_right_align_trap' && s === 1) {
      return 3900 * factor;
    }
    return 3200 * factor;
  };

  useEffect(() => {
    const stepKey = `${lessonId}-${step}`;
    if (lastAnimStepKeyRef.current !== stepKey) {
      lastAnimStepKeyRef.current = stepKey;
      animAudioCueRef.current.clear();
      const seekVal = pendingSeekProgressRef.current;
      if (seekVal !== null) {
        animProgressRef.current = seekVal;
        setAnimProgress(seekVal);
        pendingSeekProgressRef.current = null;
      } else {
        animProgressRef.current = 0;
        setAnimProgress(0);
      }
    }

    if (!isPlaying) return;

    let rafId = 0;
    let lastTs = performance.now();
    const duration = getStepDurationMs(step);

    const tick = (now: number) => {
      const dt = now - lastTs;
      lastTs = now;
      const next = animProgressRef.current + dt / duration;

      if (soundEnabled) {
        if (isBibleSubLesson && isTrapWarningStep) {
          if (next >= 0.06 && !animAudioCueRef.current.has('trap')) {
            animAudioCueRef.current.add('trap');
            cartoonAudio.playSfx('thud');
          }
          if (next >= 0.22 && !animAudioCueRef.current.has('siren')) {
            animAudioCueRef.current.add('siren');
            cartoonAudio.playSfx('siren');
          }
          if (next >= 0.38 && !animAudioCueRef.current.has('bonk')) {
            animAudioCueRef.current.add('bonk');
            cartoonAudio.playSfx('bonk');
          }
          if (next >= 0.56 && !animAudioCueRef.current.has('shatter')) {
            animAudioCueRef.current.add('shatter');
            cartoonAudio.playSfx('shatter');
          }
          if (next >= 0.68 && !animAudioCueRef.current.has('sign')) {
            animAudioCueRef.current.add('sign');
            cartoonAudio.playSfx('whoosh');
          }
        } else {
          if (isTrapWarningStep && next >= 0.06 && !animAudioCueRef.current.has('siren')) {
            animAudioCueRef.current.add('siren');
            cartoonAudio.playSfx('siren');
          }
          if (isTrapWarningStep && next >= 0.36 && !animAudioCueRef.current.has('bonk')) {
            animAudioCueRef.current.add('bonk');
            cartoonAudio.playSfx('bonk');
          }
          if (isTrapWarningStep && next >= 0.56 && !animAudioCueRef.current.has('shatter')) {
            animAudioCueRef.current.add('shatter');
            cartoonAudio.playSfx('shatter');
          }
          if (!isTrapWarningStep && step > 0 && step < maxStep && next >= 0.08 && !animAudioCueRef.current.has('step')) {
            animAudioCueRef.current.add('step');
            cartoonAudio.playSfx('jump');
          }
          if (!isTrapWarningStep && step > 0 && step < maxStep && next >= 0.56 && !animAudioCueRef.current.has('stamp')) {
            animAudioCueRef.current.add('stamp');
            cartoonAudio.playSfx('pop');
          }
          if (step === maxStep && next >= 0.14 && !animAudioCueRef.current.has('fanfare')) {
            animAudioCueRef.current.add('fanfare');
            cartoonAudio.playSfx('fanfare');
          }
        }
      }

      if (next >= 1) {
        animProgressRef.current = 1;
        setAnimProgress(1);
        if (step < maxStep) {
          setStep((s) => Math.min(maxStep, s + 1));
        } else {
          setStep(0);
        }
        return;
      }

      animProgressRef.current = next;
      setAnimProgress(next);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isPlaying, step, slowMode, soundEnabled, lessonId, maxStep]);

  const totalStepsCount = maxStep + 1;
  const globalProgress01 = clamp01((step + animProgress) / totalStepsCount);

  const handleSeekGlobal01 = (pos01: number) => {
    const scaled = clamp01(pos01) * totalStepsCount;
    const targetStep = Math.min(maxStep, Math.floor(scaled));
    const within = targetStep === step ? clamp01(scaled - targetStep) : 0;
    pendingSeekProgressRef.current = within;
    animProgressRef.current = within;
    setAnimProgress(within);
    setStep(targetStep);
  };

  const handleToggleStagePlay = () => {
    if (soundEnabled) cartoonAudio.unlock();
    setIsPlaying((prev) => !prev);
  };

  const p = animProgress;
  const showRedSirenNow = isTrapWarningStep && p < 0.56;
  const isTwoDigitDecimal =
    lessonId !== 'decadd_07_p_08' && lessonId !== 'decadd_15_m_08';

  const stageShakeOffset = useMemo(() => {
    let sx = 0;
    let sy = 0;
    const add = (hitP: number, amp = 6) => {
      const sh = stageShake(p, hitP, amp);
      sx += sh.x;
      sy += sh.y;
    };
    if (isChampion) add(0.18, 6);
    if (lessonId === 'decadd_14_p_025') {
      if (step === 1) {
        add(0.36, 5);
        add(0.78, 7);
      }
      if (step === 2) {
        add(0.18, 4.5);
        add(0.5, 4.5);
        add(0.76, 5.5);
      }
      if (step === 3) add(0.28, 5.5);
    } else if (lessonId === 'decadd_right_align_trap') {
      if (step === 1) add(0.48, 8.5);
      if (step === 2) {
        add(0.36, 5.5);
        add(0.7, 7);
      }
    } else if (lessonId === 'decadd_024_p_035') {
      if (step === 1) add(0.5, 6.5);
      if (step === 2) {
        add(0.2, 4.5);
        add(0.55, 4.5);
        add(0.8, 5.5);
      }
      if (step === 3) add(0.28, 5.5);
    } else if (lessonId === 'decadd_07_p_08') {
      if (step === 1) add(0.3, 6);
      if (step === 2) {
        add(0.25, 5.5);
        add(0.6, 5.5);
      }
    } else if (lessonId === 'decadd_135_p_065') {
      if (step === 1) add(0.35, 5.5);
      if (step === 2) add(0.68, 6);
      if (step === 3) add(0.28, 7.5);
    } else if (lessonId === 'decadd_24_p_137') {
      if (step === 1) add(0.52, 7);
      if (step === 2) {
        add(0.15, 4.5);
        add(0.8, 5.5);
      }
      if (step === 3) add(0.25, 5.5);
    } else if (lessonId === 'decadd_15_m_08') {
      if (step === 1) add(0.46, 8.5);
      if (step === 2) add(0.54, 5.5);
      if (step === 3) add(0.36, 5);
    } else {
      if (step === 1) {
        add(0.46, 8.5);
        add(0.9, 6);
      }
      if (step === 2) add(0.2, 5.5);
      if (step === 3) add(0.2, 5.5);
    }
    return { x: sx, y: sy };
  }, [lessonId, step, p, isChampion]);

  const verifyEquationText = useMemo(() => {
    switch (lessonId) {
      case 'decadd_14_p_025':
        return '1.65 − 0.25 = 1.4 ✓';
      case 'decadd_right_align_trap':
        return '덧뺄셈 = 소수점 줄맞춤 ✓';
      case 'decadd_024_p_035':
        return '0.59 − 0.35 = 0.24 ✓';
      case 'decadd_07_p_08':
        return '0.1 × 15개 = 1.5 ✓';
      case 'decadd_135_p_065':
        return '1.35 + 0.65 = 2.00 → 2 ✓';
      case 'decadd_24_p_137':
        return '3.77 − 1.37 = 2.4 ✓';
      case 'decadd_15_m_08':
        return '0.8 + 0.7 = 1.5 ✓';
      case 'decadd_32_m_145':
      case 'decadd_drop_digit_trap':
        return '1.45 + 1.75 = 3.2 ✓';
      case 'decadd_3_m_145':
      case 'decadd_whole_sub_trap':
        return '1.45 + 1.55 = 3 ✓';
    }
  }, [lessonId]);

  const renderPlaceHeaders = (showHund: boolean) => {
    const cols = [
      { x: COL_ONES_X, label: '일' },
      { x: COL_TENTH_X, label: '.1' },
      ...(showHund ? [{ x: COL_HUND_X, label: '.01' }] : []),
    ];
    return (
      <g>
        {cols.map((col) => (
          <g key={col.label} transform={`translate(${col.x}, ${HEADER_Y})`}>
            <rect
              x="-21"
              y="-12"
              width="42"
              height="22"
              rx="5"
              fill={isChampion ? '#1E293B' : '#FFFFFF'}
              stroke={isChampion ? GOLD_SUM : '#94A3B8'}
              strokeWidth="1.8"
            />
            <text
              x="0"
              y="3.5"
              textAnchor="middle"
              className="font-game"
              fontSize="11.5"
              fill={isChampion ? GOLD_SUM : '#334155'}
            >
              {col.label}
            </text>
          </g>
        ))}
      </g>
    );
  };

  const renderDotRail = (active: boolean) => (
    <g>
      <rect
        x={DOT_X - 11}
        y="94"
        width="22"
        height="224"
        rx="6"
        fill={isChampion ? 'rgba(250, 204, 21, 0.12)' : active ? 'rgba(239, 68, 68, 0.14)' : 'rgba(255,255,255,0.28)'}
        stroke={isChampion ? GOLD_SUM : active ? RED_WARN : '#94A3B8'}
        strokeWidth={active ? '2' : '1.4'}
        strokeDasharray="4 3"
      />
      <text
        x={DOT_X}
        y={HEADER_Y + 4}
        textAnchor="middle"
        className="font-game"
        fontSize="11"
        fill={isChampion ? GOLD_SUM : RED_WARN}
        stroke={isChampion ? INK : '#FFFFFF'}
        strokeWidth="3"
        paintOrder="stroke"
      >
        점!
      </text>
    </g>
  );

  const renderLessonStage = () => {
    const mainTxt = isChampion ? '#F8FAFC' : INK;
    const ansTxt = isChampion ? GOLD_SUM : EMERALD;

    // -----------------------------------------------------------------------
    // 1. 1.4 + 0.25 = 1.65 (소수점 세로 줄맞춤 1원칙)
    // -----------------------------------------------------------------------
    if (lessonId === 'decadd_14_p_025') {
      const snapT = step === 0 ? 0 : step === 1 ? clamp01(p / 0.36) : 1;
      const row1ShiftX = lerp(24, 0, easeOutCubic(snapT));
      const brickLiftT = step === 1 ? clamp01((p - 0.38) / 0.42) : step >= 2 ? 1 : 0;
      const showZeroBrick = (step === 1 && p >= 0.36) || step >= 2;
      const zeroBrickX = step === 1 && p < 0.78 ? lerp(306, COL_HUND_X, easeOutCubic(brickLiftT)) : COL_HUND_X;
      const zeroBrickY =
        step === 1 && p < 0.78
          ? lerp(352, ROW1_Y - 12, easeOutCubic(brickLiftT)) - Math.sin(brickLiftT * Math.PI) * 32
          : ROW1_Y - 12;
      const showAns5 = (step === 2 && p >= 0.18) || step >= 3;
      const showAns6 = (step === 2 && p >= 0.5) || step >= 3;
      const showAnsDot = (step === 2 && p >= 0.76) || step >= 3;
      const showAns1 = (step === 3 && p >= 0.28) || step >= 4;

      let jX = 308;
      let jY = 392;
      let jPose: JollamanPose = 'normal';
      let jRot = 0;
      let jLegs: [number, number] | undefined;

      if (step === 0) {
        jY = 392 - Math.abs(Math.sin(p * Math.PI)) * 6;
      } else if (step === 1) {
        if (p < 0.38) {
          const pushT = easeInOutCubic(p / 0.38);
          jX = lerp(306, COL_HUND_X + 26, pushT);
          jY = 392 - Math.sin(pushT * Math.PI) * 140;
          jPose = 'strain';
          jRot = -8;
          jLegs = [-12, 48];
        } else {
          const carryT = easeInOutCubic((p - 0.38) / 0.52);
          jX = lerp(COL_HUND_X + 26, COL_HUND_X, carryT);
          jY = 392 - Math.sin(carryT * Math.PI) * 145;
          jPose = carryT < 0.85 ? 'strain' : 'happy';
          if (carryT < 0.9) jLegs = [-11, 48];
        }
      } else if (step === 2) {
        const hopT = clamp01(p);
        jX = lerp(COL_HUND_X, DOT_X, easeInOutCubic(hopT));
        jY = 392 - Math.abs(Math.sin(hopT * Math.PI * 2)) * 78;
        jPose = 'happy';
        if (Math.sin(hopT * Math.PI * 2) > 0.25) jLegs = [-11, 48];
      } else if (step === 3) {
        const hopT = clamp01(p);
        jX = lerp(DOT_X, COL_ONES_X, easeInOutCubic(hopT));
        jY = 392 - Math.sin(hopT * Math.PI) * 86;
        jPose = 'happy';
        if (hopT > 0.1 && hopT < 0.9) jLegs = [-11, 48];
      } else {
        jX = 308;
        jY = 376 - Math.abs(Math.sin(p * Math.PI * 3)) * 20;
      }

      return (
        <g>
          {renderDotRail(step >= 1)}
          {step >= 1 && renderDecPadlock(DOT_X, 92, 0.72, 0)}
          <g transform={`translate(${row1ShiftX}, 0)`}>
            {renderDigit(COL_ONES_X, ROW1_Y, '1', mainTxt, isChampion)}
            {renderDotMark(DOT_X, ROW1_Y, RED_WARN, isChampion)}
            {renderDigit(COL_TENTH_X, ROW1_Y, '4', mainTxt, isChampion)}
          </g>
          {showZeroBrick && renderZeroBrick(zeroBrickX, zeroBrickY, isChampion, 1, 'orange')}

          {renderOperatorCircle('+', ROW2_Y, isChampion)}
          {renderDigit(COL_ONES_X, ROW2_Y, '0', mainTxt, isChampion)}
          {renderDotMark(DOT_X, ROW2_Y, RED_WARN, isChampion)}
          {renderDigit(COL_TENTH_X, ROW2_Y, '2', mainTxt, isChampion)}
          {renderDigit(COL_HUND_X, ROW2_Y, '5', mainTxt, isChampion)}

          {renderHorizontalBar(48, 294, LINE_Y, isChampion)}

          {showAns1 && renderDigit(COL_ONES_X, ANS_Y, '1', ansTxt, isChampion)}
          {showAnsDot && renderDotMark(DOT_X, ANS_Y, isChampion ? GOLD_SUM : RED_WARN, isChampion)}
          {showAns6 && renderDigit(COL_TENTH_X, ANS_Y, '6', ansTxt, isChampion)}
          {showAns5 && renderDigit(COL_HUND_X, ANS_Y, '5', ansTxt, isChampion)}

          {step === 1 && renderImpactBurst(DOT_X, 98, seg(p, 0.34, 0.62), '찰칵!', '#B45309', 0.85)}
          {step === 1 && renderImpactBurst(COL_HUND_X, ROW1_Y - 14, seg(p, 0.76, 0.99), '쿵!', ORANGE, 0.94)}
          {step === 2 && renderImpactBurst(COL_HUND_X, ANS_Y - 16, seg(p, 0.18, 0.44), '탁!', EMERALD, 0.8)}
          {step === 2 && renderImpactBurst(COL_TENTH_X, ANS_Y - 16, seg(p, 0.5, 0.76), '탁!', EMERALD, 0.8)}
          {step === 2 && renderImpactBurst(DOT_X, ANS_Y - 16, seg(p, 0.76, 0.99), '콕!', RED_WARN, 0.88)}
          {step === 3 && renderImpactBurst(COL_ONES_X, ANS_Y - 16, seg(p, 0.28, 0.58), '쾅!', EMERALD, 0.92)}
          {isChampion && renderImpactBurst(DOT_X, ANS_Y - 20, seg(p, 0.18, 0.46), '쾅!', '#D97706', 0.95)}

          {renderJollaman(
            jX,
            jY,
            jRot,
            0.7,
            0.7,
            isChampion,
            jPose,
            step === 1 && p < 0.85,
            undefined,
            step === 1 && p >= 0.36 && p < 0.78 ? [0, -16] : undefined,
            jLegs,
            jLegs ? [-jLegs[0], jLegs[1]] : undefined,
            step === 0 ? '소수점 고정!' : undefined,
            {
              carryNode:
                step === 1 && p >= 0.38 && p < 0.78
                  ? renderMiniCard(0, 0, '0', '#FFEDD5', ORANGE, ORANGE, { width: 28, height: 24, fontSize: 13 })
                  : undefined,
            }
          )}
        </g>
      );
    }

    // -----------------------------------------------------------------------
    // 2. 1.4 + 0.25 함정 (0.39 ❌ → 1.65 ⭕)
    // -----------------------------------------------------------------------
    if (lessonId === 'decadd_right_align_trap') {
      const isBrokenTrap = step === 1 && p >= 0.52;
      const showTrapDigits = step === 0 || (step === 1 && p < 0.54);
      const showFixed = step >= 2;
      const slideT = step === 2 ? easeOutCubic(clamp01(p / 0.36)) : 1;
      const mis1X = lerp(COL_TENTH_X, COL_ONES_X, slideT);
      const misDotX = lerp(228, DOT_X, slideT);
      const mis4X = lerp(COL_HUND_X, COL_TENTH_X, slideT);
      const brickT = step === 2 ? clamp01((p - 0.36) / 0.34) : step >= 3 ? 1 : 0;
      const showZeroBrick = (step === 2 && p >= 0.36) || step >= 3;
      const zeroBrickY =
        step === 2 && p < 0.7
          ? lerp(346, ROW1_Y - 12, easeOutCubic(brickT)) - Math.sin(brickT * Math.PI) * 28
          : ROW1_Y - 12;
      const showCorrectAns = (step === 2 && p >= 0.65) || step >= 3;

      let jX = 92;
      let jY = 392;
      let jPose: JollamanPose = 'normal';
      let jLegs: [number, number] | undefined;

      if (step === 0) {
        jX = 92;
        jY = 392 - Math.abs(Math.sin(p * Math.PI)) * 6;
        jPose = 'panic';
      } else if (step === 1) {
        if (p < 0.16) {
          jX = 92;
          jY = 392 - Math.abs(Math.sin(p * Math.PI * 4)) * 8;
          jPose = 'panic';
        } else if (p < 0.34) {
          const leapT = easeOutCubic((p - 0.16) / 0.18);
          jX = lerp(92, 82, leapT);
          jY = lerp(392, 278, leapT);
          jPose = 'strain';
          jLegs = [-12, 48];
        } else if (p < 0.64) {
          jX = 82;
          jY = 278;
          jPose = 'strain';
          jLegs = [-12, 48];
        } else {
          const landT = easeOutCubic((p - 0.64) / 0.28);
          jX = lerp(82, 92, landT);
          jY = lerp(278, 392, landT);
          jPose = 'happy';
          if (landT < 0.9) jLegs = [-11, 48];
        }
      } else if (step === 2) {
        const moveT = clamp01(p / 0.78);
        jX = lerp(COL_ONES_X, COL_HUND_X, easeInOutCubic(moveT));
        jY = 392 - Math.abs(Math.sin(moveT * Math.PI * 2)) * 95;
        jPose = p < 0.55 ? 'strain' : 'happy';
        if (Math.sin(moveT * Math.PI * 2) > 0.2) jLegs = [-11, 48];
      } else {
        jX = 308;
        jY = 376 - Math.abs(Math.sin(p * Math.PI * 3)) * 20;
      }

      return (
        <g>
          {renderDotRail(step >= 2)}
          {step >= 2 && renderDecPadlock(DOT_X, 92, 0.72, 0)}

          {showTrapDigits && (
            <g>
              {renderDigit(COL_TENTH_X, ROW1_Y, '1', mainTxt, isChampion)}
              {renderDotMark(228, ROW1_Y, RED_WARN, isChampion)}
              {renderDigit(COL_HUND_X, ROW1_Y, '4', mainTxt, isChampion)}
              {renderOperatorCircle('+', ROW2_Y, isChampion)}
              {renderDigit(COL_ONES_X, ROW2_Y, '0', mainTxt, isChampion)}
              {renderDotMark(DOT_X, ROW2_Y, RED_WARN, isChampion)}
              {renderDigit(COL_TENTH_X, ROW2_Y, '2', mainTxt, isChampion)}
              {renderDigit(COL_HUND_X, ROW2_Y, '5', mainTxt, isChampion)}
              {renderHorizontalBar(48, 294, LINE_Y, isChampion)}

              {step === 1 && (() => {
                const trapFling = seg(p, 0.52, 0.94);
                return (
                  <g
                    transform={`translate(${trapFling * 135}, ${-trapFling * 58 + trapFling * trapFling * 130}) rotate(${trapFling * 320}, 196, 290)`}
                    opacity={clamp01(1 - trapFling * 0.95)}
                  >
                    {renderDigit(COL_ONES_X, ANS_Y, '0', RED_WARN, false)}
                    {renderDotMark(DOT_X, ANS_Y, RED_WARN, false)}
                    {renderDigit(COL_TENTH_X, ANS_Y, '3', RED_WARN, false)}
                    {renderDigit(COL_HUND_X, ANS_Y, '9', RED_WARN, false)}
                    {!isBrokenTrap && (
                      <rect x="108" y="264" width="174" height="52" rx="8" fill="none" stroke={RED_WARN} strokeWidth="2.8" strokeDasharray="5 3" />
                    )}
                  </g>
                );
              })()}
            </g>
          )}

          {step === 1 && renderBonkFist(82, 286, 196, 290, p, 0.34, 0.64)}
          {step === 1 && renderShatterShards(196, 290, p, 0.50, 0.90)}
          {step === 1 && renderImpactBurst(196, 272, seg(p, 0.24, 0.5), '땡!', RED_WARN, 0.94)}
          {step === 1 && renderImpactBurst(196, 280, seg(p, 0.46, 0.74), '빡!', RED_WARN, 1.04)}
          {step === 2 && renderImpactBurst(DOT_X, 98, seg(p, 0.34, 0.62), '찰칵!', '#B45309', 0.88)}
          {step === 2 && renderImpactBurst(COL_HUND_X, ROW1_Y - 14, seg(p, 0.68, 0.94), '쿵!', ORANGE, 0.94)}
          {isChampion && renderImpactBurst(DOT_X, ANS_Y - 20, seg(p, 0.18, 0.46), '쾅!', '#D97706', 0.95)}

          {showFixed && (
            <g>
              {renderDigit(mis1X, ROW1_Y, '1', mainTxt, isChampion)}
              {renderDotMark(misDotX, ROW1_Y, RED_WARN, isChampion)}
              {renderDigit(mis4X, ROW1_Y, '4', mainTxt, isChampion)}
              {showZeroBrick && renderZeroBrick(COL_HUND_X, zeroBrickY, isChampion, 1, 'orange')}
              {renderOperatorCircle('+', ROW2_Y, isChampion)}
              {renderDigit(COL_ONES_X, ROW2_Y, '0', mainTxt, isChampion)}
              {renderDotMark(DOT_X, ROW2_Y, RED_WARN, isChampion)}
              {renderDigit(COL_TENTH_X, ROW2_Y, '2', mainTxt, isChampion)}
              {renderDigit(COL_HUND_X, ROW2_Y, '5', mainTxt, isChampion)}
              {renderHorizontalBar(48, 294, LINE_Y, isChampion)}

              {showCorrectAns && (
                <g>
                  {renderDigit(COL_ONES_X, ANS_Y, '1', ansTxt, isChampion)}
                  {renderDotMark(DOT_X, ANS_Y, isChampion ? GOLD_SUM : RED_WARN, isChampion)}
                  {renderDigit(COL_TENTH_X, ANS_Y, '6', ansTxt, isChampion)}
                  {renderDigit(COL_HUND_X, ANS_Y, '5', ansTxt, isChampion)}
                </g>
              )}
            </g>
          )}

          {renderJollaman(
            jX,
            jY,
            0,
            0.7,
            0.7,
            isChampion,
            jPose,
            step === 1 && p < 0.64,
            undefined,
            undefined,
            jLegs,
            jLegs ? [-jLegs[0], jLegs[1]] : undefined,
            undefined,
            {
              carryNode:
                step === 2 && p >= 0.36 && p < 0.72
                  ? renderMiniCard(0, 0, '0', '#FFEDD5', ORANGE, ORANGE, { width: 28, height: 24, fontSize: 13 })
                  : undefined,
              bonkHammer:
                step === 1 && p >= 0.28 && p < 0.62
                  ? { swing: Math.sin(seg(p, 0.28, 0.6) * Math.PI) }
                  : undefined,
            }
          )}
        </g>
      );
    }

    // -----------------------------------------------------------------------
    // 2B. 0.24 + 0.35 = 0.59 (소수 첫째·둘째 자리 덧셈 기본 — 1-2-6-05 바이블)
    // -----------------------------------------------------------------------
    if (lessonId === 'decadd_024_p_035') {
      const showAns9 = (step === 2 && p >= 0.2) || step >= 3;
      const showAns5 = (step === 2 && p >= 0.55) || step >= 3;
      const showAnsDot = (step === 2 && p >= 0.8) || step >= 3;
      const showAns0 = (step === 3 && p >= 0.28) || step >= 4;

      let jX = 308;
      let jY = 392;
      let jPose: JollamanPose = 'normal';
      let jLegs: [number, number] | undefined;

      if (step === 0) {
        jY = 392 - Math.abs(Math.sin(p * Math.PI)) * 5;
      } else if (step === 1) {
        const leapT = easeInOutCubic(p);
        jX = lerp(308, DOT_X + 24, Math.sin(leapT * Math.PI));
        jY = 392 - Math.sin(leapT * Math.PI) * 180;
        jPose = leapT < 0.7 ? 'strain' : 'happy';
        if (leapT > 0.08 && leapT < 0.92) jLegs = [-12, 48];
      } else if (step === 2) {
        jX = lerp(COL_HUND_X, DOT_X, easeInOutCubic(p));
        jY = 392 - Math.abs(Math.sin(p * Math.PI * 2)) * 80;
        jPose = 'happy';
        if (Math.sin(p * Math.PI * 2) > 0.2) jLegs = [-11, 48];
      } else if (step === 3) {
        jX = lerp(DOT_X, COL_ONES_X, easeInOutCubic(p));
        jY = 392 - Math.sin(p * Math.PI) * 84;
        jPose = 'happy';
        if (p > 0.1 && p < 0.9) jLegs = [-11, 48];
      } else {
        jX = 308;
        jY = 376 - Math.abs(Math.sin(p * Math.PI * 3)) * 20;
      }

      const lockY = step === 0 ? 416 : step === 1 && p < 0.5 ? lerp(416, 92, easeOutCubic(p / 0.5)) : 92;
      const lockX = step === 0 ? 248 : step === 1 && p < 0.5 ? lerp(248, DOT_X, easeOutCubic(p / 0.5)) : DOT_X;

      return (
        <g>
          {renderDotRail(step >= 1)}
          {renderDecPadlock(lockX, lockY, step === 0 ? 0.85 : 0.72, 0)}

          {renderDigit(COL_ONES_X, ROW1_Y, '0', mainTxt, isChampion)}
          {renderDotMark(DOT_X, ROW1_Y, RED_WARN, isChampion)}
          {renderDigit(COL_TENTH_X, ROW1_Y, '2', mainTxt, isChampion)}
          {renderDigit(COL_HUND_X, ROW1_Y, '4', mainTxt, isChampion)}

          {renderOperatorCircle('+', ROW2_Y, isChampion)}
          {renderDigit(COL_ONES_X, ROW2_Y, '0', mainTxt, isChampion)}
          {renderDotMark(DOT_X, ROW2_Y, RED_WARN, isChampion)}
          {renderDigit(COL_TENTH_X, ROW2_Y, '3', mainTxt, isChampion)}
          {renderDigit(COL_HUND_X, ROW2_Y, '5', mainTxt, isChampion)}

          {renderHorizontalBar(48, 294, LINE_Y, isChampion)}

          {showAns0 && renderDigit(COL_ONES_X, ANS_Y, '0', ansTxt, isChampion)}
          {showAnsDot && renderDotMark(DOT_X, ANS_Y, isChampion ? GOLD_SUM : RED_WARN, isChampion)}
          {showAns5 && renderDigit(COL_TENTH_X, ANS_Y, '5', ansTxt, isChampion)}
          {showAns9 && renderDigit(COL_HUND_X, ANS_Y, '9', ansTxt, isChampion)}

          {step === 1 && renderImpactBurst(DOT_X, 98, seg(p, 0.48, 0.78), '찰칵!', '#B45309', 0.9)}
          {step === 2 && renderImpactBurst(COL_HUND_X, ANS_Y - 16, seg(p, 0.2, 0.46), '탁!', EMERALD, 0.8)}
          {step === 2 && renderImpactBurst(COL_TENTH_X, ANS_Y - 16, seg(p, 0.55, 0.8), '탁!', EMERALD, 0.8)}
          {step === 2 && renderImpactBurst(DOT_X, ANS_Y - 16, seg(p, 0.8, 0.99), '콕!', RED_WARN, 0.86)}
          {step === 3 && renderImpactBurst(COL_ONES_X, ANS_Y - 16, seg(p, 0.28, 0.58), '쾅!', EMERALD, 0.92)}
          {isChampion && renderImpactBurst(DOT_X, ANS_Y - 20, seg(p, 0.18, 0.46), '쾅!', '#D97706', 0.95)}

          {renderJollaman(
            jX,
            jY,
            0,
            0.7,
            0.7,
            isChampion,
            jPose,
            false,
            undefined,
            undefined,
            jLegs,
            jLegs ? [-jLegs[0], jLegs[1]] : undefined,
            step === 0 ? '소수점 고정!' : undefined,
            {
              carryNode:
                step === 3 && p < 0.62
                  ? renderMiniCard(0, 0, '0.59', '#D1FAE5', EMERALD, EMERALD, { width: 42, height: 24, fontSize: 12.5 })
                  : undefined,
            }
          )}
        </g>
      );
    }

    // -----------------------------------------------------------------------
    // 3. 0.7 + 0.8 = 1.5 (소수점 넘어 받아올림)
    // -----------------------------------------------------------------------
    if (lessonId === 'decadd_07_p_08') {
      const carryArcT = step === 1 ? clamp01((p - 0.3) / 0.5) : step >= 2 ? 1 : 0;
      const carryX = lerp(COL_TENTH_X, COL_ONES_X, easeInOutCubic(carryArcT));
      const carryY = CARRY_Y + 40 * (1 - carryArcT) - Math.sin(carryArcT * Math.PI) * 28;
      const showCarry = (step === 1 && p >= 0.3) || step >= 2;
      const showAns5 = (step === 1 && p >= 0.2) || step >= 2;
      const showAnsDot = (step === 2 && p >= 0.25) || step >= 3;
      const showAns1 = (step === 2 && p >= 0.6) || step >= 3;

      let jX = 284;
      let jY = 392;
      let jPose: JollamanPose = 'normal';
      let jLegs: [number, number] | undefined;

      if (step === 0) {
        jY = 392 - Math.abs(Math.sin(p * Math.PI)) * 6;
      } else if (step === 1) {
        const arcT = easeInOutCubic(clamp01((p - 0.15) / 0.72));
        jX = lerp(COL_TENTH_X, COL_ONES_X, arcT);
        jY = 392 - Math.sin(arcT * Math.PI) * 148;
        jPose = arcT < 0.85 ? 'strain' : 'happy';
        if (arcT > 0.05 && arcT < 0.92) jLegs = [-12, 48];
      } else if (step === 2) {
        jX = lerp(COL_ONES_X, DOT_X, Math.sin(p * Math.PI));
        jY = 392 - Math.sin(p * Math.PI) * 82;
        jPose = 'happy';
        if (p > 0.1 && p < 0.9) jLegs = [-11, 48];
      } else {
        jX = 284;
        jY = 376 - Math.abs(Math.sin(p * Math.PI * 3)) * 20;
      }

      return (
        <g>
          {renderDotRail(true)}
          {renderDecPadlock(DOT_X, 92, 0.72, 0)}
          {showCarry && (
            <g>
              <path
                d={`M ${COL_TENTH_X} 138 Q ${DOT_X} 86 ${COL_ONES_X} ${CARRY_Y + 14}`}
                fill="none"
                stroke={isChampion ? GOLD_SUM : ORANGE}
                strokeWidth="2.4"
                strokeDasharray="4 3"
              />
              {renderCarryCircle(carryX, carryY, isChampion)}
            </g>
          )}

          {renderDigit(COL_ONES_X, ROW1_Y, '0', mainTxt, isChampion)}
          {renderDotMark(DOT_X, ROW1_Y, RED_WARN, isChampion)}
          {renderDigit(COL_TENTH_X, ROW1_Y, '7', mainTxt, isChampion)}

          {renderOperatorCircle('+', ROW2_Y, isChampion)}
          {renderDigit(COL_ONES_X, ROW2_Y, '0', mainTxt, isChampion)}
          {renderDotMark(DOT_X, ROW2_Y, RED_WARN, isChampion)}
          {renderDigit(COL_TENTH_X, ROW2_Y, '8', mainTxt, isChampion)}

          {renderHorizontalBar(48, 250, LINE_Y, isChampion)}

          {showAns1 && renderDigit(COL_ONES_X, ANS_Y, '1', ansTxt, isChampion)}
          {showAnsDot && renderDotMark(DOT_X, ANS_Y, isChampion ? GOLD_SUM : RED_WARN, isChampion)}
          {showAns5 && renderDigit(COL_TENTH_X, ANS_Y, '5', ansTxt, isChampion)}

          {step === 1 && renderImpactBurst(COL_ONES_X, CARRY_Y, seg(p, 0.3, 0.58), '점프!', ORANGE, 0.9)}
          {step === 2 && renderImpactBurst(DOT_X, ANS_Y - 16, seg(p, 0.25, 0.54), '콕!', RED_WARN, 0.88)}
          {step === 2 && renderImpactBurst(COL_ONES_X, ANS_Y - 16, seg(p, 0.6, 0.88), '쾅!', EMERALD, 0.94)}
          {isChampion && renderImpactBurst(DOT_X, ANS_Y - 20, seg(p, 0.18, 0.46), '쾅!', '#D97706', 0.95)}

          {renderJollaman(
            jX,
            jY,
            0,
            0.7,
            0.7,
            isChampion,
            jPose,
            step === 1 && p < 0.85,
            undefined,
            step === 1 ? [0, -14] : undefined,
            jLegs,
            jLegs ? [-jLegs[0], jLegs[1]] : undefined,
            step === 0 ? '10모으면 +1!' : undefined,
            {
              carryNode:
                step === 1 && p >= 0.22 && p < 0.78
                  ? renderMiniCard(0, 0, '+1', '#FEF08A', ORANGE, RED_WARN, { width: 32, height: 24, fontSize: 13 })
                  : undefined,
            }
          )}
        </g>
      );
    }

    // -----------------------------------------------------------------------
    // 4. 1.35 + 0.65 = 2.00 → 2 (끝자리 0 쓱싹 삭제)
    // -----------------------------------------------------------------------
    if (lessonId === 'decadd_135_p_065') {
      const showC1 = (step === 1 && p >= 0.35) || step >= 2;
      const showAns0b = (step === 1 && p >= 0.25) || step >= 2;
      const showC2 = (step === 2 && p >= 0.25) || step >= 3;
      const showAns0a = (step === 2 && p >= 0.2) || step >= 3;
      const showAnsDot = (step === 2 && p >= 0.48) || step >= 3;
      const showAns2 = (step === 2 && p >= 0.68) || step >= 3;
      const slashTrailing = (step === 3 && p >= 0.28) || step >= 4;
      const showClean2 = (step === 3 && p >= 0.58) || step >= 4;

      let jX = 308;
      let jY = 392;
      let jPose: JollamanPose = 'normal';
      let jLegs: [number, number] | undefined;

      if (step === 0) {
        jY = 392 - Math.abs(Math.sin(p * Math.PI)) * 6;
      } else if (step === 1) {
        const hopT = easeInOutCubic(p);
        jX = lerp(COL_HUND_X, COL_TENTH_X, hopT);
        jY = 392 - Math.sin(hopT * Math.PI) * 135;
        jPose = 'strain';
        if (hopT > 0.1 && hopT < 0.9) jLegs = [-12, 48];
      } else if (step === 2) {
        const hopT = easeInOutCubic(p);
        jX = lerp(COL_TENTH_X, COL_ONES_X, hopT);
        jY = 392 - Math.sin(hopT * Math.PI) * 135;
        jPose = 'strain';
        if (hopT > 0.1 && hopT < 0.9) jLegs = [-12, 48];
      } else if (step === 3) {
        const slashHop = easeInOutCubic(p);
        jX = lerp(COL_TENTH_X, COL_HUND_X, slashHop);
        jY = 392 - Math.sin(slashHop * Math.PI) * 112;
        jPose = 'happy';
        if (slashHop > 0.1 && slashHop < 0.9) jLegs = [-11, 48];
      } else {
        jX = 308;
        jY = 376 - Math.abs(Math.sin(p * Math.PI * 3)) * 20;
      }

      return (
        <g>
          {renderDotRail(true)}
          {renderDecPadlock(DOT_X, 92, 0.72, 0)}
          {showC1 && renderCarryCircle(COL_TENTH_X, CARRY_Y, isChampion)}
          {showC2 && renderCarryCircle(COL_ONES_X, CARRY_Y, isChampion)}

          {renderDigit(COL_ONES_X, ROW1_Y, '1', mainTxt, isChampion)}
          {renderDotMark(DOT_X, ROW1_Y, RED_WARN, isChampion)}
          {renderDigit(COL_TENTH_X, ROW1_Y, '3', mainTxt, isChampion)}
          {renderDigit(COL_HUND_X, ROW1_Y, '5', mainTxt, isChampion)}

          {renderOperatorCircle('+', ROW2_Y, isChampion)}
          {renderDigit(COL_ONES_X, ROW2_Y, '0', mainTxt, isChampion)}
          {renderDotMark(DOT_X, ROW2_Y, RED_WARN, isChampion)}
          {renderDigit(COL_TENTH_X, ROW2_Y, '6', mainTxt, isChampion)}
          {renderDigit(COL_HUND_X, ROW2_Y, '5', mainTxt, isChampion)}

          {renderHorizontalBar(48, 294, LINE_Y, isChampion)}

          {showAns2 && renderDigit(COL_ONES_X, ANS_Y, '2', ansTxt, isChampion)}
          {showAnsDot && (
            <g opacity={slashTrailing ? 0.35 : 1}>
              {renderDotMark(DOT_X, ANS_Y, isChampion ? GOLD_SUM : RED_WARN, isChampion)}
            </g>
          )}
          {showAns0a && (() => {
            const zFling1 = step === 3 ? seg(p, 0.46, 0.94) : step >= 4 ? 1 : 0;
            return zFling1 < 0.98 ? (
              <g
                transform={`translate(${zFling1 * 90}, ${-zFling1 * 62 + zFling1 * zFling1 * 135}) rotate(${zFling1 * 340}, ${COL_TENTH_X}, ${ANS_Y - 14})`}
                opacity={clamp01(1 - zFling1 * 0.92)}
              >
                {renderDigit(COL_TENTH_X, ANS_Y, '0', mainTxt, isChampion, 42, slashTrailing && zFling1 < 0.4)}
              </g>
            ) : null;
          })()}
          {showAns0b && (() => {
            const zFling2 = step === 3 ? seg(p, 0.5, 0.96) : step >= 4 ? 1 : 0;
            return zFling2 < 0.98 ? (
              <g
                transform={`translate(${zFling2 * 110}, ${-zFling2 * 56 + zFling2 * zFling2 * 135}) rotate(${-zFling2 * 360}, ${COL_HUND_X}, ${ANS_Y - 14})`}
                opacity={clamp01(1 - zFling2 * 0.92)}
              >
                {renderDigit(COL_HUND_X, ANS_Y, '0', mainTxt, isChampion, 42, slashTrailing && zFling2 < 0.4)}
              </g>
            ) : null;
          })()}

          {showClean2 && (
            <g transform="translate(226, 292)">
              <rect x="-46" y="-22" width="92" height="36" rx="8" fill="#ECFDF5" stroke={EMERALD} strokeWidth="2.4" />
              <text x="0" y="3" textAnchor="middle" className="font-game" fontSize="15.5" fill={EMERALD}>
                → 딱 2!
              </text>
            </g>
          )}

          {step === 1 && renderImpactBurst(COL_TENTH_X, CARRY_Y, seg(p, 0.35, 0.64), '점프!', ORANGE, 0.88)}
          {step === 2 && renderImpactBurst(COL_ONES_X, CARRY_Y, seg(p, 0.25, 0.54), '점프!', ORANGE, 0.88)}
          {step === 2 && renderImpactBurst(COL_ONES_X, ANS_Y - 16, seg(p, 0.68, 0.94), '쾅!', EMERALD, 0.92)}
          {step === 3 && renderImpactBurst(COL_TENTH_X + 26, ANS_Y - 16, seg(p, 0.28, 0.6), '싹뚝!', RED_WARN, 0.98)}
          {isChampion && renderImpactBurst(COL_ONES_X + 20, ANS_Y - 20, seg(p, 0.18, 0.46), '쾅!', '#D97706', 0.95)}

          {renderJollaman(
            jX,
            jY,
            0,
            0.7,
            0.7,
            isChampion,
            jPose,
            (step === 1 || step === 2) && p < 0.85,
            undefined,
            step === 3 && p < 0.6 ? [22, -4] : undefined,
            jLegs,
            jLegs ? [-jLegs[0], jLegs[1]] : undefined,
            undefined,
            {
              carryNode:
                (step === 1 || step === 2) && p >= 0.18 && p < 0.72
                  ? renderMiniCard(0, 0, '+1', '#FEF08A', ORANGE, RED_WARN, { width: 32, height: 24, fontSize: 13 })
                  : undefined,
            }
          )}
        </g>
      );
    }

    // -----------------------------------------------------------------------
    // 5. 2.4 + 1.37 = 3.77 (자릿수 다를 때 0 소환)
    // -----------------------------------------------------------------------
    if (lessonId === 'decadd_24_p_137') {
      const showZeroBrick = step >= 1;
      const liftT = step === 1 ? clamp01(p / 0.52) : 1;
      const zeroBrickX = step === 1 && p < 0.52 ? lerp(306, COL_HUND_X, easeOutCubic(liftT)) : COL_HUND_X;
      const zeroBrickY =
        step === 1 && p < 0.52
          ? lerp(352, ROW1_Y - 12, easeOutCubic(liftT)) - Math.sin(liftT * Math.PI) * 32
          : ROW1_Y - 12;
      const showAns7b = (step === 2 && p >= 0.15) || step >= 3;
      const showAns7a = (step === 2 && p >= 0.55) || step >= 3;
      const showAnsDot = (step === 2 && p >= 0.8) || step >= 3;
      const showAns3 = (step === 3 && p >= 0.25) || step >= 4;

      let jX = 308;
      let jY = 392;
      let jPose: JollamanPose = 'normal';
      let jLegs: [number, number] | undefined;

      if (step === 0) {
        jY = 392 - Math.abs(Math.sin(p * Math.PI)) * 6;
      } else if (step === 1) {
        const carryT = easeInOutCubic(clamp01(p / 0.72));
        jX = lerp(306, COL_HUND_X, carryT);
        jY = 392 - Math.sin(carryT * Math.PI) * 145;
        jPose = carryT < 0.8 ? 'strain' : 'happy';
        if (carryT > 0.05 && carryT < 0.9) jLegs = [-12, 48];
      } else if (step === 2) {
        jX = lerp(COL_HUND_X, DOT_X, easeInOutCubic(p));
        jY = 392 - Math.abs(Math.sin(p * Math.PI * 2)) * 82;
        jPose = 'happy';
        if (Math.sin(p * Math.PI * 2) > 0.25) jLegs = [-11, 48];
      } else if (step === 3) {
        jX = lerp(DOT_X, COL_ONES_X, easeInOutCubic(p));
        jY = 392 - Math.sin(p * Math.PI) * 86;
        jPose = 'happy';
        if (p > 0.1 && p < 0.9) jLegs = [-11, 48];
      } else {
        jX = 308;
        jY = 376 - Math.abs(Math.sin(p * Math.PI * 3)) * 20;
      }

      return (
        <g>
          {renderDotRail(true)}
          {renderDecPadlock(DOT_X, 92, 0.72, 0)}
          {renderDigit(COL_ONES_X, ROW1_Y, '2', mainTxt, isChampion)}
          {renderDotMark(DOT_X, ROW1_Y, RED_WARN, isChampion)}
          {renderDigit(COL_TENTH_X, ROW1_Y, '4', mainTxt, isChampion)}

          {step === 0 && (
            <rect
              x={COL_HUND_X - 17}
              y={ROW1_Y - 29}
              width="34"
              height="34"
              rx="6"
              fill="rgba(234,88,12,0.12)"
              stroke={ORANGE}
              strokeWidth="2.2"
              strokeDasharray="4 3"
            />
          )}
          {showZeroBrick && renderZeroBrick(zeroBrickX, zeroBrickY, isChampion, 1, 'orange')}

          {renderOperatorCircle('+', ROW2_Y, isChampion)}
          {renderDigit(COL_ONES_X, ROW2_Y, '1', mainTxt, isChampion)}
          {renderDotMark(DOT_X, ROW2_Y, RED_WARN, isChampion)}
          {renderDigit(COL_TENTH_X, ROW2_Y, '3', mainTxt, isChampion)}
          {renderDigit(COL_HUND_X, ROW2_Y, '7', mainTxt, isChampion)}

          {renderHorizontalBar(48, 294, LINE_Y, isChampion)}

          {showAns3 && renderDigit(COL_ONES_X, ANS_Y, '3', ansTxt, isChampion)}
          {showAnsDot && renderDotMark(DOT_X, ANS_Y, isChampion ? GOLD_SUM : RED_WARN, isChampion)}
          {showAns7a && renderDigit(COL_TENTH_X, ANS_Y, '7', ansTxt, isChampion)}
          {showAns7b && renderDigit(COL_HUND_X, ANS_Y, '7', ansTxt, isChampion)}

          {step === 1 && renderImpactBurst(COL_HUND_X, ROW1_Y - 14, seg(p, 0.5, 0.78), '쿵!', ORANGE, 0.94)}
          {step === 2 && renderImpactBurst(COL_HUND_X, ANS_Y - 16, seg(p, 0.15, 0.42), '탁!', EMERALD, 0.82)}
          {step === 2 && renderImpactBurst(DOT_X, ANS_Y - 16, seg(p, 0.8, 0.99), '콕!', RED_WARN, 0.88)}
          {step === 3 && renderImpactBurst(COL_ONES_X, ANS_Y - 16, seg(p, 0.25, 0.56), '쾅!', EMERALD, 0.92)}
          {isChampion && renderImpactBurst(DOT_X, ANS_Y - 20, seg(p, 0.18, 0.46), '쾅!', '#D97706', 0.95)}

          {renderJollaman(
            jX,
            jY,
            0,
            0.7,
            0.7,
            isChampion,
            jPose,
            step === 1 && p < 0.72,
            undefined,
            step === 1 && p < 0.55 ? [0, -16] : undefined,
            jLegs,
            jLegs ? [-jLegs[0], jLegs[1]] : undefined,
            undefined,
            {
              carryNode:
                step === 1 && p < 0.56
                  ? renderMiniCard(0, 0, '0', '#FFEDD5', ORANGE, ORANGE, { width: 28, height: 24, fontSize: 13 })
                  : undefined,
            }
          )}
        </g>
      );
    }

    // -----------------------------------------------------------------------
    // 6. 1.5 - 0.8 = 0.7 (1-2-6-08 바이블: 8-5=3 꿀밤 → 10 빌려 → 파랑↓2 → 빨강↑+5 → 0.7)
    // -----------------------------------------------------------------------
    if (lessonId === 'decadd_15_m_08') {
      const showTrapWrong = step === 1 && p >= 0.06 && p < 0.58;
      const tensSlashed = (step === 2 && p >= 0.42) || step >= 3;
      const showBorrowTen = (step === 2 && p >= 0.54) || step >= 3;
      const tenSlideT = step === 2 ? easeInOutCubic(clamp01((p - 0.54) / 0.28)) : 1;
      const tenX = lerp(COL_ONES_X, COL_TENTH_X, tenSlideT);
      const tenY = lerp(124, BORROW_Y, tenSlideT) - Math.sin(tenSlideT * Math.PI) * 14;

      const blueDrawT = step === 3 ? clamp01((p - 0.06) / 0.28) : step === 4 ? 1 : 0;
      const showMinusBadge = (step === 3 && p >= 0.24) || step === 4;
      const showMidTwo = (step === 3 && p >= 0.36) || step === 4;
      const midPopT = step === 3 ? easeOutCubic(clamp01((p - 0.36) / 0.14)) : 1;
      const redDrawT = step === 3 ? clamp01((p - 0.6) / 0.26) : step === 4 ? 1 : 0;
      const showPlusBadge = (step === 3 && p >= 0.78) || step === 4;

      const blinkAddGroup = step === 4 && p < 0.45;
      const showAns7 = (step === 4 && p >= 0.22) || false;
      const showAnsDot = step === 4 && p >= 0.42;
      const showZeroAns = step === 4 && p >= 0.56;

      let jX = 292;
      let jY = 390;
      let jPose: JollamanPose = 'normal';
      let jLegs: [number, number] | undefined;
      let signLabel: string | undefined;

      if (step === 0) {
        jY = 390 - Math.abs(Math.sin(p * Math.PI)) * 5;
      } else if (step === 1) {
        jPose = p < 0.6 ? 'panic' : 'happy';
        if (p >= 0.64) signLabel = '못 빼면 10 빌려!';
      } else if (step === 2) {
        if (p < 0.44) {
          const hopT = easeOutCubic(p / 0.44);
          jX = lerp(292, COL_ONES_X - 36, hopT);
          jY = lerp(390, 178, hopT) - Math.sin(hopT * Math.PI) * 20;
          jPose = 'strain';
          jLegs = [-12, 48];
        } else {
          const backT = easeInOutCubic((p - 0.44) / 0.56);
          jX = lerp(COL_ONES_X - 36, 292, backT);
          jY = lerp(178, 390, backT);
          jPose = 'happy';
        }
      } else if (step === 3) {
        jY = 390;
      } else {
        jY = 378 - Math.abs(Math.sin(p * Math.PI * 3)) * 18;
      }

      return (
        <g>
          {renderDotRail(true)}
          {renderDecPadlock(DOT_X, BORROW_Y - 22, 0.85, 0)}

          {tensSlashed && (
            <text
              x={COL_ONES_X}
              y={BORROW_Y + 4}
              textAnchor="middle"
              className="font-mono-num font-bold"
              fontSize="19"
              fill={isChampion ? '#94A3B8' : RED_WARN}
              stroke={isChampion ? INK : '#FFFFFF'}
              strokeWidth="3.5"
              paintOrder="stroke"
            >
              0
            </text>
          )}
          {showBorrowTen && renderYellowTenPill(tenX, tenY, isChampion)}

          {renderDigit(COL_ONES_X, ROW1_Y, '1', tensSlashed ? '#94A3B8' : mainTxt, isChampion, 42, tensSlashed)}
          {renderDotMark(DOT_X, ROW1_Y, RED_WARN, isChampion)}
          {renderDigit(COL_TENTH_X, ROW1_Y, '5', mainTxt, isChampion, 42)}

          {renderOperatorCircle('−', ROW2_Y, isChampion)}
          {renderDigit(COL_ONES_X, ROW2_Y, '0', mainTxt, isChampion)}
          {renderDotMark(DOT_X, ROW2_Y, RED_WARN, isChampion)}
          {renderDigit(COL_TENTH_X, ROW2_Y, '8', mainTxt, isChampion)}

          {renderHorizontalBar(48, 250, LINE_Y, isChampion)}

          {renderBibleBorrowArrows({
            colX: COL_TENTH_X,
            tenY: BORROW_Y,
            topY: ROW1_Y,
            botY: ROW2_Y,
            midVal: '2',
            blueDrawT,
            showMinusBadge,
            showMidVal: showMidTwo,
            midPopT,
            redDrawT,
            showPlusBadge,
            blinkAddGroup,
            blinkOn,
            isChampion,
          })}

          {(showTrapWrong || (step === 1 && p >= 0.58 && p < 0.92)) && (() => {
            const trapFling = step === 1 ? seg(p, 0.5, 0.9) : 0;
            return (
              <g
                transform={`translate(${-trapFling * 135}, ${-trapFling * 60 + trapFling * trapFling * 130}) rotate(${-trapFling * 330}, 166, 290)`}
                opacity={clamp01(1 - trapFling * 0.95)}
              >
                {renderDigit(COL_ONES_X, ANS_Y, '0', RED_WARN, false)}
                {renderDotMark(DOT_X, ANS_Y, RED_WARN, false)}
                {renderDigit(COL_TENTH_X, ANS_Y, '3', RED_WARN, false)}
                {trapFling < 0.1 && (
                  <rect x="108" y="264" width="116" height="52" rx="8" fill="none" stroke={RED_WARN} strokeWidth="2.8" strokeDasharray="5 3" />
                )}
              </g>
            );
          })()}
          {step === 1 && renderBonkFist(282, 378, 178, 290, p, 0.34, 0.6)}
          {step === 1 && renderShatterShards(178, 290, p, 0.48, 0.88)}
          {step === 1 && renderImpactBurst(178, 270, seg(p, 0.22, 0.48), '땡!', RED_WARN, 0.94)}
          {step === 1 && renderImpactBurst(178, 280, seg(p, 0.44, 0.72), '빡!', RED_WARN, 1.04)}
          {step === 2 && renderImpactBurst(COL_TENTH_X, BORROW_Y, seg(p, 0.54, 0.82), '쏙!', '#B45309', 0.9)}
          {step === 3 && renderImpactBurst(COL_TENTH_X + 46, (ROW1_Y + ROW2_Y) * 0.5, seg(p, 0.36, 0.64), '탁!', BLUE_P, 0.88)}
          {isChampion && renderImpactBurst(DOT_X, ANS_Y - 20, seg(p, 0.18, 0.46), '쾅!', '#D97706', 0.95)}

          {showZeroAns && renderZeroBrick(COL_ONES_X, ANS_Y - 12, isChampion, 1, 'emerald')}
          {showAnsDot && renderDotMark(DOT_X, ANS_Y, isChampion ? GOLD_SUM : RED_WARN, isChampion)}
          {showAns7 && renderDigit(COL_TENTH_X, ANS_Y, '7', ansTxt, isChampion)}

          {renderJollaman(
            jX,
            jY,
            0,
            0.7,
            0.7,
            isChampion,
            jPose,
            step === 1 && p < 0.6,
            undefined,
            undefined,
            jLegs,
            jLegs ? [-jLegs[0], jLegs[1]] : undefined,
            signLabel,
            {
              carryNode:
                step === 2 && p >= 0.44 && p < 0.88
                  ? renderMiniCard(0, 0, '10', '#FEF08A', '#D97706', '#B45309', { width: 34, height: 24, fontSize: 13 })
                  : undefined,
              bonkHammer:
                step === 1 && p >= 0.28 && p < 0.6
                  ? { swing: Math.sin(seg(p, 0.28, 0.58) * Math.PI) }
                  : undefined,
            }
          )}
        </g>
      );
    }

    // -----------------------------------------------------------------------
    // 7 & 8. 3.2 - 1.45 = 1.75 (1-2-6-08 바이블: 0 채우기 + 연쇄 받아내림 파랑↓ 빨강↑)
    // -----------------------------------------------------------------------
    if (lessonId === 'decadd_32_m_145' || lessonId === 'decadd_drop_digit_trap') {
      const showTrapDigits = step === 1 && p >= 0.06 && p < 0.58;
      const showZeroBrick = (step === 1 && p >= 0.7) || step >= 2;
      const brickLiftT = step === 1 ? easeOutCubic(clamp01((p - 0.7) / 0.22)) : 1;
      const zeroBrickY =
        step === 1 && p < 0.92
          ? lerp(346, ROW1_Y - 12, brickLiftT) - Math.sin(brickLiftT * Math.PI) * 26
          : ROW1_Y - 12;

      const b1Slashed = (step === 2 && p >= 0.14) || step >= 3;
      const b1TenShow = (step === 2 && p >= 0.2) || step === 3;
      const b1BlueT = step === 2 ? clamp01((p - 0.28) / 0.24) : 0;
      const b1Minus = step === 2 && p >= 0.42;
      const b1MidShow = step === 2 && p >= 0.52;
      const b1RedT = step === 2 ? clamp01((p - 0.64) / 0.2) : 0;
      const b1Plus = step === 2 && p >= 0.76;
      const showAns5 = (step === 2 && p >= 0.86) || step >= 3;

      const b2Slashed = (step === 3 && p >= 0.14) || step === 4;
      const b2TenShow = (step === 3 && p >= 0.2) || step === 4;
      const b2BlueT = step === 3 ? clamp01((p - 0.26) / 0.24) : step === 4 ? 1 : 0;
      const b2Minus = (step === 3 && p >= 0.4) || step === 4;
      const b2MidShow = (step === 3 && p >= 0.48) || step === 4;
      const b2RedT = step === 3 ? clamp01((p - 0.62) / 0.22) : step === 4 ? 1 : 0;
      const b2Plus = (step === 3 && p >= 0.76) || step === 4;

      const blinkAddGroup = step === 4 && p < 0.42;
      const showAns7 = (step === 3 && p >= 0.86) || step === 4;
      const showAnsDot = (step === 3 && p >= 0.9) || step === 4;
      const showAns1 = (step === 3 && p >= 0.94) || step === 4;

      let jX = 312;
      let jY = 392;
      let jPose: JollamanPose = 'normal';
      let jLegs: [number, number] | undefined;
      let signLabel: string | undefined;

      if (step === 0) {
        jY = 392 - Math.abs(Math.sin(p * Math.PI)) * 5;
      } else if (step === 1) {
        jPose = p < 0.6 ? 'panic' : 'happy';
        if (p >= 0.64) signLabel = '0 채워 10 빌려!';
      } else if (step === 2) {
        if (p < 0.24) {
          const hopT = easeOutCubic(p / 0.24);
          jX = lerp(312, COL_TENTH_X, hopT);
          jY = lerp(392, 178, hopT) - Math.sin(hopT * Math.PI) * 18;
          jPose = 'strain';
          jLegs = [-12, 48];
        } else {
          const backT = easeInOutCubic((p - 0.24) / 0.4);
          jX = lerp(COL_TENTH_X, 312, backT);
          jY = lerp(178, 392, backT);
          jPose = 'happy';
        }
      } else if (step === 3) {
        if (p < 0.24) {
          const hopT = easeOutCubic(p / 0.24);
          jX = lerp(312, COL_ONES_X, hopT);
          jY = lerp(392, 178, hopT) - Math.sin(hopT * Math.PI) * 18;
          jPose = 'strain';
          jLegs = [-12, 48];
        } else {
          const backT = easeInOutCubic((p - 0.24) / 0.4);
          jX = lerp(COL_ONES_X, 312, backT);
          jY = lerp(178, 392, backT);
          jPose = 'happy';
        }
      } else {
        jY = 378 - Math.abs(Math.sin(p * Math.PI * 3)) * 18;
      }

      return (
        <g>
          {renderDotRail(true)}
          {renderDecPadlock(DOT_X, BORROW_Y - 22, 0.85, 0)}

          {/* Borrow Indicators */}
          {b2Slashed && (
            <text x={COL_ONES_X} y={BORROW_Y + 4} textAnchor="middle" className="font-mono-num font-bold" fontSize="19" fill={isChampion ? '#93C5FD' : RED_WARN} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="3.5" paintOrder="stroke">
              2
            </text>
          )}
          {b1Slashed && (
            <text
              x={COL_TENTH_X}
              y={b2TenShow ? BORROW_Y - 24 : BORROW_Y + 4}
              textAnchor="middle"
              className="font-mono-num font-bold"
              fontSize="18"
              fill={isChampion ? '#FCA5A5' : RED_WARN}
              stroke={isChampion ? INK : '#FFFFFF'}
              strokeWidth="3.2"
              paintOrder="stroke"
            >
              1
            </text>
          )}
          {b1TenShow && step === 2 && renderYellowTenPill(COL_HUND_X, BORROW_Y, isChampion)}
          {b2TenShow && renderYellowTenPill(COL_TENTH_X, BORROW_Y, isChampion)}

          {renderDigit(COL_ONES_X, ROW1_Y, '3', b2Slashed ? '#94A3B8' : mainTxt, isChampion, 42, b2Slashed)}
          {renderDotMark(DOT_X, ROW1_Y, RED_WARN, isChampion)}
          {renderDigit(COL_TENTH_X, ROW1_Y, '2', b1Slashed ? '#94A3B8' : mainTxt, isChampion, 42, b1Slashed)}

          {!showZeroBrick && (
            <rect
              x={COL_HUND_X - 17}
              y={ROW1_Y - 29}
              width="34"
              height="34"
              rx="6"
              fill="rgba(234,88,12,0.12)"
              stroke={ORANGE}
              strokeWidth="2.2"
              strokeDasharray="4 3"
            />
          )}
          {showZeroBrick && renderZeroBrick(COL_HUND_X, zeroBrickY, isChampion, 1, 'orange')}

          {renderOperatorCircle('−', ROW2_Y, isChampion)}
          {renderDigit(COL_ONES_X, ROW2_Y, '1', mainTxt, isChampion)}
          {renderDotMark(DOT_X, ROW2_Y, RED_WARN, isChampion)}
          {renderDigit(COL_TENTH_X, ROW2_Y, '4', mainTxt, isChampion)}
          {renderDigit(COL_HUND_X, ROW2_Y, '5', mainTxt, isChampion)}
          {renderHorizontalBar(48, 294, LINE_Y, isChampion)}

          {/* Step 2: .01 Bible Borrow Arrows (10 - 5 = 5, + 0) */}
          {step === 2 &&
            renderBibleBorrowArrows({
              colX: COL_HUND_X,
              tenY: BORROW_Y,
              topY: ROW1_Y,
              botY: ROW2_Y,
              midVal: '5',
              blueDrawT: b1BlueT,
              showMinusBadge: b1Minus,
              showMidVal: b1MidShow,
              midPopT: 1,
              redDrawT: b1RedT,
              showPlusBadge: b1Plus,
              blinkAddGroup: false,
              blinkOn,
              isChampion,
            })}

          {/* Step 3 & 4: .1 Bible Borrow Arrows (10 - 4 = 6, + 1 = 7) */}
          {step >= 3 &&
            renderBibleBorrowArrows({
              colX: COL_TENTH_X,
              tenY: BORROW_Y,
              topY: ROW1_Y,
              botY: ROW2_Y,
              midVal: '6',
              blueDrawT: b2BlueT,
              showMinusBadge: b2Minus,
              showMidVal: b2MidShow,
              midPopT: 1,
              redDrawT: b2RedT,
              showPlusBadge: b2Plus,
              blinkAddGroup,
              blinkOn,
              isChampion,
            })}

          {(showTrapDigits || (step === 1 && p >= 0.58 && p < 0.92)) && (() => {
            const trapFling = step === 1 ? seg(p, 0.5, 0.9) : 0;
            return (
              <g
                transform={`translate(${-trapFling * 140}, ${-trapFling * 60 + trapFling * trapFling * 130}) rotate(${-trapFling * 330}, 196, 290)`}
                opacity={clamp01(1 - trapFling * 0.95)}
              >
                {renderDigit(COL_ONES_X, ANS_Y, '1', RED_WARN, false)}
                {renderDotMark(DOT_X, ANS_Y, RED_WARN, false)}
                {renderDigit(COL_TENTH_X, ANS_Y, '8', RED_WARN, false)}
                {renderDigit(COL_HUND_X, ANS_Y, '5', RED_WARN, false)}
                {trapFling < 0.1 && (
                  <rect x="108" y="264" width="174" height="52" rx="8" fill="none" stroke={RED_WARN} strokeWidth="2.8" strokeDasharray="5 3" />
                )}
              </g>
            );
          })()}
          {step === 1 && renderBonkFist(302, 378, 196, 290, p, 0.34, 0.6)}
          {step === 1 && renderShatterShards(196, 290, p, 0.48, 0.88)}
          {step === 1 && renderImpactBurst(196, 270, seg(p, 0.22, 0.48), '땡!', RED_WARN, 0.94)}
          {step === 1 && renderImpactBurst(196, 280, seg(p, 0.44, 0.72), '빡!', RED_WARN, 1.04)}
          {step === 1 && renderImpactBurst(COL_HUND_X, ROW1_Y - 14, seg(p, 0.74, 0.99), '쿵!', ORANGE, 0.92)}
          {step === 2 && renderImpactBurst(COL_HUND_X, BORROW_Y, seg(p, 0.2, 0.48), '쏙!', '#B45309', 0.9)}
          {step === 3 && renderImpactBurst(COL_TENTH_X, BORROW_Y, seg(p, 0.2, 0.48), '쏙!', '#B45309', 0.9)}
          {isChampion && renderImpactBurst(DOT_X, ANS_Y - 20, seg(p, 0.18, 0.46), '쾅!', '#D97706', 0.95)}

          {showAns1 && renderDigit(COL_ONES_X, ANS_Y, '1', ansTxt, isChampion)}
          {showAnsDot && renderDotMark(DOT_X, ANS_Y, isChampion ? GOLD_SUM : RED_WARN, isChampion)}
          {showAns7 && renderDigit(COL_TENTH_X, ANS_Y, '7', ansTxt, isChampion)}
          {showAns5 && renderDigit(COL_HUND_X, ANS_Y, '5', ansTxt, isChampion)}

          {renderJollaman(
            jX,
            jY,
            0,
            0.7,
            0.7,
            isChampion,
            jPose,
            step === 1 && p < 0.6,
            undefined,
            undefined,
            jLegs,
            jLegs ? [-jLegs[0], jLegs[1]] : undefined,
            signLabel,
            {
              carryNode:
                (step === 2 || step === 3) && p >= 0.08 && p < 0.56
                  ? renderMiniCard(0, 0, '10', '#FEF08A', '#D97706', '#B45309', { width: 34, height: 24, fontSize: 13 })
                  : undefined,
              bonkHammer:
                step === 1 && p >= 0.28 && p < 0.6
                  ? { swing: Math.sin(seg(p, 0.28, 0.58) * Math.PI) }
                  : undefined,
            }
          )}
        </g>
      );
    }

    // -----------------------------------------------------------------------
    // 9 & 10. 3 - 1.45 = 1.55 (1-2-6-08 바이블: 2.45 ❌ 꿀밤 → 3.00 채워 파랑↓ 10-5=5)
    // -----------------------------------------------------------------------
    const showTrapDigits = step === 1 && p >= 0.06 && p < 0.58;
    const showMagicZeros = (step === 1 && p >= 0.7) || step >= 2;
    const chainDone = (step === 2 && p >= 0.16) || step >= 3;
    const b1BlueT = step === 2 ? clamp01((p - 0.28) / 0.24) : step >= 3 ? 1 : 0;
    const b1Minus = (step === 2 && p >= 0.42) || step >= 3;
    const b1MidShow = (step === 2 && p >= 0.52) || step >= 3;
    const b1RedT = step === 2 ? clamp01((p - 0.66) / 0.2) : step >= 3 ? 1 : 0;
    const b1Plus = (step === 2 && p >= 0.78) || step >= 3;

    const showAns5b = (step === 2 && p >= 0.88) || step >= 3;
    const showAns5a = (step === 3 && p >= 0.35) || step === 4;
    const showAnsDot = (step === 3 && p >= 0.58) || step === 4;
    const showAns1 = (step === 3 && p >= 0.76) || step === 4;

    let jX = 312;
    let jY = 392;
    let jPose: JollamanPose = 'normal';
    let jLegs: [number, number] | undefined;
    let signLabel: string | undefined;

    if (step === 0) {
      jY = 392 - Math.abs(Math.sin(p * Math.PI)) * 5;
    } else if (step === 1) {
      jPose = p < 0.6 ? 'panic' : 'happy';
      if (p >= 0.64) signLabel = '3.00 채워 빌려!';
    } else if (step === 2) {
      if (p < 0.24) {
        const hopT = easeOutCubic(p / 0.24);
        jX = lerp(312, COL_ONES_X, hopT);
        jY = lerp(392, 178, hopT) - Math.sin(hopT * Math.PI) * 18;
        jPose = 'strain';
        jLegs = [-12, 48];
      } else {
        const backT = easeInOutCubic((p - 0.24) / 0.4);
        jX = lerp(COL_ONES_X, 312, backT);
        jY = lerp(178, 392, backT);
        jPose = 'happy';
      }
    } else if (step === 3) {
      jY = 392 - Math.sin(p * Math.PI) * 14;
      jPose = 'happy';
    } else {
      jY = 378 - Math.abs(Math.sin(p * Math.PI * 3)) * 18;
    }

    return (
      <g>
        {renderDotRail(true)}
        {renderDecPadlock(DOT_X, BORROW_Y - 22, 0.85, 0)}

        {chainDone && (
          <g>
            <text x={COL_ONES_X} y={BORROW_Y + 4} textAnchor="middle" className="font-mono-num font-bold" fontSize="19" fill={isChampion ? '#93C5FD' : RED_WARN} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="3.5" paintOrder="stroke">
              2
            </text>
            <text x={COL_TENTH_X} y={BORROW_Y + 4} textAnchor="middle" className="font-mono-num font-bold" fontSize="19" fill={isChampion ? '#FCA5A5' : RED_WARN} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="3.5" paintOrder="stroke">
              9
            </text>
            {renderYellowTenPill(COL_HUND_X, BORROW_Y, isChampion)}
          </g>
        )}

        {renderDigit(COL_ONES_X, ROW1_Y, '3', chainDone ? '#94A3B8' : mainTxt, isChampion, 42, chainDone)}
        {showMagicZeros && (
          <g>
            {renderDotMark(DOT_X, ROW1_Y, RED_WARN, isChampion)}
            {renderZeroBrick(COL_TENTH_X, ROW1_Y - 12, isChampion, 1, 'orange')}
            {chainDone && (
              <line x1={COL_TENTH_X - 14} y1={ROW1_Y - 26} x2={COL_TENTH_X + 14} y2={ROW1_Y + 2} stroke={RED_WARN} strokeWidth="3.2" strokeLinecap="round" />
            )}
            {renderZeroBrick(COL_HUND_X, ROW1_Y - 12, isChampion, 1, 'orange')}
          </g>
        )}

        {renderOperatorCircle('−', ROW2_Y, isChampion)}
        {renderDigit(COL_ONES_X, ROW2_Y, '1', mainTxt, isChampion)}
        {renderDotMark(DOT_X, ROW2_Y, RED_WARN, isChampion)}
        {renderDigit(COL_TENTH_X, ROW2_Y, '4', mainTxt, isChampion)}
        {renderDigit(COL_HUND_X, ROW2_Y, '5', mainTxt, isChampion)}
        {renderHorizontalBar(48, 294, LINE_Y, isChampion)}

        {/* 1-2-6-08 Bible Arrows on .01: 10 - 5 = 5, + 0 */}
        {chainDone &&
          renderBibleBorrowArrows({
            colX: COL_HUND_X,
            tenY: BORROW_Y,
            topY: ROW1_Y,
            botY: ROW2_Y,
            midVal: '5',
            blueDrawT: b1BlueT,
            showMinusBadge: b1Minus,
            showMidVal: b1MidShow,
            midPopT: 1,
            redDrawT: b1RedT,
            showPlusBadge: b1Plus,
            blinkAddGroup: step === 4 && p < 0.35,
            blinkOn,
            isChampion,
          })}

        {(showTrapDigits || (step === 1 && p >= 0.58 && p < 0.92)) && (() => {
          const trapFling = step === 1 ? seg(p, 0.5, 0.9) : 0;
          return (
            <g
              transform={`translate(${-trapFling * 140}, ${-trapFling * 60 + trapFling * trapFling * 130}) rotate(${-trapFling * 330}, 196, 290)`}
              opacity={clamp01(1 - trapFling * 0.95)}
            >
              {renderDigit(COL_ONES_X, ANS_Y, '2', RED_WARN, false)}
              {renderDotMark(DOT_X, ANS_Y, RED_WARN, false)}
              {renderDigit(COL_TENTH_X, ANS_Y, '4', RED_WARN, false)}
              {renderDigit(COL_HUND_X, ANS_Y, '5', RED_WARN, false)}
              {trapFling < 0.1 && (
                <rect x="108" y="264" width="174" height="52" rx="8" fill="none" stroke={RED_WARN} strokeWidth="2.8" strokeDasharray="5 3" />
              )}
            </g>
          );
        })()}
        {step === 1 && renderBonkFist(302, 378, 196, 290, p, 0.34, 0.6)}
        {step === 1 && renderShatterShards(196, 290, p, 0.48, 0.88)}
        {step === 1 && renderImpactBurst(196, 270, seg(p, 0.22, 0.48), '땡!', RED_WARN, 0.94)}
        {step === 1 && renderImpactBurst(196, 280, seg(p, 0.44, 0.72), '빡!', RED_WARN, 1.04)}
        {step === 1 && renderImpactBurst(COL_HUND_X, ROW1_Y - 14, seg(p, 0.72, 0.98), '쿵!', ORANGE, 0.92)}
        {step === 2 && renderImpactBurst(COL_HUND_X, BORROW_Y, seg(p, 0.2, 0.48), '쏙!', '#B45309', 0.9)}
        {step === 3 && renderImpactBurst(DOT_X, ANS_Y - 16, seg(p, 0.58, 0.86), '콕!', RED_WARN, 0.88)}
        {isChampion && renderImpactBurst(DOT_X, ANS_Y - 20, seg(p, 0.18, 0.46), '쾅!', '#D97706', 0.95)}

        {showAns1 && renderDigit(COL_ONES_X, ANS_Y, '1', ansTxt, isChampion)}
        {showAnsDot && renderDotMark(DOT_X, ANS_Y, isChampion ? GOLD_SUM : RED_WARN, isChampion)}
        {showAns5a && renderDigit(COL_TENTH_X, ANS_Y, '5', ansTxt, isChampion)}
        {showAns5b && renderDigit(COL_HUND_X, ANS_Y, '5', ansTxt, isChampion)}

        {renderJollaman(
          jX,
          jY,
          0,
          0.7,
          0.7,
          isChampion,
          jPose,
          step === 1 && p < 0.6,
          undefined,
          undefined,
          jLegs,
          jLegs ? [-jLegs[0], jLegs[1]] : undefined,
          signLabel,
          {
            carryNode:
              step === 2 && p >= 0.08 && p < 0.56
                ? renderMiniCard(0, 0, '10', '#FEF08A', '#D97706', '#B45309', { width: 34, height: 24, fontSize: 13 })
                : undefined,
            bonkHammer:
              step === 1 && p >= 0.28 && p < 0.6
                ? { swing: Math.sin(seg(p, 0.28, 0.58) * Math.PI) }
                : undefined,
          }
        )}
      </g>
    );
  };

  return (
    <div
      onPointerDown={() => {
        if (soundEnabled) cartoonAudio.unlock();
      }}
      className={
        isModal
          ? 'w-full flex flex-col items-center'
          : 'max-w-[440px] mx-auto px-3 py-4 space-y-3'
      }
    >
      {!isModal && (
        <div className="flex items-center justify-between gap-2 pb-2.5 border-b-2 border-slate-900">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={onClose}
              className="h-8 px-2.5 border-2 border-slate-900 bg-white hover:bg-slate-100 text-slate-900 text-xs font-bold inline-flex items-center gap-1 cursor-pointer shrink-0 whitespace-nowrap"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{closeLabel}</span>
            </button>
            <h1 className="font-game text-sm sm:text-base text-slate-900 truncate">
              {config.title}
            </h1>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setSlowMode((s) => !s)}
              className={`h-8 px-2 border-2 border-slate-900 text-xs font-bold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap ${
                slowMode ? 'bg-amber-300 text-slate-900' : 'bg-white hover:bg-slate-100 text-slate-800'
              }`}
            >
              <Gauge className="w-3.5 h-3.5" />
              <span>{slowMode ? '0.5×' : '1×'}</span>
            </button>
            <button
              type="button"
              onClick={() => {
                const next = !soundEnabled;
                setSoundEnabled(next);
                if (next) {
                  cartoonAudio.unlock();
                  cartoonAudio.playSfx('pop');
                }
              }}
              aria-label={soundEnabled ? '효과음 끄기' : '효과음 켜기'}
              className={`h-8 px-2 border-2 border-slate-900 text-xs font-bold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap ${
                soundEnabled ? 'bg-amber-600 text-white' : 'bg-white hover:bg-slate-100 text-slate-800'
              }`}
            >
              {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      )}

      <div
        className={isModal ? 'w-full flex flex-col items-center gap-1.5' : 'flex flex-col items-center gap-2.5'}
        style={
          isModal
            ? { width: 'min(390px, calc((100dvh - 88px) * 0.75), calc(100vw - 20px))' }
            : undefined
        }
      >
        <div
          role="button"
          tabIndex={0}
          aria-label={isPlaying ? '화면 눌러 일시정지' : '화면 눌러 재생'}
          onClick={handleToggleStagePlay}
          onKeyDown={(e) => {
            if (e.key === ' ' || e.key === 'Enter') {
              e.preventDefault();
              handleToggleStagePlay();
            }
          }}
          className="relative w-full max-w-[390px] aspect-[3/4] border-2 border-slate-900 overflow-hidden shadow-[4px_4px_0px_#141B29] bg-sky-300 cursor-pointer touch-manipulation focus:outline-none"
        >
          {!isPlaying && (
            <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-slate-950/15">
              <div className="w-14 h-14 rounded-full bg-slate-950/70 border-2 border-white text-white flex items-center justify-center shadow-lg">
                <Play className="w-6 h-6 fill-current ml-0.5" />
              </div>
            </div>
          )}

          <svg
            viewBox="0 0 360 480"
            className="w-full h-full block select-none"
            role="img"
            aria-label={`${config.problemLabel} 3:4 제이맨 4-2 소수의 덧셈과 뺄셈 쇼츠`}
          >
            <defs>
              <linearGradient id="jdecadd-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="72%" stopColor="#BAE6FD" />
                <stop offset="100%" stopColor="#E0F2FE" />
              </linearGradient>
              <linearGradient id="jdecadd-night" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0F172A" />
                <stop offset="100%" stopColor="#1E293B" />
              </linearGradient>
            </defs>

            <rect x="0" y="0" width="360" height="480" fill={isChampion ? 'url(#jdecadd-night)' : 'url(#jdecadd-sky)'} />

            {isChampion && (
              <g opacity="0.35">
                <polygon points="180,220 0,0 70,0" fill="#332C14" />
                <polygon points="180,220 135,0 225,0" fill="#332C14" />
                <polygon points="180,220 290,0 360,0" fill="#332C14" />
                <polygon points="180,220 360,110 360,210" fill="#332C14" />
                <polygon points="180,220 0,110 0,210" fill="#332C14" />
              </g>
            )}

            {!isChampion && (
              <g fill="#FFFFFF" opacity="0.72">
                <ellipse cx="64" cy="48" rx="28" ry="12" />
                <ellipse cx="86" cy="43" rx="18" ry="10" />
                <ellipse cx="294" cy="52" rx="30" ry="13" />
                <ellipse cx="316" cy="57" rx="18" ry="9" />
              </g>
            )}

            <text
              x="332"
              y="24"
              textAnchor="end"
              className="font-mono-num font-bold"
              fontSize="10.5"
              fill={isChampion ? '#94A3B8' : '#0369A1'}
            >
              haebolclass
            </text>
            <g transform="translate(343, 19) scale(0.3)">
              <circle cx="0" cy="0" r="11" fill="none" stroke={isChampion ? GOLD_SUM : '#0369A1'} strokeWidth="4" />
              <line x1="0" y1="11" x2="0" y2="28" stroke={isChampion ? GOLD_SUM : '#0369A1'} strokeWidth="4" />
              <line x1="-10" y1="18" x2="10" y2="14" stroke={isChampion ? GOLD_SUM : '#0369A1'} strokeWidth="4" />
            </g>

            {/* Rolling Hills */}
            <path d="M 0 398 Q 100 384 200 395 T 360 388 L 360 480 L 0 480 Z" fill={isChampion ? '#1E293B' : '#4ADE80'} />
            <path d="M 0 412 Q 150 402 360 410 L 360 480 L 0 480 Z" fill={isChampion ? '#0F172A' : '#22C55E'} />

            {/* Subtle Place-Value Guide Rails */}
            {[COL_ONES_X, COL_TENTH_X, ...(isTwoDigitDecimal ? [COL_HUND_X] : [])].map((cx, idx) => (
              <line
                key={`da-rail-${idx}`}
                x1={cx}
                y1="76"
                x2={cx}
                y2="395"
                stroke={isChampion ? 'rgba(250,204,21,0.14)' : 'rgba(255,255,255,0.48)'}
                strokeWidth="1.3"
                strokeDasharray="4 4"
              />
            ))}

            {renderPlaceHeaders(isTwoDigitDecimal)}

            {/* Red Rotating Siren on Trap Alarm Step */}
            {showRedSirenNow && (() => {
              const spinRad = p * Math.PI * 10;
              const sweepX = Math.sin(spinRad) * 26;
              const sweepUp = -16 - Math.abs(Math.cos(spinRad)) * 18;
              return (
                <g transform="translate(46, 84)">
                  <g opacity={blinkOn ? 0.92 : 0.45}>
                    <polygon points={`0,-6 ${sweepX - 10},${sweepUp} ${sweepX + 10},${sweepUp}`} fill="#EF4444" opacity="0.48" />
                    <polygon points={`0,-6 ${-sweepX - 8},${sweepUp + 4} ${-sweepX + 8},${sweepUp + 4}`} fill="#FCA5A5" opacity="0.35" />
                    <line x1={sweepX * 0.7} y1="-15" x2={sweepX * 1.15} y2={sweepUp - 4} stroke="#EF4444" strokeWidth="2.6" strokeLinecap="round" />
                    <line x1="0" y1="-24" x2="0" y2="-35" stroke="#EF4444" strokeWidth="2.4" strokeLinecap="round" />
                  </g>
                  <path d="M -13 6 L -11 -12 A 11 11 0 0 1 11 -12 L 13 6 Z" fill={blinkOn ? '#EF4444' : '#B91C1C'} stroke={INK} strokeWidth="2.4" />
                  <ellipse cx={Math.sin(spinRad) * 5} cy="-10" rx="3.2" ry="5.2" fill="#FEF08A" opacity={0.9} />
                  <rect x="-17" y="5" width="34" height="8" rx="2.5" fill="#1E293B" stroke={INK} strokeWidth="2" />
                </g>
              );
            })()}

            <g transform={`translate(${stageShakeOffset.x}, ${stageShakeOffset.y})`}>
              {renderLessonStage()}
              {isChampion && renderChampionSparks(308, 372, p)}
            </g>

            {/* Gold Verification Badge on Champion Step */}
            {isChampion && p >= 0.2 && (
              <g transform="translate(14, 336)" opacity={clamp01((p - 0.2) / 0.25)}>
                <rect x="0" y="0" width="264" height="36" rx="8" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2.6" />
                <text x="132" y="23" textAnchor="middle" className="font-game" fontSize="12.2" fill="#92400E">
                  검산: {verifyEquationText}
                </text>
              </g>
            )}

            {/* Bottom TIP Bar */}
            {(() => {
              const tipLen = activeMeta.tipBar.length;
              const tipFontSize = tipLen > 27 ? 10.1 : tipLen > 23 ? 10.4 : 10.8;
              return (
                <g transform="translate(12, 438)">
                  <rect x="0" y="0" width="336" height="32" rx="6" fill="#0F172A" stroke="#334155" strokeWidth="1.6" />
                  <text x="168" y="20" textAnchor="middle" className="font-game" fontSize={tipFontSize} fill={GOLD_SUM}>
                    {activeMeta.tipBar}
                  </text>
                </g>
              );
            })()}
          </svg>
        </div>

        <div className={isModal ? 'w-full' : 'w-full max-w-[390px]'}>
          <ShortsCompactControlBar
            progress01={globalProgress01}
            onSeek01={handleSeekGlobal01}
            isPlaying={isPlaying}
            onTogglePlay={handleToggleStagePlay}
            onBack={onClose}
            accentColor="emerald"
          />
        </div>
      </div>
    </div>
  );
};
