import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Gauge,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { cartoonAudio } from '../utils/cartoonAudioEngine';
import { DecDiv6_2LessonId, getDecDiv6_2LessonConfig } from '../data/decDiv6_2LessonConfigs';
import { ShortsCompactControlBar } from './ShortsCompactControlBar';

interface DecDiv6_2ShortsPlayerProps {
  lessonId: DecDiv6_2LessonId;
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

// Digit columns inside bracket: [COL0, COL1, COL2, COL3]
const COL_X = [138, 190, 242, 294] as const;
const COL_STEP = 52;
const DOT_12_X = (COL_X[1] + COL_X[2]) / 2; // 216
const DOT_23_X = (COL_X[2] + COL_X[3]) / 2; // 268
const DOT_34_X = COL_X[3] + 24; // 318 (2-step overshift spot)

const SLOT_Y = [
  { prodY: 184, lineY: 194, remY: 230 },
  { prodY: 270, lineY: 280, remY: 316 },
  { prodY: 356, lineY: 366, remY: 398 },
] as const;

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * clamp01(t);
const easeOutCubic = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
const easeInOutCubic = (t: number) => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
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
  sweat = false
) {
  const alX = armLeft?.[0] ?? (isChampion ? -16 : pose === 'panic' ? -18 : -14);
  const alY = armLeft?.[1] ?? (isChampion ? 10 : pose === 'panic' ? 2 : 28);
  const arX = armRight?.[0] ?? (isChampion ? 18 : pose === 'panic' ? 18 : 15);
  const arY = armRight?.[1] ?? (isChampion ? 4 : pose === 'panic' ? 2 : 15);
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
      {sweat && !isChampion && (
        <path d="M 15 -10 Q 18 -6 16 -2 Q 13 -3 15 -10 Z" fill="#38BDF8" stroke={INK} strokeWidth="1.2" />
      )}
      {isChampion ? (
        <>
          <rect x="-10" y="-4" width="8.5" height="5" rx="1.2" fill={INK} />
          <rect x="1.5" y="-4" width="8.5" height="5" rx="1.2" fill={INK} />
          <line x1="-1.5" y1="-1.5" x2="1.5" y2="-1.5" stroke={INK} strokeWidth="1.6" />
          <path d="M -5 5 Q 0 10 5 5" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        </>
      ) : pose === 'panic' ? (
        <>
          <circle cx="-4.8" cy="-0.5" r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
          <circle cx="-4.8" cy="-0.5" r="1" fill={INK} />
          <circle cx="4.8" cy="-0.5" r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
          <circle cx="4.8" cy="-0.5" r="1" fill={INK} />
          <ellipse cx="0" cy="6.5" rx="3.2" ry="4" fill="#EF4444" stroke={INK} strokeWidth="1.4" />
        </>
      ) : pose === 'strain' ? (
        <>
          <polyline points="-8,-3 -3,0 -8,3" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <polyline points="8,-3 3,0 8,3" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M -4 6.5 Q 0 3.5 4 6.5" fill="none" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
        </>
      ) : pose === 'happy' ? (
        <>
          <path d="M -7 -1 Q -4.5 -4 -2 -1" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M 2 -1 Q 4.5 -4 7 -1" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M -5 4.5 Q 0 9.5 5 4.5 Z" fill="#EF4444" stroke={INK} strokeWidth="1.4" />
        </>
      ) : (
        <>
          <circle cx="-4.5" cy="0" r="1.9" fill={INK} />
          <circle cx="4.5" cy="0" r="1.9" fill={INK} />
          <path d="M -4 5.5 Q 0 9 4 5.5" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        </>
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
          key={`dd62-sh-${i}`}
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
        <circle cx="0" cy="0" r="10.5" fill="#FEF08A" stroke={INK} strokeWidth="2.4" />
        <text x="0" y="3.5" textAnchor="middle" className="font-game" fontSize="10.5" fill={RED_WARN}>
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
      <rect x="-15" y="-14" width="30" height="28" rx="5" fill={fill} stroke={stroke} strokeWidth="2.4" />
      <text x="0" y="9.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={txt}>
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
  fill: string
) {
  const spanCols = Math.max(prodDigits.length - 1, rightColIdx - leftColIdx);
  const effectiveLeftCol = Math.max(0, rightColIdx - spanCols);
  const minusX = COL_X[effectiveLeftCol] - 28;
  const barLeft = minusX - 14;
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
      <line x1={barLeft} y1={lineY} x2={bracketRightX} y2={lineY} stroke="#FFFFFF" strokeWidth="6.5" strokeLinecap="round" />
      <line x1={barLeft} y1={lineY} x2={bracketRightX} y2={lineY} stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
    </g>
  );
}

function renderDotShiftArc(
  fromX: number,
  toX: number,
  y: number,
  progress: number,
  color: string,
  label?: string
) {
  const t = clamp01(progress);
  const midX = (fromX + toX) / 2;
  const arcDepth = 16;
  const dotX = lerp(fromX, toX, easeInOutCubic(t));
  const dotY = y + Math.sin(t * Math.PI) * arcDepth * 0.4;
  return (
    <g>
      {/* Crossed-out original dot */}
      <circle cx={fromX} cy={y - 3} r="4" fill="#94A3B8" stroke="#FFFFFF" strokeWidth="1.2" />
      <line x1={fromX - 6} y1={y + 3} x2={fromX + 6} y2={y - 9} stroke={RED_WARN} strokeWidth="2.2" strokeLinecap="round" />
      {/* Shift hop curve */}
      <path
        d={`M ${fromX} ${y + 3} Q ${midX} ${y + 3 + arcDepth} ${toX} ${y + 3}`}
        fill="none"
        stroke={color}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeDasharray={t < 1 ? '4 3' : undefined}
      />
      {label && (
        <text
          x={midX}
          y={y + 30}
          textAnchor="middle"
          className="font-game"
          fontSize="10.5"
          fill={color}
          stroke="#FFFFFF"
          strokeWidth="2.8"
          paintOrder="stroke"
        >
          {label}
        </text>
      )}
      {/* Moving / landed active dot */}
      <circle
        cx={dotX}
        cy={dotY - 3}
        r="5.2"
        fill={color}
        stroke="#FFFFFF"
        strokeWidth="1.8"
      />
    </g>
  );
}

export const DecDiv6_2ShortsPlayer: React.FC<DecDiv6_2ShortsPlayerProps> = ({
  lessonId,
  onClose,
  closeLabel = '목록',
  isModal = false,
}) => {
  const config = getDecDiv6_2LessonConfig(lessonId);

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
      case 'decdiv62_1_25_d05':
        return [
          { step: 0, tipBar: '0단계 · 1.25÷0.5, 0.5부터 자연수로!' },
          { step: 1, tipBar: '1단계 · 둘 다 1칸! 12.5 ÷ 5 변신!' },
          { step: 2, tipBar: '2단계 · 점 위로! 12÷5 = 2, 남는 2!' },
          { step: 3, tipBar: '3단계 · 5 내려 25÷5=5 → 2.5 완성!' },
          { step: 4, tipBar: '4단계 · 검산: 0.5×2.5=1.25 ✓ 성공!' },
        ];
      case 'decdiv62_shift_mismatch_trap':
        return [
          { step: 0, tipBar: '0단계 · 1.25÷0.5, 몇 칸씩 옮길까?' },
          { step: 1, tipBar: '1단계(경고) · 1칸 vs 2칸 → 25 ❌!' },
          { step: 2, tipBar: '2단계(경보) · 25 꿀밤! 1칸 → 2.5!' },
          { step: 3, tipBar: '3단계 · 기준은 나누는 수! 같은 칸!' },
          { step: 4, tipBar: '4단계 · 검산: 0.5×2.5=1.25 ✓ 탈출!' },
        ];
      case 'decdiv62_6_d04':
        return [
          { step: 0, tipBar: '0단계 · 6÷0.4, 6 뒤엔 .0이 숨어!' },
          { step: 1, tipBar: '1단계 · 1칸 이동 → 60 ÷ 4 (0 부착)!' },
          { step: 2, tipBar: '2단계 · 6÷4=1, 남는 2! 0 내려 20!' },
          { step: 3, tipBar: '3단계 · 20÷4=5 → 60÷4=15 완성!' },
          { step: 4, tipBar: '4단계 · 검산: 0.4×15=6 ✓ 마스터!' },
        ];
      case 'decdiv62_8_24_d04_trap':
        return [
          { step: 0, tipBar: '0단계 · 8.24÷0.4 → 82.4÷4 변신!' },
          { step: 1, tipBar: '1단계 · 8÷4=2! 내린 2 < 4 어떡해?' },
          { step: 2, tipBar: '2단계(경보) · 2.6 땡! 0 넣어 20.6!' },
          { step: 3, tipBar: '3단계 · 24−24=0! 앞 0 사수 20.6!' },
          { step: 4, tipBar: '4단계 · 검산: 0.4×20.6=8.24 ✓ 끝!' },
        ];
      case 'decdiv62_8_5_d25':
        return [
          { step: 0, tipBar: '0단계 · 8.5m÷2.5m, 몫과 나머지는?' },
          { step: 1, tipBar: '1단계 · 1칸 이동 → 85 ÷ 25!' },
          { step: 2, tipBar: '2단계 · 몫 3도막! 85−75 = 10!' },
          { step: 3, tipBar: '3단계 · 나머지는 원래 점 → 1.0m!' },
          { step: 4, tipBar: '4단계 · 검산: 2.5×3+1.0=8.5 ✓!' },
        ];
      case 'decdiv62_4_7_d08_trap':
        return [
          { step: 0, tipBar: '0단계 · 4.7÷0.8, 나머지는 얼마?' },
          { step: 1, tipBar: '1단계 · 47÷8 = 몫 5, 남는 7!' },
          { step: 2, tipBar: '2단계(경보) · 7 땡! 원래 점 → 0.7!' },
          { step: 3, tipBar: '3단계 · 몫은 옮긴 점, 나머지 원래 점!' },
          { step: 4, tipBar: '4단계 · 검산: 0.8×5+0.7=4.7 ✓!' },
        ];
      case 'decdiv62_5_d07_round':
        return [
          { step: 0, tipBar: '0단계 · 5÷0.7, 안 떨어지면 반올림!' },
          { step: 1, tipBar: '1단계 · 50÷7 = 7, 남는 1! 점 위로!' },
          { step: 2, tipBar: '2단계 · 10÷7 = 1, 남는 3 (7.1…)' },
          { step: 3, tipBar: '3단계 · 30÷7 = 4 → 버림! 약 7.1!' },
          { step: 4, tipBar: '4단계 · 다음 칸(4) 보고 반올림 ✓!' },
        ];
    }
  }, [lessonId]);

  const maxStep = stepsMeta.length - 1;
  const activeMeta = stepsMeta[Math.min(step, maxStep)] ?? stepsMeta[0];
  const isChampion = step === maxStep;

  const isTrapWarningStep = useMemo(() => {
    if (
      lessonId === 'decdiv62_shift_mismatch_trap' ||
      lessonId === 'decdiv62_8_24_d04_trap' ||
      lessonId === 'decdiv62_4_7_d08_trap'
    ) {
      return step === 2;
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
    if (s === 0) return 2200 * factor;
    if (s === maxStep) return 3800 * factor;
    if (
      (lessonId === 'decdiv62_shift_mismatch_trap' ||
        lessonId === 'decdiv62_8_24_d04_trap' ||
        lessonId === 'decdiv62_4_7_d08_trap') &&
      s === 2
    ) {
      return 3800 * factor;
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
        if (isTrapWarningStep && next >= 0.05 && !animAudioCueRef.current.has('siren')) {
          animAudioCueRef.current.add('siren');
          cartoonAudio.playSfx('siren');
        }
        if (isTrapWarningStep && next >= 0.25 && !animAudioCueRef.current.has('bonk')) {
          animAudioCueRef.current.add('bonk');
          cartoonAudio.playSfx('bonk');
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
  const isDoubleDivisor = lessonId === 'decdiv62_8_5_d25';
  const bracketLeftX = isDoubleDivisor ? 114 : 114;
  const bracketRightX = 326;
  const divX = isDoubleDivisor ? 62 : 70;
  const showRedSirenNow = isTrapWarningStep && p < 0.54;
  const goldBannerY = lessonId === 'decdiv62_5_d07_round' ? 354 : lessonId === 'decdiv62_6_d04' ? 350 : 334;

  const verifyEquationText = useMemo(() => {
    switch (lessonId) {
      case 'decdiv62_1_25_d05':
      case 'decdiv62_shift_mismatch_trap':
        return '0.5 × 2.5 = 1.25 ✓';
      case 'decdiv62_6_d04':
        return '0.4 × 15 = 6 ✓';
      case 'decdiv62_8_24_d04_trap':
        return '0.4 × 20.6 = 8.24 ✓';
      case 'decdiv62_8_5_d25':
        return '2.5 × 3 + 1.0 = 8.5 ✓';
      case 'decdiv62_4_7_d08_trap':
        return '0.8 × 5 + 0.7 = 4.7 ✓';
      case 'decdiv62_5_d07_round':
        return '7.14… → 약 7.1 ✓';
    }
  }, [lessonId]);

  const renderLessonStage = () => {
    // -----------------------------------------------------------------------
    // CASE 1 & 2: 1.25 ÷ 0.5 = 2.5 (Normal & Mismatch Trap)
    // -----------------------------------------------------------------------
    if (lessonId === 'decdiv62_1_25_d05' || lessonId === 'decdiv62_shift_mismatch_trap') {
      const isTrap = lessonId === 'decdiv62_shift_mismatch_trap';

      if (!isTrap) {
        const divShiftT = step === 1 ? clamp01(p / 0.45) : step >= 2 ? 1 : 0;
        const dvdShiftT = step === 1 ? clamp01((p - 0.35) / 0.45) : step >= 2 ? 1 : 0;
        const showShiftedDots = step >= 1;
        const roofLiftT = step === 2 ? clamp01(p / 0.32) : step >= 3 ? 1 : 0;
        const showRoofDot = (step === 2 && p >= 0.32) || step >= 3;
        const showQ2 = (step === 2 && p >= 0.52) || step >= 3;
        const showSub1 = (step === 2 && p >= 0.68) || step >= 3;
        const showRem2 = (step === 2 && p >= 0.84) || step >= 3;

        const pull5T = step === 3 ? clamp01((p - 0.14) / 0.34) : step >= 4 ? 1 : 0;
        const showPull5 = (step === 3 && p >= 0.14) || step >= 4;
        const pull5Y = step === 3 && p < 0.48 ? lerp(142, SLOT_Y[0].remY, easeInOutCubic(pull5T)) : SLOT_Y[0].remY;
        const showQ5 = (step === 3 && p >= 0.58) || step >= 4;
        const showSub2 = (step === 3 && p >= 0.72) || step >= 4;
        const showRem0 = step >= 4;

        const jX =
          step === 1
            ? lerp(86, DOT_23_X - 18, easeInOutCubic(clamp01(p / 0.75)))
            : step === 2
            ? COL_X[2]
            : step === 3
            ? COL_X[3]
            : 312;
        const jY =
          step === 1 && p < 0.78
            ? 392 - Math.sin((p / 0.78) * Math.PI) * 185
            : step === 2 && p < 0.34
            ? 392 - Math.sin((p / 0.34) * Math.PI) * 195
            : step === 3 && p < 0.14
            ? lerp(392, 136, easeOutCubic(p / 0.14))
            : step === 3 && p < 0.48
            ? pull5Y - 8
            : step === 3 && p < 0.62
            ? lerp(SLOT_Y[0].remY - 8, 392, easeInOutCubic((p - 0.48) / 0.14))
            : isChampion
            ? 376 - Math.abs(Math.sin(p * Math.PI * 3)) * 16
            : 392;
        const jPose: JollamanPose = step === 1 || (step === 3 && p < 0.52) ? 'strain' : step === 3 && p >= 0.58 ? 'happy' : 'normal';

        return (
          <g>
            {/* Divisor 0.5 -> shifted dot */}
            <text x={divX - 18} y="142" textAnchor="middle" className="font-mono-num font-bold" fontSize="34" fill={step >= 1 ? '#94A3B8' : isChampion ? GOLD_SUM : INK} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">0</text>
            <text x={divX + 16} y="142" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? GOLD_SUM : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">5</text>
            {step === 0 ? (
              <circle cx={divX - 1} cy="139" r="4.5" fill={RED_WARN} stroke="#FFFFFF" strokeWidth="1.4" />
            ) : (
              renderDotShiftArc(divX - 1, divX + 30, 142, divShiftT, BLUE_Q, '1칸!')
            )}

            {/* Dividend 1.25 */}
            {['1', '2', '5'].map((d, i) => (
              <text key={`d-${i}`} x={COL_X[i + 1]} y="142" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? '#F8FAFC' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">{d}</text>
            ))}
            {step === 0 || !showShiftedDots ? (
              <circle cx={DOT_12_X} cy="139" r="4.6" fill={RED_WARN} stroke="#FFFFFF" strokeWidth="1.4" />
            ) : (
              renderDotShiftArc(DOT_12_X, DOT_23_X, 142, dvdShiftT, EMERALD, '똑같이 1칸!')
            )}

            {/* Vertical dot lift onto roof */}
            {step === 2 && p < 0.34 && (
              <g>
                <line x1={DOT_23_X} y1="138" x2={DOT_23_X} y2="88" stroke={RED_WARN} strokeWidth="2.4" strokeDasharray="4 4" />
                <circle cx={DOT_23_X} cy={lerp(139, 86, easeOutCubic(roofLiftT))} r="5.5" fill={RED_WARN} stroke="#FFFFFF" strokeWidth="1.6" />
              </g>
            )}
            {showRoofDot && (
              <g>
                <line x1={DOT_23_X} y1="90" x2={DOT_23_X} y2="136" stroke={RED_WARN} strokeWidth="1.6" strokeDasharray="3 3" opacity="0.55" />
                <circle cx={DOT_23_X} cy="86" r="5" fill={isChampion ? GOLD_SUM : RED_WARN} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="1.6" />
              </g>
            )}

            {showQ2 && <text x={COL_X[2]} y="88" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? GOLD_SUM : step === 2 ? BLUE_Q : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">2</text>}
            {showQ5 && <text x={COL_X[3]} y="88" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">5</text>}

            {showSub1 && renderMinusRow(1, 2, ['1', '0'], SLOT_Y[0].prodY, SLOT_Y[0].lineY, bracketRightX, isChampion ? '#E2E8F0' : BLUE_Q)}
            {showRem2 && <text x={COL_X[2]} y={SLOT_Y[0].remY} textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? '#F8FAFC' : INK} stroke="#FFFFFF" strokeWidth="4.6" paintOrder="stroke">2</text>}
            {showPull5 && <text x={COL_X[3]} y={pull5Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? '#F8FAFC' : EMERALD} stroke="#FFFFFF" strokeWidth="4.6" paintOrder="stroke">5</text>}
            {showSub2 && renderMinusRow(2, 3, ['2', '5'], SLOT_Y[1].prodY, SLOT_Y[1].lineY, bracketRightX, isChampion ? '#E2E8F0' : EMERALD)}
            {showRem0 && <text x={COL_X[3]} y={SLOT_Y[1].remY} textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="4.6" paintOrder="stroke">0</text>}

            {renderJollaman(jX, jY, 0, 0.68, 0.68, isChampion, undefined, undefined, jPose, jPose === 'strain')}
          </g>
        );
      }

      // Trap: 1.25 ÷ 0.5 -> overshifted 2 steps (25 ❌) -> shattered -> synced 1 step (2.5 ⭕)
      const isWrongShown = step === 1 || (step === 2 && p < 0.36);
      const fixShiftT = step === 2 && p >= 0.42 ? clamp01((p - 0.42) / 0.35) : step >= 3 ? 1 : 0;
      const showFixed = (step === 2 && p >= 0.42) || step >= 3;
      const shakeX = step === 2 && p >= 0.16 && p < 0.34 ? Math.sin(p * 110) * 3.5 : 0;
      const bonkTargetX = (COL_X[2] + COL_X[3]) / 2;
      const bonkTargetY = 82;
      const jX = step === 2 && p < 0.48 ? COL_X[3] + 18 : 312;
      const jY =
        step === 2 && p < 0.16
          ? lerp(392, 132, easeOutCubic(p / 0.16))
          : step === 2 && p < 0.38
          ? 132
          : step === 2 && p < 0.5
          ? lerp(132, 392, easeInOutCubic((p - 0.38) / 0.12))
          : isChampion
          ? 376 - Math.abs(Math.sin(p * Math.PI * 3)) * 16
          : 392;
      const jPose: JollamanPose =
        step === 1 || (step === 2 && p < 0.18)
          ? 'panic'
          : step === 2 && p < 0.4
          ? 'strain'
          : step >= 3
          ? 'happy'
          : 'normal';

      return (
        <g>
          {/* Divisor 0.5 -> 5 */}
          <text x={divX - 18} y="142" textAnchor="middle" className="font-mono-num font-bold" fontSize="34" fill={step >= 1 ? '#94A3B8' : isChampion ? GOLD_SUM : INK} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">0</text>
          <text x={divX + 16} y="142" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? GOLD_SUM : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">5</text>
          {step === 0 ? (
            <circle cx={divX - 1} cy="139" r="4.5" fill={RED_WARN} stroke="#FFFFFF" strokeWidth="1.4" />
          ) : (
            renderDotShiftArc(divX - 1, divX + 30, 142, 1, BLUE_Q, '1칸만!')
          )}

          {/* Dividend 1.25 */}
          {['1', '2', '5'].map((d, i) => (
            <text key={`dt-${i}`} x={COL_X[i + 1]} y="142" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? '#F8FAFC' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">{d}</text>
          ))}

          {step === 0 && <circle cx={DOT_12_X} cy="139" r="4.6" fill={RED_WARN} stroke="#FFFFFF" strokeWidth="1.4" />}
          {isWrongShown && renderDotShiftArc(DOT_12_X, DOT_34_X, 142, 1, RED_WARN, '2칸 갔네 ❌!')}
          {showFixed && renderDotShiftArc(DOT_12_X, DOT_23_X, 142, fixShiftT, EMERALD, '똑같이 1칸!')}

          {step >= 1 && (
            <g>
              {renderMinusRow(1, 2, ['1', '0'], SLOT_Y[0].prodY, SLOT_Y[0].lineY, bracketRightX, isChampion ? '#E2E8F0' : INK)}
              <text x={COL_X[2]} y={SLOT_Y[0].remY} textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? '#F8FAFC' : INK} stroke="#FFFFFF" strokeWidth="4.6" paintOrder="stroke">2</text>
              <text x={COL_X[3]} y={SLOT_Y[0].remY} textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? '#F8FAFC' : INK} stroke="#FFFFFF" strokeWidth="4.6" paintOrder="stroke">5</text>
              {renderMinusRow(2, 3, ['2', '5'], SLOT_Y[1].prodY, SLOT_Y[1].lineY, bracketRightX, isChampion ? '#E2E8F0' : EMERALD)}
              <text x={COL_X[3]} y={SLOT_Y[1].remY} textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="4.6" paintOrder="stroke">0</text>
            </g>
          )}

          {isWrongShown && (
            <g transform={`translate(${shakeX}, 0)`}>
              <text x={COL_X[2]} y="88" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={RED_WARN} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">2</text>
              <text x={COL_X[3]} y="88" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={RED_WARN} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">5</text>
              <g transform="translate(18, 342)">
                <rect x="0" y="0" width="194" height="26" rx="6" fill="#FEE2E2" stroke={RED_WARN} strokeWidth="2.2" />
                <text x="97" y="17" textAnchor="middle" className="font-game" fontSize="11.2" fill={RED_WARN}>
                  2칸 이동 25 ❌! 10배 뻥튀기!
                </text>
              </g>
            </g>
          )}

          {step === 2 && renderShatterShards(bonkTargetX, bonkTargetY, p, 0.28, 0.56)}
          {step === 2 && renderBonkFist(jX - 8, jY - 6, bonkTargetX, bonkTargetY, p, 0.16, 0.4)}

          {showFixed && (
            <g>
              <text x={COL_X[2]} y="88" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? GOLD_SUM : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">2</text>
              <circle cx={DOT_23_X} cy="86" r="5" fill={isChampion ? GOLD_SUM : RED_WARN} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="1.6" />
              <text x={COL_X[3]} y="88" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">5</text>
            </g>
          )}

          {renderJollaman(jX, jY, 0, 0.68, 0.68, isChampion, undefined, undefined, jPose, step === 2 && p < 0.4)}
        </g>
      );
    }

    // -----------------------------------------------------------------------
    // CASE 3: 6 ÷ 0.4 = 15 ((자연수) ÷ (소수) 빈칸에 0 붙이기)
    // -----------------------------------------------------------------------
    if (lessonId === 'decdiv62_6_d04') {
      const showDivShift = step >= 1;
      const carry0T = step === 1 ? easeOutCubic(clamp01(p / 0.34)) : 1;
      const showHidden0Brick = (step === 1 && p >= 0.06) || step >= 2;
      const brickCarryX = step === 1 && p < 0.34 ? lerp(304, COL_X[2], carry0T) : COL_X[2];
      const brickCarryY = step === 1 && p < 0.34 ? lerp(374, 131, carry0T) - Math.sin(carry0T * Math.PI) * 32 : 131;

      const dvdShiftT = step === 1 ? clamp01((p - 0.52) / 0.38) : step >= 2 ? 1 : 0;
      const showQ1 = (step === 2 && p >= 0.18) || step >= 3;
      const showSub1 = (step === 2 && p >= 0.38) || step >= 3;
      const showRem2 = (step === 2 && p >= 0.56) || step >= 3;
      const pull0T = step === 2 ? clamp01((p - 0.64) / 0.24) : step >= 3 ? 1 : 0;
      const showPull0 = (step === 2 && p >= 0.64) || step >= 3;
      const pull0Y = step === 2 && p < 0.88 ? lerp(142, SLOT_Y[0].remY, easeInOutCubic(pull0T)) : SLOT_Y[0].remY;
      const showQ5 = (step === 3 && p >= 0.36) || step >= 4;
      const showSub2 = (step === 3 && p >= 0.6) || step >= 4;
      const showRem0 = (step === 3 && p >= 0.82) || step >= 4;

      const jX =
        step === 1
          ? brickCarryX + 18
          : step === 2
          ? COL_X[2] + 22
          : step === 3
          ? COL_X[2] + 24
          : 312;
      const jY =
        step === 1 && p < 0.34
          ? lerp(392, 146, carry0T) - Math.sin(carry0T * Math.PI) * 30
          : step === 1 && p < 0.72
          ? lerp(146, 392, easeInOutCubic((p - 0.34) / 0.38))
          : step === 2 && p < 0.64
          ? lerp(392, 134, easeOutCubic(clamp01((p - 0.45) / 0.19)))
          : step === 2 && p < 0.88
          ? pull0Y - 8
          : step === 2
          ? lerp(SLOT_Y[0].remY - 8, 392, easeInOutCubic((p - 0.88) / 0.12))
          : step === 3 && p < 0.45
          ? 392 - Math.sin((p / 0.45) * Math.PI) * 140
          : isChampion
          ? 376 - Math.abs(Math.sin(p * Math.PI * 3)) * 16
          : 392;
      const jPose: JollamanPose =
        (step === 1 && p < 0.42) || (step === 2 && p >= 0.56 && p < 0.9)
          ? 'strain'
          : step === 3 && p >= 0.4
          ? 'happy'
          : 'normal';

      return (
        <g>
          {/* Divisor 0.4 -> 4 */}
          <text x={divX - 18} y="142" textAnchor="middle" className="font-mono-num font-bold" fontSize="34" fill={step >= 1 ? '#94A3B8' : isChampion ? GOLD_SUM : INK} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">0</text>
          <text x={divX + 16} y="142" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? GOLD_SUM : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">4</text>
          {step === 0 ? (
            <circle cx={divX - 1} cy="139" r="4.5" fill={RED_WARN} stroke="#FFFFFF" strokeWidth="1.4" />
          ) : (
            renderDotShiftArc(divX - 1, divX + 30, 142, step === 1 ? clamp01(p / 0.4) : 1, BLUE_Q, '1칸!')
          )}

          {/* Dividend 6 + hidden orange 0 brick */}
          <text x={COL_X[1]} y="142" textAnchor="middle" className="font-mono-num font-bold" fontSize="38" fill={isChampion ? '#F8FAFC' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5.2" paintOrder="stroke">6</text>
          {showHidden0Brick && renderZeroBrick(brickCarryX, brickCarryY, isChampion, 0.95, 'orange')}
          {showDivShift && p >= 0.5 && renderDotShiftArc(DOT_12_X, DOT_23_X, 142, dvdShiftT, EMERALD, '0 하나 붙어 60!')}
          {step >= 2 && renderDotShiftArc(DOT_12_X, DOT_23_X, 142, 1, EMERALD, '60')}

          {showQ1 && <text x={COL_X[1]} y="88" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? GOLD_SUM : step === 2 ? BLUE_Q : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">1</text>}
          {showSub1 && renderMinusRow(1, 1, ['4'], SLOT_Y[0].prodY, SLOT_Y[0].lineY, bracketRightX, isChampion ? '#E2E8F0' : BLUE_Q)}
          {showRem2 && <text x={COL_X[1]} y={SLOT_Y[0].remY} textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? '#F8FAFC' : INK} stroke="#FFFFFF" strokeWidth="4.6" paintOrder="stroke">2</text>}
          {showPull0 && <text x={COL_X[2]} y={pull0Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? '#F8FAFC' : ORANGE} stroke="#FFFFFF" strokeWidth="4.6" paintOrder="stroke">0</text>}

          {showQ5 && <text x={COL_X[2]} y="88" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">5</text>}
          {showSub2 && renderMinusRow(1, 2, ['2', '0'], SLOT_Y[1].prodY, SLOT_Y[1].lineY, bracketRightX, isChampion ? '#E2E8F0' : EMERALD)}
          {showRem0 && <text x={COL_X[2]} y={SLOT_Y[1].remY} textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="4.6" paintOrder="stroke">0</text>}

          {renderJollaman(jX, jY, 0, 0.68, 0.68, isChampion, undefined, undefined, jPose, jPose === 'strain')}
        </g>
      );
    }

    // -----------------------------------------------------------------------
    // CASE 4: 8.24 ÷ 0.4 = 20.6 (몫 중간 0 실종 경광등)
    // -----------------------------------------------------------------------
    if (lessonId === 'decdiv62_8_24_d04_trap') {
      const showShift = step >= 1;
      const showQ2 = (step === 1 && p >= 0.22) || step >= 2;
      const showSub1 = (step === 1 && p >= 0.44) || step >= 2;
      const showBring2 = (step === 1 && p >= 0.72) || step >= 2;

      const showWrong26 = step === 2 && p < 0.36;
      const showZeroBrickOnes = (step === 2 && p >= 0.48) || step >= 3;
      const showRoofDot = (step === 2 && p >= 0.64) || step >= 3;
      const showRightQ6 = (step === 2 && p >= 0.78) || step >= 3;
      const showBring4 = (step === 2 && p >= 0.48) || step >= 3;
      const showSub2 = step >= 3;
      const showRem0 = (step === 3 && p >= 0.56) || step >= 4;

      const shakeX = step === 2 && p >= 0.16 && p < 0.34 ? Math.sin(p * 110) * 3.5 : 0;
      const jX = step === 2 && p < 0.88 ? COL_X[2] + 32 : 312;
      const jY =
        step === 2 && p < 0.16
          ? lerp(392, 128, easeOutCubic(p / 0.16))
          : step === 2 && p < 0.44
          ? 128
          : step === 2 && p < 0.74
          ? 128 - Math.sin(((p - 0.44) / 0.3) * Math.PI) * 44
          : step === 2 && p < 0.9
          ? lerp(128, 392, easeInOutCubic((p - 0.74) / 0.16))
          : isChampion
          ? 376 - Math.abs(Math.sin(p * Math.PI * 3)) * 16
          : 392;
      const jPose: JollamanPose =
        step === 2 && p < 0.18
          ? 'panic'
          : step === 2 && p < 0.72
          ? 'strain'
          : step >= 3
          ? 'happy'
          : 'normal';

      return (
        <g>
          {/* Divisor 0.4 -> 4 */}
          <text x={divX - 18} y="142" textAnchor="middle" className="font-mono-num font-bold" fontSize="34" fill={step >= 1 ? '#94A3B8' : isChampion ? GOLD_SUM : INK} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">0</text>
          <text x={divX + 16} y="142" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? GOLD_SUM : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">4</text>
          {step === 0 ? (
            <circle cx={divX - 1} cy="139" r="4.5" fill={RED_WARN} stroke="#FFFFFF" strokeWidth="1.4" />
          ) : (
            renderDotShiftArc(divX - 1, divX + 30, 142, 1, BLUE_Q, '1칸!')
          )}

          {/* Dividend 8.24 -> 82.4 */}
          {['8', '2', '4'].map((d, i) => (
            <text key={`dz-${i}`} x={COL_X[i + 1]} y="142" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? '#F8FAFC' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">{d}</text>
          ))}
          {step === 0 || !showShift ? (
            <circle cx={DOT_12_X} cy="139" r="4.6" fill={RED_WARN} stroke="#FFFFFF" strokeWidth="1.4" />
          ) : (
            renderDotShiftArc(DOT_12_X, DOT_23_X, 142, step === 1 ? clamp01(p / 0.25) : 1, EMERALD, '1칸 → 82.4')
          )}

          {showQ2 && <text x={COL_X[1]} y="88" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? GOLD_SUM : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">2</text>}
          {showSub1 && renderMinusRow(1, 1, ['8'], SLOT_Y[0].prodY, SLOT_Y[0].lineY, bracketRightX, isChampion ? '#E2E8F0' : BLUE_Q)}
          {showBring2 && <text x={COL_X[2]} y={SLOT_Y[0].remY} textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? '#F8FAFC' : RED_WARN} stroke="#FFFFFF" strokeWidth="4.6" paintOrder="stroke">2</text>}

          {showWrong26 && (
            <g transform={`translate(${shakeX}, 0)`}>
              <circle cx={DOT_12_X} cy="86" r="4.8" fill={RED_WARN} stroke="#FFFFFF" strokeWidth="1.6" />
              <text x={COL_X[2]} y="88" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={RED_WARN} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">6</text>
              <g transform="translate(18, 342)">
                <rect x="0" y="0" width="196" height="26" rx="6" fill="#FEE2E2" stroke={RED_WARN} strokeWidth="2.2" />
                <text x="98" y="17" textAnchor="middle" className="font-game" fontSize="11.2" fill={RED_WARN}>
                  2&lt;4 못 나눠! 2.6 ❌ → 0 써!
                </text>
              </g>
            </g>
          )}

          {step === 2 && renderShatterShards(COL_X[2], 78, p, 0.28, 0.56)}
          {step === 2 && renderBonkFist(jX - 8, jY - 8, COL_X[2], 78, p, 0.16, 0.4)}

          {showZeroBrickOnes && renderZeroBrick(COL_X[2], 77, isChampion, 1, 'red')}
          {showRoofDot && (
            <g>
              <line x1={DOT_23_X} y1="90" x2={DOT_23_X} y2="136" stroke={RED_WARN} strokeWidth="1.6" strokeDasharray="3 3" opacity="0.55" />
              <circle cx={DOT_23_X} cy="86" r="5" fill={isChampion ? GOLD_SUM : RED_WARN} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="1.6" />
            </g>
          )}
          {showRightQ6 && <text x={COL_X[3]} y="88" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">6</text>}
          {showBring4 && <text x={COL_X[3]} y={SLOT_Y[0].remY} textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? '#F8FAFC' : EMERALD} stroke="#FFFFFF" strokeWidth="4.6" paintOrder="stroke">4</text>}
          {showSub2 && renderMinusRow(2, 3, ['2', '4'], SLOT_Y[1].prodY, SLOT_Y[1].lineY, bracketRightX, isChampion ? '#E2E8F0' : EMERALD)}
          {showRem0 && <text x={COL_X[3]} y={SLOT_Y[1].remY} textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="4.6" paintOrder="stroke">0</text>}

          {renderJollaman(jX, jY, 0, 0.68, 0.68, isChampion, undefined, undefined, jPose, step === 2 && p < 0.72)}
        </g>
      );
    }

    // -----------------------------------------------------------------------
    // CASE 5: 8.5 ÷ 2.5 = 3 … 1 (나누어 주고 남는 양 · 원래 점 뚝!)
    // -----------------------------------------------------------------------
    if (lessonId === 'decdiv62_8_5_d25') {
      const divShiftT = step === 1 ? clamp01(p / 0.45) : step >= 2 ? 1 : 0;
      const dvdShiftT = step === 1 ? clamp01((p - 0.35) / 0.45) : step >= 2 ? 1 : 0;
      const showQ3 = (step === 2 && p >= 0.22) || step >= 3;
      const showSub1 = (step === 2 && p >= 0.48) || step >= 3;
      const showRem10 = (step === 2 && p >= 0.76) || step >= 3;
      const laserDropT = step === 3 ? clamp01((p - 0.14) / 0.42) : step >= 4 ? 1 : 0;
      const showOrigLaser = (step === 3 && p >= 0.14) || step >= 4;
      const showRemDot = (step === 3 && p >= 0.56) || step >= 4;

      const jX =
        step === 1
          ? lerp(86, DOT_23_X - 10, easeInOutCubic(clamp01(p / 0.78)))
          : step === 2
          ? COL_X[2] + 24
          : step === 3
          ? DOT_12_X + 46
          : 308;
      const jY =
        step === 1 && p < 0.8
          ? 392 - Math.sin((p / 0.8) * Math.PI) * 180
          : step === 2 && p < 0.55
          ? 392 - Math.sin((p / 0.55) * Math.PI) * 150
          : step === 3 && p < 0.6
          ? 392 - Math.sin((p / 0.6) * Math.PI) * 195
          : isChampion
          ? 376 - Math.abs(Math.sin(p * Math.PI * 3)) * 16
          : 392;
      const jPose: JollamanPose = step === 1 || (step === 3 && p < 0.52) ? 'strain' : step >= 3 && p >= 0.56 ? 'happy' : 'normal';

      return (
        <g>
          {/* Divisor 2.5 -> 25 */}
          <text x={divX - 18} y="142" textAnchor="middle" className="font-mono-num font-bold" fontSize="34" fill={isChampion ? GOLD_SUM : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="4.8" paintOrder="stroke">2</text>
          <text x={divX + 16} y="142" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? GOLD_SUM : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">5</text>
          {step === 0 ? (
            <circle cx={divX - 1} cy="139" r="4.5" fill={RED_WARN} stroke="#FFFFFF" strokeWidth="1.4" />
          ) : (
            renderDotShiftArc(divX - 1, divX + 30, 142, divShiftT, BLUE_Q, '1칸!')
          )}

          {/* Dividend 8.5 -> 85 */}
          <text x={COL_X[1]} y="142" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? '#F8FAFC' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">8</text>
          <text x={COL_X[2]} y="142" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? '#F8FAFC' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">5</text>
          {step === 0 ? (
            <circle cx={DOT_12_X} cy="139" r="4.6" fill={RED_WARN} stroke="#FFFFFF" strokeWidth="1.4" />
          ) : (
            renderDotShiftArc(DOT_12_X, DOT_23_X, 142, dvdShiftT, EMERALD, '몫용 이동 1칸!')
          )}

          {showQ3 && (
            <g>
              <text x={COL_X[2]} y="88" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">3</text>
              <text x={COL_X[2] + 24} y="86" textAnchor="start" className="font-game" fontSize="13" fill={isChampion ? GOLD_SUM : EMERALD} stroke="#FFFFFF" strokeWidth="3" paintOrder="stroke">
                (도막)
              </text>
            </g>
          )}
          {showSub1 && renderMinusRow(1, 2, ['7', '5'], SLOT_Y[0].prodY, SLOT_Y[0].lineY, bracketRightX, isChampion ? '#E2E8F0' : BLUE_Q)}
          {showRem10 && (
            <g>
              <text x={COL_X[1]} y={SLOT_Y[0].remY} textAnchor="middle" className="font-mono-num font-bold" fontSize="34" fill={isChampion ? GOLD_SUM : RED_WARN} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="4.6" paintOrder="stroke">1</text>
              <text x={COL_X[2]} y={SLOT_Y[0].remY} textAnchor="middle" className="font-mono-num font-bold" fontSize="34" fill={isChampion ? GOLD_SUM : RED_WARN} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="4.6" paintOrder="stroke">0</text>
            </g>
          )}

          {/* Original decimal dot straight drop laser */}
          {showOrigLaser && (
            <g>
              <circle cx={DOT_12_X} cy="139" r="6" fill={RED_WARN} stroke="#FFFFFF" strokeWidth="2" />
              <line
                x1={DOT_12_X}
                y1="142"
                x2={DOT_12_X}
                y2={lerp(142, SLOT_Y[0].remY + 2, laserDropT)}
                stroke={RED_WARN}
                strokeWidth="3"
                strokeDasharray="5 4"
              />
              {showRemDot && (
                <g>
                  <circle cx={DOT_12_X} cy={SLOT_Y[0].remY - 3} r="5.5" fill={RED_WARN} stroke="#FFFFFF" strokeWidth="1.8" />
                  <rect x={COL_X[1] - 40} y={SLOT_Y[0].remY + 14} width="194" height="28" rx="6" fill="#FEE2E2" stroke={RED_WARN} strokeWidth="2" />
                  <text x={COL_X[1] + 57} y={SLOT_Y[0].remY + 32} textAnchor="middle" className="font-game" fontSize="11.5" fill={RED_WARN}>
                    원래 점 뚝! → 1.0m = 1m!
                  </text>
                </g>
              )}
            </g>
          )}

          {renderJollaman(jX, jY, 0, 0.68, 0.68, isChampion, undefined, undefined, jPose, jPose === 'strain')}
        </g>
      );
    }

    // -----------------------------------------------------------------------
    // CASE 6: 4.7 ÷ 0.8 = 5 … 0.7 (전국 오답 1위 나머지 원래 소수점!)
    // -----------------------------------------------------------------------
    if (lessonId === 'decdiv62_4_7_d08_trap') {
      const showShift = step >= 1;
      const showWrongRem7 = step === 1 || (step === 2 && p < 0.36);
      const laserDropT = step === 2 && p >= 0.44 ? clamp01((p - 0.44) / 0.36) : step >= 3 ? 1 : 0;
      const showOrigLaser = (step === 2 && p >= 0.44) || step >= 3;
      const showFixedZeroPointSeven = (step === 2 && p >= 0.72) || step >= 3;
      const shakeX = step === 2 && p >= 0.16 && p < 0.34 ? Math.sin(p * 110) * 3.5 : 0;
      const bonkTargetX = COL_X[2] + 50;
      const bonkTargetY = SLOT_Y[0].remY - 12;

      const jX = step === 2 && p < 0.5 ? COL_X[2] + 34 : 308;
      const jY =
        step === 2 && p < 0.16
          ? lerp(392, SLOT_Y[0].remY + 8, easeOutCubic(p / 0.16))
          : step === 2 && p < 0.38
          ? SLOT_Y[0].remY + 8
          : step === 2 && p < 0.5
          ? lerp(SLOT_Y[0].remY + 8, 392, easeInOutCubic((p - 0.38) / 0.12))
          : isChampion
          ? 376 - Math.abs(Math.sin(p * Math.PI * 3)) * 16
          : 392;
      const jPose: JollamanPose =
        step === 1 || (step === 2 && p < 0.18)
          ? 'panic'
          : step === 2 && p < 0.42
          ? 'strain'
          : step >= 3
          ? 'happy'
          : 'normal';

      return (
        <g>
          {/* Divisor 0.8 -> 8 */}
          <text x={divX - 18} y="142" textAnchor="middle" className="font-mono-num font-bold" fontSize="34" fill={step >= 1 ? '#94A3B8' : isChampion ? GOLD_SUM : INK} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">0</text>
          <text x={divX + 16} y="142" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? GOLD_SUM : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">8</text>
          {step === 0 ? (
            <circle cx={divX - 1} cy="139" r="4.5" fill={RED_WARN} stroke="#FFFFFF" strokeWidth="1.4" />
          ) : (
            renderDotShiftArc(divX - 1, divX + 30, 142, 1, BLUE_Q, '1칸!')
          )}

          {/* Dividend 4.7 -> 47 */}
          <text x={COL_X[1]} y="142" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? '#F8FAFC' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">4</text>
          <text x={COL_X[2]} y="142" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? '#F8FAFC' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">7</text>
          {step === 0 || !showShift ? (
            <circle cx={DOT_12_X} cy="139" r="4.6" fill={RED_WARN} stroke="#FFFFFF" strokeWidth="1.4" />
          ) : (
            renderDotShiftArc(DOT_12_X, DOT_23_X, 142, step === 1 ? clamp01(p / 0.25) : 1, EMERALD, '몫용 1칸')
          )}

          {step >= 1 && (
            <g>
              <text x={COL_X[2]} y="88" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">5</text>
              {renderMinusRow(1, 2, ['4', '0'], SLOT_Y[0].prodY, SLOT_Y[0].lineY, bracketRightX, isChampion ? '#E2E8F0' : BLUE_Q)}
              <text x={COL_X[2]} y={SLOT_Y[0].remY} textAnchor="middle" className="font-mono-num font-bold" fontSize="34" fill={isChampion ? GOLD_SUM : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="4.6" paintOrder="stroke">7</text>
            </g>
          )}

          {showWrongRem7 && (
            <g transform={`translate(${shakeX}, 0)`}>
              <g transform={`translate(${COL_X[2] + 34}, ${SLOT_Y[0].remY - 12})`}>
                <rect x="-12" y="-12" width="84" height="24" rx="5" fill="#FEE2E2" stroke={RED_WARN} strokeWidth="2" />
                <text x="30" y="4" textAnchor="middle" className="font-game" fontSize="11.5" fill={RED_WARN}>
                  나머지 7 ❌!
                </text>
              </g>
              <g transform="translate(18, 342)">
                <rect x="0" y="0" width="200" height="26" rx="6" fill="#FEE2E2" stroke={RED_WARN} strokeWidth="2.2" />
                <text x="100" y="17" textAnchor="middle" className="font-game" fontSize="11" fill={RED_WARN}>
                  4.7보다 큰 나머지 7이 말이 돼?!
                </text>
              </g>
            </g>
          )}

          {step === 2 && renderShatterShards(bonkTargetX, bonkTargetY, p, 0.28, 0.56)}
          {step === 2 && renderBonkFist(jX - 8, jY - 10, bonkTargetX, bonkTargetY, p, 0.16, 0.4)}

          {showOrigLaser && (
            <g>
              <circle cx={DOT_12_X} cy="139" r="6" fill={RED_WARN} stroke="#FFFFFF" strokeWidth="2" />
              <line
                x1={DOT_12_X}
                y1="142"
                x2={DOT_12_X}
                y2={lerp(142, SLOT_Y[0].remY + 2, laserDropT)}
                stroke={RED_WARN}
                strokeWidth="3.2"
                strokeDasharray="5 4"
              />
            </g>
          )}

          {showFixedZeroPointSeven && (
            <g>
              {renderZeroBrick(COL_X[1], SLOT_Y[0].remY - 10, isChampion, 0.96, 'orange')}
              <circle cx={DOT_12_X} cy={SLOT_Y[0].remY - 3} r="5.6" fill={RED_WARN} stroke="#FFFFFF" strokeWidth="1.8" />
              <rect x={COL_X[1] - 28} y={SLOT_Y[0].remY + 16} width="194" height="28" rx="6" fill="#ECFDF5" stroke={EMERALD} strokeWidth="2.2" />
              <text x={COL_X[1] + 69} y={SLOT_Y[0].remY + 34} textAnchor="middle" className="font-game" fontSize="11.5" fill={EMERALD}>
                원래 점 뚝! 진짜 나머지 0.7 ⭕
              </text>
            </g>
          )}

          {renderJollaman(jX, jY, 0, 0.68, 0.68, isChampion, undefined, undefined, jPose, step === 2 && p < 0.4)}
        </g>
      );
    }

    // -----------------------------------------------------------------------
    // CASE 7: 5 ÷ 0.7 ≈ 7.1 (안 나눠 떨어지는 몫 반올림)
    // -----------------------------------------------------------------------
    const carry50T = step === 1 ? easeOutCubic(clamp01(p / 0.28)) : 1;
    const showZeroBrick50 = (step === 1 && p >= 0.06) || step >= 2;
    const brick50X = step === 1 && p < 0.28 ? lerp(304, COL_X[2], carry50T) : COL_X[2];
    const brick50Y = step === 1 && p < 0.28 ? lerp(374, 131, carry50T) - Math.sin(carry50T * Math.PI) * 30 : 131;

    const showRoofDot = (step === 1 && p >= 0.42) || step >= 2;
    const showQ7 = (step === 1 && p >= 0.54) || step >= 2;
    const showSub1 = (step === 1 && p >= 0.7) || step >= 2;
    const showRem1 = (step === 1 && p >= 0.85) || step >= 2;

    const showZeroBrickHun = step >= 2;
    const pull0T = step === 2 ? clamp01((p - 0.14) / 0.26) : step >= 3 ? 1 : 0;
    const showPull0 = (step === 2 && p >= 0.14) || step >= 3;
    const pull0Y = step === 2 && p < 0.4 ? lerp(142, SLOT_Y[0].remY, easeInOutCubic(pull0T)) : SLOT_Y[0].remY;
    const showQ1 = (step === 2 && p >= 0.52) || step >= 3;
    const showSub2 = (step === 2 && p >= 0.68) || step >= 3;
    const showRem3 = (step === 2 && p >= 0.84) || step >= 3;

    const showNext4 = step >= 3;
    const showRoundCut = (step === 3 && p >= 0.48) || step >= 4;

    const jX =
      step === 1
        ? brick50X + 18
        : step === 2 && p < 0.52
        ? COL_X[3]
        : step === 3 && p < 0.72
        ? COL_X[3] + 28
        : 314;
    const jY =
      step === 1 && p < 0.28
        ? lerp(392, 146, carry50T) - Math.sin(carry50T * Math.PI) * 30
        : step === 1 && p < 0.56
        ? lerp(146, 392, easeInOutCubic((p - 0.28) / 0.28))
        : step === 2 && p < 0.14
        ? lerp(392, 136, easeOutCubic(p / 0.14))
        : step === 2 && p < 0.4
        ? pull0Y - 8
        : step === 2 && p < 0.54
        ? lerp(SLOT_Y[0].remY - 8, 392, easeInOutCubic((p - 0.4) / 0.14))
        : step === 3 && p < 0.68
        ? 392 - Math.sin((p / 0.68) * Math.PI) * 235
        : isChampion
        ? 376 - Math.abs(Math.sin(p * Math.PI * 3)) * 16
        : 392;
    const jPose: JollamanPose =
      (step === 1 && p < 0.35) || (step === 2 && p < 0.44)
        ? 'strain'
        : step === 3 && p >= 0.48
        ? 'happy'
        : 'normal';

    return (
      <g>
        {/* Divisor 0.7 -> 7 */}
        <text x={divX - 18} y="142" textAnchor="middle" className="font-mono-num font-bold" fontSize="34" fill={step >= 1 ? '#94A3B8' : isChampion ? GOLD_SUM : INK} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">0</text>
        <text x={divX + 16} y="142" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? GOLD_SUM : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">7</text>
        {step === 0 ? (
          <circle cx={divX - 1} cy="139" r="4.5" fill={RED_WARN} stroke="#FFFFFF" strokeWidth="1.4" />
        ) : (
          renderDotShiftArc(divX - 1, divX + 30, 142, 1, BLUE_Q, '1칸!')
        )}

        {/* Dividend 5 -> 50. */}
        <text x={COL_X[1]} y="142" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? '#F8FAFC' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">5</text>
        {showZeroBrick50 && renderZeroBrick(brick50X, brick50Y, isChampion, 0.92, 'orange')}
        {showZeroBrickHun && renderZeroBrick(COL_X[3], 131, isChampion, 0.9, 'orange')}
        {step >= 1 && renderDotShiftArc(DOT_12_X, DOT_23_X, 142, step === 1 ? clamp01(p / 0.35) : 1, EMERALD, '0 붙어 50')}

        {showRoofDot && (
          <g>
            <line x1={DOT_23_X} y1="90" x2={DOT_23_X} y2="136" stroke={RED_WARN} strokeWidth="1.6" strokeDasharray="3 3" opacity="0.55" />
            <circle cx={DOT_23_X} cy="86" r="5" fill={isChampion ? GOLD_SUM : RED_WARN} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="1.6" />
          </g>
        )}

        {showQ7 && <text x={COL_X[2]} y="88" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? GOLD_SUM : step === 1 ? BLUE_Q : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">7</text>}
        {showSub1 && renderMinusRow(1, 2, ['4', '9'], SLOT_Y[0].prodY, SLOT_Y[0].lineY, bracketRightX, isChampion ? '#E2E8F0' : BLUE_Q)}
        {showRem1 && <text x={COL_X[2]} y={SLOT_Y[0].remY} textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? '#F8FAFC' : INK} stroke="#FFFFFF" strokeWidth="4.6" paintOrder="stroke">1</text>}

        {showPull0 && <text x={COL_X[3]} y={pull0Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? '#F8FAFC' : ORANGE} stroke="#FFFFFF" strokeWidth="4.6" paintOrder="stroke">0</text>}
        {showQ1 && <text x={COL_X[3]} y="88" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">1</text>}
        {showSub2 && renderMinusRow(2, 3, ['7'], SLOT_Y[1].prodY, SLOT_Y[1].lineY, bracketRightX, isChampion ? '#E2E8F0' : EMERALD)}
        {showRem3 && <text x={COL_X[3]} y={SLOT_Y[1].remY} textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? '#F8FAFC' : INK} stroke="#FFFFFF" strokeWidth="4.6" paintOrder="stroke">3</text>}

        {showNext4 && (
          <g>
            <text x={COL_X[3] + 34} y="88" textAnchor="middle" className="font-mono-num font-bold" fontSize="28" fill={RED_WARN} stroke="#FFFFFF" strokeWidth="4" paintOrder="stroke">4</text>
            <circle cx={COL_X[3] + 34} cy="78" r="17" fill="none" stroke={RED_WARN} strokeWidth="2.4" strokeDasharray="4 2" />
            {showRoundCut && (
              <g>
                <line x1={COL_X[3] + 22} y1="92" x2={COL_X[3] + 46} y2="64" stroke={RED_WARN} strokeWidth="2.8" strokeLinecap="round" />
                <g transform="translate(18, 320)">
                  <rect x="0" y="0" width="212" height="26" rx="6" fill="#ECFDF5" stroke={EMERALD} strokeWidth="2.2" />
                  <text x="106" y="17" textAnchor="middle" className="font-game" fontSize="11.2" fill={EMERALD}>
                    둘째 자리 4 → 버림! 약 7.1 ⭕
                  </text>
                </g>
              </g>
            )}
          </g>
        )}

        {renderJollaman(jX, jY, 0, 0.68, 0.68, isChampion, undefined, undefined, jPose, jPose === 'strain')}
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
            aria-label={`${config.problemLabel} 3:4 제이맨 6-2 소수의 나눗셈 쇼츠`}
          >
            <defs>
              <linearGradient id="jdecdiv62-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="72%" stopColor="#BAE6FD" />
                <stop offset="100%" stopColor="#E0F2FE" />
              </linearGradient>
              <linearGradient id="jdecdiv62-night" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0F172A" />
                <stop offset="100%" stopColor="#1E293B" />
              </linearGradient>
            </defs>

            <rect x="0" y="0" width="360" height="480" fill={isChampion ? 'url(#jdecdiv62-night)' : 'url(#jdecdiv62-sky)'} />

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

            {/* Subtle Alignment Guide Rails */}
            {COL_X.map((cx, idx) => (
              <line
                key={`dd62-rail-${idx}`}
                x1={cx}
                y1="48"
                x2={cx}
                y2="410"
                stroke={isChampion ? 'rgba(250,204,21,0.14)' : 'rgba(255,255,255,0.48)'}
                strokeWidth="1.3"
                strokeDasharray="4 4"
              />
            ))}

            {/* Division Bracket ')' & Roof */}
            <path
              d={`M ${bracketLeftX - 8} 150 Q ${bracketLeftX + 12} 126 ${bracketLeftX + 2} 102 L ${bracketRightX} 102`}
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <path
              d={`M ${bracketLeftX - 8} 150 Q ${bracketLeftX + 12} 126 ${bracketLeftX + 2} 102 L ${bracketRightX} 102`}
              fill="none"
              stroke={isChampion ? GOLD_SUM : INK}
              strokeWidth="3.6"
              strokeLinecap="round"
            />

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

            <g transform={showRedSirenNow ? `translate(${stageShake(p, 0.36, 7).x}, ${stageShake(p, 0.36, 7).y})` : undefined}>
              {renderLessonStage()}
            </g>

            {/* Gold Verification Badge on Champion Step */}
            {isChampion && p >= 0.2 && (
              <g transform={`translate(18, ${goldBannerY})`} opacity={clamp01((p - 0.2) / 0.25)}>
                <rect x="0" y="0" width="248" height="36" rx="8" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2.6" />
                <text x="124" y="23" textAnchor="middle" className="font-game" fontSize="13" fill="#92400E">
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
                fontSize={activeMeta.tipBar.length > 34 ? '10.1' : activeMeta.tipBar.length > 29 ? '10.4' : '10.8'}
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
