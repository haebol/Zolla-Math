import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Gauge, Play, Volume2, VolumeX } from 'lucide-react';
import { cartoonAudio } from '../utils/cartoonAudioEngine';
import { CartoonSfxCue } from '../data/fractionVideoScripts';
import {
  FracDiv6_1LessonId,
  getFracDiv6_1LessonConfig,
} from '../data/fracDiv6_1LessonConfigs';
import { ShortsCompactControlBar } from './ShortsCompactControlBar';

interface FracDiv6_1ShortsPlayerProps {
  lessonId: FracDiv6_1LessonId;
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
const lerp = (a: number, b: number, t: number) => a + (b - a) * clamp01(t);
const easeOutCubic = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
const easeInOutCubic = (t: number) => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};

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
  isHappy = false,
  legLeft?: [number, number],
  legRight?: [number, number]
) {
  const alX = armLeft?.[0] ?? (isChampion ? -16 : isPanic ? -17 : -14);
  const alY = armLeft?.[1] ?? (isChampion ? 10 : isPanic ? 2 : 28);
  const arX = armRight?.[0] ?? (isChampion ? 18 : isPanic ? 17 : 15);
  const arY = armRight?.[1] ?? (isChampion ? 4 : isPanic ? 2 : 15);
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
          <path d="M -7 0 Q -4.5 -3 -2 0" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M 2 0 Q 4.5 -3 7 0" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M -5 4.5 Q 0 10.5 5 4.5" fill="none" stroke={INK} strokeWidth="2.1" strokeLinecap="round" />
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
          key={`fd61-sh-${i}`}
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
        <circle cx="0" cy="0" r="10.5" fill="#FEF08A" stroke={INK} strokeWidth="2.4" />
        <text x="0" y="3.5" textAnchor="middle" className="font-game" fontSize="9.5" fill={RED_WARN}>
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
          x1={-barWidth * 0.36}
          y1="-27"
          x2={barWidth * 0.36}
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
          x1={-barWidth * 0.36}
          y1="7"
          x2={barWidth * 0.36}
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
        opacity="0.72"
      />
      <circle cx={handX} cy={handY} r="5" fill="#FEF08A" stroke={color} strokeWidth="1.8" />
    </g>
  );
}

function renderHeldNumberTile(x: number, y: number, val: string | number, color: string) {
  return (
    <g transform={`translate(${x}, ${y})`} pointerEvents="none">
      <rect x="-15" y="-13" width="30" height="26" rx="6" fill="#FFF7ED" stroke={color} strokeWidth="2.2" />
      <text x="0" y="6" textAnchor="middle" className="font-mono-num font-bold" fontSize="16" fill={color}>
        {val}
      </text>
    </g>
  );
}

function renderPizzaCutter(handX: number, handY: number, angleDeg: number) {
  return (
    <g transform={`translate(${handX}, ${handY}) rotate(${angleDeg})`} pointerEvents="none">
      <rect x="-2" y="-14" width="4" height="14" rx="1.5" fill="#92400E" stroke={INK} strokeWidth="1.2" />
      <circle cx="0" cy="-19" r="6" fill="#E2E8F0" stroke={INK} strokeWidth="1.6" />
      <circle cx="0" cy="-19" r="2" fill={ORANGE} />
    </g>
  );
}

function renderMagnifier(handX: number, handY: number) {
  return (
    <g transform={`translate(${handX}, ${handY}) rotate(-28)`} pointerEvents="none">
      <line x1="0" y1="0" x2="0" y2="-10" stroke="#78350F" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="0" cy="-18" r="8.5" fill="#DBEAFE" fillOpacity="0.65" stroke={BLUE_P} strokeWidth="2.4" />
    </g>
  );
}

function getFracDiv61ActionSfx(
  lessonId: FracDiv6_1LessonId,
  step: number
): { primary: CartoonSfxCue; secondary: CartoonSfxCue } {
  switch (lessonId) {
    case 'fracdiv61_one_div_nat':
      return step === 1 ? { primary: 'chop', secondary: 'pop' } : { primary: 'whoosh', secondary: 'coin' };
    case 'fracdiv61_nat_div_nat':
      return step === 1 ? { primary: 'chop', secondary: 'pop' } : { primary: 'whoosh', secondary: 'coin' };
    case 'fracdiv61_improper_quotient':
      return step === 1 ? { primary: 'whoosh', secondary: 'pop' } : { primary: 'step', secondary: 'coin' };
    case 'fracdiv61_order_swap_trap':
      return { primary: 'whoosh', secondary: 'coin' };
    case 'fracdiv61_num_divisible':
      return step === 1 ? { primary: 'chop', secondary: 'pop' } : { primary: 'step', secondary: 'coin' };
    case 'fracdiv61_equiv_scale':
      return step === 1 ? { primary: 'chop', secondary: 'whoosh' } : { primary: 'step', secondary: 'coin' };
    case 'fracdiv61_mul_reciprocal':
      return step === 1 ? { primary: 'whoosh', secondary: 'pop' } : { primary: 'step', secondary: 'coin' };
    case 'fracdiv61_mul_instead_trap':
      return { primary: 'whoosh', secondary: 'coin' };
    case 'fracdiv61_improper_div_nat':
      return step === 1 ? { primary: 'whoosh', secondary: 'pop' } : { primary: 'zap', secondary: 'coin' };
    case 'fracdiv61_mixed_div_nat':
      if (step === 1) return { primary: 'whoosh', secondary: 'pop' };
      if (step === 2) return { primary: 'zap', secondary: 'chop' };
      return { primary: 'step', secondary: 'coin' };
    case 'fracdiv61_mixed_split_trap':
      return { primary: 'whoosh', secondary: 'coin' };
    case 'fracdiv61_forget_reduce_trap':
      return { primary: 'zap', secondary: 'coin' };
  }
}


const TRAP_LESSONS: ReadonlySet<FracDiv6_1LessonId> = new Set([
  'fracdiv61_order_swap_trap',
  'fracdiv61_mul_instead_trap',
  'fracdiv61_mixed_split_trap',
  'fracdiv61_forget_reduce_trap',
]);

