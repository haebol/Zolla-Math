import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Gauge, Play, Volume2, VolumeX } from 'lucide-react';
import { cartoonAudio } from '../utils/cartoonAudioEngine';
import { CartoonSfxCue } from '../data/fractionVideoScripts';
import { FracMulLessonId, getFracMulLessonConfig } from '../data/fracMulLessonConfigs';
import { ShortsCompactControlBar } from './ShortsCompactControlBar';

interface FracMulShortsPlayerProps {
  lessonId: FracMulLessonId;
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
const VIOLET = '#7C3AED';
const GOLD_SUM = '#FACC15';

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const seg = (p: number, a: number, b: number) => clamp01((p - a) / Math.max(0.0001, b - a));
const lerp = (a: number, b: number, t: number) => a + (b - a) * clamp01(t);
const easeOutCubic = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);

const easeInOutCubic = (t: number) => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};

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

const FRACMUL_STEP0_HINTS: Record<
  FracMulLessonId,
  { bubble: string; line1: string; line2: string; warn?: string }
> = {
  fracmul_why_cancel: {
    bubble: '그냥 곱하면 너무 커!',
    line1: '곱하기 전에 위↔아래',
    line2: '미리 약분하면 깃털 무게!',
  },
  fracmul_frac_x_whole: {
    bubble: '자연수 2는 어디에 곱해?',
    line1: '분모 4는 그대로 잠그고',
    line2: '자연수 2는 분자 위로 쏙!',
  },
  fracmul_whole_denom_trap: {
    bubble: '분모에도 ×2 할까?',
    line1: '분모에 곱하면 큰일나!',
    line2: '분모는 잠그고 위(분자)만 ×2!',
    warn: '앗! 분모는 그대로! 위(분자)에만 ×2 해야 해!',
  },
  fracmul_whole_x_frac: {
    bubble: '6의 2/3가 몇 개지?',
    line1: '6을 분자 위로 올리고',
    line2: '6과 분모 3을 먼저 약분!',
  },
  fracmul_area_model: {
    bubble: '2/3 × 3/4 넓이는?',
    line1: '겹친 초록 칸을 세어 봐!',
    line2: '12칸 중 6칸 = 1/2!',
  },
  fracmul_cross_cancel: {
    bubble: '대각선도 약분돼?',
    line1: '위(분자)와 아래(분모)라면',
    line2: '대각선 X약분도 OK!',
  },
  fracmul_mixed_split_trap: {
    bubble: '자연수·분수 따로 곱해?',
    line1: '쪼개 곱하면 빠지는 게 있어!',
    line2: '무조건 가분수로 변신부터!',
    warn: '앗! 대분수 쪼개기 금지! 가분수로 변신부터!',
  },
  fracmul_mixed_steps: {
    bubble: '대분수 곱셈 순서가?',
    line1: '①가분수 변신 → ②X약분',
    line2: '→ ③남은 수끼리 곱셈!',
  },
  fracmul_three_fracs: {
    bubble: '분수가 세 개나 되네!',
    line1: '한 줄로 세운 뒤',
    line2: '위↔아래 도미노 약분 GO!',
  },
};

function renderStep0HintAndBubble(
  p: number,
  info: { bubble: string; line1: string; line2: string }
) {
  const showHint = p >= 0.44;
  const hintAnim = showHint ? easeOutBack(clamp01((p - 0.44) / 0.24)) : 0;
  const bubbleAnim = easeOutBack(clamp01(p / 0.18));
  return (
    <g pointerEvents="none">
      {showHint && (
        <g transform={`translate(108, 358) scale(${hintAnim})`}>
          <rect x="-4.5" y="22" width="9" height="46" rx="2.5" fill="#B45309" stroke={INK} strokeWidth="2" />
          <ellipse cx="0" cy="68" rx="14" ry="4.5" fill="rgba(20,27,41,0.22)" />
          <rect x="-92" y="-22" width="184" height="44" rx="11" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.6" />
          <text x="0" y="-2" textAnchor="middle" className="font-game" fontSize="10.6" fill="#92400E">
            {info.line1}
          </text>
          <text x="0" y="13" textAnchor="middle" className="font-game" fontSize="11" fill={RED_WARN}>
            {info.line2}
          </text>
        </g>
      )}
      <g transform={`translate(260, 266) scale(${bubbleAnim})`}>
        <rect x="-72" y="-18" width="144" height="32" rx="13" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
        <polygon points="18,14 28,23 32,14" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
        <line x1="19" y1="13" x2="31" y2="13" stroke="#FFFFFF" strokeWidth="3" />
        <text x="0" y="2" textAnchor="middle" className="font-game" fontSize="10.8" fill={INK}>
          {info.bubble}
        </text>
      </g>
    </g>
  );
}

function renderTrapWarnBanner(blinkOn: boolean, content: string) {
  return (
    <g transform="translate(180, 352)" pointerEvents="none">
      <rect
        x="-158"
        y="-22"
        width="316"
        height="44"
        rx="13"
        fill="#7F1D1D"
        stroke={blinkOn ? '#FEF08A' : '#FCA5A5'}
        strokeWidth="3"
      />
      <rect
        x="-152"
        y="-17"
        width="304"
        height="34"
        rx="9"
        fill="none"
        stroke="#FEF08A"
        strokeWidth="1.5"
        strokeDasharray="6 4"
        opacity="0.7"
      />
      <text x="0" y="5.5" textAnchor="middle" className="font-game" fontSize="12.6" fill="#FEF08A">
        {content}
      </text>
    </g>
  );
}

function renderChampionSparks(cx: number, cy: number, p: number) {
  const pts = [
    { a: -135, r: 46, c: GOLD_SUM },
    { a: -90, r: 54, c: '#FB7185' },
    { a: -45, r: 46, c: '#34D399' },
    { a: -165, r: 34, c: '#7DD3FC' },
    { a: -15, r: 34, c: '#C4B5FD' },
  ];
  return (
    <g transform={`translate(${cx}, ${cy})`} pointerEvents="none">
      {pts.map((pt, i) => {
        const rad = (pt.a * Math.PI) / 180;
        const pulse = 0.8 + 0.28 * Math.sin(p * 16 + i * 1.4);
        const px = Math.cos(rad) * pt.r * pulse;
        const py = Math.sin(rad) * pt.r * pulse;
        return (
          <g key={i} transform={`translate(${px}, ${py}) rotate(${p * 180 + i * 40})`}>
            <path d="M 0 -6 L 2 -2 L 6 0 L 2 2 L 0 6 L -2 2 L -6 0 L -2 -2 Z" fill={pt.c} />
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
  opts?: { bg?: string; border?: string; color?: string; w?: number; h?: number; fontSize?: number }
) {
  const w = opts?.w ?? 46;
  const h = opts?.h ?? 26;
  return (
    <g transform={`translate(${x - w / 2}, ${y - h / 2})`} pointerEvents="none">
      <rect x="0" y="0" width={w} height={h} rx="7" fill={opts?.bg ?? '#FFFFFF'} stroke={opts?.border ?? INK} strokeWidth="2.2" />
      <text
        x={w / 2}
        y={h / 2 + 4.5}
        textAnchor="middle"
        className="font-game"
        fontSize={opts?.fontSize ?? 12.5}
        fill={opts?.color ?? EMERALD}
      >
        {text}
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
  isPanic = false,
  isStrain = false,
  armLeft?: [number, number],
  armRight?: [number, number],
  legLeft?: [number, number],
  legRight?: [number, number],
  isHappy = false
) {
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
        <path d="M -13 -5 L -22 -9 M -13 -3 L -21 -1" stroke="#EA580C" strokeWidth="2.8" strokeLinecap="round" />
      )}
      <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke={headStroke} strokeWidth="2.8" />
      <path
        d="M 0 -14 C -2 -23, 8 -23, 5 -14"
        fill="none"
        stroke={headStroke}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {!isChampion && <rect x="-13" y="-6.5" width="26" height="4.2" rx="1" fill="#EA580C" />}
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
          <polyline points="-8,-4 -3,-1 -8,2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <polyline points="8,-4 3,-1 8,2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M -4 6 Q 0 3 4 6" fill="none" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
          <path d="M 15 -9 Q 18 -5 16 -1 Q 13 -2 15 -9 Z" fill="#38BDF8" stroke={INK} strokeWidth="1.2" />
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
      <circle cx={alX} cy={alY} r="3.2" fill="#FFFFFF" stroke={headStroke} strokeWidth="1.6" />
      <circle cx={arX} cy={arY} r="3.2" fill="#FFFFFF" stroke={headStroke} strokeWidth="1.6" />
      <line x1="0" y1="38" x2={llX} y2={llY} stroke={headStroke} strokeWidth="3.5" strokeLinecap="round" />
      <line x1="0" y1="38" x2={rlX} y2={rlY} stroke={headStroke} strokeWidth="3.5" strokeLinecap="round" />
      <ellipse cx={llX - 2} cy={llY + 2} rx="6" ry="3.2" fill="#EA580C" stroke={headStroke} strokeWidth="1.4" />
      <ellipse cx={rlX + 2} cy={rlY + 2} rx="6" ry="3.2" fill="#EA580C" stroke={headStroke} strokeWidth="1.4" />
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
          key={`fm-sh-${i}`}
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
  _fromX: number,
  _fromY: number,
  targetX: number,
  targetY: number,
  p: number,
  startP: number,
  endP: number
) {
  if (p < startP || p > endP) return null;
  const localT = clamp01((p - startP) / (endP - startP));
  const ringR = lerp(12, 34, localT);
  return (
    <g pointerEvents="none" transform={`translate(${targetX}, ${targetY})`}>
      <circle cx="0" cy="0" r={ringR} fill="none" stroke={RED_WARN} strokeWidth="3.2" opacity={1 - localT * 0.85} />
    </g>
  );
}

function renderFrac(
  x: number,
  y: number,
  num: string | number,
  den: string | number,
  opts?: {
    whole?: string | number;
    scale?: number;
    barWidth?: number;
    numColor?: string;
    denColor?: string;
    wholeColor?: string;
    isChampion?: boolean;
    crossNumColor?: string;
    crossDenColor?: string;
    crossNumRange?: [number, number];
    crossDenRange?: [number, number];
  }
) {
  const scale = opts?.scale ?? 1;
  const barWidth = opts?.barWidth ?? 34;
  const isChamp = opts?.isChampion ?? false;
  const strokeHalo = isChamp ? INK : '#FFFFFF';
  const numColor = opts?.numColor ?? (isChamp ? GOLD_SUM : ORANGE);
  const denColor = opts?.denColor ?? (isChamp ? '#7DD3FC' : BLUE_P);
  const wholeColor = opts?.wholeColor ?? (isChamp ? '#86EFAC' : EMERALD);
  const barColor = isChamp ? GOLD_SUM : INK;
  const [nX1, nX2] = opts?.crossNumRange ?? [-barWidth * 0.36, barWidth * 0.36];
  const [dX1, dX2] = opts?.crossDenRange ?? [-barWidth * 0.36, barWidth * 0.36];

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      {opts?.whole !== undefined && opts.whole !== '' && (
        <text
          x={-barWidth / 2 - 14}
          y="9"
          textAnchor="middle"
          className="font-mono-num font-bold"
          fontSize="30"
          fill={wholeColor}
          stroke={strokeHalo}
          strokeWidth="4.6"
          paintOrder="stroke"
        >
          {opts.whole}
        </text>
      )}
      <text
        x="0"
        y="-9"
        textAnchor="middle"
        className="font-mono-num font-bold"
        fontSize="26"
        fill={numColor}
        stroke={strokeHalo}
        strokeWidth="4.4"
        paintOrder="stroke"
      >
        {num}
      </text>
      {opts?.crossNumColor && (
        <line
          x1={nX1}
          y1="-27"
          x2={nX2}
          y2="-7"
          stroke={opts.crossNumColor}
          strokeWidth="3.4"
          strokeLinecap="round"
        />
      )}
      <line
        x1={-barWidth / 2}
        y1="0"
        x2={barWidth / 2}
        y2="0"
        stroke={strokeHalo}
        strokeWidth="6.4"
        strokeLinecap="round"
      />
      <line
        x1={-barWidth / 2}
        y1="0"
        x2={barWidth / 2}
        y2="0"
        stroke={barColor}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <text
        x="0"
        y="25"
        textAnchor="middle"
        className="font-mono-num font-bold"
        fontSize="26"
        fill={denColor}
        stroke={strokeHalo}
        strokeWidth="4.4"
        paintOrder="stroke"
      >
        {den}
      </text>
      {opts?.crossDenColor && (
        <line
          x1={dX1}
          y1="7"
          x2={dX2}
          y2="27"
          stroke={opts.crossDenColor}
          strokeWidth="3.4"
          strokeLinecap="round"
        />
      )}
    </g>
  );
}

function renderCancelBadge(
  x: number,
  y: number,
  val: string | number,
  color: string,
  fillBg: string,
  scale = 1
) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <circle cx="0" cy="0" r="14" fill={fillBg} stroke={color} strokeWidth="2.4" />
      <text x="0" y="5.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill={color}>
        {val}
      </text>
    </g>
  );
}

function renderLaserLine(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  prog: number
) {
  const t = easeOutCubic(prog);
  if (t <= 0.01) return null;
  const cx = lerp(x1, x2, t);
  const cy = lerp(y1, y2, t);
  return (
    <g>
      <line x1={x1} y1={y1} x2={cx} y2={cy} stroke="#FFFFFF" strokeWidth="6.8" strokeLinecap="round" opacity="0.88" />
      <line x1={x1} y1={y1} x2={cx} y2={cy} stroke={color} strokeWidth="3.4" strokeLinecap="round" />
      {t < 0.96 && <circle cx={cx} cy={cy} r="5.5" fill="#FEF08A" stroke={color} strokeWidth="2" />}
    </g>
  );
}

function renderHandLaserBeam(
  handX: number,
  handY: number,
  targetX: number,
  targetY: number,
  color: string,
  active: boolean
) {
  if (!active) return null;
  return (
    <g pointerEvents="none">
      <line
        x1={handX}
        y1={handY}
        x2={targetX}
        y2={targetY}
        stroke={color}
        strokeWidth="2.2"
        strokeDasharray="4 3"
        opacity="0.7"
      />
      <circle cx={handX} cy={handY} r="5" fill="#FEF08A" stroke={color} strokeWidth="1.8" />
    </g>
  );
}

function renderHeldNumberTile(x: number, y: number, val: string | number, color: string) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <rect x="-13" y="-14" width="26" height="26" rx="6" fill="#FFF7ED" stroke={color} strokeWidth="2.2" />
      <text x="0" y="6" textAnchor="middle" className="font-mono-num font-bold" fontSize="20" fill={color}>
        {val}
      </text>
    </g>
  );
}

