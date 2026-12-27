import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Gauge,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { cartoonAudio } from '../utils/cartoonAudioEngine';
import { DecMulLessonId, getDecMulLessonConfig } from '../data/decMulLessonConfigs';
import { ShortsCompactControlBar } from './ShortsCompactControlBar';

interface DecMulShortsPlayerProps {
  lessonId: DecMulLessonId;
  onClose: () => void;
  closeLabel?: string;
  isModal?: boolean;
}

interface LessonStepMeta {
  step: number;
  tipBar: string;
}

const INK = '#141B29';
const BLUE_1F = '#2563EB';
const RED_2F = '#DC2626';
const EMERALD = '#059669';
const ORANGE = '#EA580C';
const GOLD_SUM = '#FACC15';

// 5-column right-aligned rail X positions (from leftmost col 0 to rightmost col 4)
const COL_X = [68, 120, 172, 224, 276] as const;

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
          key={`ib-${i}`}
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
            key={`cs-${i}`}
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

type DecJollaPose = 'normal' | 'panic' | 'strain' | 'happy' | 'champion';

function renderJollaman(
  x: number,
  y: number,
  rotate: number,
  scaleX: number,
  scaleY: number,
  isChampion: boolean,
  armsUp: boolean,
  opts?: {
    pose?: DecJollaPose;
    hideLeftArm?: boolean;
    hideRightArm?: boolean;
    armLeftXY?: [number, number];
    armRightXY?: [number, number];
    sweat?: boolean;
    carryNode?: React.ReactNode;
    bonkHammer?: { swing: number };
  }
) {
  const pose: DecJollaPose = isChampion ? 'champion' : (opts?.pose ?? 'normal');
  const armLX = opts?.armLeftXY?.[0] ?? (armsUp ? -18 : isChampion ? -16 : -14);
  const armLY = opts?.armLeftXY?.[1] ?? (armsUp ? 4 : isChampion ? 10 : 28);
  const armRX = opts?.armRightXY?.[0] ?? (armsUp ? 18 : isChampion ? 18 : 15);
  const armRY = opts?.armRightXY?.[1] ?? (armsUp ? 4 : isChampion ? 4 : 15);
  const showSweat = opts?.sweat || pose === 'panic' || pose === 'strain';

  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scaleX}, ${scaleY})`}>
      {isChampion && (
        <path d="M -14 22 Q 0 13 14 22 L 20 38 L -20 38 Z" fill="#EF4444" stroke={INK} strokeWidth="2" />
      )}
      {!isChampion && (
        <path d="M -13 -5 L -22 -9 M -13 -3 L -21 -1" stroke="#7C3AED" strokeWidth="2.8" strokeLinecap="round" />
      )}
      <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="2.8" />
      <path
        d="M 0 -14 C -2 -23, 8 -23, 5 -14"
        fill="none"
        stroke={isChampion ? GOLD_SUM : INK}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {!isChampion && <rect x="-13" y="-6.5" width="26" height="4.2" rx="1" fill="#7C3AED" />}
      {showSweat && !isChampion && (
        <path d="M 15 -10 Q 19 -5 16 0 Q 13 -1 15 -10 Z" fill="#38BDF8" stroke={INK} strokeWidth="1.2" />
      )}
      {pose === 'champion' ? (
        <>
          <rect x="-10" y="-4" width="8.5" height="5" rx="1.2" fill={INK} />
          <rect x="1.5" y="-4" width="8.5" height="5" rx="1.2" fill={INK} />
          <line x1="-1.5" y1="-1.5" x2="1.5" y2="-1.5" stroke={INK} strokeWidth="1.6" />
          <path d="M -5 5 Q 0 10 5 5" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        </>
      ) : pose === 'panic' ? (
        <>
          <circle cx="-4.8" cy="-1.5" r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
          <circle cx="-4.8" cy="-1.5" r="1" fill={INK} />
          <circle cx="4.8" cy="-1.5" r="2.8" fill="#FFFFFF" stroke={INK} strokeWidth="1.6" />
          <circle cx="4.8" cy="-1.5" r="1" fill={INK} />
          <ellipse cx="0" cy="6.4" rx="3.2" ry="3.8" fill="#EF4444" stroke={INK} strokeWidth="1.4" />
        </>
      ) : pose === 'strain' ? (
        <>
          <polyline points="-8,-4 -3,-1 -8,2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <polyline points="8,-4 3,-1 8,2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M -4 6.5 Q 0 3.5 4 6.5" fill="none" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
        </>
      ) : pose === 'happy' ? (
        <>
          <path d="M -7.5 -2 Q -4.8 -5.5 -2 -2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M 2 -2 Q 4.8 -5.5 7.5 -2" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <path d="M -5 4.5 Q 0 10 5 4.5 Z" fill="#EF4444" stroke={INK} strokeWidth="1.4" />
        </>
      ) : (
        <>
          <circle cx="-4.5" cy="0" r="1.9" fill={INK} />
          <circle cx="4.5" cy="0" r="1.9" fill={INK} />
          <path d="M -4 5.5 Q 0 9 4 5.5" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}
      <line x1="0" y1="14" x2="0" y2="38" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="4" strokeLinecap="round" />
      {!opts?.hideLeftArm && (
        <>
          <line x1="0" y1="21" x2={armLX} y2={armLY} stroke={isChampion ? GOLD_SUM : INK} strokeWidth="3" strokeLinecap="round" />
          <circle cx={armLX} cy={armLY} r="3.2" fill="#FFFFFF" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="1.6" />
        </>
      )}
      {!opts?.hideRightArm && (
        <>
          <line x1="0" y1="21" x2={armRX} y2={armRY} stroke={isChampion ? GOLD_SUM : INK} strokeWidth="3" strokeLinecap="round" />
          <circle cx={armRX} cy={armRY} r="3.2" fill="#FFFFFF" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="1.6" />
        </>
      )}
      <line x1="0" y1="38" x2="-9" y2="56" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="3.5" strokeLinecap="round" />
      <line x1="0" y1="38" x2="9" y2="56" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="3.5" strokeLinecap="round" />
      <ellipse cx="-11" cy="58" rx="6" ry="3.2" fill="#7C3AED" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="1.4" />
      <ellipse cx="11" cy="58" rx="6" ry="3.2" fill="#7C3AED" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="1.4" />
      {opts?.bonkHammer && (
        <g transform={`translate(${armLX}, ${armLY}) rotate(${lerp(28, -98, opts.bonkHammer.swing)})`}>
          <line x1="0" y1="0" x2="0" y2="-26" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
          <rect x="-12" y="-38" width="24" height="14" rx="4" fill="#EF4444" stroke={INK} strokeWidth="2.2" />
          <rect x="-12" y="-38" width="5" height="14" rx="2" fill={GOLD_SUM} />
          <rect x="7" y="-38" width="5" height="14" rx="2" fill={GOLD_SUM} />
        </g>
      )}
      {opts?.carryNode && (
        <g transform={`translate(${(armLX + armRX) / 2}, ${Math.min(armLY, armRY) - 16})`}>
          {opts.carryNode}
        </g>
      )}
    </g>
  );
}

function renderBonkFist(
  originX: number,
  originY: number,
  tx: number,
  ty: number,
  p: number,
  startP: number,
  endP: number
) {
  if (p < startP || p > endP) return null;
  const localT = clamp01((p - startP) / (endP - startP));
  const ext = Math.sin(localT * Math.PI);
  const fistX = lerp(originX, tx, ext);
  const fistY = lerp(originY, ty, ext);
  const hitImpact = localT >= 0.35 && localT <= 0.72;
  return (
    <g>
      <line x1={originX} y1={originY} x2={fistX} y2={fistY} stroke={INK} strokeWidth="3.6" strokeLinecap="round" />
      <circle cx={fistX} cy={fistY} r={hitImpact ? 10.5 : 8} fill="#FACC15" stroke={INK} strokeWidth="2.4" />
      {hitImpact && (
        <g transform={`translate(${tx}, ${ty - 20})`}>
          <polygon points="-14,-4 -4,-6 0,-16 4,-6 14,-4 6,3 9,13 0,7 -9,13 -6,3" fill="#EF4444" stroke="#FFFFFF" strokeWidth="1.5" />
          <text x="0" y="-17" textAnchor="middle" className="font-game" fontSize="13" fill="#DC2626" stroke="#FFFFFF" strokeWidth="3.5" paintOrder="stroke">
            꿀밤!
          </text>
        </g>
      )}
    </g>
  );
}

function renderSlashCarry(
  cx: number,
  cy: number,
  digit: number,
  used: boolean,
  slashT: number,
  isSecondFloor = false
) {
  const fill = isSecondFloor ? '#FEE2E2' : '#DBEAFE';
  const stroke = isSecondFloor ? RED_2F : BLUE_1F;
  const textCol = isSecondFloor ? '#991B1B' : '#1E40AF';
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      <circle cx="0" cy="0" r="13" fill={used ? '#F1F5F9' : fill} stroke={used ? '#94A3B8' : stroke} strokeWidth="2.4" />
      <text x="0" y="5.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="16" fill={used ? '#94A3B8' : textCol}>
        {digit}
      </text>
      {used && (
        <line
          x1="-10"
          y1="10"
          x2={lerp(-10, 10, slashT)}
          y2={lerp(10, -10, slashT)}
          stroke={RED_2F}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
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
          key={`sh-${i}`}
          points="-6,-4 5,-6 7,4 -4,6"
          fill={RED_2F}
          stroke="#FFFFFF"
          strokeWidth="1.2"
          opacity={clamp01(1 - t * 1.1)}
          transform={`translate(${cx + o.vx * t}, ${cy + o.vy * t + 72 * t * t}) rotate(${o.rot * t})`}
        />
      ))}
    </g>
  );
}

function renderDecimalHopArcs(
  rightColIdx: number,
  hopCount: number,
  progress: number,
  yBase: number,
  isChampion: boolean
) {
  const arcs: React.ReactNode[] = [];
  for (let i = 0; i < hopCount; i++) {
    const startX = COL_X[rightColIdx - i] + 22;
    const endX = COL_X[rightColIdx - i] - 26;
    const midX = (startX + endX) / 2;
    const localT = clamp01((progress - i * (1 / hopCount)) * hopCount);
    if (localT <= 0) continue;
    arcs.push(
      <g key={`hop-${i}`} opacity={localT}>
        <path
          d={`M ${startX} ${yBase} Q ${midX} ${yBase + 28} ${endX} ${yBase}`}
          fill="none"
          stroke={isChampion ? GOLD_SUM : RED_2F}
          strokeWidth="2.8"
          strokeDasharray="4 3"
          strokeLinecap="round"
        />
        <text
          x={midX}
          y={yBase + 27}
          textAnchor="middle"
          className="font-game"
          fontSize="10"
          fill={isChampion ? GOLD_SUM : ORANGE}
        >
          {i + 1}칸
        </text>
      </g>
    );
  }
  return <g>{arcs}</g>;
}

export const DecMulShortsPlayer: React.FC<DecMulShortsPlayerProps> = ({
  lessonId,
  onClose,
  closeLabel = '목록',
  isModal = false,
}) => {
  const config = getDecMulLessonConfig(lessonId);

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
      case 'decmul_04_x_3':
        return [
          { step: 0, tipBar: '0단계 · 0.4×3, 자연수처럼 먼저 곱해요!' },
          { step: 1, tipBar: '1단계 · 4×3 = 12 먼저 아래로 쿵!' },
          { step: 2, tipBar: '2단계 · 소수 1칸 → 왼쪽 1칸 점 콕!' },
          { step: 3, tipBar: '3단계 · 정답 1.2 완성! (0.1×12)' },
        ];
      case 'decmul_24_x_3':
        return [
          { step: 0, tipBar: '0단계 · 2.4×3, 세로셈 2단계 도전!' },
          { step: 1, tipBar: '1단계 · 4×3=12! 올림 1, 아래 2!' },
          { step: 2, tipBar: '2단계 · 3×2=6 내려오고 올림 대기!' },
          { step: 3, tipBar: '3단계 · 꿀밤! 6+1=7 → 72 완성!' },
          { step: 4, tipBar: '4단계 · 왼쪽 1칸 점 콕 → 7.2!' },
        ];
      case 'decmul_align_trap':
        return [
          { step: 0, tipBar: '0단계 · 2.5×3, 줄맞춤 주의!' },
          { step: 1, tipBar: '1단계 · 앗! 소수점 맞춰 쓰면 ❌!' },
          { step: 2, tipBar: '2단계 · 삐용! 맨 오른쪽 끝맞춤 ⭕!' },
          { step: 3, tipBar: '3단계 · 25×3 = 75 먼저 계산!' },
          { step: 4, tipBar: '4단계 · 왼쪽 1칸 점 콕 → 7.5!' },
        ];
      case 'decmul_6_x_05':
        return [
          { step: 0, tipBar: '0단계 · 6×0.5, 오른쪽 끝맞춤!' },
          { step: 1, tipBar: '1단계 · 6×5 = 30 아래로 쿵!' },
          { step: 2, tipBar: '2단계 · 왼쪽 1칸 점 콕 → 3.0!' },
          { step: 3, tipBar: '3단계 · 끝자리 0 싹뚝 → 정답 3!' },
        ];
      case 'decmul_24_x_13':
        return [
          { step: 0, tipBar: '0단계 · 2.4×1.3, 2층 세로셈!' },
          { step: 1, tipBar: '1단계 · 1층 24×3 = 72 파란색!' },
          { step: 2, tipBar: '2단계 · 2층 전 일의 자리 0 벽돌!' },
          { step: 3, tipBar: '3단계 · 2층 24×10 = 240 완성!' },
          { step: 4, tipBar: '4단계 · 72+240 = 312 합체!' },
          { step: 5, tipBar: '5단계 · 1+1=2칸 점 콕 → 3.12!' },
        ];
      case 'decmul_12_x_004':
        return [
          { step: 0, tipBar: '0단계 · 1.2×0.04, 총 3칸 기억!' },
          { step: 1, tipBar: '1단계 · 12×4 = 48 먼저 계산!' },
          { step: 2, tipBar: '2단계 · 3칸 점프! 한 칸이 비었네!' },
          { step: 3, tipBar: '3단계 · 빈자리 0 벽돌 → 0.048!' },
          { step: 4, tipBar: '4단계 · 3칸 점프 성공! 0.048!' },
        ];
      case 'decmul_leading_zero_trap':
        return [
          { step: 0, tipBar: '0단계 · 0.2×0.3, 0 채우기 주의!' },
          { step: 1, tipBar: '1단계 · 1칸만 옮겨 0.6 쓰면 ❌!' },
          { step: 2, tipBar: '2단계 · 삐용! 2칸 이동! 0.6 격파!' },
          { step: 3, tipBar: '3단계 · 빈자리 0 벽돌 → 0.06 ⭕!' },
          { step: 4, tipBar: '4단계 · 자리 부족엔 앞 0! 0.06!' },
        ];
      case 'decmul_trailing_zero_trap':
      default:
        return [
          { step: 0, tipBar: '0단계 · 2.5×0.4, 끝 0 순서 주의!' },
          { step: 1, tipBar: '1단계 · 25×4 = 100 먼저 계산!' },
          { step: 2, tipBar: '2단계 · 0 먼저 지워 0.01 ❌!' },
          { step: 3, tipBar: '3단계 · 삐용! 먼저 2칸 점 → 1.00!' },
          { step: 4, tipBar: '4단계 · 끝 00 싹뚝 → 정답 1!' },
        ];
    }
  }, [lessonId]);

  const maxStep = stepsMeta.length - 1;
  const activeMeta = stepsMeta[step] ?? stepsMeta[0];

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

    const isFinalStep = step === maxStep;
    const baseMs = step === 0 ? 1300 : isFinalStep ? 3600 : 3100;
    const durationMs = slowMode ? baseMs * 1.8 : baseMs;
    const holdMs = step === 0 ? 220 : isFinalStep ? (slowMode ? 1400 : 800) : slowMode ? 850 : 420;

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

    const isTrapStep =
      (lessonId === 'decmul_align_trap' && step === 2) ||
      (lessonId === 'decmul_leading_zero_trap' && step === 2) ||
      (lessonId === 'decmul_trailing_zero_trap' && step === 3);

    const isWarnStep =
      (lessonId === 'decmul_align_trap' && step === 1) ||
      (lessonId === 'decmul_leading_zero_trap' && step === 1) ||
      (lessonId === 'decmul_trailing_zero_trap' && step === 2);

    const tick = (now: number) => {
      if (startTime === null) startTime = now;
      const elapsed = startOffsetMs + (now - startTime);
      const prog = clamp01(elapsed / durationMs);
      animProgressRef.current = prog;
      setAnimProgress(prog);

      if (soundEnabled) {
        if (step === 0) {
          if (prog >= 0.03) fireOnce('dm_idle', 'boing', 0.03);
        } else if (isTrapStep) {
          if (prog >= 0.03) fireOnce('dm_siren', 'siren', 0.03);
          if (prog >= 0.14) fireOnce('dm_bonk', 'bonk', 0.14);
          if (prog >= 0.24) fireOnce('dm_shat', 'shatter', 0.24);
          if (prog >= 0.52) fireOnce('dm_whoosh', 'whoosh', 0.52);
          if (prog >= 0.72) fireOnce('dm_fix', 'ding', 0.72);
        } else if (isWarnStep) {
          if (prog >= 0.08) fireOnce('dm_wpop', 'pop', 0.08);
          if (prog >= 0.6) fireOnce('dm_woops', 'boing', 0.6);
        } else {
          if (prog >= 0.04) fireOnce(`dm_j_${step}`, 'jump', 0.04);
          if (prog >= 0.2) fireOnce(`dm_b_${step}`, 'bonk', 0.2);
          if (prog >= 0.42) fireOnce(`dm_p_${step}`, 'pop', 0.42);
          if (prog >= 0.64) fireOnce(`dm_w_${step}`, 'whoosh', 0.64);
          if (prog >= 0.76) fireOnce(`dm_d_${step}`, 'ding', 0.76);
          if (isFinalStep && prog >= 0.75) fireOnce('dm_win', 'fanfare', 0.75);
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
  }, [step, isPlaying, slowMode, soundEnabled, lessonId, maxStep]);

  const showRedSirenNow =
    ((lessonId === 'decmul_align_trap' && step === 2) ||
      (lessonId === 'decmul_leading_zero_trap' && step === 2) ||
      (lessonId === 'decmul_trailing_zero_trap' && step === 3)) &&
    animProgress < 0.72;

  useEffect(() => {
    if (!showRedSirenNow) {
      setBlinkOn(true);
      return;
    }
    const id = window.setInterval(() => setBlinkOn((v) => !v), 300);
    return () => window.clearInterval(id);
  }, [showRedSirenNow]);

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

  const p = animProgress;
  const isChampion = step === maxStep && p >= 0.72;

  const stageShakeOffset = useMemo(() => {
    let sx = 0;
    let sy = 0;
    const add = (hitP: number, amp = 6) => {
      const sh = stageShake(p, hitP, amp);
      sx += sh.x;
      sy += sh.y;
    };
    if (lessonId === 'decmul_04_x_3') {
      if (step === 1) add(0.72, 6);
      if (step === 2) add(0.62, 5.5);
      if (step === 3) add(0.72, 6);
    } else if (lessonId === 'decmul_24_x_3') {
      if (step === 1) add(0.36, 5);
      if (step === 2) add(0.38, 5);
      if (step === 3) {
        add(0.18, 7.5);
        add(0.56, 6);
      }
      if (step === 4) {
        add(0.64, 5.5);
        add(0.72, 6);
      }
    } else if (lessonId === 'decmul_align_trap') {
      if (step === 1) add(0.3, 5);
      if (step === 2) {
        add(0.18, 8.5);
        add(0.76, 6);
      }
      if (step === 3) add(0.35, 5.5);
      if (step === 4) {
        add(0.64, 5.5);
        add(0.72, 6);
      }
    } else if (lessonId === 'decmul_6_x_05') {
      if (step === 1) add(0.38, 5.5);
      if (step === 2) add(0.65, 5);
      if (step === 3) {
        add(0.32, 7.5);
        add(0.72, 6);
      }
    } else if (lessonId === 'decmul_24_x_13') {
      if (step === 1) add(0.35, 5);
      if (step === 2) add(0.45, 7);
      if (step === 3) add(0.35, 5);
      if (step === 4) add(0.35, 6.5);
      if (step === 5) {
        add(0.7, 5.5);
        add(0.72, 6);
      }
    } else if (lessonId === 'decmul_12_x_004') {
      if (step === 1) add(0.38, 5.5);
      if (step === 2) add(0.72, 5);
      if (step === 3) add(0.45, 7);
      if (step === 4) add(0.72, 6);
    } else if (lessonId === 'decmul_leading_zero_trap') {
      if (step === 1) add(0.28, 5);
      if (step === 2) add(0.22, 8.5);
      if (step === 3) add(0.74, 6.5);
      if (step === 4) add(0.72, 6);
    } else {
      if (step === 1) add(0.35, 5.5);
      if (step === 2) add(0.28, 5);
      if (step === 3) {
        add(0.18, 8.5);
        add(0.82, 5.5);
      }
      if (step === 4) {
        add(0.25, 7.5);
        add(0.72, 6);
      }
    }
    return { x: sx, y: sy };
  }, [lessonId, step, p]);

  // =========================================================================
  // SCENE RENDERING BY LESSON
  // =========================================================================
  const renderSceneSvg = () => {
    // -----------------------------------------------------------------------
    // 1) 0.4 × 3 = 1.2
    // -----------------------------------------------------------------------
    if (lessonId === 'decmul_04_x_3') {
      const showProd = step >= 1 && (step > 1 || p >= 0.38);
      const prodY = step === 1 && p < 0.75 ? lerp(170, 286, easeOutCubic((p - 0.38) / 0.37)) : 286;
      const showDot = step >= 2 && (step > 2 || p >= 0.62);
      const hopP = step === 2 ? clamp01((p - 0.14) / 0.56) : step >= 3 ? 1 : 0;

      let jx: number = 310;
      let jy: number = 332;
      let jrot = 0;
      let jpose: DecJollaPose = 'normal';
      let armL: [number, number] | undefined;

      if (step === 0) {
        jy = 336;
      } else if (step === 1) {
        if (p < 0.25) {
          const t = easeOutCubic(p / 0.25);
          jx = lerp(310, COL_X[4] + 10, t);
          jy = lerp(332, 184, t);
          jrot = -10 * t;
          armL = [-20, -10];
        } else if (p < 0.58) {
          const t = easeInOutCubic((p - 0.25) / 0.33);
          jx = lerp(COL_X[4] + 10, 306, t);
          jy = lerp(184, 332, t);
          jrot = lerp(-10, 0, t);
        } else {
          jx = 306;
          jy = 332;
          jpose = 'happy';
        }
      } else if (step === 2) {
        // J-man physically hops 1 column left carrying the decimal dot!
        if (p < 0.14) {
          jx = lerp(306, COL_X[4] + 18, easeOutCubic(p / 0.14));
          jy = lerp(332, 294, easeOutCubic(p / 0.14));
          armL = [-18, -4];
        } else if (p < 0.7) {
          const t = easeInOutCubic((p - 0.14) / 0.56);
          jx = lerp(COL_X[4] + 18, (COL_X[3] + COL_X[4]) / 2 + 12, t);
          jy = 294 - Math.sin(t * Math.PI) * 34;
          jrot = -12 * Math.sin(t * Math.PI);
          armL = [-16, -6];
          jpose = 'strain';
        } else {
          const t = easeInOutCubic((p - 0.7) / 0.3);
          jx = lerp((COL_X[3] + COL_X[4]) / 2 + 12, 310, t);
          jy = lerp(294, 332, t);
          jpose = 'happy';
        }
      } else {
        jx = 310;
        jy = 330 - Math.abs(Math.sin(p * Math.PI * 2)) * 10;
      }

      const carriedDotX =
        step === 2 && p >= 0.14 && p < 0.62
          ? lerp(COL_X[4] + 22, (COL_X[3] + COL_X[4]) / 2, easeInOutCubic((p - 0.14) / 0.48))
          : (COL_X[3] + COL_X[4]) / 2;
      const carriedDotY =
        step === 2 && p >= 0.14 && p < 0.62
          ? 284 - Math.sin(clamp01((p - 0.14) / 0.48) * Math.PI) * 28
          : 284;

      return (
        <g>
          <text x={COL_X[3]} y="138" textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={INK} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">0</text>
          <text x={(COL_X[3] + COL_X[4]) / 2} y="140" textAnchor="middle" className="font-mono-num font-bold" fontSize="40" fill={RED_2F} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">.</text>
          <text x={COL_X[4]} y="138" textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={INK} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">4</text>

          <text x={COL_X[1]} y="202" textAnchor="middle" className="font-mono-num font-bold" fontSize="28" fill={INK} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">×</text>
          <text x={COL_X[4]} y="204" textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={BLUE_1F} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">3</text>

          <line x1="60" y1="220" x2="306" y2="220" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
          <line x1="60" y1="220" x2="306" y2="220" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />

          <g transform="translate(216, 62)">
            <rect x="0" y="0" width="76" height="26" rx="5" fill="#DBEAFE" stroke={BLUE_1F} strokeWidth="2" />
            <text x="38" y="17" textAnchor="middle" className="font-game" fontSize="11.5" fill={BLUE_1F}>
              소수 1칸!
            </text>
          </g>

          {showProd && (
            <g>
              <text x={COL_X[3]} y={prodY} textAnchor="middle" className="font-mono-num font-bold" fontSize={isChampion ? '42' : '38'} fill={isChampion ? GOLD_SUM : BLUE_1F} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5.5" paintOrder="stroke">1</text>
              <text x={COL_X[4]} y={prodY} textAnchor="middle" className="font-mono-num font-bold" fontSize={isChampion ? '42' : '38'} fill={isChampion ? GOLD_SUM : BLUE_1F} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5.5" paintOrder="stroke">2</text>
            </g>
          )}

          {hopP > 0 && renderDecimalHopArcs(4, 1, hopP, 294, isChampion)}

          {(showDot || (step === 2 && p >= 0.14)) && (
            <circle cx={carriedDotX} cy={carriedDotY} r="5.5" fill={isChampion ? GOLD_SUM : RED_2F} stroke={INK} strokeWidth="1.8" />
          )}

          {step === 1 && renderImpactBurst(COL_X[4], 278, seg(p, 0.72, 0.98), '탁!', BLUE_1F, 0.9)}
          {step === 2 && renderImpactBurst((COL_X[3] + COL_X[4]) / 2, 274, seg(p, 0.62, 0.9), '콕!', RED_2F, 0.92)}
          {isChampion && renderImpactBurst(COL_X[3] + 24, 266, seg(p, 0.72, 0.96), '쾅!', '#D97706', 0.95)}

          {renderJollaman(jx, jy, jrot, 0.74, step === 0 ? 0.64 : 0.74, isChampion, isChampion, {
            pose: jpose,
            armLeftXY: armL,
            carryNode:
              step === 1 && p >= 0.25 && p < 0.6
                ? renderMiniCard(0, 0, '12', '#DBEAFE', BLUE_1F, BLUE_1F, { width: 34, height: 24, fontSize: 13 })
                : undefined,
          })}
        </g>
      );
    }

    // -----------------------------------------------------------------------
    // 2) 2.4 × 3 = 7.2 — 3-2 Bible Carry Bonk + 1-space Dot Hop!
    // -----------------------------------------------------------------------
    if (lessonId === 'decmul_24_x_3') {
      const showOnes = step >= 1 && (step > 1 || p >= 0.36);
      const showCarry = (step === 1 && p >= 0.36) || step >= 2;
      const carryUsed = (step === 3 && p >= 0.56) || step >= 4;
      const showRawSix = (step === 2 && p >= 0.38) || (step === 3 && p < 0.56);
      const showSeven = (step === 3 && p >= 0.56) || step >= 4;
      const hopP = step === 4 ? clamp01((p - 0.14) / 0.5) : 0;
      const showDot = step === 4 && p >= 0.14;
      const carriedDotX =
        step === 4 && p < 0.64
          ? lerp(COL_X[4] + 22, (COL_X[3] + COL_X[4]) / 2, easeInOutCubic((p - 0.14) / 0.5))
          : (COL_X[3] + COL_X[4]) / 2;
      const carriedDotY =
        step === 4 && p >= 0.14 && p < 0.64
          ? 284 - Math.sin(clamp01((p - 0.14) / 0.5) * Math.PI) * 26
          : 284;

      let jx: number = 308;
      let jy: number = 332;
      let jrot = 0;
      let jpose: DecJollaPose = 'normal';
      let armL: [number, number] | undefined;
      let hideL = false;

      if (step === 0) {
        jy = 336;
      } else if (step === 1) {
        if (p < 0.24) {
          const t = easeOutCubic(p / 0.24);
          jx = lerp(308, COL_X[4] + 8, t);
          jy = lerp(332, 184, t);
          jrot = -10 * t;
          armL = [-18, -10];
        } else if (p < 0.62) {
          const t = easeInOutCubic((p - 0.24) / 0.38);
          jx = lerp(COL_X[4] + 8, 304, t);
          jy = lerp(184, 332, t);
        } else {
          jx = 304;
        }
      } else if (step === 2) {
        if (p < 0.24) {
          const t = easeOutCubic(p / 0.24);
          jx = lerp(304, COL_X[3] + 18, t);
          jy = lerp(332, 184, t);
          jrot = -12 * t;
          armL = [-18, -10];
        } else if (p < 0.62) {
          const t = easeInOutCubic((p - 0.24) / 0.38);
          jx = lerp(COL_X[3] + 18, 294, t);
          jy = lerp(184, 332, t);
        } else {
          jx = 294;
        }
      } else if (step === 3) {
        jx = 294;
        jy = 332;
        if (p < 0.36) {
          hideL = true;
          jpose = 'strain';
          jrot = -6 * Math.sin((p / 0.36) * Math.PI);
        } else if (p < 0.56) {
          // Reach up to grab carry '1' and pull down!
          const t = clamp01((p - 0.36) / 0.2);
          armL = [lerp(-18, -46, t), lerp(8, -80, Math.sin(t * Math.PI))];
          jpose = 'strain';
        } else {
          jpose = 'happy';
        }
      } else {
        if (p >= 0.14 && p < 0.64) {
          const t = easeInOutCubic((p - 0.14) / 0.5);
          jx = lerp(294, (COL_X[3] + COL_X[4]) / 2 + 18, t);
          jy = 324 - Math.sin(t * Math.PI) * 38;
          armL = [-18, -6];
          jpose = 'strain';
        } else {
          jx = 308;
          jy = isChampion ? 326 - Math.abs(Math.sin(p * Math.PI * 2)) * 10 : 332;
        }
      }

      const pullOneY = step === 3 && p >= 0.38 && p < 0.58 ? lerp(76, 268, easeInOutCubic((p - 0.38) / 0.2)) : null;

      return (
        <g>
          {showCarry && renderSlashCarry(COL_X[3], 76, 1, carryUsed, step === 3 ? clamp01((p - 0.56) / 0.18) : 1)}

          {pullOneY !== null && (
            <g transform={`translate(${COL_X[3]}, ${pullOneY})`}>
              <circle cx="0" cy="0" r="12" fill={BLUE_1F} stroke="#FFFFFF" strokeWidth="2.2" />
              <text x="0" y="4.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="13" fill="#FFFFFF">+1</text>
            </g>
          )}

          <text x={COL_X[3]} y="138" textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={INK} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">2</text>
          <text x={(COL_X[3] + COL_X[4]) / 2} y="140" textAnchor="middle" className="font-mono-num font-bold" fontSize="40" fill={RED_2F} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">.</text>
          <text x={COL_X[4]} y="138" textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={INK} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">4</text>

          <text x={COL_X[1]} y="202" textAnchor="middle" className="font-mono-num font-bold" fontSize="28" fill={INK} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">×</text>
          <text x={COL_X[4]} y="204" textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={BLUE_1F} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">3</text>

          <line x1="60" y1="220" x2="306" y2="220" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
          <line x1="60" y1="220" x2="306" y2="220" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />

          {showOnes && (
            <text x={COL_X[4]} y="286" textAnchor="middle" className="font-mono-num font-bold" fontSize={isChampion ? '42' : '38'} fill={isChampion ? GOLD_SUM : BLUE_1F} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5.5" paintOrder="stroke">2</text>
          )}
          {showRawSix && (
            <text x={COL_X[3]} y="286" textAnchor="middle" className="font-mono-num font-bold" fontSize="38" fill={BLUE_1F} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">6</text>
          )}
          {showSeven && (
            <text x={COL_X[3]} y="286" textAnchor="middle" className="font-mono-num font-bold" fontSize={isChampion ? '42' : '38'} fill={isChampion ? GOLD_SUM : BLUE_1F} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5.5" paintOrder="stroke">7</text>
          )}

          {step === 3 && renderBonkFist(jx - 6, jy + 10, COL_X[3], 274, p, 0.08, 0.34)}
          {step === 1 && renderImpactBurst(COL_X[4], 278, seg(p, 0.36, 0.64), '탁!', BLUE_1F, 0.85)}
          {step === 3 && renderImpactBurst(COL_X[3], 260, seg(p, 0.18, 0.48), '빡!', RED_2F, 0.98)}
          {step === 3 && renderImpactBurst(COL_X[3], 278, seg(p, 0.56, 0.86), '합!', EMERALD, 0.92)}
          {step === 4 && renderImpactBurst((COL_X[3] + COL_X[4]) / 2, 272, seg(p, 0.64, 0.9), '콕!', RED_2F, 0.92)}
          {isChampion && renderImpactBurst(COL_X[3] + 24, 266, seg(p, 0.72, 0.96), '쾅!', '#D97706', 0.95)}
          {hopP > 0 && renderDecimalHopArcs(4, 1, hopP, 294, isChampion)}
          {showDot && (
            <circle cx={carriedDotX} cy={carriedDotY} r="5.5" fill={isChampion ? GOLD_SUM : RED_2F} stroke={INK} strokeWidth="1.8" />
          )}

          {renderJollaman(jx, jy, jrot, 0.74, step === 0 ? 0.64 : 0.74, isChampion, isChampion, {
            pose: jpose,
            hideLeftArm: hideL,
            armLeftXY: armL,
            carryNode:
              step === 1 && p >= 0.24 && p < 0.62
                ? renderMiniCard(0, 0, '12', '#DBEAFE', BLUE_1F, BLUE_1F, { width: 34, height: 24, fontSize: 13 })
                : step === 2 && p >= 0.24 && p < 0.62
                  ? renderMiniCard(0, 0, '6', '#DBEAFE', BLUE_1F, BLUE_1F, { width: 28, height: 24, fontSize: 13 })
                  : undefined,
            bonkHammer:
              step === 3 && p < 0.36
                ? { swing: Math.sin(clamp01(p / 0.34) * Math.PI) }
                : undefined,
          })}
        </g>
      );
    }

    // -----------------------------------------------------------------------
    // 3) 2.5 × 3 = 7.5 (Alignment Trap — Stretchy Bonk + Push 3 Right!)
    // -----------------------------------------------------------------------
    if (lessonId === 'decmul_align_trap') {
      const isWrongPos = step === 1 || (step === 2 && p < 0.35);
      const slideT = step === 2 && p >= 0.35 ? easeInOutCubic((p - 0.35) / 0.42) : step >= 3 ? 1 : 0;
      const mult3X = isWrongPos ? COL_X[3] : lerp(COL_X[3], COL_X[4], slideT);
      const showAns = step >= 3 && (step > 3 || p >= 0.35);
      const hopP = step === 4 ? clamp01((p - 0.12) / 0.52) : 0;
      const showDot = step === 4 && p >= 0.12;
      const carriedDotX =
        step === 4 && p < 0.64
          ? lerp(COL_X[4] + 22, (COL_X[3] + COL_X[4]) / 2, easeInOutCubic((p - 0.12) / 0.52))
          : (COL_X[3] + COL_X[4]) / 2;
      const carriedDotY =
        step === 4 && p >= 0.12 && p < 0.64
          ? 284 - Math.sin(clamp01((p - 0.12) / 0.52) * Math.PI) * 26
          : 284;

      let jx: number = 310;
      let jy: number = 332;
      let jrot = 0;
      let jpose: DecJollaPose = 'normal';
      let armL: [number, number] | undefined;
      let hideL = false;

      if (step === 1) {
        jpose = 'panic';
        jx = 308;
        jy = 332;
      } else if (step === 2) {
        if (p < 0.34) {
          hideL = true;
          jpose = 'strain';
          jx = 308;
        } else if (p < 0.78) {
          // Leap up to shove '3' from COL_X[3] into COL_X[4]!
          const t = easeInOutCubic((p - 0.34) / 0.44);
          jx = lerp(COL_X[3] - 32, COL_X[4] - 32, t);
          jy = lerp(218, 198, Math.sin(t * Math.PI));
          jrot = 14;
          armL = [18, 8];
          jpose = 'strain';
        } else {
          const t = easeOutCubic((p - 0.78) / 0.22);
          jx = lerp(COL_X[4] - 32, 310, t);
          jy = lerp(218, 332, t);
          jpose = 'happy';
        }
      } else if (step === 3) {
        if (p < 0.3) {
          const t = easeOutCubic(p / 0.3);
          jx = lerp(310, COL_X[4] + 10, t);
          jy = lerp(332, 188, t);
          armL = [-18, -8];
        } else {
          const t = clamp01((p - 0.3) / 0.35);
          jx = lerp(COL_X[4] + 10, 310, t);
          jy = lerp(188, 332, t);
        }
      } else if (step === 4) {
        if (p >= 0.12 && p < 0.64) {
          const t = easeInOutCubic((p - 0.12) / 0.52);
          jx = lerp(310, (COL_X[3] + COL_X[4]) / 2 + 16, t);
          jy = 324 - Math.sin(t * Math.PI) * 34;
          jpose = 'strain';
        } else {
          jx = 310;
          jy = isChampion ? 326 - Math.abs(Math.sin(p * Math.PI * 2)) * 10 : 332;
        }
      }

      return (
        <g>
          {step >= 2 && p >= 0.55 && (
            <rect x={COL_X[4] - 24} y="98" width="48" height="205" rx="6" fill="rgba(16,185,129,0.12)" stroke={EMERALD} strokeWidth="2.4" strokeDasharray="5 3" />
          )}
          {step >= 3 && (
            <g transform="translate(182, 58)">
              <rect x="0" y="0" width="118" height="24" rx="5" fill="#D1FAE5" stroke={EMERALD} strokeWidth="2" />
              <text x="59" y="16" textAnchor="middle" className="font-game" fontSize="11" fill={EMERALD}>
                ⭕ 오른쪽 끝맞춤!
              </text>
            </g>
          )}

          {step >= 3 && renderSlashCarry(COL_X[3], 76, 1, true, 1)}

          <text x={COL_X[3]} y="138" textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={INK} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">2</text>
          <text x={(COL_X[3] + COL_X[4]) / 2} y="140" textAnchor="middle" className="font-mono-num font-bold" fontSize="40" fill={RED_2F} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">.</text>
          <text x={COL_X[4]} y="138" textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={INK} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">5</text>

          <text x={COL_X[1]} y="202" textAnchor="middle" className="font-mono-num font-bold" fontSize="28" fill={INK} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">×</text>
          <text x={mult3X} y="204" textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={isWrongPos ? RED_2F : BLUE_1F} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">3</text>

          {step === 1 && p >= 0.3 && (
            <g transform="translate(94, 240)">
              <rect x="0" y="0" width="174" height="32" rx="6" fill="#FEE2E2" stroke={RED_2F} strokeWidth="2.2" />
              <text x="87" y="21" textAnchor="middle" className="font-game" fontSize="12" fill={RED_2F}>
                덧셈처럼 줄맞춤 ❌!!
              </text>
            </g>
          )}

          {step === 2 && renderBonkFist(jx - 6, jy + 10, COL_X[3], 194, p, 0.06, 0.34)}
          {step === 2 && renderShatterShards(COL_X[3], 204, p, 0.2, 0.56)}
          {step === 1 && renderImpactBurst(COL_X[3], 192, seg(p, 0.28, 0.6), '땡!', RED_2F, 0.95)}
          {step === 2 && renderImpactBurst(COL_X[3], 188, seg(p, 0.18, 0.48), '빡!', RED_2F, 1.02)}
          {step === 2 && renderImpactBurst(COL_X[4], 196, seg(p, 0.74, 0.98), '탁!', EMERALD, 0.9)}
          {step === 3 && renderImpactBurst(COL_X[4], 276, seg(p, 0.35, 0.64), '탁!', BLUE_1F, 0.88)}
          {step === 4 && renderImpactBurst((COL_X[3] + COL_X[4]) / 2, 272, seg(p, 0.64, 0.9), '콕!', RED_2F, 0.92)}
          {isChampion && renderImpactBurst(COL_X[3] + 24, 266, seg(p, 0.72, 0.96), '쾅!', '#D97706', 0.95)}

          <line x1="60" y1="220" x2="306" y2="220" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
          <line x1="60" y1="220" x2="306" y2="220" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />

          {showAns && (
            <g>
              <text x={COL_X[3]} y="286" textAnchor="middle" className="font-mono-num font-bold" fontSize={isChampion ? '42' : '38'} fill={isChampion ? GOLD_SUM : BLUE_1F} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5.5" paintOrder="stroke">7</text>
              <text x={COL_X[4]} y="286" textAnchor="middle" className="font-mono-num font-bold" fontSize={isChampion ? '42' : '38'} fill={isChampion ? GOLD_SUM : BLUE_1F} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5.5" paintOrder="stroke">5</text>
            </g>
          )}

          {hopP > 0 && renderDecimalHopArcs(4, 1, hopP, 294, isChampion)}
          {showDot && (
            <circle cx={carriedDotX} cy={carriedDotY} r="5.5" fill={isChampion ? GOLD_SUM : RED_2F} stroke={INK} strokeWidth="1.8" />
          )}

          {renderJollaman(jx, jy, jrot, 0.74, step === 0 ? 0.64 : 0.74, isChampion, isChampion, {
            pose: jpose,
            hideLeftArm: hideL,
            armLeftXY: armL,
            carryNode:
              step === 3 && p >= 0.18 && p < 0.6
                ? renderMiniCard(0, 0, '75', '#DBEAFE', BLUE_1F, BLUE_1F, { width: 34, height: 24, fontSize: 13 })
                : undefined,
            bonkHammer:
              step === 2 && p < 0.34
                ? { swing: Math.sin(clamp01(p / 0.32) * Math.PI) }
                : undefined,
          })}
        </g>
      );
    }

    // -----------------------------------------------------------------------
    // 4) 6 × 0.5 = 3 (Dot 1 hop → J-man slashes trailing 0!)
    // -----------------------------------------------------------------------
    if (lessonId === 'decmul_6_x_05') {
      const showProd = step >= 1 && (step > 1 || p >= 0.38);
      const showDot = step >= 2;
      const cutZero = step === 3 && p >= 0.32;
      const slashZeroT = step === 3 ? clamp01((p - 0.32) / 0.24) : 0;

      let jx: number = 310;
      let jy: number = 332;
      let jrot = 0;
      let jpose: DecJollaPose = 'normal';
      let armL: [number, number] | undefined;

      if (step === 1) {
        if (p < 0.28) {
          const t = easeOutCubic(p / 0.28);
          jx = lerp(310, COL_X[4] + 10, t);
          jy = lerp(332, 186, t);
          armL = [-18, -10];
        } else {
          const t = clamp01((p - 0.28) / 0.36);
          jx = lerp(COL_X[4] + 10, 310, t);
          jy = lerp(186, 332, t);
        }
      } else if (step === 2) {
        if (p >= 0.1 && p < 0.65) {
          const t = easeInOutCubic((p - 0.1) / 0.55);
          jx = lerp(310, (COL_X[3] + COL_X[4]) / 2 + 18, t);
          jy = 324 - Math.sin(t * Math.PI) * 32;
          jpose = 'strain';
        } else {
          jx = 310;
          jy = 332;
        }
      } else if (step === 3) {
        if (p < 0.34) {
          // Leap onto trailing 0 to chop it!
          const t = easeOutCubic(p / 0.34);
          jx = lerp(310, COL_X[4] + 18, t);
          jy = lerp(332, 246, t);
          jrot = -14 * t;
          armL = [-24, 16];
          jpose = 'strain';
        } else if (p < 0.64) {
          const t = easeInOutCubic((p - 0.34) / 0.3);
          jx = lerp(COL_X[4] + 18, 310, t);
          jy = lerp(246, 332, t);
          jpose = 'happy';
        } else {
          jx = 310;
          jy = 326 - Math.abs(Math.sin(p * Math.PI * 2)) * 10;
        }
      }

      return (
        <g>
          <text x={COL_X[4]} y="138" textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={INK} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">6</text>

          <text x={COL_X[1]} y="202" textAnchor="middle" className="font-mono-num font-bold" fontSize="28" fill={INK} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">×</text>
          <text x={COL_X[3]} y="204" textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={BLUE_1F} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">0</text>
          <text x={(COL_X[3] + COL_X[4]) / 2} y="206" textAnchor="middle" className="font-mono-num font-bold" fontSize="40" fill={RED_2F} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">.</text>
          <text x={COL_X[4]} y="204" textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={BLUE_1F} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">5</text>

          <line x1="60" y1="220" x2="306" y2="220" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
          <line x1="60" y1="220" x2="306" y2="220" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />

          {showProd && (() => {
            const zeroFling = step === 3 ? seg(p, 0.44, 0.92) : 0;
            const zX = COL_X[4] + zeroFling * 110;
            const zY = 286 - zeroFling * 68 + zeroFling * zeroFling * 140;
            return (
              <g>
                <text x={COL_X[3]} y="286" textAnchor="middle" className="font-mono-num font-bold" fontSize={isChampion ? '44' : '38'} fill={isChampion ? GOLD_SUM : BLUE_1F} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5.5" paintOrder="stroke">3</text>
                {zeroFling < 0.98 && (
                  <g transform={`translate(${zX}, ${zY}) rotate(${zeroFling * 380})`} opacity={clamp01(1 - zeroFling * 0.9)}>
                    <text
                      x="0"
                      y="0"
                      textAnchor="middle"
                      className="font-mono-num font-bold"
                      fontSize="38"
                      fill={cutZero ? '#94A3B8' : BLUE_1F}
                      stroke="#FFFFFF"
                      strokeWidth="5"
                      paintOrder="stroke"
                    >
                      0
                    </text>
                  </g>
                )}
                {cutZero && zeroFling < 0.5 && (
                  <line
                    x1={COL_X[4] - 14}
                    y1="292"
                    x2={lerp(COL_X[4] - 14, COL_X[4] + 14, slashZeroT)}
                    y2={lerp(292, 256, slashZeroT)}
                    stroke={RED_2F}
                    strokeWidth="3.8"
                    strokeLinecap="round"
                  />
                )}
              </g>
            );
          })()}

          {step === 2 && renderDecimalHopArcs(4, 1, clamp01((p - 0.1) / 0.55), 294, false)}
          {showDot && (
            <circle
              cx={(COL_X[3] + COL_X[4]) / 2}
              cy="284"
              r="5.5"
              fill={cutZero ? '#94A3B8' : RED_2F}
              opacity={cutZero && isChampion ? 0.35 : 1}
              stroke={INK}
              strokeWidth="1.6"
            />
          )}

          {step === 1 && renderImpactBurst(COL_X[4], 276, seg(p, 0.38, 0.66), '탁!', BLUE_1F, 0.88)}
          {step === 2 && renderImpactBurst((COL_X[3] + COL_X[4]) / 2, 272, seg(p, 0.65, 0.92), '콕!', RED_2F, 0.9)}
          {step === 3 && renderImpactBurst(COL_X[4], 266, seg(p, 0.32, 0.62), '싹뚝!', RED_2F, 0.96)}
          {isChampion && renderImpactBurst(COL_X[3] + 22, 266, seg(p, 0.72, 0.96), '쾅!', '#D97706', 0.95)}

          {step === 3 && p >= 0.65 && (
            <g transform="translate(78, 326)">
              <rect x="0" y="0" width="184" height="28" rx="6" fill="#FEF08A" stroke="#D97706" strokeWidth="2.2" />
              <text x="92" y="19" textAnchor="middle" className="font-game" fontSize="12" fill="#92400E">
                3.0 → 끝 0 삭제 = 3!
              </text>
            </g>
          )}

          {renderJollaman(jx, jy, jrot, 0.74, step === 0 ? 0.64 : 0.74, isChampion, isChampion, {
            pose: jpose,
            armLeftXY: armL,
            carryNode:
              step === 1 && p >= 0.24 && p < 0.6
                ? renderMiniCard(0, 0, '30', '#DBEAFE', BLUE_1F, BLUE_1F, { width: 34, height: 24, fontSize: 13 })
                : undefined,
          })}
        </g>
      );
    }

    // -----------------------------------------------------------------------
    // 5) 2.4 × 1.3 = 3.12 (2-Floor + Brick 0 Carry + 2 Dot Hops!)
    // -----------------------------------------------------------------------
    if (lessonId === 'decmul_24_x_13') {
      const show1F = step >= 1 && (step > 1 || p >= 0.35);
      const showBrick0 = step >= 2 && (step > 2 || p >= 0.45);
      const show2F = step >= 3 && (step > 3 || p >= 0.35);
      const showSum = step >= 4 && (step > 4 || p >= 0.35);
      const hopP = step === 5 ? clamp01((p - 0.12) / 0.58) : 0;
      const showDot = step === 5 && p >= 0.12;
      const carriedDotX =
        step === 5 && p < 0.7
          ? lerp(COL_X[4] + 22, (COL_X[2] + COL_X[3]) / 2, easeInOutCubic((p - 0.12) / 0.58))
          : (COL_X[2] + COL_X[3]) / 2;
      const carriedDotY =
        step === 5 && p >= 0.12 && p < 0.7
          ? 314 - Math.abs(Math.sin(clamp01((p - 0.12) / 0.58) * Math.PI * 2)) * 28
          : 314;

      let jx: number = 312;
      let jy: number = 336;
      let jrot = 0;
      let jpose: DecJollaPose = 'normal';
      let armL: [number, number] | undefined;

      if (step === 1) {
        if (p < 0.32) {
          const t = easeOutCubic(p / 0.32);
          jx = lerp(312, COL_X[4] + 10, t);
          jy = lerp(336, 174, t);
          armL = [-18, -8];
        } else {
          const t = clamp01((p - 0.32) / 0.35);
          jx = lerp(COL_X[4] + 10, 312, t);
          jy = lerp(174, 336, t);
        }
      } else if (step === 2) {
        // Carry the red '0' brick into COL_X[4], 254!
        if (p < 0.48) {
          const t = easeOutCubic(p / 0.48);
          jx = lerp(312, COL_X[4] + 26, t);
          jy = lerp(336, 250, t);
          armL = [-20, -6];
          jpose = 'strain';
        } else {
          const t = clamp01((p - 0.48) / 0.35);
          jx = lerp(COL_X[4] + 26, 312, t);
          jy = lerp(250, 336, t);
          jpose = 'happy';
        }
      } else if (step === 3) {
        if (p < 0.32) {
          const t = easeOutCubic(p / 0.32);
          jx = lerp(312, COL_X[3] + 12, t);
          jy = lerp(336, 174, t);
          jrot = -10 * t;
        } else {
          const t = clamp01((p - 0.32) / 0.36);
          jx = lerp(COL_X[3] + 12, 312, t);
          jy = lerp(174, 336, t);
        }
      } else if (step === 4) {
        if (p < 0.32) {
          jy = 336 - Math.sin((p / 0.32) * Math.PI) * 76;
          jx = lerp(312, COL_X[2] + 36, Math.sin((p / 0.32) * Math.PI));
        }
        jpose = 'happy';
      } else if (step === 5) {
        if (p >= 0.12 && p < 0.7) {
          const t = easeInOutCubic((p - 0.12) / 0.58);
          jx = lerp(312, (COL_X[2] + COL_X[3]) / 2 + 18, t);
          jy = 336 - Math.abs(Math.sin(t * Math.PI * 2)) * 34;
          jpose = 'strain';
        } else {
          jx = 312;
          jy = isChampion ? 328 - Math.abs(Math.sin(p * Math.PI * 2)) * 10 : 336;
        }
      }

      const brick0Y = step === 2 && p < 0.45 ? lerp(320, 254, easeOutCubic(p / 0.45)) : 254;
      const brick0X = step === 2 && p < 0.45 ? lerp(312, COL_X[4], easeOutCubic(p / 0.45)) : COL_X[4];

      return (
        <g>
          <g transform="translate(152, 54)">
            <rect x="0" y="0" width="136" height="24" rx="5" fill={step === 5 ? '#FEF08A' : '#DBEAFE'} stroke={step === 5 ? '#D97706' : BLUE_1F} strokeWidth="2" />
            <text x="68" y="16" textAnchor="middle" className="font-game" fontSize="11" fill={step === 5 ? '#92400E' : BLUE_1F}>
              1칸 + 1칸 = 총 2칸 점!
            </text>
          </g>

          {step >= 1 && renderSlashCarry(COL_X[3], 82, 1, step >= 2 || (step === 1 && p >= 0.75), 1)}

          <text x={COL_X[3]} y="128" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={INK} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">2</text>
          <text x={(COL_X[3] + COL_X[4]) / 2} y="130" textAnchor="middle" className="font-mono-num font-bold" fontSize="34" fill={RED_2F} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">.</text>
          <text x={COL_X[4]} y="128" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={INK} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">4</text>

          <text x={COL_X[1]} y="172" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={INK} stroke="#FFFFFF" strokeWidth="4" paintOrder="stroke">×</text>
          <text x={COL_X[3]} y="174" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={RED_2F} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">1</text>
          <text x={(COL_X[3] + COL_X[4]) / 2} y="176" textAnchor="middle" className="font-mono-num font-bold" fontSize="34" fill={RED_2F} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">.</text>
          <text x={COL_X[4]} y="174" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={BLUE_1F} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">3</text>

          <line x1="60" y1="188" x2="306" y2="188" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
          <line x1="60" y1="188" x2="306" y2="188" stroke={INK} strokeWidth="3" strokeLinecap="round" />

          {show1F && (
            <g>
              <text x={COL_X[3]} y="226" textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={BLUE_1F} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">7</text>
              <text x={COL_X[4]} y="226" textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={BLUE_1F} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">2</text>
            </g>
          )}

          {(showBrick0 || (step === 2 && p >= 0.08)) && (
            <g transform={`translate(${brick0X}, ${brick0Y})`}>
              <rect x="-18" y="-14" width="36" height="28" rx="5" fill="#FEE2E2" stroke={RED_2F} strokeWidth="2.4" />
              <text x="0" y="7" textAnchor="middle" className="font-mono-num font-bold" fontSize="22" fill={RED_2F}>0</text>
            </g>
          )}
          {show2F && (
            <g>
              <text x={COL_X[1]} y="264" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={GOLD_SUM} stroke={INK} strokeWidth="3.5" paintOrder="stroke">+</text>
              <text x={COL_X[2]} y="264" textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={RED_2F} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">2</text>
              <text x={COL_X[3]} y="264" textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={RED_2F} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">4</text>
            </g>
          )}

          {step >= 4 && (
            <>
              <line x1="60" y1="276" x2="306" y2="276" stroke="#FFFFFF" strokeWidth="6" strokeLinecap="round" />
              <line x1="60" y1="276" x2="306" y2="276" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            </>
          )}

          {showSum && (
            <g>
              <text x={COL_X[2]} y="316" textAnchor="middle" className="font-mono-num font-bold" fontSize={isChampion ? '38' : '34'} fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">3</text>
              <text x={COL_X[3]} y="316" textAnchor="middle" className="font-mono-num font-bold" fontSize={isChampion ? '38' : '34'} fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">1</text>
              <text x={COL_X[4]} y="316" textAnchor="middle" className="font-mono-num font-bold" fontSize={isChampion ? '38' : '34'} fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">2</text>
            </g>
          )}

          {hopP > 0 && renderDecimalHopArcs(4, 2, hopP, 326, isChampion)}
          {showDot && (
            <circle cx={carriedDotX} cy={carriedDotY} r="5" fill={isChampion ? GOLD_SUM : RED_2F} stroke={INK} strokeWidth="1.8" />
          )}

          {step === 1 && renderImpactBurst(COL_X[4], 222, seg(p, 0.35, 0.64), '탁!', BLUE_1F, 0.85)}
          {step === 2 && renderImpactBurst(COL_X[4], 254, seg(p, 0.45, 0.74), '쿵!', RED_2F, 0.96)}
          {step === 3 && renderImpactBurst(COL_X[2], 258, seg(p, 0.35, 0.64), '탁!', RED_2F, 0.86)}
          {step === 4 && renderImpactBurst(COL_X[3], 312, seg(p, 0.35, 0.65), '합!', EMERALD, 0.92)}
          {step === 5 && renderImpactBurst((COL_X[2] + COL_X[3]) / 2, 304, seg(p, 0.7, 0.95), '콕!', RED_2F, 0.9)}
          {isChampion && renderImpactBurst(COL_X[3], 296, seg(p, 0.72, 0.96), '쾅!', '#D97706', 0.95)}

          {renderJollaman(jx, jy, jrot, 0.72, step === 0 ? 0.62 : 0.72, isChampion, isChampion, {
            pose: jpose,
            armLeftXY: armL,
            carryNode:
              step === 1 && p >= 0.2 && p < 0.56
                ? renderMiniCard(0, 0, '72', '#DBEAFE', BLUE_1F, BLUE_1F, { width: 34, height: 22, fontSize: 12 })
                : step === 3 && p >= 0.2 && p < 0.56
                  ? renderMiniCard(0, 0, '240', '#FEE2E2', RED_2F, RED_2F, { width: 40, height: 22, fontSize: 12 })
                  : undefined,
          })}
        </g>
      );
    }

    // -----------------------------------------------------------------------
    // 6) 1.2 × 0.04 = 0.048 (3 Hops Left + Carrying Orange 0 Brick!)
    // -----------------------------------------------------------------------
    if (lessonId === 'decmul_12_x_004') {
      const show48 = step >= 1 && (step > 1 || p >= 0.38);
      const hopP = step === 2 ? clamp01((p - 0.1) / 0.75) : step >= 3 ? 1 : 0;
      const showZeroBrick = step >= 3 && (step > 3 || p >= 0.15);
      const showLeadZero = step >= 3 && (step > 3 || p >= 0.6);
      const brickY = step === 3 && p < 0.45 ? lerp(218, 274, easeOutCubic((p - 0.15) / 0.3)) : 274;

      let jx: number = 310;
      let jy: number = 332;
      let jrot = 0;
      let jpose: DecJollaPose = 'normal';
      let armL: [number, number] | undefined;

      if (step === 1) {
        if (p < 0.28) {
          const t = easeOutCubic(p / 0.28);
          jx = lerp(310, COL_X[4] + 10, t);
          jy = lerp(332, 186, t);
          armL = [-18, -10];
        } else {
          const t = clamp01((p - 0.28) / 0.35);
          jx = lerp(COL_X[4] + 10, 310, t);
          jy = lerp(186, 332, t);
        }
      } else if (step === 2) {
        // J-man physically jumps 3 columns left (`48` -> empty spot!)
        if (p >= 0.1 && p < 0.85) {
          const t = easeInOutCubic((p - 0.1) / 0.75);
          jx = lerp(COL_X[4] + 18, COL_X[1] + 16, t);
          jy = 326 - Math.abs(Math.sin(t * Math.PI * 3)) * 38;
          jpose = p > 0.68 ? 'panic' : 'strain';
        } else {
          jx = p >= 0.85 ? COL_X[1] + 16 : 310;
          jpose = p >= 0.85 ? 'panic' : 'normal';
        }
      } else if (step === 3) {
        if (p < 0.45) {
          const t = easeOutCubic(p / 0.45);
          jx = lerp(COL_X[1] + 16, COL_X[2] + 18, t);
          jy = lerp(326, 286, Math.sin(t * Math.PI));
          armL = [-16, -6];
          jpose = 'strain';
        } else {
          const t = clamp01((p - 0.45) / 0.35);
          jx = lerp(COL_X[2] + 18, 310, t);
          jy = lerp(326, 332, t);
          jpose = 'happy';
        }
      } else if (step === 4) {
        jx = 310;
        jy = 326 - Math.abs(Math.sin(p * Math.PI * 2)) * 10;
      }

      return (
        <g>
          <g transform="translate(86, 56)">
            <rect x="0" y="0" width="58" height="24" rx="5" fill="#DBEAFE" stroke={BLUE_1F} strokeWidth="1.8" />
            <text x="29" y="16" textAnchor="middle" className="font-game" fontSize="11" fill={BLUE_1F}>1칸</text>
            <text x="70" y="17" textAnchor="middle" className="font-game" fontSize="13" fill={INK}>+</text>
            <rect x="82" y="0" width="58" height="24" rx="5" fill="#FFEDD5" stroke={ORANGE} strokeWidth="1.8" />
            <text x="111" y="16" textAnchor="middle" className="font-game" fontSize="11" fill={ORANGE}>2칸</text>
            <text x="166" y="17" textAnchor="middle" className="font-game" fontSize="12" fill={EMERALD}>= 3칸!</text>
          </g>

          <text x={COL_X[3]} y="138" textAnchor="middle" className="font-mono-num font-bold" fontSize="40" fill={INK} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">1</text>
          <text x={(COL_X[3] + COL_X[4]) / 2} y="140" textAnchor="middle" className="font-mono-num font-bold" fontSize="38" fill={RED_2F} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">.</text>
          <text x={COL_X[4]} y="138" textAnchor="middle" className="font-mono-num font-bold" fontSize="40" fill={INK} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">2</text>

          <text x={COL_X[0]} y="202" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill={INK} stroke="#FFFFFF" strokeWidth="4" paintOrder="stroke">×</text>
          <text x={COL_X[2]} y="204" textAnchor="middle" className="font-mono-num font-bold" fontSize="40" fill={BLUE_1F} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">0</text>
          <text x={(COL_X[2] + COL_X[3]) / 2} y="206" textAnchor="middle" className="font-mono-num font-bold" fontSize="38" fill={RED_2F} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">.</text>
          <text x={COL_X[3]} y="204" textAnchor="middle" className="font-mono-num font-bold" fontSize="40" fill={BLUE_1F} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">0</text>
          <text x={COL_X[4]} y="204" textAnchor="middle" className="font-mono-num font-bold" fontSize="40" fill={BLUE_1F} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">4</text>

          <line x1="56" y1="220" x2="306" y2="220" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
          <line x1="56" y1="220" x2="306" y2="220" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />

          {show48 && (
            <g>
              <text x={COL_X[3]} y="286" textAnchor="middle" className="font-mono-num font-bold" fontSize={isChampion ? '40' : '38'} fill={isChampion ? GOLD_SUM : BLUE_1F} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5.5" paintOrder="stroke">4</text>
              <text x={COL_X[4]} y="286" textAnchor="middle" className="font-mono-num font-bold" fontSize={isChampion ? '40' : '38'} fill={isChampion ? GOLD_SUM : BLUE_1F} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5.5" paintOrder="stroke">8</text>
            </g>
          )}

          {step === 2 && hopP > 0.72 && (
            <text x={COL_X[2]} y="282" textAnchor="middle" className="font-game" fontSize="22" fill={RED_2F}>?</text>
          )}

          {showZeroBrick && (
            <g transform={`translate(${COL_X[2]}, ${brickY})`}>
              {isChampion ? (
                <text x="0" y="12" textAnchor="middle" className="font-mono-num font-bold" fontSize="40" fill={GOLD_SUM} stroke={INK} strokeWidth="5.5" paintOrder="stroke">0</text>
              ) : (
                <>
                  <rect x="-18" y="-17" width="36" height="34" rx="6" fill="#FFEDD5" stroke={ORANGE} strokeWidth="2.6" />
                  <text x="0" y="10" textAnchor="middle" className="font-mono-num font-bold" fontSize="28" fill={ORANGE}>0</text>
                </>
              )}
            </g>
          )}

          {showLeadZero && (
            <g>
              <text x={COL_X[1]} y="286" textAnchor="middle" className="font-mono-num font-bold" fontSize={isChampion ? '40' : '38'} fill={isChampion ? GOLD_SUM : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5.5" paintOrder="stroke">0</text>
              <circle cx={(COL_X[1] + COL_X[2]) / 2} cy="284" r="5" fill={isChampion ? GOLD_SUM : RED_2F} stroke={INK} strokeWidth="1.6" />
            </g>
          )}

          {hopP > 0 && renderDecimalHopArcs(4, 3, hopP, 294, isChampion)}

          {step === 1 && renderImpactBurst(COL_X[4], 278, seg(p, 0.38, 0.66), '탁!', BLUE_1F, 0.86)}
          {step === 2 && renderImpactBurst(COL_X[2], 270, seg(p, 0.72, 0.98), '헉!', RED_2F, 0.94)}
          {step === 3 && renderImpactBurst(COL_X[2], 270, seg(p, 0.45, 0.75), '쿵!', ORANGE, 0.98)}
          {isChampion && renderImpactBurst(COL_X[3], 266, seg(p, 0.72, 0.96), '쾅!', '#D97706', 0.95)}

          {renderJollaman(jx, jy, jrot, 0.74, step === 0 ? 0.64 : 0.74, isChampion, isChampion, {
            pose: jpose,
            armLeftXY: armL,
            carryNode:
              step === 1 && p >= 0.2 && p < 0.56
                ? renderMiniCard(0, 0, '48', '#DBEAFE', BLUE_1F, BLUE_1F, { width: 34, height: 24, fontSize: 13 })
                : step === 3 && p < 0.45
                  ? renderMiniCard(0, 0, '0', '#FFEDD5', ORANGE, ORANGE, { width: 28, height: 24, fontSize: 13 })
                  : undefined,
          })}
        </g>
      );
    }

    // -----------------------------------------------------------------------
    // 7) 0.2 × 0.3 = 0.06 (Bonk 0.6 + Shatter + Hop 2 Left + Orange 0 Brick!)
    // -----------------------------------------------------------------------
    if (lessonId === 'decmul_leading_zero_trap') {
      const showWrong = step === 1 || (step === 2 && p < 0.3);
      const showSix = step >= 3 || (step === 2 && p >= 0.55);
      const hopP = step === 3 ? clamp01((p - 0.1) / 0.55) : step >= 4 ? 1 : 0;
      const showZeroBrick = (step === 3 && p >= 0.45) || step >= 4;
      const brickY = step === 3 && p >= 0.45 && p < 0.75 ? lerp(218, 274, easeOutCubic((p - 0.45) / 0.3)) : 274;

      let jx: number = 310;
      let jy: number = 332;
      let jpose: DecJollaPose = 'normal';
      let armL: [number, number] | undefined;
      let hideL = false;

      if (step === 1) {
        jpose = 'panic';
      } else if (step === 2) {
        hideL = p < 0.35;
        jpose = p < 0.35 ? 'strain' : 'happy';
      } else if (step === 3) {
        if (p < 0.65) {
          const t = easeInOutCubic(p / 0.65);
          jx = lerp(310, COL_X[2] + 18, t);
          jy = 326 - Math.abs(Math.sin(t * Math.PI * 2)) * 34;
          jpose = 'strain';
          armL = [-18, -6];
        } else {
          const t = clamp01((p - 0.65) / 0.35);
          jx = lerp(COL_X[2] + 18, 310, t);
          jy = 332;
          jpose = 'happy';
        }
      } else if (step === 4) {
        jy = 326 - Math.abs(Math.sin(p * Math.PI * 2)) * 10;
      }

      return (
        <g>
          <text x={COL_X[3]} y="138" textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={INK} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">0</text>
          <text x={(COL_X[3] + COL_X[4]) / 2} y="140" textAnchor="middle" className="font-mono-num font-bold" fontSize="40" fill={RED_2F} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">.</text>
          <text x={COL_X[4]} y="138" textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={INK} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">2</text>

          <text x={COL_X[1]} y="202" textAnchor="middle" className="font-mono-num font-bold" fontSize="28" fill={INK} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">×</text>
          <text x={COL_X[3]} y="204" textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={BLUE_1F} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">0</text>
          <text x={(COL_X[3] + COL_X[4]) / 2} y="206" textAnchor="middle" className="font-mono-num font-bold" fontSize="40" fill={RED_2F} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">.</text>
          <text x={COL_X[4]} y="204" textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={BLUE_1F} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">3</text>

          <line x1="60" y1="220" x2="306" y2="220" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
          <line x1="60" y1="220" x2="306" y2="220" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />

          {(showWrong || (step === 2 && p >= 0.3 && p < 0.85)) && (() => {
            const trapFling = step === 2 ? seg(p, 0.3, 0.82) : 0;
            return (
              <g
                transform={`translate(${-trapFling * 140}, ${-trapFling * 62 + trapFling * trapFling * 135}) rotate(${-trapFling * 340}, ${COL_X[3] + 24}, 280)`}
                opacity={clamp01(1 - trapFling * 0.95)}
              >
                <text x={COL_X[3]} y="286" textAnchor="middle" className="font-mono-num font-bold" fontSize="40" fill={RED_2F} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">0</text>
                <text x={(COL_X[3] + COL_X[4]) / 2} y="286" textAnchor="middle" className="font-mono-num font-bold" fontSize="40" fill={RED_2F}>.</text>
                <text x={COL_X[4]} y="286" textAnchor="middle" className="font-mono-num font-bold" fontSize="40" fill={RED_2F} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">6</text>
                {step === 1 && (
                  <g transform="translate(106, 306)">
                    <rect x="0" y="0" width="166" height="26" rx="5" fill="#FEE2E2" stroke={RED_2F} strokeWidth="2" />
                    <text x="83" y="18" textAnchor="middle" className="font-game" fontSize="11.5" fill={RED_2F}>
                      1칸만 옮겨 0.6 ❌!!
                    </text>
                  </g>
                )}
              </g>
            );
          })()}

          {step === 2 && renderBonkFist(jx - 6, jy + 10, COL_X[4], 274, p, 0.08, 0.35)}
          {step === 2 && renderShatterShards(COL_X[4], 274, p, 0.24, 0.65)}
          {step === 1 && renderImpactBurst(COL_X[4], 264, seg(p, 0.28, 0.58), '땡!', RED_2F, 0.92)}
          {step === 2 && renderImpactBurst(COL_X[4], 262, seg(p, 0.22, 0.52), '빡!', RED_2F, 1.02)}
          {step === 3 && renderImpactBurst(COL_X[3], 268, seg(p, 0.72, 0.98), '쿵!', ORANGE, 0.96)}
          {isChampion && renderImpactBurst(COL_X[3], 266, seg(p, 0.72, 0.96), '쾅!', '#D97706', 0.95)}

          {showSix && (
            <text x={COL_X[4]} y="286" textAnchor="middle" className="font-mono-num font-bold" fontSize={isChampion ? '42' : '38'} fill={isChampion ? GOLD_SUM : BLUE_1F} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5.5" paintOrder="stroke">6</text>
          )}

          {showZeroBrick && (
            <g>
              <text x={COL_X[2]} y="286" textAnchor="middle" className="font-mono-num font-bold" fontSize={isChampion ? '42' : '38'} fill={isChampion ? GOLD_SUM : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5.5" paintOrder="stroke">0</text>
              <circle cx={(COL_X[2] + COL_X[3]) / 2} cy="284" r="5" fill={isChampion ? GOLD_SUM : RED_2F} stroke={INK} strokeWidth="1.6" />
              <g transform={`translate(${COL_X[3]}, ${brickY})`}>
                {isChampion ? (
                  <text x="0" y="12" textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={GOLD_SUM} stroke={INK} strokeWidth="5.5" paintOrder="stroke">0</text>
                ) : (
                  <>
                    <rect x="-18" y="-17" width="36" height="34" rx="6" fill="#FFEDD5" stroke={ORANGE} strokeWidth="2.6" />
                    <text x="0" y="10" textAnchor="middle" className="font-mono-num font-bold" fontSize="28" fill={ORANGE}>0</text>
                  </>
                )}
              </g>
            </g>
          )}

          {hopP > 0 && renderDecimalHopArcs(4, 2, hopP, 294, isChampion)}

          {renderJollaman(jx, jy, 0, 0.74, step === 0 ? 0.64 : 0.74, isChampion, isChampion, {
            pose: jpose,
            hideLeftArm: hideL,
            armLeftXY: armL,
            carryNode:
              step === 3 && p >= 0.15 && p < 0.62
                ? renderMiniCard(0, 0, '0', '#FFEDD5', ORANGE, ORANGE, { width: 28, height: 24, fontSize: 13 })
                : undefined,
            bonkHammer:
              step === 2 && p < 0.35
                ? { swing: Math.sin(clamp01(p / 0.33) * Math.PI) }
                : undefined,
          })}
        </g>
      );
    }

    // -----------------------------------------------------------------------
    // 8) 2.5 × 0.4 = 1 (Bonk 0.01 + Hop 2 for 1.00 + Slash both trailing 0s!)
    // -----------------------------------------------------------------------
    const show100 = step === 1 || (step === 3 && p >= 0.42) || step >= 4;
    const showWrong001 = step === 2 || (step === 3 && p < 0.3);
    const hopP = step === 3 && p >= 0.48 ? clamp01((p - 0.48) / 0.42) : step >= 4 ? 1 : 0;
    const showDot100 = (step === 3 && p >= 0.78) || step >= 4;
    const cutTrailingZeros = step === 4 && p >= 0.25;
    const slashZ = step === 4 ? clamp01((p - 0.25) / 0.28) : 0;

    let tzJx: number = 310;
    let tzJy: number = 332;
    let tzRot = 0;
    let tzPose: DecJollaPose = 'normal';
    let tzArmL: [number, number] | undefined;
    let tzHideL = false;

    if (step === 1) {
      if (p < 0.3) {
        const t = easeOutCubic(p / 0.3);
        tzJx = lerp(310, COL_X[4] + 10, t);
        tzJy = lerp(332, 184, t);
        tzArmL = [-18, -10];
      } else {
        const t = clamp01((p - 0.3) / 0.35);
        tzJx = lerp(COL_X[4] + 10, 310, t);
        tzJy = lerp(184, 332, t);
      }
    } else if (step === 2) {
      tzPose = 'panic';
    } else if (step === 3) {
      if (p < 0.32) {
        tzHideL = true;
        tzPose = 'strain';
      } else if (p >= 0.48 && p < 0.9) {
        const t = easeInOutCubic((p - 0.48) / 0.42);
        tzJx = lerp(310, (COL_X[2] + COL_X[3]) / 2 + 18, t);
        tzJy = 326 - Math.abs(Math.sin(t * Math.PI * 2)) * 30;
        tzPose = 'strain';
      } else {
        tzJx = 310;
        tzPose = 'happy';
      }
    } else if (step === 4) {
      if (p < 0.5) {
        const t = easeInOutCubic(p / 0.5);
        tzJx = lerp(310, COL_X[3] + 22, t);
        tzJy = 326 - Math.sin(t * Math.PI) * 58;
        tzRot = -12 * Math.sin(t * Math.PI);
        tzArmL = [-24, 14];
        tzPose = 'strain';
      } else {
        tzJx = 310;
        tzJy = isChampion ? 326 - Math.abs(Math.sin(p * Math.PI * 2)) * 10 : 332;
      }
    }

    return (
      <g>
        <text x={COL_X[3]} y="138" textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={INK} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">2</text>
        <text x={(COL_X[3] + COL_X[4]) / 2} y="140" textAnchor="middle" className="font-mono-num font-bold" fontSize="40" fill={RED_2F} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">.</text>
        <text x={COL_X[4]} y="138" textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={INK} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">5</text>

        <text x={COL_X[0]} y="202" textAnchor="middle" className="font-mono-num font-bold" fontSize="28" fill={INK} stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">×</text>
        <text x={COL_X[3]} y="204" textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={BLUE_1F} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">0</text>
        <text x={(COL_X[3] + COL_X[4]) / 2} y="206" textAnchor="middle" className="font-mono-num font-bold" fontSize="40" fill={RED_2F} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">.</text>
        <text x={COL_X[4]} y="204" textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={BLUE_1F} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">4</text>

        <line x1="60" y1="220" x2="306" y2="220" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
        <line x1="60" y1="220" x2="306" y2="220" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />

        {(showWrong001 || (step === 3 && p >= 0.3 && p < 0.78)) && (() => {
          const trapFling = step === 3 ? seg(p, 0.3, 0.76) : 0;
          return (
            <g
              transform={`translate(${-trapFling * 145}, ${-trapFling * 62 + trapFling * trapFling * 135}) rotate(${-trapFling * 340}, ${COL_X[3]}, 280)`}
              opacity={clamp01(1 - trapFling * 0.95)}
            >
              <text x={COL_X[2]} y="286" textAnchor="middle" className="font-mono-num font-bold" fontSize="38" fill={RED_2F} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">0</text>
              <text x={(COL_X[2] + COL_X[3]) / 2} y="286" textAnchor="middle" className="font-mono-num font-bold" fontSize="38" fill={RED_2F}>.</text>
              <text x={COL_X[3]} y="286" textAnchor="middle" className="font-mono-num font-bold" fontSize="38" fill={RED_2F} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">0</text>
              <text x={COL_X[4]} y="286" textAnchor="middle" className="font-mono-num font-bold" fontSize="38" fill={RED_2F} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">1</text>
              {step === 2 && (
                <g transform="translate(78, 306)">
                  <rect x="0" y="0" width="210" height="26" rx="5" fill="#FEE2E2" stroke={RED_2F} strokeWidth="2" />
                  <text x="105" y="18" textAnchor="middle" className="font-game" fontSize="11.2" fill={RED_2F}>
                    0 먼저 지우면 0.01 대참사 ❌!!
                  </text>
                </g>
              )}
            </g>
          );
        })()}

        {step === 3 && renderBonkFist(tzJx - 6, tzJy + 10, COL_X[3], 274, p, 0.06, 0.3)}
        {step === 3 && renderShatterShards(COL_X[3], 274, p, 0.2, 0.52)}

        {show100 && (() => {
          const zFling1 = step === 4 ? seg(p, 0.44, 0.9) : 0;
          const zFling2 = step === 4 ? seg(p, 0.48, 0.94) : 0;
          return (
            <g>
              <text x={COL_X[2]} y="286" textAnchor="middle" className="font-mono-num font-bold" fontSize={isChampion ? '44' : '38'} fill={isChampion ? GOLD_SUM : BLUE_1F} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5.5" paintOrder="stroke">1</text>
              {zFling1 < 0.98 && (
                <g transform={`translate(${COL_X[3] + zFling1 * 90}, ${286 - zFling1 * 72 + zFling1 * zFling1 * 145}) rotate(${zFling1 * 360})`} opacity={clamp01(1 - zFling1 * 0.9)}>
                  <text x="0" y="0" textAnchor="middle" className="font-mono-num font-bold" fontSize="38" fill={cutTrailingZeros ? '#94A3B8' : BLUE_1F} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">0</text>
                </g>
              )}
              {zFling2 < 0.98 && (
                <g transform={`translate(${COL_X[4] + zFling2 * 115}, ${286 - zFling2 * 64 + zFling2 * zFling2 * 140}) rotate(${-zFling2 * 390})`} opacity={clamp01(1 - zFling2 * 0.9)}>
                  <text x="0" y="0" textAnchor="middle" className="font-mono-num font-bold" fontSize="38" fill={cutTrailingZeros ? '#94A3B8' : BLUE_1F} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">0</text>
                </g>
              )}
              {cutTrailingZeros && zFling1 < 0.4 && (
                <>
                  <line x1={COL_X[3] - 13} y1="292" x2={lerp(COL_X[3] - 13, COL_X[3] + 13, slashZ)} y2={lerp(292, 256, slashZ)} stroke={RED_2F} strokeWidth="3.6" strokeLinecap="round" />
                  <line x1={COL_X[4] - 13} y1="292" x2={lerp(COL_X[4] - 13, COL_X[4] + 13, slashZ)} y2={lerp(292, 256, slashZ)} stroke={RED_2F} strokeWidth="3.6" strokeLinecap="round" />
                </>
              )}
            </g>
          );
        })()}

        {hopP > 0 && renderDecimalHopArcs(4, 2, hopP, 294, isChampion)}
        {showDot100 && (
          <circle
            cx={(COL_X[2] + COL_X[3]) / 2}
            cy="284"
            r="5.2"
            fill={cutTrailingZeros ? '#94A3B8' : RED_2F}
            opacity={cutTrailingZeros && isChampion ? 0.32 : 1}
            stroke={INK}
            strokeWidth="1.6"
          />
        )}

        {step === 1 && renderImpactBurst(COL_X[3], 276, seg(p, 0.35, 0.64), '탁!', BLUE_1F, 0.88)}
        {step === 2 && renderImpactBurst(COL_X[3], 266, seg(p, 0.28, 0.58), '땡!', RED_2F, 0.94)}
        {step === 3 && renderImpactBurst(COL_X[3], 262, seg(p, 0.18, 0.48), '빡!', RED_2F, 1.02)}
        {step === 3 && renderImpactBurst((COL_X[2] + COL_X[3]) / 2, 272, seg(p, 0.8, 0.99), '콕!', EMERALD, 0.9)}
        {step === 4 && renderImpactBurst(COL_X[3] + 24, 266, seg(p, 0.25, 0.56), '싹뚝!', RED_2F, 0.96)}
        {isChampion && renderImpactBurst(COL_X[2] + 18, 266, seg(p, 0.72, 0.96), '쾅!', '#D97706', 0.95)}

        {step === 4 && p >= 0.65 && (
          <g transform="translate(75, 326)">
            <rect x="0" y="0" width="194" height="28" rx="6" fill="#FEF08A" stroke="#D97706" strokeWidth="2.2" />
            <text x="97" y="19" textAnchor="middle" className="font-game" fontSize="12" fill="#92400E">
              1.00 찍고 끝 0 삭제 → 1!
            </text>
          </g>
        )}

        {renderJollaman(tzJx, tzJy, tzRot, 0.74, step === 0 ? 0.64 : 0.74, isChampion, isChampion, {
          pose: tzPose,
          hideLeftArm: tzHideL,
          armLeftXY: tzArmL,
          carryNode:
            step === 1 && p >= 0.22 && p < 0.6
              ? renderMiniCard(0, 0, '100', '#DBEAFE', BLUE_1F, BLUE_1F, { width: 42, height: 24, fontSize: 13 })
              : undefined,
          bonkHammer:
            step === 3 && p < 0.32
              ? { swing: Math.sin(clamp01(p / 0.3) * Math.PI) }
              : undefined,
        })}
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
            aria-label={`${config.problemLabel} 3:4 제이맨 소수의 곱셈 쇼츠`}
          >
            <defs>
              <linearGradient id="jdec-34-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="72%" stopColor="#BAE6FD" />
                <stop offset="100%" stopColor="#E0F2FE" />
              </linearGradient>
              <linearGradient id="jdec-34-night" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0F172A" />
                <stop offset="100%" stopColor="#1E293B" />
              </linearGradient>
            </defs>

            <rect x="0" y="0" width="360" height="480" fill={isChampion ? 'url(#jdec-34-night)' : 'url(#jdec-34-sky)'} />

            {isChampion && (
              <g opacity="0.35">
                <polygon points="180,250 0,0 70,0" fill="#332C14" />
                <polygon points="180,250 135,0 225,0" fill="#332C14" />
                <polygon points="180,250 290,0 360,0" fill="#332C14" />
                <polygon points="180,250 360,120 360,220" fill="#332C14" />
                <polygon points="180,250 0,120 0,220" fill="#332C14" />
              </g>
            )}

            {!isChampion && (
              <g fill="#FFFFFF" opacity="0.72">
                <ellipse cx="64" cy="70" rx="30" ry="13" />
                <ellipse cx="86" cy="64" rx="20" ry="11" />
                <ellipse cx="294" cy="64" rx="32" ry="14" />
                <ellipse cx="316" cy="70" rx="20" ry="10" />
              </g>
            )}

            <text
              x="332"
              y="26"
              textAnchor="end"
              className="font-mono-num font-bold"
              fontSize="10.5"
              fill={isChampion ? '#94A3B8' : '#0369A1'}
            >
              haebolclass
            </text>
            <g transform="translate(343, 21) scale(0.3)">
              <circle cx="0" cy="0" r="11" fill="none" stroke={isChampion ? GOLD_SUM : '#0369A1'} strokeWidth="4" />
              <line x1="0" y1="11" x2="0" y2="28" stroke={isChampion ? GOLD_SUM : '#0369A1'} strokeWidth="4" />
              <line x1="-10" y1="18" x2="10" y2="14" stroke={isChampion ? GOLD_SUM : '#0369A1'} strokeWidth="4" />
            </g>

            {/* Rolling Hills */}
            <path d="M 0 388 Q 100 374 200 385 T 360 378 L 360 480 L 0 480 Z" fill={isChampion ? '#1E293B' : '#4ADE80'} />
            <path d="M 0 404 Q 150 394 360 402 L 360 480 L 0 480 Z" fill={isChampion ? '#0F172A' : '#22C55E'} />

            {/* Column Guide Rails */}
            {COL_X.map((cx, idx) => (
              <line
                key={`dr-${idx}`}
                x1={cx}
                y1="52"
                x2={cx}
                y2="424"
                stroke={isChampion ? 'rgba(250,204,21,0.14)' : 'rgba(255,255,255,0.52)'}
                strokeWidth="1.4"
                strokeDasharray="4 4"
              />
            ))}

            {/* Red Siren */}
            {showRedSirenNow && (() => {
              const spinRad = p * Math.PI * 10;
              const sweepX = Math.sin(spinRad) * 26;
              const sweepUp = -16 - Math.abs(Math.cos(spinRad)) * 18;
              return (
                <g transform="translate(52, 118)">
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
              {renderSceneSvg()}
              {isChampion && renderChampionSparks(308, 326, p)}
            </g>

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
            accentColor="violet"
          />
        </div>
      </div>
    </div>
  );
};
