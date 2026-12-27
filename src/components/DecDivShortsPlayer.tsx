import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Gauge,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { cartoonAudio } from '../utils/cartoonAudioEngine';
import { DecDivLessonId, getDecDivLessonConfig } from '../data/decDivLessonConfigs';
import { ShortsCompactControlBar } from './ShortsCompactControlBar';

interface DecDivShortsPlayerProps {
  lessonId: DecDivLessonId;
  onClose: () => void;
  closeLabel?: string;
  isModal?: boolean;
}

interface LessonStepMeta {
  step: number;
  tipBar: string;
}

const INK = '#141B29';
const BLUE_Q = '#2563EB';
const EMERALD = '#059669';
const RED_WARN = '#DC2626';
const ORANGE = '#EA580C';
const GOLD_SUM = '#FACC15';

// 4 Place-Value columns: [십(0), 일(1), .1(2), .01(3)]
// Decimal dot always lives cleanly on the red rail at (COL_X[1] + COL_X[2]) / 2 = 213!
const DIVISOR_X = 64;
const COL_X = [132, 186, 240, 294] as const;
const COL_STEP = 54;
const DOT_RAIL_X = (COL_X[1] + COL_X[2]) / 2; // 213

const SLOT_Y = [
  { prodY: 172, lineY: 182, remY: 218 },
  { prodY: 258, lineY: 268, remY: 304 },
  { prodY: 344, lineY: 354, remY: 390 },
] as const;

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
          key={`dd-ib-${i}`}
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
            key={`dd-cs-${i}`}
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