function renderPaintBrush(handX: number, handY: number, angleDeg: number, paintColor: string) {
  return (
    <g transform={`translate(${handX}, ${handY}) rotate(${angleDeg})`} pointerEvents="none">
      <rect x="-2" y="-14" width="4" height="14" rx="1.5" fill="#92400E" stroke={INK} strokeWidth="1.2" />
      <rect x="-6" y="-21" width="12" height="8" rx="2" fill={paintColor} stroke={INK} strokeWidth="1.4" />
    </g>
  );
}

function getFracMulActionSfx(
  lessonId: FracMulLessonId,
  step: number
): { primary: CartoonSfxCue; secondary: CartoonSfxCue } {
  switch (lessonId) {
    case 'fracmul_why_cancel':
      if (step === 1) return { primary: 'thud', secondary: 'step' };
      if (step === 2) return { primary: 'zap', secondary: 'chop' };
      return { primary: 'whoosh', secondary: 'coin' };
    case 'fracmul_frac_x_whole':
      if (step === 1) return { primary: 'pop', secondary: 'whoosh' };
      return { primary: 'zap', secondary: 'coin' };
    case 'fracmul_whole_denom_trap':
      return { primary: 'whoosh', secondary: 'coin' };
    case 'fracmul_whole_x_frac':
      if (step === 1) return { primary: 'pop', secondary: 'whoosh' };
      return { primary: 'zap', secondary: 'coin' };
    case 'fracmul_area_model':
      if (step === 1) return { primary: 'whoosh', secondary: 'pop' };
      return { primary: 'step', secondary: 'coin' };
    case 'fracmul_cross_cancel':
      if (step === 1 || step === 2) return { primary: 'zap', secondary: 'pop' };
      return { primary: 'whoosh', secondary: 'coin' };
    case 'fracmul_mixed_split_trap':
      return { primary: 'whoosh', secondary: 'zap' };
    case 'fracmul_mixed_steps':
      if (step === 1) return { primary: 'whoosh', secondary: 'pop' };
      if (step === 2) return { primary: 'zap', secondary: 'chop' };
      return { primary: 'step', secondary: 'coin' };
    case 'fracmul_three_fracs':
      if (step === 1) return { primary: 'zap', secondary: 'chop' };
      if (step === 2) return { primary: 'zap', secondary: 'pop' };
      return { primary: 'whoosh', secondary: 'coin' };
  }
}