export const FracDiv6_1ShortsPlayer: React.FC<FracDiv6_1ShortsPlayerProps> = ({
  lessonId,
  onClose,
  closeLabel = '목록',
  isModal = false,
}) => {
  const config = getFracDiv6_1LessonConfig(lessonId);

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
      case 'fracdiv61_one_div_nat':
        return [
          { step: 0, tipBar: '0단계 · 1 ÷ 4! 피자 1판을 4명이 똑같이 나누면 몇 판?' },
          { step: 1, tipBar: '1단계 · 피자를 4조각 쓱! 한 사람 몫 1조각 = 1/4판!' },
          { step: 2, tipBar: '2단계 · 앞 1은 위 분자! 뒤 4(사람 수)는 아래 분모!' },
          { step: 3, tipBar: '3단계 · 검산: 1/4 × 4 = 1판 ✓ 1 ÷ ● = 1/● 완성!' },
        ];
      case 'fracdiv61_nat_div_nat':
        return [
          { step: 0, tipBar: '0단계 · 3 ÷ 4! 피자 3판을 4명이 똑같이 나누면?' },
          { step: 1, tipBar: '1단계 · 3판 모두 4등분! 1/4조각씩 3개 = 3/4판!' },
          { step: 2, tipBar: '2단계 · 공식 ▲÷● = ▲/●! 앞(3)→위, 뒤(4)→아래!' },
          { step: 3, tipBar: '3단계 · 검산: 3/4 × 4 = 3판 ✓ 기호 ÷ 모양 그대로!' },
        ];
      case 'fracdiv61_improper_quotient':
        return [
          { step: 0, tipBar: '0단계 · 5 ÷ 3! 앞 수 5가 뒤 수 3보다 크면 몫은?' },
          { step: 1, tipBar: '1단계 · 앞(5)→위, 뒤(3)→아래! 먼저 가분수 5/3 변신!' },
          { step: 2, tipBar: '2단계 · 5 안에 3이 1번+나머지 2 → 대분수 1과 2/3!' },
          { step: 3, tipBar: '3단계 · 검산: 1과 2/3 × 3 = 5 ✓ 가분수→대분수!' },
        ];
      case 'fracdiv61_order_swap_trap':
        return [
          { step: 0, tipBar: '0단계 · 3 ÷ 5! 큰 수 5가 무조건 아래로 갈까?' },
          { step: 1, tipBar: '1단계(경보) · 5/3 ❌ 꿀밤! 3개 나눴는데 1 넘어?!' },
          { step: 2, tipBar: '2단계 · 앞(3)→위, 뒤(5)→아래! 1보다 작은 3/5 ⭕!' },
          { step: 3, tipBar: '3단계 · 검산: 3/5 × 5 = 3 ✓ 순서 뒤집기 함정 탈출!' },
        ];
      case 'fracdiv61_num_divisible':
        return [
          { step: 0, tipBar: '0단계 · 6/7 ÷ 3! 분자 6이 3으로 딱 나누어떨어지네?' },
          { step: 1, tipBar: '1단계 · 분모 7 자물쇠! 6조각 ÷ 3명 = 2조각씩!' },
          { step: 2, tipBar: '2단계 · (6 ÷ 3) / 7 = 2/7! 분모 7은 절대 그대로!' },
          { step: 3, tipBar: '3단계 · 검산: 2/7 × 3 = 6/7 ✓ 배수면 분자만 ÷ 자연수!' },
        ];
      case 'fracdiv61_equiv_scale':
        return [
          { step: 0, tipBar: '0단계 · 3/5 ÷ 2! 분자 3이 2로 안 나눠질 땐?' },
          { step: 1, tipBar: '1단계 · 조각을 반씩 더 쪼개! 분모·분자 ×2 → 6/10!' },
          { step: 2, tipBar: '2단계 · 분자 6 ÷ 2 = 3! 분모 10 지켜 3/10 완성!' },
          { step: 3, tipBar: '3단계 · 검산: 3/10 × 2 = 3/5 ✓ 배수 분수 변신 성공!' },
        ];
      case 'fracdiv61_mul_reciprocal':
        return [
          { step: 0, tipBar: '0단계 · 3/5 ÷ 4! 모든 나눗셈 한 방 만능 공식!' },
          { step: 1, tipBar: '1단계 · 4로 나누기 = 1/4 구하기! ÷4 → ×1/4 변신!' },
          { step: 2, tipBar: '2단계 · 3/5 밭을 4등분한 1줄 = 3/(5×4) = 3/20!' },
          { step: 3, tipBar: '3단계 · 검산: 3/20 × 4 = 3/5 ✓ 만능 공식 ×1/●!' },
        ];
      case 'fracdiv61_mul_instead_trap':
        return [
          { step: 0, tipBar: '0단계 · 3/5 ÷ 2! 자연수 2를 위(분자)에 곱해도 될까?' },
          { step: 1, tipBar: '1단계(경보) · (3×2)/5 = 6/5 ❌ 꿀밤! 2배 뻥튀기?!' },
          { step: 2, tipBar: '2단계 · 나누는 수는 아래(분모)로! 3/(5×2) = 3/10 ⭕!' },
          { step: 3, tipBar: '3단계 · 검산: 3/10 × 2 = 3/5 ✓ 나누면 작아져!' },
        ];
      case 'fracdiv61_improper_div_nat':
        return [
          { step: 0, tipBar: '0단계 · 9/4 ÷ 6! 가분수도 × 1/자연수로 약분부터!' },
          { step: 1, tipBar: '1단계 · ÷ 6을 × 1/6로 변신! → 9/4 × 1/6 세팅!' },
          { step: 2, tipBar: '2단계 · X 레이저! 9↔6 (÷3→3, 2) = 3/8!' },
          { step: 3, tipBar: '3단계 · 검산: 3/8 × 6 = 9/4 ✓ 대각선 약분 1초 컷!' },
        ];
      case 'fracdiv61_mixed_div_nat':
        return [
          { step: 0, tipBar: '0단계 · 2와 2/3 ÷ 4! 대분수 나눗셈 표준 3단계!' },
          { step: 1, tipBar: '1단계 ① 변신 · 대분수를 가분수 8/3으로 통째 변신!' },
          { step: 2, tipBar: '2단계 · ×1/4 변신 후 8↔4 레이저 약분(2, 1)!' },
          { step: 3, tipBar: '3단계 · 남은 수 (2×1)/(3×1) = 2/3 깔끔 클리어!' },
          { step: 4, tipBar: '4단계 · 검산: 2/3 × 4 = 2와 2/3 ✓ 3단계 마스터!' },
        ];
      case 'fracdiv61_mixed_split_trap':
        return [
          { step: 0, tipBar: '0단계 · 4와 1/3 ÷ 2! 자연수 4만 나누고 끝내면?' },
          { step: 1, tipBar: '1단계(경보) · 2와 1/3 ❌ 꿀밤! 1/3은 왜 안 나눠?!' },
          { step: 2, tipBar: '2단계 · 꼭 가분수! 13/3 × 1/2 = 13/6 = 2와 1/6 ⭕!' },
          { step: 3, tipBar: '3단계 · 검산: 2와 1/6 × 2 = 4와 1/3 ✓ 쪼개기 탈출!' },
        ];
      case 'fracdiv61_forget_reduce_trap':
        return [
          { step: 0, tipBar: '0단계 · 6/8 ÷ 3! 계산 뒤 약분을 깜빡하면 어떡해?' },
          { step: 1, tipBar: '1단계(경보) · 6/24 ❌ 그대로 쓰면 경광등+꿀밤!' },
          { step: 2, tipBar: '2단계 · 6↔3 약분이나 6/24÷6 → 기약분수 1/4 ⭕!' },
          { step: 3, tipBar: '3단계 · 검산: 1/4 × 3 = 6/8 ✓ 마지막 기약분수 확인!' },
        ];
    }
  }, [lessonId]);

  const maxStep = stepsMeta.length - 1;
  const activeMeta = stepsMeta[Math.min(step, maxStep)] ?? stepsMeta[0];
  const isChampion = step === maxStep;
  const isTrapWarningStep = TRAP_LESSONS.has(lessonId) && step === 1;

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
    if (s === 0) return 2200 * factor;
    if (s === maxStep) return 3800 * factor;
    if (TRAP_LESSONS.has(lessonId) && s === 1) {
      return 3900 * factor;
    }
    return 3300 * factor;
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
        if (!isTrapWarningStep && step > 0 && step < maxStep && next >= 0.1 && !animAudioCueRef.current.has('step')) {
          animAudioCueRef.current.add('step');
          cartoonAudio.playSfx(getFracDiv61ActionSfx(lessonId, step).primary);
        }
        if (!isTrapWarningStep && step > 0 && step < maxStep && next >= 0.58 && !animAudioCueRef.current.has('stamp')) {
          animAudioCueRef.current.add('stamp');
          cartoonAudio.playSfx(getFracDiv61ActionSfx(lessonId, step).secondary);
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
  const showRedSirenNow = isTrapWarningStep && p < 0.56;

  const verifyEquationText = useMemo(() => {
    switch (lessonId) {
      case 'fracdiv61_one_div_nat':
        return '1/4 × 4 = 4/4 = 1판 ✓';
      case 'fracdiv61_nat_div_nat':
        return '3/4 × 4 = 12/4 = 3판 ✓';
      case 'fracdiv61_improper_quotient':
        return '1과 2/3 × 3 = 5/3 × 3 = 5 ✓';
      case 'fracdiv61_order_swap_trap':
        return '앞3→위, 뒤5→아래! 3/5 × 5 = 3 ✓';
      case 'fracdiv61_num_divisible':
        return '분모 7 고정! 2/7 × 3 = 6/7 ✓';
      case 'fracdiv61_equiv_scale':
        return '3/5 = 6/10! 3/10 × 2 = 3/5 ✓';
      case 'fracdiv61_mul_reciprocal':
        return '3/20 × 4 = 12/20 = 3/5 ✓';
      case 'fracdiv61_mul_instead_trap':
        return '나누는 2는 분모! 3/10 × 2 = 3/5 ✓';
      case 'fracdiv61_improper_div_nat':
        return '3/8 × 6 = 18/8 = 9/4 ✓';
      case 'fracdiv61_mixed_div_nat':
        return '2/3 × 4 = 8/3 = 2와 2/3 ✓';
      case 'fracdiv61_mixed_split_trap':
        return '2와 1/6 × 2 = 4와 1/3 ✓';
      case 'fracdiv61_forget_reduce_trap':
        return '1/4 × 3 = 3/4 = 6/8 ✓';
    }
  }, [lessonId]);

  const renderTopHeaderChip = (label: string, color: string) => (
    <g transform="translate(180, 62)">
      <rect
        x="-136"
        y="-15"
        width="272"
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
        fontSize="13"
        fill={isChampion ? GOLD_SUM : color}
      >
        {label}
      </text>
    </g>
  );

  const renderLessonStage = () => {
    /* 1. 1 ÷ 4 = 1/4 */
    if (lessonId === 'fracdiv61_one_div_nat') {
      const sliced = step === 1 ? p >= 0.34 : step >= 2;
      const slicePop = step === 1 ? (sliced ? easeOutCubic((p - 0.34) * 2.2) : 0) : step >= 2 ? 1 : 0;
      const showFrac = step >= 2;
      const flyT = step === 2 ? easeOutCubic(p * 1.45) : step >= 3 ? 1 : 0;

      let jx = 296;
      let jy = 350;
      let jRot = 0;
      const jsX = 0.72;
      const jsY = 0.72;
      let jHappy = false;
      let armL: [number, number] | undefined;
      let armR: [number, number] | undefined;
      let legL: [number, number] | undefined;
      let legR: [number, number] | undefined;
      let propEl: React.ReactNode = null;

      if (step === 0) {
        jy = 350 - Math.abs(Math.sin(p * Math.PI)) * 4;
        armL = [-22, -12];
        armR = [14, 16];
      } else if (step === 1) {
        // Stand beside the pizza, slice it into 4 with a pizza cutter, then hold the popped 1/4 wedge!
        jx = 176;
        jy = 216;
        if (!sliced) {
          const cutSwing = Math.sin((p / 0.34) * Math.PI);
          jRot = -8;
          armL = [-28 - cutSwing * 14, -22 + cutSwing * 10];
          armR = [14, 14];
          propEl = renderPizzaCutter(jx + (-28 - cutSwing * 14) * jsX, jy + (-22 + cutSwing * 10) * jsY, -45);
        } else {
          jRot = -4;
          armL = [-26, -24];
          armR = [16, -12];
          jHappy = true;
        }
      } else if (step === 2) {
        // Stand below the equation lifting 1 to numerator and locking 4 to denominator
        jx = 244;
        jy = 266;
        if (p < 0.48) {
          armL = [-14, -26];
          armR = [14, -26];
          propEl = renderHeldNumberTile(jx, jy - 28, 1, ORANGE);
        } else {
          armL = [-18, -14];
          armR = [18, -18];
          propEl = renderHeldNumberTile(jx + 16, jy - 18, 4, BLUE_P);
        }
        jHappy = true;
      } else {
        jx = 300;
        jy = 346 - Math.abs(Math.sin(p * Math.PI * 3)) * 10;
        armL = [-16, 2];
        armR = [18, -8];
      }

      return (
        <g>
          {renderTopHeaderChip('1 ÷ 4 = 1/4 (피자 1판 나누기)', BLUE_P)}

          {/* White Board Stage */}
          <rect
            x="24"
            y="92"
            width="312"
            height="226"
            rx="16"
            fill={isChampion ? '#0F172A' : '#FFFFFF'}
            stroke={isChampion ? GOLD_SUM : INK}
            strokeWidth="2.6"
          />

          {/* Pizza Visual */}
          <g transform="translate(104, 184)">
            <circle cx="0" cy="0" r="52" fill="#FEF3C7" stroke={INK} strokeWidth="2.6" />
            {sliced && (
              <>
                <line x1="-52" y1="0" x2="52" y2="0" stroke={INK} strokeWidth="2.2" />
                <line x1="0" y1="-52" x2="0" y2="52" stroke={INK} strokeWidth="2.2" />
              </>
            )}
            <g transform={`translate(${slicePop * 10}, ${slicePop * -10})`}>
              <path
                d="M 0 0 L 0 -52 A 52 52 0 0 1 52 0 Z"
                fill={sliced ? ORANGE : '#FDE68A'}
                stroke={INK}
                strokeWidth="2.4"
              />
              {sliced && (
                <text x="22" y="-14" textAnchor="middle" className="font-game" fontSize="13" fill="#FFFFFF">
                  1조각!
                </text>
              )}
            </g>
            <text x="0" y="72" textAnchor="middle" className="font-game" fontSize="12" fill={isChampion ? '#E2E8F0' : INK}>
              {sliced ? '4조각 중 1조각 = 1/4판!' : '피자 1판을 4명에게!'}
            </text>
          </g>

          {/* Equation / Stacked Fraction */}
          <g transform="translate(244, 174)">
            {!showFrac ? (
              <g>
                <text x="-22" y="8" textAnchor="middle" className="font-mono-num font-bold" fontSize="30" fill={ORANGE}>
                  1
                </text>
                <text x="8" y="8" textAnchor="middle" className="font-game" fontSize="24" fill={INK}>
                  ÷
                </text>
                <text x="38" y="8" textAnchor="middle" className="font-mono-num font-bold" fontSize="30" fill={BLUE_P}>
                  4
                </text>
              </g>
            ) : (
              <g>
                <text x="-52" y="8" textAnchor="middle" className="font-mono-num font-bold" fontSize="20" fill={isChampion ? '#CBD5E1' : '#64748B'}>
                  1÷4 =
                </text>
                {renderFrac(10, 0, 1, 4, { scale: 1.1 + flyT * 0.25, isChampion })}
                {step === 2 && (
                  <>
                    <text x="58" y="-12" textAnchor="middle" className="font-game" fontSize="10.5" fill={ORANGE}>
                      ↑ 전체 1
                    </text>
                    <text x="58" y="22" textAnchor="middle" className="font-game" fontSize="10.5" fill={BLUE_P}>
                      ↓ 4명!
                    </text>
                  </>
                )}
              </g>
            )}
          </g>

          {renderJollaman(jx, jy, jRot, jsX, jsY, isChampion, false, false, armL, armR, jHappy, legL, legR)}
          {propEl}
        </g>
      );
    }

    /* 2. 3 ÷ 4 = 3/4 */
    if (lessonId === 'fracdiv61_nat_div_nat') {
      const sliceT = step >= 1 ? (step === 1 ? easeOutCubic(p * 1.4) : 1) : 0;
      const moveT = step === 2 ? easeOutCubic(p * 1.35) : step >= 3 ? 1 : 0;

      let jx = 296;
      let jy = 350;
      let jRot = 0;
      let armL: [number, number] | undefined;
      let armR: [number, number] | undefined;
      let legL: [number, number] | undefined;
      let legR: [number, number] | undefined;
      let jHappy = false;
      let propEl: React.ReactNode = null;

      if (step === 0) {
        jy = 350 - Math.abs(Math.sin(p * Math.PI)) * 4;
        armL = [-22, -14];
        armR = [14, 16];
      } else if (step === 1) {
        // Walk from pizza 3 (x=282) -> pizza 2 (x=180) -> pizza 1 (x=78) slicing each into 4!
        const walkT = easeInOutCubic(clamp01(p / 0.86));
        jx = lerp(282, 78, walkT);
        jy = 204;
        jRot = -6;
        const cutBob = Math.sin(p * Math.PI * 6) * 8;
        armL = [-14, 14];
        armR = [4, -28 + cutBob * 0.5];
        legL = [-11, 52];
        legR = [11, 52];
        propEl = renderPizzaCutter(jx + 4 * 0.72, jy + (-28 + cutBob * 0.5) * 0.72, -15);
        jHappy = p > 0.3;
      } else if (step === 2) {
        // Stand beneath the formula box lifting/assembling 3/4!
        jx = lerp(164, 204, moveT);
        jy = 362;
        armL = [-16, -26];
        armR = [16, -26];
        if (moveT < 0.75) {
          propEl = renderHeldNumberTile(jx, jy - 24, '3/4', ORANGE);
        }
        jHappy = true;
      } else {
        jx = 300;
        jy = 346 - Math.abs(Math.sin(p * Math.PI * 3)) * 10;
        armL = [-16, 2];
        armR = [18, -8];
      }

      return (
        <g>
          {renderTopHeaderChip('★핵심★ 3 ÷ 4 = 3/4 (앞→위! 뒤→아래!)', '#B45309')}

          {/* Top 3 Pizzas Row */}
          <rect
            x="22"
            y="88"
            width="316"
            height="112"
            rx="14"
            fill={isChampion ? '#1E293B' : '#FFFFFF'}
            stroke={isChampion ? GOLD_SUM : INK}
            strokeWidth="2.4"
          />
          {[0, 1, 2].map((i) => {
            const cutReady = step >= 2 || (step === 1 && p >= (2 - i) * 0.26);
            return (
              <g key={`p-${i}`} transform={`translate(${78 + i * 102}, 136)`}>
                <circle cx="0" cy="0" r="30" fill="#FEF3C7" stroke={INK} strokeWidth="2.2" />
                {cutReady && (
                  <>
                    <line x1="-30" y1="0" x2="30" y2="0" stroke={INK} strokeWidth="1.6" />
                    <line x1="0" y1="-30" x2="0" y2="30" stroke={INK} strokeWidth="1.6" />
                    <path
                      d="M 0 0 L 0 -30 A 30 30 0 0 1 30 0 Z"
                      fill={ORANGE}
                      stroke={INK}
                      strokeWidth="1.6"
                      transform={`translate(${sliceT * 5}, ${sliceT * -5})`}
                    />
                  </>
                )}
                <text x="0" y="46" textAnchor="middle" className="font-game" fontSize="11" fill={isChampion ? '#E2E8F0' : ORANGE}>
                  {cutReady ? '1/4조각' : `${i + 1}번 피자`}
                </text>
              </g>
            );
          })}

          {/* Division Symbol Dot Morph */}
          <g transform="translate(180, 270)">
            <rect
              x="-148"
              y="-54"
              width="296"
              height="108"
              rx="14"
              fill={isChampion ? '#0F172A' : '#FFFBEB'}
              stroke={isChampion ? GOLD_SUM : '#D97706'}
              strokeWidth="2.6"
            />
            {step <= 1 ? (
              <g>
                <text x="-60" y="8" textAnchor="middle" className="font-mono-num font-bold" fontSize="34" fill={ORANGE}>
                  3
                </text>
                <text x="0" y="8" textAnchor="middle" className="font-game" fontSize="30" fill={INK}>
                  ÷
                </text>
                <text x="60" y="8" textAnchor="middle" className="font-mono-num font-bold" fontSize="34" fill={BLUE_P}>
                  4
                </text>
                <text x="0" y="38" textAnchor="middle" className="font-game" fontSize="12.5" fill="#B45309">
                  {step === 1 ? '1/4이 3개 모이면 3/4!' : '기호 ÷의 위·아래 점에 주목!'}
                </text>
              </g>
            ) : (
              <g>
                <text x="-76" y="8" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill={isChampion ? '#CBD5E1' : INK}>
                  3 ÷ 4 =
                </text>
                <g transform={`translate(${lerp(-18, 22, moveT)}, 0)`}>
                  {renderFrac(0, 0, 3, 4, { scale: 1.28, isChampion })}
                </g>
                <text x="92" y="-12" textAnchor="middle" className="font-game" fontSize="12" fill={isChampion ? GOLD_SUM : ORANGE}>
                  앞(3) → 위!
                </text>
                <text x="92" y="20" textAnchor="middle" className="font-game" fontSize="12" fill={isChampion ? '#7DD3FC' : BLUE_P}>
                  뒤(4) → 아래!
                </text>
              </g>
            )}
          </g>

          {renderJollaman(jx, jy, jRot, 0.72, 0.72, isChampion, false, false, armL, armR, jHappy, legL, legR)}
          {propEl}
        </g>
      );
    }

    /* 3. 5 ÷ 3 = 5/3 = 1과 2/3 */
    if (lessonId === 'fracdiv61_improper_quotient') {
      const showImproper = step >= 1;
      const showMixed = step >= 2;
      const mixPop = step === 2 ? easeOutCubic(p * 1.45) : step >= 3 ? 1 : 0;

      let jx = 296;
      let jy = 350;
      const jRot = 0;
      let jStrain = false;
      let jHappy = false;
      let armL: [number, number] | undefined;
      let armR: [number, number] | undefined;
      let propEl: React.ReactNode = null;

      if (step === 0) {
        jy = 350 - Math.abs(Math.sin(p * Math.PI)) * 4;
        armL = [-22, -12];
        armR = [16, 12];
      } else if (step === 1) {
        // Lift heavy numerator 5 up onto 3 to form improper 5/3
        jx = 190;
        jy = 356;
        jStrain = p < 0.65;
        jHappy = p >= 0.65;
        armL = [-14, -26];
        armR = [14, -26];
        if (p < 0.65) {
          propEl = renderHeldNumberTile(jx, jy - 24, 5, ORANGE);
        }
      } else if (step === 2) {
        // Slide the mixed fraction 1과 2/3 into final spot!
        jx = lerp(222, 266, mixPop);
        jy = 352;
        armL = [-16, -26];
        armR = [16, -24];
        jHappy = true;
      } else {
        jx = 300;
        jy = 346 - Math.abs(Math.sin(p * Math.PI * 3)) * 10;
        armL = [-16, 2];
        armR = [18, -8];
      }

      return (
        <g>
          {renderTopHeaderChip('5 ÷ 3 = 5/3 → 1과 2/3 (대분수)', EMERALD)}

          <rect
            x="22"
            y="94"
            width="316"
            height="100"
            rx="14"
            fill={isChampion ? '#1E293B' : '#FFFFFF'}
            stroke={isChampion ? GOLD_SUM : INK}
            strokeWidth="2.4"
          />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={`b-${i}`} transform={`translate(${54 + i * 56}, 136)`}>
              <rect
                x="-20"
                y="-15"
                width="40"
                height="30"
                rx="6"
                fill={i < 3 ? '#FDE68A' : '#FED7AA'}
                stroke={INK}
                strokeWidth="2"
              />
              <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
                빵{i + 1}
              </text>
            </g>
          ))}
          {showMixed && (
            <g opacity={mixPop}>
              <path d="M 34 114 L 34 106 L 186 106 L 186 114" fill="none" stroke={EMERALD} strokeWidth="2.2" />
              <text x="110" y="103" textAnchor="middle" className="font-game" fontSize="10" fill={isChampion ? GOLD_SUM : EMERALD}>
                3개 = 통째 1!
              </text>
              <path d="M 202 114 L 202 106 L 298 106 L 298 114" fill="none" stroke={ORANGE} strokeWidth="2.2" />
              <text x="250" y="103" textAnchor="middle" className="font-game" fontSize="10" fill={ORANGE}>
                남은 2개 = 2/3!
              </text>
            </g>
          )}
          <text x="180" y="180" textAnchor="middle" className="font-game" fontSize="11.8" fill={isChampion ? '#A7F3D0' : EMERALD}>
            빵 5개(앞) &gt; 사람 3명(뒤) → 1개 넘게 먹어요!
          </text>

          {/* Main Equation Card */}
          <g transform="translate(180, 266)">
            <rect
              x="-148"
              y="-52"
              width="296"
              height="104"
              rx="14"
              fill={isChampion ? '#0F172A' : '#ECFDF5'}
              stroke={isChampion ? GOLD_SUM : EMERALD}
              strokeWidth="2.6"
            />
            {!showImproper ? (
              <text x="0" y="10" textAnchor="middle" className="font-mono-num font-bold" fontSize="34" fill={INK}>
                5 ÷ 3 = ?
              </text>
            ) : !showMixed ? (
              <g>
                <text x="-70" y="8" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill={INK}>
                  5 ÷ 3 =
                </text>
                {renderFrac(10, 0, 5, 3, { scale: 1.25 })}
                <text x="86" y="6" textAnchor="middle" className="font-game" fontSize="12" fill={RED_WARN}>
                  가분수!
                </text>
              </g>
            ) : (
              <g>
                <text x="-96" y="8" textAnchor="middle" className="font-mono-num font-bold" fontSize="22" fill={isChampion ? '#CBD5E1' : INK}>
                  5÷3 =
                </text>
                {renderFrac(-26, 0, 5, 3, { scale: 1.1, isChampion })}
                <text x="16" y="8" textAnchor="middle" className="font-game" fontSize="22" fill={isChampion ? GOLD_SUM : INK}>
                  =
                </text>
                <g transform={`translate(${lerp(42, 86, mixPop)}, 0) scale(${0.8 + 0.32 * mixPop})`}>
                  {renderFrac(0, 0, 2, 3, { whole: 1, scale: 1.05, isChampion })}
                </g>
              </g>
            )}
          </g>

          {renderJollaman(jx, jy, jRot, 0.72, 0.72, isChampion, false, jStrain, armL, armR, jHappy)}
          {propEl}
        </g>
      );
    }

    /* 4. 3 ÷ 5 Trap (5/3 ❌ -> 3/5 ⭕) */
    if (lessonId === 'fracdiv61_order_swap_trap') {
      const isTrap = step === 1;
      const bonkShatter = isTrap && p >= 0.56;
      const fixT = step === 2 ? easeOutCubic(p * 1.4) : step >= 3 ? 1 : 0;

      let jx = 296;
      let jy = 350;
      let jRot = 0;
      let armL: [number, number] | undefined;
      let armR: [number, number] | undefined;
      let legL: [number, number] | undefined;
      let legR: [number, number] | undefined;
      let jHappy = false;

      if (step === 0) {
        jy = 350 - Math.abs(Math.sin(p * Math.PI)) * 4;
        armL = [-22, -14];
        armR = [14, 16];
      } else if (isTrap) {
        if (p >= 0.25 && p <= 0.72) {
          const arc = Math.sin(((p - 0.25) / 0.47) * Math.PI);
          jx = lerp(296, 250, arc);
          jy = lerp(350, 206, arc);
          jRot = -15 * arc;
          armL = [-22, -6];
          armR = [16, 10];
          legL = [-13, 47];
          legR = [13, 47];
        } else if (p > 0.72) {
          jHappy = true;
        }
      } else if (step === 2) {
        // Stand below 3/5 and place 3 on top, 5 on bottom!
        jx = 196;
        jy = 342;
        armL = [-16, -26];
        armR = [16, -26];
        jHappy = true;
      } else {
        jx = 300;
        jy = 346 - Math.abs(Math.sin(p * Math.PI * 3)) * 10;
        armL = [-16, 2];
        armR = [18, -8];
      }

      return (
        <g>
          {renderTopHeaderChip(
            isTrap ? '경보! 5/3 ❌ 순서 뒤집기 대참사!' : '3 ÷ 5 = 3/5 (앞→위! 뒤→아래!)',
            isTrap ? RED_WARN : EMERALD
          )}

          <rect
            x="24"
            y="96"
            width="312"
            height="220"
            rx="16"
            fill={isChampion ? '#0F172A' : isTrap ? '#FEF2F2' : '#FFFFFF'}
            stroke={isChampion ? GOLD_SUM : isTrap ? RED_WARN : INK}
            strokeWidth="2.8"
          />

          {step === 0 && (
            <g transform="translate(180, 206)">
              <text x="0" y="-22" textAnchor="middle" className="font-mono-num font-bold" fontSize="38" fill={INK}>
                3 ÷ 5 = ?
              </text>
              <text x="0" y="24" textAnchor="middle" className="font-game" fontSize="14.5" fill={ORANGE}>
                큰 수 5가 아래(분모)니까… 어? 5가 뒤네!
              </text>
            </g>
          )}

          {isTrap && (
            <g transform="translate(174, 200)">
              {!bonkShatter ? (
                <g>
                  <text x="-66" y="6" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={INK}>
                    3 ÷ 5 =
                  </text>
                  {renderFrac(10, 0, 5, 3, {
                    scale: 1.35,
                    numColor: RED_WARN,
                    denColor: RED_WARN,
                  })}
                  <text x="80" y="6" textAnchor="middle" className="font-game" fontSize="18" fill={RED_WARN}>
                    ❌!
                  </text>
                  <text x="0" y="54" textAnchor="middle" className="font-game" fontSize="12.5" fill={RED_WARN}>
                    피자 3판 나눴는데 1판 넘게(5/3) 먹어?!
                  </text>
                </g>
              ) : (
                <text x="0" y="10" textAnchor="middle" className="font-game" fontSize="19" fill={RED_WARN}>
                  순서 뒤집기 5/3 박살!!
                </text>
              )}
            </g>
          )}

          {step >= 2 && (
            <g transform="translate(180, 202)">
              <text x="-76" y="8" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={isChampion ? '#CBD5E1' : INK}>
                3 ÷ 5 =
              </text>
              <g transform={`scale(${0.8 + 0.45 * fixT})`}>
                {renderFrac(16, 0, 3, 5, { scale: 1.15, isChampion })}
              </g>
              <text x="88" y="8" textAnchor="middle" className="font-game" fontSize="22" fill={isChampion ? GOLD_SUM : EMERALD}>
                ⭕!
              </text>
              <text x="0" y="64" textAnchor="middle" className="font-game" fontSize="13.5" fill={isChampion ? '#A7F3D0' : EMERALD}>
                3개 ÷ 5명 → 1보다 작은 3/5! (앞→위, 뒤→아래)
              </text>
            </g>
          )}

          {renderJollaman(jx, jy, jRot, 0.72, 0.72, isChampion, isTrap && p < 0.25, false, armL, armR, jHappy, legL, legR)}
          {isTrap && renderBonkFist(jx - 14, jy + 8, 184, 198, p, 0.25, 0.72)}
          {isTrap && renderShatterShards(184, 200, p, 0.56, 0.96)}
        </g>
      );
    }

    /* 5. 6/7 ÷ 3 = 2/7 */
    if (lessonId === 'fracdiv61_num_divisible') {
      const grouped = step === 1 ? p >= 0.35 : step >= 2;
      const showAns = step >= 2;
      const gColors = ['#34D399', '#34D399', '#60A5FA', '#60A5FA', '#FBBF24', '#FBBF24', '#F1F5F9'];

      let jx = 296;
      let jy = 350;
      const jRot = 0;
      let armL: [number, number] | undefined;
      let armR: [number, number] | undefined;
      let legL: [number, number] | undefined;
      let legR: [number, number] | undefined;
      let jHappy = false;
      let propEl: React.ReactNode = null;

      if (step === 0) {
        jy = 350 - Math.abs(Math.sin(p * Math.PI)) * 4;
        armL = [-22, -16];
        armR = [14, 16];
      } else if (step === 1) {
        if (p < 0.56) {
          // Walk along under the 6 bars dividing them into 3 equal groups of 2/7
          const sweepT = easeInOutCubic(p / 0.56);
          jx = lerp(76, 236, sweepT);
          jy = 204;
          armL = [-14, 14];
          armR = [4, -26];
          legL = [-11, 52];
          legR = [11, 52];
          propEl = renderPizzaCutter(jx + 4 * 0.72, jy - 26 * 0.72, -10);
        } else {
          // Guard & lock denominator 7 in place
          jx = 202;
          jy = 356;
          armL = [-16, -26];
          armR = [16, -26];
          propEl = renderHeldNumberTile(jx, jy - 24, '🔒7', BLUE_P);
        }
        jHappy = grouped;
      } else if (step === 2) {
        // Present 2/7 answer below the equation box
        jx = 288;
        jy = 352;
        armL = [-18, -24];
        armR = [14, -24];
        jHappy = true;
      } else {
        jx = 300;
        jy = 346 - Math.abs(Math.sin(p * Math.PI * 3)) * 10;
        armL = [-16, 2];
        armR = [18, -8];
      }

      return (
        <g>
          {renderTopHeaderChip('6/7 ÷ 3 = (6÷3)/7 = 2/7', EMERALD)}

          {/* 7-bar fraction tape */}
          <rect
            x="22"
            y="92"
            width="316"
            height="104"
            rx="14"
            fill={isChampion ? '#1E293B' : '#FFFFFF'}
            stroke={isChampion ? GOLD_SUM : INK}
            strokeWidth="2.4"
          />
          {Array.from({ length: 7 }).map((_, i) => (
            <rect
              key={`bar7-${i}`}
              x={38 + i * 40}
              y="112"
              width="38"
              height="36"
              rx="4"
              fill={i < 6 ? (grouped ? gColors[i] : '#FB923C') : '#E2E8F0'}
              stroke={INK}
              strokeWidth="2"
            />
          ))}
          {grouped && [0, 1, 2].map((g) => (
            <g key={`grp-${g}`} transform={`translate(${38 + g * 80}, 154)`}>
              <path d="M 2 0 L 2 8 L 76 8 L 76 0" fill="none" stroke={INK} strokeWidth="2.2" />
              <text x="39" y="24" textAnchor="middle" className="font-game" fontSize="11" fill={isChampion ? GOLD_SUM : EMERALD}>
                2/7씩!
              </text>
            </g>
          ))}

          {/* Equation Box */}
          <g transform="translate(180, 266)">
            <rect
              x="-148"
              y="-52"
              width="296"
              height="104"
              rx="14"
              fill={isChampion ? '#0F172A' : '#ECFDF5'}
              stroke={isChampion ? GOLD_SUM : EMERALD}
              strokeWidth="2.6"
            />
            {renderFrac(-92, 0, 6, 7, { scale: 1.1, isChampion })}
            <text x="-50" y="8" textAnchor="middle" className="font-game" fontSize="22" fill={isChampion ? '#CBD5E1' : INK}>
              ÷ 3 =
            </text>
            {grouped && (
              <>
                {renderFrac(22, 0, '6÷3', 7, { scale: 1.05, barWidth: 56, isChampion })}
                {showAns && (
                  <>
                    <text x="68" y="8" textAnchor="middle" className="font-game" fontSize="22" fill={isChampion ? GOLD_SUM : INK}>
                      =
                    </text>
                    {renderFrac(108, 0, 2, 7, { scale: 1.2, isChampion })}
                  </>
                )}
              </>
            )}
            <text x="0" y="42" textAnchor="middle" className="font-game" fontSize="11.5" fill={isChampion ? '#7DD3FC' : BLUE_P}>
              🔒 분모 7 고정! 분자 6만 ÷ 3 = 2!
            </text>
          </g>

          {renderJollaman(jx, jy, jRot, 0.72, 0.72, isChampion, false, false, armL, armR, jHappy, legL, legR)}
          {propEl}
        </g>
      );
    }

    /* 6. 3/5 ÷ 2 = 6/10 ÷ 2 = 3/10 */
    if (lessonId === 'fracdiv61_equiv_scale') {
      const splitTen = step === 1 ? p >= 0.34 : step >= 2;
      const showAns = step >= 2;
      const countSlots = splitTen ? 10 : 5;
      const shadedCount = splitTen ? 6 : 3;

      let jx = 296;
      let jy = 350;
      const jRot = 0;
      let jStrain = false;
      let jHappy = false;
      let armL: [number, number] | undefined;
      let armR: [number, number] | undefined;
      let legL: [number, number] | undefined;
      let legR: [number, number] | undefined;
      let propEl: React.ReactNode = null;

      if (step === 0) {
        jStrain = true;
        jy = 350;
        armL = [-16, -8];
        armR = [16, -8];
      } else if (step === 1) {
        // Walk under the 3/5 bar slicing each piece in half (x2 -> 6/10)
        const sweepT = easeInOutCubic(clamp01(p / 0.85));
        jx = lerp(68, 206, sweepT);
        jy = 202;
        const bob = Math.sin(p * Math.PI * 6) * 8;
        armL = [-14, 14];
        armR = [4, -26 + bob * 0.4];
        legL = [-11, 52];
        legR = [11, 52];
        propEl = !splitTen
          ? renderPizzaCutter(jx + 4 * 0.72, jy + (-26 + bob * 0.4) * 0.72, -15)
          : renderHeldNumberTile(jx - 16, jy - 18, '×2', BLUE_P);
        jHappy = splitTen;
      } else if (step === 2) {
        // Present final 3/10 answer beneath the equation box
        jx = 292;
        jy = 352;
        armL = [-16, -26];
        armR = [16, -24];
        jHappy = true;
      } else {
        jx = 300;
        jy = 346 - Math.abs(Math.sin(p * Math.PI * 3)) * 10;
        armL = [-16, 2];
        armR = [18, -8];
      }

      return (
        <g>
          {renderTopHeaderChip('3/5 ÷ 2 = 6/10 ÷ 2 = 3/10', EMERALD)}

          {/* Fraction bar morphing 5 -> 10 */}
          <rect
            x="22"
            y="92"
            width="316"
            height="104"
            rx="14"
            fill={isChampion ? '#1E293B' : '#FFFFFF'}
            stroke={isChampion ? GOLD_SUM : INK}
            strokeWidth="2.4"
          />
          {Array.from({ length: countSlots }).map((_, i) => {
            const w = 280 / countSlots;
            const x = 40 + i * w;
            let fill = '#F1F5F9';
            if (i < shadedCount) {
              fill = showAns && i < 3 ? '#10B981' : splitTen && i < 3 ? '#34D399' : '#FB923C';
            }
            return (
              <rect
                key={`s10-${i}`}
                x={x}
                y="114"
                width={w - 2}
                height="34"
                rx="3"
                fill={fill}
                stroke={INK}
                strokeWidth="1.8"
              />
            );
          })}
          <text x="180" y="176" textAnchor="middle" className="font-game" fontSize="12" fill={isChampion ? GOLD_SUM : splitTen ? BLUE_P : RED_WARN}>
            {splitTen ? '×2로 잘게 쪼개니 6/10 (6÷2=3칸)!' : '3 ÷ 2가 안 나눠져! 더 잘게 쪼개자!'}
          </text>

          {/* Equation Flow */}
          <g transform="translate(180, 266)">
            <rect
              x="-148"
              y="-52"
              width="296"
              height="104"
              rx="14"
              fill={isChampion ? '#0F172A' : '#FFFFFF'}
              stroke={isChampion ? GOLD_SUM : INK}
              strokeWidth="2.5"
            />
            {renderFrac(-102, 0, 3, 5, { scale: 1.05, isChampion })}
            <text x="-66" y="7" textAnchor="middle" className="font-game" fontSize="20" fill={isChampion ? '#CBD5E1' : INK}>
              ÷ 2
            </text>
            {splitTen && (
              <>
                <text x="-34" y="7" textAnchor="middle" className="font-game" fontSize="18" fill={BLUE_P}>
                  =
                </text>
                {renderFrac(2, 0, 6, 10, { scale: 1.05, isChampion })}
                <text x="40" y="7" textAnchor="middle" className="font-game" fontSize="18" fill={isChampion ? '#CBD5E1' : INK}>
                  ÷ 2
                </text>
              </>
            )}
            {showAns && (
              <>
                <text x="74" y="7" textAnchor="middle" className="font-game" fontSize="18" fill={isChampion ? GOLD_SUM : EMERALD}>
                  =
                </text>
                {renderFrac(112, 0, 3, 10, { scale: 1.15, isChampion })}
              </>
            )}
          </g>

          {renderJollaman(jx, jy, jRot, 0.72, 0.72, isChampion, false, jStrain, armL, armR, jHappy, legL, legR)}
          {propEl}
        </g>
      );
    }

    /* 7. 3/5 ÷ 4 = 3/5 × 1/4 = 3/20 */
    if (lessonId === 'fracdiv61_mul_reciprocal') {
      const flipped = step === 1 ? p >= 0.3 : step >= 2;
      const showGridCut = step === 1 ? p >= 0.3 : step >= 2;
      const showAns = step >= 2;

      let jx = 296;
      let jy = 350;
      const jRot = 0;
      let jHappy = false;
      let armL: [number, number] | undefined;
      let armR: [number, number] | undefined;
      let legL: [number, number] | undefined;
      let legR: [number, number] | undefined;
      let propEl: React.ReactNode = null;

      if (step === 0) {
        jy = 350 - Math.abs(Math.sin(p * Math.PI)) * 4;
        armL = [-22, -14];
        armR = [14, 16];
      } else if (step === 1) {
        if (p < 0.45) {
          // Flip ÷4 into ×1/4 right below the formula box
          jx = 248;
          jy = 250;
          armL = [-16, -26];
          armR = [16, -26];
          if (!flipped) {
            propEl = renderHeldNumberTile(jx, jy - 28, '1/4', VIOLET);
          }
        } else {
          // Slide over under the 5x4 grid pointing out the green 3/20 strip
          const slideT = easeOutCubic((p - 0.45) / 0.25);
          jx = lerp(248, 86, slideT);
          jy = 256;
          armL = [-14, -24];
          armR = [14, -24];
          legL = slideT < 0.9 ? [-11, 52] : undefined;
          legR = slideT < 0.9 ? [11, 52] : undefined;
        }
        jHappy = flipped;
      } else if (step === 2) {
        // Stand cleanly right beside the 3/20 answer box and present it
        jx = 306;
        jy = 286;
        armL = [-24, -10];
        armR = [16, -18];
        jHappy = true;
      } else {
        jx = 300;
        jy = 346 - Math.abs(Math.sin(p * Math.PI * 3)) * 10;
        armL = [-16, 2];
        armR = [18, -8];
      }

      return (
        <g>
          {renderTopHeaderChip('★만능★ ÷ 4 = × 1/4 (3/5 ÷ 4 = 3/20)', '#B45309')}

          {/* 5×4 Grid */}
          <g transform="translate(86, 152)">
            <rect x="-56" y="-52" width="112" height="104" rx="8" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            {Array.from({ length: 4 }).map((_, r) =>
              Array.from({ length: 5 }).map((__, c) => {
                const isCol = c < 3;
                const isRow = r === 0;
                const fill =
                  showGridCut && isCol && isRow
                    ? '#10B981'
                    : isCol
                    ? '#FED7AA'
                    : showGridCut && isRow
                    ? '#BFDBFE'
                    : '#F8FAFC';
                return (
                  <rect
                    key={`g54-${r}-${c}`}
                    x={-52 + c * 20.8}
                    y={-46 + r * 23}
                    width="19.5"
                    height="21.5"
                    fill={fill}
                    stroke={INK}
                    strokeWidth="1.2"
                  />
                );
              })
            )}
            <text x="0" y="68" textAnchor="middle" className="font-game" fontSize="11.5" fill={isChampion ? GOLD_SUM : INK}>
              {showGridCut ? '20칸 중 초록 3칸 = 3/20!' : '3/5을 가로로 4등분!'}
            </text>
          </g>

          {/* Formula Flip Box */}
          <g transform="translate(248, 162)">
            <rect
              x="-86"
              y="-64"
              width="172"
              height="128"
              rx="12"
              fill={isChampion ? '#1E293B' : '#FFFBEB'}
              stroke={isChampion ? GOLD_SUM : '#D97706'}
              strokeWidth="2.4"
            />
            {!flipped ? (
              <g>
                {renderFrac(-26, 0, 3, 5, { scale: 1.15 })}
                <text x="26" y="8" textAnchor="middle" className="font-game" fontSize="24" fill={RED_WARN}>
                  ÷ 4
                </text>
              </g>
            ) : (
              <g>
                {renderFrac(-46, -12, 3, 5, { scale: 1.0, isChampion })}
                <text x="-12" y="-6" textAnchor="middle" className="font-game" fontSize="20" fill={isChampion ? GOLD_SUM : EMERALD}>
                  ×
                </text>
                {renderFrac(22, -12, 1, 4, { scale: 1.0, isChampion })}
                <text x="0" y="42" textAnchor="middle" className="font-game" fontSize="13.5" fill={isChampion ? GOLD_SUM : VIOLET}>
                  ÷4 → ×1/4 변신!
                </text>
              </g>
            )}
          </g>

          {showAns && (
            <g transform="translate(148, 286)">
              <rect
                x="-122"
                y="-34"
                width="244"
                height="68"
                rx="12"
                fill={isChampion ? '#0F172A' : '#ECFDF5'}
                stroke={isChampion ? GOLD_SUM : EMERALD}
                strokeWidth="2.6"
              />
              <text x="-52" y="7" textAnchor="middle" className="font-game" fontSize="15" fill={isChampion ? '#E2E8F0' : INK}>
                3/(5×4) =
              </text>
              {renderFrac(44, 0, 3, 20, { scale: 1.12, isChampion })}
            </g>
          )}

          {renderJollaman(jx, jy, jRot, 0.72, 0.72, isChampion, false, false, armL, armR, jHappy, legL, legR)}
          {propEl}
        </g>
      );
    }

    /* 8. 3/5 ÷ 2 Trap (6/5 ❌ -> 3/10 ⭕) */
    if (lessonId === 'fracdiv61_mul_instead_trap') {
      const isTrap = step === 1;
      const bonkShatter = isTrap && p >= 0.56;

      let jx = 296;
      let jy = 350;
      let jRot = 0;
      let jHappy = false;
      let armL: [number, number] | undefined;
      let armR: [number, number] | undefined;
      let legL: [number, number] | undefined;
      let legR: [number, number] | undefined;

      let propEl: React.ReactNode = null;

      if (step === 0) {
        jy = 350 - Math.abs(Math.sin(p * Math.PI)) * 4;
        armL = [-22, -14];
        armR = [14, 16];
      } else if (isTrap) {
        if (p >= 0.25 && p <= 0.72) {
          const arc = Math.sin(((p - 0.25) / 0.47) * Math.PI);
          jx = lerp(304, 256, arc);
          jy = lerp(350, 202, arc);
          jRot = -15 * arc;
          armL = [-22, -6];
          armR = [16, 10];
          legL = [-13, 47];
          legR = [13, 47];
        } else if (p > 0.72) {
          jHappy = true;
        }
      } else if (step === 2) {
        // Guide dividing number 2 into denominator (×1/2) then present 3/10!
        const slideT = easeInOutCubic(clamp01((p - 0.38) / 0.4));
        jx = lerp(162, 246, slideT);
        jy = 356;
        armL = [-16, -26];
        armR = [16, -24];
        if (p < 0.48) {
          propEl = renderHeldNumberTile(jx, jy - 24, '↓2', BLUE_P);
        }
        jHappy = true;
      } else {
        jx = 300;
        jy = 346 - Math.abs(Math.sin(p * Math.PI * 3)) * 10;
        armL = [-16, 2];
        armR = [18, -8];
      }

      return (
        <g>
          {renderTopHeaderChip(
            isTrap ? '경보! 6/5 ❌ 나눴는데 2배 커졌네?!' : '3/5 ÷ 2 = 3/(5×2) = 3/10 ⭕',
            isTrap ? RED_WARN : EMERALD
          )}

          <rect
            x="24"
            y="96"
            width="312"
            height="220"
            rx="16"
            fill={isChampion ? '#0F172A' : isTrap ? '#FEF2F2' : '#FFFFFF'}
            stroke={isChampion ? GOLD_SUM : isTrap ? RED_WARN : INK}
            strokeWidth="2.8"
          />

          {step === 0 && (
            <g transform="translate(180, 206)">
              {renderFrac(-32, -16, 3, 5, { scale: 1.25 })}
              <text x="26" y="-8" textAnchor="middle" className="font-game" fontSize="28" fill={INK}>
                ÷ 2 = ?
              </text>
              <text x="0" y="42" textAnchor="middle" className="font-game" fontSize="14" fill={ORANGE}>
                자연수 2를 분자에 곱할까? 분모에 곱할까?
              </text>
            </g>
          )}

          {isTrap && (
            <g transform="translate(174, 202)">
              {!bonkShatter ? (
                <g>
                  {renderFrac(-72, -10, '3×2', 5, {
                    scale: 1.15,
                    barWidth: 46,
                    numColor: RED_WARN,
                    denColor: INK,
                  })}
                  <text x="-20" y="-4" textAnchor="middle" className="font-game" fontSize="20" fill={RED_WARN}>
                    =
                  </text>
                  {renderFrac(28, -10, 6, 5, { scale: 1.25, numColor: RED_WARN, denColor: RED_WARN })}
                  <text x="86" y="-4" textAnchor="middle" className="font-game" fontSize="18" fill={RED_WARN}>
                    ❌!
                  </text>
                  <text x="0" y="54" textAnchor="middle" className="font-game" fontSize="12.5" fill={RED_WARN}>
                    나눴는데 1보다 커지면(6/5) 대참사!!
                  </text>
                </g>
              ) : (
                <text x="0" y="8" textAnchor="middle" className="font-game" fontSize="18.5" fill={RED_WARN}>
                  분자 곱셈 6/5 뻥튀기 박살!!
                </text>
              )}
            </g>
          )}

          {step >= 2 && (
            <g transform="translate(180, 202)">
              {renderFrac(-94, -8, 3, 5, { scale: 1.1, isChampion })}
              <text x="-52" y="-2" textAnchor="middle" className="font-game" fontSize="19" fill={isChampion ? '#CBD5E1' : INK}>
                ×
              </text>
              {renderFrac(-18, -8, 1, 2, { scale: 1.1, isChampion })}
              <text x="20" y="-2" textAnchor="middle" className="font-game" fontSize="19" fill={isChampion ? GOLD_SUM : EMERALD}>
                =
              </text>
              {renderFrac(66, -8, 3, 10, { scale: 1.25, isChampion })}
              <text x="114" y="-2" textAnchor="middle" className="font-game" fontSize="20" fill={isChampion ? GOLD_SUM : EMERALD}>
                ⭕
              </text>
              <text x="0" y="54" textAnchor="middle" className="font-game" fontSize="12.8" fill={isChampion ? '#A7F3D0' : EMERALD}>
                나누는 수 2는 아래(분모)로! 3/(5×2) = 3/10!
              </text>
            </g>
          )}

          {renderJollaman(jx, jy, jRot, 0.72, 0.72, isChampion, isTrap && p < 0.25, false, armL, armR, jHappy, legL, legR)}
          {propEl}
          {isTrap && renderBonkFist(jx - 14, jy + 8, 202, 192, p, 0.25, 0.72)}
          {isTrap && renderShatterShards(202, 192, p, 0.56, 0.96)}
        </g>
      );
    }

    /* 9. 9/4 ÷ 6 = 9/4 × 1/6 = 3/8 (X-Laser Cancellation) */
    if (lessonId === 'fracdiv61_improper_div_nat') {
      const flipped = step >= 1;
      const laserProg = step === 2 ? clamp01(p * 1.9) : step >= 3 ? 1 : 0;
      const showAns = step >= 2 && p >= 0.45 ? true : step >= 3;

      let jx = 296;
      let jy = 350;
      let jRot = 0;
      let jHappy = false;
      let armL: [number, number] | undefined;
      let armR: [number, number] | undefined;
      let propEl: React.ReactNode = null;

      if (step === 0) {
        jy = 350 - Math.abs(Math.sin(p * Math.PI)) * 4;
        armL = [-22, -14];
        armR = [14, 16];
      } else if (step === 1) {
        // Flip ÷ 6 into × 1/6 from beside the equation
        jx = 256;
        jy = 228;
        jRot = -6;
        armL = [-22, -18];
        armR = [14, 14];
        if (p < 0.65) {
          propEl = renderHeldNumberTile(jx - 18, jy - 16, '1/6', BLUE_P);
        }
        jHappy = true;
      } else if (step === 2) {
        if (p < 0.58) {
          // Aim diagonal red X-laser from left side across 9 <-> 6!
          jx = 44;
          jy = 228;
          jRot = 6;
          armL = [-14, 14];
          armR = [20, -24];
          propEl = renderHandLaserBeam(
            jx + 14,
            jy - 17,
            lerp(74, 162, laserProg),
            lerp(166, 208, laserProg),
            RED_WARN,
            laserProg > 0.04 && laserProg < 0.94
          );
        } else {
          // Present final 3/8 circle on the right
          jx = 310;
          jy = 226;
          armL = [-18, -16];
          armR = [14, -18];
          jHappy = true;
        }
      } else {
        jx = 300;
        jy = 346 - Math.abs(Math.sin(p * Math.PI * 3)) * 10;
        armL = [-16, 2];
        armR = [18, -8];
      }

      return (
        <g>
          {renderTopHeaderChip('9/4 ÷ 6 = 9/4 × 1/6 (X 레이저 약분!)', EMERALD)}

          <rect
            x="22"
            y="96"
            width="316"
            height="220"
            rx="16"
            fill={isChampion ? '#0F172A' : '#FFFFFF'}
            stroke={isChampion ? GOLD_SUM : INK}
            strokeWidth="2.6"
          />

          <g transform="translate(152, 186)">
            {!flipped ? (
              <g>
                {renderFrac(-32, 0, 9, 4, { scale: 1.3 })}
                <text x="28" y="8" textAnchor="middle" className="font-game" fontSize="28" fill={INK}>
                  ÷ 6 = ?
                </text>
              </g>
            ) : (
              <g>
                {renderFrac(-78, 0, 9, 4, {
                  scale: 1.25,
                  isChampion,
                  crossNumColor: laserProg > 0.25 ? RED_WARN : undefined,
                })}
                <text x="-34" y="8" textAnchor="middle" className="font-game" fontSize="24" fill={isChampion ? GOLD_SUM : INK}>
                  ×
                </text>
                {renderFrac(10, 0, 1, 6, {
                  scale: 1.25,
                  isChampion,
                  crossDenColor: laserProg > 0.25 ? RED_WARN : undefined,
                })}

                {laserProg > 0 && renderLaserLine(-78, -20, 10, 22, RED_WARN, laserProg)}
                {laserProg > 0.55 && (
                  <>
                    {renderCancelBadge(-78, -50, 3, RED_WARN, '#FEF2F2', 0.95)}
                    {renderCancelBadge(10, 52, 2, RED_WARN, '#FEF2F2', 0.95)}
                  </>
                )}

                {showAns && (
                  <g transform="translate(94, 0)">
                    <text x="-42" y="8" textAnchor="middle" className="font-game" fontSize="24" fill={isChampion ? GOLD_SUM : INK}>
                      =
                    </text>
                    <circle cx="8" cy="0" r="35" fill={isChampion ? '#1E293B' : '#ECFDF5'} stroke={isChampion ? GOLD_SUM : EMERALD} strokeWidth="2.8" />
                    {renderFrac(8, 0, 3, 8, { scale: 1.18, isChampion })}
                  </g>
                )}
              </g>
            )}
          </g>

          <text x="180" y="290" textAnchor="middle" className="font-game" fontSize="13" fill={isChampion ? GOLD_SUM : BLUE_P}>
            {step === 0
              ? '가분수 9/4를 6으로 나누기! 먼저 × 1/6!'
              : step === 1
              ? '1단계: ÷ 6 → × 1/6 변신 완료!'
              : '2단계: 9↔6 (÷3 → 3, 2) 약분 후 (3×1)/(4×2) = 3/8!'}
          </text>

          {propEl}
          {renderJollaman(jx, jy, jRot, 0.72, 0.72, isChampion, false, false, armL, armR, jHappy)}
        </g>
      );
    }

    /* 10. 2와 2/3 ÷ 4 = 8/3 × 1/4 = 2/3 (5 steps) */
    if (lessonId === 'fracdiv61_mixed_div_nat') {
      const improper = step >= 1;
      const flipped = step >= 2;
      const laserProg = step === 2 ? clamp01((p - 0.3) * 1.8) : step >= 3 ? 1 : 0;
      const showAns = step >= 3;

      let jx = 296;
      let jy = 350;
      let jRot = 0;
      let jStrain = false;
      let jHappy = false;
      let armL: [number, number] | undefined;
      let armR: [number, number] | undefined;
      let propEl: React.ReactNode = null;

      if (step === 0) {
        jy = 350 - Math.abs(Math.sin(p * Math.PI)) * 4;
        armL = [-22, -14];
        armR = [14, 16];
      } else if (step === 1) {
        // Transform 2와 2/3 -> 8/3 right beside the equation
        jx = 266;
        jy = 226;
        jStrain = p < 0.55;
        jHappy = p >= 0.55;
        armL = [-22, -18];
        armR = [14, 14];
        if (p < 0.55) {
          propEl = renderHeldNumberTile(jx - 18, jy - 16, '8/3', BLUE_P);
        }
      } else if (step === 2) {
        // Hold ×1/4 cue briefly then aim blue diagonal X-laser 8 <-> 4 from the left side
        jx = 44;
        jy = 228;
        jRot = p < 0.28 ? 0 : 6;
        armL = p < 0.28 ? [-14, -22] : [-14, 14];
        armR = p < 0.28 ? [18, -24] : [20, -24];
        if (p < 0.28) {
          propEl = renderHeldNumberTile(jx + 14, jy - 22, '×1/4', BLUE_P);
        } else if (laserProg > 0.04 && laserProg < 0.94) {
          propEl = renderHandLaserBeam(
            jx + 14,
            jy - 17,
            lerp(74, 162, laserProg),
            lerp(164, 206, laserProg),
            BLUE_P,
            true
          );
        }
        jHappy = laserProg > 0.5;
      } else if (step === 3) {
        // Stand beside the 2/3 final circle and present it
        jx = 310;
        jy = 226;
        armL = [-18, -16];
        armR = [14, -18];
        jHappy = true;
      } else {
        jx = 300;
        jy = 346 - Math.abs(Math.sin(p * Math.PI * 3)) * 10;
        armL = [-16, 2];
        armR = [18, -8];
      }

      return (
        <g>
          {renderTopHeaderChip('2와 2/3 ÷ 4 (3단계 마스터 → 2/3!)', EMERALD)}

          <rect
            x="22"
            y="96"
            width="316"
            height="220"
            rx="16"
            fill={isChampion ? '#0F172A' : '#FFFFFF'}
            stroke={isChampion ? GOLD_SUM : INK}
            strokeWidth="2.6"
          />

          <g transform="translate(152, 184)">
            {!improper ? (
              <g>
                {renderFrac(-24, 0, 2, 3, { whole: 2, scale: 1.25 })}
                <text x="34" y="8" textAnchor="middle" className="font-game" fontSize="26" fill={INK}>
                  ÷ 4 = ?
                </text>
              </g>
            ) : !flipped ? (
              <g>
                <text x="-74" y="6" textAnchor="middle" className="font-game" fontSize="14" fill={BLUE_P}>
                  가분수 변신!
                </text>
                {renderFrac(10, 0, 8, 3, { scale: 1.28 })}
                <text x="58" y="8" textAnchor="middle" className="font-game" fontSize="24" fill={INK}>
                  ÷ 4
                </text>
              </g>
            ) : (
              <g>
                {renderFrac(-78, 0, 8, 3, {
                  scale: 1.22,
                  isChampion,
                  crossNumColor: laserProg > 0.25 ? BLUE_P : undefined,
                })}
                <text x="-34" y="8" textAnchor="middle" className="font-game" fontSize="24" fill={isChampion ? GOLD_SUM : INK}>
                  ×
                </text>
                {renderFrac(10, 0, 1, 4, {
                  scale: 1.22,
                  isChampion,
                  crossDenColor: laserProg > 0.25 ? BLUE_P : undefined,
                })}

                {laserProg > 0 && renderLaserLine(-78, -20, 10, 22, BLUE_P, laserProg)}
                {laserProg > 0.55 && (
                  <>
                    {renderCancelBadge(-78, -50, 2, BLUE_P, '#EFF6FF', 0.95)}
                    {renderCancelBadge(10, 52, 1, BLUE_P, '#EFF6FF', 0.95)}
                  </>
                )}

                {showAns && (
                  <g transform="translate(94, 0)">
                    <text x="-42" y="8" textAnchor="middle" className="font-game" fontSize="24" fill={isChampion ? GOLD_SUM : INK}>
                      =
                    </text>
                    <circle cx="8" cy="0" r="34" fill={isChampion ? '#1E293B' : '#ECFDF5'} stroke={isChampion ? GOLD_SUM : EMERALD} strokeWidth="2.8" />
                    {renderFrac(8, 0, 2, 3, { scale: 1.18, isChampion })}
                  </g>
                )}
              </g>
            )}
          </g>

          <text x="180" y="290" textAnchor="middle" className="font-game" fontSize="12.5" fill={isChampion ? GOLD_SUM : EMERALD}>
            {step === 0
              ? '대분수 나눗셈! ① 변신 ② ×1/수 ③ 약분!'
              : step === 1
              ? '① 2와 2/3 = (2×3+2)/3 = 8/3 변신!'
              : step === 2
              ? '② ÷4 → ×1/4! ③ 8↔4 약분 (÷4 → 2, 1)!'
              : '(2×1)/(3×1) = 2/3 깔끔 클리어!'}
          </text>

          {propEl}
          {renderJollaman(jx, jy, jRot, 0.72, 0.72, isChampion, false, jStrain, armL, armR, jHappy)}
        </g>
      );
    }

    /* 11. 4와 1/3 ÷ 2 Trap (2와 1/3 ❌ -> 2와 1/6 ⭕) */
    if (lessonId === 'fracdiv61_mixed_split_trap') {
      const isTrap = step === 1;
      const bonkShatter = isTrap && p >= 0.56;

      let jx = 296;
      let jy = 350;
      let jRot = 0;
      let jHappy = false;
      let armL: [number, number] | undefined;
      let armR: [number, number] | undefined;
      let legL: [number, number] | undefined;
      let legR: [number, number] | undefined;

      let propEl: React.ReactNode = null;

      if (step === 0) {
        jy = 350 - Math.abs(Math.sin(p * Math.PI)) * 4;
        armL = [-22, -14];
        armR = [14, 16];
      } else if (isTrap) {
        if (p >= 0.25 && p <= 0.72) {
          const arc = Math.sin(((p - 0.25) / 0.47) * Math.PI);
          jx = lerp(304, 252, arc);
          jy = lerp(350, 208, arc);
          jRot = -15 * arc;
          armL = [-22, -6];
          armR = [16, 10];
          legL = [-13, 47];
          legR = [13, 47];
        } else if (p > 0.72) {
          jHappy = true;
        }
      } else if (step === 2) {
        // Convert 4과 1/3 -> 13/3 and assemble 13/6 = 2와 1/6 below the equation!
        const slideT = easeInOutCubic(clamp01(p * 1.4));
        jx = lerp(110, 272, slideT);
        jy = 356;
        armL = [-16, -26];
        armR = [16, -24];
        if (p < 0.45) {
          propEl = renderHeldNumberTile(jx, jy - 24, '13/3', BLUE_P);
        }
        jHappy = true;
      } else {
        jx = 300;
        jy = 346 - Math.abs(Math.sin(p * Math.PI * 3)) * 10;
        armL = [-16, 2];
        armR = [18, -8];
      }

      return (
        <g>
          {renderTopHeaderChip(
            isTrap ? '경보! 자연수만 나누고 분수 깜빡 ❌!' : '4와 1/3 ÷ 2 = 13/6 = 2와 1/6 ⭕',
            isTrap ? RED_WARN : EMERALD
          )}

          <rect
            x="24"
            y="96"
            width="312"
            height="220"
            rx="16"
            fill={isChampion ? '#0F172A' : isTrap ? '#FEF2F2' : '#FFFFFF'}
            stroke={isChampion ? GOLD_SUM : isTrap ? RED_WARN : INK}
            strokeWidth="2.8"
          />

          {step === 0 && (
            <g transform="translate(180, 204)">
              {renderFrac(-26, -12, 1, 3, { whole: 4, scale: 1.25 })}
              <text x="34" y="-4" textAnchor="middle" className="font-game" fontSize="26" fill={INK}>
                ÷ 2 = ?
              </text>
              <text x="0" y="46" textAnchor="middle" className="font-game" fontSize="13.5" fill={ORANGE}>
                “어? 4÷2=2니까 2와 1/3 아냐?!”
              </text>
            </g>
          )}

          {isTrap && (
            <g transform="translate(174, 200)">
              {!bonkShatter ? (
                <g>
                  <text x="-76" y="4" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
                    (4÷2)+1/3 =
                  </text>
                  {renderFrac(28, 0, 1, 3, {
                    whole: 2,
                    scale: 1.25,
                    wholeColor: RED_WARN,
                    numColor: RED_WARN,
                    denColor: RED_WARN,
                  })}
                  <text x="84" y="6" textAnchor="middle" className="font-game" fontSize="18" fill={RED_WARN}>
                    ❌!
                  </text>
                  <text x="0" y="54" textAnchor="middle" className="font-game" fontSize="12.5" fill={RED_WARN}>
                    1/3 조각은 2로 안 나누고 방치했잖아!!
                  </text>
                </g>
              ) : (
                <text x="0" y="8" textAnchor="middle" className="font-game" fontSize="18.5" fill={RED_WARN}>
                  대분수 쪼개기 2와 1/3 박살!!
                </text>
              )}
            </g>
          )}

          {step >= 2 && (
            <g transform="translate(180, 200)">
              {renderFrac(-102, -6, 13, 3, { scale: 1.08, isChampion })}
              <text x="-66" y="0" textAnchor="middle" className="font-game" fontSize="18" fill={isChampion ? '#CBD5E1' : INK}>
                ×
              </text>
              {renderFrac(-34, -6, 1, 2, { scale: 1.08, isChampion })}
              <text x="-2" y="0" textAnchor="middle" className="font-game" fontSize="18" fill={isChampion ? GOLD_SUM : INK}>
                =
              </text>
              {renderFrac(32, -6, 13, 6, { scale: 1.08, isChampion })}
              <text x="64" y="0" textAnchor="middle" className="font-game" fontSize="18" fill={isChampion ? GOLD_SUM : EMERALD}>
                =
              </text>
              {renderFrac(106, -6, 1, 6, { whole: 2, scale: 1.08, isChampion })}
              <text x="0" y="54" textAnchor="middle" className="font-game" fontSize="13" fill={isChampion ? '#A7F3D0' : EMERALD}>
                무조건 가분수 변신 후 ×1/2 → 2와 1/6 ⭕!
              </text>
            </g>
          )}

          {renderJollaman(jx, jy, jRot, 0.72, 0.72, isChampion, isTrap && p < 0.25, false, armL, armR, jHappy, legL, legR)}
          {propEl}
          {isTrap && renderBonkFist(jx - 14, jy + 8, 194, 200, p, 0.25, 0.72)}
          {isTrap && renderShatterShards(194, 200, p, 0.56, 0.96)}
        </g>
      );
    }

    /* 12. 6/8 ÷ 3 Trap (6/24 ❌ -> 1/4 ⭕) */
    const isTrap = step === 1;
    const bonkShatter = isTrap && p >= 0.56;
    const laserProg = step >= 2 ? clamp01((step === 2 ? p : 1) * 1.8) : 0;

    let jx = 296;
    let jy = 350;
    let jRot = 0;
    let jHappy = false;
    let armL: [number, number] | undefined;
    let armR: [number, number] | undefined;
    let legL: [number, number] | undefined;
    let legR: [number, number] | undefined;

    let propEl: React.ReactNode = null;

    if (step === 0) {
      jy = 350 - Math.abs(Math.sin(p * Math.PI)) * 4;
      armL = [-22, -14];
      armR = [14, 16];
    } else if (isTrap) {
      if (p >= 0.25 && p <= 0.72) {
        const arc = Math.sin(((p - 0.25) / 0.47) * Math.PI);
        jx = lerp(304, 290, arc);
        jy = lerp(350, 196, arc);
        jRot = -15 * arc;
        armL = [-22, -6];
        armR = [16, 10];
        legL = [-13, 47];
        legR = [13, 47];
      } else if (p > 0.72) {
        jHappy = true;
      }
    } else if (step === 2) {
      if (p < 0.58) {
        // Inspect 6/24 with magnifier and fire reduction laser (÷6)
        jx = 42;
        jy = 228;
        jRot = 6;
        armL = [-12, -16];
        armR = [20, -24];
        propEl = (
          <>
            {renderMagnifier(jx - 9, jy - 12)}
            {renderHandLaserBeam(
              jx + 14,
              jy - 17,
              lerp(58, 94, laserProg),
              lerp(168, 218, laserProg),
              RED_WARN,
              laserProg > 0.04 && laserProg < 0.94
            )}
          </>
        );
      } else {
        // Present simplified irreducible fraction 1/4!
        jx = 288;
        jy = 226;
        armL = [-22, -16];
        armR = [14, -18];
      }
      jHappy = laserProg > 0.5;
    } else {
      jx = 300;
      jy = 346 - Math.abs(Math.sin(p * Math.PI * 3)) * 10;
      armL = [-16, 2];
      armR = [18, -8];
    }

    return (
      <g>
        {renderTopHeaderChip(
          isTrap ? '경보! 6/24 ❌ 기약분수 약분 깜빡!' : '6/8 ÷ 3 = 1/4 (끝까지 기약분수 ⭕)',
          isTrap ? RED_WARN : EMERALD
        )}

        <rect
          x="24"
          y="96"
          width="312"
          height="220"
          rx="16"
          fill={isChampion ? '#0F172A' : isTrap ? '#FEF2F2' : '#FFFFFF'}
          stroke={isChampion ? GOLD_SUM : isTrap ? RED_WARN : INK}
          strokeWidth="2.8"
        />

        {step === 0 && (
          <g transform="translate(180, 206)">
            {renderFrac(-26, -12, 6, 8, { scale: 1.25 })}
            <text x="28" y="-4" textAnchor="middle" className="font-game" fontSize="26" fill={INK}>
              ÷ 3 = ?
            </text>
            <text x="0" y="46" textAnchor="middle" className="font-game" fontSize="13.5" fill={ORANGE}>
              분모×자연수로 계산만 하면 끝일까?
            </text>
          </g>
        )}

        {isTrap && (
          <g transform="translate(174, 202)">
            {!bonkShatter ? (
              <g>
                {renderFrac(-70, -8, 6, 8, { scale: 1.1 })}
                <text x="-34" y="-2" textAnchor="middle" className="font-game" fontSize="19" fill={INK}>
                  ×
                </text>
                {renderFrac(-2, -8, 1, 3, { scale: 1.1 })}
                <text x="32" y="-2" textAnchor="middle" className="font-game" fontSize="19" fill={RED_WARN}>
                  =
                </text>
                {renderFrac(72, -8, 6, 24, { scale: 1.2, numColor: RED_WARN, denColor: RED_WARN })}
                <text x="116" y="-2" textAnchor="middle" className="font-game" fontSize="18" fill={RED_WARN}>
                  ❌
                </text>
                <text x="0" y="54" textAnchor="middle" className="font-game" fontSize="12.5" fill={RED_WARN}>
                  6과 24가 ÷6 더 되잖아! 기약분수 아니면 감점!
                </text>
              </g>
            ) : (
              <text x="0" y="8" textAnchor="middle" className="font-game" fontSize="18.5" fill={RED_WARN}>
                약분 깜빡 6/24 박살!!
              </text>
            )}
          </g>
        )}

        {step >= 2 && (
          <g transform="translate(154, 192)">
            {renderFrac(-78, 0, 6, 24, {
              scale: 1.18,
              isChampion,
              crossNumColor: laserProg > 0.25 ? RED_WARN : undefined,
              crossDenColor: laserProg > 0.25 ? RED_WARN : undefined,
            })}
            {laserProg > 0 && renderLaserLine(-96, -24, -60, 26, RED_WARN, laserProg)}
            {laserProg > 0.55 && (
              <>
                {renderCancelBadge(-78, -50, 1, RED_WARN, '#FEF2F2', 0.95)}
                {renderCancelBadge(-78, 52, 4, RED_WARN, '#FEF2F2', 0.95)}
              </>
            )}
            <text x="-20" y="6" textAnchor="middle" className="font-game" fontSize="16" fill={isChampion ? GOLD_SUM : RED_WARN}>
              ÷ 6 →
            </text>
            {renderFrac(44, 0, 1, 4, { scale: 1.3, isChampion })}
            <text x="92" y="6" textAnchor="middle" className="font-game" fontSize="22" fill={isChampion ? GOLD_SUM : EMERALD}>
              ⭕
            </text>
            <text x="24" y="82" textAnchor="middle" className="font-game" fontSize="12.2" fill={isChampion ? '#A7F3D0' : EMERALD}>
              (또는 6/8 ÷ 3 = 2/8 → 1/4!) 마지막 약분 체크!
            </text>
          </g>
        )}

        {renderJollaman(jx, jy, jRot, 0.72, 0.72, isChampion, isTrap && p < 0.25, false, armL, armR, jHappy, legL, legR)}
        {propEl}
        {isTrap && renderBonkFist(jx - 14, jy + 8, 246, 194, p, 0.25, 0.72)}
        {isTrap && renderShatterShards(246, 194, p, 0.56, 0.96)}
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
            aria-label={`${config.problemLabel} 3:4 제이맨 6-1 분수의 나눗셈 쇼츠`}
          >
            <defs>
              <linearGradient id="jfracdiv61-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="72%" stopColor="#BAE6FD" />
                <stop offset="100%" stopColor="#E0F2FE" />
              </linearGradient>
              <linearGradient id="jfracdiv61-night" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0F172A" />
                <stop offset="100%" stopColor="#1E293B" />
              </linearGradient>
            </defs>

            <rect x="0" y="0" width="360" height="480" fill={isChampion ? 'url(#jfracdiv61-night)' : 'url(#jfracdiv61-sky)'} />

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

            {/* Red Rotating Siren on Trap Alarm Step */}
            {showRedSirenNow && (() => {
              const spinRad = p * Math.PI * 10;
              const sweepX = Math.sin(spinRad) * 26;
              const sweepUp = -16 - Math.abs(Math.cos(spinRad)) * 18;
              return (
                <g transform="translate(44, 126) scale(0.76)">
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

            {renderLessonStage()}

            {/* Gold Verification Badge on Champion Step */}
            {isChampion && p >= 0.2 && (
              <g transform="translate(20, 344)" opacity={clamp01((p - 0.2) / 0.25)}>
                <rect x="0" y="0" width="242" height="36" rx="8" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2.6" />
                <text x="121" y="23" textAnchor="middle" className="font-game" fontSize="11.5" fill="#92400E">
                  검산: {verifyEquationText}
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
                fontSize={activeMeta.tipBar.length > 37 ? 8.8 : activeMeta.tipBar.length > 32 ? 9.4 : 10.2}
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