function renderJollaman(
  x: number,
  y: number,
  rotate: number,
  scaleX: number,
  scaleY: number,
  isChampion: boolean,
  armLeft?: [number, number],
  armRight?: [number, number],
  pose: JollamanPose = 'normal',
  sweat = false,
  opts?: {
    carryNode?: React.ReactNode;
    bonkHammer?: { swing: number };
  }
) {
  const alX = armLeft?.[0] ?? (isChampion ? -16 : -14);
  const alY = armLeft?.[1] ?? (isChampion ? 10 : 28);
  const arX = armRight?.[0] ?? (isChampion ? 18 : 15);
  const arY = armRight?.[1] ?? (isChampion ? 4 : 15);
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scaleX}, ${scaleY})`}>
      {isChampion && (
        <path d="M -14 22 Q 0 13 14 22 L 20 38 L -20 38 Z" fill="#EF4444" stroke={INK} strokeWidth="2" />
      )}
      {!isChampion && (
        <path d="M -13 -5 L -22 -9 M -13 -3 L -21 -1" stroke="#059669" strokeWidth="2.8" strokeLinecap="round" />
      )}
      <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="2.8" />
      <path
        d="M 0 -14 C -2 -23, 8 -23, 5 -14"
        fill="none"
        stroke={isChampion ? GOLD_SUM : INK}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {!isChampion && <rect x="-13" y="-6.5" width="26" height="4.2" rx="1" fill="#059669" />}
      {isChampion ? (
        <>
          <rect x="-10" y="-4" width="8.5" height="5" rx="1.2" fill={INK} />
          <rect x="1.5" y="-4" width="8.5" height="5" rx="1.2" fill={INK} />
          <line x1="-1.5" y1="-1.5" x2="1.5" y2="-1.5" stroke={INK} strokeWidth="1.6" />
          <path d="M -5 5 Q 0 10 5 5" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        </>
      ) : pose === 'panic' ? (
        <>
          <circle cx="-4.8" cy="-0.5" r="3" fill="#FFFFFF" stroke={INK} strokeWidth="1.7" />
          <circle cx="4.8" cy="-0.5" r="3" fill="#FFFFFF" stroke={INK} strokeWidth="1.7" />
          <circle cx="-4.8" cy="-0.5" r="1.1" fill={INK} />
          <circle cx="4.8" cy="-0.5" r="1.1" fill={INK} />
          <ellipse cx="0" cy="6.8" rx="3.4" ry="4" fill="#FCA5A5" stroke={INK} strokeWidth="1.6" />
        </>
      ) : pose === 'strain' ? (
        <>
          <path d="M -7 -2 L -2.5 0 L -7 2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M 7 -2 L 2.5 0 L 7 2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <rect x="-4.5" y="4.5" width="9" height="4" rx="1" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
          <line x1="-1.5" y1="4.5" x2="-1.5" y2="8.5" stroke={INK} strokeWidth="1.2" />
          <line x1="1.5" y1="4.5" x2="1.5" y2="8.5" stroke={INK} strokeWidth="1.2" />
        </>
      ) : pose === 'happy' ? (
        <>
          <path d="M -7 -1 Q -4.5 -4.5 -2 -1" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M 2 -1 Q 4.5 -4.5 7 -1" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M -5 4.5 Q 0 11 5 4.5 Z" fill="#FCA5A5" stroke={INK} strokeWidth="1.6" />
        </>
      ) : (
        <>
          <circle cx="-4.5" cy="0" r="1.9" fill={INK} />
          <circle cx="4.5" cy="0" r="1.9" fill={INK} />
          <path d="M -4 5.5 Q 0 9 4 5.5" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}
      {sweat && !isChampion && (
        <path
          d="M 16 -10 Q 21 -4 16 1 Q 11 -4 16 -10 Z"
          fill="#38BDF8"
          stroke={INK}
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
      )}
      <line x1="0" y1="14" x2="0" y2="38" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="4" strokeLinecap="round" />
      <line x1="0" y1="21" x2={alX} y2={alY} stroke={isChampion ? GOLD_SUM : INK} strokeWidth="3" strokeLinecap="round" />
      <line x1="0" y1="21" x2={arX} y2={arY} stroke={isChampion ? GOLD_SUM : INK} strokeWidth="3" strokeLinecap="round" />
      <circle cx={alX} cy={alY} r="3.2" fill="#FFFFFF" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="1.6" />
      <circle cx={arX} cy={arY} r="3.2" fill="#FFFFFF" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="1.6" />
      <line x1="0" y1="38" x2="-9" y2="56" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="3.5" strokeLinecap="round" />
      <line x1="0" y1="38" x2="9" y2="56" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="3.5" strokeLinecap="round" />
      <ellipse cx="-11" cy="58" rx="6" ry="3.2" fill="#059669" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="1.4" />
      <ellipse cx="11" cy="58" rx="6" ry="3.2" fill="#059669" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="1.4" />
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
    { vx: -42, vy: -52, rot: -180 },
    { vx: 20, vy: -68, rot: 210 },
    { vx: 44, vy: -42, rot: -200 },
    { vx: -24, vy: 28, rot: 170 },
  ];
  return (
    <g>
      {offsets.map((o, i) => (
        <polygon
          key={`dd-sh-${i}`}
          points="-6,-4 5,-6 7,4 -4,6"
          fill={RED_WARN}
          stroke="#FFFFFF"
          strokeWidth="1.2"
          opacity={clamp01(1 - t * 1.1)}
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
    localT >= 0.35 && localT <= 0.85 ? 0.8 + Math.sin(((localT - 0.35) / 0.5) * Math.PI) * 0.5 : 0;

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
  variant: 'red' | 'orange' = 'orange'
) {
  const fill = isChampion ? '#FEF08A' : variant === 'red' ? '#FEE2E2' : '#FFEDD5';
  const stroke = isChampion ? '#CA8A04' : variant === 'red' ? RED_WARN : ORANGE;
  const txt = isChampion ? '#92400E' : variant === 'red' ? RED_WARN : ORANGE;
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <rect x="-16" y="-15" width="32" height="30" rx="5" fill={fill} stroke={stroke} strokeWidth="2.5" />
      <text x="0" y="10" textAnchor="middle" className="font-mono-num font-bold" fontSize="25" fill={txt}>
        0
      </text>
    </g>
  );
}

function renderMinusRow(
  leftColIdx: number,
  rightColIdx: number,
  prodDigits: string[],
  prodY: number,
  lineY: number,
  bracketRightX: number,
  fill: string,
  barRightAnim?: number
) {
  const spanCols = Math.max(prodDigits.length - 1, rightColIdx - leftColIdx);
  const effectiveLeftCol = Math.max(0, rightColIdx - spanCols);
  const minusX = COL_X[effectiveLeftCol] - 32;
  const barLeft = minusX - 14;
  const barRight = barRightAnim ?? bracketRightX;
  return (
    <g>
      <circle
        cx={minusX - 5}
        cy={prodY - 10}
        r="11.5"
        fill="rgba(250, 204, 21, 0.3)"
        stroke={GOLD_SUM}
        strokeWidth="2"
      />
      <text
        x={minusX}
        y={prodY - 2}
        textAnchor="end"
        className="font-mono-num font-bold"
        fontSize="24"
        fill="#FDE047"
        stroke={INK}
        strokeWidth="3.8"
        paintOrder="stroke"
      >
        −
      </text>
      {prodDigits.map((ch, idx) => {
        const offsetCols = prodDigits.length - 1 - idx;
        return (
          <text
            key={`prod-${prodY}-${idx}`}
            x={COL_X[rightColIdx] - offsetCols * COL_STEP}
            y={prodY}
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="32"
            fill={fill}
            stroke="#FFFFFF"
            strokeWidth="4.6"
            paintOrder="stroke"
          >
            {ch}
          </text>
        );
      })}
      <line x1={barLeft} y1={lineY} x2={barRight} y2={lineY} stroke="#FFFFFF" strokeWidth="6.5" strokeLinecap="round" />
      <line x1={barLeft} y1={lineY} x2={barRight} y2={lineY} stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
    </g>
  );
}

export const DecDivShortsPlayer: React.FC<DecDivShortsPlayerProps> = ({
  lessonId,
  onClose,
  closeLabel = '목록',
  isModal = false,
}) => {
  const config = getDecDivLessonConfig(lessonId);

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
      case 'decdiv_25_2_d4':
        return [
          { step: 0, tipBar: '0단계 · 25.2÷4, 점은 위로 쏙!' },
          { step: 1, tipBar: '1단계 · 앗! 점 빼고 63 쓰면 ❌!' },
          { step: 2, tipBar: '2단계 · 삐용! 63 꿀밤 → 점 위로 쏙!' },
          { step: 3, tipBar: '3단계 · 12÷4=3 → 정답 6.3!' },
          { step: 4, tipBar: '4단계 · 확인: 4×6.3 = 25.2 ✓' },
        ];
      case 'decdiv_1_32_d4':
        return [
          { step: 0, tipBar: '0단계 · 1.32÷4, 0.으로 출발!' },
          { step: 1, tipBar: '1단계 · 앞 0 빼고 3.3 쓰면 ❌!' },
          { step: 2, tipBar: '2단계 · 삐용! 3.3 꿀밤 → 0. 벽돌!' },
          { step: 3, tipBar: '3단계 · 12÷4=3 → 정답 0.33!' },
          { step: 4, tipBar: '4단계 · 확인: 4×0.33 = 1.32 ✓' },
        ];
      case 'decdiv_6_24_d3':
        return [
          { step: 0, tipBar: '0단계 · 6.24÷3, 가운데 0 주의!' },
          { step: 1, tipBar: '1단계 · 2·4 같이 내려 2.8 ❌!' },
          { step: 2, tipBar: '2단계 · 삐용! 2.8 꿀밤 → 위 0 벽돌!' },
          { step: 3, tipBar: '3단계 · 24÷3=8 → 정답 2.08!' },
          { step: 4, tipBar: '4단계 · 확인: 3×2.08 = 6.24 ✓' },
        ];
      case 'decdiv_8_6_d4':
        return [
          { step: 0, tipBar: '0단계 · 8.6÷4, 숨은 0 출동!' },
          { step: 1, tipBar: '1단계 · 2 남기고 2.1서 멈추면 ❌!' },
          { step: 2, tipBar: '2단계 · 삐용! 8.60 숨은 0 소환!' },
          { step: 3, tipBar: '3단계 · 20÷4=5 → 정답 2.15!' },
          { step: 4, tipBar: '4단계 · 확인: 4×2.15 = 8.6 ✓' },
        ];
      case 'decdiv_3_d4':
        return [
          { step: 0, tipBar: '0단계 · 3÷4, 소수로 변신 도전!' },
          { step: 1, tipBar: '1단계 · 앞 0. 없이 7.5 쓰면 ❌!' },
          { step: 2, tipBar: '2단계 · 삐용! 7.5 꿀밤 → 0.과 3.00!' },
          { step: 3, tipBar: '3단계 · 20÷4=5 → 정답 0.75!' },
          { step: 4, tipBar: '4단계 · 확인: 4×0.75 = 3 ✓' },
        ];
      case 'decdiv_15_6_d3':
      default:
        return [
          { step: 0, tipBar: '0단계 · 15.6÷3, 15÷3=5쯤 어림!' },
          { step: 1, tipBar: '1단계 · 어림 무시 52 쓰면 ❌!' },
          { step: 2, tipBar: '2단계 · 삐용! 52 꿀밤 → 5 뒤 점!' },
          { step: 3, tipBar: '3단계 · 6÷3=2 → 어림 근처 5.2!' },
          { step: 4, tipBar: '4단계 · 확인: 3×5.2 = 15.6 ✓' },
        ];
    }
  }, [lessonId]);

  const maxStep = stepsMeta.length - 1;
  const activeMeta = stepsMeta[step] ?? stepsMeta[0];
  const isChampion = step === maxStep;
  // Every 6-1-3 vertical video follows the 4-1-3 DivBible flow: step 1 wrong trap -> step 2 siren + bonk fix
  const showRedSirenNow = step === 2 && animProgress < 0.78;

  useEffect(() => {
    if (!soundEnabled) return;
    const unlockHandler = () => cartoonAudio.unlock();
    window.addEventListener('pointerdown', unlockHandler, { once: true, passive: true });
    window.addEventListener('keydown', unlockHandler, { once: true, passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlockHandler);
      window.removeEventListener('keydown', unlockHandler);
    };
  }, [soundEnabled]);

  useEffect(() => {
    if (!(showRedSirenNow || isChampion)) {
      setBlinkOn(true);
      return;
    }
    const id = window.setInterval(() => setBlinkOn((v) => !v), 250);
    return () => window.clearInterval(id);
  }, [showRedSirenNow, isChampion]);

  useEffect(() => {
    const animKey = `${lessonId}:${step}`;
    const stepChanged = lastAnimStepKeyRef.current !== animKey;
    if (stepChanged) {
      lastAnimStepKeyRef.current = animKey;
      animAudioCueRef.current.clear();
    }

    let startProg = 0;
    if (pendingSeekProgressRef.current !== null) {
      startProg = clamp01(pendingSeekProgressRef.current);
      pendingSeekProgressRef.current = null;
    } else if (!stepChanged) {
      startProg = clamp01(animProgressRef.current);
    }

    animProgressRef.current = startProg;
    setAnimProgress(startProg);

    if (!isPlaying) return;

    const baseMs = step === 0 ? 1250 : isChampion ? 3800 : step === 2 ? 3800 : 3200;
    const durationMs = slowMode ? baseMs * 1.8 : baseMs;
    const holdMs = step === 0 ? 220 : isChampion ? (slowMode ? 1500 : 900) : slowMode ? 850 : 450;

    let rafId = 0;
    let holdTimer: number | null = null;
    let startTime: number | null = null;
    const startOffsetMs = startProg * durationMs;

    const fireOnce = (key: string, cue: Parameters<typeof cartoonAudio.playSfx>[0], minProg = 0) => {
      if (startProg > minProg + 0.04) {
        animAudioCueRef.current.add(key);
        return;
      }
      if (!animAudioCueRef.current.has(key)) {
        animAudioCueRef.current.add(key);
        cartoonAudio.playSfx(cue);
      }
    };

    const scheduleAdvance = () => {
      holdTimer = window.setTimeout(() => {
        pendingSeekProgressRef.current = 0;
        animProgressRef.current = 0;
        setAnimProgress(0);
        setStep((prev) => (prev >= maxStep ? 0 : prev + 1));
      }, holdMs);
    };

    if (startProg >= 1) {
      scheduleAdvance();
      return () => {
        if (holdTimer !== null) window.clearTimeout(holdTimer);
      };
    }

    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const elapsed = startOffsetMs + (now - startTime);
      const prog = clamp01(elapsed / durationMs);
      animProgressRef.current = prog;
      setAnimProgress(prog);

      if (soundEnabled) {
        if (step === 0) {
          if (prog >= 0.03) fireOnce('dd_idle', 'boing', 0.03);
        } else if (step === 1) {
          if (prog >= 0.06) fireOnce('dd_w_jump', 'jump', 0.06);
          if (prog >= 0.35) fireOnce('dd_w_pop', 'pop', 0.35);
          if (prog >= 0.7) fireOnce('dd_w_boing', 'boing', 0.7);
        } else if (step === 2) {
          if (prog >= 0.02) fireOnce('dd_sir', 'siren', 0.02);
          if (prog >= 0.25) fireOnce('dd_bonk', 'bonk', 0.25);
          if (prog >= 0.32) fireOnce('dd_shat', 'shatter', 0.32);
          if (prog >= 0.65) fireOnce('dd_fix', 'ding', 0.65);
        } else if (isChampion) {
          if (prog >= 0.05) fireOnce('dd_g_coin', 'coin', 0.05);
          if (prog >= 0.4) fireOnce('dd_g_whoosh', 'whoosh', 0.4);
          if (prog >= 0.72) fireOnce('dd_g_fanfare', 'fanfare', 0.72);
        } else {
          if (prog >= 0.04) fireOnce(`dd_j_${step}`, 'jump', 0.04);
          if (prog >= 0.22) fireOnce(`dd_w_${step}`, 'whoosh', 0.22);
          if (prog >= 0.44) fireOnce(`dd_p_${step}`, 'pop', 0.44);
          if (prog >= 0.62) fireOnce(`dd_c_${step}`, 'coin', 0.62);
          if (prog >= 0.8) fireOnce(`dd_d_${step}`, 'ding', 0.8);
        }
      }

      if (prog < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        scheduleAdvance();
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (holdTimer !== null) window.clearTimeout(holdTimer);
    };
  }, [step, isPlaying, slowMode, soundEnabled, lessonId, maxStep, isChampion]);

  useEffect(() => {
    if (!isModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isModal, onClose]);

  const totalStepsCount = Math.max(1, stepsMeta.length);
  const globalProgress01 = clamp01((step + animProgress) / totalStepsCount);

  const handleToggleStagePlay = () => {
    if (soundEnabled) cartoonAudio.unlock();
    setIsPlaying((prev) => !prev);
  };

  const handleSeekGlobal01 = (val01: number) => {
    if (soundEnabled) cartoonAudio.unlock();
    setIsPlaying(false);
    const clamped = clamp01(val01);
    const scaled = clamped * totalStepsCount;
    const targetIdx = Math.min(totalStepsCount - 1, Math.floor(scaled));
    const targetProg = clamped >= 0.999 ? 1 : clamp01(scaled - targetIdx);
    animProgressRef.current = targetProg;
    if (targetIdx !== step) {
      pendingSeekProgressRef.current = targetProg;
      setAnimProgress(targetProg);
      setStep(targetIdx);
    } else {
      setAnimProgress(targetProg);
    }
  };

  const p = step === 0 ? 0 : animProgress;

  const stageShakeOffset = useMemo(() => {
    let sx = 0;
    let sy = 0;
    const add = (hitP: number, amp = 6) => {
      const sh = stageShake(p, hitP, amp);
      sx += sh.x;
      sy += sh.y;
    };
    if (step === 1) add(0.35, 4.5);
    if (step === 2) {
      add(0.28, 8.5);
      add(0.64, 6.5);
    }
    if (step === 3) {
      add(0.38, 5);
      add(0.54, 5.5);
      add(0.86, 6);
    }
    if (isChampion) add(0.2, 6);
    return { x: sx, y: sy };
  }, [step, p, isChampion]);

  const hasTensCol = lessonId === 'decdiv_25_2_d4' || lessonId === 'decdiv_15_6_d3';
  const hasHunCol = !hasTensCol;
  const bracketLeftX = hasTensCol ? 98 : 148;
  const bracketRightX = hasTensCol ? 286 : 322;
  const divX = hasTensCol ? DIVISOR_X : DIVISOR_X + 52;

  const divisorVal = lessonId === 'decdiv_6_24_d3' || lessonId === 'decdiv_15_6_d3' ? 3 : 4;

  const verifyEquationText = (() => {
    switch (lessonId) {
      case 'decdiv_25_2_d4':
        return '4 × 6.3 = 25.2 ✓';
      case 'decdiv_1_32_d4':
        return '4 × 0.33 = 1.32 ✓';
      case 'decdiv_6_24_d3':
        return '3 × 2.08 = 6.24 ✓';
      case 'decdiv_8_6_d4':
        return '4 × 2.15 = 8.6 ✓';
      case 'decdiv_3_d4':
        return '4 × 0.75 = 3 ✓';
      case 'decdiv_15_6_d3':
      default:
        return '3 × 5.2 = 15.6 ✓';
    }
  })();

  const goldBannerY = lessonId === 'decdiv_8_6_d4' ? 358 : 320;

  const renderDotLift = (showRoofDot: boolean, animateLift: boolean, liftT: number) => {
    const dotCol = isChampion ? GOLD_SUM : RED_WARN;
    const curY = animateLift ? lerp(130, 82, easeOutCubic(liftT)) : 82;
    return (
      <g>
        <line
          x1={DOT_RAIL_X}
          y1="86"
          x2={DOT_RAIL_X}
          y2="132"
          stroke={isChampion ? 'rgba(250,204,21,0.55)' : RED_WARN}
          strokeWidth="2.2"
          strokeDasharray="4 3"
        />
        {animateLift && liftT > 0.08 && liftT < 0.95 && (
          <polygon points={`${DOT_RAIL_X},74 ${DOT_RAIL_X - 5},83 ${DOT_RAIL_X + 5},83`} fill={RED_WARN} />
        )}
        <circle cx={DOT_RAIL_X} cy="130" r="5" fill={dotCol} stroke="#FFFFFF" strokeWidth="1.6" />
        {(showRoofDot || animateLift) && (
          <circle
            cx={DOT_RAIL_X}
            cy={curY}
            r={animateLift ? 6 : 5.2}
            fill={dotCol}
            stroke={isChampion ? INK : '#FFFFFF'}
            strokeWidth="1.8"
          />
        )}
      </g>
    );
  };

  const renderLessonStage = () => {
    // -----------------------------------------------------------------------
    // CASE 1: 25.2 ÷ 4 = 6.3 (점 실종 63❌ → 경광등+꿀밤 → 점 위로 쏙 6.3⭕)
    // -----------------------------------------------------------------------
    if (lessonId === 'decdiv_25_2_d4') {
      const showSub1 = (step === 1 && p >= 0.22) || step >= 2;
      const trapFling = step === 2 ? seg(p, 0.28, 0.8) : 0;
      const showWrong63 = step === 1 || (step === 2 && trapFling < 0.99);
      const liftDotT = step === 2 && p >= 0.45 ? clamp01((p - 0.45) / 0.36) : step >= 3 ? 1 : 0;
      const showRoofDot = (step === 2 && p >= 0.8) || step >= 3;
      const showQ6 = (step === 2 && p >= 0.56) || step >= 3;
      const pull2T = step === 3 ? clamp01((p - 0.1) / 0.28) : step >= 4 ? 1 : 0;
      const showPull2 = (step === 3 && p >= 0.1) || step >= 4;
      const pull2Y = step === 3 && p < 0.38 ? lerp(132, SLOT_Y[0].remY, easeInOutCubic(pull2T)) : SLOT_Y[0].remY;
      const showQ3 = (step === 3 && p >= 0.54) || step >= 4;
      const showSub2 = (step === 3 && p >= 0.7) || step >= 4;
      const showRem0 = (step === 3 && p >= 0.86) || step >= 4;
      const shakeX = step === 2 && p >= 0.2 && p < 0.34 ? Math.sin(p * 110) * 3.5 : 0;

      const jX =
        step === 2 && p < 0.46
          ? lerp(280, 268, clamp01(p / 0.16))
          : step === 2 && p < 0.86
          ? lerp(268, DOT_RAIL_X + 24, clamp01((p - 0.46) / 0.16))
          : step === 3 && p < 0.54
          ? COL_X[2] + 22
          : 280;
      const jY =
        step === 2 && p < 0.16
          ? lerp(392, 150, easeOutCubic(p / 0.16))
          : step === 2 && p < 0.44
          ? 150
          : step === 2 && p < 0.6
          ? lerp(150, 392, (p - 0.44) / 0.16)
          : step === 2 && p < 0.86
          ? 392 - Math.sin(((p - 0.6) / 0.26) * Math.PI) * 190
          : step === 3 && p < 0.1
          ? lerp(392, 126, easeOutCubic(p / 0.1))
          : step === 3 && p < 0.38
          ? pull2Y - 8
          : step === 3 && p < 0.54
          ? lerp(SLOT_Y[0].remY - 8, 392, (p - 0.38) / 0.16)
          : isChampion
          ? 376 - Math.abs(Math.sin(p * Math.PI * 3)) * 16
          : 392;
      const jPose: JollamanPose =
        step === 1
          ? 'panic'
          : (step === 2 && p < 0.55) || (step === 3 && p < 0.42)
          ? 'strain'
          : step >= 2
          ? 'happy'
          : 'normal';
      const jSweat = step === 1 || (step === 2 && p < 0.55) || (step === 3 && p < 0.42);
      const jOpts = {
        bonkHammer:
          step === 2 && p >= 0.14 && p < 0.44
            ? { swing: Math.sin(seg(p, 0.14, 0.38) * Math.PI) }
            : undefined,
        carryNode:
          step === 2 && p >= 0.46 && p < 0.82
            ? renderMiniCard(-18, -30, '.', '#FEF3C7', ORANGE, RED_WARN, { width: 22, height: 22, fontSize: 16 })
            : step === 3 && p >= 0.1 && p < 0.4
            ? renderMiniCard(-18, -28, '2', '#ECFDF5', EMERALD, EMERALD, { width: 24, height: 24, fontSize: 13 })
            : undefined,
      };

      return (
        <g>
          <text x={COL_X[0]} y="132" textAnchor="middle" className="font-mono-num font-bold" fontSize="38" fill={isChampion ? '#F8FAFC' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5.5" paintOrder="stroke">2</text>
          <text x={COL_X[1]} y="132" textAnchor="middle" className="font-mono-num font-bold" fontSize="38" fill={isChampion ? '#F8FAFC' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5.5" paintOrder="stroke">5</text>
          <text x={COL_X[2]} y="132" textAnchor="middle" className="font-mono-num font-bold" fontSize="38" fill={isChampion ? '#F8FAFC' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5.5" paintOrder="stroke">2</text>

          {renderDotLift(showRoofDot, step === 2 && p >= 0.45 && p < 0.82, liftDotT)}

          {showSub1 && (
            <g>
              {renderMinusRow(0, 1, ['2', '4'], SLOT_Y[0].prodY, SLOT_Y[0].lineY, bracketRightX, isChampion ? '#E2E8F0' : BLUE_Q)}
              <text x={COL_X[1]} y={SLOT_Y[0].remY} textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? '#F8FAFC' : INK} stroke="#FFFFFF" strokeWidth="4.6" paintOrder="stroke">1</text>
            </g>
          )}

          {showWrong63 && (
            <g>
              <g
                transform={`translate(${shakeX + trapFling * 145}, ${-Math.sin(trapFling * Math.PI) * 58 + trapFling * 18}) rotate(${trapFling * 340}, ${DOT_RAIL_X}, 74)`}
                opacity={step === 2 ? 1 - trapFling * 0.95 : 1}
              >
                <text x={COL_X[1]} y="82" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={RED_WARN} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">6</text>
                <text x={COL_X[2]} y="82" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={RED_WARN} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">3</text>
              </g>
              {step === 1 && (
                <g transform="translate(18, 340)">
                  <rect x="0" y="0" width="188" height="26" rx="6" fill="#FEE2E2" stroke={RED_WARN} strokeWidth="2.2" />
                  <text x="94" y="17" textAnchor="middle" className="font-game" fontSize="11" fill={RED_WARN}>
                    소수점 어디 갔어?! 63 ❌
                  </text>
                </g>
              )}
            </g>
          )}

          {step === 1 && renderImpactBurst(DOT_RAIL_X, 58, seg(p, 0.25, 0.72), '땡!', RED_WARN, 0.92)}
          {step === 2 && renderShatterShards(DOT_RAIL_X, 74, p, 0.3, 0.6)}
          {step === 2 && renderBonkFist(jX - 8, jY - 8, DOT_RAIL_X, 74, p, 0.2, 0.42)}
          {step === 2 && renderImpactBurst(DOT_RAIL_X, 66, seg(p, 0.26, 0.56), '빡!', RED_WARN, 0.96)}
          {step === 2 && renderImpactBurst(DOT_RAIL_X, 88, seg(p, 0.76, 1), '쏙!', ORANGE, 0.88)}

          {showQ6 && (
            <text x={COL_X[1]} y="82" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? GOLD_SUM : BLUE_Q} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">6</text>
          )}
          {showPull2 && (
            <text x={COL_X[2]} y={pull2Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? '#F8FAFC' : EMERALD} stroke="#FFFFFF" strokeWidth="4.6" paintOrder="stroke">2</text>
          )}
          {showQ3 && (
            <text x={COL_X[2]} y="82" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">3</text>
          )}
          {showSub2 && renderMinusRow(1, 2, ['1', '2'], SLOT_Y[1].prodY, SLOT_Y[1].lineY, bracketRightX, isChampion ? '#E2E8F0' : EMERALD)}
          {showRem0 && (
            <text x={COL_X[2]} y={SLOT_Y[1].remY} textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="4.6" paintOrder="stroke">0</text>
          )}

          {step === 3 && renderImpactBurst(COL_X[2], 66, seg(p, 0.5, 0.76), '탁!', EMERALD, 0.86)}
          {step === 3 && renderImpactBurst(COL_X[2], SLOT_Y[1].remY - 8, seg(p, 0.82, 1), '쾅!', EMERALD, 0.88)}
          {isChampion && renderImpactBurst(COL_X[2], 92, seg(p, 0.08, 0.52), '쾅!', '#D97706', 0.96)}

          {renderJollaman(
            jX,
            jY,
            0,
            0.7,
            0.7,
            isChampion,
            step === 3 && p < 0.38 ? [-18, -6] : undefined,
            undefined,
            jPose,
            jSweat,
            jOpts
          )}
        </g>
      );
    }

    // -----------------------------------------------------------------------
    // CASE 2: 1.32 ÷ 4 = 0.33 (앞 0 실종 3.3❌ → 경광등+꿀밤 → 0. 벽돌 0.33⭕)
    // -----------------------------------------------------------------------
    if (lessonId === 'decdiv_1_32_d4') {
      const trapFling = step === 2 ? seg(p, 0.28, 0.8) : 0;
      const showWrong33 = step === 1 || (step === 2 && trapFling < 0.99);
      const carryZeroBrick = step === 2 && p >= 0.4 && p < 0.64;
      const showZeroBrick = (step === 2 && p >= 0.64) || step >= 3;
      const showRoofDot = (step === 2 && p >= 0.72) || step >= 3;
      const showQFirst3 = (step === 2 && p >= 0.78) || step >= 3;
      const showSub1 = (step === 2 && p >= 0.84) || step >= 3;
      const showRem1 = (step === 2 && p >= 0.9) || step >= 3;

      const pull2T = step === 3 ? clamp01((p - 0.1) / 0.28) : step >= 4 ? 1 : 0;
      const showPull2 = (step === 3 && p >= 0.1) || step >= 4;
      const pull2Y = step === 3 && p < 0.38 ? lerp(132, SLOT_Y[0].remY, easeInOutCubic(pull2T)) : SLOT_Y[0].remY;
      const showQSecond3 = (step === 3 && p >= 0.54) || step >= 4;
      const showSub2 = (step === 3 && p >= 0.7) || step >= 4;
      const showRem0 = (step === 3 && p >= 0.86) || step >= 4;
      const shakeX = step === 2 && p >= 0.2 && p < 0.35 ? Math.sin(p * 110) * 3.5 : 0;

      const jX =
        step === 2 && p < 0.46
          ? lerp(306, 158, clamp01(p / 0.16))
          : step === 2 && p < 0.82
          ? lerp(158, COL_X[1] + 20, clamp01((p - 0.46) / 0.16))
          : step === 3 && p < 0.54
          ? COL_X[3] + 20
          : 306;
      const jY =
        step === 2 && p < 0.16
          ? lerp(392, 150, easeOutCubic(p / 0.16))
          : step === 2 && p < 0.42
          ? 150
          : step === 2 && p < 0.68
          ? lerp(150, 392, (p - 0.42) / 0.26)
          : step === 3 && p < 0.1
          ? lerp(392, 126, easeOutCubic(p / 0.1))
          : step === 3 && p < 0.38
          ? pull2Y - 8
          : step === 3 && p < 0.54
          ? lerp(SLOT_Y[0].remY - 8, 392, (p - 0.38) / 0.16)
          : isChampion
          ? 376 - Math.abs(Math.sin(p * Math.PI * 3)) * 16
          : 392;
      const jPose: JollamanPose =
        step === 1
          ? 'panic'
          : (step === 2 && p < 0.65) || (step === 3 && p < 0.42)
          ? 'strain'
          : step >= 2
          ? 'happy'
          : 'normal';
      const jSweat = step === 1 || (step === 2 && p < 0.65) || (step === 3 && p < 0.42);
      const jOpts = {
        bonkHammer:
          step === 2 && p >= 0.14 && p < 0.44
            ? { swing: Math.sin(seg(p, 0.14, 0.38) * Math.PI) }
            : undefined,
        carryNode:
          step === 2 && p >= 0.4 && p < 0.64
            ? renderMiniCard(-18, -30, '0', '#FFEDD5', ORANGE, ORANGE, { width: 24, height: 24, fontSize: 13 })
            : step === 3 && p >= 0.1 && p < 0.4
            ? renderMiniCard(-18, -28, '2', '#ECFDF5', EMERALD, EMERALD, { width: 24, height: 24, fontSize: 13 })
            : undefined,
      };

      return (
        <g>
          <text x={COL_X[1]} y="132" textAnchor="middle" className="font-mono-num font-bold" fontSize="38" fill={isChampion ? '#F8FAFC' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5.5" paintOrder="stroke">1</text>
          <text x={COL_X[2]} y="132" textAnchor="middle" className="font-mono-num font-bold" fontSize="38" fill={isChampion ? '#F8FAFC' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5.5" paintOrder="stroke">3</text>
          <text x={COL_X[3]} y="132" textAnchor="middle" className="font-mono-num font-bold" fontSize="38" fill={isChampion ? '#F8FAFC' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5.5" paintOrder="stroke">2</text>

          {renderDotLift(showRoofDot, step === 2 && p >= 0.55 && p < 0.75, clamp01((p - 0.55) / 0.2))}

          {showWrong33 && (
            <g>
              <g
                transform={`translate(${shakeX + trapFling * 150}, ${-Math.sin(trapFling * Math.PI) * 56 + trapFling * 20}) rotate(${trapFling * 320}, ${COL_X[2]}, 74)`}
                opacity={step === 2 ? 1 - trapFling * 0.95 : 1}
              >
                <rect x={COL_X[1] - 15} y="54" width="30" height="32" rx="4" fill="#FEE2E2" stroke={RED_WARN} strokeWidth="2" strokeDasharray="3 2" />
                <text x={COL_X[1]} y="78" textAnchor="middle" className="font-game" fontSize="18" fill={RED_WARN}>?</text>
                <text x={COL_X[2]} y="82" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={RED_WARN} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">3</text>
                <circle cx={(COL_X[2] + COL_X[3]) / 2} cy="80" r="4.8" fill={RED_WARN} />
                <text x={COL_X[3]} y="82" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={RED_WARN} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">3</text>
              </g>
              {step === 1 && (
                <g transform="translate(18, 340)">
                  <rect x="0" y="0" width="196" height="26" rx="6" fill="#FEE2E2" stroke={RED_WARN} strokeWidth="2.2" />
                  <text x="98" y="17" textAnchor="middle" className="font-game" fontSize="11" fill={RED_WARN}>
                    앞 0. 빼먹으면 3.3 ❌ 대참사!
                  </text>
                </g>
              )}
            </g>
          )}

          {step === 1 && renderImpactBurst((COL_X[2] + COL_X[3]) / 2, 58, seg(p, 0.25, 0.72), '땡!', RED_WARN, 0.92)}
          {step === 2 && renderShatterShards((COL_X[2] + COL_X[3]) / 2, 74, p, 0.3, 0.6)}
          {step === 2 && renderBonkFist(jX + 8, jY - 8, (COL_X[2] + COL_X[3]) / 2, 74, p, 0.2, 0.42)}
          {step === 2 && renderImpactBurst((COL_X[2] + COL_X[3]) / 2, 66, seg(p, 0.26, 0.56), '빡!', RED_WARN, 0.96)}
          {step === 2 && renderImpactBurst(COL_X[1], 72, seg(p, 0.62, 0.92), '쿵!', ORANGE, 0.9)}

          {carryZeroBrick &&
            renderZeroBrick(
              lerp(jX - 18, COL_X[1], easeOutCubic(clamp01((p - 0.4) / 0.24))),
              lerp(jY - 8, 70, easeOutCubic(clamp01((p - 0.4) / 0.24))),
              false,
              0.92,
              'orange'
            )}
          {showZeroBrick && renderZeroBrick(COL_X[1], 70, isChampion, 1, 'orange')}
          {showQFirst3 && (
            <text x={COL_X[2]} y="82" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? GOLD_SUM : BLUE_Q} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">3</text>
          )}
          {showSub1 && renderMinusRow(1, 2, ['1', '2'], SLOT_Y[0].prodY, SLOT_Y[0].lineY, bracketRightX, isChampion ? '#E2E8F0' : BLUE_Q)}
          {showRem1 && (
            <text x={COL_X[2]} y={SLOT_Y[0].remY} textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? '#F8FAFC' : INK} stroke="#FFFFFF" strokeWidth="4.6" paintOrder="stroke">1</text>
          )}
          {showPull2 && (
            <text x={COL_X[3]} y={pull2Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? '#F8FAFC' : EMERALD} stroke="#FFFFFF" strokeWidth="4.6" paintOrder="stroke">2</text>
          )}
          {showQSecond3 && (
            <text x={COL_X[3]} y="82" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">3</text>
          )}
          {showSub2 && renderMinusRow(2, 3, ['1', '2'], SLOT_Y[1].prodY, SLOT_Y[1].lineY, bracketRightX, isChampion ? '#E2E8F0' : EMERALD)}
          {showRem0 && (
            <text x={COL_X[3]} y={SLOT_Y[1].remY} textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="4.6" paintOrder="stroke">0</text>
          )}

          {step === 3 && renderImpactBurst(COL_X[3], 66, seg(p, 0.5, 0.76), '탁!', EMERALD, 0.86)}
          {step === 3 && renderImpactBurst(COL_X[3], SLOT_Y[1].remY - 8, seg(p, 0.82, 1), '쾅!', EMERALD, 0.88)}
          {isChampion && renderImpactBurst(COL_X[2], 92, seg(p, 0.08, 0.52), '쾅!', '#D97706', 0.96)}

          {renderJollaman(
            jX,
            jY,
            0,
            0.7,
            0.7,
            isChampion,
            step === 3 && p < 0.38 ? [-18, -6] : undefined,
            undefined,
            jPose,
            jSweat,
            jOpts
          )}
        </g>
      );
    }

    // -----------------------------------------------------------------------
    // CASE 3: 6.24 ÷ 3 = 2.08 (전국 오답 1위 2.8❌ → 경광등+꿀밤 → 가운데 0 벽돌 2.08⭕)
    // -----------------------------------------------------------------------
    if (lessonId === 'decdiv_6_24_d3') {
      const showBaseMath = step >= 1;
      const trapFling = step === 2 ? seg(p, 0.28, 0.8) : 0;
      const showWrong8 = step === 1 || (step === 2 && trapFling < 0.99);
      const carryZeroBrick = step === 2 && p >= 0.4 && p < 0.62;
      const showZeroBrick = (step === 2 && p >= 0.62) || step >= 3;
      const pull4T = step === 3 ? clamp01((p - 0.1) / 0.28) : step >= 4 ? 1 : 0;
      const showPull4 = step === 1 || (step === 2 && p < 0.35) || (step === 3 && p >= 0.1) || step >= 4;
      const pull4Y = step === 3 && p < 0.38 ? lerp(132, SLOT_Y[0].remY, easeInOutCubic(pull4T)) : SLOT_Y[0].remY;
      const showQ8Fixed = (step === 3 && p >= 0.54) || step >= 4;
      const showSub2 = (step === 3 && p >= 0.7) || step >= 4;
      const showRem0 = (step === 3 && p >= 0.86) || step >= 4;
      const shakeX = step === 2 && p >= 0.2 && p < 0.34 ? Math.sin(p * 110) * 3.5 : 0;

      const jX =
        step === 2 && p < 0.46
          ? lerp(308, 300, clamp01(p / 0.16))
          : step === 2 && p < 0.74
          ? lerp(300, COL_X[2] + 24, clamp01((p - 0.46) / 0.16))
          : step === 3 && p < 0.52
          ? COL_X[3] + 20
          : 308;
      const jY =
        step === 2 && p < 0.16
          ? lerp(392, 148, easeOutCubic(p / 0.16))
          : step === 2 && p < 0.44
          ? 148
          : step === 2 && p < 0.74
          ? lerp(148, 392, (p - 0.44) / 0.3)
          : step === 3 && p < 0.1
          ? lerp(392, 126, easeOutCubic(p / 0.1))
          : step === 3 && p < 0.38
          ? pull4Y - 8
          : step === 3 && p < 0.52
          ? lerp(SLOT_Y[0].remY - 8, 392, (p - 0.38) / 0.14)
          : isChampion
          ? 376 - Math.abs(Math.sin(p * Math.PI * 3)) * 16
          : 392;
      const jPose: JollamanPose =
        step === 1
          ? 'panic'
          : (step === 2 && p < 0.62) || (step === 3 && p < 0.42)
          ? 'strain'
          : step >= 2
          ? 'happy'
          : 'normal';
      const jSweat = step === 1 || (step === 2 && p < 0.62) || (step === 3 && p < 0.42);
      const jOpts = {
        bonkHammer:
          step === 2 && p >= 0.14 && p < 0.44
            ? { swing: Math.sin(seg(p, 0.14, 0.38) * Math.PI) }
            : undefined,
        carryNode:
          step === 2 && p >= 0.4 && p < 0.62
            ? renderMiniCard(-18, -30, '0', '#FEE2E2', RED_WARN, RED_WARN, { width: 24, height: 24, fontSize: 13 })
            : step === 3 && p >= 0.1 && p < 0.4
            ? renderMiniCard(-18, -28, '4', '#ECFDF5', EMERALD, EMERALD, { width: 24, height: 24, fontSize: 13 })
            : undefined,
      };

      return (
        <g>
          <text x={COL_X[1]} y="132" textAnchor="middle" className="font-mono-num font-bold" fontSize="38" fill={isChampion ? '#F8FAFC' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5.5" paintOrder="stroke">6</text>
          <text x={COL_X[2]} y="132" textAnchor="middle" className="font-mono-num font-bold" fontSize="38" fill={isChampion ? '#F8FAFC' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5.5" paintOrder="stroke">2</text>
          <text x={COL_X[3]} y="132" textAnchor="middle" className="font-mono-num font-bold" fontSize="38" fill={isChampion ? '#F8FAFC' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5.5" paintOrder="stroke">4</text>

          {renderDotLift(step >= 1, false, 1)}

          {showBaseMath && (
            <g>
              <text x={COL_X[1]} y="82" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? GOLD_SUM : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">2</text>
              {renderMinusRow(1, 1, ['6'], SLOT_Y[0].prodY, SLOT_Y[0].lineY, bracketRightX, isChampion ? '#E2E8F0' : INK)}
              <text x={COL_X[2]} y={SLOT_Y[0].remY} textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? '#F8FAFC' : step === 2 ? RED_WARN : INK} stroke="#FFFFFF" strokeWidth="4.6" paintOrder="stroke">2</text>
            </g>
          )}

          {showWrong8 && (
            <g>
              <g
                transform={`translate(${shakeX + trapFling * 145}, ${-Math.sin(trapFling * Math.PI) * 58 + trapFling * 18}) rotate(${trapFling * 350}, ${COL_X[2]}, 74)`}
                opacity={step === 2 ? 1 - trapFling * 0.95 : 1}
              >
                <text x={COL_X[2]} y="82" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={RED_WARN} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">8</text>
              </g>
              {step === 1 && (
                <g transform="translate(18, 340)">
                  <rect x="0" y="0" width="218" height="26" rx="6" fill="#FEE2E2" stroke={RED_WARN} strokeWidth="2.2" />
                  <text x="109" y="17" textAnchor="middle" className="font-game" fontSize="11" fill={RED_WARN}>
                    전국 오답 1위!! 2.8 ❌ (2.08!)
                  </text>
                </g>
              )}
            </g>
          )}

          {step === 1 && renderImpactBurst(COL_X[2], 58, seg(p, 0.25, 0.72), '땡!', RED_WARN, 0.92)}
          {step === 2 && renderShatterShards(COL_X[2], 74, p, 0.3, 0.6)}
          {step === 2 && renderBonkFist(jX - 8, jY - 8, COL_X[2], 74, p, 0.2, 0.42)}
          {step === 2 && renderImpactBurst(COL_X[2], 66, seg(p, 0.26, 0.56), '빡!', RED_WARN, 0.96)}
          {step === 2 && renderImpactBurst(COL_X[2], 74, seg(p, 0.62, 0.92), '쿵!', RED_WARN, 0.9)}

          {carryZeroBrick &&
            renderZeroBrick(
              lerp(jX - 18, COL_X[2], easeOutCubic(clamp01((p - 0.4) / 0.22))),
              lerp(jY - 8, 70, easeOutCubic(clamp01((p - 0.4) / 0.22))),
              false,
              0.92,
              'red'
            )}
          {showZeroBrick && renderZeroBrick(COL_X[2], 70, isChampion, 1, 'red')}

          {showPull4 && (
            <text x={COL_X[3]} y={pull4Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? '#F8FAFC' : EMERALD} stroke="#FFFFFF" strokeWidth="4.6" paintOrder="stroke">4</text>
          )}
          {showQ8Fixed && (
            <text x={COL_X[3]} y="82" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">8</text>
          )}
          {showSub2 && (
            <g>
              {renderMinusRow(2, 3, ['2', '4'], SLOT_Y[1].prodY, SLOT_Y[1].lineY, bracketRightX, isChampion ? '#E2E8F0' : EMERALD)}
            </g>
          )}
          {showRem0 && (
            <text x={COL_X[3]} y={SLOT_Y[1].remY} textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="4.6" paintOrder="stroke">0</text>
          )}

          {step === 3 && renderImpactBurst(COL_X[3], 66, seg(p, 0.5, 0.76), '탁!', EMERALD, 0.86)}
          {step === 3 && renderImpactBurst(COL_X[3], SLOT_Y[1].remY - 8, seg(p, 0.82, 1), '쾅!', EMERALD, 0.88)}
          {isChampion && renderImpactBurst(COL_X[2], 92, seg(p, 0.08, 0.52), '쾅!', '#D97706', 0.96)}

          {renderJollaman(
            jX,
            jY,
            0,
            0.7,
            0.7,
            isChampion,
            step === 3 && p < 0.38 ? [-18, -6] : undefined,
            undefined,
            jPose,
            jSweat,
            jOpts
          )}
        </g>
      );
    }

    // -----------------------------------------------------------------------
    // CASE 4: 8.6 ÷ 4 = 2.15 (나머지 2 멈춤❌ → 경광등+꿀밤 → 8.60 숨은 0 내려 2.15⭕)
    // ** 몫 옆 '… 2' 절대 표기 금지 규칙 준수! **
    // -----------------------------------------------------------------------
    if (lessonId === 'decdiv_8_6_d4') {
      const showBaseMath = step >= 1;
      const trapFling = step === 2 ? seg(p, 0.28, 0.8) : 0;
      const showWrongStop = step === 1 || (step === 2 && trapFling < 0.99);
      const showHiddenZeroTop = (step === 2 && p >= 0.62) || step >= 3;
      const pull0T = step === 3 ? clamp01((p - 0.1) / 0.28) : step >= 4 ? 1 : 0;
      const showPull0 = (step === 3 && p >= 0.1) || step >= 4;
      const pull0Y = step === 3 && p < 0.38 ? lerp(132, SLOT_Y[1].remY, easeInOutCubic(pull0T)) : SLOT_Y[1].remY;
      const showQ5 = (step === 3 && p >= 0.54) || step >= 4;
      const showSub3 = (step === 3 && p >= 0.7) || step >= 4;
      const showRem0 = (step === 3 && p >= 0.86) || step >= 4;
      const shakeX = step === 2 && p >= 0.2 && p < 0.34 ? Math.sin(p * 110) * 3.5 : 0;

      const jX =
        step === 2 && p < 0.46
          ? lerp(318, 232, clamp01(p / 0.16))
          : step === 2 && p < 0.74
          ? lerp(232, COL_X[3] + 22, clamp01((p - 0.46) / 0.16))
          : step === 3 && p < 0.52
          ? COL_X[3] + 20
          : 318;
      const jY =
        step === 2 && p < 0.16
          ? lerp(392, 150, easeOutCubic(p / 0.16))
          : step === 2 && p < 0.44
          ? 150
          : step === 2 && p < 0.74
          ? lerp(150, 392, (p - 0.44) / 0.3)
          : step === 3 && p < 0.1
          ? lerp(392, 126, easeOutCubic(p / 0.1))
          : step === 3 && p < 0.38
          ? pull0Y - 8
          : step === 3 && p < 0.52
          ? lerp(SLOT_Y[1].remY - 8, 392, (p - 0.38) / 0.14)
          : isChampion
          ? 376 - Math.abs(Math.sin(p * Math.PI * 3)) * 16
          : 392;
      const trapPose: JollamanPose =
        step === 1
          ? 'panic'
          : (step === 2 && p < 0.6) || (step === 3 && p < 0.42)
          ? 'strain'
          : step >= 2
          ? 'happy'
          : 'normal';
      const trapSweat = step === 1 || (step === 2 && p < 0.6) || (step === 3 && p < 0.42);
      const trapOpts = {
        bonkHammer:
          step === 2 && p >= 0.14 && p < 0.44
            ? { swing: Math.sin(seg(p, 0.14, 0.38) * Math.PI) }
            : undefined,
        carryNode:
          step === 2 && p >= 0.42 && p < 0.64
            ? renderMiniCard(-18, -30, '0', '#FFEDD5', ORANGE, ORANGE, { width: 24, height: 24, fontSize: 13 })
            : step === 3 && p >= 0.1 && p < 0.4
            ? renderMiniCard(-18, -28, '0', '#FFEDD5', ORANGE, ORANGE, { width: 24, height: 24, fontSize: 13 })
            : undefined,
      };

      return (
        <g>
          <text x={COL_X[1]} y="132" textAnchor="middle" className="font-mono-num font-bold" fontSize="38" fill={isChampion ? '#F8FAFC' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5.5" paintOrder="stroke">8</text>
          <text x={COL_X[2]} y="132" textAnchor="middle" className="font-mono-num font-bold" fontSize="38" fill={isChampion ? '#F8FAFC' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5.5" paintOrder="stroke">6</text>

          {renderDotLift(step >= 1, false, 1)}

          {showBaseMath && (
            <g>
              <text x={COL_X[1]} y="82" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? GOLD_SUM : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">2</text>
              <text x={COL_X[2]} y="82" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? GOLD_SUM : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">1</text>
              {renderMinusRow(1, 1, ['8'], SLOT_Y[0].prodY, SLOT_Y[0].lineY, bracketRightX, isChampion ? '#E2E8F0' : INK)}
              <text x={COL_X[2]} y={SLOT_Y[0].remY} textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? '#F8FAFC' : INK} stroke="#FFFFFF" strokeWidth="4.6" paintOrder="stroke">6</text>
              {renderMinusRow(2, 2, ['4'], SLOT_Y[1].prodY, SLOT_Y[1].lineY, bracketRightX, isChampion ? '#E2E8F0' : INK)}
              <text x={COL_X[2]} y={SLOT_Y[1].remY} textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? '#F8FAFC' : RED_WARN} stroke="#FFFFFF" strokeWidth="4.6" paintOrder="stroke">2</text>
            </g>
          )}

          {showWrongStop && (
            <g>
              {/* Glowing red question box on empty .01 quotient slot (NO '… 2' next to quotient!) */}
              <g
                transform={`translate(${shakeX + trapFling * 145}, ${-Math.sin(trapFling * Math.PI) * 58 + trapFling * 18}) rotate(${trapFling * 330}, ${COL_X[3]}, 70)`}
                opacity={step === 2 ? 1 - trapFling * 0.95 : 1}
              >
                <rect x={COL_X[3] - 15} y="54" width="30" height="32" rx="4" fill="#FEE2E2" stroke={RED_WARN} strokeWidth="2.2" strokeDasharray="3 2" />
                <text x={COL_X[3]} y="78" textAnchor="middle" className="font-game" fontSize="18" fill={RED_WARN}>?</text>
              </g>
              {step === 1 && (
                <g transform="translate(18, 340)">
                  <rect x="0" y="0" width="224" height="26" rx="6" fill="#FEE2E2" stroke={RED_WARN} strokeWidth="2.2" />
                  <text x="112" y="17" textAnchor="middle" className="font-game" fontSize="11" fill={RED_WARN}>
                    나머지 2 남기고 끝?! 숨은 0 내려!
                  </text>
                </g>
              )}
            </g>
          )}

          {step === 1 && renderImpactBurst(COL_X[3], 56, seg(p, 0.25, 0.72), '땡!', RED_WARN, 0.92)}
          {step === 2 && renderShatterShards(COL_X[3], 74, p, 0.3, 0.6)}
          {step === 2 && renderBonkFist(jX + 8, jY - 8, COL_X[3], 74, p, 0.2, 0.42)}
          {step === 2 && renderImpactBurst(COL_X[3], 66, seg(p, 0.26, 0.56), '빡!', RED_WARN, 0.96)}
          {step === 2 && renderImpactBurst(COL_X[3], 122, seg(p, 0.62, 0.92), '쿵!', ORANGE, 0.9)}

          {showHiddenZeroTop && renderZeroBrick(COL_X[3], 122, isChampion, 0.92, 'orange')}
          {showPull0 && (
            <text x={COL_X[3]} y={pull0Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? '#F8FAFC' : ORANGE} stroke="#FFFFFF" strokeWidth="4.6" paintOrder="stroke">0</text>
          )}
          {showQ5 && (
            <text x={COL_X[3]} y="82" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">5</text>
          )}
          {showSub3 && renderMinusRow(2, 3, ['2', '0'], SLOT_Y[2].prodY, SLOT_Y[2].lineY, bracketRightX, isChampion ? '#E2E8F0' : EMERALD)}
          {showRem0 && (
            <text x={COL_X[3]} y={SLOT_Y[2].remY} textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="4.6" paintOrder="stroke">0</text>
          )}

          {step === 3 && renderImpactBurst(COL_X[3], 66, seg(p, 0.5, 0.76), '탁!', EMERALD, 0.86)}
          {step === 3 && renderImpactBurst(COL_X[3], SLOT_Y[2].remY - 8, seg(p, 0.82, 1), '쾅!', EMERALD, 0.88)}
          {isChampion && renderImpactBurst(COL_X[2], 92, seg(p, 0.08, 0.52), '쾅!', '#D97706', 0.96)}

          {renderJollaman(
            jX,
            jY,
            0,
            0.68,
            0.68,
            isChampion,
            step === 3 && p < 0.38 ? [-18, -6] : undefined,
            undefined,
            trapPose,
            trapSweat,
            trapOpts
          )}
        </g>
      );
    }

    // -----------------------------------------------------------------------
    // CASE 5: 3 ÷ 4 = 0.75 (7.5 ❌ → 경광등+꿀밤 → 3.00 변신 + 0.75 ⭕)
    // -----------------------------------------------------------------------
    if (lessonId === 'decdiv_3_d4') {
      const trapFling = step === 2 ? seg(p, 0.28, 0.8) : 0;
      const showWrong75 = step === 1 || (step === 2 && trapFling < 0.99);
      const showFixedBricks = (step === 2 && p >= 0.56) || step >= 3;
      const showQ7 = (step === 2 && p >= 0.74) || step >= 3;
      const showSub1 = (step === 2 && p >= 0.84) || step >= 3;
      const showRem2 = (step === 2 && p >= 0.9) || step >= 3;

      const showZeroHunTop = (step === 2 && p >= 0.64) || step >= 3;
      const pull02T = step === 3 ? clamp01((p - 0.12) / 0.26) : step >= 4 ? 1 : 0;
      const showPull02 = (step === 3 && p >= 0.12) || step >= 4;
      const pull02Y = step === 3 && p < 0.38 ? lerp(132, SLOT_Y[0].remY, easeInOutCubic(pull02T)) : SLOT_Y[0].remY;
      const showQ5 = (step === 3 && p >= 0.54) || step >= 4;
      const showSub2 = (step === 3 && p >= 0.7) || step >= 4;
      const showRem0 = (step === 3 && p >= 0.86) || step >= 4;
      const shakeX = step === 2 && p >= 0.2 && p < 0.34 ? Math.sin(p * 110) * 3.5 : 0;

      const jX =
        step === 2 && p < 0.46
          ? lerp(312, 232, clamp01(p / 0.16))
          : step === 2 && p < 0.74
          ? lerp(232, COL_X[1] + 24, clamp01((p - 0.46) / 0.16))
          : step === 3 && p < 0.5
          ? COL_X[3] + 20
          : 312;
      const jY =
        step === 2 && p < 0.16
          ? lerp(392, 148, easeOutCubic(p / 0.16))
          : step === 2 && p < 0.44
          ? 148
          : step === 2 && p < 0.74
          ? lerp(148, 392, (p - 0.44) / 0.3)
          : step === 3 && p < 0.12
          ? lerp(392, 126, easeOutCubic(p / 0.12))
          : step === 3 && p < 0.38
          ? pull02Y - 8
          : step === 3 && p < 0.5
          ? lerp(SLOT_Y[0].remY - 8, 392, (p - 0.38) / 0.12)
          : isChampion
          ? 376 - Math.abs(Math.sin(p * Math.PI * 3)) * 16
          : 392;
      const natPose: JollamanPose =
        step === 1
          ? 'panic'
          : (step === 2 && p < 0.58) || (step === 3 && p < 0.42)
          ? 'strain'
          : step >= 2
          ? 'happy'
          : 'normal';
      const natSweat = step === 1 || (step === 2 && p < 0.58) || (step === 3 && p < 0.42);
      const natOpts = {
        bonkHammer:
          step === 2 && p >= 0.14 && p < 0.44
            ? { swing: Math.sin(seg(p, 0.14, 0.38) * Math.PI) }
            : undefined,
        carryNode:
          step === 2 && p >= 0.42 && p < 0.62
            ? renderMiniCard(-18, -30, '0', '#FFEDD5', ORANGE, ORANGE, { width: 24, height: 24, fontSize: 13 })
            : step === 3 && p >= 0.12 && p < 0.4
            ? renderMiniCard(-18, -28, '0', '#FFEDD5', ORANGE, ORANGE, { width: 24, height: 24, fontSize: 13 })
            : undefined,
      };

      return (
        <g>
          <text x={COL_X[1]} y="132" textAnchor="middle" className="font-mono-num font-bold" fontSize="38" fill={isChampion ? '#F8FAFC' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5.5" paintOrder="stroke">3</text>

          {renderDotLift(showFixedBricks, step === 2 && p >= 0.44 && p < 0.62, clamp01((p - 0.44) / 0.18))}

          {showWrong75 && (
            <g>
              <g
                transform={`translate(${shakeX + trapFling * 145}, ${-Math.sin(trapFling * Math.PI) * 58 + trapFling * 18}) rotate(${trapFling * 340}, ${DOT_RAIL_X}, 74)`}
                opacity={step === 2 ? 1 - trapFling * 0.95 : 1}
              >
                <text x={COL_X[1]} y="82" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={RED_WARN} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">7</text>
                <circle cx={DOT_RAIL_X} cy="80" r="4.8" fill={RED_WARN} />
                <text x={COL_X[2]} y="82" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={RED_WARN} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">5</text>
              </g>
              {step === 1 && (
                <g transform="translate(18, 340)">
                  <rect x="0" y="0" width="222" height="26" rx="6" fill="#FEE2E2" stroke={RED_WARN} strokeWidth="2.2" />
                  <text x="111" y="17" textAnchor="middle" className="font-game" fontSize="11" fill={RED_WARN}>
                    3 &lt; 4인데 7.5 ❌?! 앞 0. 빠졌다!
                  </text>
                </g>
              )}
            </g>
          )}

          {step === 1 && renderImpactBurst(DOT_RAIL_X, 58, seg(p, 0.25, 0.72), '땡!', RED_WARN, 0.92)}
          {step === 2 && renderShatterShards(DOT_RAIL_X, 74, p, 0.3, 0.6)}
          {step === 2 && renderBonkFist(jX + 8, jY - 8, DOT_RAIL_X, 74, p, 0.2, 0.42)}
          {step === 2 && renderImpactBurst(DOT_RAIL_X, 66, seg(p, 0.26, 0.56), '빡!', RED_WARN, 0.96)}
          {step === 2 && renderImpactBurst(COL_X[1], 72, seg(p, 0.56, 0.88), '쿵!', ORANGE, 0.9)}

          {showFixedBricks && (
            <g>
              {renderZeroBrick(COL_X[1], 70, isChampion, 1, 'orange')}
              {renderZeroBrick(COL_X[2], 122, isChampion, 0.9, 'orange')}
            </g>
          )}
          {showZeroHunTop && renderZeroBrick(COL_X[3], 122, isChampion, 0.9, 'orange')}

          {showQ7 && (
            <text x={COL_X[2]} y="82" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? GOLD_SUM : BLUE_Q} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">7</text>
          )}
          {showSub1 && renderMinusRow(1, 2, ['2', '8'], SLOT_Y[0].prodY, SLOT_Y[0].lineY, bracketRightX, isChampion ? '#E2E8F0' : BLUE_Q)}
          {showRem2 && (
            <text x={COL_X[2]} y={SLOT_Y[0].remY} textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? '#F8FAFC' : INK} stroke="#FFFFFF" strokeWidth="4.6" paintOrder="stroke">2</text>
          )}

          {showPull02 && (
            <text x={COL_X[3]} y={pull02Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? '#F8FAFC' : ORANGE} stroke="#FFFFFF" strokeWidth="4.6" paintOrder="stroke">0</text>
          )}
          {showQ5 && (
            <text x={COL_X[3]} y="82" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">5</text>
          )}
          {showSub2 && renderMinusRow(2, 3, ['2', '0'], SLOT_Y[1].prodY, SLOT_Y[1].lineY, bracketRightX, isChampion ? '#E2E8F0' : EMERALD)}
          {showRem0 && (
            <text x={COL_X[3]} y={SLOT_Y[1].remY} textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="4.6" paintOrder="stroke">0</text>
          )}

          {step === 3 && renderImpactBurst(COL_X[3], 66, seg(p, 0.5, 0.76), '탁!', EMERALD, 0.86)}
          {step === 3 && renderImpactBurst(COL_X[3], SLOT_Y[1].remY - 8, seg(p, 0.82, 1), '쾅!', EMERALD, 0.88)}
          {isChampion && renderImpactBurst(COL_X[2], 92, seg(p, 0.08, 0.52), '쾅!', '#D97706', 0.96)}

          {renderJollaman(
            jX,
            jY,
            0,
            0.68,
            0.68,
            isChampion,
            step === 3 && p < 0.38 ? [-18, -6] : undefined,
            undefined,
            natPose,
            natSweat,
            natOpts
          )}
        </g>
      );
    }

    // -----------------------------------------------------------------------
    // CASE 6: 15.6 ÷ 3 = 5.2 (8차시 · 15÷3=5 어림으로 점 위치 확정: 52❌ → 5.2⭕)
    // -----------------------------------------------------------------------
    const showSub1 = (step === 1 && p >= 0.22) || step >= 2;
    const trapFling = step === 2 ? seg(p, 0.28, 0.8) : 0;
    const showWrong52 = step === 1 || (step === 2 && trapFling < 0.99);
    const liftDotT = step === 2 && p >= 0.45 ? clamp01((p - 0.45) / 0.36) : step >= 3 ? 1 : 0;
    const showRoofDot = (step === 2 && p >= 0.8) || step >= 3;
    const showQ5 = (step === 2 && p >= 0.56) || step >= 3;
    const pull6T = step === 3 ? clamp01((p - 0.1) / 0.28) : step >= 4 ? 1 : 0;
    const showPull6 = (step === 3 && p >= 0.1) || step >= 4;
    const pull6Y = step === 3 && p < 0.38 ? lerp(132, SLOT_Y[0].remY, easeInOutCubic(pull6T)) : SLOT_Y[0].remY;
    const showQ2 = (step === 3 && p >= 0.54) || step >= 4;
    const showSub2 = (step === 3 && p >= 0.7) || step >= 4;
    const showRem0 = (step === 3 && p >= 0.86) || step >= 4;
    const shakeX = step === 2 && p >= 0.2 && p < 0.34 ? Math.sin(p * 110) * 3.5 : 0;

    const jX =
      step === 2 && p < 0.46
        ? lerp(280, 268, clamp01(p / 0.16))
        : step === 2 && p < 0.86
        ? lerp(268, DOT_RAIL_X + 24, clamp01((p - 0.46) / 0.16))
        : step === 3 && p < 0.54
        ? COL_X[2] + 22
        : 280;
    const jY =
      step === 2 && p < 0.16
        ? lerp(392, 150, easeOutCubic(p / 0.16))
        : step === 2 && p < 0.44
        ? 150
        : step === 2 && p < 0.6
        ? lerp(150, 392, (p - 0.44) / 0.16)
        : step === 2 && p < 0.86
        ? 392 - Math.sin(((p - 0.6) / 0.26) * Math.PI) * 190
        : step === 3 && p < 0.1
        ? lerp(392, 126, easeOutCubic(p / 0.1))
        : step === 3 && p < 0.38
        ? pull6Y - 8
        : step === 3 && p < 0.54
        ? lerp(SLOT_Y[0].remY - 8, 392, (p - 0.38) / 0.16)
        : isChampion
        ? 376 - Math.abs(Math.sin(p * Math.PI * 3)) * 16
        : 392;
    const estPose: JollamanPose =
      step === 1
        ? 'panic'
        : (step === 2 && p < 0.55) || (step === 3 && p < 0.42)
        ? 'strain'
        : step >= 2
        ? 'happy'
        : 'normal';
    const estSweat = step === 1 || (step === 2 && p < 0.55) || (step === 3 && p < 0.42);
    const estOpts = {
      bonkHammer:
        step === 2 && p >= 0.14 && p < 0.44
          ? { swing: Math.sin(seg(p, 0.14, 0.38) * Math.PI) }
          : undefined,
      carryNode:
        step === 2 && p >= 0.46 && p < 0.82
          ? renderMiniCard(-18, -30, '.', '#FEF3C7', ORANGE, RED_WARN, { width: 22, height: 22, fontSize: 16 })
          : step === 3 && p >= 0.1 && p < 0.4
          ? renderMiniCard(-18, -28, '6', '#ECFDF5', EMERALD, EMERALD, { width: 24, height: 24, fontSize: 13 })
          : undefined,
    };

    return (
      <g>
        <text x={COL_X[0]} y="132" textAnchor="middle" className="font-mono-num font-bold" fontSize="38" fill={isChampion ? '#F8FAFC' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5.5" paintOrder="stroke">1</text>
        <text x={COL_X[1]} y="132" textAnchor="middle" className="font-mono-num font-bold" fontSize="38" fill={isChampion ? '#F8FAFC' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5.5" paintOrder="stroke">5</text>
        <text x={COL_X[2]} y="132" textAnchor="middle" className="font-mono-num font-bold" fontSize="38" fill={isChampion ? '#F8FAFC' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5.5" paintOrder="stroke">6</text>

        {/* Estimate Thought Chip on Step 0 & Step 2..3 */}
        {(step === 0 || (step === 2 && p >= 0.45) || step === 3) && (
          <g transform="translate(242, 152)">
            <rect x="0" y="0" width="96" height="44" rx="8" fill="#FFFFFF" stroke={BLUE_Q} strokeWidth="2.2" />
            <text x="48" y="18" textAnchor="middle" className="font-game" fontSize="10" fill="#475569">
              어림 15÷3
            </text>
            <text x="48" y="36" textAnchor="middle" className="font-mono-num font-bold" fontSize="14" fill={BLUE_Q}>
              ≈ 5 근처!
            </text>
          </g>
        )}

        {renderDotLift(showRoofDot, step === 2 && p >= 0.45 && p < 0.82, liftDotT)}

        {showSub1 && renderMinusRow(0, 1, ['1', '5'], SLOT_Y[0].prodY, SLOT_Y[0].lineY, bracketRightX, isChampion ? '#E2E8F0' : BLUE_Q)}

        {showWrong52 && (
          <g>
            <g
              transform={`translate(${shakeX + trapFling * 145}, ${-Math.sin(trapFling * Math.PI) * 58 + trapFling * 18}) rotate(${trapFling * 340}, ${DOT_RAIL_X}, 74)`}
              opacity={step === 2 ? 1 - trapFling * 0.95 : 1}
            >
              <text x={COL_X[1]} y="82" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={RED_WARN} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">5</text>
              <text x={COL_X[2]} y="82" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={RED_WARN} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">2</text>
            </g>
            {step === 1 && (
              <g transform="translate(18, 340)">
                <rect x="0" y="0" width="222" height="26" rx="6" fill="#FEE2E2" stroke={RED_WARN} strokeWidth="2.2" />
                <text x="111" y="17" textAnchor="middle" className="font-game" fontSize="11" fill={RED_WARN}>
                  어림 5인데 52 ❌는 10배 뻥튀기!
                </text>
              </g>
            )}
          </g>
        )}

        {step === 1 && renderImpactBurst(DOT_RAIL_X, 58, seg(p, 0.25, 0.72), '땡!', RED_WARN, 0.92)}
        {step === 2 && renderShatterShards(DOT_RAIL_X, 74, p, 0.3, 0.6)}
        {step === 2 && renderBonkFist(jX - 8, jY - 8, DOT_RAIL_X, 74, p, 0.2, 0.42)}
        {step === 2 && renderImpactBurst(DOT_RAIL_X, 66, seg(p, 0.26, 0.56), '빡!', RED_WARN, 0.96)}
        {step === 2 && renderImpactBurst(DOT_RAIL_X, 88, seg(p, 0.76, 1), '쏙!', ORANGE, 0.88)}

        {showQ5 && (
          <text x={COL_X[1]} y="82" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? GOLD_SUM : BLUE_Q} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">5</text>
        )}
        {showPull6 && (
          <text x={COL_X[2]} y={pull6Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? '#F8FAFC' : EMERALD} stroke="#FFFFFF" strokeWidth="4.6" paintOrder="stroke">6</text>
        )}
        {showQ2 && (
          <text x={COL_X[2]} y="82" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">2</text>
        )}
        {showSub2 && renderMinusRow(2, 2, ['6'], SLOT_Y[1].prodY, SLOT_Y[1].lineY, bracketRightX, isChampion ? '#E2E8F0' : EMERALD)}
        {showRem0 && (
          <text x={COL_X[2]} y={SLOT_Y[1].remY} textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="4.6" paintOrder="stroke">0</text>
        )}

        {step === 3 && renderImpactBurst(COL_X[2], 66, seg(p, 0.5, 0.76), '탁!', EMERALD, 0.86)}
        {step === 3 && renderImpactBurst(COL_X[2], SLOT_Y[1].remY - 8, seg(p, 0.82, 1), '쾅!', EMERALD, 0.88)}
        {isChampion && renderImpactBurst(COL_X[2], 92, seg(p, 0.08, 0.52), '쾅!', '#D97706', 0.96)}

        {renderJollaman(
          jX,
          jY,
          0,
          0.7,
          0.7,
          isChampion,
          step === 3 && p < 0.38 ? [-18, -6] : undefined,
          undefined,
          estPose,
          estSweat,
          estOpts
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
                soundEnabled ? 'bg-emerald-600 text-white' : 'bg-white hover:bg-slate-100 text-slate-800'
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
            aria-label={`${config.problemLabel} 3:4 제이맨 소수의 나눗셈 쇼츠`}
          >
            <defs>
              <linearGradient id="jdecdiv-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="72%" stopColor="#BAE6FD" />
                <stop offset="100%" stopColor="#E0F2FE" />
              </linearGradient>
              <linearGradient id="jdecdiv-night" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0F172A" />
                <stop offset="100%" stopColor="#1E293B" />
              </linearGradient>
            </defs>

            <rect x="0" y="0" width="360" height="480" fill={isChampion ? 'url(#jdecdiv-night)' : 'url(#jdecdiv-sky)'} />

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
                <ellipse cx="64" cy="64" rx="30" ry="13" />
                <ellipse cx="86" cy="58" rx="20" ry="11" />
                <ellipse cx="294" cy="60" rx="32" ry="14" />
                <ellipse cx="316" cy="66" rx="20" ry="10" />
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

            {/* Place-Value Rails (십, 일, 0.1, 0.01) */}
            {(['십', '일', '0.1', '0.01'] as const).map((label, idx) => {
              if (idx === 0 && !hasTensCol) return null;
              if (idx === 3 && !hasHunCol) return null;
              return (
                <g key={`dd-rail-${label}`}>
                  <line
                    x1={COL_X[idx]}
                    y1="44"
                    x2={COL_X[idx]}
                    y2="412"
                    stroke={isChampion ? 'rgba(250,204,21,0.16)' : 'rgba(255,255,255,0.52)'}
                    strokeWidth="1.4"
                    strokeDasharray="4 4"
                  />
                  <text
                    x={COL_X[idx]}
                    y="37"
                    textAnchor="middle"
                    className="font-game"
                    fontSize="10.5"
                    fill={isChampion ? '#FDE047' : '#334155'}
                  >
                    {label}
                  </text>
                </g>
              );
            })}

            {/* Division Bracket ')' & Roof */}
            <path
              d={`M ${bracketLeftX - 8} 142 Q ${bracketLeftX + 12} 118 ${bracketLeftX + 2} 95 L ${bracketRightX} 95`}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <path
              d={`M ${bracketLeftX - 8} 142 Q ${bracketLeftX + 12} 118 ${bracketLeftX + 2} 95 L ${bracketRightX} 95`}
              fill="none"
              stroke={isChampion ? GOLD_SUM : INK}
              strokeWidth="3.6"
              strokeLinecap="round"
            />

            {/* Divisor (no '단' suffix, matching 4-1-3 Bible) */}
            <text
              x={divX}
              y="132"
              textAnchor="middle"
              className="font-mono-num font-bold"
              fontSize="38"
              fill={isChampion ? GOLD_SUM : INK}
              stroke={isChampion ? INK : '#FFFFFF'}
              strokeWidth="5.5"
              paintOrder="stroke"
            >
              {divisorVal}
            </text>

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
              {isChampion && renderChampionSparks(296, 372, p)}
            </g>

            {/* Gold Verification Badge on Champion Step */}
            {isChampion && p >= 0.2 && (
              <g transform={`translate(14, ${goldBannerY})`} opacity={clamp01((p - 0.2) / 0.25)}>
                <rect x="0" y="0" width="256" height="36" rx="8" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2.6" />
                <text x="128" y="23" textAnchor="middle" className="font-game" fontSize="12.5" fill="#92400E">
                  확인: {verifyEquationText}
                </text>
              </g>
            )}

            {/* Bottom TIP Bar */}
            <g transform="translate(12, 438)">
              <rect x="0" y="0" width="336" height="32" rx="6" fill="#0F172A" stroke="#334155" strokeWidth="1.6" />
              <text
                x="168"
                y="20"
                textAnchor="middle"
                className="font-game"
                fontSize={activeMeta.tipBar.length > 27 ? '10.1' : activeMeta.tipBar.length > 23 ? '10.4' : '10.8'}
                fill={GOLD_SUM}
              >
                {activeMeta.tipBar}
              </text>
            </g>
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