export const FracMulShortsPlayer: React.FC<FracMulShortsPlayerProps> = ({
  lessonId,
  onClose,
  closeLabel = '목록',
  isModal = false,
}) => {
  const config = getFracMulLessonConfig(lessonId);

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
      case 'fracmul_why_cancel':
        return [
          { step: 0, tipBar: '0단계 · 5/12×8/15, 미리 약분 안 하면?' },
          { step: 1, tipBar: '1단계 · 그냥 곱하면 40/180 돌덩이!' },
          { step: 2, tipBar: '2단계 · X약분! 5↔15, 8↔12 컷' },
          { step: 3, tipBar: '3단계 · (1×2)/(3×3) = 2/9 1초 컷!' },
          { step: 4, tipBar: '4단계 · 검산: 5/12×8/15 = 2/9 ✓' },
        ];
      case 'fracmul_frac_x_whole':
        return [
          { step: 0, tipBar: '0단계 · 3/4×2, 자연수는 어디에 곱해?' },
          { step: 1, tipBar: '1단계 · 분모 4 고정! 위 3×2로 쏙!' },
          { step: 2, tipBar: '2단계 · 2↔4 약분 → 1과 1/2 완성!' },
          { step: 3, tipBar: '3단계 · 검산: 3/4+3/4 = 1과 1/2 ✓' },
        ];
      case 'fracmul_whole_denom_trap':
        return [
          { step: 0, tipBar: '0단계 · 3/4×2, 분모에 곱하면 될까?' },
          { step: 1, tipBar: '1단계(경보) · 분모에 곱하면 6/8·3/8 오답!' },
          { step: 2, tipBar: '2단계 · 분모 잠금! 위로 6/4=1과 1/2' },
          { step: 3, tipBar: '3단계 · 검산: 분자만 ×2 = 1과 1/2 ✓' },
        ];
      case 'fracmul_whole_x_frac':
        return [
          { step: 0, tipBar: '0단계 · 6×2/3, 6의 2/3는 몇 개일까?' },
          { step: 1, tipBar: '1단계 · 3묶음 중 2묶음! 6이 위로 쏙!' },
          { step: 2, tipBar: '2단계 · 6↔3 약분(2,1) → 2×2 = 4!' },
          { step: 3, tipBar: '3단계 · 검산: 2/3×6 = 4 똑같아! ✓' },
        ];
      case 'fracmul_area_model':
        return [
          { step: 0, tipBar: '0단계 · 2/3×3/4, 겹친 밭 넓이 원리!' },
          { step: 1, tipBar: '1단계 · 세로 2/3·가로 3/4 = 6칸!' },
          { step: 2, tipBar: '2단계 · 위×위·아래×아래 = 6/12 = 1/2' },
          { step: 3, tipBar: '3단계 · 검산: 12칸 중 6칸 = 1/2 ✓' },
        ];
      case 'fracmul_cross_cancel':
        return [
          { step: 0, tipBar: '0단계 · 4/9×3/8, X 레이저 약분 준비!' },
          { step: 1, tipBar: '1단계 · X ①! 4↔8 (÷4 → 1, 2)!' },
          { step: 2, tipBar: '2단계 · X ②! 3↔9 (÷3 → 1, 3)!' },
          { step: 3, tipBar: '3단계 · (1×1)/(3×2) = 1/6 한 방 컷!' },
          { step: 4, tipBar: '4단계 · 검산: 12/72 = 1/6 정복! ✓' },
        ];
      case 'fracmul_mixed_split_trap':
        return [
          { step: 0, tipBar: '0단계 · 1과1/2×2와1/3, 따로 곱해?' },
          { step: 1, tipBar: '1단계(경보) · 2와 1/6 ❌ 쪼개 곱하면 오답!' },
          { step: 2, tipBar: '2단계 · 가분수 변신! 3/2×7/3=3과1/2' },
          { step: 3, tipBar: '3단계 · 검산: 21/6 = 3과 1/2 ✓' },
        ];
      case 'fracmul_mixed_steps':
        return [
          { step: 0, tipBar: '0단계 · 2와1/4×1과1/3, 3단계 공식!' },
          { step: 1, tipBar: '1단계 ① 변신 · 9/4 × 4/3 완성!' },
          { step: 2, tipBar: '2단계 ② X약분 · 4↔4, 9↔3 팡팡!' },
          { step: 3, tipBar: '3단계 ③ 곱셈 · (3×1)/(1×1) = 3!' },
          { step: 4, tipBar: '4단계 · 검산: 36/12 = 3 마스터! ✓' },
        ];
      case 'fracmul_three_fracs':
        return [
          { step: 0, tipBar: '0단계 · 세 분수 한 줄 도미노 약분!' },
          { step: 1, tipBar: '1단계 · 도미노 ①·②! 4↔8, 3↔9!' },
          { step: 2, tipBar: '2단계 · 도미노 ③! 남은 3↔3 약분!' },
          { step: 3, tipBar: '3단계 · (1×2×1)/(1×1×5) = 2/5!' },
          { step: 4, tipBar: '4단계 · 검산: 72/180 = 2/5 ✓!' },
        ];
    }
  }, [lessonId]);

  const maxStep = stepsMeta.length - 1;
  const activeMeta = stepsMeta[Math.min(step, maxStep)] ?? stepsMeta[0];
  const isChampion = step === maxStep;

  const isTrapWarningStep = useMemo(() => {
    if (lessonId === 'fracmul_whole_denom_trap' || lessonId === 'fracmul_mixed_split_trap') {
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
    if (s === 0) return 3400 * factor;
    if (s === maxStep) return 4200 * factor;
    if ((lessonId === 'fracmul_whole_denom_trap' || lessonId === 'fracmul_mixed_split_trap') && s === 1) {
      return 4600 * factor;
    }
    return 3600 * factor;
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
        if (step === 0 && next >= 0.44 && !animAudioCueRef.current.has('hint_pop')) {
          animAudioCueRef.current.add('hint_pop');
          cartoonAudio.playSfx('pop');
        }
        if (isTrapWarningStep && next >= 0.56 && !animAudioCueRef.current.has('siren')) {
          animAudioCueRef.current.add('siren');
          cartoonAudio.playSfx('siren');
        }
        if (!isTrapWarningStep && step > 0 && step < maxStep && next >= 0.1 && !animAudioCueRef.current.has('step')) {
          animAudioCueRef.current.add('step');
          cartoonAudio.playSfx(getFracMulActionSfx(lessonId, step).primary);
        }
        if (!isTrapWarningStep && step > 0 && step < maxStep && next >= 0.58 && !animAudioCueRef.current.has('stamp')) {
          animAudioCueRef.current.add('stamp');
          cartoonAudio.playSfx(getFracMulActionSfx(lessonId, step).secondary);
        }
        if (step === maxStep && next >= 0.14 && !animAudioCueRef.current.has('fanfare')) {
          animAudioCueRef.current.add('fanfare');
          cartoonAudio.playSfx('fanfare');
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
  const showRedSirenNow = isTrapWarningStep && p >= 0.56;

  const verifyEquationText = useMemo(() => {
    switch (lessonId) {
      case 'fracmul_why_cancel':
        return '5/12×8/15 = 2/9 ✓';
      case 'fracmul_frac_x_whole':
        return '3/4+3/4 = 1과 1/2 ✓';
      case 'fracmul_whole_denom_trap':
        return '분모 고정! 6/4 = 1과 1/2 ✓';
      case 'fracmul_whole_x_frac':
        return '6의 2/3 = 2/3×6 = 4 ✓';
      case 'fracmul_area_model':
        return '12칸 중 6칸 = 1/2 ✓';
      case 'fracmul_cross_cancel':
        return '4/9×3/8 = 12/72 = 1/6 ✓';
      case 'fracmul_mixed_split_trap':
        return '3/2×7/3 = 7/2 = 3과 1/2 ✓';
      case 'fracmul_mixed_steps':
        return '9/4×4/3 = 36/12 = 3 ✓';
      case 'fracmul_three_fracs':
        return '72/180 = 2/5 ✓';
    }
  }, [lessonId]);

  const stageShakeOffset = useMemo(() => {
    if (lessonId === 'fracmul_whole_denom_trap' || lessonId === 'fracmul_mixed_split_trap') {
      if (step === 1) return stageShake(p, 0.45, 9);
      if (step === 2) return stageShake(p, 0.66, 5);
    } else if (lessonId === 'fracmul_why_cancel') {
      if (step === 1) return stageShake(p, 0.14, 7);
      if (step === 2) return stageShake(p, 0.44, 4.5);
      if (step === 3) return stageShake(p, 0.18, 4.5);
    } else if (lessonId === 'fracmul_frac_x_whole') {
      if (step === 1) return stageShake(p, 0.36, 4);
      if (step === 2) return stageShake(p, 0.56, 5);
    } else if (lessonId === 'fracmul_whole_x_frac') {
      if (step === 1) return stageShake(p, 0.52, 4);
      if (step === 2) return stageShake(p, 0.55, 5);
    } else if (lessonId === 'fracmul_area_model') {
      if (step === 2) return stageShake(p, 0.45, 4.5);
    } else if (lessonId === 'fracmul_cross_cancel') {
      if (step === 1 || step === 2) return stageShake(p, 0.42, 4.5);
      if (step === 3) return stageShake(p, 0.25, 5);
    } else if (lessonId === 'fracmul_mixed_steps') {
      if (step === 1) return stageShake(p, 0.35, 4);
      if (step === 2) return stageShake(p, 0.52, 4.5);
      if (step === 3) return stageShake(p, 0.22, 5.5);
    } else if (lessonId === 'fracmul_three_fracs') {
      if (step === 1) return stageShake(p, 0.5, 4.5);
      if (step === 2) return stageShake(p, 0.45, 4.5);
      if (step === 3) return stageShake(p, 0.25, 5.5);
    }
    return { x: 0, y: 0 };
  }, [lessonId, step, p]);

  const renderTopHeaderChip = (label: string, color: string) => (
    <g transform="translate(180, 62)">
      <rect
        x="-132"
        y="-15"
        width="264"
        height="30"
        rx="15"
        fill={isChampion ? '#1E293B' : '#FFFFFF'}
        stroke={isChampion ? GOLD_SUM : color}
        strokeWidth="2.4"
      />
      <text
        x="0"
        y="5.5"
        textAnchor="middle"
        className="font-game"
        fontSize="13.2"
        fill={isChampion ? GOLD_SUM : color}
      >
        {label}
      </text>
    </g>
  );

  const renderLessonStage = () => {
    let jX = 294;
    let jY = 344;

    if (lessonId === 'fracmul_why_cancel') {
      const boulderMode = step === 1;
      const cancelActive = step >= 2;
      const showFeatherAns = step >= 3;
      const boulderDrop = step === 1 ? easeOutCubic(p * 1.4) : 0;
      const slash1 = step === 2 ? clamp01(p * 2.2) : step > 2 ? 1 : 0;
      const slash2 = step === 2 ? clamp01((p - 0.35) * 2.2) : step > 2 ? 1 : 0;

      return (
        <g>
          {renderTopHeaderChip(
            boulderMode ? '그냥 곱하면 40/180 돌덩이!' : '곱하기 전 미리 X 약분!',
            boulderMode ? RED_WARN : EMERALD
          )}

          {/* Main equation row */}
          <g transform="translate(0, 154)">
            {renderFrac(78, 0, 5, 12, {
              scale: 1.05,
              barWidth: 42,
              isChampion,
              crossNumColor: cancelActive ? RED_WARN : undefined,
              crossDenColor: cancelActive ? BLUE_P : undefined,
            })}
            <text
              x="126"
              y="9"
              textAnchor="middle"
              className="font-game"
              fontSize="26"
              fill={isChampion ? GOLD_SUM : INK}
            >
              ×
            </text>
            {renderFrac(174, 0, 8, 15, {
              scale: 1.05,
              barWidth: 42,
              isChampion,
              crossNumColor: cancelActive ? BLUE_P : undefined,
              crossDenColor: cancelActive ? RED_WARN : undefined,
            })}

            {cancelActive && (
              <>
                {renderLaserLine(64, -22, 188, 22, RED_WARN, slash1)}
                {slash1 > 0.65 && (
                  <>
                    {renderCancelBadge(54, -44, 1, RED_WARN, '#FEF2F2', easeOutCubic((slash1 - 0.65) * 3))}
                    {renderCancelBadge(198, 44, 3, RED_WARN, '#FEF2F2', easeOutCubic((slash1 - 0.65) * 3))}
                  </>
                )}
                {renderLaserLine(188, -22, 64, 22, BLUE_P, slash2)}
                {slash2 > 0.65 && (
                  <>
                    {renderCancelBadge(198, -44, 2, BLUE_P, '#EFF6FF', easeOutCubic((slash2 - 0.65) * 3))}
                    {renderCancelBadge(54, 44, 3, BLUE_P, '#EFF6FF', easeOutCubic((slash2 - 0.65) * 3))}
                  </>
                )}
              </>
            )}

            <text
              x="228"
              y="9"
              textAnchor="middle"
              className="font-game"
              fontSize="26"
              fill={isChampion ? GOLD_SUM : INK}
            >
              =
            </text>

            {showFeatherAns ? (
              <g
                transform={`translate(284, ${
                  step === 3 ? Math.sin(p * Math.PI * 2) * 5 : 0
                }) scale(${step === 3 ? 0.6 + easeOutCubic(p * 1.8) * 0.4 : 1})`}
              >
                <circle
                  cx="0"
                  cy="0"
                  r="42"
                  fill={isChampion ? '#1E293B' : '#D1FAE5'}
                  stroke={isChampion ? GOLD_SUM : EMERALD}
                  strokeWidth="3"
                />
                {renderFrac(0, 0, 2, 9, {
                  scale: 1.15,
                  numColor: isChampion ? GOLD_SUM : EMERALD,
                  denColor: isChampion ? '#7DD3FC' : EMERALD,
                  isChampion,
                })}
              </g>
            ) : (
              <g transform="translate(274, 0)">
                <rect x="-26" y="-26" width="52" height="52" rx="10" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" strokeDasharray="4 3" />
                <text x="0" y="9" textAnchor="middle" className="font-game" fontSize="24" fill="#64748B">
                  ?
                </text>
              </g>
            )}
          </g>

          {/* Heavy Boulder being lifted/resisted by J-man in Step 1 */}
          {boulderMode && (
            <g transform={`translate(132, ${242 + boulderDrop * 14})`}>
              <ellipse cx="0" cy="0" rx="64" ry="44" fill="#94A3B8" stroke={INK} strokeWidth="3" />
              <ellipse cx="-16" cy="-12" rx="18" ry="8" fill="#CBD5E1" opacity="0.7" />
              {renderFrac(0, 2, 40, 180, {
                scale: 1.05,
                barWidth: 52,
                numColor: '#FFFFFF',
                denColor: '#FEF2F2',
              })}
              <text x="0" y="130" textAnchor="middle" className="font-game" fontSize="13.5" fill={RED_WARN}>
                숫자 폭탄! 너무 커서 약분 지옥ㅠ
              </text>
            </g>
          )}

          {/* Feather summary card in Step 3 / 4 */}
          {showFeatherAns && (
            <g transform="translate(136, 280)">
              <rect
                x="-112"
                y="-28"
                width="224"
                height="56"
                rx="10"
                fill={isChampion ? '#1E293B' : '#ECFDF5'}
                stroke={isChampion ? GOLD_SUM : EMERALD}
                strokeWidth="2.4"
              />
              <text x="0" y="-4" textAnchor="middle" className="font-game" fontSize="14.5" fill={isChampion ? GOLD_SUM : EMERALD}>
                (1 × 2) / (3 × 3) = 2/9
              </text>
              <text x="0" y="16" textAnchor="middle" className="font-body font-bold" fontSize="11.5" fill={isChampion ? '#E2E8F0' : '#065F46'}>
                미리 약분하면 깃털처럼 가벼워!
              </text>
            </g>
          )}

          {(() => {
            let jRot = 0;
            let jSx = 0.7;
            let jSy = 0.7;
            let jArmL: [number, number] | undefined;
            let jArmR: [number, number] | undefined;
            let jLegL: [number, number] | undefined;
            let jLegR: [number, number] | undefined;
            let beamEl: React.ReactNode = null;

            if (step === 0) {
              jX = 286;
              jY = 344 - Math.abs(Math.sin(p * Math.PI)) * 4;
              jArmL = [-22, -8];
              jArmR = [14, 18];
            } else if (boulderMode) {
              const shake = Math.sin(p * 42) * 1.8;
              jX = 132 + shake;
              jY = 304 + boulderDrop * 12;
              jSy = 0.7 - boulderDrop * 0.08;
              jArmL = [-24, -22];
              jArmR = [24, -22];
              jLegL = [-16, 48];
              jLegR = [16, 48];
            } else if (step === 2) {
              const aimSecond = p >= 0.48;
              jX = lerp(112, 144, easeInOutCubic(clamp01((p - 0.35) * 3)));
              jY = 266;
              if (!aimSecond) {
                jRot = -6;
                jArmL = [-18, -18];
                jArmR = [16, 12];
                const hx = jX + (-18) * 0.7;
                const hy = jY + (-18) * 0.7;
                beamEl = renderHandLaserBeam(hx, hy, lerp(64, 188, slash1), lerp(132, 176, slash1), RED_WARN, slash1 > 0.04 && slash1 < 0.95);
              } else {
                jRot = 6;
                jArmL = [-16, 12];
                jArmR = [18, -18];
                const hx = jX + 18 * 0.7;
                const hy = jY + (-18) * 0.7;
                beamEl = renderHandLaserBeam(hx, hy, lerp(188, 64, slash2), lerp(132, 176, slash2), BLUE_P, slash2 > 0.04 && slash2 < 0.95);
              }
              jLegL = [-11, 54];
              jLegR = [11, 54];
            } else if (step === 3) {
              jX = 284;
              jY = 232 + Math.sin(p * Math.PI * 2) * 4;
              jArmL = [-16, 18];
              jArmR = [4, -28];
            } else {
              jX = 304;
              jY = 342 - Math.abs(Math.sin(p * Math.PI * 3)) * 12;
            }

            return (
              <>
                {/* impact bursts removed */}
                {step === 3 && p < 0.42 && renderMiniCard(jX, jY - 30, '2/9', { color: EMERALD, border: EMERALD, bg: '#ECFDF5', w: 46, h: 25 })}
                {beamEl}
                {renderJollaman(
                  jX,
                  jY,
                  jRot,
                  jSx,
                  jSy,
                  isChampion,
                  false,
                  boulderMode,
                  jArmL,
                  jArmR,
                  jLegL,
                  jLegR,
                  step === 3
                )}
              </>
            );
          })()}
        </g>
      );
    }

    if (lessonId === 'fracmul_frac_x_whole') {
      const jumpT = step === 1 ? easeOutCubic(clamp01(p * 1.45)) : step > 1 ? 1 : 0;
      const showMiddle = step >= 1;
      const showAns = step >= 2;
      const cancel24 = step === 2 ? clamp01((p - 0.15) * 1.8) : step > 2 ? 1 : 0;

      return (
        <g>
          {renderTopHeaderChip('자연수 2는 분자(위)로 쏙!', BLUE_P)}

          {/* Left Expression: 3/4 × 2 */}
          <g transform="translate(0, 152)">
            {renderFrac(62, 0, 3, 4, { scale: 1.18, isChampion })}
            {/* Blue Lock on denominator 4 */}
            {step >= 1 && (
              <g transform="translate(62, 48)">
                <rect x="-28" y="-11" width="56" height="22" rx="6" fill="#DBEAFE" stroke={BLUE_P} strokeWidth="1.8" />
                <text x="0" y="4" textAnchor="middle" className="font-game" fontSize="10.5" fill={BLUE_P}>
                  분모 고정
                </text>
              </g>
            )}

            <text x="102" y="9" textAnchor="middle" className="font-game" fontSize="24" fill={isChampion ? GOLD_SUM : INK}>
              ×
            </text>

            {/* Whole number 2 with jump trail */}
            <text
              x="128"
              y="12"
              textAnchor="middle"
              className="font-mono-num font-bold"
              fontSize="36"
              fill={ORANGE}
              stroke={isChampion ? INK : '#FFFFFF'}
              strokeWidth="4.6"
              paintOrder="stroke"
              opacity={step === 0 ? 1 : 0.45}
            >
              2
            </text>

            {step >= 1 && (
              <path
                d="M 128 -22 Q 162 -64 196 -28"
                fill="none"
                stroke={ORANGE}
                strokeWidth="3"
                strokeDasharray="5 3"
                opacity={jumpT}
              />
            )}

            <text x="156" y="9" textAnchor="middle" className="font-game" fontSize="24" fill={isChampion ? GOLD_SUM : INK}>
              =
            </text>

            {/* Middle (3 × 2) / 4 */}
            {showMiddle && (
              <g transform="translate(210, 0)" opacity={step === 1 ? jumpT : 1}>
                {renderFrac(0, 0, '3×2', 4, {
                  scale: 1.05,
                  barWidth: 58,
                  isChampion,
                  crossNumColor: cancel24 > 0.4 ? RED_WARN : undefined,
                  crossDenColor: cancel24 > 0.4 ? RED_WARN : undefined,
                  crossNumRange: [6, 24],
                  crossDenRange: [-11, 11],
                })}
                {cancel24 > 0.6 && (
                  <>
                    {renderCancelBadge(22, -38, 1, RED_WARN, '#FEF2F2', easeOutCubic((cancel24 - 0.6) * 2.5))}
                    {renderCancelBadge(20, 40, 2, RED_WARN, '#FEF2F2', easeOutCubic((cancel24 - 0.6) * 2.5))}
                  </>
                )}
              </g>
            )}

            {/* Answer: 1과 1/2 */}
            {showAns && (
              <g transform={`translate(298, 0) scale(${step === 2 ? 0.6 + easeOutCubic(p * 1.5) * 0.4 : 1})`}>
                <text x="-44" y="9" textAnchor="middle" className="font-game" fontSize="24" fill={isChampion ? GOLD_SUM : INK}>
                  =
                </text>
                {renderFrac(10, 0, 1, 2, {
                  whole: 1,
                  scale: 1.08,
                  barWidth: 30,
                  numColor: isChampion ? GOLD_SUM : EMERALD,
                  denColor: isChampion ? '#7DD3FC' : EMERALD,
                  isChampion,
                })}
              </g>
            )}
          </g>

          {/* Bottom Addition Intuition Box */}
          <g transform="translate(150, 278)">
            <rect
              x="-118"
              y="-36"
              width="236"
              height="72"
              rx="10"
              fill={isChampion ? '#1E293B' : '#FFFFFF'}
              stroke={isChampion ? GOLD_SUM : BLUE_P}
              strokeWidth="2.4"
            />
            <text x="0" y="-12" textAnchor="middle" className="font-game" fontSize="13.5" fill={isChampion ? GOLD_SUM : BLUE_P}>
              3/4 × 2 = 3/4을 2번 더한 것!
            </text>
            <text x="0" y="12" textAnchor="middle" className="font-mono-num font-bold" fontSize="15" fill={isChampion ? '#F8FAFC' : INK}>
              3/4 + 3/4 = 6/4 = 1과 1/2
            </text>
          </g>

          {(() => {
            let fRot = 0;
            let fArmL: [number, number] | undefined;
            let fArmR: [number, number] | undefined;
            let fLegs: [number, number] | undefined;
            let carryProp: React.ReactNode = null;

            if (step === 0) {
              jX = 296;
              jY = 344 - Math.abs(Math.sin(p * Math.PI)) * 4;
              fArmL = [-22, -10];
            } else if (step === 1) {
              if (p < 0.36) {
                // Step 1a: Lock denominator 4 in place!
                const press = Math.sin((p / 0.36) * Math.PI);
                jX = 62;
                jY = 236 - press * 4;
                fArmL = [-14, -22];
                fArmR = [14, -22];
              } else {
                // Step 1b: Physically carry whole number 2 along the arc to numerator (3×2)/4
                const carryT = easeInOutCubic((p - 0.36) / 0.64);
                jX = lerp(128, 210, carryT);
                jY = 220 - Math.sin(carryT * Math.PI) * 24;
                fRot = carryT < 0.85 ? 8 : 0;
                fArmL = [-14, -26];
                fArmR = [14, -26];
                fLegs = carryT < 0.9 ? [-11, 52] : undefined;
                if (carryT < 0.88) {
                  carryProp = renderHeldNumberTile(jX, jY - 28, 2, ORANGE);
                }
              }
            } else if (step === 2) {
              if (p < 0.56) {
                // Slash/cancel 2 <-> 4
                jX = 210;
                jY = 228;
                fRot = -5;
                fArmL = [-14, -22];
                fArmR = [16, -18];
                if (cancel24 > 0.05 && cancel24 < 0.9) {
                  carryProp = renderHandLaserBeam(jX + 11, jY - 13, 216, 154, RED_WARN, true);
                }
              } else {
                // Present 1과 1/2 answer
                const moveT = easeOutCubic((p - 0.56) / 0.25);
                jX = lerp(210, 304, moveT);
                jY = 226;
                fArmL = [-20, -18];
                fArmR = [16, -14];
              }
            } else {
              jX = 304;
              jY = 342 - Math.abs(Math.sin(p * Math.PI * 3)) * 12;
            }
            return (
              <>
                {/* impact bursts removed */}
                {carryProp}
                {renderJollaman(
                  jX,
                  jY,
                  fRot,
                  0.7,
                  0.7,
                  isChampion,
                  false,
                  step === 1 && p >= 0.36 && p < 0.9,
                  fArmL,
                  fArmR,
                  fLegs,
                  fLegs ? [-fLegs[0], fLegs[1]] : undefined,
                  step === 2 && p >= 0.56
                )}
              </>
            );
          })()}
        </g>
      );
    }

    if (lessonId === 'fracmul_whole_denom_trap') {
      const trapVisible = step === 1 && p < 0.88;
      const trapFling = step === 1 ? seg(p, 0.54, 0.88) : 0;
      const bonkProgress = step === 1 ? p : 0;
      const showCorrect = step >= 2;
      const showFinalDenomResult = step > 2 || (step === 2 && p >= 0.68);
      const midStepOpacity = step > 2 ? 1 : step === 2 ? easeOutCubic(clamp01((p - 0.36) / 0.25)) : 0;
      const finalResultScale = step === 2 ? 0.65 + easeOutCubic(clamp01((p - 0.68) * 3.1)) * 0.35 : 1;

      return (
        <g>
          {renderTopHeaderChip(
            step === 1 ? '경보! 분모 출입 금지!!' : '자연수는 위(분자)에만 곱하기!',
            step === 1 ? RED_WARN : EMERALD
          )}

          {/* Equation 3/4 × 2 */}
          <g transform="translate(0, 148)">
            {renderFrac(56, 0, 3, 4, { scale: 1.15, isChampion })}
            <text x="90" y="9" textAnchor="middle" className="font-game" fontSize="24" fill={isChampion ? GOLD_SUM : INK}>
              ×
            </text>
            <text
              x="114"
              y="12"
              textAnchor="middle"
              className="font-mono-num font-bold"
              fontSize="34"
              fill={ORANGE}
              stroke={isChampion ? INK : '#FFFFFF'}
              strokeWidth="4.6"
              paintOrder="stroke"
            >
              2
            </text>

            {/* Trap wrong answers getting bonked & flung off-screen! */}
            {trapVisible && (
              <g
                transform={`translate(${222 - trapFling * 140}, ${-trapFling * 62 + trapFling * trapFling * 135}) rotate(${-trapFling * 420})`}
                opacity={clamp01(1 - trapFling * 0.9)}
              >
                <rect x="-66" y="-44" width="132" height="88" rx="12" fill="#FEF2F2" stroke={RED_WARN} strokeWidth="3" />
                <text x="0" y="-22" textAnchor="middle" className="font-game" fontSize="12" fill={RED_WARN}>
                  분모에 곱하면 땡!
                </text>
                <text x="-30" y="18" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={RED_WARN}>
                  6/8
                </text>
                <text x="32" y="18" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={RED_WARN}>
                  3/8
                </text>
                <line x1="-54" y1="-10" x2="54" y2="34" stroke={RED_WARN} strokeWidth="3.5" />
                <line x1="54" y1="-10" x2="-54" y2="34" stroke={RED_WARN} strokeWidth="3.5" />
              </g>
            )}

            {step === 1 && renderShatterShards(222, 0, p, 0.56, 0.96)}
            {/* impact bursts removed */}

            {showCorrect && (
              <>
                <g opacity={midStepOpacity}>
                  <text x="139" y="9" textAnchor="middle" className="font-game" fontSize="22" fill={isChampion ? GOLD_SUM : INK}>
                    =
                  </text>
                  {renderFrac(180, 0, '3×2', 4, { scale: 0.96, barWidth: 50, isChampion })}
                </g>
                {showFinalDenomResult && (
                  <g transform={`translate(274, 0) scale(${finalResultScale})`}>
                    <text x="-52" y="9" textAnchor="middle" className="font-game" fontSize="21" fill={isChampion ? GOLD_SUM : INK}>
                      =
                    </text>
                    {renderFrac(-26, 0, 6, 4, { scale: 0.96, barWidth: 28, isChampion })}
                    <text x="-2" y="9" textAnchor="middle" className="font-game" fontSize="21" fill={isChampion ? GOLD_SUM : INK}>
                      =
                    </text>
                    {renderFrac(38, 0, 1, 2, {
                      whole: 1,
                      scale: 1.0,
                      barWidth: 26,
                      numColor: isChampion ? GOLD_SUM : EMERALD,
                      denColor: isChampion ? '#7DD3FC' : EMERALD,
                      isChampion,
                    })}
                  </g>
                )}
              </>
            )}
          </g>

          {/* Shield card */}
          <g transform="translate(150, 286)">
            <rect
              x="-132"
              y="-34"
              width="264"
              height="68"
              rx="10"
              fill={step === 1 ? '#FEE2E2' : isChampion ? '#1E293B' : '#ECFDF5'}
              stroke={step === 1 ? RED_WARN : isChampion ? GOLD_SUM : EMERALD}
              strokeWidth="2.4"
            />
            <text
              x="0"
              y="-8"
              textAnchor="middle"
              className="font-game"
              fontSize="11.6"
              fill={step === 1 ? RED_WARN : isChampion ? GOLD_SUM : EMERALD}
            >
              {step === 1 ? '통분이 아니야! 분모 4는 절대 잠금!' : '분모 4 그대로! (3×2)/4 = 6/4 = 1과 1/2 ⭕'}
            </text>
            <text x="0" y="16" textAnchor="middle" className="font-body font-bold" fontSize="11.2" fill={isChampion ? '#F8FAFC' : '#334155'}>
              자연수 곱셈은 무조건 위(분자)에만!
            </text>
          </g>

          {(() => {
            let dRot = 0;
            let dArmL: [number, number] | undefined;
            let dArmR: [number, number] | undefined;
            let dLegs: [number, number] | undefined;
            let helperProp: React.ReactNode = null;

            if (step === 0) {
              jX = 298;
              jY = 344 - Math.abs(Math.sin(p * Math.PI)) * 4;
              dArmL = [-22, -8];
            } else if (step === 1) {
              if (p < 0.16) {
                jX = 316;
                jY = 344 - Math.abs(Math.sin(p * Math.PI * 4)) * 6;
              } else if (p < 0.34) {
                const leapT = easeOutCubic((p - 0.16) / 0.18);
                jX = 316;
                jY = lerp(344, 174, leapT);
                dRot = -12;
                dLegs = [-12, 46];
              } else if (p < 0.68) {
                jX = 316;
                jY = 174;
                dRot = -14;
                dArmL = [-24, -10];
                dArmR = [18, 12];
                dLegs = [-12, 46];
              } else {
                const landT = easeOutCubic((p - 0.68) / 0.28);
                jX = lerp(316, 298, landT);
                jY = lerp(174, 344, landT);
                if (landT < 0.9) dLegs = [-11, 48];
              }
            } else if (step === 2) {
              if (p < 0.42) {
                // Guard denominator 4 with a shield badge!
                jX = 56;
                jY = 232;
                dArmL = [-18, -18];
                dArmR = [18, -18];
                helperProp = (
                  <g transform="translate(56, 206)">
                    <rect x="-28" y="-11" width="56" height="22" rx="6" fill="#DBEAFE" stroke={BLUE_P} strokeWidth="2" />
                    <text x="0" y="4" textAnchor="middle" className="font-game" fontSize="10.2" fill={BLUE_P}>
                      분모 잠금
                    </text>
                  </g>
                );
              } else {
                // Carry 2 from 114 directly up into (3×2)/4 numerator at x=180
                const carryT = easeInOutCubic((p - 0.42) / 0.42);
                jX = lerp(114, 180, carryT);
                jY = 228 - Math.sin(carryT * Math.PI) * 18;
                dArmL = [-14, -24];
                dArmR = [14, -24];
                if (carryT < 0.85) {
                  helperProp = renderHeldNumberTile(jX, jY - 26, 2, ORANGE);
                }
              }
            } else {
              jX = 304;
              jY = 342 - Math.abs(Math.sin(p * Math.PI * 3)) * 12;
            }
            return (
              <>
                {step === 1 && p >= 0.2 && p < 0.72 && (
                  <g stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" opacity="0.55">
                    <line x1="308" y1="224" x2="308" y2="270" />
                    <line x1="324" y1="234" x2="324" y2="282" />
                  </g>
                )}
                {helperProp}
                {renderJollaman(
                  jX,
                  jY,
                  dRot,
                  0.7,
                  0.7,
                  isChampion,
                  step === 1 && p < 0.32,
                  step === 1 && p >= 0.32 && p < 0.68,
                  dArmL,
                  dArmR,
                  dLegs,
                  dLegs ? [-dLegs[0], dLegs[1]] : undefined,
                  (step === 2 && p >= 0.65) || (step === 1 && p >= 0.68)
                )}
                {step === 1 && renderBonkFist(302, 168, 222, 148, bonkProgress, 0.34, 0.68)}
              </>
            );
          })()}
        </g>
      );
    }

    if (lessonId === 'fracmul_whole_x_frac') {
      const basketsLit = step > 1 ? 2 : step === 1 ? (p > 0.32 ? 2 : p > 0.1 ? 1 : 0) : 0;
      const moveUpT = step === 1 ? easeOutCubic(clamp01((p - 0.52) / 0.44)) : step > 1 ? 1 : 0;
      const slash63 = step === 2 ? clamp01(p * 1.9) : step > 2 ? 1 : 0;
      const showFinal4 = step >= 2 && (step > 2 || p > 0.55);

      return (
        <g>
          {renderTopHeaderChip('‘6의 2/3’ = 3묶음 중 2묶음!', BLUE_P)}

          {/* 3 Baskets representing 6 divided into 3 groups */}
          <g transform="translate(46, 94)">
            {[0, 1, 2].map((g) => {
              const gx = g * 92;
              const taken = g < basketsLit;
              return (
                <g key={g}>
                  <rect
                    x={gx}
                    y="0"
                    width="80"
                    height="56"
                    rx="10"
                    fill={taken ? (isChampion ? '#1E3A8A' : '#DBEAFE') : isChampion ? '#1E293B' : '#FFFFFF'}
                    stroke={taken ? (isChampion ? GOLD_SUM : BLUE_P) : '#94A3B8'}
                    strokeWidth={taken ? 2.8 : 1.8}
                    strokeDasharray={taken ? 'none' : '4 3'}
                  />
                  <circle cx={gx + 26} cy="24" r="10" fill={taken ? '#FB923C' : '#CBD5E1'} stroke={INK} strokeWidth="1.8" />
                  <circle cx={gx + 54} cy="24" r="10" fill={taken ? '#FB923C' : '#CBD5E1'} stroke={INK} strokeWidth="1.8" />
                  <text
                    x={gx + 40}
                    y="49"
                    textAnchor="middle"
                    className="font-game"
                    fontSize="10.5"
                    fill={taken ? (isChampion ? GOLD_SUM : BLUE_P) : '#64748B'}
                  >
                    {taken ? `${g + 1}묶음 GET!` : '나머지 1묶음'}
                  </text>
                </g>
              );
            })}
          </g>

          {/* Main fraction equation */}
          <g transform="translate(0, 232)">
            <text
              x="58"
              y="12"
              textAnchor="middle"
              className="font-mono-num font-bold"
              fontSize="36"
              fill={ORANGE}
              stroke={isChampion ? INK : '#FFFFFF'}
              strokeWidth="4.6"
              paintOrder="stroke"
            >
              6
            </text>
            <text x="90" y="9" textAnchor="middle" className="font-game" fontSize="24" fill={isChampion ? GOLD_SUM : INK}>
              ×
            </text>
            {renderFrac(126, 0, 2, 3, { scale: 1.15, isChampion })}

            {step >= 1 && (
              <>
                <text x="164" y="9" textAnchor="middle" className="font-game" fontSize="24" fill={isChampion ? GOLD_SUM : INK}>
                  =
                </text>
                <g transform="translate(216, 0)" opacity={moveUpT}>
                  {renderFrac(0, 0, '6×2', 3, {
                    scale: 1.08,
                    barWidth: 56,
                    isChampion,
                    crossNumColor: slash63 > 0.35 ? RED_WARN : undefined,
                    crossDenColor: slash63 > 0.35 ? RED_WARN : undefined,
                    crossNumRange: [-23, -5],
                    crossDenRange: [-11, 11],
                  })}
                  {renderLaserLine(-18, -22, 14, 24, RED_WARN, slash63)}
                  {slash63 > 0.65 && (
                    <>
                      {renderCancelBadge(-22, -42, 2, RED_WARN, '#FEF2F2', easeOutCubic((slash63 - 0.65) * 3))}
                      {renderCancelBadge(22, 40, 1, RED_WARN, '#FEF2F2', easeOutCubic((slash63 - 0.65) * 3))}
                    </>
                  )}
                </g>
              </>
            )}

            {showFinal4 && (
              <g transform="translate(284, 0)">
                <text x="-22" y="9" textAnchor="middle" className="font-game" fontSize="24" fill={isChampion ? GOLD_SUM : INK}>
                  =
                </text>
                <circle cx="14" cy="0" r="27" fill={isChampion ? '#FEF08A' : '#D1FAE5'} stroke={isChampion ? GOLD_SUM : EMERALD} strokeWidth="3" />
                <text x="14" y="11" textAnchor="middle" className="font-mono-num font-bold" fontSize="34" fill={isChampion ? '#92400E' : EMERALD}>
                  4
                </text>
              </g>
            )}
          </g>

          {(() => {
            let wRot = 0;
            let wArmL: [number, number] | undefined;
            let wArmR: [number, number] | undefined;
            let wLegs: [number, number] | undefined;
            let propEl: React.ReactNode = null;

            if (step === 0) {
              jX = 296;
              jY = 344 - Math.abs(Math.sin(p * Math.PI)) * 4;
              wArmL = [-20, -18];
            } else if (step === 1) {
              if (p < 0.52) {
                // Tap Basket 1 and Basket 2 in order to collect 2 groups!
                const grabT = easeInOutCubic(p / 0.52);
                jX = lerp(86, 178, grabT);
                jY = 172;
                wArmL = [-10, -24];
                wArmR = [14, -24];
                wLegs = [-11, 52];
              } else {
                // Carry 6 up into numerator (6×2)/3
                const carryT = easeInOutCubic((p - 0.52) / 0.48);
                jX = lerp(64, 210, carryT);
                jY = 304 - Math.sin(carryT * Math.PI) * 16;
                wRot = carryT < 0.85 ? 8 : 0;
                wArmL = [-14, -24];
                wArmR = [14, -24];
                wLegs = [-11, 52];
                if (carryT < 0.82) {
                  propEl = renderHeldNumberTile(jX, jY - 26, 6, ORANGE);
                }
              }
            } else if (step === 2) {
              if (p < 0.55) {
                // Aim laser at 6 <-> 3 to cancel ÷3
                jX = 216;
                jY = 316;
                wArmL = [-16, -20];
                wArmR = [14, -24];
                if (slash63 > 0.05 && slash63 < 0.9) {
                  propEl = renderHandLaserBeam(jX + 10, jY - 17, 216, 232, RED_WARN, true);
                }
              } else {
                // Present final 4 medal
                jX = lerp(216, 298, easeOutCubic((p - 0.55) / 0.25));
                jY = 316;
                wArmL = [-18, -22];
                wArmR = [16, -12];
              }
            } else {
              jX = 304;
              jY = 342 - Math.abs(Math.sin(p * Math.PI * 3)) * 12;
            }
            return (
              <>
                {/* impact bursts removed */}
                {propEl}
                {renderJollaman(
                  jX,
                  jY,
                  wRot,
                  0.7,
                  0.7,
                  isChampion,
                  false,
                  step === 1 && p >= 0.52 && p < 0.92,
                  wArmL,
                  wArmR,
                  wLegs,
                  wLegs ? [-wLegs[0], wLegs[1]] : undefined,
                  step === 2 && p >= 0.55
                )}
              </>
            );
          })()}
        </g>
      );
    }

    if (lessonId === 'fracmul_area_model') {
      const show23 = step >= 1;
      const show34 = step >= 1 && (step > 1 || p > 0.38);
      const showEq = step >= 2;
      const showCancel = step >= 2 && (step > 2 || p > 0.45);

      return (
        <g>
          {renderTopHeaderChip('2/3 × 3/4 = 겹친 밭 넓이 원리!', EMERALD)}

          {/* 3 rows x 4 cols Interactive Field Grid */}
          <g transform="translate(88, 122)">
            {Array.from({ length: 3 }).map((_, r) =>
              Array.from({ length: 4 }).map((__, c) => {
                const in23 = show23 && r < 2;
                const in34 = show34 && c < 3;
                const fill =
                  in23 && in34
                    ? '#10B981'
                    : in23
                    ? '#93C5FD'
                    : in34
                    ? '#FED7AA'
                    : '#FFFFFF';
                return (
                  <rect
                    key={`fm-grid-${r}-${c}`}
                    x={c * 46}
                    y={r * 36}
                    width="46"
                    height="36"
                    fill={fill}
                    stroke={INK}
                    strokeWidth="2.2"
                  />
                );
              })
            )}

            {/* Left 2/3 bracket */}
            <path d="M -8 2 L -14 2 L -14 70 L -8 70" fill="none" stroke={isChampion ? '#7DD3FC' : BLUE_P} strokeWidth="2.6" />
            {renderFrac(-34, 36, 2, 3, { scale: 0.78, barWidth: 22, numColor: BLUE_P, denColor: BLUE_P, isChampion })}

            {/* Top 3/4 bracket */}
            {show34 && (
              <>
                <path d="M 2 -8 L 2 -14 L 136 -14 L 136 -8" fill="none" stroke={ORANGE} strokeWidth="2.6" />
                <text x="69" y="-20" textAnchor="middle" className="font-game" fontSize="13.5" fill={isChampion ? GOLD_SUM : ORANGE}>
                  가로 3/4 (겹친 6칸!)
                </text>
              </>
            )}
          </g>

          {/* Bottom Multiplication Formula */}
          {showEq && (
            <g transform="translate(0, 294)">
              {renderFrac(38, 0, 2, 3, { scale: 0.88, barWidth: 26, isChampion })}
              <text x="61" y="7" textAnchor="middle" className="font-game" fontSize="18" fill={isChampion ? GOLD_SUM : INK}>
                ×
              </text>
              {renderFrac(84, 0, 3, 4, { scale: 0.88, barWidth: 26, isChampion })}
              <text x="108" y="7" textAnchor="middle" className="font-game" fontSize="18" fill={isChampion ? GOLD_SUM : INK}>
                =
              </text>
              {renderFrac(143, 0, '2×3', '3×4', { scale: 0.86, barWidth: 42, isChampion })}
              {(step > 2 || p > 0.22) && (
                <g opacity={step > 2 ? 1 : easeOutCubic(clamp01((p - 0.22) * 4))}>
                  <text x="176" y="7" textAnchor="middle" className="font-game" fontSize="18" fill={isChampion ? GOLD_SUM : INK}>
                    =
                  </text>
                  {renderFrac(201, 0, 6, 12, {
                    scale: 0.88,
                    barWidth: 28,
                    numColor: isChampion ? GOLD_SUM : EMERALD,
                    denColor: isChampion ? '#7DD3FC' : EMERALD,
                    isChampion,
                  })}
                </g>
              )}
              {showCancel && (
                <g opacity={step > 2 ? 1 : easeOutCubic(clamp01((p - 0.45) * 3))}>
                  <text x="228" y="7" textAnchor="middle" className="font-game" fontSize="18" fill={isChampion ? GOLD_SUM : INK}>
                    =
                  </text>
                  {renderFrac(254, 0, 1, 2, {
                    scale: 1.0,
                    barWidth: 28,
                    numColor: isChampion ? GOLD_SUM : EMERALD,
                    denColor: isChampion ? '#7DD3FC' : EMERALD,
                    isChampion,
                  })}
                </g>
              )}
            </g>
          )}

          {(() => {
            let aArmL: [number, number] | undefined;
            let aArmR: [number, number] | undefined;
            let aLegs: [number, number] | undefined;
            let paintTool: React.ReactNode = null;

            if (step === 0) {
              jX = 306;
              jY = 344 - Math.abs(Math.sin(p * Math.PI)) * 4;
              aArmL = [-22, -16];
            } else if (step === 1) {
              if (p < 0.38) {
                // Paint 2/3 rows blue from the right edge of the field
                const sweep = Math.sin((p / 0.38) * Math.PI * 2) * 14;
                jX = 296;
                jY = 158;
                aArmL = [-26, -8 + sweep * 0.4];
                aArmR = [14, 16];
                paintTool = renderPaintBrush(jX + (-26) * 0.7, jY + (-8 + sweep * 0.4) * 0.7, -55, BLUE_P);
              } else {
                // Sweep horizontally across bottom of field painting 3/4 columns orange -> green overlap!
                const colT = easeInOutCubic((p - 0.38) / 0.62);
                jX = lerp(104, 232, colT);
                jY = 248;
                const wave = Math.sin(p * 26) * 10;
                aArmL = [-14, 16];
                aArmR = [6 + wave * 0.4, -28];
                aLegs = [-11, 52];
                if (colT < 0.85) {
                  paintTool = renderPaintBrush(jX + (6 + wave * 0.4) * 0.7, jY + (-28) * 0.7, 15, ORANGE);
                }
              }
            } else if (step === 2) {
              // Point to the 6/12 formula then stand beside 1/2
              const slideT = easeOutCubic(clamp01(p * 1.8));
              jX = lerp(272, 304, slideT);
              jY = 294;
              aArmL = [-24, -10];
              aArmR = [16, -16];
            } else {
              jX = 306;
              jY = 342 - Math.abs(Math.sin(p * Math.PI * 3)) * 12;
            }
            return (
              <>
                {/* impact bursts removed */}
                {step === 2 && p < 0.48 && renderMiniCard(jX, jY - 28, '1/2', { color: EMERALD, border: EMERALD, bg: '#ECFDF5', w: 46, h: 25 })}
                {paintTool}
                {renderJollaman(
                  jX,
                  jY,
                  0,
                  0.7,
                  0.7,
                  isChampion,
                  false,
                  false,
                  aArmL,
                  aArmR,
                  aLegs,
                  aLegs ? [-aLegs[0], aLegs[1]] : undefined,
                  step === 2 || (step === 1 && p >= 0.85)
                )}
              </>
            );
          })()}
        </g>
      );
    }

    if (lessonId === 'fracmul_cross_cancel') {
      const s1 = step === 1 ? clamp01(p * 1.8) : step > 1 ? 1 : 0;
      const s2 = step === 2 ? clamp01(p * 1.8) : step > 2 ? 1 : 0;
      const showAns = step >= 3;

      return (
        <g>
          {renderTopHeaderChip('위↔아래 대각선 X 레이저 약분!', EMERALD)}

          <g transform="translate(0, 178)">
            {renderFrac(88, 0, 4, 9, {
              scale: 1.38,
              barWidth: 40,
              isChampion,
              crossNumColor: s1 > 0.35 ? RED_WARN : undefined,
              crossDenColor: s2 > 0.35 ? BLUE_P : undefined,
            })}
            <text x="142" y="9" textAnchor="middle" className="font-game" fontSize="28" fill={isChampion ? GOLD_SUM : INK}>
              ×
            </text>
            {renderFrac(196, 0, 3, 8, {
              scale: 1.38,
              barWidth: 40,
              isChampion,
              crossNumColor: s2 > 0.35 ? BLUE_P : undefined,
              crossDenColor: s1 > 0.35 ? RED_WARN : undefined,
            })}

            {/* Laser 1: 4 <-> 8 */}
            {s1 > 0 && renderLaserLine(72, -26, 212, 28, RED_WARN, s1)}
            {s1 > 0.6 && (
              <>
                {renderCancelBadge(62, -56, 1, RED_WARN, '#FEF2F2', easeOutCubic((s1 - 0.6) * 2.5))}
                {renderCancelBadge(220, 56, 2, RED_WARN, '#FEF2F2', easeOutCubic((s1 - 0.6) * 2.5))}
              </>
            )}

            {/* Laser 2: 3 <-> 9 */}
            {s2 > 0 && renderLaserLine(212, -26, 72, 28, BLUE_P, s2)}
            {s2 > 0.6 && (
              <>
                {renderCancelBadge(220, -56, 1, BLUE_P, '#EFF6FF', easeOutCubic((s2 - 0.6) * 2.5))}
                {renderCancelBadge(62, 56, 3, BLUE_P, '#EFF6FF', easeOutCubic((s2 - 0.6) * 2.5))}
              </>
            )}

            {showAns && (
              <g transform={`translate(284, 0) scale(${step === 3 ? 0.6 + easeOutCubic(p * 1.6) * 0.4 : 1})`}>
                <text x="-44" y="9" textAnchor="middle" className="font-game" fontSize="26" fill={isChampion ? GOLD_SUM : INK}>
                  =
                </text>
                <circle cx="8" cy="0" r="40" fill={isChampion ? '#1E293B' : '#D1FAE5'} stroke={isChampion ? GOLD_SUM : EMERALD} strokeWidth="3" />
                {renderFrac(8, 0, 1, 6, {
                  scale: 1.2,
                  numColor: isChampion ? GOLD_SUM : EMERALD,
                  denColor: isChampion ? '#7DD3FC' : EMERALD,
                  isChampion,
                })}
              </g>
            )}
          </g>

          {/* Bottom Rule Reminder */}
          <g transform="translate(150, 294)">
            <rect
              x="-132"
              y="-26"
              width="264"
              height="52"
              rx="10"
              fill={isChampion ? '#1E293B' : '#FEF2F2'}
              stroke={isChampion ? GOLD_SUM : RED_WARN}
              strokeWidth="2.2"
            />
            <text x="0" y="-4" textAnchor="middle" className="font-game" fontSize="11.6" fill={isChampion ? GOLD_SUM : RED_WARN}>
              옆줄(분자끼리 · 분모끼리) 약분은 절대 땡!
            </text>
            <text x="0" y="16" textAnchor="middle" className="font-body font-bold" fontSize="10.8" fill={isChampion ? '#F8FAFC' : INK}>
              위(분자) ↔ 아래(분모) 대각선만 X 레이저 OK!
            </text>
          </g>

          {(() => {
            let cRot = 0;
            let cArmL: [number, number] | undefined;
            let cArmR: [number, number] | undefined;
            let beamEl: React.ReactNode = null;

            if (step === 0) {
              jX = 298;
              jY = 344 - Math.abs(Math.sin(p * Math.PI)) * 4;
              cArmL = [-22, -16];
            } else if (step === 1) {
              // Aim red diagonal X-laser 4 <-> 8 from left side
              jX = 34;
              jY = 216;
              cRot = 6;
              cArmL = [-14, 14];
              cArmR = [20, -24];
              beamEl = renderHandLaserBeam(
                jX + 14,
                jY - 17,
                lerp(72, 212, s1),
                lerp(152, 206, s1),
                RED_WARN,
                s1 > 0.04 && s1 < 0.94
              );
            } else if (step === 2) {
              // Aim blue diagonal X-laser 3 <-> 9 from right side
              jX = 278;
              jY = 216;
              cRot = -6;
              cArmL = [-22, -24];
              cArmR = [14, 14];
              beamEl = renderHandLaserBeam(
                jX - 15,
                jY - 17,
                lerp(212, 72, s2),
                lerp(152, 206, s2),
                BLUE_P,
                s2 > 0.04 && s2 < 0.94
              );
            } else if (step === 3) {
              // Hold up / present the 1/6 medallion!
              jX = 296;
              jY = 266;
              cArmL = [-16, -24];
              cArmR = [16, -24];
            } else {
              jX = 304;
              jY = 342 - Math.abs(Math.sin(p * Math.PI * 3)) * 12;
            }
            return (
              <>
                {/* impact bursts removed */}
                {step === 3 && p < 0.42 && renderMiniCard(jX, jY - 28, '1/6', { color: EMERALD, border: EMERALD, bg: '#ECFDF5', w: 46, h: 25 })}
                {beamEl}
                {renderJollaman(
                  jX,
                  jY,
                  cRot,
                  0.7,
                  0.7,
                  isChampion,
                  false,
                  false,
                  cArmL,
                  cArmR,
                  undefined,
                  undefined,
                  step === 3
                )}
              </>
            );
          })()}
        </g>
      );
    }

    if (lessonId === 'fracmul_mixed_split_trap') {
      const trapVisible = step === 1 && p < 0.88;
      const trapFling = step === 1 ? seg(p, 0.54, 0.88) : 0;
      const showConvert = step >= 2;
      const cancel3 = step >= 2 && (step > 2 || p > 0.35);
      const showAns = step >= 2 && (step > 2 || p > 0.65);

      return (
        <g>
          {renderTopHeaderChip(
            step === 1 ? '경보! 대분수 쪼개 곱하면 땡!!' : '무조건 가분수 변신부터!',
            step === 1 ? RED_WARN : EMERALD
          )}

          {/* Top Problem: 1 1/2 × 2 1/3 */}
          <g transform="translate(0, 134)">
            {renderFrac(84, 0, 1, 2, { whole: 1, scale: 1.05, barWidth: 30, isChampion })}
            <text x="132" y="9" textAnchor="middle" className="font-game" fontSize="24" fill={isChampion ? GOLD_SUM : INK}>
              ×
            </text>
            {renderFrac(200, 0, 1, 3, { whole: 2, scale: 1.05, barWidth: 30, isChampion })}
          </g>

          {/* Trap Box: 2와 1/6 ❌ getting bonked & flung off-screen */}
          {trapVisible && (
            <g
              transform={`translate(${152 - trapFling * 140}, ${242 - trapFling * 62 + trapFling * trapFling * 135}) rotate(${-trapFling * 420})`}
              opacity={clamp01(1 - trapFling * 0.9)}
            >
              <rect x="-112" y="-46" width="224" height="92" rx="12" fill="#FEF2F2" stroke={RED_WARN} strokeWidth="3" />
              <text x="0" y="-22" textAnchor="middle" className="font-game" fontSize="12.5" fill={RED_WARN}>
                1×2=2, 1/2×1/3=1/6 따로 곱하기?!
              </text>
              <text x="0" y="16" textAnchor="middle" className="font-mono-num font-bold" fontSize="28" fill={RED_WARN}>
                2와 1/6 ❌
              </text>
              <line x1="-88" y1="-8" x2="88" y2="30" stroke={RED_WARN} strokeWidth="3.2" />
              <line x1="88" y1="-8" x2="-88" y2="30" stroke={RED_WARN} strokeWidth="3.2" />
            </g>
          )}

          {step === 1 && renderShatterShards(152, 242, p, 0.56, 0.96)}
          {/* impact bursts removed */}

          {/* Correct Transform: 3/2 × 7/3 = 7/2 = 3과 1/2 */}
          {showConvert && (
            <g transform="translate(0, 250)">
              {/* Conversion arrows pulling mixed fractions down into improper fractions */}
              <g opacity={step === 2 ? easeOutCubic(clamp01(p * 2.2)) : 1}>
                <path d="M 84 -88 Q 62 -64 70 -38" fill="none" stroke={ORANGE} strokeWidth="2.4" strokeDasharray="4 3" />
                <polygon points="70,-34 65,-42 75,-42" fill={ORANGE} />
                <path d="M 196 -88 Q 160 -66 138 -38" fill="none" stroke={BLUE_P} strokeWidth="2.4" strokeDasharray="4 3" />
                <polygon points="136,-34 134,-43 143,-40" fill={BLUE_P} />
              </g>
              <rect
                x="24"
                y="-54"
                width="246"
                height="108"
                rx="12"
                fill={isChampion ? '#1E293B' : '#ECFDF5'}
                stroke={isChampion ? GOLD_SUM : EMERALD}
                strokeWidth="2.6"
              />
              {renderFrac(72, 2, 3, 2, {
                scale: 1.05,
                barWidth: 32,
                isChampion,
                crossNumColor: cancel3 ? RED_WARN : undefined,
              })}
              <text x="104" y="10" textAnchor="middle" className="font-game" fontSize="20" fill={isChampion ? GOLD_SUM : INK}>
                ×
              </text>
              {renderFrac(136, 2, 7, 3, {
                scale: 1.05,
                barWidth: 32,
                isChampion,
                crossDenColor: cancel3 ? RED_WARN : undefined,
              })}
              {cancel3 && (
                <>
                  {renderLaserLine(62, -16, 146, 20, RED_WARN, step > 2 ? 1 : clamp01((p - 0.35) * 3))}
                  {renderCancelBadge(54, -36, 1, RED_WARN, '#FEF2F2', 0.85)}
                  {renderCancelBadge(152, 36, 1, RED_WARN, '#FEF2F2', 0.85)}
                </>
              )}
              {showAns && (
                <g transform="translate(216, 2)">
                  <text x="-44" y="8" textAnchor="middle" className="font-game" fontSize="20" fill={isChampion ? GOLD_SUM : INK}>
                    =
                  </text>
                  {renderFrac(6, 0, 1, 2, {
                    whole: 3,
                    scale: 1.05,
                    barWidth: 28,
                    numColor: isChampion ? GOLD_SUM : EMERALD,
                    denColor: isChampion ? '#7DD3FC' : EMERALD,
                    isChampion,
                  })}
                </g>
              )}
            </g>
          )}

          {(() => {
            let mRot = 0;
            let mArmL: [number, number] | undefined;
            let mArmR: [number, number] | undefined;
            let mLegs: [number, number] | undefined;
            let beamEl: React.ReactNode = null;

            if (step === 0) {
              jX = 298;
              jY = 344 - Math.abs(Math.sin(p * Math.PI)) * 4;
              mArmL = [-22, -16];
            } else if (step === 1) {
              if (p < 0.16) {
                jX = 302;
                jY = 344 - Math.abs(Math.sin(p * Math.PI * 4)) * 6;
              } else if (p < 0.34) {
                const leapT = easeOutCubic((p - 0.16) / 0.18);
                jX = 302;
                jY = lerp(344, 240, leapT);
                mRot = -12;
                mLegs = [-12, 46];
              } else if (p < 0.68) {
                jX = 302;
                jY = 240;
                mRot = -14;
                mArmL = [-24, -8];
                mArmR = [16, 14];
                mLegs = [-12, 46];
              } else {
                const landT = easeOutCubic((p - 0.68) / 0.28);
                jX = lerp(302, 298, landT);
                jY = lerp(240, 344, landT);
                if (landT < 0.9) mLegs = [-11, 48];
              }
            } else if (step === 2) {
              if (p < 0.35) {
                // Pull mixed fractions down to improper fractions
                const pullT = easeOutCubic(p / 0.35);
                jX = 306;
                jY = lerp(176, 246, pullT);
                mArmL = [-24, lerp(-16, 8, pullT)];
                mArmR = [14, 16];
              } else if (p < 0.66) {
                // Aim red laser to cancel 3 <-> 3
                jX = 306;
                jY = 246;
                mRot = -6;
                mArmL = [-26, -12];
                mArmR = [14, 16];
                const laserP = clamp01((p - 0.35) * 3);
                beamEl = renderHandLaserBeam(jX - 18, jY - 8, lerp(62, 146, laserP), lerp(234, 270, laserP), RED_WARN, laserP < 0.95);
              } else {
                // Present 3과 1/2 answer
                jX = 306;
                jY = 246;
                mArmL = [-22, -16];
                mArmR = [18, -18];
              }
            } else {
              jX = 304;
              jY = 342 - Math.abs(Math.sin(p * Math.PI * 3)) * 12;
            }
            return (
              <>
                {step === 1 && p >= 0.2 && p < 0.72 && (
                  <g stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" opacity="0.55">
                    <line x1="296" y1="286" x2="296" y2="332" />
                    <line x1="312" y1="292" x2="312" y2="338" />
                  </g>
                )}
                {step === 2 && p < 0.36 && renderMiniCard(jX, jY - 28, '3/2·7/3', { color: ORANGE, border: ORANGE, bg: '#FFF7ED', w: 58, h: 25, fontSize: 11.2 })}
                {beamEl}
                {renderJollaman(
                  jX,
                  jY,
                  mRot,
                  0.7,
                  0.7,
                  isChampion,
                  step === 1 && p < 0.32,
                  step === 1 && p >= 0.32 && p < 0.68,
                  mArmL,
                  mArmR,
                  mLegs,
                  mLegs ? [-mLegs[0], mLegs[1]] : undefined,
                  (step === 2 && p >= 0.66) || (step === 1 && p >= 0.68)
                )}
                {step === 1 && renderBonkFist(286, 240, 152, 242, p, 0.34, 0.68)}
              </>
            );
          })()}
        </g>
      );
    }

    if (lessonId === 'fracmul_mixed_steps') {
      const showImproper = step >= 1;
      const cancel4 = step === 2 ? clamp01(p * 2.1) : step > 2 ? 1 : 0;
      const cancel93 = step === 2 ? clamp01((p - 0.32) * 2.1) : step > 2 ? 1 : 0;
      const showFinal = step >= 3;

      return (
        <g>
          {renderTopHeaderChip('대분수 곱셈 3단계 필살 공식!', EMERALD)}

          {/* Step 1 Original Mixed: 2 1/4 × 1 1/3 */}
          <g transform="translate(0, 120)">
            <rect x="22" y="-20" width="66" height="28" rx="7" fill="#FFEDD5" stroke={ORANGE} strokeWidth="2" />
            <text x="55" y="-1" textAnchor="middle" className="font-game" fontSize="11.5" fill={ORANGE}>
              ① 변신!
            </text>
            {renderFrac(148, 0, 1, 4, { whole: 2, scale: 1.0, barWidth: 28, isChampion })}
            <text x="192" y="8" textAnchor="middle" className="font-game" fontSize="22" fill={isChampion ? GOLD_SUM : INK}>
              ×
            </text>
            {renderFrac(246, 0, 1, 3, { whole: 1, scale: 1.0, barWidth: 28, isChampion })}
          </g>

          {/* Step 2 Improper & X-Cancel */}
          {showImproper && (
            <g transform="translate(0, 210)" opacity={step === 1 ? easeOutCubic(p * 1.5) : 1}>
              <rect x="22" y="-18" width="66" height="28" rx="7" fill="#DBEAFE" stroke={BLUE_P} strokeWidth="2" />
              <text x="55" y="1" textAnchor="middle" className="font-game" fontSize="11.5" fill={BLUE_P}>
                ② X약분!
              </text>

              {renderFrac(146, 0, 9, 4, {
                scale: 1.16,
                barWidth: 36,
                isChampion,
                crossNumColor: cancel93 > 0.35 ? RED_WARN : undefined,
                crossDenColor: cancel4 > 0.35 ? BLUE_P : undefined,
              })}
              <text x="192" y="8" textAnchor="middle" className="font-game" fontSize="24" fill={isChampion ? GOLD_SUM : INK}>
                ×
              </text>
              {renderFrac(238, 0, 4, 3, {
                scale: 1.16,
                barWidth: 36,
                isChampion,
                crossNumColor: cancel4 > 0.35 ? BLUE_P : undefined,
                crossDenColor: cancel93 > 0.35 ? RED_WARN : undefined,
              })}

              {cancel4 > 0 && renderLaserLine(134, 24, 248, -24, BLUE_P, cancel4)}
              {cancel4 > 0.6 && (
                <>
                  {renderCancelBadge(126, 44, 1, BLUE_P, '#EFF6FF', 0.85)}
                  {renderCancelBadge(256, -44, 1, BLUE_P, '#EFF6FF', 0.85)}
                </>
              )}

              {cancel93 > 0 && renderLaserLine(134, -24, 248, 24, RED_WARN, cancel93)}
              {cancel93 > 0.6 && (
                <>
                  {renderCancelBadge(126, -44, 3, RED_WARN, '#FEF2F2', 0.85)}
                  {renderCancelBadge(256, 44, 1, RED_WARN, '#FEF2F2', 0.85)}
                </>
              )}
            </g>
          )}

          {/* Step 3 Final: = 3 */}
          {showFinal && (
            <g transform="translate(0, 298)" opacity={step === 3 ? easeOutCubic(p * 1.6) : 1}>
              <rect x="22" y="-16" width="66" height="28" rx="7" fill="#D1FAE5" stroke={EMERALD} strokeWidth="2" />
              <text x="55" y="3" textAnchor="middle" className="font-game" fontSize="11.5" fill={EMERALD}>
                ③ 곱셈!
              </text>
              {renderFrac(146, 0, '3×1', '1×1', {
                scale: 0.96,
                barWidth: 44,
                numColor: isChampion ? GOLD_SUM : EMERALD,
                denColor: isChampion ? '#7DD3FC' : EMERALD,
                isChampion,
              })}
              <text x="192" y="8" textAnchor="middle" className="font-game" fontSize="24" fill={isChampion ? GOLD_SUM : INK}>
                =
              </text>
              <circle cx="236" cy="0" r="28" fill={isChampion ? '#FEF08A' : '#D1FAE5'} stroke={isChampion ? GOLD_SUM : EMERALD} strokeWidth="3" />
              <text x="236" y="11" textAnchor="middle" className="font-mono-num font-bold" fontSize="34" fill={isChampion ? '#92400E' : EMERALD}>
                3
              </text>
            </g>
          )}

          {(() => {
            let sRot = 0;
            let sArmL: [number, number] | undefined;
            let sArmR: [number, number] | undefined;
            let beamEl: React.ReactNode = null;

            if (step === 0) {
              jX = 298;
              jY = 344 - Math.abs(Math.sin(p * Math.PI)) * 4;
              sArmL = [-22, -18];
            } else if (step === 1) {
              // ① 변신: pull mixed numbers down into 9/4 × 4/3 row
              const pullT = easeOutCubic(clamp01(p * 1.4));
              jX = 302;
              jY = lerp(128, 190, pullT);
              sArmL = [-24, lerp(-16, 10, pullT)];
              sArmR = [14, 14];
              beamEl = (
                <g opacity={pullT}>
                  <path d="M 148 152 Q 134 168 144 182" fill="none" stroke={ORANGE} strokeWidth="2.2" strokeDasharray="3 3" />
                  <path d="M 244 152 Q 254 168 242 182" fill="none" stroke={BLUE_P} strokeWidth="2.2" strokeDasharray="3 3" />
                </g>
              );
            } else if (step === 2) {
              // ② X약분: fire blue 4<->4 then red 9<->3 lasers from right of row 2
              jX = 302;
              jY = 210;
              sRot = -6;
              if (p < 0.45) {
                sArmL = [-26, -6];
                sArmR = [14, 14];
                beamEl = renderHandLaserBeam(
                  jX - 18,
                  jY - 4,
                  lerp(134, 248, cancel4),
                  lerp(234, 186, cancel4),
                  BLUE_P,
                  cancel4 > 0.04 && cancel4 < 0.94
                );
              } else {
                sArmL = [-26, -18];
                sArmR = [14, 14];
                beamEl = renderHandLaserBeam(
                  jX - 18,
                  jY - 12,
                  lerp(134, 248, cancel93),
                  lerp(186, 234, cancel93),
                  RED_WARN,
                  cancel93 > 0.04 && cancel93 < 0.94
                );
              }
            } else if (step === 3) {
              // ③ 곱셈: gather remaining numbers into the 3 medallion!
              jX = 302;
              jY = 294;
              sArmL = [-24, -6];
              sArmR = [16, -18];
            } else {
              jX = 304;
              jY = 342 - Math.abs(Math.sin(p * Math.PI * 3)) * 12;
            }
            return (
              <>
                {/* impact bursts removed */}
                {step === 1 && p < 0.55 && renderMiniCard(jX, jY - 28, '9/4·4/3', { color: BLUE_P, border: BLUE_P, bg: '#EFF6FF', w: 58, h: 25, fontSize: 11.2 })}
                {beamEl}
                {renderJollaman(
                  jX,
                  jY,
                  sRot,
                  0.7,
                  0.7,
                  isChampion,
                  false,
                  false,
                  sArmL,
                  sArmR,
                  undefined,
                  undefined,
                  step === 3
                )}
              </>
            );
          })()}
        </g>
      );
    }

    // Lesson 9: fracmul_three_fracs (3/4 × 8/9 × 3/5 = 2/5)
    const d1 = step === 1 ? clamp01(p * 2.2) : step > 1 ? 1 : 0; // 4 <-> 8
    const d2 = step === 1 ? clamp01((p - 0.35) * 2.2) : step > 1 ? 1 : 0; // 3 <-> 9
    const d3 = step === 2 ? clamp01(p * 1.9) : step > 2 ? 1 : 0; // remaining 3 <-> 3
    const showFinalAns = step >= 3;

    return (
      <g>
        {renderTopHeaderChip('세 분수 한 줄 도미노 약분 쇼!', VIOLET)}

        <g transform="translate(0, 174)">
          {renderFrac(62, 0, 3, 4, {
            scale: 1.24,
            barWidth: 36,
            isChampion,
            crossNumColor: d2 > 0.35 ? RED_WARN : undefined,
            crossDenColor: d1 > 0.35 ? BLUE_P : undefined,
          })}
          <text x="102" y="9" textAnchor="middle" className="font-game" fontSize="24" fill={isChampion ? GOLD_SUM : INK}>
            ×
          </text>
          {renderFrac(142, 0, 8, 9, {
            scale: 1.24,
            barWidth: 36,
            isChampion,
            crossNumColor: d1 > 0.35 ? BLUE_P : undefined,
            crossDenColor: d2 > 0.35 ? RED_WARN : undefined,
          })}
          <text x="182" y="9" textAnchor="middle" className="font-game" fontSize="24" fill={isChampion ? GOLD_SUM : INK}>
            ×
          </text>
          {renderFrac(222, 0, 3, 5, {
            scale: 1.24,
            barWidth: 36,
            isChampion,
            crossNumColor: d3 > 0.35 ? EMERALD : undefined,
          })}

          {/* Domino 1: 4 <-> 8 */}
          {d1 > 0 && renderLaserLine(52, 22, 152, -24, BLUE_P, d1)}
          {d1 > 0.6 && (
            <>
              {renderCancelBadge(44, 46, 1, BLUE_P, '#EFF6FF', 0.86)}
              {renderCancelBadge(152, -48, 2, BLUE_P, '#EFF6FF', 0.86)}
            </>
          )}

          {/* Domino 2: 3 <-> 9 */}
          {d2 > 0 && renderLaserLine(52, -24, 152, 24, RED_WARN, d2)}
          {d2 > 0.6 && (
            <>
              {renderCancelBadge(44, -48, 1, RED_WARN, '#FEF2F2', 0.86)}
              {renderCancelBadge(152, 48, 3, RED_WARN, '#FEF2F2', 0.86)}
            </>
          )}

          {/* Domino 3: remaining 3 (badge) <-> top-right 3 */}
          {d3 > 0.25 && (
            <line x1="143" y1="57" x2="161" y2="39" stroke={EMERALD} strokeWidth="2.8" strokeLinecap="round" />
          )}
          {d3 > 0 && renderLaserLine(162, 44, 230, -24, EMERALD, d3)}
          {d3 > 0.6 && (
            <>
              {renderCancelBadge(179, 54, 1, EMERALD, '#ECFDF5', 0.84)}
              {renderCancelBadge(234, -48, 1, EMERALD, '#ECFDF5', 0.86)}
            </>
          )}

          {/* Final Answer 2/5 */}
          {showFinalAns && (
            <g transform={`translate(296, 0) scale(${step === 3 ? 0.6 + easeOutCubic(p * 1.6) * 0.4 : 1})`}>
              <text x="-44" y="9" textAnchor="middle" className="font-game" fontSize="24" fill={isChampion ? GOLD_SUM : INK}>
                =
              </text>
              <circle cx="4" cy="0" r="36" fill={isChampion ? '#1E293B' : '#EDE9FE'} stroke={isChampion ? GOLD_SUM : VIOLET} strokeWidth="3" />
              {renderFrac(4, 0, 2, 5, {
                scale: 1.15,
                numColor: isChampion ? GOLD_SUM : VIOLET,
                denColor: isChampion ? '#7DD3FC' : VIOLET,
                isChampion,
              })}
            </g>
          )}
        </g>

        {/* Bottom Domino Summary */}
        {showFinalAns && (
          <g transform="translate(150, 294)">
            <rect
              x="-132"
              y="-26"
              width="264"
              height="52"
              rx="10"
              fill={isChampion ? '#1E293B' : '#F5F3FF'}
              stroke={isChampion ? GOLD_SUM : VIOLET}
              strokeWidth="2.4"
            />
            <text x="0" y="-3" textAnchor="middle" className="font-game" fontSize="12.2" fill={isChampion ? GOLD_SUM : VIOLET}>
              남은 수: (1×2×1) / (1×1×5) = 2/5!
            </text>
            <text x="0" y="16" textAnchor="middle" className="font-body font-bold" fontSize="11.0" fill={isChampion ? '#E2E8F0' : '#4C1D95'}>
              한 줄로 세워 위·아래 도미노 약분 끝!
            </text>
          </g>
        )}

        {(() => {
          let tRot = 0;
          let tArmL: [number, number] | undefined;
          let tArmR: [number, number] | undefined;
          let tLegs: [number, number] | undefined;
          let beamEl: React.ReactNode = null;

          if (step === 0) {
            jX = 298;
            jY = 344 - Math.abs(Math.sin(p * Math.PI)) * 4;
            tArmL = [-22, -16];
          } else if (step === 1) {
            // Aim Domino 1 (4<->8) then Domino 2 (3<->9) directly below the first two fractions
            const aimSecond = p >= 0.48;
            jX = lerp(94, 114, easeInOutCubic(clamp01((p - 0.35) * 3)));
            jY = 278;
            if (!aimSecond) {
              tRot = -5;
              tArmL = [-14, -22];
              tArmR = [16, -20];
              beamEl = renderHandLaserBeam(
                jX + 11,
                jY - 14,
                lerp(52, 152, d1),
                lerp(196, 150, d1),
                BLUE_P,
                d1 > 0.04 && d1 < 0.94
              );
            } else {
              tRot = 5;
              tArmL = [-16, -20];
              tArmR = [14, -22];
              beamEl = renderHandLaserBeam(
                jX - 11,
                jY - 14,
                lerp(52, 152, d2),
                lerp(150, 198, d2),
                RED_WARN,
                d2 > 0.04 && d2 < 0.94
              );
            }
            tLegs = [-11, 52];
          } else if (step === 2) {
            // Slide right to aim Domino 3 (remaining 3 <-> top-right 3)
            jX = lerp(114, 198, easeOutCubic(clamp01(p * 2.5)));
            jY = 278;
            tRot = 5;
            tArmL = [-14, -18];
            tArmR = [18, -24];
            beamEl = renderHandLaserBeam(
              jX + 12,
              jY - 17,
              lerp(158, 230, d3),
              lerp(220, 150, d3),
              EMERALD,
              d3 > 0.04 && d3 < 0.94
            );
            tLegs = [-11, 52];
          } else if (step === 3) {
            // Stand underneath the 2/5 final medallion and hold it up proudly
            jX = 302;
            jY = 264;
            tArmL = [-16, -24];
            tArmR = [16, -24];
          } else {
            jX = 304;
            jY = 342 - Math.abs(Math.sin(p * Math.PI * 3)) * 12;
          }
          return (
            <>
              {/* impact bursts removed */}
              {step === 3 && p < 0.42 && renderMiniCard(jX, jY - 28, '2/5', { color: VIOLET, border: VIOLET, bg: '#F5F3FF', w: 46, h: 25 })}
              {beamEl}
              {renderJollaman(
                jX,
                jY,
                tRot,
                0.7,
                0.7,
                isChampion,
                false,
                false,
                tArmL,
                tArmR,
                tLegs,
                tLegs ? [-tLegs[0], tLegs[1]] : undefined,
                step === 3
              )}
            </>
          );
        })()}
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
                soundEnabled ? 'bg-violet-600 text-white' : 'bg-white hover:bg-slate-100 text-slate-800'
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
            aria-label={`${config.problemLabel} 3:4 제이맨 5-2 분수의 곱셈 쇼츠`}
          >
            <defs>
              <linearGradient id="jfracmul-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="72%" stopColor="#BAE6FD" />
                <stop offset="100%" stopColor="#E0F2FE" />
              </linearGradient>
              <linearGradient id="jfracmul-night" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0F172A" />
                <stop offset="100%" stopColor="#1E293B" />
              </linearGradient>
            </defs>

            <rect x="0" y="0" width="360" height="480" fill={isChampion ? 'url(#jfracmul-night)' : 'url(#jfracmul-sky)'} />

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

            {/* Red Rotating Siren on Trap Alarm Step (compact & clear of header & numbers) */}
            {showRedSirenNow && (() => {
              const spinRad = p * Math.PI * 10;
              const sweepX = Math.sin(spinRad) * 24;
              const sweepUp = -14 - Math.abs(Math.cos(spinRad)) * 14;
              return (
                <g transform="translate(28, 122) scale(0.76)">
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
              {step === 0 && renderStep0HintAndBubble(p, FRACMUL_STEP0_HINTS[lessonId])}
              {showRedSirenNow &&
                renderTrapWarnBanner(
                  blinkOn,
                  FRACMUL_STEP0_HINTS[lessonId].warn ?? '앗! 다시 한번 확인해 봐!'
                )}
              {isChampion && renderChampionSparks(304, 336, p)}
            </g>

            {/* Gold Verification Badge on Champion Step */}
            {isChampion && p >= 0.2 && (
              <g transform="translate(14, 344)" opacity={clamp01((p - 0.2) / 0.25)}>
                <rect x="0" y="0" width="262" height="36" rx="8" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2.6" />
                <text
                  x="131"
                  y="22.5"
                  textAnchor="middle"
                  className="font-game"
                  fontSize={verifyEquationText.length > 22 ? '11.2' : '12.2'}
                  fill="#92400E"
                >
                  검산: {verifyEquationText}
                </text>
              </g>
            )}

            {/* Bottom TIP Bar */}
            {(() => {
              const tipLen = activeMeta.tipBar.length;
              const tipFontSize = tipLen > 30 ? 10.1 : tipLen > 26 ? 10.4 : 10.8;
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
            accentColor="violet"
          />
        </div>
      </div>
    </div>
  );
};
