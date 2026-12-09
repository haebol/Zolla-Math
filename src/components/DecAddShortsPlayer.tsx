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

type JollamanPose = 'normal' | 'panic' | 'strain' | 'happy';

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
  legRight?: [number, number]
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
          { step: 0, tipBar: '0단계 · 1.4 + 0.25! 먼저 두 소수점을 세로 일렬로 맞춰!' },
          { step: 1, tipBar: '1단계 · 소수점 빨간 줄에 딱! 빈칸엔 주황 0 채워 1.40!' },
          { step: 2, tipBar: '2단계 · 오른쪽부터 0+5=5, 4+2=6! 소수점 그대로 콕!' },
          { step: 3, tipBar: '3단계 · 일의 자리 1+0=1 → 정답 1.65 완성!!' },
          { step: 4, tipBar: '4단계 · 검산: 1.65 − 0.25 = 1.4 ✓ 소수점 줄맞춤 정복!' },
        ];
      case 'decadd_right_align_trap':
        return [
          { step: 0, tipBar: '0단계 · 1.4 + 0.25! 곱셈처럼 오른쪽 끝 맞추면 어떻게 될까?' },
          { step: 1, tipBar: '1단계(경보) · 앗! 끝 맞추면 0.39 ❌ 대참사! 삐용+꿀밤!' },
          { step: 2, tipBar: '2단계 · 소수점 빨간 줄에 맞춰 1.40 + 0.25 = 1.65 ⭕!' },
          { step: 3, tipBar: '3단계 · 검산: 곱셈만 끝맞춤, 덧뺄셈은 소수점 줄맞춤 ✓!' },
        ];
      case 'decadd_07_p_08':
        return [
          { step: 0, tipBar: '0단계 · 0.7 + 0.8! 소수점 아래가 10을 넘으면 어떻게 될까?' },
          { step: 1, tipBar: '1단계 · 7+8=15! 0.1이 10개 모이면 자연수 1로 점프↑!' },
          { step: 2, tipBar: '2단계 · 소수점 그대로 콕! 일의 자리 1+0+0=1 → 1.5!' },
          { step: 3, tipBar: '3단계 · 검산: 0.1이 15개 모이면 1.5 ✓ 받아올림 마스터!' },
        ];
      case 'decadd_135_p_065':
        return [
          { step: 0, tipBar: '0단계 · 1.35 + 0.65! 도미노 받아올림 뒤 끝 0 처리!' },
          { step: 1, tipBar: '1단계 · 둘째 자리 5+5=10 → 0 쓰고 첫째 자리로 1 점프!' },
          { step: 2, tipBar: '2단계 · 1+3+6=10 → 0 쓰고 자연수 1 점프 → 2.00!' },
          { step: 3, tipBar: '3단계 · 소수 맨 끝 0 두 개(.00) 쓱싹 삭제 → 딱 자연수 2!' },
          { step: 4, tipBar: '4단계 · 검산: 1.35 + 0.65 = 2 ✓ 끝 0 정리 클리어!' },
        ];
      case 'decadd_24_p_137':
        return [
          { step: 0, tipBar: '0단계 · 2.4 + 1.37! 소수 자릿수가 다를 땐 어떻게 맞출까?' },
          { step: 1, tipBar: '1단계 · 짧은 2.4 뒤에 주황 0 벽돌 소환 → 2.40 변신!' },
          { step: 2, tipBar: '2단계 · 0+7=7, 4+3=7! 소수점 빨간 줄 그대로 내려 콕!' },
          { step: 3, tipBar: '3단계 · 일의 자리 2+1=3 → 정답 3.77 완성!!' },
          { step: 4, tipBar: '4단계 · 검산: 3.77 − 1.37 = 2.4 ✓ 0 채우기 마스터!' },
        ];
      case 'decadd_15_m_08':
        return [
          { step: 0, tipBar: '0단계 · 1.5 − 0.8! 5에서 8 못 빼니 윗자리에서 받아내림!' },
          { step: 1, tipBar: '1단계 · 일의 자리 1 지우고 0! 받아내린 +10 합쳐 15!' },
          { step: 2, tipBar: '2단계 · 15−8=7! 소수점 앞 남은 0 꼭 적어야 0.7!' },
          { step: 3, tipBar: '3단계 · 검산: 0.8 + 0.7 = 1.5 ✓ 받아내림 기본 정복!' },
        ];
      case 'decadd_32_m_145':
        return [
          { step: 0, tipBar: '0단계 · 3.2 − 1.45! 자릿수 다를 땐 먼저 0부터 채워!' },
          { step: 1, tipBar: '1단계 · 3.20 변신! 2→1 받아내려 10−5=5 완성!' },
          { step: 2, tipBar: '2단계 · 3→2 받아내려 11−4=7, 점 콕! 2−1=1 → 1.75!' },
          { step: 3, tipBar: '3단계 · 검산: 1.45 + 1.75 = 3.2 ✓ 연쇄 받아내림!' },
        ];
      case 'decadd_drop_digit_trap':
        return [
          { step: 0, tipBar: '0단계 · 3.2 − 1.45! 위 칸이 비었다고 5를 그냥 내리면?' },
          { step: 1, tipBar: '1단계(경보) · 1.85 ❌ 쓰면 삐용+꿀밤! 0−5 받아내림!' },
          { step: 2, tipBar: '2단계 · 3.20 채우고 연쇄 받아내림(2·11·10) → 1.75 ⭕!' },
          { step: 3, tipBar: '3단계 · 검산: 위 칸 비면 무조건 0−5 계산 ✓ 함정 탈출!' },
        ];
      case 'decadd_3_m_145':
        return [
          { step: 0, tipBar: '0단계 · 3 − 1.45! 자연수 3 뒤엔 숨은 .00이 잠자고 있어!' },
          { step: 1, tipBar: '1단계 · 자연수 3 뒤에 점(.)과 .00 마법 소환 → 3.00!' },
          { step: 2, tipBar: '2단계 · 2·9·10 받아내림! 10−5=5, 9−4=5, 2−1=1 → 1.55!' },
          { step: 3, tipBar: '3단계 · 검산: 1.45 + 1.55 = 3 ✓ 자연수−소수 마법!' },
        ];
      case 'decadd_whole_sub_trap':
        return [
          { step: 0, tipBar: '0단계 · 3 − 1.45! 3−1=2 뒤에 .45를 그대로 붙이면?' },
          { step: 1, tipBar: '1단계(경보) · 2.45 ❌ 쓰면 삐용+꿀밤! 0.45 안 뺐어!' },
          { step: 2, tipBar: '2단계 · 3.00 변신 뒤 2·9·10 받아내림 → 정답 1.55 ⭕!' },
          { step: 3, tipBar: '3단계 · 검산: 자연수는 .00 붙여 빼기 ✓ 오답 1위 탈출!' },
        ];
    }
  }, [lessonId]);

  const maxStep = stepsMeta.length - 1;
  const activeMeta = stepsMeta[Math.min(step, maxStep)] ?? stepsMeta[0];
  const isChampion = step === maxStep;

  const isTrapWarningStep = useMemo(() => {
    if (
      lessonId === 'decadd_right_align_trap' ||
      lessonId === 'decadd_drop_digit_trap' ||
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
    if (s === 0) return 2200 * factor;
    if (s === maxStep) return 3800 * factor;
    if (
      (lessonId === 'decadd_right_align_trap' ||
        lessonId === 'decadd_drop_digit_trap' ||
        lessonId === 'decadd_whole_sub_trap') &&
      s === 1
    ) {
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

  const verifyEquationText = useMemo(() => {
    switch (lessonId) {
      case 'decadd_14_p_025':
        return '1.65 − 0.25 = 1.4 ✓';
      case 'decadd_right_align_trap':
        return '덧뺄셈 = 소수점 줄맞춤 ✓';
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
            jLegs ? [-jLegs[0], jLegs[1]] : undefined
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

              {step === 1 && !isBrokenTrap && (
                <g>
                  {renderDigit(COL_ONES_X, ANS_Y, '0', RED_WARN, false)}
                  {renderDotMark(DOT_X, ANS_Y, RED_WARN, false)}
                  {renderDigit(COL_TENTH_X, ANS_Y, '3', RED_WARN, false)}
                  {renderDigit(COL_HUND_X, ANS_Y, '9', RED_WARN, false)}
                  <rect x="108" y="264" width="174" height="52" rx="8" fill="none" stroke={RED_WARN} strokeWidth="2.8" strokeDasharray="5 3" />
                </g>
              )}
            </g>
          )}

          {step === 1 && renderBonkFist(82, 286, 196, 290, p, 0.34, 0.64)}
          {step === 1 && renderShatterShards(196, 290, p, 0.50, 0.90)}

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
            jLegs ? [-jLegs[0], jLegs[1]] : undefined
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
            jLegs ? [-jLegs[0], jLegs[1]] : undefined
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
            <g opacity={slashTrailing ? 0.38 : 1}>
              {renderDotMark(DOT_X, ANS_Y, isChampion ? GOLD_SUM : RED_WARN, isChampion)}
            </g>
          )}
          {showAns0a && (
            <g opacity={slashTrailing ? 0.35 : 1}>
              {renderDigit(COL_TENTH_X, ANS_Y, '0', mainTxt, isChampion, 42, slashTrailing)}
            </g>
          )}
          {showAns0b && (
            <g opacity={slashTrailing ? 0.35 : 1}>
              {renderDigit(COL_HUND_X, ANS_Y, '0', mainTxt, isChampion, 42, slashTrailing)}
            </g>
          )}

          {showClean2 && (
            <g transform="translate(226, 292)">
              <rect x="-46" y="-22" width="92" height="36" rx="8" fill="#ECFDF5" stroke={EMERALD} strokeWidth="2.4" />
              <text x="0" y="3" textAnchor="middle" className="font-game" fontSize="15.5" fill={EMERALD}>
                → 딱 2!
              </text>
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
            (step === 1 || step === 2) && p < 0.85,
            undefined,
            step === 3 && p < 0.6 ? [22, -4] : undefined,
            jLegs,
            jLegs ? [-jLegs[0], jLegs[1]] : undefined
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
            jLegs ? [-jLegs[0], jLegs[1]] : undefined
          )}
        </g>
      );
    }

    // -----------------------------------------------------------------------
    // 6. 1.5 - 0.8 = 0.7 (뺄셈 받아내림 + 0. 사수)
    // -----------------------------------------------------------------------
    if (lessonId === 'decadd_15_m_08') {
      const borrowed = (step === 1 && p >= 0.25) || step >= 2;
      const showAns7 = (step === 2 && p >= 0.2) || step >= 3;
      const showAnsDot = (step === 2 && p >= 0.5) || step >= 3;
      const showZeroAns = (step === 2 && p >= 0.65) || step >= 3;

      let jX = 284;
      let jY = 392;
      let jPose: JollamanPose = 'normal';
      let jLegs: [number, number] | undefined;

      if (step === 0) {
        jY = 392 - Math.abs(Math.sin(p * Math.PI)) * 6;
      } else if (step === 1) {
        jX = lerp(COL_ONES_X, COL_TENTH_X, Math.sin(p * Math.PI));
        jY = 392 - Math.sin(p * Math.PI) * 140;
        jPose = 'strain';
        if (p > 0.1 && p < 0.9) jLegs = [-12, 48];
      } else if (step === 2) {
        jX = lerp(COL_TENTH_X, COL_ONES_X, easeInOutCubic(p));
        jY = 392 - Math.sin(p * Math.PI) * 90;
        jPose = 'happy';
        if (p > 0.1 && p < 0.9) jLegs = [-11, 48];
      } else {
        jX = 284;
        jY = 376 - Math.abs(Math.sin(p * Math.PI * 3)) * 20;
      }

      return (
        <g>
          {renderDotRail(true)}
          {borrowed && (
            <g>
              {renderBorrowBadge(COL_ONES_X, BORROW_Y, '0', BLUE_P, isChampion)}
              {renderBorrowBadge(COL_TENTH_X, BORROW_Y, '15', ORANGE, isChampion)}
            </g>
          )}

          {renderDigit(COL_ONES_X, ROW1_Y, '1', mainTxt, isChampion, 42, borrowed)}
          {renderDotMark(DOT_X, ROW1_Y, RED_WARN, isChampion)}
          {renderDigit(COL_TENTH_X, ROW1_Y, '5', mainTxt, isChampion, 42, borrowed)}

          {renderOperatorCircle('−', ROW2_Y, isChampion)}
          {renderDigit(COL_ONES_X, ROW2_Y, '0', mainTxt, isChampion)}
          {renderDotMark(DOT_X, ROW2_Y, RED_WARN, isChampion)}
          {renderDigit(COL_TENTH_X, ROW2_Y, '8', mainTxt, isChampion)}

          {renderHorizontalBar(48, 250, LINE_Y, isChampion)}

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
            step === 1 && p < 0.85,
            undefined,
            undefined,
            jLegs,
            jLegs ? [-jLegs[0], jLegs[1]] : undefined
          )}
        </g>
      );
    }

    // -----------------------------------------------------------------------
    // 7. 3.2 - 1.45 = 1.75 (자릿수 다른 연쇄 받아내림)
    // -----------------------------------------------------------------------
    if (lessonId === 'decadd_32_m_145') {
      const showZeroBrick = step >= 1;
      const liftT = step === 1 ? clamp01(p / 0.35) : 1;
      const zeroBrickY =
        step === 1 && p < 0.35 ? lerp(346, ROW1_Y - 12, easeOutCubic(liftT)) - Math.sin(liftT * Math.PI) * 28 : ROW1_Y - 12;
      const borrow1 = (step === 1 && p >= 0.32) || step >= 2;
      const showAns5 = (step === 1 && p >= 0.68) || step >= 2;
      const borrow2 = (step === 2 && p >= 0.18) || step >= 3;
      const showAns7 = (step === 2 && p >= 0.5) || step >= 3;
      const showAnsDot = (step === 2 && p >= 0.68) || step >= 3;
      const showAns1 = (step === 2 && p >= 0.82) || step >= 3;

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
        jPose = 'strain';
        if (carryT > 0.05 && carryT < 0.9) jLegs = [-12, 48];
      } else if (step === 2) {
        const hopT = easeInOutCubic(p);
        jX = lerp(COL_HUND_X, COL_ONES_X, hopT);
        jY = 392 - Math.sin(hopT * Math.PI) * 130;
        jPose = 'happy';
        if (hopT > 0.1 && hopT < 0.9) jLegs = [-11, 48];
      } else {
        jX = 308;
        jY = 376 - Math.abs(Math.sin(p * Math.PI * 3)) * 20;
      }

      return (
        <g>
          {renderDotRail(true)}
          {borrow1 && (
            <g>
              {renderBorrowBadge(COL_TENTH_X, BORROW_Y, borrow2 ? '11' : '1', ORANGE, isChampion)}
              {renderBorrowBadge(COL_HUND_X, BORROW_Y, '10', RED_WARN, isChampion)}
            </g>
          )}
          {borrow2 && renderBorrowBadge(COL_ONES_X, BORROW_Y, '2', BLUE_P, isChampion)}

          {renderDigit(COL_ONES_X, ROW1_Y, '3', mainTxt, isChampion, 42, borrow2)}
          {renderDotMark(DOT_X, ROW1_Y, RED_WARN, isChampion)}
          {renderDigit(COL_TENTH_X, ROW1_Y, '2', mainTxt, isChampion, 42, borrow1)}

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
          {showZeroBrick && renderZeroBrick(COL_HUND_X, zeroBrickY, isChampion, 1, 'orange')}

          {renderOperatorCircle('−', ROW2_Y, isChampion)}
          {renderDigit(COL_ONES_X, ROW2_Y, '1', mainTxt, isChampion)}
          {renderDotMark(DOT_X, ROW2_Y, RED_WARN, isChampion)}
          {renderDigit(COL_TENTH_X, ROW2_Y, '4', mainTxt, isChampion)}
          {renderDigit(COL_HUND_X, ROW2_Y, '5', mainTxt, isChampion)}

          {renderHorizontalBar(48, 294, LINE_Y, isChampion)}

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
            step === 1 && p < 0.72,
            undefined,
            undefined,
            jLegs,
            jLegs ? [-jLegs[0], jLegs[1]] : undefined
          )}
        </g>
      );
    }

    // -----------------------------------------------------------------------
    // 8. 3.2 - 1.45 함정 (1.85 ❌ → 1.75 ⭕)
    // -----------------------------------------------------------------------
    if (lessonId === 'decadd_drop_digit_trap') {
      const showTrapDigits = step === 0 || (step === 1 && p < 0.54);
      const showFixed = step >= 2;
      const borrowDone = (step === 2 && p >= 0.32) || step >= 3;
      const showCorrectAns = (step === 2 && p >= 0.62) || step >= 3;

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
        const hopT = easeInOutCubic(p);
        jX = lerp(COL_HUND_X, COL_ONES_X, hopT);
        jY = 392 - Math.sin(hopT * Math.PI) * 130;
        jPose = 'happy';
        if (hopT > 0.1 && hopT < 0.9) jLegs = [-11, 48];
      } else {
        jX = 308;
        jY = 376 - Math.abs(Math.sin(p * Math.PI * 3)) * 20;
      }

      return (
        <g>
          {renderDotRail(true)}

          {showTrapDigits && (
            <g>
              {renderDigit(COL_ONES_X, ROW1_Y, '3', mainTxt, isChampion)}
              {renderDotMark(DOT_X, ROW1_Y, RED_WARN, isChampion)}
              {renderDigit(COL_TENTH_X, ROW1_Y, '2', mainTxt, isChampion)}

              {renderOperatorCircle('−', ROW2_Y, isChampion)}
              {renderDigit(COL_ONES_X, ROW2_Y, '1', mainTxt, isChampion)}
              {renderDotMark(DOT_X, ROW2_Y, RED_WARN, isChampion)}
              {renderDigit(COL_TENTH_X, ROW2_Y, '4', mainTxt, isChampion)}
              {renderDigit(COL_HUND_X, ROW2_Y, '5', mainTxt, isChampion)}
              {renderHorizontalBar(48, 294, LINE_Y, isChampion)}

              {step === 1 && (
                <g>
                  <path d={`M ${COL_HUND_X} ${ROW2_Y + 8} L ${COL_HUND_X} ${ANS_Y - 34}`} stroke={RED_WARN} strokeWidth="2.8" strokeDasharray="4 3" />
                  {renderDigit(COL_ONES_X, ANS_Y, '1', RED_WARN, false)}
                  {renderDotMark(DOT_X, ANS_Y, RED_WARN, false)}
                  {renderDigit(COL_TENTH_X, ANS_Y, '8', RED_WARN, false)}
                  {renderDigit(COL_HUND_X, ANS_Y, '5', RED_WARN, false)}
                  <rect x="108" y="264" width="174" height="52" rx="8" fill="none" stroke={RED_WARN} strokeWidth="2.8" strokeDasharray="5 3" />
                </g>
              )}
            </g>
          )}

          {step === 1 && renderBonkFist(82, 286, 196, 290, p, 0.34, 0.64)}
          {step === 1 && renderShatterShards(196, 290, p, 0.50, 0.90)}

          {showFixed && (
            <g>
              {borrowDone && (
                <g>
                  {renderBorrowBadge(COL_ONES_X, BORROW_Y, '2', BLUE_P, isChampion)}
                  {renderBorrowBadge(COL_TENTH_X, BORROW_Y, '11', ORANGE, isChampion)}
                  {renderBorrowBadge(COL_HUND_X, BORROW_Y, '10', RED_WARN, isChampion)}
                </g>
              )}
              {renderDigit(COL_ONES_X, ROW1_Y, '3', mainTxt, isChampion, 42, borrowDone)}
              {renderDotMark(DOT_X, ROW1_Y, RED_WARN, isChampion)}
              {renderDigit(COL_TENTH_X, ROW1_Y, '2', mainTxt, isChampion, 42, borrowDone)}
              {renderZeroBrick(COL_HUND_X, ROW1_Y - 12, isChampion, 1, 'orange')}

              {renderOperatorCircle('−', ROW2_Y, isChampion)}
              {renderDigit(COL_ONES_X, ROW2_Y, '1', mainTxt, isChampion)}
              {renderDotMark(DOT_X, ROW2_Y, RED_WARN, isChampion)}
              {renderDigit(COL_TENTH_X, ROW2_Y, '4', mainTxt, isChampion)}
              {renderDigit(COL_HUND_X, ROW2_Y, '5', mainTxt, isChampion)}
              {renderHorizontalBar(48, 294, LINE_Y, isChampion)}

              {showCorrectAns && (
                <g>
                  {renderDigit(COL_ONES_X, ANS_Y, '1', ansTxt, isChampion)}
                  {renderDotMark(DOT_X, ANS_Y, isChampion ? GOLD_SUM : RED_WARN, isChampion)}
                  {renderDigit(COL_TENTH_X, ANS_Y, '7', ansTxt, isChampion)}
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
            jLegs ? [-jLegs[0], jLegs[1]] : undefined
          )}
        </g>
      );
    }

    // -----------------------------------------------------------------------
    // 9. 3 - 1.45 = 1.55 (자연수 뒤 .00 마법)
    // -----------------------------------------------------------------------
    if (lessonId === 'decadd_3_m_145') {
      const showMagicDot = (step === 1 && p >= 0.15) || step >= 2;
      const showMagicZeros = (step === 1 && p >= 0.35) || step >= 2;
      const borrowDone = (step === 2 && p >= 0.25) || step >= 3;
      const showAns5b = (step === 2 && p >= 0.5) || step >= 3;
      const showAns5a = (step === 2 && p >= 0.68) || step >= 3;
      const showAnsDot = (step === 2 && p >= 0.78) || step >= 3;
      const showAns1 = (step === 2 && p >= 0.88) || step >= 3;

      let jX = 308;
      let jY = 392;
      let jPose: JollamanPose = 'normal';
      let jLegs: [number, number] | undefined;

      if (step === 0) {
        jY = 392 - Math.abs(Math.sin(p * Math.PI)) * 6;
      } else if (step === 1) {
        const arcT = easeInOutCubic(p);
        jX = lerp(DOT_X, COL_HUND_X, arcT);
        jY = 392 - Math.sin(arcT * Math.PI) * 140;
        jPose = 'strain';
        if (arcT > 0.1 && arcT < 0.9) jLegs = [-12, 48];
      } else if (step === 2) {
        const hopT = easeInOutCubic(p);
        jX = lerp(COL_HUND_X, COL_ONES_X, hopT);
        jY = 392 - Math.sin(hopT * Math.PI) * 130;
        jPose = 'happy';
        if (hopT > 0.1 && hopT < 0.9) jLegs = [-11, 48];
      } else {
        jX = 308;
        jY = 376 - Math.abs(Math.sin(p * Math.PI * 3)) * 20;
      }

      return (
        <g>
          {renderDotRail(true)}
          {borrowDone && (
            <g>
              {renderBorrowBadge(COL_ONES_X, BORROW_Y, '2', BLUE_P, isChampion)}
              {renderBorrowBadge(COL_TENTH_X, BORROW_Y, '9', ORANGE, isChampion)}
              {renderBorrowBadge(COL_HUND_X, BORROW_Y, '10', RED_WARN, isChampion)}
            </g>
          )}

          {renderDigit(COL_ONES_X, ROW1_Y, '3', mainTxt, isChampion, 42, borrowDone)}
          {showMagicDot && renderDotMark(DOT_X, ROW1_Y, RED_WARN, isChampion)}
          {showMagicZeros && (
            <g>
              {renderZeroBrick(COL_TENTH_X, ROW1_Y - 12, isChampion, 1, 'orange')}
              {borrowDone && (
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
            step === 1 && p < 0.8,
            undefined,
            undefined,
            jLegs,
            jLegs ? [-jLegs[0], jLegs[1]] : undefined
          )}
        </g>
      );
    }

    // -----------------------------------------------------------------------
    // 10. 3 - 1.45 함정 (2.45 ❌ → 1.55 ⭕)
    // -----------------------------------------------------------------------
    const showTrapDigits = step === 0 || (step === 1 && p < 0.54);
    const showFixed = step >= 2;
    const borrowDone = (step === 2 && p >= 0.35) || step >= 3;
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
      const hopT = easeInOutCubic(p);
      jX = lerp(COL_HUND_X, COL_ONES_X, hopT);
      jY = 392 - Math.sin(hopT * Math.PI) * 130;
      jPose = 'happy';
      if (hopT > 0.1 && hopT < 0.9) jLegs = [-11, 48];
    } else {
      jX = 308;
      jY = 376 - Math.abs(Math.sin(p * Math.PI * 3)) * 20;
    }

    return (
      <g>
        {renderDotRail(true)}

        {showTrapDigits && (
          <g>
            {renderDigit(COL_ONES_X, ROW1_Y, '3', mainTxt, isChampion)}
            {renderOperatorCircle('−', ROW2_Y, isChampion)}
            {renderDigit(COL_ONES_X, ROW2_Y, '1', mainTxt, isChampion)}
            {renderDotMark(DOT_X, ROW2_Y, RED_WARN, isChampion)}
            {renderDigit(COL_TENTH_X, ROW2_Y, '4', mainTxt, isChampion)}
            {renderDigit(COL_HUND_X, ROW2_Y, '5', mainTxt, isChampion)}
            {renderHorizontalBar(48, 294, LINE_Y, isChampion)}

            {step === 1 && (
              <g>
                {renderDigit(COL_ONES_X, ANS_Y, '2', RED_WARN, false)}
                {renderDotMark(DOT_X, ANS_Y, RED_WARN, false)}
                {renderDigit(COL_TENTH_X, ANS_Y, '4', RED_WARN, false)}
                {renderDigit(COL_HUND_X, ANS_Y, '5', RED_WARN, false)}
                <rect x="108" y="264" width="174" height="52" rx="8" fill="none" stroke={RED_WARN} strokeWidth="2.8" strokeDasharray="5 3" />
              </g>
            )}
          </g>
        )}

        {step === 1 && renderBonkFist(82, 286, 196, 290, p, 0.34, 0.64)}
        {step === 1 && renderShatterShards(196, 290, p, 0.50, 0.90)}

        {showFixed && (
          <g>
            {borrowDone && (
              <g>
                {renderBorrowBadge(COL_ONES_X, BORROW_Y, '2', BLUE_P, isChampion)}
                {renderBorrowBadge(COL_TENTH_X, BORROW_Y, '9', ORANGE, isChampion)}
                {renderBorrowBadge(COL_HUND_X, BORROW_Y, '10', RED_WARN, isChampion)}
              </g>
            )}
            {renderDigit(COL_ONES_X, ROW1_Y, '3', mainTxt, isChampion, 42, borrowDone)}
            {renderDotMark(DOT_X, ROW1_Y, RED_WARN, isChampion)}
            {renderZeroBrick(COL_TENTH_X, ROW1_Y - 12, isChampion, 1, 'orange')}
            {borrowDone && (
              <line x1={COL_TENTH_X - 14} y1={ROW1_Y - 26} x2={COL_TENTH_X + 14} y2={ROW1_Y + 2} stroke={RED_WARN} strokeWidth="3.2" strokeLinecap="round" />
            )}
            {renderZeroBrick(COL_HUND_X, ROW1_Y - 12, isChampion, 1, 'orange')}

            {renderOperatorCircle('−', ROW2_Y, isChampion)}
            {renderDigit(COL_ONES_X, ROW2_Y, '1', mainTxt, isChampion)}
            {renderDotMark(DOT_X, ROW2_Y, RED_WARN, isChampion)}
            {renderDigit(COL_TENTH_X, ROW2_Y, '4', mainTxt, isChampion)}
            {renderDigit(COL_HUND_X, ROW2_Y, '5', mainTxt, isChampion)}
            {renderHorizontalBar(48, 294, LINE_Y, isChampion)}

            {showCorrectAns && (
              <g>
                {renderDigit(COL_ONES_X, ANS_Y, '1', ansTxt, isChampion)}
                {renderDotMark(DOT_X, ANS_Y, isChampion ? GOLD_SUM : RED_WARN, isChampion)}
                {renderDigit(COL_TENTH_X, ANS_Y, '5', ansTxt, isChampion)}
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
          jLegs ? [-jLegs[0], jLegs[1]] : undefined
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

            {renderLessonStage()}

            {/* Gold Verification Badge on Champion Step */}
            {isChampion && p >= 0.2 && (
              <g transform="translate(22, 336)" opacity={clamp01((p - 0.2) / 0.25)}>
                <rect x="0" y="0" width="236" height="36" rx="8" fill="#FEF08A" stroke="#CA8A04" strokeWidth="2.6" />
                <text x="118" y="23" textAnchor="middle" className="font-game" fontSize="13.5" fill="#92400E">
                  검산: {verifyEquationText}
                </text>
              </g>
            )}

            {/* Bottom TIP Bar */}
            {(() => {
              const tipLen = activeMeta.tipBar.length;
              const tipFontSize = tipLen > 35 ? 8.8 : tipLen > 31 ? 9.4 : 10.2;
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
