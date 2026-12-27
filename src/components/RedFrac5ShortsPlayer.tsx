import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Gauge, Play, Volume2, VolumeX } from 'lucide-react';
import { cartoonAudio } from '../utils/cartoonAudioEngine';
import { ShortsCompactControlBar } from './ShortsCompactControlBar';

export type RedFrac5LessonId =
  | 'redfrac5_equiv_mul'
  | 'redfrac5_equiv_div'
  | 'redfrac5_reduce_meaning'
  | 'redfrac5_irreducible'
  | 'redfrac5_reduce_gcd'
  | 'redfrac5_common_denom_lcm'
  | 'redfrac5_common_denom_smart_lcm'
  | 'redfrac5_compare_two'
  | 'redfrac5_frac_dec_convert'
  | 'redfrac5_dec_to_frac';

export interface RedFrac5LessonConfig {
  id: RedFrac5LessonId;
  badge: string;
  title: string;
  problemLabel: string;
  summary: string;
}

export const RED_FRAC5_CURRICULUM_LESSONS: readonly RedFrac5LessonConfig[] = [
  {
    id: 'redfrac5_equiv_mul',
    badge: '5-1-4 2차시 · 같은 분수 만들기 ① 곱하기',
    title: '1/3 = 2/6 = 3/9 (위·아래 같은 수 ×)',
    problemLabel: '1/3 = 2/6 = 3/9',
    summary:
      '1/3에 ×2를 붙여 2/6 완성! 다시 1/3에 ×2·×3을 붙인 순간 경광등! 꿀밤으로 ×2를 ×3으로 고쳐 3/9 완성!',
  },
  {
    id: 'redfrac5_equiv_div',
    badge: '5-1-4 3차시 · 같은 분수 만들기 ② 나누기',
    title: '12/20 = 6/10 = 3/5 (위·아래 같은 수 ÷)',
    problemLabel: '12/20 = 6/10 = 3/5',
    summary:
      '12/20에 ÷2를 붙여 6/10 완성! 다시 12/20에 ÷0을 붙인 순간 경광등! 꿀밤으로 ÷0을 ÷4로 고쳐 3/5 완성!',
  },
  {
    id: 'redfrac5_reduce_meaning',
    badge: '5-1-4 4차시 · 약분을 알아볼까요',
    title: '12/16 = 6/8 = 3/4 (공약수로 빗금 약분!)',
    problemLabel: '12/16 = 6/8 = 3/4',
    summary:
      '위 ÷3, 아래 ÷4로 다르게 나누면 크기 파괴 경광등! 1이 아닌 공약수(÷2, ÷4)로 위·아래를 같이 나누어 간단히 약분해요.',
  },
  {
    id: 'redfrac5_irreducible',
    badge: '5-1-4 6차시 · 약분 방법 ① 공약수로 차근차근',
    title: '12/18 = 6/9 = 2/3 (끝이 아냐! 쌍 경고등!)',
    problemLabel: '12/18 = 6/9 = 2/3',
    summary:
      '“약분..뭘로 나누지?” 힌트로 ÷2 빗금 약분 → 6/9 엔딩인 줄 알았더니 쌍 경고등 “끝이 아냐!!” → ÷3으로 2/3 완성!',
  },
  {
    id: 'redfrac5_reduce_gcd',
    badge: '5-1-4 7차시 · 약분 방법 ② 최대공약수로 한 방!',
    title: '12/18 = 2/3 (최대공약수 ÷6 UFO 한 방!)',
    problemLabel: '12/18 = 2/3',
    summary:
      '12와 18의 거꾸로 나눗셈으로 최대공약수 6을 구한 뒤, 최대공약수 빔(÷6)으로 2/3을 한 방에 완성해요.',
  },
  {
    id: 'redfrac5_common_denom_lcm',
    badge: '5-1-4 11차시 · 통분하기 ① 두 분모의 곱',
    title: '(1/3, 3/5) → X자 통분 → (5/15, 9/15)',
    problemLabel: '1/3, 3/5 → 5/15, 9/15',
    summary:
      '“통분..뭘 곱하지?” 힌트(분모끼리 곱해봐!) → 큰 노란 X 두고 15 강조! 5 자리 실수 경광등 수정 후 3×3=9까지 완성해요.',
  },
  {
    id: 'redfrac5_common_denom_smart_lcm',
    badge: '5-1-4 12차시 · 통분하기 ② 최소공배수 통분',
    title: '(1/8, 1/12) → (3/24, 2/24) (가벼운 24!)',
    problemLabel: '1/8, 1/12 → 3/24, 2/24',
    summary:
      '8×12=96은 너무 커! 연필 거꾸로 나눗셈으로 최소공배수 24를 구하고, 기다란 X자 곱으로 (3/24, 2/24)를 차례로 완성해요.',
  },
  {
    id: 'redfrac5_compare_two',
    badge: '5-1-4 14차시 · 두 분수의 크기 비교',
    title: '3/8 vs 5/12 (통분 → 아기 분자 시소 대결)',
    problemLabel: '3/8 < 5/12',
    summary:
      '분모가 다르면 비교 불가 경광등! 연필 거꾸로 나눗셈으로 최소공배수 24를 구하고 긴 X자로 9/24, 10/24를 만든 뒤 시소로 비교해요.',
  },
  {
    id: 'redfrac5_frac_dec_convert',
    badge: '5-1-4 16차시 · [보충] 분수 → 소수로 고치기',
    title: '3/5 = 0.6 · 1/4 = 0.25 (분모 10·100 마법!)',
    problemLabel: '3/5=0.6 / 1/4=0.25',
    summary:
      '분모를 10·100으로 안 바꾸고 바로 소수를 쓰면 경광등! 2×5=10, 4×25=100 짝꿍 수로 분모를 바꾼 뒤 소수로 고쳐요.',
  },
  {
    id: 'redfrac5_dec_to_frac',
    badge: '5-1-4 17차시 · [보충] 소수 → 분수로 고치기',
    title: '0.4 = 2/5 · 0.75 = 3/4 (0 개수 → 약분!)',
    problemLabel: '0.4=2/5 / 0.75=3/4',
    summary:
      '소수점 뒤 칸 수 = 분모의 0 개수! 1칸→10, 2칸→100으로 바꾼 뒤, 75/100에서 멈추지 말고 기약분수(3/4)까지 약분해요.',
  },
] as const;

export function getRedFrac5LessonConfig(id: RedFrac5LessonId): RedFrac5LessonConfig {
  return RED_FRAC5_CURRICULUM_LESSONS.find((l) => l.id === id) ?? RED_FRAC5_CURRICULUM_LESSONS[0];
}

interface RedFrac5ShortsPlayerProps {
  lessonId: RedFrac5LessonId;
  onClose: () => void;
  closeLabel?: string;
  isModal?: boolean;
  previewMode?: boolean;
  previewPaused?: boolean;
}

interface LessonStepMeta {
  step: number;
  tipBar: string;
}

const INK = '#141B29';
const BLUE_P = '#2563EB';
const SKY_ARROW = '#0284C7';
const PINK_ARROW = '#EC4899';
const ORANGE_P = '#EA580C';
const EMERALD_P = '#059669';
const RED_WARN = '#DC2626';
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
const arcY = (t: number, height: number) => -Math.sin(clamp01(t) * Math.PI) * height;
const stageShake = (p: number, hitP: number, amp = 7) => {
  if (p < hitP || p > hitP + 0.16) return { x: 0, y: 0 };
  const decay = 1 - (p - hitP) / 0.16;
  const phase = (p - hitP) * 95;
  return {
    x: Math.sin(phase) * amp * decay,
    y: Math.cos(phase * 1.3) * amp * 0.65 * decay,
  };
};
const slamScale = (t: number) => {
  if (t <= 0) return { sx: 0.72, sy: 0.72 };
  if (t < 0.35) {
    const k = t / 0.35;
    return { sx: lerp(0.8, 1.22, k), sy: lerp(0.8, 0.78, k) };
  }
  const k = easeOutBack((t - 0.35) / 0.65);
  return { sx: lerp(1.22, 1, k), sy: lerp(0.78, 1, k) };
};

export const RedFrac5ShortsPlayer: React.FC<RedFrac5ShortsPlayerProps> = ({
  lessonId,
  onClose,
  closeLabel = '목록',
  isModal = false,
  previewMode = false,
  previewPaused = false,
}) => {
  const config = getRedFrac5LessonConfig(lessonId);

  const [step, setStep] = useState<number>(previewMode ? 1 : 0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [slowMode, setSlowMode] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(!previewMode);
  const [blinkOn, setBlinkOn] = useState<boolean>(true);
  const [animProgress, setAnimProgress] = useState<number>(0);

  const effectiveSound = soundEnabled && !previewMode;
  const effectivePlaying = isPlaying && !previewPaused;

  const animAudioCueRef = useRef<Set<string>>(new Set());
  const animProgressRef = useRef<number>(0);
  const pendingSeekProgressRef = useRef<number | null>(null);
  const lastAnimStepKeyRef = useRef<string>('');

  useEffect(() => {
    pendingSeekProgressRef.current = 0;
    animProgressRef.current = 0;
    lastAnimStepKeyRef.current = '';
    setStep(previewMode ? 1 : 0);
    setAnimProgress(0);
    setIsPlaying(true);
  }, [lessonId, previewMode]);

  const stepsMeta = useMemo<LessonStepMeta[]>(() => {
    if (lessonId === 'redfrac5_equiv_mul') {
      return [
        { step: 0, tipBar: '0단계 · 1/3과 ×2 카드 들고 출발!' },
        { step: 1, tipBar: '1단계 · 1/3 위·아래 ×2 → 2/6 완성!' },
        { step: 2, tipBar: '2단계(경보) · 1/3에 ×2·×3 붙이자마자 경광등 → 꿀밤!' },
        { step: 3, tipBar: '3단계 · 1/3 위·아래 ×3! 1/3 = 2/6 = 3/9 완성!' },
      ];
    }
    if (lessonId === 'redfrac5_equiv_div') {
      return [
        { step: 0, tipBar: '0단계 · 12/20과 ÷2 카드 들고 출발!' },
        { step: 1, tipBar: '1단계 · 12/20 위·아래 ÷2 → 6/10 완성!' },
        { step: 2, tipBar: '2단계(경보) · 12/20에 ÷0 붙이자마자 경광등 → 꿀밤!' },
        { step: 3, tipBar: '3단계 · 12/20 위·아래 ÷4! 12/20 = 6/10 = 3/5 완성!' },
      ];
    }
    if (lessonId === 'redfrac5_reduce_meaning') {
      return [
        { step: 0, tipBar: '0단계 · 12/16을 공약수로 약분해 볼까요?' },
        { step: 1, tipBar: '1단계(경보) · 위 ÷3·아래 ÷4는 크기 파괴!' },
        { step: 2, tipBar: '2단계 · 공약수 ÷2 빗금! 6/8 칼일치!' },
        { step: 3, tipBar: '3단계 · 공약수 ÷4 빗금! 3/4 약분 완성!' },
      ];
    }
    if (lessonId === 'redfrac5_irreducible') {
      return [
        { step: 0, tipBar: '0단계 · “약분..뭘로 나누지?” → 공약수 힌트!' },
        { step: 1, tipBar: '1단계 · ÷2 카드 두고 빗금 약분 → 6/9!' },
        { step: 2, tipBar: '2단계(반전) · 끝인 줄 알았지? 쌍 경고등 “끝이 아냐!!”' },
        { step: 3, tipBar: '3단계 · ÷3 카드 두고 빗금! 2/3 기약분수 완성!' },
      ];
    }
    if (lessonId === 'redfrac5_reduce_gcd') {
      return [
        { step: 0, tipBar: '0단계 · “한 방에 약분..뭘로?” → 최대공약수 힌트!' },
        { step: 1, tipBar: '1단계 · 세로셈 거꾸로 나눗셈으로 최대공약수 6 구하기!' },
        { step: 2, tipBar: '2단계 · 최대공약수 빔(÷6) + 빗금 → 2/3 완성!' },
      ];
    }
    if (lessonId === 'redfrac5_common_denom_lcm') {
      return [
        { step: 0, tipBar: '0단계 · “통분..뭘 곱하지?” → 분모끼리 곱해봐!' },
        { step: 1, tipBar: '1단계 · 큰 노란 X 두고 공통분모 15 강조!' },
        { step: 2, tipBar: '2단계(경보) · 1×5=5는 왼쪽 분자 자리에!' },
        { step: 3, tipBar: '3단계 · 3×3=9 완성! (5/15, 9/15)' },
      ];
    }
    if (lessonId === 'redfrac5_common_denom_smart_lcm') {
      return [
        { step: 0, tipBar: '0단계 · “8×12=96 너무 커!” → 최소공배수 힌트!' },
        { step: 1, tipBar: '1단계 · )_____ 그리며 4, 2, 3 → 최소공배수 24!' },
        { step: 2, tipBar: '2단계(경보) · 긴 X자로 분자(1,1)까지! (3/24, 2/24)!' },
        { step: 3, tipBar: '3단계 · 96 말고 가벼운 24 스마트 통분 완성!' },
      ];
    }
    if (lessonId === 'redfrac5_compare_two') {
      return [
        { step: 0, tipBar: '0단계 · “누가 더 크지?” 두 분수 살펴보기!' },
        { step: 1, tipBar: '1단계(경보) · 분모 다르면 비교 불가 → 통분 힌트!' },
        { step: 2, tipBar: '2단계 · )_____ 최소공배수 24 + 긴 X자 → 9/24, 10/24!' },
        { step: 3, tipBar: '3단계 · 아기 분자 시소 대결! 3/8 < 5/12!' },
      ];
    }
    if (lessonId === 'redfrac5_frac_dec_convert') {
      return [
        { step: 0, tipBar: '0단계 · 3/5, 1/4를 소수로 바꿔 볼까?' },
        { step: 1, tipBar: '1단계 · 3/5 (×2) → 6/10, 0 한 개 → 0.6!' },
        { step: 2, tipBar: '2단계(경보) · 1/4 (×2) → 2/8 땡! 5×2=10, 4×25=100!' },
        { step: 3, tipBar: '3단계 · 1/4 (×25) → 25/100, 0 두 개 → 0.25 완성!' },
      ];
    }
    return [
      { step: 0, tipBar: '0단계 · 0.4, 0.75를 분수로 바꿔 볼까?' },
      { step: 1, tipBar: '1단계 · 0.4 (1칸) → 4/10 (0 깜빡!) → ÷2 → 2/5!' },
      { step: 2, tipBar: '2단계 · 0.75 (2칸) → 75/100 (정답?!) → 쌍경고등!' },
      { step: 3, tipBar: '3단계 · 75/100 (÷25) → 3/4 기약분수 완성!' },
    ];
  }, [lessonId]);

  const maxStep = stepsMeta.length - 1;
  const activeMeta = stepsMeta[step] ?? stepsMeta[0];

  useEffect(() => {
    if (!effectiveSound) return;
    const unlockHandler = () => cartoonAudio.unlock();
    window.addEventListener('pointerdown', unlockHandler, { once: true, passive: true });
    window.addEventListener('keydown', unlockHandler, { once: true, passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlockHandler);
      window.removeEventListener('keydown', unlockHandler);
    };
  }, [effectiveSound]);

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

    if (!effectivePlaying) return;

    const isFinalStep = step === maxStep;
    const isEquivFlow = lessonId === 'redfrac5_equiv_mul' || lessonId === 'redfrac5_equiv_div';
    const isHintLesson =
      lessonId === 'redfrac5_reduce_meaning' ||
      lessonId === 'redfrac5_irreducible' ||
      lessonId === 'redfrac5_reduce_gcd' ||
      lessonId === 'redfrac5_common_denom_lcm' ||
      lessonId === 'redfrac5_common_denom_smart_lcm' ||
      lessonId === 'redfrac5_frac_dec_convert' ||
      lessonId === 'redfrac5_dec_to_frac';
    const baseMs =
      step === 0
        ? isHintLesson
          ? 3400
          : lessonId === 'redfrac5_compare_two'
          ? 2400
          : 1450
        : step === 1
        ? isEquivFlow
          ? 3600
          : lessonId === 'redfrac5_common_denom_lcm'
          ? 4200
          : lessonId === 'redfrac5_reduce_gcd'
          ? 7800
          : lessonId === 'redfrac5_common_denom_smart_lcm'
          ? 5600
          : lessonId === 'redfrac5_compare_two'
          ? 6400
          : lessonId === 'redfrac5_frac_dec_convert'
          ? 6000
          : lessonId === 'redfrac5_dec_to_frac'
          ? 7400
          : lessonId === 'redfrac5_reduce_meaning'
          ? 4800
          : 3600
        : step === 2
        ? isEquivFlow
          ? 6200
          : lessonId === 'redfrac5_common_denom_lcm'
          ? 6600
          : lessonId === 'redfrac5_reduce_gcd'
          ? 8200
          : lessonId === 'redfrac5_common_denom_smart_lcm'
          ? 15000
          : lessonId === 'redfrac5_compare_two'
          ? 7400
          : lessonId === 'redfrac5_irreducible'
          ? 4200
          : lessonId === 'redfrac5_frac_dec_convert'
          ? 7800
          : lessonId === 'redfrac5_dec_to_frac'
          ? 8800
          : 3800
        : lessonId === 'redfrac5_common_denom_lcm'
        ? 6400
        : lessonId === 'redfrac5_frac_dec_convert'
        ? 6600
        : lessonId === 'redfrac5_dec_to_frac'
        ? 6200
        : isEquivFlow ||
          lessonId === 'redfrac5_irreducible' ||
          lessonId === 'redfrac5_compare_two'
        ? 5400
        : 3600;
    const durationMs = previewMode
      ? baseMs * 0.72
      : slowMode
      ? baseMs * 1.8
      : baseMs;
    const holdMs = previewMode
      ? 120
      : step === 0
      ? 220
      : isFinalStep
      ? slowMode
        ? 1400
        : 850
      : slowMode
      ? 900
      : 450;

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

      if (effectiveSound) {
        const isEquivTrapAtS2 = lessonId === 'redfrac5_equiv_mul' || lessonId === 'redfrac5_equiv_div';
        const isIrredPlotTwist = lessonId === 'redfrac5_irreducible';
        const isReduceGcdFlow = lessonId === 'redfrac5_reduce_gcd';
        const isCommonDenomFlow = lessonId === 'redfrac5_common_denom_lcm';
        const isSmartLcmFlow = lessonId === 'redfrac5_common_denom_smart_lcm';
        const isCompareTwoFlow = lessonId === 'redfrac5_compare_two';
        const isFracDecFlow = lessonId === 'redfrac5_frac_dec_convert';
        const isDecToFracFlow = lessonId === 'redfrac5_dec_to_frac';
        if (step === 0) {
          if (prog >= 0.03) fireOnce('rf5_idle', 'boing', 0.03);
          if (isHintLesson && prog >= 0.44) {
            fireOnce('rf5_hint_pop', 'pop', 0.44);
          }
        } else if (step === 1) {
          if (isEquivTrapAtS2) {
            if (prog >= 0.05) fireOnce('rf5_s1_j1', 'jump', 0.05);
            if (prog >= 0.25) fireOnce('rf5_s1_j2', 'jump', 0.25);
            if (prog >= 0.5) fireOnce('rf5_s1_pop', 'pop', 0.5);
            if (prog >= 0.72) fireOnce('rf5_s1_ding', 'ding', 0.72);
          } else if (isIrredPlotTwist) {
            if (prog >= 0.05) fireOnce('rf5_ir_s1_j1', 'jump', 0.05);
            if (prog >= 0.25) fireOnce('rf5_ir_s1_j2', 'jump', 0.25);
            if (prog >= 0.48) fireOnce('rf5_ir_s1_cut', 'whoosh', 0.48);
            if (prog >= 0.68) fireOnce('rf5_ir_s1_ding', 'ding', 0.68);
          } else if (isReduceGcdFlow) {
            if (prog >= 0.1) fireOnce('rf5_gcd_s1_d2', 'pop', 0.1);
            if (prog >= 0.22) fireOnce('rf5_gcd_s1_q1', 'pop', 0.22);
            if (prog >= 0.32) fireOnce('rf5_gcd_s1_d3', 'pop', 0.32);
            if (prog >= 0.42) fireOnce('rf5_gcd_s1_q2', 'pop', 0.42);
            if (prog >= 0.5) fireOnce('rf5_gcd_s1_gcd', 'ding', 0.5);
            if (prog >= 0.74) fireOnce('rf5_gcd_s1_ufo', 'whoosh', 0.74);
            if (prog >= 0.88) fireOnce('rf5_gcd_s1_got', 'ding', 0.88);
          } else if (isCommonDenomFlow) {
            if (prog >= 0.06) fireOnce('rf5_cd_s1_j', 'jump', 0.06);
            if (prog >= 0.32) fireOnce('rf5_cd_s1_drop', 'thud', 0.32);
            if (prog >= 0.54) fireOnce('rf5_cd_s1_15', 'ding', 0.54);
          } else if (isSmartLcmFlow) {
            if (prog >= 0.05) fireOnce('rf5_sl_s1_draw', 'whoosh', 0.05);
            if (prog >= 0.36) fireOnce('rf5_sl_s1_4', 'pop', 0.36);
            if (prog >= 0.5) fireOnce('rf5_sl_s1_2', 'pop', 0.5);
            if (prog >= 0.64) fireOnce('rf5_sl_s1_3', 'pop', 0.64);
            if (prog >= 0.78) fireOnce('rf5_sl_s1_lcm', 'ding', 0.78);
          } else if (isFracDecFlow) {
            if (prog >= 0.04) fireOnce('rf5_fd_s1_j1', 'jump', 0.04);
            if (prog >= 0.2) fireOnce('rf5_fd_s1_st1', 'pop', 0.2);
            if (prog >= 0.25) fireOnce('rf5_fd_s1_j2', 'jump', 0.25);
            if (prog >= 0.36) fireOnce('rf5_fd_s1_st2', 'pop', 0.36);
            if (prog >= 0.46) fireOnce('rf5_fd_s1_610', 'ding', 0.46);
            if (prog >= 0.56) fireOnce('rf5_fd_s1_z', 'pop', 0.56);
            if (prog >= 0.68) fireOnce('rf5_fd_s1_06', 'ding', 0.68);
          } else if (isDecToFracFlow) {
            if (prog >= 0.04) fireOnce('rf5_df_s1_j', 'jump', 0.04);
            if (prog >= 0.22) fireOnce('rf5_df_s1_bl', 'pop', 0.22);
            if (prog >= 0.4) fireOnce('rf5_df_s1_410', 'ding', 0.4);
            if (prog >= 0.5) fireOnce('rf5_df_s1_z', 'pop', 0.5);
            if (prog >= 0.68) fireOnce('rf5_df_s1_cut', 'whoosh', 0.68);
            if (prog >= 0.82) fireOnce('rf5_df_s1_25', 'ding', 0.82);
          } else {
            if (prog >= 0.04) fireOnce('rf5_s1_j', 'jump', 0.04);
            if (prog >= 0.2) fireOnce('rf5_s1_bonk', 'bonk', 0.2);
            if (prog >= 0.36) fireOnce('rf5_s1_pop', 'pop', 0.36);
            if (prog >= 0.62) fireOnce('rf5_s1_boing', 'boing', 0.62);
            if (prog >= 0.62) fireOnce('rf5_s1_siren', 'siren', 0.62);
          }
        } else if (step === 2) {
          if (isEquivTrapAtS2) {
            if (prog >= 0.04) fireOnce('rf5_s2_j1', 'jump', 0.04);
            if (prog >= 0.2) fireOnce('rf5_s2_pop', 'pop', 0.2);
            if (prog >= 0.22) fireOnce('rf5_s2_siren', 'siren', 0.22);
            if (prog >= 0.64) fireOnce('rf5_s2_bonk', 'bonk', 0.64);
            if (prog >= 0.68) fireOnce('rf5_s2_thud', 'thud', 0.68);
            if (prog >= 0.76) fireOnce('rf5_s2_fix', 'ding', 0.76);
            if (prog >= 0.84) fireOnce('rf5_s2_arc', 'whoosh', 0.84);
          } else if (isIrredPlotTwist) {
            if (prog >= 0.04) fireOnce('rf5_ir_s2_fake', 'fanfare', 0.04);
            if (prog >= 0.36) fireOnce('rf5_ir_s2_siren', 'siren', 0.36);
            if (prog >= 0.42) fireOnce('rf5_ir_s2_boing', 'boing', 0.42);
          } else if (isReduceGcdFlow) {
            if (prog >= 0.08) fireOnce('rf5_gcd_s2_beam', 'whoosh', 0.08);
            if (prog >= 0.28) fireOnce('rf5_gcd_s2_cut', 'pop', 0.28);
            if (prog >= 0.38) fireOnce('rf5_gcd_s2_stamp', 'pop', 0.38);
            if (prog >= 0.48) fireOnce('rf5_gcd_s2_ding', 'ding', 0.48);
            if (prog >= 0.82) fireOnce('rf5_gcd_s2_win', 'fanfare', 0.82);
          } else if (isCommonDenomFlow) {
            if (prog >= 0.04) fireOnce('rf5_cd_s2_blink', 'pop', 0.04);
            if (prog >= 0.24) fireOnce('rf5_cd_s2_write5', 'pop', 0.24);
            if (prog >= 0.44) fireOnce('rf5_cd_s2_siren', 'siren', 0.44);
            if (prog >= 0.62) fireOnce('rf5_cd_s2_jump', 'jump', 0.62);
            if (prog >= 0.88) fireOnce('rf5_cd_s2_fix', 'ding', 0.88);
          } else if (isSmartLcmFlow) {
            if (prog >= 0.04) fireOnce('rf5_sl_s2_24', 'ding', 0.04);
            if (prog >= 0.11) fireOnce('rf5_sl_s2_blink12', 'pop', 0.11);
            if (prog >= 0.2) fireOnce('rf5_sl_s2_bad12', 'pop', 0.2);
            if (prog >= 0.32) fireOnce('rf5_sl_s2_siren', 'siren', 0.32);
            if (prog >= 0.44) fireOnce('rf5_sl_s2_jump', 'jump', 0.44);
            if (prog >= 0.56) fireOnce('rf5_sl_s2_x', 'whoosh', 0.56);
            if (prog >= 0.7) fireOnce('rf5_sl_s2_ans3', 'ding', 0.7);
            if (prog >= 0.88) fireOnce('rf5_sl_s2_ans2', 'ding', 0.88);
          } else if (isCompareTwoFlow) {
            if (prog >= 0.04) fireOnce('rf5_ct_s2_draw', 'whoosh', 0.04);
            if (prog >= 0.28) fireOnce('rf5_ct_s2_4', 'pop', 0.28);
            if (prog >= 0.36) fireOnce('rf5_ct_s2_2', 'pop', 0.36);
            if (prog >= 0.44) fireOnce('rf5_ct_s2_3', 'pop', 0.44);
            if (prog >= 0.5) fireOnce('rf5_ct_s2_24', 'ding', 0.5);
            if (prog >= 0.58) fireOnce('rf5_ct_s2_x', 'whoosh', 0.58);
            if (prog >= 0.75) fireOnce('rf5_ct_s2_ans9', 'ding', 0.75);
            if (prog >= 0.87) fireOnce('rf5_ct_s2_ans10', 'ding', 0.87);
          } else if (isFracDecFlow) {
            if (prog >= 0.04) fireOnce('rf5_fd_s2_j1', 'jump', 0.04);
            if (prog >= 0.18) fireOnce('rf5_fd_s2_st1', 'pop', 0.18);
            if (prog >= 0.22) fireOnce('rf5_fd_s2_j2', 'jump', 0.22);
            if (prog >= 0.32) fireOnce('rf5_fd_s2_st2', 'pop', 0.32);
            if (prog >= 0.44) fireOnce('rf5_fd_s2_siren', 'siren', 0.44);
            if (prog >= 0.46) fireOnce('rf5_fd_s2_boing', 'boing', 0.46);
            if (prog >= 0.7) fireOnce('rf5_fd_s2_sign', 'pop', 0.7);
          } else if (isDecToFracFlow) {
            if (prog >= 0.04) fireOnce('rf5_df_s2_j', 'jump', 0.04);
            if (prog >= 0.18) fireOnce('rf5_df_s2_bl', 'pop', 0.18);
            if (prog >= 0.34) fireOnce('rf5_df_s2_75100', 'ding', 0.34);
            if (prog >= 0.42) fireOnce('rf5_df_s2_z', 'pop', 0.42);
            if (prog >= 0.56) fireOnce('rf5_df_s2_fake', 'fanfare', 0.56);
            if (prog >= 0.72) fireOnce('rf5_df_s2_siren', 'siren', 0.72);
            if (prog >= 0.74) fireOnce('rf5_df_s2_boing', 'boing', 0.74);
          } else {
            if (prog >= 0.04) fireOnce('rf5_s2_j1', 'jump', 0.04);
            if (prog >= 0.17) fireOnce('rf5_s2_bonk', 'bonk', 0.17);
            if (prog >= 0.19) fireOnce('rf5_s2_thud', 'thud', 0.19);
            if (prog >= 0.34) fireOnce('rf5_s2_j2', 'jump', 0.34);
            if (prog >= 0.48) fireOnce('rf5_s2_pop', 'pop', 0.48);
            if (prog >= 0.64) fireOnce('rf5_s2_whoosh', 'whoosh', 0.64);
            if (prog >= 0.82) fireOnce('rf5_s2_ding', 'ding', 0.82);
          }
        } else if (step === 3) {
          if (isEquivTrapAtS2) {
            if (prog >= 0.08) fireOnce('rf5_s3_pop', 'pop', 0.08);
            if (prog >= 0.3) fireOnce('rf5_s3_ding', 'ding', 0.3);
            if (prog >= 0.56) fireOnce('rf5_s3_win', 'fanfare', 0.56);
          } else if (isIrredPlotTwist) {
            if (prog >= 0.05) fireOnce('rf5_ir_s3_j', 'jump', 0.05);
            if (prog >= 0.3) fireOnce('rf5_ir_s3_cut', 'whoosh', 0.3);
            if (prog >= 0.52) fireOnce('rf5_ir_s3_ding', 'ding', 0.52);
            if (prog >= 0.62) fireOnce('rf5_ir_s3_win', 'fanfare', 0.62);
          } else if (isCommonDenomFlow) {
            if (prog >= 0.06) fireOnce('rf5_cd_s3_blue', 'whoosh', 0.06);
            if (prog >= 0.34) fireOnce('rf5_cd_s3_9', 'ding', 0.34);
            if (prog >= 0.78) fireOnce('rf5_cd_s3_win', 'fanfare', 0.78);
          } else if (isSmartLcmFlow) {
            if (prog >= 0.16) fireOnce('rf5_s3_ding', 'ding', 0.16);
            if (prog >= 0.34) fireOnce('rf5_s3_win', 'fanfare', 0.34);
          } else if (isFracDecFlow) {
            if (prog >= 0.06) fireOnce('rf5_fd_s3_j1', 'jump', 0.06);
            if (prog >= 0.22) fireOnce('rf5_fd_s3_st1', 'pop', 0.22);
            if (prog >= 0.26) fireOnce('rf5_fd_s3_j2', 'jump', 0.26);
            if (prog >= 0.36) fireOnce('rf5_fd_s3_st2', 'pop', 0.36);
            if (prog >= 0.46) fireOnce('rf5_fd_s3_25100', 'ding', 0.46);
            if (prog >= 0.54) fireOnce('rf5_fd_s3_z', 'pop', 0.54);
            if (prog >= 0.64) fireOnce('rf5_fd_s3_025', 'ding', 0.64);
            if (prog >= 0.86) fireOnce('rf5_fd_s3_win', 'fanfare', 0.86);
          } else if (isDecToFracFlow) {
            if (prog >= 0.05) fireOnce('rf5_df_s3_j', 'jump', 0.05);
            if (prog >= 0.26) fireOnce('rf5_df_s3_st', 'pop', 0.26);
            if (prog >= 0.32) fireOnce('rf5_df_s3_cut', 'whoosh', 0.32);
            if (prog >= 0.46) fireOnce('rf5_df_s3_34', 'ding', 0.46);
            if (prog >= 0.78) fireOnce('rf5_df_s3_win', 'fanfare', 0.78);
          } else {
            if (prog >= 0.04) fireOnce('rf5_s3_j1', 'jump', 0.04);
            if (prog >= 0.22) fireOnce('rf5_s3_bonk', 'bonk', 0.22);
            if (prog >= 0.38) fireOnce('rf5_s3_pop', 'pop', 0.38);
            if (prog >= 0.54) fireOnce('rf5_s3_whoosh', 'whoosh', 0.54);
            if (prog >= 0.74) fireOnce('rf5_s3_ding', 'ding', 0.74);
            if (prog >= 0.78) fireOnce('rf5_s3_win', 'fanfare', 0.78);
          }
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
  }, [step, effectivePlaying, previewMode, slowMode, effectiveSound, lessonId, maxStep]);

  const isEquivNewFlow = lessonId === 'redfrac5_equiv_mul' || lessonId === 'redfrac5_equiv_div';
  const isIrredNewFlow = lessonId === 'redfrac5_irreducible';
  const isReduceGcdNewFlow = lessonId === 'redfrac5_reduce_gcd';
  const isCommonDenomNewFlow = lessonId === 'redfrac5_common_denom_lcm';
  const isSmartLcmNewFlow = lessonId === 'redfrac5_common_denom_smart_lcm';
  const isFracDecNewFlow = lessonId === 'redfrac5_frac_dec_convert';
  const isDecToFracNewFlow = lessonId === 'redfrac5_dec_to_frac';
  const hasSirenThisStep =
    isEquivNewFlow || isIrredNewFlow
      ? step === 2
      : isCommonDenomNewFlow || isSmartLcmNewFlow || isFracDecNewFlow || isDecToFracNewFlow
      ? step === 2
      : isReduceGcdNewFlow
      ? false
      : step === 1;
  const needsBlinkTimer = hasSirenThisStep || (isCommonDenomNewFlow && step === 3);
  useEffect(() => {
    if (!needsBlinkTimer) {
      setBlinkOn(true);
      return;
    }
    const id = window.setInterval(() => setBlinkOn((v) => !v), 300);
    return () => window.clearInterval(id);
  }, [needsBlinkTimer]);

  useEffect(() => {
    if (!isModal || previewMode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isModal, previewMode, onClose]);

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
  const isFakeChampionIrred = isIrredNewFlow && step === 2;
  const isFakeChampionDec = isDecToFracNewFlow && step === 2 && p >= 0.56;
  const isChampion =
    isFakeChampionIrred ||
    isFakeChampionDec ||
    (step === maxStep &&
      (isEquivNewFlow
        ? p >= 0.78
        : isIrredNewFlow
        ? p >= 0.78
        : isCommonDenomNewFlow
        ? p >= 0.78
        : isReduceGcdNewFlow
        ? p >= 0.82
        : isSmartLcmNewFlow
        ? p >= 0.25
        : isFracDecNewFlow
        ? p >= 0.86
        : isDecToFracNewFlow
        ? p >= 0.78
        : p >= 0.78));
  const showTwinSirensNow =
    (isIrredNewFlow && step === 2 && p >= 0.35) ||
    (isDecToFracNewFlow && step === 2 && p >= 0.72);
  const showRedSirenNow = isEquivNewFlow
    ? step === 2 && p >= 0.22 && p < 0.76
    : isIrredNewFlow || isDecToFracNewFlow
    ? false
    : isReduceGcdNewFlow
    ? false
    : isCommonDenomNewFlow
    ? step === 2 && p >= 0.44 && p < 0.74
    : isSmartLcmNewFlow
    ? step === 2 && p >= 0.32 && p < 0.44
    : isFracDecNewFlow
    ? step === 2 && p >= 0.44 && p < 0.88
    : step === 1 && p >= 0.62;

  return (
    <div
      onPointerDown={() => {
        if (effectiveSound) cartoonAudio.unlock();
      }}
      className={
        previewMode
          ? 'w-full h-full flex items-center justify-center'
          : isModal
          ? 'w-full flex flex-col items-center'
          : 'max-w-[440px] mx-auto px-3 py-4 space-y-3'
      }
    >
      {!isModal && !previewMode && (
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
                slowMode
                  ? 'bg-amber-300 text-slate-900'
                  : 'bg-white hover:bg-slate-100 text-slate-800'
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
                soundEnabled
                  ? 'bg-violet-600 text-white'
                  : 'bg-white hover:bg-slate-100 text-slate-800'
              }`}
            >
              {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      )}

      <div
        className={
          previewMode
            ? 'w-full h-full flex items-center justify-center'
            : isModal
            ? 'w-full flex flex-col items-center gap-1.5'
            : 'flex flex-col items-center gap-2.5'
        }
        style={
          isModal && !previewMode
            ? { width: 'min(390px, calc((100dvh - 88px) * 0.75), calc(100vw - 20px))' }
            : undefined
        }
      >
        <div
          role={previewMode ? undefined : 'button'}
          tabIndex={previewMode ? undefined : 0}
          aria-label={
            previewMode
              ? undefined
              : isPlaying
              ? '화면 눌러 일시정지'
              : '화면 눌러 재생'
          }
          onClick={previewMode ? undefined : handleToggleStagePlay}
          onKeyDown={
            previewMode
              ? undefined
              : (e) => {
                  if (e.key === ' ' || e.key === 'Enter') {
                    e.preventDefault();
                    handleToggleStagePlay();
                  }
                }
          }
          className={
            previewMode
              ? 'relative w-full max-h-full aspect-[3/4] overflow-hidden bg-sky-300'
              : 'relative w-full max-w-[390px] aspect-[3/4] border-2 border-slate-900 overflow-hidden shadow-[4px_4px_0px_#141B29] bg-sky-300 cursor-pointer touch-manipulation focus:outline-none'
          }
        >
          {!isPlaying && !previewMode && (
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
            aria-label={`${config.problemLabel} 3:4 제이맨 분수 쇼츠`}
          >
            <defs>
              <linearGradient id="rf5-34-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="72%" stopColor="#BAE6FD" />
                <stop offset="100%" stopColor="#E0F2FE" />
              </linearGradient>
              <linearGradient id="rf5-34-night" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0F172A" />
                <stop offset="100%" stopColor="#1E293B" />
              </linearGradient>
            </defs>

            <rect
              x="0"
              y="0"
              width="360"
              height="480"
              fill={isChampion ? 'url(#rf5-34-night)' : 'url(#rf5-34-sky)'}
            />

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

            {/* Top Left Minimal Unit Tag */}
            <text
              x="16"
              y="26"
              className="font-game"
              fontSize="12"
              fill={isChampion ? '#FDE047' : '#0F172A'}
            >
              {lessonId === 'redfrac5_equiv_mul'
                ? '같은 분수 만들기 ① ×'
                : lessonId === 'redfrac5_equiv_div'
                ? '같은 분수 만들기 ② ÷'
                : lessonId === 'redfrac5_reduce_meaning'
                ? '약분 알아보기 (÷)'
                : lessonId === 'redfrac5_irreducible'
                ? '약분 ① 공약수로 차근차근'
                : lessonId === 'redfrac5_reduce_gcd'
                ? '약분 ② 최대공약수 한 방!'
                : lessonId === 'redfrac5_common_denom_lcm'
                ? '통분 ① 두 분모의 곱'
                : lessonId === 'redfrac5_common_denom_smart_lcm'
                ? '통분 ② 최소공배수'
                : lessonId === 'redfrac5_compare_two'
                ? '분수 크기 비교 (시소)'
                : lessonId === 'redfrac5_frac_dec_convert'
                ? '[보충] 분수 → 소수!'
                : '[보충] 소수 → 분수!'}
            </text>

            {/* Watermark */}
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

            {/* Green Grass Hill */}
            <path
              d="M 0 388 Q 100 374 200 385 T 360 378 L 360 480 L 0 480 Z"
              fill={isChampion ? '#1E293B' : '#4ADE80'}
            />
            <path
              d="M 0 404 Q 150 394 360 402 L 360 480 L 0 480 Z"
              fill={isChampion ? '#0F172A' : '#22C55E'}
            />

            {/* Red Warning Siren (matches 4-1-3-02 exact geometry) */}
            {showRedSirenNow && (() => {
              const spinRad = p * Math.PI * 10;
              const sweepX = Math.sin(spinRad) * 26;
              const sweepUp = -16 - Math.abs(Math.cos(spinRad)) * 18;
              return (
                <g transform="translate(46, 86)">
                  <g opacity={blinkOn ? 0.92 : 0.45}>
                    <polygon points={`0,-6 ${sweepX - 10},${sweepUp} ${sweepX + 10},${sweepUp}`} fill="#EF4444" opacity="0.48" />
                    <polygon points={`0,-6 ${-sweepX - 8},${sweepUp + 4} ${-sweepX + 8},${sweepUp + 4}`} fill="#FCA5A5" opacity="0.35" />
                    <line x1={sweepX * 0.7} y1="-15" x2={sweepX * 1.15} y2={sweepUp - 4} stroke="#EF4444" strokeWidth="2.6" strokeLinecap="round" />
                    <line x1="0" y1="-24" x2="0" y2="-35" stroke="#EF4444" strokeWidth="2.4" strokeLinecap="round" />
                  </g>
                  <path
                    d="M -13 6 L -11 -12 A 11 11 0 0 1 11 -12 L 13 6 Z"
                    fill={blinkOn ? '#EF4444' : '#B91C1C'}
                    stroke={INK}
                    strokeWidth="2.4"
                  />
                  <ellipse
                    cx={Math.sin(spinRad) * 5}
                    cy="-10"
                    rx="3.2"
                    ry="5.2"
                    fill="#FEF08A"
                    opacity={0.9}
                  />
                  <rect x="-17" y="5" width="34" height="8" rx="2.5" fill="#1E293B" stroke={INK} strokeWidth="2" />
                </g>
              );
            })()}

            {/* Twin Warning Sirens for 06 Plot Twist ("끝이 아냐!!") */}
            {showTwinSirensNow &&
              [46, 314].map((sx) => {
                const spinRad = p * Math.PI * 10;
                const sweepX = Math.sin(spinRad) * 24;
                const sweepUp = -16 - Math.abs(Math.cos(spinRad)) * 16;
                return (
                  <g key={sx} transform={`translate(${sx}, 86)`}>
                    <g opacity={blinkOn ? 0.94 : 0.45}>
                      <polygon points={`0,-6 ${sweepX - 10},${sweepUp} ${sweepX + 10},${sweepUp}`} fill="#EF4444" opacity="0.52" />
                      <polygon points={`0,-6 ${-sweepX - 8},${sweepUp + 4} ${-sweepX + 8},${sweepUp + 4}`} fill="#FCA5A5" opacity="0.38" />
                      <line x1={sweepX * 0.7} y1="-15" x2={sweepX * 1.15} y2={sweepUp - 4} stroke="#EF4444" strokeWidth="2.6" strokeLinecap="round" />
                      <line x1="0" y1="-24" x2="0" y2="-35" stroke="#EF4444" strokeWidth="2.4" strokeLinecap="round" />
                    </g>
                    <path
                      d="M -13 6 L -11 -12 A 11 11 0 0 1 11 -12 L 13 6 Z"
                      fill={blinkOn ? '#EF4444' : '#B91C1C'}
                      stroke={INK}
                      strokeWidth="2.4"
                    />
                    <ellipse cx={Math.sin(spinRad) * 5} cy="-10" rx="3.2" ry="5.2" fill="#FEF08A" opacity={0.9} />
                    <rect x="-17" y="5" width="34" height="8" rx="2.5" fill="#1E293B" stroke={INK} strokeWidth="2" />
                  </g>
                );
              })}

            {lessonId === 'redfrac5_equiv_mul'
              ? renderEquivMulScene(step, p, isChampion, blinkOn)
              : lessonId === 'redfrac5_equiv_div'
              ? renderEquivDivScene(step, p, isChampion, blinkOn)
              : lessonId === 'redfrac5_reduce_meaning'
              ? renderReduceMeaningScene(step, p, isChampion, blinkOn)
              : lessonId === 'redfrac5_irreducible'
              ? renderIrreducibleScene(step, p, isChampion, blinkOn)
              : lessonId === 'redfrac5_reduce_gcd'
              ? renderReduceGcdScene(step, p, isChampion, blinkOn)
              : lessonId === 'redfrac5_common_denom_lcm'
              ? renderCommonDenomLcmScene(step, p, isChampion, blinkOn)
              : lessonId === 'redfrac5_common_denom_smart_lcm'
              ? renderSmartLcmScene(step, p, isChampion, blinkOn)
              : lessonId === 'redfrac5_compare_two'
              ? renderCompareTwoScene(step, p, isChampion, blinkOn)
              : lessonId === 'redfrac5_frac_dec_convert'
              ? renderFracDecConvertScene(step, p, isChampion, blinkOn)
              : renderDecToFracScene(step, p, isChampion, blinkOn)}

            {/* Bottom TIP Bar */}
            <g transform="translate(12, 438)">
              <rect x="0" y="0" width="336" height="32" rx="6" fill="#0F172A" stroke="#334155" strokeWidth="1.6" />
              <text
                x="168"
                y="20"
                textAnchor="middle"
                className="font-game"
                fontSize={activeMeta.tipBar.length > 30 ? '10.1' : activeMeta.tipBar.length > 26 ? '10.4' : '10.8'}
                fill={GOLD_SUM}
              >
                {activeMeta.tipBar}
              </text>
            </g>
          </svg>
        </div>

        {!previewMode && (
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
        )}
      </div>
    </div>
  );
};

// ============================================================================
// SHARED JOLLAMAN & FRACTION HELPERS
// ============================================================================
function renderImpactBurst(
  x: number,
  y: number,
  t: number,
  label = '빡!',
  color = GOLD_SUM,
  stroke = RED_WARN
) {
  if (t <= 0 || t >= 1) return null;
  const grow = easeOutCubic(Math.min(1, t / 0.35));
  const fade = t > 0.55 ? 1 - (t - 0.55) / 0.45 : 1;
  const rays = [0, 45, 90, 135, 180, 225, 270, 315];
  return (
    <g transform={`translate(${x}, ${y})`} opacity={fade}>
      {rays.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const r1 = lerp(8, 20, grow);
        const r2 = lerp(15, 36, grow);
        return (
          <line
            key={deg}
            x1={Math.cos(rad) * r1}
            y1={Math.sin(rad) * r1}
            x2={Math.cos(rad) * r2}
            y2={Math.sin(rad) * r2}
            stroke={deg % 90 === 0 ? stroke : color}
            strokeWidth={deg % 90 === 0 ? 3.8 : 2.6}
            strokeLinecap="round"
          />
        );
      })}
      <circle cx="0" cy="0" r={lerp(11, 22, grow)} fill="#FEF08A" stroke={stroke} strokeWidth="2.4" opacity={0.9} />
      <text x="0" y="6" textAnchor="middle" className="font-game" fontSize={lerp(13, 19, grow)} fill={stroke}>
        {label}
      </text>
    </g>
  );
}

function renderChampionSparks(cx: number, cy: number, p: number) {
  const pts = [
    { a: -135, r: 52, c: GOLD_SUM },
    { a: -90, r: 60, c: '#FB7185' },
    { a: -45, r: 52, c: '#34D399' },
    { a: -165, r: 40, c: '#7DD3FC' },
    { a: -15, r: 40, c: '#C4B5FD' },
  ];
  return (
    <g transform={`translate(${cx}, ${cy})`}>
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
  text: string,
  opts?: { bg?: string; border?: string; color?: string; w?: number; h?: number; fontSize?: number }
) {
  const w = opts?.w ?? 48;
  const h = opts?.h ?? 28;
  return (
    <g transform={`translate(${-w / 2}, ${-h - 14})`}>
      <rect x="0" y="0" width={w} height={h} rx="7" fill={opts?.bg ?? '#FFFFFF'} stroke={opts?.border ?? INK} strokeWidth="2.4" />
      <text
        x={w / 2}
        y={h / 2 + 5}
        textAnchor="middle"
        className="font-game"
        fontSize={opts?.fontSize ?? 13.5}
        fill={opts?.color ?? EMERALD_P}
      >
        {text}
      </text>
    </g>
  );
}

function renderDualMiniCards(
  topText: string,
  bottomText: string,
  topColor: string,
  bottomColor: string
) {
  return (
    <g transform="translate(0, -44)">
      {/* Left card: numerator */}
      <g transform="translate(-44, -6)">
        <rect x="0" y="0" width="38" height="24" rx="6" fill="#FEE2E2" stroke={topColor} strokeWidth="2.2" />
        <text x="19" y="16" textAnchor="middle" className="font-game" fontSize="11.5" fill={topColor}>
          {topText}
        </text>
      </g>
      {/* Right card: denominator */}
      <g transform="translate(6, -6)">
        <rect x="0" y="0" width="38" height="24" rx="6" fill="#F0F9FF" stroke={bottomColor} strokeWidth="2.2" />
        <text x="19" y="16" textAnchor="middle" className="font-game" fontSize="11.5" fill={bottomColor}>
          {bottomText}
        </text>
      </g>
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
  armsUp: boolean,
  isPanic = false,
  extras?: {
    carryNode?: React.ReactNode;
    bonkHammer?: boolean;
    hideRightArm?: boolean;
    thinking?: boolean;
  }
) {
  const strokeCol = isChampion ? GOLD_SUM : INK;
  const hasCarry = Boolean(extras?.carryNode);
  const hasHammer = Boolean(extras?.bonkHammer);
  const hideRightArm = Boolean(extras?.hideRightArm);
  const isThinking = Boolean(extras?.thinking) && !isChampion && !isPanic;
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scaleX}, ${scaleY})`}>
      {isChampion && (
        <path d="M -14 22 Q 0 13 14 22 L 20 38 L -20 38 Z" fill="#EF4444" stroke={INK} strokeWidth="2" />
      )}
      {!isChampion && (
        <path d="M -13 -5 L -22 -9 M -13 -3 L -21 -1" stroke="#7C3AED" strokeWidth="2.8" strokeLinecap="round" />
      )}
      <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke={strokeCol} strokeWidth="2.8" />
      <path
        d="M 0 -14 C -2 -23, 8 -23, 5 -14"
        fill="none"
        stroke={strokeCol}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {!isChampion && <rect x="-13" y="-6.5" width="26" height="4.2" rx="1" fill="#7C3AED" />}
      {isChampion ? (
        <>
          <rect x="-10" y="-4" width="8.5" height="5" rx="1.2" fill={INK} />
          <rect x="1.5" y="-4" width="8.5" height="5" rx="1.2" fill={INK} />
          <line x1="-1.5" y1="-1.5" x2="1.5" y2="-1.5" stroke={INK} strokeWidth="1.6" />
          <path d="M -5 5 Q 0 10 5 5" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        </>
      ) : isPanic ? (
        <>
          <circle cx="-4.5" cy="-1" r="2.6" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
          <circle cx="-4.5" cy="-1" r="1" fill={INK} />
          <circle cx="4.5" cy="-1" r="2.6" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
          <circle cx="4.5" cy="-1" r="1" fill={INK} />
          <ellipse cx="0" cy="6.5" rx="3" ry="3.8" fill="#EF4444" stroke={INK} strokeWidth="1.3" />
        </>
      ) : isThinking ? (
        <>
          <path d="M -7 -1.5 L -2 -0.5" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M 2 -0.5 L 7 -2" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="-4.2" cy="1" r="1.6" fill={INK} />
          <circle cx="4.2" cy="1" r="1.6" fill={INK} />
          <path d="M -4 7 Q 0 4.5 4 7" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
          <path d="M 13 -12 Q 16 -7 13 -4 Q 10 -7 13 -12 Z" fill="#38BDF8" stroke={INK} strokeWidth="1" />
        </>
      ) : (
        <>
          <circle cx="-4.5" cy="0" r="1.9" fill={INK} />
          <circle cx="4.5" cy="0" r="1.9" fill={INK} />
          <path d="M -4 5.5 Q 0 9 4 5.5" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}
      <line x1="0" y1="14" x2="0" y2="38" stroke={strokeCol} strokeWidth="4" strokeLinecap="round" />
      <line
        x1="0"
        y1="21"
        x2={hasCarry ? -14 : armsUp ? -18 : isChampion ? -16 : -14}
        y2={hasCarry ? -14 : armsUp ? 4 : isChampion ? 10 : 28}
        stroke={strokeCol}
        strokeWidth="3"
        strokeLinecap="round"
      />
      {!hideRightArm && (
        <line
          x1="0"
          y1="21"
          x2={hasCarry ? 14 : hasHammer ? 22 : isThinking ? 8 : armsUp ? 18 : isChampion ? 18 : 15}
          y2={hasCarry ? -14 : hasHammer ? -2 : isThinking ? 8 : armsUp ? 4 : isChampion ? 4 : 15}
          stroke={strokeCol}
          strokeWidth="3"
          strokeLinecap="round"
        />
      )}
      {hasHammer && (
        <g transform="translate(24, -4) rotate(-28)">
          <line x1="0" y1="0" x2="0" y2="-22" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
          <rect x="-12" y="-32" width="24" height="13" rx="3" fill="#EF4444" stroke={INK} strokeWidth="2.2" />
          <rect x="-12" y="-32" width="6" height="13" rx="2" fill={GOLD_SUM} stroke={INK} strokeWidth="1.5" />
          <rect x="6" y="-32" width="6" height="13" rx="2" fill={GOLD_SUM} stroke={INK} strokeWidth="1.5" />
        </g>
      )}
      {hasCarry && extras?.carryNode}
      <line x1="0" y1="38" x2="-9" y2="54" stroke={strokeCol} strokeWidth="3.2" strokeLinecap="round" />
      <line x1="0" y1="38" x2="9" y2="54" stroke={strokeCol} strokeWidth="3.2" strokeLinecap="round" />
      <ellipse cx="-10" cy="56" rx="5.5" ry="3" fill={isChampion ? GOLD_SUM : '#7C3AED'} stroke={isChampion ? '#FFFFFF' : INK} strokeWidth="1.2" />
      <ellipse cx="10" cy="56" rx="5.5" ry="3" fill={isChampion ? GOLD_SUM : '#7C3AED'} stroke={isChampion ? '#FFFFFF' : INK} strokeWidth="1.2" />
    </g>
  );
}

function renderStageFrac(
  x: number,
  y: number,
  num: string | number,
  den: string | number,
  opts?: {
    scale?: number;
    barWidth?: number;
    numColor?: string;
    denColor?: string;
    isChampion?: boolean;
    numScale?: number;
    denScale?: number;
    numDy?: number;
    denDy?: number;
  }
) {
  const scale = opts?.scale ?? 1;
  const barWidth = opts?.barWidth ?? 36;
  const isChamp = opts?.isChampion ?? false;
  const strokeHalo = isChamp ? INK : '#FFFFFF';
  const numColor = opts?.numColor ?? (isChamp ? GOLD_SUM : ORANGE_P);
  const denColor = opts?.denColor ?? (isChamp ? '#7DD3FC' : BLUE_P);
  const barColor = isChamp ? GOLD_SUM : INK;
  const nScale = opts?.numScale ?? 1;
  const dScale = opts?.denScale ?? 1;
  const nDy = opts?.numDy ?? 0;
  const dDy = opts?.denDy ?? 0;

  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`}>
      <g transform={`translate(0, ${-10 + nDy}) scale(${nScale})`}>
        <text
          x="0"
          y="0"
          textAnchor="middle"
          className="font-mono-num font-bold"
          fontSize="30"
          fill={numColor}
          stroke={strokeHalo}
          strokeWidth="5"
          paintOrder="stroke"
        >
          {num}
        </text>
      </g>
      <line
        x1={-barWidth / 2}
        y1="0"
        x2={barWidth / 2}
        y2="0"
        stroke={strokeHalo}
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <line
        x1={-barWidth / 2}
        y1="0"
        x2={barWidth / 2}
        y2="0"
        stroke={barColor}
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      <g transform={`translate(0, ${28 + dDy}) scale(${dScale})`}>
        <text
          x="0"
          y="0"
          textAnchor="middle"
          className="font-mono-num font-bold"
          fontSize="30"
          fill={denColor}
          stroke={strokeHalo}
          strokeWidth="5"
          paintOrder="stroke"
        >
          {den}
        </text>
      </g>
    </g>
  );
}

function renderFracBarRow(
  barX: number,
  barY: number,
  barW: number,
  barH: number,
  totalParts: number,
  shadedParts: number,
  fillColor: string,
  labelNum: number,
  labelDen: number,
  isChampion: boolean,
  wrongStyle = false
) {
  const segW = barW / totalParts;
  return (
    <g>
      {/* Left compact fraction label */}
      <g transform={`translate(${barX - 24}, ${barY + barH / 2})`}>
        <text
          x="0"
          y="-3"
          textAnchor="middle"
          className="font-mono-num font-bold"
          fontSize="11.5"
          fill={wrongStyle ? RED_WARN : isChampion ? GOLD_SUM : ORANGE_P}
          stroke={isChampion ? INK : '#FFFFFF'}
          strokeWidth="3"
          paintOrder="stroke"
        >
          {labelNum}
        </text>
        <line
          x1="-10"
          y1="0.5"
          x2="10"
          y2="0.5"
          stroke={wrongStyle ? RED_WARN : isChampion ? GOLD_SUM : INK}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <text
          x="0"
          y="12"
          textAnchor="middle"
          className="font-mono-num font-bold"
          fontSize="11.5"
          fill={wrongStyle ? RED_WARN : isChampion ? '#7DD3FC' : BLUE_P}
          stroke={isChampion ? INK : '#FFFFFF'}
          strokeWidth="3"
          paintOrder="stroke"
        >
          {labelDen}
        </text>
      </g>

      {/* Bar segments */}
      <rect
        x={barX}
        y={barY}
        width={barW}
        height={barH}
        rx="3"
        fill="#FFFFFF"
        stroke={wrongStyle ? RED_WARN : isChampion ? GOLD_SUM : INK}
        strokeWidth="2.2"
      />
      {Array.from({ length: totalParts }).map((_, idx) => {
        const isShaded = idx < shadedParts;
        return (
          <rect
            key={idx}
            x={barX + idx * segW}
            y={barY}
            width={segW}
            height={barH}
            fill={isShaded ? fillColor : 'transparent'}
            stroke={wrongStyle ? RED_WARN : isChampion ? '#94A3B8' : '#475569'}
            strokeWidth={totalParts >= 20 ? '0.9' : '1.4'}
          />
        );
      })}
      <rect
        x={barX}
        y={barY}
        width={barW}
        height={barH}
        rx="3"
        fill="none"
        stroke={wrongStyle ? RED_WARN : isChampion ? GOLD_SUM : INK}
        strokeWidth="2.2"
      />
    </g>
  );
}

function renderShards(cx: number, cy: number, p: number, startP: number, endP: number, keyPrefix: string) {
  if (p < startP || p > endP) return null;
  const t = clamp01((p - startP) / (endP - startP));
  return (
    <g>
      {[
        { vx: -42, vy: -50, rot: -180 },
        { vx: 38, vy: -62, rot: 210 },
        { vx: -26, vy: 28, rot: -140 },
        { vx: 34, vy: 22, rot: 170 },
      ].map((s, idx) => (
        <polygon
          key={`${keyPrefix}-${idx}`}
          points="-6,-4 5,-6 7,4 -4,6"
          fill={RED_WARN}
          stroke="#FFFFFF"
          strokeWidth="1.2"
          opacity={clamp01(1 - t * 1.15)}
          transform={`translate(${cx + s.vx * t}, ${cy + s.vy * t + 68 * t * t}) rotate(${s.rot * t})`}
        />
      ))}
    </g>
  );
}

// ============================================================================
// SCENE A: 5-1-4-02 같은 분수 만들기 ① 곱하기 (1/3 = 2/6 = 3/9)
// J-man jumps to the RIGHT side of 1/3!
// ============================================================================
function renderEquivMulScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const X_L = 64;
  const X_M = 190;
  const X_R = 294;
  const Y_FRAC = 146;
  const FIRST_STAMP_X = 127; // Right where the pink ×2 arc badges are placed!
  const FIRST_TOP_Y = Y_FRAC - 52; // 94
  const FIRST_BOT_Y = Y_FRAC + 54; // 200
  const STAMP_X = 180; // Top-center arch position for step 2!
  const STAMP_TOP_Y = 58;
  const STAMP_BOT_Y = 232;
  const BAR_X = 96;
  const BAR_W = 216;
  const ALIGN_X = BAR_X + BAR_W / 3; // 168

  let jx = 180;
  let jy = 354;
  let jrot = 0;
  let jScaleX = 0.72;
  let jScaleY = 0.72;
  let armsUp = false;
  let isPanic = false;

  if (step === 0) {
    jx = 180;
    jy = 354 - Math.abs(Math.sin(p * Math.PI * 2)) * 7;
    jScaleX = 0.76;
    jScaleY = 0.7;
    armsUp = true;
  } else if (step === 1) {
    if (p < 0.26) {
      const t = easeOutCubic(p / 0.26);
      jx = lerp(180, FIRST_STAMP_X, t);
      jy = lerp(354, FIRST_TOP_Y + 46, t) + arcY(t, 16);
      jrot = lerp(0, -6, t);
      armsUp = true;
    } else if (p < 0.5) {
      const t = easeInOutCubic((p - 0.26) / 0.24);
      jx = FIRST_STAMP_X;
      jy = lerp(FIRST_TOP_Y + 46, 354, t);
      jrot = lerp(-6, 0, t);
    } else {
      const t = clamp01((p - 0.5) / 0.5);
      jx = 180;
      jy = 354 - Math.sin(t * Math.PI) * 14;
      armsUp = true;
    }
  } else if (step === 2) {
    if (p < 0.18) {
      const t = easeOutCubic(p / 0.18);
      jx = 180;
      jy = lerp(354, 108, t) + arcY(t, 18);
      armsUp = true;
    } else if (p < 0.28) {
      const t = easeInOutCubic((p - 0.18) / 0.1);
      jx = 180;
      jy = lerp(108, 354, t);
    } else if (p < 0.62) {
      jx = 180;
      jy = 354;
      jrot = Math.sin(((p - 0.28) / 0.34) * Math.PI * 5) * 7.5;
      isPanic = true;
    } else if (p < 0.78) {
      jx = 156;
      jy = 354;
      jrot = lerp(0, -6, Math.sin(seg(p, 0.62, 0.78) * Math.PI));
    } else {
      jx = lerp(156, X_M, easeOutCubic(seg(p, 0.78, 0.92)));
      jy = 354 - Math.sin(seg(p, 0.78, 1) * Math.PI) * 10;
      armsUp = true;
    }
  } else {
    const t = clamp01((p - 0.55) / 0.45);
    jx = 180;
    jy = 354 - Math.sin(t * Math.PI * 2) * 13;
    armsUp = true;
  }

  const shake =
    step === 2
      ? {
          x: stageShake(p, 0.22, 4).x + stageShake(p, 0.65, 7.5).x,
          y: stageShake(p, 0.22, 4).y + stageShake(p, 0.65, 7.5).y,
        }
      : step === 3
      ? stageShake(p, 0.08, 4.5)
      : { x: 0, y: 0 };

  const carryNode =
    step === 0 || (step === 1 && p < 0.28)
      ? renderMiniCard('×2', { color: PINK_ARROW, border: PINK_ARROW, bg: '#FDF2F8', w: 46, h: 27 })
      : step === 2 && p < 0.2
      ? renderDualMiniCards('×2', '×3', RED_WARN, SKY_ARROW)
      : undefined;

  const leftBounce =
    (step === 1 && p >= 0.22 && p < 0.42) || (step === 2 && p >= 0.78 && p < 0.92)
      ? 1 + Math.sin(clamp01(p * 6) * Math.PI) * 0.08
      : 1;

  const showTopX2Stamp = step === 1 && p >= 0.24 && p < 0.5;
  const showBotX2Stamp = step === 1 && p >= 0.34 && p < 0.5;

  const showMid26 = (step === 1 && p >= 0.52) || step >= 2;
  const mid26Anim = step === 1 ? easeOutCubic(clamp01((p - 0.52) / 0.24)) : 1;
  const mid26Slam = step === 1 ? slamScale(seg(p, 0.52, 0.72)) : { sx: 1, sy: 1 };

  const showBadTopX2 = step === 2 && p >= 0.19 && p < 0.68;
  const showAttachedBotX3 = step === 2 && p >= 0.19 && p < 0.86;
  const badTopX2Fling = step === 2 ? seg(p, 0.65, 0.84) : 0;
  const showTossedTopX2 = step === 2 && p >= 0.65 && p < 0.86;
  const showFixedTopX3 = step === 2 && p >= 0.7 && p < 0.86;

  // Stretchy 꿀밤 arm sweeping up to top-center ×2 stamp
  const bonkExt =
    step === 2 && p >= 0.6 && p < 0.78
      ? p < 0.66
        ? easeOutCubic((p - 0.6) / 0.06)
        : 1 - easeInOutCubic((p - 0.66) / 0.12)
      : 0;
  const sX = jx + 8;
  const sY = jy + 12;
  const bonkEndX = lerp(sX + 6, STAMP_X, bonkExt);
  const bonkEndY = lerp(sY - 6, STAMP_TOP_Y + 8, bonkExt);
  const bonkCpx = lerp(sX + 36, 232, bonkExt);
  const bonkCpy = lerp(sY - 24, 182, bonkExt);

  // Giant half-screen warning banner with generous pause (0.21..0.62)
  const showWarnBanner = step === 2 && p >= 0.21 && p < 0.62;
  // Clean hold screen in step 3 (hide arcs at p >= 0.38 before dark champion at 0.78)
  const showFinalArcs = (step === 2 && p >= 0.8) || (step >= 3 && p < 0.38);
  const finalArcProg = step === 2 ? easeOutCubic(clamp01((p - 0.8) / 0.18)) : 1;

  const showRight39 = step >= 3 && p >= 0.06;
  const right39Anim = step >= 3 ? easeOutCubic(clamp01((p - 0.06) / 0.26)) : 0;
  const right39Slam = step >= 3 ? slamScale(seg(p, 0.06, 0.28)) : { sx: 1, sy: 1 };

  return (
    <g transform={`translate(${shake.x}, ${shake.y})`}>
      {renderStageFrac(X_L, Y_FRAC, 1, 3, { scale: leftBounce, isChampion })}

      {showTopX2Stamp && (
        <g transform={`translate(${FIRST_STAMP_X}, ${FIRST_TOP_Y})`}>
          <rect x="-20" y="-12" width="40" height="24" rx="8" fill="#FDF2F8" stroke={PINK_ARROW} strokeWidth="2.4" />
          <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="13" fill={PINK_ARROW}>×2</text>
        </g>
      )}
      {showBotX2Stamp && (
        <g transform={`translate(${FIRST_STAMP_X}, ${FIRST_BOT_Y})`}>
          <rect x="-20" y="-12" width="40" height="24" rx="8" fill="#FDF2F8" stroke={PINK_ARROW} strokeWidth="2.4" />
          <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="13" fill={PINK_ARROW}>×2</text>
        </g>
      )}

      {((step === 1 && p >= 0.48) || step >= 2) && (() => {
        const arcProg = step === 1 ? easeOutCubic(clamp01((p - 0.48) / 0.2)) : 1;
        return (
          <g opacity={arcProg}>
            <path d={`M ${X_L + 16} ${Y_FRAC - 32} Q 127 ${Y_FRAC - 60} ${X_M - 16} ${Y_FRAC - 32}`} fill="none" stroke={isChampion ? '#F472B6' : PINK_ARROW} strokeWidth="2.6" />
            <polygon points={`${X_M - 16},${Y_FRAC - 32} ${X_M - 25},${Y_FRAC - 33} ${X_M - 20},${Y_FRAC - 40}`} fill={isChampion ? '#F472B6' : PINK_ARROW} />
            <rect x="110" y={Y_FRAC - 60} width="34" height="17" rx="8.5" fill="#FFFFFF" stroke={PINK_ARROW} strokeWidth="1.8" />
            <text x="127" y={Y_FRAC - 48} textAnchor="middle" className="font-game" fontSize="11" fill={PINK_ARROW}>×2</text>

            <path d={`M ${X_L + 16} ${Y_FRAC + 38} Q 127 ${Y_FRAC + 66} ${X_M - 16} ${Y_FRAC + 38}`} fill="none" stroke={isChampion ? '#F472B6' : PINK_ARROW} strokeWidth="2.6" />
            <polygon points={`${X_M - 16},${Y_FRAC + 38} ${X_M - 25},${Y_FRAC + 39} ${X_M - 20},${Y_FRAC + 46}`} fill={isChampion ? '#F472B6' : PINK_ARROW} />
            <rect x="110" y={Y_FRAC + 45} width="34" height="17" rx="8.5" fill="#FFFFFF" stroke={PINK_ARROW} strokeWidth="1.8" />
            <text x="127" y={Y_FRAC + 57} textAnchor="middle" className="font-game" fontSize="11" fill={PINK_ARROW}>×2</text>
          </g>
        );
      })()}

      {showMid26 && (
        <g opacity={mid26Anim}>
          <text x={144} y={Y_FRAC + 6} textAnchor="middle" className="font-game" fontSize="24" fill={isChampion ? GOLD_SUM : INK} opacity={step === 2 && p >= 0.19 && p < 0.84 ? 0.25 : 1}>=</text>
          <g transform={`translate(${X_M}, ${Y_FRAC}) scale(${mid26Slam.sx}, ${mid26Slam.sy}) translate(${-X_M}, ${-Y_FRAC})`}>
            {renderStageFrac(X_M, lerp(Y_FRAC - 18, Y_FRAC, mid26Anim), 2, 6, {
              scale: lerp(0.78, 1, mid26Anim),
              numColor: isChampion ? GOLD_SUM : PINK_ARROW,
              denColor: isChampion ? '#7DD3FC' : BLUE_P,
              isChampion,
            })}
          </g>
        </g>
      )}

      {/* Giant Half-Screen Warning Banner covering center numbers while leaving ×2 & ×3 clearly visible */}
      {showWarnBanner && (
        <g>
          <rect x="12" y="82" width="336" height="128" rx="20" fill={blinkOn ? '#DC2626' : '#B91C1C'} stroke="#FFFFFF" strokeWidth="4" />
          <rect x="20" y="90" width="320" height="112" rx="14" fill="none" stroke="#FEF08A" strokeWidth="2.4" strokeDasharray="8 5" />
          <text x="180" y="124" textAnchor="middle" className="font-game" fontSize="23" fill="#FFFFFF">
            분자와 분모에
          </text>
          <text x="180" y="160" textAnchor="middle" className="font-game" fontSize="34" fill="#FEF08A">
            같은 수
          </text>
          <text x="180" y="191" textAnchor="middle" className="font-game" fontSize="23" fill="#FFFFFF">
            를 곱해야 해!
          </text>
        </g>
      )}

      {showBadTopX2 && (
        <g transform={`translate(${STAMP_X}, ${STAMP_TOP_Y})`}>
          <rect x="-24" y="-14" width="48" height="28" rx="8" fill="#FEE2E2" stroke={RED_WARN} strokeWidth="2.8" />
          <text x="0" y="5.5" textAnchor="middle" className="font-game" fontSize="15" fill={RED_WARN}>×2</text>
          {blinkOn && p >= 0.22 && p < 0.62 && (
            <rect x="-28" y="-18" width="56" height="36" rx="10" fill="none" stroke={RED_WARN} strokeWidth="2.4" strokeDasharray="4 2" />
          )}
        </g>
      )}
      {showAttachedBotX3 && (
        <g transform={`translate(${STAMP_X}, ${STAMP_BOT_Y})`}>
          <rect x="-24" y="-14" width="48" height="28" rx="8" fill="#F0F9FF" stroke={SKY_ARROW} strokeWidth="2.8" />
          <text x="0" y="5.5" textAnchor="middle" className="font-game" fontSize="15" fill={SKY_ARROW}>×3</text>
          {blinkOn && p >= 0.22 && p < 0.62 && (
            <rect x="-28" y="-18" width="56" height="36" rx="10" fill="none" stroke={SKY_ARROW} strokeWidth="2.4" strokeDasharray="4 2" />
          )}
        </g>
      )}
      {showTossedTopX2 && (
        <g
          transform={`translate(${lerp(STAMP_X, 342, badTopX2Fling)}, ${lerp(STAMP_TOP_Y, 44, badTopX2Fling) - Math.sin(badTopX2Fling * Math.PI) * 28}) rotate(${badTopX2Fling * 520})`}
          opacity={clamp01(1 - badTopX2Fling * 0.9)}
        >
          <rect x="-22" y="-13" width="44" height="26" rx="8" fill="#FEE2E2" stroke={RED_WARN} strokeWidth="2.6" />
          <text x="0" y="5.5" textAnchor="middle" className="font-game" fontSize="14" fill={RED_WARN}>×2</text>
          <line x1="-16" y1="-9" x2="16" y2="9" stroke={RED_WARN} strokeWidth="2.8" />
        </g>
      )}
      {showFixedTopX3 && (
        <g transform={`translate(${STAMP_X}, ${STAMP_TOP_Y}) scale(${slamScale(seg(p, 0.7, 0.84)).sx}, ${slamScale(seg(p, 0.7, 0.84)).sy})`}>
          <rect x="-22" y="-13" width="44" height="26" rx="8" fill="#F0F9FF" stroke={SKY_ARROW} strokeWidth="2.8" />
          <text x="0" y="5.5" textAnchor="middle" className="font-game" fontSize="14" fill={SKY_ARROW}>×3</text>
        </g>
      )}

      {showFinalArcs && (
        <g opacity={finalArcProg}>
          <path d={`M ${X_L + 4} ${Y_FRAC - 38} Q 179 26 ${X_R - 4} ${Y_FRAC - 38}`} fill="none" stroke={isChampion ? '#38BDF8' : SKY_ARROW} strokeWidth="2.8" />
          <polygon points={`${X_R - 4},${Y_FRAC - 38} ${X_R - 14},${Y_FRAC - 41} ${X_R - 8},${Y_FRAC - 47}`} fill={isChampion ? '#38BDF8' : SKY_ARROW} />
          <rect x="162" y="52" width="34" height="17" rx="8.5" fill="#FFFFFF" stroke={SKY_ARROW} strokeWidth="1.9" />
          <text x="179" y="64" textAnchor="middle" className="font-game" fontSize="11" fill={SKY_ARROW}>×3</text>

          <path d={`M ${X_L + 4} ${Y_FRAC + 42} Q 179 258 ${X_R - 4} ${Y_FRAC + 42}`} fill="none" stroke={isChampion ? '#38BDF8' : SKY_ARROW} strokeWidth="2.8" />
          <polygon points={`${X_R - 4},${Y_FRAC + 42} ${X_R - 14},${Y_FRAC + 45} ${X_R - 8},${Y_FRAC + 51}`} fill={isChampion ? '#38BDF8' : SKY_ARROW} />
          <rect x="162" y="222" width="34" height="17" rx="8.5" fill="#FFFFFF" stroke={SKY_ARROW} strokeWidth="1.9" />
          <text x="179" y="234" textAnchor="middle" className="font-game" fontSize="11" fill={SKY_ARROW}>×3</text>
        </g>
      )}

      {showRight39 && (
        <g opacity={right39Anim}>
          <text x={242} y={Y_FRAC + 6} textAnchor="middle" className="font-game" fontSize="24" fill={isChampion ? GOLD_SUM : INK}>=</text>
          <g transform={`translate(${X_R}, ${Y_FRAC}) scale(${right39Slam.sx}, ${right39Slam.sy}) translate(${-X_R}, ${-Y_FRAC})`}>
            {renderStageFrac(X_R, lerp(Y_FRAC - 18, Y_FRAC, right39Anim), 3, 9, {
              barWidth: 36,
              scale: lerp(0.78, 1, right39Anim),
              numColor: isChampion ? GOLD_SUM : SKY_ARROW,
              denColor: isChampion ? '#7DD3FC' : BLUE_P,
              isChampion,
            })}
          </g>
        </g>
      )}

      {step === 2 && renderShards(STAMP_X, STAMP_TOP_Y, p, 0.65, 0.84, 'mul-bonk')}

      <g>
        {renderFracBarRow(BAR_X, 252, BAR_W, 21, 3, 1, '#93C5FD', 1, 3, isChampion)}
        {showMid26 && (
          <g opacity={mid26Anim}>
            {renderFracBarRow(BAR_X, 281, BAR_W, 21, 6, 2, '#F9A8D4', 2, 6, isChampion)}
          </g>
        )}
        {showRight39 && (
          <g opacity={right39Anim}>
            {renderFracBarRow(BAR_X, 310, BAR_W, 21, 9, 3, '#7DD3FC', 3, 9, isChampion)}
          </g>
        )}
        <line x1={ALIGN_X} y1="245" x2={ALIGN_X} y2={showRight39 ? 338 : showMid26 ? 308 : 278} stroke={isChampion ? GOLD_SUM : RED_WARN} strokeWidth="2.6" strokeDasharray="4 3" />
        <circle cx={ALIGN_X} cy="262.5" r="4" fill={GOLD_SUM} stroke={RED_WARN} strokeWidth="1.6" />
        {showMid26 && <circle cx={ALIGN_X} cy="291.5" r="4" fill={GOLD_SUM} stroke={RED_WARN} strokeWidth="1.6" />}
        {showRight39 && <circle cx={ALIGN_X} cy="320.5" r="4" fill={GOLD_SUM} stroke={RED_WARN} strokeWidth="1.6" />}
      </g>

      {step === 2 && bonkExt > 0.02 && (
        <g>
          <path d={`M ${sX} ${sY} Q ${bonkCpx} ${bonkCpy} ${bonkEndX} ${bonkEndY}`} fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx={bonkEndX} cy={bonkEndY} r="7.5" fill="#FDE047" stroke={INK} strokeWidth="2.2" />
        </g>
      )}

      {isChampion && renderChampionSparks(jx, jy - 8, p)}
      {renderJollaman(jx, jy, jrot, jScaleX, jScaleY, isChampion, armsUp, isPanic, {
        carryNode,
        hideRightArm: step === 2 && bonkExt > 0.02,
      })}
    </g>
  );
}

// ============================================================================
// SCENE B: 5-1-4-03 같은 분수 만들기 ② 나누기 (12/20 = 6/10 = 3/5)
// J-man jumps to the RIGHT side of 12/20!
// ============================================================================
function renderEquivDivScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const X_L = 64;
  const X_M = 190;
  const X_R = 294;
  const Y_FRAC = 146;
  const FIRST_STAMP_X = 127; // Right where the orange ÷2 arc badges are placed!
  const FIRST_TOP_Y = Y_FRAC - 52; // 94
  const FIRST_BOT_Y = Y_FRAC + 54; // 200
  const STAMP_X = 180; // Top-center arch position for step 2!
  const STAMP_TOP_Y = 58;
  const STAMP_BOT_Y = 232;
  const BAR_X = 94;
  const BAR_W = 220;
  const ALIGN_X = BAR_X + (BAR_W * 12) / 20; // 226

  let jx = 180;
  let jy = 354;
  let jrot = 0;
  let jScaleX = 0.72;
  let jScaleY = 0.72;
  let armsUp = false;
  let isPanic = false;

  if (step === 0) {
    jx = 180;
    jy = 354 - Math.abs(Math.sin(p * Math.PI * 2)) * 7;
    jScaleX = 0.76;
    jScaleY = 0.7;
    armsUp = true;
  } else if (step === 1) {
    if (p < 0.26) {
      const t = easeOutCubic(p / 0.26);
      jx = lerp(180, FIRST_STAMP_X, t);
      jy = lerp(354, FIRST_TOP_Y + 46, t) + arcY(t, 16);
      jrot = lerp(0, -6, t);
      armsUp = true;
    } else if (p < 0.5) {
      const t = easeInOutCubic((p - 0.26) / 0.24);
      jx = FIRST_STAMP_X;
      jy = lerp(FIRST_TOP_Y + 46, 354, t);
      jrot = lerp(-6, 0, t);
    } else {
      const t = clamp01((p - 0.5) / 0.5);
      jx = 180;
      jy = 354 - Math.sin(t * Math.PI) * 14;
      armsUp = true;
    }
  } else if (step === 2) {
    if (p < 0.18) {
      const t = easeOutCubic(p / 0.18);
      jx = 180;
      jy = lerp(354, 108, t) + arcY(t, 18);
      armsUp = true;
    } else if (p < 0.28) {
      const t = easeInOutCubic((p - 0.18) / 0.1);
      jx = 180;
      jy = lerp(108, 354, t);
    } else if (p < 0.62) {
      jx = 180;
      jy = 354;
      jrot = Math.sin(((p - 0.28) / 0.34) * Math.PI * 5) * 7.5;
      isPanic = true;
    } else if (p < 0.78) {
      jx = 156;
      jy = 354;
      jrot = lerp(0, -6, Math.sin(seg(p, 0.62, 0.78) * Math.PI));
    } else {
      jx = lerp(156, X_M, easeOutCubic(seg(p, 0.78, 0.92)));
      jy = 354 - Math.sin(seg(p, 0.78, 1) * Math.PI) * 10;
      armsUp = true;
    }
  } else {
    const t = clamp01((p - 0.55) / 0.45);
    jx = 180;
    jy = 354 - Math.sin(t * Math.PI * 2) * 13;
    armsUp = true;
  }

  const shake =
    step === 2
      ? {
          x: stageShake(p, 0.22, 4).x + stageShake(p, 0.65, 7.5).x,
          y: stageShake(p, 0.22, 4).y + stageShake(p, 0.65, 7.5).y,
        }
      : step === 3
      ? stageShake(p, 0.08, 4.5)
      : { x: 0, y: 0 };

  const carryNode =
    step === 0 || (step === 1 && p < 0.28)
      ? renderMiniCard('÷2', { color: ORANGE_P, border: ORANGE_P, bg: '#FFF7ED', w: 46, h: 27 })
      : step === 2 && p < 0.2
      ? renderMiniCard('÷0', { color: RED_WARN, border: RED_WARN, bg: '#FEE2E2', w: 46, h: 27 })
      : undefined;

  const leftBounce =
    (step === 1 && p >= 0.22 && p < 0.42) || (step === 2 && p >= 0.78 && p < 0.92)
      ? 1 + Math.sin(clamp01(p * 6) * Math.PI) * 0.08
      : 1;

  const showTopDiv2Stamp = step === 1 && p >= 0.24 && p < 0.5;
  const showBotDiv2Stamp = step === 1 && p >= 0.34 && p < 0.5;

  const showMid610 = (step === 1 && p >= 0.52) || step >= 2;
  const mid610Anim = step === 1 ? easeOutCubic(clamp01((p - 0.52) / 0.24)) : 1;
  const mid610Slam = step === 1 ? slamScale(seg(p, 0.52, 0.72)) : { sx: 1, sy: 1 };

  const showBadDiv0 = step === 2 && p >= 0.19 && p < 0.68;
  const bad0Fling = step === 2 ? seg(p, 0.65, 0.84) : 0;
  const showTossed0 = step === 2 && p >= 0.65 && p < 0.86;
  const showFixedDiv4 = step === 2 && p >= 0.7 && p < 0.86;

  const bonkExt =
    step === 2 && p >= 0.6 && p < 0.78
      ? p < 0.66
        ? easeOutCubic((p - 0.6) / 0.06)
        : 1 - easeInOutCubic((p - 0.66) / 0.12)
      : 0;
  const sX = jx + 8;
  const sY = jy + 12;
  const bonkEndX = lerp(sX + 6, STAMP_X, bonkExt);
  const bonkEndY = lerp(sY - 6, STAMP_TOP_Y + 8, bonkExt);
  const bonkCpx = lerp(sX + 36, 232, bonkExt);
  const bonkCpy = lerp(sY - 24, 182, bonkExt);

  const showWarnBanner = step === 2 && p >= 0.21 && p < 0.62;
  // Clean hold screen in step 3 (hide arcs at p >= 0.38 before dark champion at 0.78)
  const showFinalArcs = (step === 2 && p >= 0.8) || (step >= 3 && p < 0.38);
  const finalArcProg = step === 2 ? easeOutCubic(clamp01((p - 0.8) / 0.18)) : 1;

  const showRight35 = step >= 3 && p >= 0.06;
  const right35Anim = step >= 3 ? easeOutCubic(clamp01((p - 0.06) / 0.26)) : 0;
  const right35Slam = step >= 3 ? slamScale(seg(p, 0.06, 0.28)) : { sx: 1, sy: 1 };

  return (
    <g transform={`translate(${shake.x}, ${shake.y})`}>
      {renderStageFrac(X_L, Y_FRAC, 12, 20, { barWidth: 42, scale: leftBounce, isChampion })}

      {showTopDiv2Stamp && (
        <g transform={`translate(${FIRST_STAMP_X}, ${FIRST_TOP_Y})`}>
          <rect x="-20" y="-12" width="40" height="24" rx="8" fill="#FFF7ED" stroke={ORANGE_P} strokeWidth="2.4" />
          <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="13" fill={ORANGE_P}>÷2</text>
        </g>
      )}
      {showBotDiv2Stamp && (
        <g transform={`translate(${FIRST_STAMP_X}, ${FIRST_BOT_Y})`}>
          <rect x="-20" y="-12" width="40" height="24" rx="8" fill="#FFF7ED" stroke={ORANGE_P} strokeWidth="2.4" />
          <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="13" fill={ORANGE_P}>÷2</text>
        </g>
      )}

      {((step === 1 && p >= 0.48) || step >= 2) && (() => {
        const arcProg = step === 1 ? easeOutCubic(clamp01((p - 0.48) / 0.2)) : 1;
        return (
          <g opacity={arcProg}>
            <path d={`M ${X_L + 18} ${Y_FRAC - 32} Q 127 ${Y_FRAC - 60} ${X_M - 16} ${Y_FRAC - 32}`} fill="none" stroke={isChampion ? '#FB923C' : ORANGE_P} strokeWidth="2.6" />
            <polygon points={`${X_M - 16},${Y_FRAC - 32} ${X_M - 25},${Y_FRAC - 33} ${X_M - 20},${Y_FRAC - 40}`} fill={isChampion ? '#FB923C' : ORANGE_P} />
            <rect x="110" y={Y_FRAC - 60} width="34" height="17" rx="8.5" fill="#FFFFFF" stroke={ORANGE_P} strokeWidth="1.8" />
            <text x="127" y={Y_FRAC - 48} textAnchor="middle" className="font-game" fontSize="11" fill={ORANGE_P}>÷2</text>

            <path d={`M ${X_L + 18} ${Y_FRAC + 38} Q 127 ${Y_FRAC + 66} ${X_M - 16} ${Y_FRAC + 38}`} fill="none" stroke={isChampion ? '#FB923C' : ORANGE_P} strokeWidth="2.6" />
            <polygon points={`${X_M - 16},${Y_FRAC + 38} ${X_M - 25},${Y_FRAC + 39} ${X_M - 20},${Y_FRAC + 46}`} fill={isChampion ? '#FB923C' : ORANGE_P} />
            <rect x="110" y={Y_FRAC + 45} width="34" height="17" rx="8.5" fill="#FFFFFF" stroke={ORANGE_P} strokeWidth="1.8" />
            <text x="127" y={Y_FRAC + 57} textAnchor="middle" className="font-game" fontSize="11" fill={ORANGE_P}>÷2</text>
          </g>
        );
      })()}

      {showMid610 && (
        <g opacity={mid610Anim}>
          <text x={144} y={Y_FRAC + 6} textAnchor="middle" className="font-game" fontSize="24" fill={isChampion ? GOLD_SUM : INK} opacity={step === 2 && p >= 0.19 && p < 0.84 ? 0.25 : 1}>=</text>
          <g transform={`translate(${X_M}, ${Y_FRAC}) scale(${mid610Slam.sx}, ${mid610Slam.sy}) translate(${-X_M}, ${-Y_FRAC})`}>
            {renderStageFrac(X_M, lerp(Y_FRAC - 18, Y_FRAC, mid610Anim), 6, 10, {
              barWidth: 40,
              scale: lerp(0.78, 1, mid610Anim),
              numColor: isChampion ? GOLD_SUM : ORANGE_P,
              denColor: isChampion ? '#7DD3FC' : BLUE_P,
              isChampion,
            })}
          </g>
        </g>
      )}

      {/* Giant Half-Screen Warning Banner covering center numbers while leaving ÷0 cards clearly visible */}
      {showWarnBanner && (
        <g>
          <rect x="12" y="82" width="336" height="128" rx="20" fill={blinkOn ? '#DC2626' : '#B91C1C'} stroke="#FFFFFF" strokeWidth="4" />
          <rect x="20" y="90" width="320" height="112" rx="14" fill="none" stroke="#FEF08A" strokeWidth="2.4" strokeDasharray="8 5" />
          <text x="180" y="124" textAnchor="middle" className="font-game" fontSize="22" fill="#FFFFFF">
            0이 아닌
          </text>
          <text x="180" y="160" textAnchor="middle" className="font-game" fontSize="34" fill="#FEF08A">
            같은 수
          </text>
          <text x="180" y="191" textAnchor="middle" className="font-game" fontSize="23" fill="#FFFFFF">
            로 나눠야 해!
          </text>
        </g>
      )}

      {showBadDiv0 && (
        <>
          <g transform={`translate(${STAMP_X}, ${STAMP_TOP_Y})`}>
            <rect x="-24" y="-14" width="48" height="28" rx="8" fill="#FEE2E2" stroke={RED_WARN} strokeWidth="2.8" />
            <text x="0" y="5.5" textAnchor="middle" className="font-game" fontSize="15" fill={RED_WARN}>÷0</text>
            {blinkOn && p >= 0.22 && p < 0.62 && (
              <rect x="-28" y="-18" width="56" height="36" rx="10" fill="none" stroke={RED_WARN} strokeWidth="2.4" strokeDasharray="4 2" />
            )}
          </g>
          <g transform={`translate(${STAMP_X}, ${STAMP_BOT_Y})`}>
            <rect x="-24" y="-14" width="48" height="28" rx="8" fill="#FEE2E2" stroke={RED_WARN} strokeWidth="2.8" />
            <text x="0" y="5.5" textAnchor="middle" className="font-game" fontSize="15" fill={RED_WARN}>÷0</text>
            {blinkOn && p >= 0.22 && p < 0.62 && (
              <rect x="-28" y="-18" width="56" height="36" rx="10" fill="none" stroke={RED_WARN} strokeWidth="2.4" strokeDasharray="4 2" />
            )}
          </g>
        </>
      )}
      {showTossed0 && (
        <>
          <g
            transform={`translate(${lerp(STAMP_X, 342, bad0Fling)}, ${lerp(STAMP_TOP_Y, 44, bad0Fling) - Math.sin(bad0Fling * Math.PI) * 28}) rotate(${bad0Fling * 520})`}
            opacity={clamp01(1 - bad0Fling * 0.9)}
          >
            <rect x="-22" y="-13" width="44" height="26" rx="8" fill="#FEE2E2" stroke={RED_WARN} strokeWidth="2.6" />
            <text x="0" y="5.5" textAnchor="middle" className="font-game" fontSize="14" fill={RED_WARN}>÷0</text>
            <line x1="-16" y1="-9" x2="16" y2="9" stroke={RED_WARN} strokeWidth="2.8" />
          </g>
          <g
            transform={`translate(${lerp(STAMP_X, 342, bad0Fling)}, ${lerp(STAMP_BOT_Y, 128, bad0Fling) - Math.sin(bad0Fling * Math.PI) * 24}) rotate(${-bad0Fling * 480})`}
            opacity={clamp01(1 - bad0Fling * 0.9)}
          >
            <rect x="-22" y="-13" width="44" height="26" rx="8" fill="#FEE2E2" stroke={RED_WARN} strokeWidth="2.6" />
            <text x="0" y="5.5" textAnchor="middle" className="font-game" fontSize="14" fill={RED_WARN}>÷0</text>
            <line x1="-16" y1="-9" x2="16" y2="9" stroke={RED_WARN} strokeWidth="2.8" />
          </g>
        </>
      )}
      {showFixedDiv4 && (
        <>
          <g transform={`translate(${STAMP_X}, ${STAMP_TOP_Y}) scale(${slamScale(seg(p, 0.7, 0.84)).sx}, ${slamScale(seg(p, 0.7, 0.84)).sy})`}>
            <rect x="-22" y="-13" width="44" height="26" rx="8" fill="#ECFDF5" stroke={EMERALD_P} strokeWidth="2.8" />
            <text x="0" y="5.5" textAnchor="middle" className="font-game" fontSize="14" fill={EMERALD_P}>÷4</text>
          </g>
          <g transform={`translate(${STAMP_X}, ${STAMP_BOT_Y}) scale(${slamScale(seg(p, 0.7, 0.84)).sx}, ${slamScale(seg(p, 0.7, 0.84)).sy})`}>
            <rect x="-22" y="-13" width="44" height="26" rx="8" fill="#ECFDF5" stroke={EMERALD_P} strokeWidth="2.8" />
            <text x="0" y="5.5" textAnchor="middle" className="font-game" fontSize="14" fill={EMERALD_P}>÷4</text>
          </g>
        </>
      )}

      {showFinalArcs && (
        <g opacity={finalArcProg}>
          <path d={`M ${X_L + 4} ${Y_FRAC - 38} Q 179 26 ${X_R - 4} ${Y_FRAC - 38}`} fill="none" stroke={isChampion ? '#34D399' : EMERALD_P} strokeWidth="2.8" />
          <polygon points={`${X_R - 4},${Y_FRAC - 38} ${X_R - 14},${Y_FRAC - 41} ${X_R - 8},${Y_FRAC - 47}`} fill={isChampion ? '#34D399' : EMERALD_P} />
          <rect x="162" y="52" width="34" height="17" rx="8.5" fill="#FFFFFF" stroke={EMERALD_P} strokeWidth="1.9" />
          <text x="179" y="64" textAnchor="middle" className="font-game" fontSize="11" fill={EMERALD_P}>÷4</text>

          <path d={`M ${X_L + 4} ${Y_FRAC + 42} Q 179 258 ${X_R - 4} ${Y_FRAC + 42}`} fill="none" stroke={isChampion ? '#34D399' : EMERALD_P} strokeWidth="2.8" />
          <polygon points={`${X_R - 4},${Y_FRAC + 42} ${X_R - 14},${Y_FRAC + 45} ${X_R - 8},${Y_FRAC + 51}`} fill={isChampion ? '#34D399' : EMERALD_P} />
          <rect x="162" y="222" width="34" height="17" rx="8.5" fill="#FFFFFF" stroke={EMERALD_P} strokeWidth="1.9" />
          <text x="179" y="234" textAnchor="middle" className="font-game" fontSize="11" fill={EMERALD_P}>÷4</text>
        </g>
      )}

      {showRight35 && (
        <g opacity={right35Anim}>
          <text x={242} y={Y_FRAC + 6} textAnchor="middle" className="font-game" fontSize="24" fill={isChampion ? GOLD_SUM : INK}>=</text>
          <g transform={`translate(${X_R}, ${Y_FRAC}) scale(${right35Slam.sx}, ${right35Slam.sy}) translate(${-X_R}, ${-Y_FRAC})`}>
            {renderStageFrac(X_R, lerp(Y_FRAC - 18, Y_FRAC, right35Anim), 3, 5, {
              barWidth: 36,
              scale: lerp(0.78, 1, right35Anim),
              numColor: isChampion ? GOLD_SUM : EMERALD_P,
              denColor: isChampion ? '#7DD3FC' : BLUE_P,
              isChampion,
            })}
          </g>
        </g>
      )}

      {step === 2 && renderShards(STAMP_X, STAMP_TOP_Y, p, 0.65, 0.84, 'div-bonk')}

      <g>
        {renderFracBarRow(BAR_X, 252, BAR_W, 21, 20, 12, '#93C5FD', 12, 20, isChampion)}
        {showMid610 && (
          <g opacity={mid610Anim}>
            {renderFracBarRow(BAR_X, 281, BAR_W, 21, 10, 6, '#FDBA74', 6, 10, isChampion)}
          </g>
        )}
        {showRight35 && (
          <g opacity={right35Anim}>
            {renderFracBarRow(BAR_X, 310, BAR_W, 21, 5, 3, '#6EE7B7', 3, 5, isChampion)}
          </g>
        )}
        <line x1={ALIGN_X} y1="245" x2={ALIGN_X} y2={showRight35 ? 338 : showMid610 ? 308 : 278} stroke={isChampion ? GOLD_SUM : RED_WARN} strokeWidth="2.6" strokeDasharray="4 3" />
        <circle cx={ALIGN_X} cy="262.5" r="4" fill={GOLD_SUM} stroke={RED_WARN} strokeWidth="1.6" />
        {showMid610 && <circle cx={ALIGN_X} cy="291.5" r="4" fill={GOLD_SUM} stroke={RED_WARN} strokeWidth="1.6" />}
        {showRight35 && <circle cx={ALIGN_X} cy="320.5" r="4" fill={GOLD_SUM} stroke={RED_WARN} strokeWidth="1.6" />}
      </g>

      {step === 2 && bonkExt > 0.02 && (
        <g>
          <path d={`M ${sX} ${sY} Q ${bonkCpx} ${bonkCpy} ${bonkEndX} ${bonkEndY}`} fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx={bonkEndX} cy={bonkEndY} r="7.5" fill="#FDE047" stroke={INK} strokeWidth="2.2" />
        </g>
      )}

      {isChampion && renderChampionSparks(jx, jy - 8, p)}
      {renderJollaman(jx, jy, jrot, jScaleX, jScaleY, isChampion, armsUp, isPanic, {
        carryNode,
        hideRightArm: step === 2 && bonkExt > 0.02,
      })}
    </g>
  );
}

// ============================================================================
// SCENE C: 5-1-4-04 약분을 알아볼까요 (12/16 = 6/8 = 3/4)
// ============================================================================
function renderReduceMeaningScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const X_L = 74;
  const X_M = 180;
  const X_R = 286;
  const Y_FRAC = 148;
  const BAR_X = 96;
  const BAR_W = 208; // 208/16=13, 208/8=26, 208/4=52
  const ALIGN_X = BAR_X + (BAR_W * 12) / 16; // 96 + 156 = 252

  let jx = X_L;
  let jy = 354;
  let jrot = 0;
  const jScaleX = step === 0 ? 0.92 : 0.72;
  const jScaleY = step === 0 ? 0.92 : 0.72;
  let armsUp = false;
  let isPanic = false;
  let thinking = false;

  if (step === 0) {
    jx = 76;
    jy = 340 - Math.abs(Math.sin(p * Math.PI * 2)) * 4;
    thinking = true;
  } else if (step === 1) {
    if (p < 0.2) {
      const t = easeOutCubic(p / 0.2);
      jx = lerp(X_L, X_M - 22, t);
      jy = lerp(354, 152, t) + arcY(t, 28);
      jrot = lerp(0, 16, t);
      armsUp = true;
    } else if (p < 0.42) {
      const t = easeInOutCubic((p - 0.2) / 0.22);
      jx = lerp(X_M - 22, X_M, t);
      jy = lerp(152, 354, t);
      jrot = lerp(16, 0, t);
    } else if (p >= 0.62) {
      jx = X_M;
      jy = 354;
      jrot = Math.sin(((p - 0.62) / 0.38) * Math.PI * 3) * 8;
      isPanic = true;
    } else {
      jx = X_M;
      jy = 354;
    }
  } else if (step === 2) {
    if (p < 0.17) {
      const t = easeOutCubic(p / 0.17);
      jx = lerp(X_M + 20, X_M - 10, t);
      jy = lerp(354, 178, t) + arcY(t, 24);
      jrot = lerp(-10, 20, t);
      armsUp = true;
    } else if (p < 0.34) {
      const t = easeInOutCubic((p - 0.17) / 0.17);
      jx = lerp(X_M - 10, X_L + 34, t);
      jy = lerp(178, 354, t);
      jrot = lerp(20, -6, t);
    } else if (p < 0.56) {
      const t = easeOutCubic((p - 0.34) / 0.22);
      jx = lerp(X_L + 34, 134, t);
      jy = lerp(354, 184, t) + arcY(t, 28);
      armsUp = true;
    } else if (p < 0.8) {
      const t = easeInOutCubic((p - 0.56) / 0.24);
      jx = lerp(134, X_M, t);
      jy = lerp(184, 354, t);
    } else {
      jx = X_M;
      jy = 354;
    }
  } else if (step === 3) {
    if (p < 0.24) {
      const t = easeOutCubic(p / 0.24);
      jx = lerp(X_M, 180, t);
      jy = lerp(354, 118, t) + arcY(t, 26);
      jrot = lerp(0, -14, t);
      armsUp = true;
    } else if (p < 0.52) {
      const t = easeInOutCubic((p - 0.24) / 0.28);
      jx = lerp(180, X_R, t);
      jy = lerp(118, 176, t) + arcY(t, 22);
      jrot = lerp(-14, 12, t);
      armsUp = true;
    } else if (p < 0.74) {
      const t = easeInOutCubic((p - 0.52) / 0.22);
      jx = lerp(X_R, 180, t);
      jy = lerp(176, 354, t);
      jrot = lerp(12, 0, t);
    } else {
      const t = clamp01((p - 0.74) / 0.26);
      jx = 180;
      jy = 354 - Math.sin(t * Math.PI * 2) * 12;
      armsUp = true;
    }
  }

  const shake =
    step === 1
      ? stageShake(p, 0.36, 5)
      : step === 2
      ? stageShake(p, 0.17, 8)
      : step === 3
      ? stageShake(p, 0.42, 4.5)
      : { x: 0, y: 0 };
  const bonkHammer = step === 2 && p >= 0.02 && p < 0.3;
  const carryNode =
    step === 2 && p >= 0.3 && p < 0.52
      ? renderMiniCard('÷2', { color: PINK_ARROW, border: PINK_ARROW, bg: '#FDF2F8', w: 44, h: 26 })
      : step === 3 && p >= 0.06 && p < 0.46
      ? renderMiniCard('÷4', { color: EMERALD_P, border: EMERALD_P, bg: '#ECFDF5', w: 44, h: 26 })
      : undefined;

  const leftBounce =
    (step === 1 && p >= 0.18 && p < 0.34) ||
    (step === 2 && p >= 0.44 && p < 0.62) ||
    (step === 3 && p >= 0.18 && p < 0.36)
      ? 1 + Math.sin(clamp01(p * 5) * Math.PI) * 0.08
      : 1;

  const showWrong44 = (step === 1 && p >= 0.36) || (step === 2 && p < 0.44);
  const wrong44Progress = step === 1 ? clamp01((p - 0.36) / 0.22) : 1;
  const wrong44Fling = step === 2 ? seg(p, 0.17, 0.44) : 0;

  const showMid68 = (step === 2 && p >= 0.48) || step >= 3;
  const mid68Anim = step === 2 ? easeOutCubic(clamp01((p - 0.48) / 0.32)) : 1;
  const mid68Slam = step === 2 ? slamScale(seg(p, 0.48, 0.7)) : { sx: 1, sy: 1 };

  const showRight34 = step === 3 && p >= 0.42;
  const right34Anim = step === 3 ? easeOutCubic(clamp01((p - 0.42) / 0.32)) : 0;
  const right34Slam = step === 3 ? slamScale(seg(p, 0.42, 0.64)) : { sx: 1, sy: 1 };

  const slash2Prog = step === 2 ? easeOutCubic(clamp01((p - 0.36) / 0.16)) : 0;
  const slash4Prog = step === 3 ? easeOutCubic(clamp01((p - 0.18) / 0.16)) : 0;

  const showHintSign = step === 0 && p >= 0.44;
  const hintAnim = step === 0 ? easeOutBack(clamp01((p - 0.44) / 0.24)) : 0;

  return (
    <g transform={`translate(${shake.x}, ${shake.y})`}>
      {/* Step 0: Thinking bubble right above head + hint sign planted in green ground */}
      {step === 0 && (
        <g>
          {showHintSign && (
            <g transform={`translate(254, 344) scale(${hintAnim})`}>
              <rect x="-5" y="24" width="10" height="52" rx="3" fill="#B45309" stroke={INK} strokeWidth="2.2" />
              <ellipse cx="0" cy="76" rx="16" ry="5" fill="rgba(20,27,41,0.22)" />
              <rect x="-94" y="-24" width="188" height="48" rx="12" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.8" />
              <text x="0" y="-3" textAnchor="middle" className="font-game" fontSize="11" fill="#92400E">
                12와 16의 공약수를
              </text>
              <text x="0" y="14" textAnchor="middle" className="font-game" fontSize="11.8" fill={RED_WARN}>
                찾아봐! (÷2, ÷4)
              </text>
            </g>
          )}
          <g transform={`translate(102, 276) scale(${easeOutBack(clamp01(p / 0.18))})`}>
            <rect x="-68" y="-20" width="136" height="34" rx="14" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <polygon points="-24,14 -18,24 -10,14" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
            <line x1="-23" y1="13" x2="-11" y2="13" stroke="#FFFFFF" strokeWidth="3.2" />
            <text x="0" y="2" textAnchor="middle" className="font-game" fontSize="11.4" fill={INK}>
              약분.. 뭘로 나누지?
            </text>
          </g>
        </g>
      )}

      {/* Left Base Fraction 12/16 */}
      {renderStageFrac(X_L, Y_FRAC, 12, 16, {
        barWidth: 42,
        scale: leftBounce,
        isChampion,
      })}

      {/* Animated Diagonal Slashes on 12/16 in Step 2 (÷2) & Step 3 (÷4) */}
      {step === 2 && slash2Prog > 0.05 && (
        <g>
          <line
            x1={X_L - 18}
            y1={Y_FRAC - 11}
            x2={lerp(X_L - 18, X_L + 18, slash2Prog)}
            y2={lerp(Y_FRAC - 11, Y_FRAC - 31, slash2Prog)}
            stroke={PINK_ARROW}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <line
            x1={X_L - 18}
            y1={Y_FRAC + 29}
            x2={lerp(X_L - 18, X_L + 18, slash2Prog)}
            y2={lerp(Y_FRAC + 29, Y_FRAC + 9, slash2Prog)}
            stroke={PINK_ARROW}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </g>
      )}
      {step === 3 && slash4Prog > 0.05 && (
        <g>
          <line
            x1={X_L - 18}
            y1={Y_FRAC - 11}
            x2={lerp(X_L - 18, X_L + 18, slash4Prog)}
            y2={lerp(Y_FRAC - 11, Y_FRAC - 31, slash4Prog)}
            stroke={isChampion ? '#34D399' : EMERALD_P}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <line
            x1={X_L - 18}
            y1={Y_FRAC + 29}
            x2={lerp(X_L - 18, X_L + 18, slash4Prog)}
            y2={lerp(Y_FRAC + 29, Y_FRAC + 9, slash4Prog)}
            stroke={isChampion ? '#34D399' : EMERALD_P}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* Step 1 Wrong ÷3 (top) & ÷4 (bottom) -> 4/4 */}
      {step === 1 && p >= 0.22 && (
        <g opacity={clamp01((p - 0.22) / 0.14)}>
          <path
            d={`M ${X_L + 18} ${Y_FRAC - 34} Q 127 ${Y_FRAC - 72} ${X_M - 16} ${Y_FRAC - 34}`}
            fill="none"
            stroke={RED_WARN}
            strokeWidth="2.8"
            strokeDasharray="5 3"
          />
          <polygon points={`${X_M - 21},${Y_FRAC - 34} ${X_M - 12},${Y_FRAC - 32} ${X_M - 16},${Y_FRAC - 41}`} fill={RED_WARN} />
          <rect x="109" y={Y_FRAC - 74} width="36" height="19" rx="9" fill="#FEE2E2" stroke={RED_WARN} strokeWidth="2" />
          <text x="127" y={Y_FRAC - 61} textAnchor="middle" className="font-game" fontSize="11" fill={RED_WARN}>
            ÷3
          </text>

          <path
            d={`M ${X_L + 18} ${Y_FRAC + 38} Q 127 ${Y_FRAC + 74} ${X_M - 16} ${Y_FRAC + 38}`}
            fill="none"
            stroke={RED_WARN}
            strokeWidth="2.8"
            strokeDasharray="5 3"
          />
          <polygon points={`${X_M - 21},${Y_FRAC + 37} ${X_M - 12},${Y_FRAC + 35} ${X_M - 16},${Y_FRAC + 44}`} fill={RED_WARN} />
          <rect x="109" y={Y_FRAC + 55} width="36" height="19" rx="9" fill="#FEE2E2" stroke={RED_WARN} strokeWidth="2" />
          <text x="127" y={Y_FRAC + 68} textAnchor="middle" className="font-game" fontSize="11" fill={RED_WARN}>
            ÷4?!
          </text>
        </g>
      )}

      {showWrong44 && (
        <g
          transform={`translate(${wrong44Fling * 165}, ${-wrong44Fling * 68 + wrong44Fling * wrong44Fling * 130}) rotate(${wrong44Fling * 460}, ${X_M}, ${Y_FRAC})`}
          opacity={clamp01(1 - wrong44Fling * 0.9)}
        >
          {((step === 1 && p >= 0.62) || (step === 2 && p < 0.17)) && (
            <g>
              <rect
                x={X_M - 30}
                y={Y_FRAC - 44}
                width="60"
                height="86"
                rx="8"
                fill="rgba(239,68,68,0.16)"
                stroke="#EF4444"
                strokeWidth="2.5"
                strokeDasharray="4 3"
              />
            </g>
          )}
          <text x={128} y={Y_FRAC + 6} textAnchor="middle" className="font-game" fontSize="22" fill={RED_WARN}>
            ≠
          </text>
          {renderStageFrac(X_M, lerp(Y_FRAC - 24, Y_FRAC, wrong44Progress), 4, 4, {
            scale: lerp(0.75, 1, wrong44Progress),
            numColor: RED_WARN,
            denColor: RED_WARN,
          })}
        </g>
      )}

      {renderShards(X_M, Y_FRAC, p, 0.17, 0.44, 'red-sh')}

      {/* Step 2 & 3: Pink Twin ÷2 Arcs */}
      {((step === 2 && p >= 0.38) || step >= 3) && (() => {
        const arcProg = step === 2 ? easeOutCubic(clamp01((p - 0.38) / 0.24)) : 1;
        return (
          <g opacity={arcProg}>
            <path
              d={`M ${X_L + 18} ${Y_FRAC - 34} Q 127 ${Y_FRAC - 70} ${X_M - 16} ${Y_FRAC - 34}`}
              fill="none"
              stroke={isChampion ? '#F472B6' : PINK_ARROW}
              strokeWidth="2.8"
            />
            <polygon
              points={`${X_M - 20},${Y_FRAC - 33} ${X_M - 12},${Y_FRAC - 31} ${X_M - 15},${Y_FRAC - 40}`}
              fill={isChampion ? '#F472B6' : PINK_ARROW}
            />
            <rect x="110" y={Y_FRAC - 68} width="34" height="17" rx="8.5" fill="#FFFFFF" stroke={PINK_ARROW} strokeWidth="1.8" />
            <text x="127" y={Y_FRAC - 56} textAnchor="middle" className="font-game" fontSize="11" fill={PINK_ARROW}>
              ÷2
            </text>

            <path
              d={`M ${X_L + 18} ${Y_FRAC + 38} Q 127 ${Y_FRAC + 74} ${X_M - 16} ${Y_FRAC + 38}`}
              fill="none"
              stroke={isChampion ? '#F472B6' : PINK_ARROW}
              strokeWidth="2.8"
            />
            <polygon
              points={`${X_M - 20},${Y_FRAC + 37} ${X_M - 12},${Y_FRAC + 35} ${X_M - 15},${Y_FRAC + 44}`}
              fill={isChampion ? '#F472B6' : PINK_ARROW}
            />
            <rect x="110" y={Y_FRAC + 55} width="34" height="17" rx="8.5" fill="#FFFFFF" stroke={PINK_ARROW} strokeWidth="1.8" />
            <text x="127" y={Y_FRAC + 67} textAnchor="middle" className="font-game" fontSize="11" fill={PINK_ARROW}>
              ÷2
            </text>
          </g>
        );
      })()}

      {/* Equals + Middle Fraction 6/8 */}
      {showMid68 && (
        <g opacity={mid68Anim}>
          <text
            x={128}
            y={Y_FRAC + 6}
            textAnchor="middle"
            className="font-game"
            fontSize="24"
            fill={isChampion ? GOLD_SUM : INK}
          >
            =
          </text>
          <g transform={`translate(${X_M}, ${Y_FRAC}) scale(${mid68Slam.sx}, ${mid68Slam.sy}) translate(${-X_M}, ${-Y_FRAC})`}>
            {renderStageFrac(X_M, lerp(Y_FRAC - 18, Y_FRAC, mid68Anim), 6, 8, {
              scale: lerp(0.78, 1, mid68Anim),
              numColor: isChampion ? GOLD_SUM : PINK_ARROW,
              denColor: isChampion ? '#7DD3FC' : BLUE_P,
              isChampion,
            })}
          </g>
        </g>
      )}

      {/* Step 3: Emerald Outer Twin ÷4 Arcs */}
      {step === 3 && p >= 0.22 && (() => {
        const arcProg = easeOutCubic(clamp01((p - 0.22) / 0.26));
        return (
          <g opacity={arcProg}>
            <path
              d={`M ${X_L} ${Y_FRAC - 44} Q 180 ${Y_FRAC - 118} ${X_R} ${Y_FRAC - 44}`}
              fill="none"
              stroke={isChampion ? '#34D399' : EMERALD_P}
              strokeWidth="2.8"
            />
            <polygon
              points={`${X_R - 6},${Y_FRAC - 42} ${X_R + 2},${Y_FRAC - 41} ${X_R - 1},${Y_FRAC - 50}`}
              fill={isChampion ? '#34D399' : EMERALD_P}
            />
            <rect x="163" y={Y_FRAC - 90} width="34" height="18" rx="9" fill="#FFFFFF" stroke={EMERALD_P} strokeWidth="1.8" />
            <text x="180" y={Y_FRAC - 77} textAnchor="middle" className="font-game" fontSize="11.2" fill={EMERALD_P}>
              ÷4
            </text>

            <path
              d={`M ${X_L} ${Y_FRAC + 46} Q 180 ${Y_FRAC + 104} ${X_R} ${Y_FRAC + 46}`}
              fill="none"
              stroke={isChampion ? '#34D399' : EMERALD_P}
              strokeWidth="2.8"
            />
            <polygon
              points={`${X_R - 6},${Y_FRAC + 44} ${X_R + 2},${Y_FRAC + 43} ${X_R - 1},${Y_FRAC + 52}`}
              fill={isChampion ? '#34D399' : EMERALD_P}
            />
            <rect x="163" y={Y_FRAC + 66} width="34" height="18" rx="9" fill="#FFFFFF" stroke={EMERALD_P} strokeWidth="1.8" />
            <text x="180" y={Y_FRAC + 79} textAnchor="middle" className="font-game" fontSize="11.2" fill={EMERALD_P}>
              ÷4
            </text>
          </g>
        );
      })()}

      {/* Equals + Right Fraction 3/4 */}
      {showRight34 && (
        <g opacity={right34Anim}>
          <text
            x={232}
            y={Y_FRAC + 6}
            textAnchor="middle"
            className="font-game"
            fontSize="24"
            fill={isChampion ? GOLD_SUM : INK}
          >
            =
          </text>
          <g transform={`translate(${X_R}, ${Y_FRAC}) scale(${right34Slam.sx}, ${right34Slam.sy}) translate(${-X_R}, ${-Y_FRAC})`}>
            {renderStageFrac(X_R, lerp(Y_FRAC - 18, Y_FRAC, right34Anim), 3, 4, {
              scale: lerp(0.78, 1, right34Anim),
              numColor: isChampion ? GOLD_SUM : EMERALD_P,
              denColor: isChampion ? '#7DD3FC' : BLUE_P,
              isChampion,
            })}
          </g>
        </g>
      )}

      {/* Visual Equal-Length Fraction Bars (y=250..330) */}
      <g>
        {renderFracBarRow(BAR_X, 250, BAR_W, 21, 16, 12, '#93C5FD', 12, 16, isChampion)}

        {showWrong44 && (
          <g opacity={wrong44Progress}>
            {renderFracBarRow(BAR_X, 279, BAR_W, 21, 4, 4, '#FCA5A5', 4, 4, false, true)}
          </g>
        )}
        {showMid68 && (
          <g opacity={mid68Anim}>
            {renderFracBarRow(BAR_X, 279, BAR_W, 21, 8, 6, '#F9A8D4', 6, 8, isChampion)}
          </g>
        )}

        {showRight34 && (
          <g opacity={right34Anim}>
            {renderFracBarRow(BAR_X, 308, BAR_W, 21, 4, 3, '#6EE7B7', 3, 4, isChampion)}
          </g>
        )}

        <line
          x1={ALIGN_X}
          y1="243"
          x2={ALIGN_X}
          y2={showRight34 ? 336 : showWrong44 || showMid68 ? 306 : 276}
          stroke={isChampion ? GOLD_SUM : RED_WARN}
          strokeWidth="2.6"
          strokeDasharray="4 3"
        />
        <circle cx={ALIGN_X} cy="260.5" r="4" fill={GOLD_SUM} stroke={RED_WARN} strokeWidth="1.6" />
        {showMid68 && (
          <circle cx={ALIGN_X} cy="289.5" r="4" fill={GOLD_SUM} stroke={RED_WARN} strokeWidth="1.6" />
        )}
        {showRight34 && (
          <circle cx={ALIGN_X} cy="318.5" r="4" fill={GOLD_SUM} stroke={RED_WARN} strokeWidth="1.6" />
        )}
      </g>

      {/* Lower-center Warning Banner after pause (step 1) */}
      {step === 1 && p >= 0.62 && (
        <g transform="translate(180, 212)">
          <rect x="-152" y="-23" width="304" height="46" rx="14" fill={blinkOn ? '#DC2626' : '#B91C1C'} stroke="#FFFFFF" strokeWidth="3" />
          <text x="0" y="5.5" textAnchor="middle" className="font-game" fontSize="13.5" fill="#FFFFFF">
            앗! 위·아래를 <tspan fill="#FEF08A">같은 공약수</tspan>로 나눠야 해!
          </text>
        </g>
      )}

      {isChampion && renderChampionSparks(jx, jy - 8, p)}
      {renderJollaman(jx, jy, jrot, jScaleX, jScaleY, isChampion, armsUp, isPanic, { carryNode, bonkHammer, thinking })}
    </g>
  );
}

// ============================================================================
// SCENE D: 5-1-4-06 기약분수를 알아볼까요 (12/18 = 6/9 = 2/3)
// ============================================================================
function renderIrreducibleScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const X_L = 66;
  const X_M = 186;
  const X_R = 296;
  const Y_FRAC = 148;
  const STAMP_X_L = X_L + 46; // 112 (right side of 12/18)
  const STAMP_X_M = X_M + 44; // 230 (right side of 6/9)
  const STAMP_TOP_Y = Y_FRAC - 22;
  const STAMP_BOT_Y = Y_FRAC + 22;
  const BAR_X = 96;
  const BAR_W = 216; // 216/18=12, 216/9=24, 216/3=72
  const ALIGN_X = BAR_X + (BAR_W * 12) / 18; // 96 + 144 = 240

  const isFakeChampPhase = step === 2 && p < 0.35;
  const isTwistAlarm = step === 2 && p >= 0.35;

  let jx = 76;
  let jy = 354;
  let jrot = 0;
  const jScaleX = step === 0 ? 0.92 : 0.72;
  const jScaleY = step === 0 ? 0.92 : 0.72;
  let armsUp = false;
  let isPanic = false;
  let thinking = false;

  if (step === 0) {
    jx = 76;
    jy = 340 - Math.abs(Math.sin(p * Math.PI * 2)) * 4;
    thinking = true;
  } else if (step === 1) {
    // Carry orange ÷2 card, jump RIGHT of 12/18 twice to drop ÷2 on numerator & denominator
    if (p < 0.22) {
      const t = easeOutCubic(p / 0.22);
      jx = lerp(76, STAMP_X_L + 18, t);
      jy = lerp(354, STAMP_TOP_Y + 46, t) + arcY(t, 28);
      jrot = lerp(0, 10, t);
      armsUp = true;
    } else if (p < 0.36) {
      const t = easeInOutCubic((p - 0.22) / 0.14);
      jx = STAMP_X_L + 18;
      jy = lerp(STAMP_TOP_Y + 46, STAMP_BOT_Y + 48, t);
      jrot = lerp(10, -4, t);
    } else if (p < 0.56) {
      const t = easeInOutCubic((p - 0.36) / 0.2);
      jx = lerp(STAMP_X_L + 18, X_M, t);
      jy = lerp(STAMP_BOT_Y + 48, 354, t);
      jrot = lerp(-4, 0, t);
    } else {
      jx = X_M;
      jy = 354 - (p >= 0.68 ? Math.sin(seg(p, 0.68, 1) * Math.PI * 2) * 8 : 0);
      armsUp = p >= 0.68;
    }
  } else if (step === 2) {
    // Fake champion ending (dark BG + celebrating sunglasses J-man) -> twin siren plot twist!
    if (isFakeChampPhase) {
      jx = 180;
      jy = 354 - Math.abs(Math.sin(seg(p, 0, 0.35) * Math.PI * 3)) * 14;
      armsUp = true;
    } else {
      jx = 180;
      jy = 354;
      jrot = Math.sin(seg(p, 0.35, 1) * Math.PI * 6) * 10;
      isPanic = true;
    }
  } else if (step === 3) {
    // Carry emerald ÷3 card, jump RIGHT of 6/9 to drop ÷3 stamps -> slash -> real 2/3 crown ending
    if (p < 0.22) {
      const t = easeOutCubic(p / 0.22);
      jx = lerp(X_M - 8, STAMP_X_M + 18, t);
      jy = lerp(354, STAMP_TOP_Y + 56, t) + arcY(t, 26);
      jrot = lerp(0, 10, t);
      armsUp = true;
    } else if (p < 0.44) {
      const t = easeInOutCubic((p - 0.22) / 0.22);
      jx = lerp(STAMP_X_M + 18, X_R, t);
      jy = lerp(STAMP_TOP_Y + 56, 354, t);
      jrot = lerp(10, 0, t);
    } else if (p < 0.62) {
      jx = X_R;
      jy = 354;
      armsUp = true;
    } else {
      const t = seg(p, 0.62, 1);
      jx = lerp(X_R, 180, easeOutCubic(clamp01(t * 1.4)));
      jy = 354 - Math.abs(Math.sin(t * Math.PI * 3)) * 14;
      armsUp = true;
    }
  }

  const shake =
    step === 2 && p >= 0.35
      ? stageShake(p, 0.35, 7)
      : step === 3
      ? stageShake(p, 0.52, 4.5)
      : { x: 0, y: 0 };

  const carryNode =
    step === 1 && p < 0.34
      ? renderMiniCard('÷2', { color: ORANGE_P, border: ORANGE_P, bg: '#FFF7ED', w: 42, h: 25 })
      : step === 3 && p < 0.24
      ? renderMiniCard('÷3', { color: EMERALD_P, border: EMERALD_P, bg: '#ECFDF5', w: 42, h: 25 })
      : undefined;

  const showHintSign = step === 0 && p >= 0.44;
  const hintAnim = step === 0 ? easeOutBack(clamp01((p - 0.44) / 0.24)) : 0;

  const isCleanHoldStep3 = step === 3 && p >= 0.6 && p < 0.78;
  const showTopDiv2Stamp = ((step === 1 && p >= 0.2) || step >= 2) && !isCleanHoldStep3 && !(step === 3 && isChampion);
  const showBotDiv2Stamp = ((step === 1 && p >= 0.34) || step >= 2) && !isCleanHoldStep3 && !(step === 3 && isChampion);
  const slash1Prog = step === 1 ? easeOutCubic(clamp01((p - 0.48) / 0.16)) : step === 2 || (step === 3 && p < 0.6) ? 1 : 0;
  const arc1Prog = step === 1 ? easeOutCubic(clamp01((p - 0.52) / 0.18)) : step === 2 || (step === 3 && p < 0.6) ? 1 : 0;
  const showMid69 = (step === 1 && p >= 0.66) || step >= 2;
  const mid69Anim = step === 1 ? easeOutCubic(clamp01((p - 0.66) / 0.2)) : 1;
  const mid69Slam = step === 1 ? slamScale(seg(p, 0.66, 0.84)) : { sx: 1, sy: 1 };

  const showTopDiv3Stamp = step === 3 && p >= 0.2 && p < 0.6;
  const showBotDiv3Stamp = step === 3 && p >= 0.24 && p < 0.6;
  const slash2Prog = step === 3 && p < 0.6 ? easeOutCubic(clamp01((p - 0.3) / 0.18)) : 0;
  const arc2Prog = step === 3 && p < 0.6 ? easeOutCubic(clamp01((p - 0.36) / 0.18)) : 0;
  const showRight23 = step === 3 && p >= 0.46;
  const right23Anim = step === 3 ? easeOutCubic(clamp01((p - 0.46) / 0.12)) : 0;
  const right23Slam = step === 3 ? slamScale(seg(p, 0.46, 0.6)) : { sx: 1, sy: 1 };
  const crownProg = step === 3 ? easeOutCubic(clamp01((p - 0.78) / 0.16)) : 0;

  return (
    <g transform={`translate(${shake.x}, ${shake.y})`}>
      {/* Step 0: Thinking bubble right above head + hint sign planted in green ground */}
      {step === 0 && (
        <g>
          {showHintSign && (
            <g transform={`translate(254, 344) scale(${hintAnim})`}>
              <rect x="-5" y="24" width="10" height="52" rx="3" fill="#B45309" stroke={INK} strokeWidth="2.2" />
              <ellipse cx="0" cy="76" rx="16" ry="5" fill="rgba(20,27,41,0.22)" />
              <rect x="-92" y="-24" width="184" height="48" rx="12" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.8" />
              <text x="0" y="-3" textAnchor="middle" className="font-game" fontSize="11.2" fill="#92400E">
                12와 18의 공약수를
              </text>
              <text x="0" y="14" textAnchor="middle" className="font-game" fontSize="12" fill={RED_WARN}>
                생각해봐!
              </text>
            </g>
          )}
          <g transform={`translate(102, 276) scale(${easeOutBack(clamp01(p / 0.18))})`}>
            <rect x="-68" y="-20" width="136" height="34" rx="14" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <polygon points="-24,14 -18,24 -10,14" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
            <line x1="-23" y1="13" x2="-11" y2="13" stroke="#FFFFFF" strokeWidth="3.2" />
            <text x="0" y="2" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
              약분.. 뭘로 나누지?
            </text>
          </g>
        </g>
      )}

      {/* Left Base Fraction 12/18 */}
      {renderStageFrac(X_L, Y_FRAC, 12, 18, { barWidth: 42, isChampion })}

      {/* Right-side orange ÷2 stamps on 12/18 */}
      {showTopDiv2Stamp && (
        <g transform={`translate(${STAMP_X_L}, ${STAMP_TOP_Y})`}>
          <rect x="-17" y="-10" width="34" height="20" rx="6" fill="#FFF7ED" stroke={ORANGE_P} strokeWidth="2.2" />
          <text x="0" y="4" textAnchor="middle" className="font-game" fontSize="11.5" fill={ORANGE_P}>÷2</text>
        </g>
      )}
      {showBotDiv2Stamp && (
        <g transform={`translate(${STAMP_X_L}, ${STAMP_BOT_Y})`}>
          <rect x="-17" y="-10" width="34" height="20" rx="6" fill="#FFF7ED" stroke={ORANGE_P} strokeWidth="2.2" />
          <text x="0" y="4" textAnchor="middle" className="font-game" fontSize="11.5" fill={ORANGE_P}>÷2</text>
        </g>
      )}

      {/* Diagonal slash (빗금) on 12 and 18 */}
      {slash1Prog > 0.05 && (
        <g>
          <line x1={X_L - 18} y1={Y_FRAC - 11} x2={lerp(X_L - 18, X_L + 18, slash1Prog)} y2={lerp(Y_FRAC - 11, Y_FRAC - 31, slash1Prog)} stroke={ORANGE_P} strokeWidth="3.2" strokeLinecap="round" />
          <line x1={X_L - 18} y1={Y_FRAC + 29} x2={lerp(X_L - 18, X_L + 18, slash1Prog)} y2={lerp(Y_FRAC + 29, Y_FRAC + 9, slash1Prog)} stroke={ORANGE_P} strokeWidth="3.2" strokeLinecap="round" />
        </g>
      )}

      {/* Equals + Middle Fraction 6/9 */}
      {showMid69 && (
        <g opacity={mid69Anim}>
          <text x={144} y={Y_FRAC + 6} textAnchor="middle" className="font-game" fontSize="24" fill={isChampion ? GOLD_SUM : INK}>=</text>
          <g transform={`translate(${X_M}, ${Y_FRAC}) scale(${mid69Slam.sx}, ${mid69Slam.sy}) translate(${-X_M}, ${-Y_FRAC})`}>
            {renderStageFrac(X_M, lerp(Y_FRAC - 18, Y_FRAC, mid69Anim), 6, 9, {
              barWidth: 40,
              scale: lerp(0.78, 1, mid69Anim),
              numColor: isTwistAlarm ? RED_WARN : isChampion ? GOLD_SUM : ORANGE_P,
              denColor: isTwistAlarm ? RED_WARN : isChampion ? '#7DD3FC' : BLUE_P,
              isChampion,
            })}
          </g>
        </g>
      )}

      {/* Step 2 Fake Champion Badge -> Twin Siren "끝이 아냐!!" Plot Twist */}
      {isFakeChampPhase && (
        <g transform="translate(180, 68)">
          <rect x="-82" y="-18" width="164" height="36" rx="12" fill={GOLD_SUM} stroke={INK} strokeWidth="2.4" />
          <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            기약분수 성공~?!
          </text>
        </g>
      )}
      {isTwistAlarm && (
        <g>
          <rect x={X_M - 30} y={Y_FRAC - 44} width="60" height="86" rx="8" fill="rgba(239,68,68,0.2)" stroke="#EF4444" strokeWidth="2.8" strokeDasharray="4 3" />
          <g transform="translate(180, 72)">
            <rect x="-106" y="-22" width="212" height="44" rx="12" fill={blinkOn ? '#DC2626' : '#991B1B'} stroke="#FFFFFF" strokeWidth="2.8" />
            <text x="0" y="-1" textAnchor="middle" className="font-game" fontSize="16.5" fill="#FEF08A">
              끝이 아냐!!
            </text>
            <text x="0" y="15" textAnchor="middle" className="font-game" fontSize="10.2" fill="#FFFFFF">
              공약수 3으로 더 나눌 수 있어!
            </text>
          </g>
        </g>
      )}

      {/* Step 3 Right-side emerald ÷3 stamps on 6/9 */}
      {showTopDiv3Stamp && (
        <g transform={`translate(${STAMP_X_M}, ${STAMP_TOP_Y})`}>
          <rect x="-17" y="-10" width="34" height="20" rx="6" fill="#ECFDF5" stroke={EMERALD_P} strokeWidth="2.2" />
          <text x="0" y="4" textAnchor="middle" className="font-game" fontSize="11.5" fill={EMERALD_P}>÷3</text>
        </g>
      )}
      {showBotDiv3Stamp && (
        <g transform={`translate(${STAMP_X_M}, ${STAMP_BOT_Y})`}>
          <rect x="-17" y="-10" width="34" height="20" rx="6" fill="#ECFDF5" stroke={EMERALD_P} strokeWidth="2.2" />
          <text x="0" y="4" textAnchor="middle" className="font-game" fontSize="11.5" fill={EMERALD_P}>÷3</text>
        </g>
      )}

      {/* Diagonal slash (빗금) on 6 and 9 */}
      {slash2Prog > 0.05 && (
        <g>
          <line x1={X_M - 18} y1={Y_FRAC - 11} x2={lerp(X_M - 18, X_M + 18, slash2Prog)} y2={lerp(Y_FRAC - 11, Y_FRAC - 31, slash2Prog)} stroke={isChampion ? '#34D399' : EMERALD_P} strokeWidth="3.2" strokeLinecap="round" />
          <line x1={X_M - 18} y1={Y_FRAC + 29} x2={lerp(X_M - 18, X_M + 18, slash2Prog)} y2={lerp(Y_FRAC + 29, Y_FRAC + 9, slash2Prog)} stroke={isChampion ? '#34D399' : EMERALD_P} strokeWidth="3.2" strokeLinecap="round" />
        </g>
      )}

      {/* Equals + Right Fraction 2/3 */}
      {showRight23 && (
        <g opacity={right23Anim}>
          <text x={248} y={Y_FRAC + 6} textAnchor="middle" className="font-game" fontSize="24" fill={isChampion ? GOLD_SUM : INK}>=</text>
          <g transform={`translate(${X_R}, ${Y_FRAC}) scale(${right23Slam.sx}, ${right23Slam.sy}) translate(${-X_R}, ${-Y_FRAC})`}>
            {renderStageFrac(X_R, lerp(Y_FRAC - 18, Y_FRAC, right23Anim), 2, 3, {
              barWidth: 36,
              scale: lerp(0.78, 1, right23Anim),
              numColor: isChampion ? GOLD_SUM : EMERALD_P,
              denColor: isChampion ? '#7DD3FC' : BLUE_P,
              isChampion,
            })}
          </g>
        </g>
      )}

      {crownProg > 0.02 && (
        <g transform={`translate(${X_R}, ${Y_FRAC}) scale(${lerp(0.6, 1, crownProg)})`} opacity={crownProg}>
          <rect x="-32" y="-48" width="64" height="96" rx="8" fill="none" stroke={GOLD_SUM} strokeWidth="2.6" strokeDasharray="4 3" />
          <polygon points="-18,-52 -13,-64 -5,-56 0,-66 5,-56 13,-64 18,-52" fill={GOLD_SUM} stroke={INK} strokeWidth="1.8" />
          <rect x="-38" y="49" width="76" height="19" rx="6" fill={GOLD_SUM} stroke={INK} strokeWidth="1.5" />
          <text x="0" y="62" textAnchor="middle" className="font-game" fontSize="10.3" fill={INK}>공약수 1뿐!</text>
        </g>
      )}

      {/* (impact bursts omitted per unit-wide rule) */}

      {/* Visual Equal-Length Fraction Bars (12/18 = 6/9 = 2/3) */}
      {step >= 1 && (
        <g>
          {renderFracBarRow(BAR_X, 250, BAR_W, 21, 18, 12, '#93C5FD', 12, 18, isChampion)}
          {showMid69 && (
            <g opacity={mid69Anim}>
              {renderFracBarRow(BAR_X, 279, BAR_W, 21, 9, 6, '#FDBA74', 6, 9, isChampion)}
            </g>
          )}
          {showRight23 && (
            <g opacity={right23Anim}>
              {renderFracBarRow(BAR_X, 308, BAR_W, 21, 3, 2, '#6EE7B7', 2, 3, isChampion)}
            </g>
          )}
          <line x1={ALIGN_X} y1="243" x2={ALIGN_X} y2={showRight23 ? 336 : showMid69 ? 306 : 276} stroke={isChampion ? GOLD_SUM : RED_WARN} strokeWidth="2.6" strokeDasharray="4 3" />
          <circle cx={ALIGN_X} cy="260.5" r="4" fill={GOLD_SUM} stroke={RED_WARN} strokeWidth="1.6" />
          {showMid69 && <circle cx={ALIGN_X} cy="289.5" r="4" fill={GOLD_SUM} stroke={RED_WARN} strokeWidth="1.6" />}
          {showRight23 && <circle cx={ALIGN_X} cy="318.5" r="4" fill={GOLD_SUM} stroke={RED_WARN} strokeWidth="1.6" />}
        </g>
      )}

      {(isFakeChampPhase || isChampion) && renderChampionSparks(jx, jy - 8, p)}
      {renderJollaman(jx, jy, jrot, jScaleX, jScaleY, isFakeChampPhase || isChampion, armsUp, isPanic, {
        carryNode,
        thinking,
      })}
    </g>
  );
}

// ============================================================================
// SCENE D2: 5-1-4-07 최대공약수로 한 방에 기약분수 (12/18 → 세로셈 GCD 6 → ÷6 빔 → 2/3)
// ============================================================================
function renderReduceGcdScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const X_L = 88;
  const X_R = 274;
  const Y_FRAC = 152;
  const BAR_X = 96;
  const BAR_W = 216;
  const ALIGN_X = BAR_X + (BAR_W * 12) / 18; // 240

  let jx = 76;
  let jy = 354;
  const jrot = 0;
  const jScaleX = step === 0 ? 0.92 : 0.72;
  const jScaleY = step === 0 ? 0.92 : 0.72;
  let armsUp = false;
  let thinking = false;

  if (step === 0) {
    jx = 76;
    jy = 340 - Math.abs(Math.sin(p * Math.PI * 2)) * 4;
    thinking = true;
  } else if (step === 1) {
    // J-man stands on the ground watching the upside-down vertical division for GCD(12, 18)
    jx = 180;
    jy = 354;
    armsUp = p >= 0.8;
  } else {
    // J-man stays on ground (NO card jump!) while rounded dome UFO shoots 최대공약수 빔
    jx = 180;
    jy = 354 - (p >= 0.82 ? Math.abs(Math.sin(seg(p, 0.82, 1) * Math.PI * 3)) * 14 : 0);
    armsUp = p >= 0.6;
  }

  const shake =
    step === 2
      ? {
          x: stageShake(p, 0.28, 4).x + stageShake(p, 0.48, 4.5).x,
          y: stageShake(p, 0.28, 4).y + stageShake(p, 0.48, 4.5).y,
        }
      : { x: 0, y: 0 };

  const showHintSign = step === 0 && p >= 0.44;
  const hintAnim = step === 0 ? easeOutBack(clamp01((p - 0.44) / 0.24)) : 0;

  // Step 1: Upside-down division -> highlight 6 -> PAUSE -> UFO abducts 6 -> PAUSE
  const showDiv2 = step === 1 && p >= 0.1;
  const showQ69 = step === 1 && p >= 0.22;
  const showDiv3 = step === 1 && p >= 0.32;
  const showQ23 = step === 1 && p >= 0.42;
  const showGcdResult = step === 1 && p >= 0.5;
  const gcdHighlightT = step === 1 ? clamp01((p - 0.52) / 0.14) : 0;
  const showStep1Ufo = step === 1 && p >= 0.66;
  const step1UfoIn = step === 1 ? easeOutBack(clamp01((p - 0.66) / 0.1)) : 0;
  const step1Beam = step === 1 ? clamp01((p - 0.74) / 0.06) : 0;
  const abductT = step === 1 ? easeOutCubic(clamp01((p - 0.79) / 0.09)) : 0;
  const abductedDone = step === 1 && p >= 0.88;

  // Step 2: Dome UFO lands -> PAUSE -> slash + right-side ÷6 stamps -> 2/3 -> PAUSE -> dark champion ending
  const showUfo = step === 2 && !isChampion;
  const ufoDrop = step === 2 ? easeOutBack(clamp01(p / 0.14)) : 0;
  const ufoBeam = step === 2 ? clamp01((p - 0.08) / 0.08) : 0;
  const slashProg = step === 2 ? easeOutCubic(clamp01((p - 0.28) / 0.1)) : 0;
  const showDiv6Stamps = step === 2 && p >= 0.38;
  const div6StampAnim = step === 2 ? easeOutBack(clamp01((p - 0.38) / 0.08)) : 0;
  const showRight23 = step === 2 && p >= 0.48;
  const right23Anim = step === 2 ? easeOutCubic(clamp01((p - 0.48) / 0.12)) : 0;
  const right23Slam = step === 2 ? slamScale(seg(p, 0.48, 0.62)) : { sx: 1, sy: 1 };
  const crownProg = step === 2 ? easeOutCubic(clamp01((p - 0.58) / 0.12)) : 0;

  return (
    <g transform={`translate(${shake.x}, ${shake.y})`}>
      {step === 0 && (
        <g>
          {/* Hint sign lowered, wooden post planted firmly in middle of green ground */}
          {showHintSign && (
            <g transform={`translate(254, 344) scale(${hintAnim})`}>
              <rect x="-5" y="24" width="10" height="52" rx="3" fill="#B45309" stroke={INK} strokeWidth="2.2" />
              <ellipse cx="0" cy="76" rx="16" ry="5" fill="rgba(20,27,41,0.22)" />
              <rect x="-98" y="-24" width="196" height="48" rx="12" fill="#ECFDF5" stroke="#059669" strokeWidth="2.8" />
              <text x="0" y="-3" textAnchor="middle" className="font-game" fontSize="11" fill="#065F46">
                12와 18의 최대공약수를
              </text>
              <text x="0" y="14" textAnchor="middle" className="font-game" fontSize="12" fill={RED_WARN}>
                생각해봐! (÷6)
              </text>
            </g>
          )}
          {/* Speech bubble raised above J-man's head */}
          <g transform={`translate(102, 276) scale(${easeOutBack(clamp01(p / 0.18))})`}>
            <rect x="-74" y="-20" width="148" height="34" rx="14" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <polygon points="-24,14 -18,24 -10,14" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
            <line x1="-23" y1="13" x2="-11" y2="13" stroke="#FFFFFF" strokeWidth="3.2" />
            <text x="0" y="2" textAnchor="middle" className="font-game" fontSize="11.2" fill={INK}>
              한 방에.. 뭘로 나누지?
            </text>
          </g>
        </g>
      )}

      {/* Step 1: Vertical Upside-Down Division Card (12, 18 -> GCD = 2 × 3 = 6 -> UFO abducts 6) */}
      {step === 1 && (
        <g transform="translate(248, 166)">
          <rect x="-92" y="-58" width="184" height="190" rx="16" fill="#FFFFFF" stroke="#059669" strokeWidth="3" />
          <rect x="-58" y="-70" width="116" height="22" rx="11" fill="#059669" stroke={INK} strokeWidth="1.8" />
          <text x="0" y="-55" textAnchor="middle" className="font-game" fontSize="10.8" fill="#FFFFFF">
            세로셈 최대공약수
          </text>

          {/* Top Row: 12   18 */}
          <text x="-10" y="-18" textAnchor="middle" className="font-game" fontSize="24" fill={INK}>12</text>
          <text x="42" y="-18" textAnchor="middle" className="font-game" fontSize="24" fill={INK}>18</text>

          {/* GCD Divisor Highlight Pill around left 2 and 3 */}
          {showGcdResult && (
            <rect
              x="-74"
              y="-40"
              width="32"
              height="74"
              rx="14"
              fill={blinkOn ? '#FEF08A' : '#FDE68A'}
              stroke={RED_WARN}
              strokeWidth="2.4"
            />
          )}

          {/* First upside-down division: 2 ) 12  18 */}
          {showDiv2 && (
            <g transform={`scale(${easeOutBack(clamp01((p - 0.1) / 0.08))})`}>
              <text x="-58" y="-18" textAnchor="middle" className="font-game" fontSize="24" fill={BLUE_P}>2</text>
              <path d="M -38 -36 Q -28 -21 -38 -6" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
              <line x1="-38" y1="-6" x2="68" y2="-6" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            </g>
          )}

          {/* Second Row: 6   9 */}
          {showQ69 && (
            <g transform={`translate(0, 20) scale(${easeOutBack(clamp01((p - 0.22) / 0.08))})`}>
              <text x="-10" y="0" textAnchor="middle" className="font-game" fontSize="24" fill={INK}>6</text>
              <text x="42" y="0" textAnchor="middle" className="font-game" fontSize="24" fill={INK}>9</text>
            </g>
          )}

          {/* Second upside-down division: 3 ) 6  9 */}
          {showDiv3 && (
            <g transform={`scale(${easeOutBack(clamp01((p - 0.32) / 0.08))})`}>
              <text x="-58" y="20" textAnchor="middle" className="font-game" fontSize="24" fill={BLUE_P}>3</text>
              <path d="M -38 2 Q -28 17 -38 32" fill="none" stroke={INK} strokeWidth="3" strokeLinecap="round" />
              <line x1="-38" y1="32" x2="68" y2="32" stroke={INK} strokeWidth="3" strokeLinecap="round" />
            </g>
          )}

          {/* Bottom Quotients: 2   3 */}
          {showQ23 && (
            <g transform={`translate(0, 58) scale(${easeOutBack(clamp01((p - 0.42) / 0.08))})`}>
              <text x="-10" y="0" textAnchor="middle" className="font-game" fontSize="24" fill={EMERALD_P}>2</text>
              <text x="42" y="0" textAnchor="middle" className="font-game" fontSize="24" fill={ORANGE_P}>3</text>
            </g>
          )}

          {/* GCD Result Pill */}
          {showGcdResult && (
            <g transform={`translate(0, 99) scale(${easeOutBack(clamp01((p - 0.5) / 0.08))})`}>
              <rect x="-80" y="-17" width="160" height="34" rx="11" fill="#FEF08A" stroke={RED_WARN} strokeWidth="2.6" />
              <text x="-12" y="5" textAnchor="middle" className="font-game" fontSize="13.2" fill={INK}>
                최대공약수: 2 × 3 =
              </text>
              {/* Static 6 inside pill (dims/empties once UFO starts pulling it up) */}
              {abductT <= 0.02 && (
                <text
                  x="56"
                  y="6"
                  textAnchor="middle"
                  className="font-game"
                  fontSize={gcdHighlightT > 0 ? 19 + Math.sin(gcdHighlightT * Math.PI * 2) * 3 : 16}
                  fill={RED_WARN}
                >
                  6
                </text>
              )}
              {abductT > 0.02 && (
                <text x="56" y="5" textAnchor="middle" className="font-game" fontSize="14" fill="#94A3B8" opacity="0.6">
                  □
                </text>
              )}
              {/* Glowing emphasis ring around 6 before abduction */}
              {gcdHighlightT > 0 && abductT <= 0.02 && (
                <circle
                  cx="56"
                  cy="0"
                  r={14 + Math.sin(gcdHighlightT * Math.PI * 2) * 2.5}
                  fill="none"
                  stroke={RED_WARN}
                  strokeWidth="2.4"
                  opacity={blinkOn ? 0.95 : 0.45}
                />
              )}
            </g>
          )}

          {/* Step 1 UFO swoops down right above the 6 and sucks it up! */}
          {showStep1Ufo && (
            <g>
              {step1Beam > 0.02 && (
                <polygon
                  points={`36,${lerp(-130, -70, step1UfoIn)} 76,${lerp(-130, -70, step1UfoIn)} 82,110 30,110`}
                  fill="#10B981"
                  opacity={0.28 * step1Beam * (blinkOn ? 1.15 : 0.85)}
                />
              )}
              {/* Abducted glowing 6 being sucked upward into the UFO */}
              {abductT > 0.02 && !abductedDone && (
                <g
                  transform={`translate(${56 + Math.sin(abductT * Math.PI * 4) * 4}, ${lerp(99, -82, abductT)}) scale(${lerp(1.35, 0.42, abductT)}) rotate(${abductT * 18})`}
                  opacity={lerp(1, 0.15, seg(abductT, 0.72, 1))}
                >
                  <circle cx="0" cy="0" r="16" fill="#FEF08A" stroke={RED_WARN} strokeWidth="2.4" />
                  <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="20" fill={RED_WARN}>
                    6
                  </text>
                </g>
              )}
              {/* Tall-dome UFO positioned above local x=56 */}
              <g transform={`translate(56, ${lerp(-150, -76, step1UfoIn)}) scale(0.9)`}>
                <g transform="translate(0, -52)">
                  <rect x="-48" y="-11" width="96" height="22" rx="11" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
                  <text x="0" y="4" textAnchor="middle" className="font-game" fontSize="11.2" fill="#7DD3FC">
                    최대공약수 <tspan fill="#FACC15">6!</tspan>
                  </text>
                </g>
                <path d="M -28 -5 Q -28 -36 0 -36 Q 28 -36 28 -5 Z" fill="#BAE6FD" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
                <text x="0" y="-15" textAnchor="middle" className="font-game" fontSize="15.5" fill={abductT > 0.65 ? RED_WARN : INK}>
                  {abductT > 0.65 ? '÷6' : '?'}
                </text>
                <ellipse cx="0" cy="4" rx="46" ry="12" fill="#94A3B8" stroke={INK} strokeWidth="2.8" />
                <circle cx="-23" cy="4" r="3.8" fill="#FACC15" />
                <circle cx="0" cy="6" r="3.8" fill="#FACC15" />
                <circle cx="23" cy="4" r="3.8" fill="#FACC15" />
              </g>
            </g>
          )}
        </g>
      )}

      {/* Rounded Light-Blue Dome UFO + "최대공약수 빔" Label (step 2) */}
      {showUfo && (
        <g>
          {ufoBeam > 0.02 && (
            <polygon
              points={`${X_L - 20},98 ${X_L + 20},98 ${X_L + 44},${Y_FRAC + 56} ${X_L - 44},${Y_FRAC + 56}`}
              fill="#10B981"
              opacity={0.22 * ufoBeam * (blinkOn ? 1.15 : 0.85)}
            />
          )}
          <g transform={`translate(${X_L}, ${lerp(24, 92, ufoDrop)})`}>
            {/* Label above UFO */}
            <g transform="translate(0, -52)">
              <rect x="-48" y="-11" width="96" height="22" rx="11" fill="#0F172A" stroke="#38BDF8" strokeWidth="2" />
              <text x="0" y="4" textAnchor="middle" className="font-game" fontSize="11.2" fill="#7DD3FC">
                최대공약수 <tspan fill="#FACC15">빔</tspan>
              </text>
            </g>
            {/* Taller light-blue dome so ÷6 never touches the saucer rim */}
            <path d="M -28 -5 Q -28 -36 0 -36 Q 28 -36 28 -5 Z" fill="#BAE6FD" stroke={INK} strokeWidth="2.8" strokeLinejoin="round" />
            <text x="0" y="-15" textAnchor="middle" className="font-game" fontSize="15.5" fill={INK}>
              ÷6
            </text>
            {/* Metallic slate-silver saucer hull */}
            <ellipse cx="0" cy="4" rx="46" ry="12" fill="#94A3B8" stroke={INK} strokeWidth="2.8" />
            {/* 3 yellow porthole lights */}
            <circle cx="-23" cy="4" r="3.8" fill="#FACC15" />
            <circle cx="0" cy="6" r="3.8" fill="#FACC15" />
            <circle cx="23" cy="4" r="3.8" fill="#FACC15" />
          </g>
        </g>
      )}

      {/* Left Base Fraction 12/18 */}
      {renderStageFrac(X_L, Y_FRAC, 12, 18, { barWidth: 44, isChampion })}

      {slashProg > 0.05 && (
        <g>
          <line x1={X_L - 18} y1={Y_FRAC - 11} x2={lerp(X_L - 18, X_L + 18, slashProg)} y2={lerp(Y_FRAC - 11, Y_FRAC - 31, slashProg)} stroke="#059669" strokeWidth="3.4" strokeLinecap="round" />
          <line x1={X_L - 18} y1={Y_FRAC + 29} x2={lerp(X_L - 18, X_L + 18, slashProg)} y2={lerp(Y_FRAC + 29, Y_FRAC + 9, slashProg)} stroke="#059669" strokeWidth="3.4" strokeLinecap="round" />
        </g>
      )}

      {/* Clean right-side ÷6 stamps beside numerator 12 & denominator 18 (matching 06 style, no curved arrows) */}
      {showDiv6Stamps && (
        <g>
          <g transform={`translate(${X_L + 42}, ${Y_FRAC - 21}) scale(${div6StampAnim})`}>
            <rect x="-17" y="-10" width="34" height="20" rx="6" fill="#ECFDF5" stroke="#059669" strokeWidth="2.2" />
            <text x="0" y="4" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">÷6</text>
          </g>
          <g transform={`translate(${X_L + 42}, ${Y_FRAC + 19}) scale(${div6StampAnim})`}>
            <rect x="-17" y="-10" width="34" height="20" rx="6" fill="#ECFDF5" stroke="#059669" strokeWidth="2.2" />
            <text x="0" y="4" textAnchor="middle" className="font-game" fontSize="11.5" fill="#065F46">÷6</text>
          </g>
        </g>
      )}

      {showRight23 && (
        <g opacity={right23Anim}>
          <text x={181} y={Y_FRAC + 6} textAnchor="middle" className="font-game" fontSize="26" fill={isChampion ? GOLD_SUM : INK}>=</text>
          <g transform={`translate(${X_R}, ${Y_FRAC}) scale(${right23Slam.sx}, ${right23Slam.sy}) translate(${-X_R}, ${-Y_FRAC})`}>
            {renderStageFrac(X_R, lerp(Y_FRAC - 18, Y_FRAC, right23Anim), 2, 3, {
              barWidth: 42,
              scale: lerp(0.78, 1, right23Anim),
              numColor: isChampion ? GOLD_SUM : EMERALD_P,
              denColor: isChampion ? '#7DD3FC' : BLUE_P,
              isChampion,
            })}
          </g>
        </g>
      )}

      {crownProg > 0.02 && (
        <g transform={`translate(${X_R}, ${Y_FRAC}) scale(${lerp(0.6, 1, crownProg)})`} opacity={crownProg}>
          <rect x="-34" y="-48" width="68" height="90" rx="8" fill="none" stroke={GOLD_SUM} strokeWidth="2.6" strokeDasharray="4 3" />
          <polygon points="-18,-52 -13,-64 -5,-56 0,-66 5,-56 13,-64 18,-52" fill={GOLD_SUM} stroke={INK} strokeWidth="1.8" />
          <rect x="-46" y="54" width="92" height="20" rx="6" fill={GOLD_SUM} stroke={INK} strokeWidth="1.5" />
          <text x="0" y="68" textAnchor="middle" className="font-game" fontSize="10.4" fill={INK}>한 방 성공!</text>
        </g>
      )}

      {step >= 2 && (
        <g>
          {renderFracBarRow(BAR_X, 258, BAR_W, 22, 18, 12, '#93C5FD', 12, 18, isChampion)}
          {showRight23 && (
            <g opacity={right23Anim}>
              {renderFracBarRow(BAR_X, 294, BAR_W, 22, 3, 2, '#6EE7B7', 2, 3, isChampion)}
            </g>
          )}
          <line x1={ALIGN_X} y1="250" x2={ALIGN_X} y2={showRight23 ? 324 : 288} stroke={isChampion ? GOLD_SUM : RED_WARN} strokeWidth="2.6" strokeDasharray="4 3" />
          <circle cx={ALIGN_X} cy="269" r="4" fill={GOLD_SUM} stroke={RED_WARN} strokeWidth="1.6" />
          {showRight23 && <circle cx={ALIGN_X} cy="305" r="4" fill={GOLD_SUM} stroke={RED_WARN} strokeWidth="1.6" />}
        </g>
      )}

      {isChampion && renderChampionSparks(jx, jy - 8, p)}
      {renderJollaman(jx, jy, jrot, jScaleX, jScaleY, isChampion, armsUp, false, {
        thinking,
      })}
    </g>
  );
}

// ============================================================================
// SCENE D3: 5-1-4-12 최소공배수로 통분하기 (1/8, 1/12 → 4)8 12/2 3 → 3/24, 2/24)
// ============================================================================
function renderWorldPencilAtTip(tipX: number, tipY: number) {
  // Lead tip sits EXACTLY at local (0, 0), shaft extends down-right toward J-man's hand
  return (
    <g transform={`translate(${tipX}, ${tipY}) rotate(42)`}>
      <polygon points="0,0 10,-4.2 10,4.2" fill="#FDE68A" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      <polygon points="0,0 4.2,-1.7 4.2,1.7" fill={INK} />
      <rect x="10" y="-4.2" width="24" height="8.4" rx="1.5" fill="#FACC15" stroke={INK} strokeWidth="1.8" />
      <rect x="34" y="-4.2" width="6" height="8.4" rx="1.5" fill="#F472B6" stroke={INK} strokeWidth="1.6" />
    </g>
  );
}

function renderTallYellowX(scale = 1) {
  return (
    <g transform={`scale(${scale})`}>
      <line x1="-14" y1="-34" x2="14" y2="34" stroke={INK} strokeWidth="13" strokeLinecap="round" />
      <line x1="14" y1="-34" x2="-14" y2="34" stroke={INK} strokeWidth="13" strokeLinecap="round" />
      <line x1="-14" y1="-34" x2="14" y2="34" stroke={GOLD_SUM} strokeWidth="7.8" strokeLinecap="round" />
      <line x1="14" y1="-34" x2="-14" y2="34" stroke={GOLD_SUM} strokeWidth="7.8" strokeLinecap="round" />
    </g>
  );
}

function renderSmartLcmScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  // First-screen fractions sit on upper-left; 4 ) 8, 12 share EXACT baseline y=132!
  const L1_X = 76;
  const L2_X = 146;
  const LX_MID = 111;
  const Y_FRAC = 104;
  const R1_X = 246;
  const R2_X = 312;

  let jx = 76;
  let jy = 354;
  let jrot = 0;
  const jScaleX = step === 0 ? 0.92 : 0.72;
  const jScaleY = step === 0 ? 0.92 : 0.72;
  let armsUp = false;
  let isPanic = false;
  let thinking = false;

  // Pencil draws )_______ stroke hugging 8 and 12 (y=142) with exact lead-tip contact!
  const drawProg = step === 1 ? clamp01(p / 0.34) : step >= 2 ? 1 : 0;
  const curveU = clamp01(drawProg / 0.28);
  const lineV = clamp01((drawProg - 0.28) / 0.72);
  const mt = 1 - curveU;
  const pencilTipX =
    drawProg <= 0.28
      ? mt * mt * 47 + 2 * mt * curveU * 57 + curveU * curveU * 47
      : lerp(47, 180, lineV);
  const pencilTipY =
    drawProg <= 0.28
      ? mt * mt * 109 + 2 * mt * curveU * 125 + curveU * curveU * 142
      : 142;

  if (step === 0) {
    jx = 76;
    jy = 340 - Math.abs(Math.sin(p * Math.PI * 2)) * 4;
    thinking = true;
  } else if (step === 1) {
    if (p < 0.34) {
      jx = pencilTipX + 28;
      jy = pencilTipY + 62;
      armsUp = true;
    } else if (p < 0.76) {
      jx = lerp(208, 120, easeOutCubic(seg(p, 0.34, 0.76)));
      jy = lerp(204, 354, easeOutCubic(seg(p, 0.34, 0.56)));
      armsUp = true;
    } else {
      jx = 120;
      jy = 354 - Math.sin(seg(p, 0.76, 1) * Math.PI * 2) * 8;
      armsUp = true;
    }
  } else if (step === 2) {
    if (p < 0.32) {
      jx = 180;
      jy = 354;
    } else if (p < 0.44) {
      jx = 180;
      jy = 354;
      isPanic = true;
      jrot = Math.sin(seg(p, 0.32, 0.44) * Math.PI * 6) * 8;
    } else if (p < 0.51) {
      // Jump holding TALL yellow X to center between (1/8, 1/12) -> drop at (111, 126)
      const t = easeOutCubic((p - 0.44) / 0.07);
      jx = lerp(180, LX_MID, t);
      jy = lerp(354, 152, t) + arcY(t, 24);
      armsUp = true;
    } else if (p < 0.56) {
      const t = easeInOutCubic((p - 0.51) / 0.05);
      jx = lerp(LX_MID, 180, t);
      jy = lerp(152, 354, t);
    } else if (p < 0.88) {
      jx = 180;
      jy = 354;
    } else {
      jx = 180;
      jy = 354 - Math.sin(seg(p, 0.88, 1) * Math.PI * 2) * 8;
      armsUp = true;
    }
  } else {
    jx = 180;
    jy = 354 - Math.abs(Math.sin(p * Math.PI * 3)) * 14;
    armsUp = true;
  }

  const shake =
    step === 2
      ? {
          x: stageShake(p, 0.04, 4).x + stageShake(p, 0.32, 6).x,
          y: stageShake(p, 0.04, 4).y + stageShake(p, 0.32, 6).y,
        }
      : { x: 0, y: 0 };

  const carryNode =
    step === 2 && p >= 0.44 && p < 0.51
      ? <g transform="translate(0, -34)">{renderTallYellowX(0.96)}</g>
      : undefined;

  const showHintSign = step === 0 && p >= 0.44;
  const hintAnim = step === 0 ? easeOutBack(clamp01((p - 0.44) / 0.24)) : 0;

  const show4 = (step === 1 && p >= 0.36) || step >= 2;
  const show2 = (step === 1 && p >= 0.5) || step >= 2;
  const show3 = (step === 1 && p >= 0.64) || step >= 2;
  const showLcmBadge = (step === 1 && p >= 0.78) || (step === 2 && p < 0.32);
  const lcmBadgeAnim = step === 1 ? easeOutBack(clamp01((p - 0.78) / 0.2)) : 1;

  const emphasize24 = step === 2 && p < 0.11;
  const denom24Scale =
    step === 2 && p < 0.11
      ? 1.24 + Math.sin((p / 0.11) * Math.PI * 4) * 0.14
      : 1;
  // Exact Step 2 sequence (with generous pauses after J-man drops tall yellow X):
  // 0.00..0.11 green 24 & 24 -> 0.11..0.21 blink red 1 & black 12 (+ red line)
  // -> 0.20..0.52 wrong 12 in left num (pause 0.21..0.32) -> 0.32..0.44 siren + warning
  // -> 0.44..0.51 J-man jumps with tall yellow X -> 0.50..0.56 placed yellow X + settle pause
  // -> 0.56..0.60 pause showing tall red/blue X
  // -> 0.60..0.70 blink red 1, red 3, red line -> 0.70 show red 3
  // -> 0.70..0.78 PAUSE so students digest answer 3
  // -> 0.78..0.88 blink blue 2, blue 1, blue line -> 0.88 show blue 2
  // -> 0.88..1.00 PAUSE showing completed (3/24, 2/24)
  const blinkWrong1_12 = step === 2 && p >= 0.11 && p < 0.21;
  const showWrongHighX = step === 2 && p >= 0.11 && p < 0.44;
  const showWrong12 = step === 2 && p >= 0.2 && p < 0.52;
  const showWarnBanner = step === 2 && p >= 0.32 && p < 0.44;
  const showTallYellowPlaced = step === 2 && p >= 0.5 && p < 0.56;
  const showTallX = (step === 2 && p >= 0.56) || step >= 3;
  const tallXProg = step === 2 ? easeOutCubic(clamp01((p - 0.56) / 0.04)) : 1;

  const blinkPair13 = step === 2 && p >= 0.6 && p < 0.7;
  const blinkPair12 = step === 2 && p >= 0.78 && p < 0.88;
  const showRed1Color = (step === 2 && p >= 0.11) || step >= 3;
  const showRed3Color = (step === 2 && p >= 0.6) || step >= 3;
  const showBluePairColor = (step === 2 && p >= 0.78) || step >= 3;

  const showAns3 = (step === 2 && p >= 0.7) || step >= 3;
  const ans3Anim = step === 2 ? easeOutBack(clamp01((p - 0.7) / 0.06)) : 1;
  const showAns2 = (step === 2 && p >= 0.88) || step >= 3;
  const ans2Anim = step === 2 ? easeOutBack(clamp01((p - 0.88) / 0.06)) : 1;

  return (
    <g transform={`translate(${shake.x}, ${shake.y})`}>
      {/* Step 0: Thinking bubble right above head + hint sign planted in green ground */}
      {step === 0 && (
        <g>
          {showHintSign && (
            <g transform={`translate(254, 344) scale(${hintAnim})`}>
              <rect x="-5" y="24" width="10" height="52" rx="3" fill="#B45309" stroke={INK} strokeWidth="2.2" />
              <ellipse cx="0" cy="76" rx="16" ry="5" fill="rgba(20,27,41,0.22)" />
              <rect x="-98" y="-24" width="196" height="48" rx="12" fill="#EFF6FF" stroke={BLUE_P} strokeWidth="2.8" />
              <text x="0" y="-3" textAnchor="middle" className="font-game" fontSize="10.8" fill="#1E3A8A">
                8과 12의 최소공배수를
              </text>
              <text x="0" y="14" textAnchor="middle" className="font-game" fontSize="12" fill={RED_WARN}>
                생각해봐!
              </text>
            </g>
          )}
          <g transform={`translate(102, 276) scale(${easeOutBack(clamp01(p / 0.18))})`}>
            <rect x="-74" y="-20" width="148" height="34" rx="14" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <polygon points="-24,14 -18,24 -10,14" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
            <line x1="-23" y1="13" x2="-11" y2="13" stroke="#FFFFFF" strokeWidth="3.2" />
            <text x="0" y="2" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
              8×12=96.. 너무 커!
            </text>
          </g>
        </g>
      )}

      {/* Blink halos for wrong 1 & 12, then correct 1 & 3, then 1 & 2 */}
      {blinkWrong1_12 && blinkOn && (
        <g>
          <circle cx={L1_X} cy={Y_FRAC - 22} r="18" fill="rgba(250,204,21,0.55)" stroke={RED_WARN} strokeWidth="3" />
          <circle cx={L2_X} cy={Y_FRAC + 20} r="20" fill="rgba(250,204,21,0.55)" stroke={INK} strokeWidth="3" />
        </g>
      )}
      {blinkPair13 && blinkOn && (
        <g>
          <circle cx={L1_X} cy={Y_FRAC - 22} r="18" fill="rgba(250,204,21,0.55)" stroke={RED_WARN} strokeWidth="3" />
          <circle cx={L2_X} cy="168" r="18" fill="rgba(250,204,21,0.55)" stroke={RED_WARN} strokeWidth="3" />
        </g>
      )}
      {blinkPair12 && blinkOn && (
        <g>
          <circle cx={L2_X} cy={Y_FRAC - 22} r="18" fill="rgba(250,204,21,0.55)" stroke={BLUE_P} strokeWidth="3" />
          <circle cx={L1_X} cy="168" r="18" fill="rgba(250,204,21,0.55)" stroke={BLUE_P} strokeWidth="3" />
        </g>
      )}

      {/* First-screen fractions (1/8, 1/12) — ALL 4 start BLACK (INK)! */}
      <g>
        {step === 0 && (
          <text x="38" y={Y_FRAC + 8} textAnchor="middle" className="font-game" fontSize="30" fill={isChampion ? GOLD_SUM : INK}>(</text>
        )}
        {renderStageFrac(L1_X, Y_FRAC, 1, 8, {
          barWidth: 36,
          numColor: isChampion ? GOLD_SUM : showRed1Color ? RED_WARN : INK,
          denColor: isChampion ? '#7DD3FC' : INK,
          isChampion,
        })}
        <text x={LX_MID} y={Y_FRAC + 12} textAnchor="middle" className="font-game" fontSize="22" fill={isChampion ? '#E2E8F0' : INK}>,</text>
        {renderStageFrac(L2_X, Y_FRAC, 1, 12, {
          barWidth: 40,
          numColor: isChampion ? GOLD_SUM : showBluePairColor ? BLUE_P : INK,
          denColor: isChampion ? '#7DD3FC' : INK,
          isChampion,
        })}
        <text x="184" y={Y_FRAC + 8} textAnchor="middle" className="font-game" fontSize="30" fill={isChampion ? GOLD_SUM : INK}>)</text>
      </g>

      {/* Hand-drawn RIGHT-CURVING )_______ bracket snug underneath 8 and 12 (same line as 4!) */}
      {drawProg > 0.01 && (
        <g>
          {/* Curved right-bowing ) drawn progressively (0..0.28) */}
          <path
            d="M 47 109 Q 57 125 47 142"
            fill="none"
            stroke={isChampion ? '#7DD3FC' : INK}
            strokeWidth="3.2"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray="100 100"
            strokeDashoffset={100 - curveU * 100}
          />
          {/* Horizontal line _______ drawn left-to-right (0.28..1.0) */}
          {drawProg > 0.28 && (
            <line
              x1="47"
              y1="142"
              x2={lerp(47, 180, lineV)}
              y2="142"
              stroke={isChampion ? '#7DD3FC' : INK}
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          )}
        </g>
      )}

      {/* Sequential 4, 2, 3 — start BLACK (INK), color up only when blinking/multiplying! */}
      {show4 && (
        <g transform={`translate(30, 126) scale(${step === 1 ? easeOutBack(clamp01((p - 0.36) / 0.14)) : 1})`}>
          <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="24" fill={isChampion ? GOLD_SUM : INK}>4</text>
        </g>
      )}
      {show2 && (
        <g transform={`translate(${L1_X}, 168) scale(${step === 1 ? easeOutBack(clamp01((p - 0.5) / 0.14)) : 1})`}>
          <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="24" fill={isChampion ? '#6EE7B7' : showBluePairColor ? BLUE_P : INK}>2</text>
        </g>
      )}
      {show3 && (
        <g transform={`translate(${L2_X}, 168) scale(${step === 1 ? easeOutBack(clamp01((p - 0.64) / 0.14)) : 1})`}>
          <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="24" fill={isChampion ? '#FDBA74' : showRed3Color ? RED_WARN : INK}>3</text>
        </g>
      )}

      {/* Wrong red diagonal mistakenly connecting 1<->12 (blinks 0.11..0.21 -> wrong 12 -> pause -> siren 0.32..0.44) */}
      {showWrongHighX && (
        <g opacity={(blinkWrong1_12 || p >= 0.32) ? (blinkOn ? 1 : 0.35) : 1}>
          <line
            x1={L1_X + 12}
            y1="82"
            x2={L2_X - 16}
            y2="128"
            stroke={RED_WARN}
            strokeWidth={blinkWrong1_12 && blinkOn ? 5.2 : 3.6}
            strokeDasharray="5 3"
            strokeLinecap="round"
          />
          {p >= 0.32 && (
            <rect x="66" y="70" width="90" height="68" rx="10" fill="rgba(239,68,68,0.14)" stroke={RED_WARN} strokeWidth="2.4" strokeDasharray="4 2" />
          )}
        </g>
      )}

      {/* Brief placed tall yellow X before locking into red/blue long X */}
      {showTallYellowPlaced && (
        <g transform={`translate(${LX_MID}, 126)`}>
          {renderTallYellowX(0.95)}
        </g>
      )}

      {/* Long CORRECT X: 1×3 (red) and 1×2 (blue) — 위아래 pills removed */}
      {showTallX && (
        <g opacity={tallXProg}>
          <line
            x1={L1_X + 14}
            y1="82"
            x2={lerp(L1_X + 14, L2_X - 10, tallXProg)}
            y2={lerp(82, 160, tallXProg)}
            stroke={RED_WARN}
            strokeWidth={blinkPair13 && blinkOn ? 5.4 : 3.4}
            strokeLinecap="round"
            opacity={blinkPair12 ? 0.35 : blinkPair13 && !blinkOn ? 0.35 : 1}
          />
          <line
            x1={L2_X - 14}
            y1="82"
            x2={lerp(L2_X - 14, L1_X + 10, tallXProg)}
            y2={lerp(82, 160, tallXProg)}
            stroke={BLUE_P}
            strokeWidth={blinkPair12 && blinkOn ? 5.4 : 3.4}
            strokeLinecap="round"
            opacity={blinkPair13 ? 0.35 : blinkPair12 && !blinkOn ? 0.35 : 1}
          />
        </g>
      )}

      {/* Lower-center Warning Banner */}
      {showWarnBanner && (
        <g transform="translate(180, 250)">
          <rect x="-152" y="-25" width="304" height="50" rx="14" fill={blinkOn ? '#DC2626' : '#B91C1C'} stroke="#FFFFFF" strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="14.5" fill="#FFFFFF">
            앗, <tspan fill="#FEF08A">기~다란 X자</tspan> 모양으로 곱해야 해!
          </text>
        </g>
      )}

      {/* LCM Badge: ALL black numbers until champion (only common denominators 24 stay green) */}
      {showLcmBadge && (
        <g transform={`translate(180, 250) scale(${lcmBadgeAnim})`}>
          <rect x="-104" y="-26" width="208" height="52" rx="14" fill={isChampion ? GOLD_SUM : '#FFFFFF'} stroke={isChampion ? INK : INK} strokeWidth="3.2" />
          <text x="0" y="-4" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            최소공배수
          </text>
          <text x="0" y="17" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>
            4 × 2 × 3 = 24
          </text>
        </g>
      )}

      {/* Arrow & Right Result ( ?/24 , ?/24 ) -> ( 3/24 , 2/24 ) with HUGE emphasized 24 & 24 */}
      {step >= 2 && (
        <g>
          <text x="202" y={Y_FRAC + 8} textAnchor="middle" className="font-game" fontSize="22" fill={isChampion ? GOLD_SUM : RED_WARN}>⇒</text>
          <text x="220" y={Y_FRAC + 8} textAnchor="middle" className="font-game" fontSize="30" fill={isChampion ? GOLD_SUM : INK}>(</text>
          <text x="338" y={Y_FRAC + 8} textAnchor="middle" className="font-game" fontSize="30" fill={isChampion ? GOLD_SUM : INK}>)</text>
          <text x="279" y={Y_FRAC + 12} textAnchor="middle" className="font-game" fontSize="22" fill={isChampion ? '#E2E8F0' : INK}>,</text>

          <line x1={R1_X - 20} y1={Y_FRAC} x2={R1_X + 20} y2={Y_FRAC} stroke={isChampion ? '#E2E8F0' : INK} strokeWidth="3.4" strokeLinecap="round" />
          <line x1={R2_X - 20} y1={Y_FRAC} x2={R2_X + 20} y2={Y_FRAC} stroke={isChampion ? '#E2E8F0' : INK} strokeWidth="3.4" strokeLinecap="round" />

          {/* Emphasized 24 & 24 */}
          {emphasize24 && (
            <>
              <rect x={R1_X - 27} y={Y_FRAC + 9} width="54" height="36" rx="10" fill={blinkOn ? '#FEF08A' : '#DCFCE7'} stroke={EMERALD_P} strokeWidth="3.2" />
              <rect x={R2_X - 27} y={Y_FRAC + 9} width="54" height="36" rx="10" fill={blinkOn ? '#FEF08A' : '#DCFCE7'} stroke={EMERALD_P} strokeWidth="3.2" />
              <g transform="translate(279, 186)">
                <rect x="-74" y="-14" width="148" height="28" rx="9" fill={EMERALD_P} stroke={INK} strokeWidth="2" />
                <text x="0" y="4.5" textAnchor="middle" className="font-game" fontSize="12" fill="#FFFFFF">
                  공통분모 <tspan fill={GOLD_SUM} fontSize="14.5">24</tspan> 통일!
                </text>
              </g>
            </>
          )}
          <g transform={`translate(${R1_X}, ${Y_FRAC + 27}) scale(${denom24Scale})`}>
            <text x="0" y="8" textAnchor="middle" className="font-game" fontSize="26" fill={isChampion ? '#6EE7B7' : EMERALD_P}>24</text>
          </g>
          <g transform={`translate(${R2_X}, ${Y_FRAC + 27}) scale(${denom24Scale})`}>
            <text x="0" y="8" textAnchor="middle" className="font-game" fontSize="26" fill={isChampion ? '#6EE7B7' : EMERALD_P}>24</text>
          </g>

          {/* Left numerator: ? -> wrong 12 (pause + warning) -> ? -> red 3 */}
          {showWrong12 ? (
            <g>
              {p >= 0.32 && (
                <rect x={R1_X - 24} y={Y_FRAC - 34} width="48" height="36" rx="8" fill="rgba(239,68,68,0.2)" stroke={RED_WARN} strokeWidth="2.8" strokeDasharray="4 2" />
              )}
              <text x={R1_X} y={Y_FRAC - 8} textAnchor="middle" className="font-game" fontSize="26" fill={RED_WARN}>12</text>
            </g>
          ) : showAns3 ? (
            <g transform={`translate(${R1_X}, ${Y_FRAC - 16}) scale(${ans3Anim})`}>
              <text x="0" y="8" textAnchor="middle" className="font-game" fontSize="28" fill={isChampion ? GOLD_SUM : RED_WARN}>3</text>
            </g>
          ) : (
            <text x={R1_X} y={Y_FRAC - 8} textAnchor="middle" className="font-game" fontSize="25" fill="#94A3B8">?</text>
          )}
          {/* Right numerator: ? -> blue 2 (only after blue 2, 1 & line finish blinking!) */}
          {showAns2 ? (
            <g transform={`translate(${R2_X}, ${Y_FRAC - 16}) scale(${ans2Anim})`}>
              <text x="0" y="8" textAnchor="middle" className="font-game" fontSize="28" fill={isChampion ? GOLD_SUM : BLUE_P}>2</text>
            </g>
          ) : (
            <text x={R2_X} y={Y_FRAC - 8} textAnchor="middle" className="font-game" fontSize="25" fill="#94A3B8">?</text>
          )}
        </g>
      )}

      {isChampion && renderChampionSparks(jx, jy - 8, p)}
      {renderJollaman(jx, jy, jrot, jScaleX, jScaleY, isChampion, armsUp, isPanic, {
        carryNode,
        thinking,
      })}
      {/* World-space pencil rendered right on top so lead tip touches the exact leading point */}
      {step === 1 && p < 0.34 && renderWorldPencilAtTip(pencilTipX, pencilTipY)}
    </g>
  );
}

// ============================================================================
// SCENE E: 5-1-4-11 통분하기 ① 두 분모의 곱 (1/3, 3/5 → 큰 노란 X → 5/15, 9/15)
// ============================================================================
function renderBoldYellowX(scale = 1) {
  return (
    <g transform={`scale(${scale})`}>
      <line x1="-15" y1="-15" x2="15" y2="15" stroke={INK} strokeWidth="13" strokeLinecap="round" />
      <line x1="15" y1="-15" x2="-15" y2="15" stroke={INK} strokeWidth="13" strokeLinecap="round" />
      <line x1="-15" y1="-15" x2="15" y2="15" stroke={GOLD_SUM} strokeWidth="7.8" strokeLinecap="round" />
      <line x1="15" y1="-15" x2="-15" y2="15" stroke={GOLD_SUM} strokeWidth="7.8" strokeLinecap="round" />
    </g>
  );
}

function renderCommonDenomLcmScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const isBlueCrossPhase = step === 3 && p < 0.48;
  const blueBlinkStrong = step === 3 && p >= 0.04 && p < 0.34 && blinkOn;
  const isFinalNinePop = step === 3 && p >= 0.34;
  const isCleanHold = step === 3 && p >= 0.48 && p < 0.78;
  const isTrueFinale = step === 3 && p >= 0.78;

  // Coordinates: left pair (1/3, 3/5), right pair ( ?/15, ?/15 )
  const L1_X = 62;
  const L2_X = 128;
  const LX_MID = 95; // center between 1/3 and 3/5
  const R1_X = 236;
  const R2_X = 304;
  const Y_FRAC = 148;
  const Y_NUM = 128;
  const Y_DEN = 176;

  // World-space coordinates for smooth full-size 5 carry (no shrinking!)
  const isCarrying5 = step === 2 && p >= 0.72 && p < 0.88;
  const carryT = isCarrying5 ? easeInOutCubic((p - 0.72) / 0.16) : 0;
  const carry5X = lerp(R2_X, R1_X, carryT);
  const carry5Y = Y_NUM - Math.sin(carryT * Math.PI) * 18;

  let jx = 76;
  let jy = 354;
  let jrot = 0;
  const jScaleX = step === 0 ? 0.92 : 0.72;
  const jScaleY = step === 0 ? 0.92 : 0.72;
  let armsUp = false;
  let isPanic = false;
  let thinking = false;

  if (step === 0) {
    jx = 76;
    jy = 340 - Math.abs(Math.sin(p * Math.PI * 2)) * 4;
    thinking = true;
  } else if (step === 1) {
    // Jump high holding yellow X so its center lands EXACTLY on (LX_MID=95, Y_FRAC-2=146)!
    // carryNode offset (0, -26) * scale 0.72 = -18.7 -> jy = 146 + 19 = 165
    if (p < 0.34) {
      const t = easeOutCubic(p / 0.34);
      jx = lerp(76, LX_MID, t);
      jy = lerp(354, 165, t) + arcY(t, 26);
      armsUp = true;
    } else if (p < 0.56) {
      const t = easeInOutCubic((p - 0.34) / 0.22);
      jx = lerp(LX_MID, 180, t);
      jy = lerp(165, 354, t);
    } else {
      jx = 180;
      jy = 354 - Math.abs(Math.sin(seg(p, 0.56, 1) * Math.PI * 2)) * 8;
      armsUp = true;
    }
  } else if (step === 2) {
    // Pause after wrong 5 appears (0.24..0.44), then panic/siren (0.44..0.62),
    // then jump straight to R2_X, carry FULL-SIZE 5 smoothly to R1_X, and land!
    if (p < 0.44) {
      jx = 180;
      jy = 354;
    } else if (p < 0.62) {
      jx = 180;
      jy = 354;
      isPanic = true;
      jrot = Math.sin(seg(p, 0.44, 0.62) * Math.PI * 6) * 8;
    } else if (p < 0.72) {
      const t = easeOutCubic((p - 0.62) / 0.1);
      jx = lerp(180, R2_X, t);
      jy = lerp(354, Y_NUM + 26, t) + arcY(t, 20);
      armsUp = true;
    } else if (p < 0.88) {
      jx = carry5X;
      jy = carry5Y + 26;
      armsUp = true;
    } else {
      const t = easeInOutCubic((p - 0.88) / 0.12);
      jx = lerp(R1_X, 180, t);
      jy = lerp(Y_NUM + 26, 354, t);
      armsUp = p >= 0.94;
    }
  } else if (step === 3) {
    if (!isTrueFinale) {
      jx = 180;
      jy = 354 - (isCleanHold ? Math.abs(Math.sin(seg(p, 0.46, 0.78) * Math.PI * 2)) * 5 : 0);
      armsUp = isCleanHold;
    } else {
      const t = seg(p, 0.78, 1);
      jx = 180;
      jy = 354 - Math.abs(Math.sin(t * Math.PI * 2.5)) * 14;
      armsUp = true;
    }
  }

  const shake =
    step === 1
      ? stageShake(p, 0.54, 4.5)
      : step === 2
      ? stageShake(p, 0.44, 6)
      : step === 3
      ? stageShake(p, 0.3, 4)
      : { x: 0, y: 0 };

  const carryingYellowX = step === 1 && p < 0.34;
  const carryNode = carryingYellowX ? (
    <g transform="translate(0, -26)">{renderBoldYellowX(1)}</g>
  ) : undefined;

  const showHintSign = step === 0 && p >= 0.44;
  const hintAnim = step === 0 ? easeOutBack(clamp01((p - 0.44) / 0.24)) : 0;

  // Show placed yellow X ONLY right after J-man drops it in step 1 (removed once calculation starts!)
  const showPlacedX = step === 1 && p >= 0.32;
  const show15 = (step === 1 && p >= 0.52) || step >= 2;
  const denom15Scale =
    step === 1 && p >= 0.52
      ? 1.24 + Math.sin(seg(p, 0.52, 1) * Math.PI * 6) * 0.14
      : 1;
  const emphasize15 = step === 1 && p >= 0.52;

  const showRedCross = step === 2;
  const redBlinkStrong = step === 2 && p >= 0.04 && p < 0.88 && blinkOn;
  const showWrongFiveRight = step === 2 && p >= 0.24 && p < 0.72;
  const showCorrectFiveLeft = (step === 2 && p >= 0.88) || step >= 3;
  const showWarnBanner = step === 2 && p >= 0.44 && p < 0.74;

  const ninePopScale =
    isFinalNinePop && isBlueCrossPhase
      ? 1.12 + Math.sin(seg(p, 0.34, 0.48) * Math.PI * 2) * 0.1
      : 1;

  return (
    <g transform={`translate(${shake.x}, ${shake.y})`}>
      {/* Step 0: Thinking bubble right above head + hint sign planted in green ground */}
      {step === 0 && (
        <g>
          {showHintSign && (
            <g transform={`translate(254, 344) scale(${hintAnim})`}>
              <rect x="-5" y="24" width="10" height="52" rx="3" fill="#B45309" stroke={INK} strokeWidth="2.2" />
              <ellipse cx="0" cy="76" rx="16" ry="5" fill="rgba(20,27,41,0.22)" />
              <rect x="-92" y="-24" width="184" height="48" rx="12" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.8" />
              <text x="0" y="-2" textAnchor="middle" className="font-game" fontSize="11.6" fill="#92400E">
                두 분모를 서로
              </text>
              <text x="0" y="15" textAnchor="middle" className="font-game" fontSize="12.5" fill={RED_WARN}>
                분모끼리 곱해봐!
              </text>
            </g>
          )}
          <g transform={`translate(102, 276) scale(${easeOutBack(clamp01(p / 0.18))})`}>
            <rect x="-66" y="-20" width="132" height="34" rx="14" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <polygon points="-24,14 -18,24 -10,14" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
            <line x1="-23" y1="13" x2="-11" y2="13" stroke="#FFFFFF" strokeWidth="3.2" />
            <text x="0" y="2" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
              통분.. 뭘 곱하지?
            </text>
          </g>
        </g>
      )}

      {/* Left Parentheses + Base Fractions 1/3 , 3/5 */}
      <text x="28" y={Y_FRAC + 8} textAnchor="middle" className="font-game" fontSize="34" fill={isChampion ? GOLD_SUM : INK}>(</text>
      <text x="160" y={Y_FRAC + 8} textAnchor="middle" className="font-game" fontSize="34" fill={isChampion ? GOLD_SUM : INK}>)</text>

      {/* Left fraction 1/3 */}
      <g>
        {redBlinkStrong && (
          <circle cx={L1_X} cy={Y_NUM} r="18" fill="rgba(239,68,68,0.22)" stroke={RED_WARN} strokeWidth="2.8" />
        )}
        <text
          x={L1_X}
          y={Y_NUM + 10}
          textAnchor="middle"
          className="font-game"
          fontSize={redBlinkStrong ? '32' : '28'}
          fill={isChampion ? GOLD_SUM : RED_WARN}
        >
          1
        </text>
        <line x1={L1_X - 18} y1={Y_FRAC} x2={L1_X + 18} y2={Y_FRAC} stroke={isChampion ? GOLD_SUM : INK} strokeWidth="3.4" strokeLinecap="round" />
        {blueBlinkStrong && (
          <circle cx={L1_X} cy={Y_DEN} r="18" fill="rgba(37,99,235,0.22)" stroke={BLUE_P} strokeWidth="2.8" />
        )}
        <text
          x={L1_X}
          y={Y_DEN + 8}
          textAnchor="middle"
          className="font-game"
          fontSize={blueBlinkStrong ? '32' : '28'}
          fill={isChampion ? '#7DD3FC' : BLUE_P}
        >
          3
        </text>
      </g>

      <text x={LX_MID} y={Y_FRAC + 16} textAnchor="middle" className="font-game" fontSize="22" fill={isChampion ? '#E2E8F0' : INK}>,</text>

      {/* Right fraction 3/5 */}
      <g>
        {blueBlinkStrong && (
          <circle cx={L2_X} cy={Y_NUM} r="18" fill="rgba(37,99,235,0.22)" stroke={BLUE_P} strokeWidth="2.8" />
        )}
        <text
          x={L2_X}
          y={Y_NUM + 10}
          textAnchor="middle"
          className="font-game"
          fontSize={blueBlinkStrong ? '32' : '28'}
          fill={isChampion ? '#7DD3FC' : BLUE_P}
        >
          3
        </text>
        <line x1={L2_X - 18} y1={Y_FRAC} x2={L2_X + 18} y2={Y_FRAC} stroke={isChampion ? GOLD_SUM : INK} strokeWidth="3.4" strokeLinecap="round" />
        {redBlinkStrong && (
          <circle cx={L2_X} cy={Y_DEN} r="18" fill="rgba(239,68,68,0.22)" stroke={RED_WARN} strokeWidth="2.8" />
        )}
        <text
          x={L2_X}
          y={Y_DEN + 8}
          textAnchor="middle"
          className="font-game"
          fontSize={redBlinkStrong ? '32' : '28'}
          fill={isChampion ? GOLD_SUM : RED_WARN}
        >
          5
        </text>
      </g>

      {/* Placed Bold Yellow X between 1/3 and 3/5 — ONLY in step 1 right after J-man drops it */}
      {showPlacedX && (
        <g transform={`translate(${LX_MID}, ${Y_FRAC - 2})`}>
          {renderBoldYellowX(0.72 + Math.sin(seg(p, 0.32, 0.54) * Math.PI) * 0.14)}
        </g>
      )}

      {/* Sparkling Red Dashed Diagonal (1 — 5) — calculation pills removed */}
      {showRedCross && (
        <line
          x1={L1_X + 10}
          y1={Y_NUM + 8}
          x2={L2_X - 10}
          y2={Y_DEN - 10}
          stroke={RED_WARN}
          strokeWidth={redBlinkStrong ? '5.2' : '3.4'}
          strokeDasharray="6 4"
          strokeLinecap="round"
          opacity={step === 2 && !blinkOn ? 0.45 : 1}
        />
      )}

      {/* Sparkling Blue Dashed Diagonal (3 — 3) — calculation pills removed */}
      {isBlueCrossPhase && (
        <line
          x1={L1_X + 10}
          y1={Y_DEN - 10}
          x2={L2_X - 10}
          y2={Y_NUM + 8}
          stroke={BLUE_P}
          strokeWidth={blueBlinkStrong ? '5.2' : '3.4'}
          strokeDasharray="6 4"
          strokeLinecap="round"
          opacity={step === 3 && p < 0.34 && !blinkOn ? 0.4 : 1}
        />
      )}

      {/* Completed X-cross diagonals matching 통분2 champion ending style */}
      {(isCleanHold || isTrueFinale) && (
        <g>
          <line
            x1={L1_X + 10}
            y1={Y_NUM + 8}
            x2={L2_X - 10}
            y2={Y_DEN - 10}
            stroke={isChampion ? '#DC2626' : RED_WARN}
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <line
            x1={L1_X + 10}
            y1={Y_DEN - 10}
            x2={L2_X - 10}
            y2={Y_NUM + 8}
            stroke={BLUE_P}
            strokeWidth="3.6"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* Center Arrow */}
      <text x="184" y={Y_FRAC + 6} textAnchor="middle" className="font-game" fontSize="22" fill={isChampion ? GOLD_SUM : RED_WARN}>
        ⇒
      </text>

      {/* Right Result Pair: ( ?/15 , ?/15 ) */}
      <text x="206" y={Y_FRAC + 8} textAnchor="middle" className="font-game" fontSize="34" fill={isChampion ? GOLD_SUM : INK}>(</text>
      <text x="336" y={Y_FRAC + 8} textAnchor="middle" className="font-game" fontSize="34" fill={isChampion ? GOLD_SUM : INK}>)</text>

      <line x1={R1_X - 20} y1={Y_FRAC} x2={R1_X + 20} y2={Y_FRAC} stroke={isChampion ? '#E2E8F0' : INK} strokeWidth="3.4" strokeLinecap="round" />
      <text x="270" y={Y_FRAC + 16} textAnchor="middle" className="font-game" fontSize="22" fill={isChampion ? '#E2E8F0' : INK}>,</text>
      <line x1={R2_X - 20} y1={Y_FRAC} x2={R2_X + 20} y2={Y_FRAC} stroke={isChampion ? '#E2E8F0' : INK} strokeWidth="3.4" strokeLinecap="round" />

      {/* Emphasized Common Denominators 15 & 15 */}
      {show15 && (
        <g>
          {emphasize15 && (
            <>
              <rect x={R1_X - 26} y={Y_DEN - 20} width="52" height="36" rx="10" fill={blinkOn ? '#FEF08A' : '#DCFCE7'} stroke={EMERALD_P} strokeWidth="3" />
              <rect x={R2_X - 26} y={Y_DEN - 20} width="52" height="36" rx="10" fill={blinkOn ? '#FEF08A' : '#DCFCE7'} stroke={EMERALD_P} strokeWidth="3" />
              <g transform="translate(270, 224)">
                <rect x="-78" y="-16" width="156" height="32" rx="10" fill={EMERALD_P} stroke={INK} strokeWidth="2.2" />
                <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="12.5" fill="#FFFFFF">
                  공통분모 3 × 5 = <tspan fill={GOLD_SUM} fontSize="14.5">15</tspan>!
                </text>
              </g>
            </>
          )}
          <g transform={`translate(${R1_X}, ${Y_DEN}) scale(${denom15Scale})`}>
            <text x="0" y="8" textAnchor="middle" className="font-game" fontSize="27" fill={isChampion ? '#6EE7B7' : EMERALD_P}>15</text>
          </g>
          <g transform={`translate(${R2_X}, ${Y_DEN}) scale(${denom15Scale})`}>
            <text x="0" y="8" textAnchor="middle" className="font-game" fontSize="27" fill={isChampion ? '#6EE7B7' : EMERALD_P}>15</text>
          </g>
        </g>
      )}

      {/* Left numerator slot: ? -> 5 */}
      {showCorrectFiveLeft ? (
        <g>
          {step === 2 && p >= 0.88 && (
            <circle cx={R1_X} cy={Y_NUM} r="19" fill="rgba(239,68,68,0.18)" stroke={RED_WARN} strokeWidth="2.6" strokeDasharray="3 2" />
          )}
          <text x={R1_X} y={Y_NUM + 10} textAnchor="middle" className="font-game" fontSize="28" fill={isChampion ? GOLD_SUM : RED_WARN}>5</text>
        </g>
      ) : (
        step >= 2 && (
          <text x={R1_X} y={Y_NUM + 10} textAnchor="middle" className="font-game" fontSize="26" fill="#94A3B8">?</text>
        )
      )}

      {/* Right numerator slot: wrong 5 (with pause before error box!) -> ? -> 9 */}
      {showWrongFiveRight ? (
        <g>
          {p >= 0.44 && (
            <rect x={R2_X - 24} y={Y_NUM - 22} width="48" height="40" rx="8" fill="rgba(239,68,68,0.22)" stroke={RED_WARN} strokeWidth="2.8" strokeDasharray="4 2" />
          )}
          <text x={R2_X} y={Y_NUM + 10} textAnchor="middle" className="font-game" fontSize="28" fill={RED_WARN}>5</text>
        </g>
      ) : isFinalNinePop ? (
        <g transform={`translate(${R2_X}, ${Y_NUM}) scale(${ninePopScale})`}>
          {isBlueCrossPhase && blinkOn && <circle cx="0" cy="0" r="21" fill="rgba(59,130,246,0.28)" stroke={GOLD_SUM} strokeWidth="2.8" />}
          <text x="0" y="10" textAnchor="middle" className="font-game" fontSize="28" fill={isChampion ? GOLD_SUM : BLUE_P}>9</text>
        </g>
      ) : (
        step >= 2 && (
          <text x={R2_X} y={Y_NUM + 10} textAnchor="middle" className="font-game" fontSize="26" fill="#94A3B8">?</text>
        )
      )}

      {/* Full-size world-space carried 5 gliding smoothly from R2_X -> R1_X */}
      {isCarrying5 && (
        <g transform={`translate(${carry5X}, ${carry5Y})`}>
          <circle cx="0" cy="0" r="20" fill="#FEE2E2" stroke={RED_WARN} strokeWidth="2.6" />
          <text x="0" y="10" textAnchor="middle" className="font-game" fontSize="28" fill={RED_WARN}>5</text>
        </g>
      )}

      {/* Lower-center Warning Banner with clearer explanation */}
      {showWarnBanner && (
        <g transform="translate(180, 250)">
          <rect x="-148" y="-27" width="296" height="54" rx="14" fill={blinkOn ? '#DC2626' : '#B91C1C'} stroke="#FFFFFF" strokeWidth="3" />
          <text x="0" y="-4" textAnchor="middle" className="font-game" fontSize="13" fill="#FFFFFF">
            앗! 왼쪽 분수(<tspan fill="#FEF08A">1/3</tspan>)의 분자야!
          </text>
          <text x="0" y="16" textAnchor="middle" className="font-game" fontSize="13" fill="#FFFFFF">
            1 × 5 = <tspan fill="#FEF08A">5</tspan>는 <tspan fill="#FEF08A">왼쪽 자리</tspan>에 써야 해!
          </text>
        </g>
      )}

      {isTrueFinale && renderChampionSparks(jx, jy - 8, p)}
      {renderJollaman(jx, jy, jrot, jScaleX, jScaleY, isTrueFinale, armsUp, isPanic, {
        carryNode,
        thinking,
      })}
    </g>
  );
}

// ============================================================================
// SCENE F: 5-1-4-14 두 분수의 크기 비교 (3/8 vs 5/12 → )_____ 24 + 긴 X자 → 9/24 < 10/24 시소)
// ============================================================================
function renderCompareTwoScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const L1_X = 76;
  const L2_X = 146;
  const LX_MID = 111;
  const Y_FRAC = 104;
  const R1_X = 246;
  const R2_X = 312;

  let jx = 76;
  let jy = 354;
  let jrot = 0;
  const jScaleX = step === 0 ? 0.92 : 0.72;
  const jScaleY = step === 0 ? 0.92 : 0.72;
  let armsUp = false;
  let isPanic = false;
  let thinking = false;

  // Step 2: pencil draws )_______ hugging 8 and 12 (y=142) with exact lead-tip contact!
  const drawProg = step === 2 ? clamp01(p / 0.28) : 0;
  const curveU = clamp01(drawProg / 0.28);
  const lineV = clamp01((drawProg - 0.28) / 0.72);
  const mt = 1 - curveU;
  const pencilTipX =
    drawProg <= 0.28
      ? mt * mt * 47 + 2 * mt * curveU * 57 + curveU * curveU * 47
      : lerp(47, 180, lineV);
  const pencilTipY =
    drawProg <= 0.28
      ? mt * mt * 109 + 2 * mt * curveU * 125 + curveU * curveU * 142
      : 142;

  if (step === 0) {
    jx = 76;
    jy = 340 - Math.abs(Math.sin(p * Math.PI * 2)) * 4;
    thinking = true;
  } else if (step === 1) {
    if (p < 0.24) {
      const t = easeOutCubic(p / 0.24);
      jx = lerp(76, 180, t);
      jy = lerp(354, 152, t) + arcY(t, 28);
      armsUp = true;
    } else if (p < 0.46) {
      const t = easeInOutCubic((p - 0.24) / 0.22);
      jx = 180;
      jy = lerp(152, 354, t);
    } else if (p >= 0.74) {
      jx = lerp(180, 122, easeOutCubic(seg(p, 0.74, 0.88)));
      jy = 354;
      isPanic = false;
      armsUp = true;
    } else if (p >= 0.62) {
      jx = 180;
      jy = 354;
      jrot = Math.sin(((p - 0.62) / 0.12) * Math.PI * 3) * 8;
      isPanic = true;
    } else {
      jx = 180;
      jy = 354;
    }
  } else if (step === 2) {
    if (p < 0.28) {
      jx = pencilTipX + 28;
      jy = pencilTipY + 62;
      armsUp = true;
    } else if (p < 0.62) {
      jx = lerp(208, 120, easeOutCubic(seg(p, 0.28, 0.62)));
      jy = lerp(204, 354, easeOutCubic(seg(p, 0.28, 0.48)));
      armsUp = true;
    } else {
      jx = 180;
      jy = 354 - (p >= 0.87 ? Math.sin(seg(p, 0.87, 1) * Math.PI * 2) * 8 : 0);
      armsUp = p >= 0.75;
    }
  } else if (step === 3) {
    if (p < 0.3) {
      const t = easeOutCubic(p / 0.3);
      jx = lerp(180, 290, t);
      jy = lerp(354, 296, t) + arcY(t, 28);
      armsUp = true;
    } else {
      const t = clamp01((p - 0.78) / 0.22);
      jx = 290;
      jy = 300 - Math.sin(t * Math.PI * 2) * 12;
      armsUp = p >= 0.56;
    }
  }

  const shake =
    step === 1
      ? stageShake(p, 0.36, 5)
      : step === 2
      ? stageShake(p, 0.5, 4)
      : step === 3
      ? stageShake(p, 0.48, 5.5)
      : { x: 0, y: 0 };

  const carryNode =
    step === 3 && p >= 0.06 && p < 0.44
      ? renderMiniCard('<', { color: RED_WARN, border: INK, bg: GOLD_SUM, w: 38, h: 28, fontSize: 16 })
      : undefined;

  // HINT sign appears AFTER the warning siren in step 1 (p >= 0.74)
  const showHintSign = step === 1 && p >= 0.74;
  const hintAnim = step === 1 ? easeOutBack(clamp01((p - 0.74) / 0.14)) : 0;

  const showWrongCmp = step === 1 && p >= 0.36;

  // Step 2: upside-down division + tall X + sequential 9 & 10 reveal
  const show4 = step === 2 && p >= 0.28;
  const show2 = step === 2 && p >= 0.36;
  const show3 = step === 2 && p >= 0.44;
  const showLcmBadge = step === 2 && p >= 0.5 && p < 0.68;
  const lcmBadgeAnim = step === 2 ? easeOutBack(clamp01((p - 0.5) / 0.14)) : 1;
  const emphasize24 = step === 2 && p >= 0.48 && p < 0.64;
  const denom24Scale = emphasize24 ? 1.2 + Math.sin(p * Math.PI * 10) * 0.12 : 1;
  const showTallX = step === 2 && p >= 0.56;
  const tallXProg = step === 2 ? easeOutCubic(clamp01((p - 0.56) / 0.08)) : 0;
  const blinkPair33 = step === 2 && p >= 0.66 && p < 0.78;
  const blinkPair52 = step === 2 && p >= 0.78 && p < 0.9;
  const showAns9 = step === 2 && p >= 0.75;
  const ans9Anim = step === 2 ? easeOutBack(clamp01((p - 0.75) / 0.1)) : 1;
  const showAns10 = step === 2 && p >= 0.87;
  const ans10Anim = step === 2 ? easeOutBack(clamp01((p - 0.87) / 0.1)) : 1;

  const tiltDeg = step === 3 ? lerp(0, 10.5, easeOutCubic(clamp01((p - 0.22) / 0.36))) : 0;

  return (
    <g transform={`translate(${shake.x}, ${shake.y})`}>
      {/* Step 0: Thinking bubble right above head (HINT sign moved to step 1 after warning siren!) */}
      {step === 0 && (
        <g>
          <g transform={`translate(102, 276) scale(${easeOutBack(clamp01(p / 0.18))})`}>
            <rect x="-66" y="-20" width="132" height="34" rx="14" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <polygon points="-24,14 -18,24 -10,14" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
            <line x1="-23" y1="13" x2="-11" y2="13" stroke="#FFFFFF" strokeWidth="3.2" />
            <text x="0" y="2" textAnchor="middle" className="font-game" fontSize="11.4" fill={INK}>
              누가 더 크지..?
            </text>
          </g>
        </g>
      )}

      {/* Steps 0, 1, 3 Top Comparison Stage: 3/8 vs 5/12 */}
      {step !== 2 && (
        <g>
          {renderStageFrac(84, 122, 3, 8, { barWidth: 34, isChampion })}
          {renderStageFrac(276, 122, 5, 12, { barWidth: 38, isChampion })}
        </g>
      )}

      {step === 0 && (
        <>
          <circle cx="180" cy="122" r="20" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
          <text x="180" y="129" textAnchor="middle" className="font-game" fontSize="22" fill={BLUE_P}>
            ?
          </text>
        </>
      )}

      {/* Step 1 Trap: 3/8 > 5/12 with pause (0.36..0.62) before siren + lower-center warning */}
      {showWrongCmp && (
        <g>
          <circle cx="180" cy="122" r="22" fill="#FEE2E2" stroke={RED_WARN} strokeWidth="2.8" />
          <text x="180" y="130" textAnchor="middle" className="font-game" fontSize="25" fill={RED_WARN}>
            &gt;
          </text>
          {p >= 0.62 && (
            <g transform="translate(180, 198)">
              <rect x="-152" y="-22" width="304" height="44" rx="14" fill={blinkOn ? '#DC2626' : '#B91C1C'} stroke="#FFFFFF" strokeWidth="3" />
              <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="13.5" fill="#FFFFFF">
                앗! <tspan fill="#FEF08A">분모가 다르면</tspan> 비교할 수 없어!
              </text>
            </g>
          )}
          {showHintSign && (
            <g transform={`translate(254, 344) scale(${hintAnim})`}>
              <rect x="-5" y="24" width="10" height="52" rx="3" fill="#B45309" stroke={INK} strokeWidth="2.2" />
              <ellipse cx="0" cy="76" rx="16" ry="5" fill="rgba(20,27,41,0.22)" />
              <rect x="-98" y="-24" width="196" height="48" rx="12" fill="#EFF6FF" stroke={BLUE_P} strokeWidth="2.8" />
              <text x="0" y="-3" textAnchor="middle" className="font-game" fontSize="10.8" fill="#1E3A8A">
                분모 8과 12의
              </text>
              <text x="0" y="14" textAnchor="middle" className="font-game" fontSize="11.6" fill={RED_WARN}>
                최소공배수로 통분해봐!
              </text>
            </g>
          )}
        </g>
      )}

      {/* Step 2: 12-style pencil upside-down division )_____ + tall X -> (9/24, 10/24) */}
      {step === 2 && (
        <g>
          {/* Blink halos for sequential reveal pairs (3 & 3 -> 9, then 5 & 2 -> 10) */}
          {blinkPair33 && blinkOn && (
            <g>
              <circle cx={L1_X} cy={Y_FRAC - 22} r="18" fill="rgba(250,204,21,0.55)" stroke={RED_WARN} strokeWidth="3" />
              <circle cx={L2_X} cy="168" r="18" fill="rgba(250,204,21,0.55)" stroke={RED_WARN} strokeWidth="3" />
            </g>
          )}
          {blinkPair52 && blinkOn && (
            <g>
              <circle cx={L2_X} cy={Y_FRAC - 22} r="18" fill="rgba(250,204,21,0.55)" stroke={BLUE_P} strokeWidth="3" />
              <circle cx={L1_X} cy="168" r="18" fill="rgba(250,204,21,0.55)" stroke={BLUE_P} strokeWidth="3" />
            </g>
          )}

          {renderStageFrac(L1_X, Y_FRAC, 3, 8, {
            barWidth: 36,
            numColor: RED_WARN,
            denColor: BLUE_P,
          })}
          <text x={LX_MID} y={Y_FRAC + 12} textAnchor="middle" className="font-game" fontSize="22" fill={INK}>,</text>
          {renderStageFrac(L2_X, Y_FRAC, 5, 12, {
            barWidth: 40,
            numColor: ORANGE_P,
            denColor: EMERALD_P,
          })}

          {/* Hand-drawn RIGHT-CURVING )_______ bracket hugging 8 & 12 */}
          {drawProg > 0.01 && (
            <g>
              <path
                d="M 47 109 Q 57 125 47 142"
                fill="none"
                stroke={INK}
                strokeWidth="3.2"
                strokeLinecap="round"
                pathLength={100}
                strokeDasharray="100 100"
                strokeDashoffset={100 - curveU * 100}
              />
              {drawProg > 0.28 && (
                <line
                  x1="47"
                  y1="142"
                  x2={lerp(47, 180, lineV)}
                  y2="142"
                  stroke={INK}
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
              )}
            </g>
          )}

          {/* Sequential 4, 2, 3 */}
          {show4 && (
            <g transform={`translate(30, 126) scale(${easeOutBack(clamp01((p - 0.28) / 0.1))})`}>
              <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="24" fill={BLUE_P}>4</text>
            </g>
          )}
          {show2 && (
            <g transform={`translate(${L1_X}, 168) scale(${easeOutBack(clamp01((p - 0.36) / 0.1))})`}>
              <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="24" fill={EMERALD_P}>2</text>
            </g>
          )}
          {show3 && (
            <g transform={`translate(${L2_X}, 168) scale(${easeOutBack(clamp01((p - 0.44) / 0.1))})`}>
              <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="24" fill={ORANGE_P}>3</text>
            </g>
          )}

          {/* Long CORRECT X: 3×3 (red) & 5×2 (blue) */}
          {showTallX && (
            <g opacity={tallXProg}>
              <line
                x1={L1_X + 14}
                y1="82"
                x2={lerp(L1_X + 14, L2_X - 10, tallXProg)}
                y2={lerp(82, 160, tallXProg)}
                stroke={RED_WARN}
                strokeWidth={blinkPair33 && blinkOn ? 5.2 : 3.4}
                strokeLinecap="round"
                opacity={blinkPair52 ? 0.35 : 1}
              />
              <line
                x1={L2_X - 14}
                y1="82"
                x2={lerp(L2_X - 14, L1_X + 10, tallXProg)}
                y2={lerp(82, 160, tallXProg)}
                stroke={BLUE_P}
                strokeWidth={blinkPair52 && blinkOn ? 5.2 : 3.4}
                strokeLinecap="round"
                opacity={blinkPair33 ? 0.35 : 1}
              />
            </g>
          )}

          {/* LCM Badge */}
          {showLcmBadge && (
            <g transform={`translate(180, 250) scale(${lcmBadgeAnim})`}>
              <rect x="-104" y="-26" width="208" height="52" rx="14" fill="#ECFDF5" stroke="#059669" strokeWidth="3.2" />
              <text x="0" y="-4" textAnchor="middle" className="font-game" fontSize="13.5" fill="#065F46">
                최소공배수
              </text>
              <text x="0" y="17" textAnchor="middle" className="font-game" fontSize="17" fill="#047857">
                4 × 2 × 3 = <tspan fill={RED_WARN}>24</tspan>
              </text>
            </g>
          )}

          {/* Right converted fractions ( ?/24 , ?/24 ) -> ( 9/24 , 10/24 ) */}
          {p >= 0.46 && (
            <g>
              <text x="202" y={Y_FRAC + 8} textAnchor="middle" className="font-game" fontSize="22" fill={RED_WARN}>⇒</text>
              <text x="220" y={Y_FRAC + 8} textAnchor="middle" className="font-game" fontSize="30" fill={INK}>(</text>
              <text x="338" y={Y_FRAC + 8} textAnchor="middle" className="font-game" fontSize="30" fill={INK}>)</text>
              <text x="279" y={Y_FRAC + 12} textAnchor="middle" className="font-game" fontSize="22" fill={INK}>,</text>

              <line x1={R1_X - 20} y1={Y_FRAC} x2={R1_X + 20} y2={Y_FRAC} stroke={INK} strokeWidth="3.4" strokeLinecap="round" />
              <line x1={R2_X - 20} y1={Y_FRAC} x2={R2_X + 20} y2={Y_FRAC} stroke={INK} strokeWidth="3.4" strokeLinecap="round" />

              {emphasize24 && (
                <>
                  <rect x={R1_X - 27} y={Y_FRAC + 9} width="54" height="36" rx="10" fill={blinkOn ? '#FEF08A' : '#DCFCE7'} stroke={EMERALD_P} strokeWidth="3.2" />
                  <rect x={R2_X - 27} y={Y_FRAC + 9} width="54" height="36" rx="10" fill={blinkOn ? '#FEF08A' : '#DCFCE7'} stroke={EMERALD_P} strokeWidth="3.2" />
                </>
              )}
              <g transform={`translate(${R1_X}, ${Y_FRAC + 27}) scale(${denom24Scale})`}>
                <text x="0" y="8" textAnchor="middle" className="font-game" fontSize="26" fill={EMERALD_P}>24</text>
              </g>
              <g transform={`translate(${R2_X}, ${Y_FRAC + 27}) scale(${denom24Scale})`}>
                <text x="0" y="8" textAnchor="middle" className="font-game" fontSize="26" fill={EMERALD_P}>24</text>
              </g>

              {showAns9 ? (
                <g transform={`translate(${R1_X}, ${Y_FRAC - 16}) scale(${ans9Anim})`}>
                  <text x="0" y="8" textAnchor="middle" className="font-game" fontSize="28" fill={ORANGE_P}>9</text>
                </g>
              ) : (
                <text x={R1_X} y={Y_FRAC - 8} textAnchor="middle" className="font-game" fontSize="25" fill="#94A3B8">?</text>
              )}
              {showAns10 ? (
                <g transform={`translate(${R2_X}, ${Y_FRAC - 16}) scale(${ans10Anim})`}>
                  <text x="0" y="8" textAnchor="middle" className="font-game" fontSize="28" fill={RED_WARN}>10</text>
                </g>
              ) : (
                <text x={R2_X} y={Y_FRAC - 8} textAnchor="middle" className="font-game" fontSize="25" fill="#94A3B8">?</text>
              )}
            </g>
          )}
        </g>
      )}

      {/* Step 3 Final < Sign & Animated Tilting Seesaw */}
      {step === 3 && (
        <g>
          {renderStageFrac(84, 210, 9, 24, {
            barWidth: 36,
            scale: 0.92,
            numColor: isChampion ? GOLD_SUM : ORANGE_P,
            denColor: isChampion ? '#34D399' : EMERALD_P,
            isChampion,
          })}
          {renderStageFrac(276, 210, 10, 24, {
            barWidth: 38,
            scale: 0.92,
            numColor: isChampion ? GOLD_SUM : RED_WARN,
            denColor: isChampion ? '#34D399' : EMERALD_P,
            isChampion,
          })}
          {p >= 0.45 && (
            <g>
              <circle cx="180" cy="122" r="22" fill={GOLD_SUM} stroke={INK} strokeWidth="2.6" />
              <text x="180" y="131" textAnchor="middle" className="font-game" fontSize="26" fill={RED_WARN}>
                &lt;
              </text>
              <circle cx="180" cy="210" r="18" fill="#FFFFFF" stroke={EMERALD_P} strokeWidth="2.4" />
              <text x="180" y="218" textAnchor="middle" className="font-game" fontSize="22" fill={RED_WARN}>
                &lt;
              </text>
            </g>
          )}

          {/* Tilting Seesaw centered at (180, 326) */}
          <g transform={`translate(180, 326) rotate(${tiltDeg})`}>
            <line x1="-130" y1="0" x2="130" y2="0" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="6" strokeLinecap="round" />
            <rect x="-112" y="-56" width="56" height="52" rx="8" fill="#FFF7ED" stroke={ORANGE_P} strokeWidth="2.6" />
            <text x="-84" y="-33" textAnchor="middle" className="font-mono-num font-bold" fontSize="19" fill={ORANGE_P}>9</text>
            <line x1="-98" y1="-28" x2="-70" y2="-28" stroke={INK} strokeWidth="2.2" />
            <text x="-84" y="-11" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill={BLUE_P}>24</text>

            <rect x="24" y="-60" width="60" height="56" rx="8" fill="#FEF2F2" stroke={RED_WARN} strokeWidth="3" />
            <text x="54" y="-35" textAnchor="middle" className="font-mono-num font-bold" fontSize="20" fill={RED_WARN}>10</text>
            <line x1="39" y1="-30" x2="69" y2="-30" stroke={INK} strokeWidth="2.2" />
            <text x="54" y="-12" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill={BLUE_P}>24</text>
          </g>

          <polygon points="180,326 154,368 206,368" fill="#BFDBFE" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
          <text x="180" y="361" textAnchor="middle" className="font-game" fontSize="11.5" fill="#1E40AF">
            분모 24
          </text>
        </g>
      )}

      {isChampion && renderChampionSparks(jx, jy - 8, p)}
      {renderJollaman(jx, jy, jrot, jScaleX, jScaleY, isChampion, armsUp, isPanic, { carryNode, thinking })}
      {/* World-space pencil rendered right on top so lead tip touches the exact leading point */}
      {step === 2 && p < 0.28 && renderWorldPencilAtTip(pencilTipX, pencilTipY)}
    </g>
  );
}

// ============================================================================
// SCENE G: 5-1-4-16 분수 → 소수로 고치기 (3/5=0.6, 1/4=2/8 경보→팻말2→25/100=0.25)
// ============================================================================
function renderFracDecConvertScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const ROW1_Y = 114;
  const ROW2_Y = 214;
  const X_ORIG = 60;
  const X_STAMP1 = 104;
  const X_EQ = 132;
  const X_MID = 172;
  const X_ARR = 218;
  const X_DEC = 278;

  let jx = 76;
  let jy = 340;
  let jrot = 0;
  const jScaleX = step === 0 ? 0.92 : 0.72;
  const jScaleY = step === 0 ? 0.92 : 0.72;
  let armsUp = false;
  let isPanic = false;
  let thinking = false;

  if (step === 0) {
    jx = 76;
    jy = 340 - Math.abs(Math.sin(p * Math.PI * 2)) * 4;
    thinking = true;
  } else if (step === 1) {
    // 3/5: carry ×2 card, jump to num (3) then den (5) -> build 6/10 -> glow 0 -> 0.6 (. and 6 glow)
    if (p < 0.2) {
      const t = easeOutCubic(p / 0.2);
      jx = lerp(76, X_STAMP1 + 14, t);
      jy = lerp(354, ROW1_Y - 10, t) + arcY(t, 26);
      jrot = lerp(0, 10, t);
      armsUp = true;
    } else if (p < 0.36) {
      const t = easeInOutCubic((p - 0.2) / 0.16);
      jx = X_STAMP1 + 14;
      jy = lerp(ROW1_Y - 10, ROW1_Y + 34, t);
      jrot = lerp(10, -4, t);
    } else if (p < 0.5) {
      const t = easeInOutCubic((p - 0.36) / 0.14);
      jx = lerp(X_STAMP1 + 14, 72, t);
      jy = lerp(ROW1_Y + 34, 354, t);
      jrot = lerp(-4, 0, t);
    } else {
      jx = 72;
      jy = 354 - (p >= 0.76 ? Math.abs(Math.sin(seg(p, 0.76, 1) * Math.PI * 2)) * 8 : 0);
      armsUp = p >= 0.68;
    }
  } else if (step === 2) {
    // 1/4: carry ×2 card, jump to num (1) then den (4) -> wrong 2/8 -> siren + banner -> sign 2
    if (p < 0.18) {
      const t = easeOutCubic(p / 0.18);
      jx = lerp(72, X_STAMP1 + 14, t);
      jy = lerp(354, ROW2_Y - 10, t) + arcY(t, 24);
      jrot = lerp(0, 10, t);
      armsUp = true;
    } else if (p < 0.32) {
      const t = easeInOutCubic((p - 0.18) / 0.14);
      jx = X_STAMP1 + 14;
      jy = lerp(ROW2_Y - 10, ROW2_Y + 32, t);
      jrot = lerp(10, -4, t);
    } else if (p < 0.44) {
      const t = easeInOutCubic((p - 0.32) / 0.12);
      jx = lerp(X_STAMP1 + 14, 68, t);
      jy = lerp(ROW2_Y + 32, 354, t);
      jrot = lerp(-4, 0, t);
    } else {
      jx = 68;
      jy = 354;
      jrot = Math.sin(seg(p, 0.44, 0.88) * Math.PI * 4) * 8;
      isPanic = p < 0.86;
    }
  } else {
    // Step 3: carry ×25 card, jump to num (1) then den (4) -> 25/100 -> glow 00 -> 0.25 -> champion
    if (p < 0.22) {
      const t = easeOutCubic(p / 0.22);
      jx = lerp(68, X_STAMP1 + 18, t);
      jy = lerp(354, ROW2_Y - 10, t) + arcY(t, 26);
      jrot = lerp(0, 10, t);
      armsUp = true;
    } else if (p < 0.36) {
      const t = easeInOutCubic((p - 0.22) / 0.14);
      jx = X_STAMP1 + 18;
      jy = lerp(ROW2_Y - 10, ROW2_Y + 34, t);
      jrot = lerp(10, -4, t);
    } else if (p < 0.5) {
      const t = easeInOutCubic((p - 0.36) / 0.14);
      jx = lerp(X_STAMP1 + 18, 66, t);
      jy = lerp(ROW2_Y + 34, 354, t);
      jrot = lerp(-4, 0, t);
    } else {
      const t = clamp01((p - 0.86) / 0.14);
      jx = 66;
      jy = 354 - (p >= 0.86 ? Math.abs(Math.sin(t * Math.PI * 2)) * 14 : 0);
      armsUp = p >= 0.64;
    }
  }

  const shake =
    step === 2
      ? stageShake(p, 0.44, 5.5)
      : step === 3
      ? stageShake(p, 0.46, 4)
      : { x: 0, y: 0 };

  const carryNode =
    step === 1 && p < 0.36
      ? renderMiniCard('×2', { color: PINK_ARROW, border: PINK_ARROW, bg: '#FDF2F8', w: 46, h: 27 })
      : step === 2 && p < 0.32
      ? renderMiniCard('×2', { color: PINK_ARROW, border: PINK_ARROW, bg: '#FDF2F8', w: 46, h: 27 })
      : step === 3 && p < 0.36
      ? renderMiniCard('×25', { color: BLUE_P, border: BLUE_P, bg: '#EFF6FF', w: 50, h: 27 })
      : undefined;

  const showHintSign = step === 0 && p >= 0.44;
  const hintAnim = step === 0 ? easeOutBack(clamp01((p - 0.44) / 0.24)) : 0;

  // Step 1 flags (3/5 → 6/10 → 0.6)
  const r1StampTop = (step === 1 && p >= 0.2) || step >= 2;
  const r1StampBot = (step === 1 && p >= 0.36) || step >= 2;
  const show610 = (step === 1 && p >= 0.44) || step >= 2;
  const anim610 = step === 1 ? easeOutCubic(clamp01((p - 0.44) / 0.14)) : 1;
  const slam610 = step === 1 ? slamScale(seg(p, 0.44, 0.58)) : { sx: 1, sy: 1 };
  const glow10Zero = step === 1 && p >= 0.54 && p < 0.84;
  const pulse10Zero = glow10Zero ? 0.5 + 0.5 * Math.sin(seg(p, 0.54, 0.84) * Math.PI * 6) : 0;
  const show06 = (step === 1 && p >= 0.68) || step >= 2;
  const anim06 = step === 1 ? easeOutCubic(clamp01((p - 0.68) / 0.14)) : 1;
  const slam06 = step === 1 ? slamScale(seg(p, 0.68, 0.8)) : { sx: 1, sy: 1 };
  const glowDot6 = step === 1 && p >= 0.72;
  const pulseDot6 = glowDot6 ? 0.5 + 0.5 * Math.sin(seg(p, 0.72, 1) * Math.PI * 6) : 0;

  // Step 2 flags (1/4 ×2 → 2/8 warning → 팻말2)
  const r2BadStampTop = (step === 2 && p >= 0.18) || (step === 3 && p < 0.08);
  const r2BadStampBot = (step === 2 && p >= 0.32) || (step === 3 && p < 0.08);
  const showBad28 = (step === 2 && p >= 0.36) || (step === 3 && p < 0.08);
  const bad28Fling = step === 3 ? clamp01(p / 0.08) : 0;
  const showSign2 = step === 2 && p >= 0.7;
  const animSign2 = step === 2 ? easeOutBack(clamp01((p - 0.7) / 0.2)) : 0;

  // Step 3 flags (1/4 ×25 → 25/100 → 0.25)
  const r2GoodStampTop = step === 3 && p >= 0.22;
  const r2GoodStampBot = step === 3 && p >= 0.36;
  const show25100 = step === 3 && p >= 0.44;
  const anim25100 = step === 3 ? easeOutCubic(clamp01((p - 0.44) / 0.14)) : 0;
  const slam25100 = step === 3 ? slamScale(seg(p, 0.44, 0.56)) : { sx: 1, sy: 1 };
  const glow100Zeros = step === 3 && p >= 0.52 && p < 0.8;
  const pulse100Zeros = glow100Zeros ? 0.5 + 0.5 * Math.sin(seg(p, 0.52, 0.8) * Math.PI * 6) : 0;
  const show025 = step === 3 && p >= 0.64;
  const anim025 = step === 3 ? easeOutCubic(clamp01((p - 0.64) / 0.14)) : 0;
  const slam025 = step === 3 ? slamScale(seg(p, 0.64, 0.76)) : { sx: 1, sy: 1 };
  const glowDot25 = step === 3 && p >= 0.68 && !isChampion;
  const pulseDot25 = glowDot25 ? 0.5 + 0.5 * Math.sin(seg(p, 0.68, 0.86) * Math.PI * 6) : 0;

  return (
    <g transform={`translate(${shake.x}, ${shake.y})`}>
      {step === 0 && (
        <g>
          {showHintSign && (
            <g transform={`translate(254, 344) scale(${hintAnim})`}>
              <rect x="-5" y="24" width="10" height="52" rx="3" fill="#B45309" stroke={INK} strokeWidth="2.2" />
              <ellipse cx="0" cy="76" rx="16" ry="5" fill="rgba(20,27,41,0.22)" />
              <rect x="-94" y="-24" width="188" height="48" rx="12" fill="#FEF9C3" stroke="#D97706" strokeWidth="2.8" />
              <text x="0" y="-3" textAnchor="middle" className="font-game" fontSize="11" fill="#92400E">
                분모를 10·100으로
              </text>
              <text x="0" y="14" textAnchor="middle" className="font-game" fontSize="12" fill={RED_WARN}>
                만들어봐!
              </text>
            </g>
          )}
          <g transform={`translate(102, 276) scale(${easeOutBack(clamp01(p / 0.18))})`}>
            <rect x="-74" y="-20" width="148" height="34" rx="14" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <polygon points="-24,14 -18,24 -10,14" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
            <line x1="-23" y1="13" x2="-11" y2="13" stroke="#FFFFFF" strokeWidth="3.2" />
            <text x="0" y="2" textAnchor="middle" className="font-game" fontSize="10.8" fill={INK}>
              소수로 어떻게 바꾸지?
            </text>
          </g>
        </g>
      )}

      {/* Header */}
      <text x="24" y="60" className="font-game" fontSize="14" fill={isChampion ? '#FDBA74' : ORANGE_P}>
        ① 분수 → 소수 (분모를 10·100으로!)
      </text>

      {/* Step 0: Stacked 3/5 on top, 1/4 directly below */}
      {step === 0 && (
        <g>
          {renderStageFrac(140, 114, 3, 5, { barWidth: 34, scale: 0.96 })}
          <text x="190" y="121" textAnchor="middle" className="font-game" fontSize="22" fill={EMERALD_P}>⇒</text>
          <text x="230" y="123" textAnchor="middle" className="font-mono-num font-bold" fontSize="28" fill={BLUE_P}>?</text>

          {renderStageFrac(140, 194, 1, 4, { barWidth: 34, scale: 0.96 })}
          <text x="190" y="201" textAnchor="middle" className="font-game" fontSize="22" fill={EMERALD_P}>⇒</text>
          <text x="230" y="203" textAnchor="middle" className="font-mono-num font-bold" fontSize="28" fill={BLUE_P}>?</text>
        </g>
      )}

      {/* Row 1 (Steps 1..3): 3/5 ×2 -> 6/10 -> 0.6 */}
      {step >= 1 && (
        <g opacity={step === 2 ? 0.88 : 1}>
          {renderStageFrac(X_ORIG, ROW1_Y, 3, 5, { barWidth: 32, scale: 0.94, isChampion })}

          {r1StampTop && (
            <g transform={`translate(${X_STAMP1}, ${ROW1_Y - 16}) scale(${step === 1 ? easeOutBack(clamp01((p - 0.2) / 0.08)) : 1})`}>
              <rect x="-18" y="-11" width="36" height="22" rx="6" fill="#FDF2F8" stroke={PINK_ARROW} strokeWidth="1.8" />
              <text x="0" y="4.5" textAnchor="middle" className="font-game" fontSize="11.5" fill={PINK_ARROW}>×2</text>
            </g>
          )}
          {r1StampBot && (
            <g transform={`translate(${X_STAMP1}, ${ROW1_Y + 20}) scale(${step === 1 ? easeOutBack(clamp01((p - 0.36) / 0.08)) : 1})`}>
              <rect x="-18" y="-11" width="36" height="22" rx="6" fill="#FDF2F8" stroke={PINK_ARROW} strokeWidth="1.8" />
              <text x="0" y="4.5" textAnchor="middle" className="font-game" fontSize="11.5" fill={PINK_ARROW}>×2</text>
            </g>
          )}

          {show610 && (
            <g opacity={anim610}>
              <text x={X_EQ} y={ROW1_Y + 7} textAnchor="middle" className="font-game" fontSize="22" fill={isChampion ? GOLD_SUM : INK}>=</text>
              <g transform={`translate(${X_MID}, ${ROW1_Y}) scale(${slam610.sx}, ${slam610.sy})`}>
                {/* Numerator 6 */}
                <text
                  x="0"
                  y="-10"
                  textAnchor="middle"
                  className="font-mono-num font-bold"
                  fontSize="28"
                  fill={isChampion ? GOLD_SUM : EMERALD_P}
                  stroke={isChampion ? INK : '#FFFFFF'}
                  strokeWidth="5"
                  paintOrder="stroke"
                >
                  6
                </text>
                <line x1="-20" y1="0" x2="20" y2="0" stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" strokeLinecap="round" />
                <line x1="-20" y1="0" x2="20" y2="0" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="3.2" strokeLinecap="round" />
                {/* Denominator 10 with glowing 0 */}
                {glow10Zero && (
                  <circle
                    cx="8.5"
                    cy="19"
                    r={14 + pulse10Zero * 4}
                    fill={`rgba(250,204,21,${0.28 + pulse10Zero * 0.35})`}
                    stroke="#F59E0B"
                    strokeWidth="2.4"
                  />
                )}
                <text
                  x="0"
                  y="28"
                  textAnchor="middle"
                  className="font-mono-num font-bold"
                  fontSize="28"
                  stroke={isChampion ? INK : '#FFFFFF'}
                  strokeWidth="5"
                  paintOrder="stroke"
                >
                  <tspan fill={isChampion ? '#34D399' : EMERALD_P}>1</tspan>
                  <tspan fill={glow10Zero ? '#DC2626' : isChampion ? '#34D399' : EMERALD_P}>0</tspan>
                </text>
              </g>
            </g>
          )}

          {show06 && (
            <g opacity={anim06} transform={`translate(${X_DEC}, ${ROW1_Y}) scale(${slam06.sx}, ${slam06.sy}) translate(${-X_DEC}, ${-ROW1_Y})`}>
              <text x={X_ARR} y={ROW1_Y + 7} textAnchor="middle" className="font-game" fontSize="22" fill={isChampion ? GOLD_SUM : INK}>⇒</text>
              <rect
                x={X_DEC - 44}
                y={ROW1_Y - 22}
                width="88"
                height="44"
                rx="10"
                fill="#ECFDF5"
                stroke={glowDot6 ? '#F59E0B' : '#059669'}
                strokeWidth={glowDot6 ? 3.2 : 2.4}
              />
              {glowDot6 && (
                <rect
                  x={X_DEC - 6}
                  y={ROW1_Y - 17}
                  width="36"
                  height="34"
                  rx="8"
                  fill={`rgba(250,204,21,${0.26 + pulseDot6 * 0.36})`}
                />
              )}
              <text x={X_DEC} y={ROW1_Y + 10} textAnchor="middle" className="font-mono-num font-bold" fontSize="28">
                <tspan fill="#065F46">0</tspan>
                <tspan fill={glowDot6 ? '#DC2626' : '#065F46'}>.6</tspan>
              </text>
              {glowDot6 && (
                <text x={X_DEC} y={ROW1_Y + 38} textAnchor="middle" className="font-game" fontSize="11" fill="#047857">
                  0 한 개 → .6!
                </text>
              )}
            </g>
          )}
        </g>
      )}

      {/* Divider + Row 2 (Steps 1..3): 1/4 */}
      {step >= 1 && (
        <g>
          <line x1="20" y1="164" x2="340" y2="164" stroke={isChampion ? '#334155' : '#93C5FD'} strokeWidth="2" strokeDasharray="6 4" />
          <g opacity={step === 1 ? 0.45 : 1}>
            {renderStageFrac(X_ORIG, ROW2_Y, 1, 4, { barWidth: 32, scale: 0.94, isChampion })}
          </g>
        </g>
      )}

      {/* Step 2 wrong ×2 -> 2/8 trap */}
      {r2BadStampTop && (
        <g transform={`translate(${X_STAMP1}, ${ROW2_Y - 16}) scale(${step === 2 ? easeOutBack(clamp01((p - 0.18) / 0.08)) : 1})`} opacity={1 - bad28Fling}>
          <rect x="-18" y="-11" width="36" height="22" rx="6" fill="#FDF2F8" stroke={PINK_ARROW} strokeWidth="1.8" />
          <text x="0" y="4.5" textAnchor="middle" className="font-game" fontSize="11.5" fill={PINK_ARROW}>×2</text>
        </g>
      )}
      {r2BadStampBot && (
        <g transform={`translate(${X_STAMP1}, ${ROW2_Y + 20}) scale(${step === 2 ? easeOutBack(clamp01((p - 0.32) / 0.08)) : 1})`} opacity={1 - bad28Fling}>
          <rect x="-18" y="-11" width="36" height="22" rx="6" fill="#FDF2F8" stroke={PINK_ARROW} strokeWidth="1.8" />
          <text x="0" y="4.5" textAnchor="middle" className="font-game" fontSize="11.5" fill={PINK_ARROW}>×2</text>
        </g>
      )}
      {showBad28 && (
        <g transform={`translate(${bad28Fling * 110}, ${-bad28Fling * 30})`} opacity={clamp01(1 - bad28Fling)}>
          <text x={X_EQ} y={ROW2_Y + 7} textAnchor="middle" className="font-game" fontSize="22" fill={RED_WARN}>=</text>
          <rect x={X_MID - 32} y={ROW2_Y - 36} width="64" height="72" rx="10" fill="rgba(239,68,68,0.16)" stroke={RED_WARN} strokeWidth="2.4" strokeDasharray="4 2" />
          {renderStageFrac(X_MID, ROW2_Y, 2, 8, { barWidth: 32, scale: 0.94, numColor: RED_WARN, denColor: RED_WARN })}
        </g>
      )}

      {/* Step 2 Warning Banner + Sign 2 */}
      {step === 2 && p >= 0.44 && (
        <g transform="translate(180, 286)">
          <rect x="-156" y="-22" width="312" height="44" rx="14" fill={blinkOn ? '#DC2626' : '#B91C1C'} stroke="#FFFFFF" strokeWidth="3" />
          <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="12.6" fill="#FFFFFF">
            앗, 분모를 <tspan fill="#FEF08A">10이나 100</tspan>으로 만들어야 해!
          </text>
        </g>
      )}
      {showSign2 && (
        <g transform={`translate(238, 348) scale(${animSign2})`}>
          <rect x="-5" y="24" width="10" height="48" rx="3" fill="#B45309" stroke={INK} strokeWidth="2.2" />
          <ellipse cx="0" cy="72" rx="16" ry="5" fill="rgba(20,27,41,0.22)" />
          <rect x="-104" y="-24" width="208" height="48" rx="12" fill="#FEF9C3" stroke="#D97706" strokeWidth="2.8" />
          <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            <tspan fill={EMERALD_P}>5×2=10</tspan> · <tspan fill={BLUE_P}>4×25=100</tspan>
          </text>
        </g>
      )}

      {/* Step 3: 1/4 ×25 -> 25/100 -> 0.25 */}
      {r2GoodStampTop && (
        <g transform={`translate(${X_STAMP1}, ${ROW2_Y - 16}) scale(${easeOutBack(clamp01((p - 0.22) / 0.08))})`}>
          <rect x="-21" y="-11" width="42" height="22" rx="6" fill="#EFF6FF" stroke={BLUE_P} strokeWidth="1.8" />
          <text x="0" y="4.5" textAnchor="middle" className="font-game" fontSize="10.8" fill={BLUE_P}>×25</text>
        </g>
      )}
      {r2GoodStampBot && (
        <g transform={`translate(${X_STAMP1}, ${ROW2_Y + 20}) scale(${easeOutBack(clamp01((p - 0.36) / 0.08))})`}>
          <rect x="-21" y="-11" width="42" height="22" rx="6" fill="#EFF6FF" stroke={BLUE_P} strokeWidth="1.8" />
          <text x="0" y="4.5" textAnchor="middle" className="font-game" fontSize="10.8" fill={BLUE_P}>×25</text>
        </g>
      )}
      {show25100 && (
        <g opacity={anim25100}>
          <text x={X_EQ} y={ROW2_Y + 7} textAnchor="middle" className="font-game" fontSize="22" fill={isChampion ? GOLD_SUM : INK}>=</text>
          <g transform={`translate(${X_MID}, ${ROW2_Y}) scale(${slam25100.sx}, ${slam25100.sy})`}>
            <text
              x="0"
              y="-10"
              textAnchor="middle"
              className="font-mono-num font-bold"
              fontSize="26"
              fill={isChampion ? GOLD_SUM : BLUE_P}
              stroke={isChampion ? INK : '#FFFFFF'}
              strokeWidth="5"
              paintOrder="stroke"
            >
              25
            </text>
            <line x1="-24" y1="0" x2="24" y2="0" stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" strokeLinecap="round" />
            <line x1="-24" y1="0" x2="24" y2="0" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="3.2" strokeLinecap="round" />
            {/* Denominator 100 with glowing 00 */}
            {glow100Zeros && (
              <rect
                x="-8"
                y="5"
                width="36"
                height="28"
                rx="11"
                fill={`rgba(250,204,21,${0.28 + pulse100Zeros * 0.35})`}
                stroke="#F59E0B"
                strokeWidth="2.4"
              />
            )}
            <text
              x="0"
              y="28"
              textAnchor="middle"
              className="font-mono-num font-bold"
              fontSize="26"
              stroke={isChampion ? INK : '#FFFFFF'}
              strokeWidth="5"
              paintOrder="stroke"
            >
              <tspan fill={isChampion ? '#7DD3FC' : BLUE_P}>1</tspan>
              <tspan fill={glow100Zeros ? '#DC2626' : isChampion ? '#7DD3FC' : BLUE_P}>00</tspan>
            </text>
          </g>
        </g>
      )}
      {show025 && (
        <g opacity={anim025} transform={`translate(${X_DEC}, ${ROW2_Y}) scale(${slam025.sx}, ${slam025.sy}) translate(${-X_DEC}, ${-ROW2_Y})`}>
          <text x={X_ARR} y={ROW2_Y + 7} textAnchor="middle" className="font-game" fontSize="22" fill={isChampion ? GOLD_SUM : INK}>⇒</text>
          <rect
            x={X_DEC - 46}
            y={ROW2_Y - 22}
            width="92"
            height="44"
            rx="10"
            fill="#EFF6FF"
            stroke={glowDot25 ? '#F59E0B' : BLUE_P}
            strokeWidth={glowDot25 ? 3.2 : 2.4}
          />
          {glowDot25 && (
            <rect
              x={X_DEC - 14}
              y={ROW2_Y - 17}
              width="52"
              height="34"
              rx="8"
              fill={`rgba(250,204,21,${0.26 + pulseDot25 * 0.36})`}
            />
          )}
          <text x={X_DEC} y={ROW2_Y + 10} textAnchor="middle" className="font-mono-num font-bold" fontSize="26">
            <tspan fill="#1E40AF">0</tspan>
            <tspan fill={glowDot25 ? '#DC2626' : '#1E40AF'}>.25</tspan>
          </text>
          {glowDot25 && (
            <text x={X_DEC} y={ROW2_Y + 38} textAnchor="middle" className="font-game" fontSize="11" fill={BLUE_P}>
              0 두 개 → .25!
            </text>
          )}
        </g>
      )}

      {/* Concise partner note on Step 3 completion */}
      {step === 3 && p >= 0.72 && (
        <g transform="translate(226, 344)">
          <rect x="-106" y="-26" width="212" height="52" rx="10" fill="#FEF9C3" stroke="#D97706" strokeWidth="2.6" />
          <text x="0" y="-5" textAnchor="middle" className="font-game" fontSize="13.5" fill="#B45309">
            꼭 외워!
          </text>
          <text x="0" y="16" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
            <tspan fill={EMERALD_P}>2×5=10</tspan>, <tspan fill={BLUE_P}>4×25=100</tspan>
          </text>
        </g>
      )}

      {isChampion && renderChampionSparks(jx, jy - 8, p)}
      {renderJollaman(jx, jy, jrot, jScaleX, jScaleY, isChampion, armsUp, isPanic, { carryNode, thinking })}
    </g>
  );
}

// ============================================================================
// SCENE F2: 5-1-4-17 소수 → 분수로 고치기 (0.4 -> 4/10 -> 2/5, 0.75 -> 75/100 가짜엔딩→쌍경고등 -> 3/4)
// ============================================================================
function renderDecToFracScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const ROW1_Y = 122;
  const ROW2_Y = 236;
  const X_DEC = 62;
  const X_EQ = 112;
  const X_FRAC = 156;
  const X_STAMP = 198;
  const X_ANS = 270;

  let jx = 76;
  let jy = 340;
  let jrot = 0;
  const jScaleX = step === 0 ? 0.92 : 0.72;
  const jScaleY = step === 0 ? 0.92 : 0.72;
  let armsUp = false;
  let isPanic = false;
  let thinking = false;

  const isFakeChampPhase = step === 2 && p >= 0.56 && p < 0.72;
  const isTwistAlarm = step === 2 && p >= 0.72;

  if (step === 0) {
    jx = 76;
    jy = 340 - Math.abs(Math.sin(p * Math.PI * 2)) * 4;
    thinking = true;
  } else if (step === 1) {
    // 0.4: J-man leaps up to 0.4 -> 0.4 blinks -> 4/10 -> 0 blinks -> ÷2 -> 2/5
    if (p < 0.2) {
      const t = easeOutCubic(p / 0.2);
      jx = lerp(76, X_DEC + 4, t);
      jy = lerp(354, ROW1_Y + 34, t) + arcY(t, 28);
      armsUp = true;
    } else if (p < 0.36) {
      const t = easeInOutCubic((p - 0.2) / 0.16);
      jx = lerp(X_DEC + 4, 70, t);
      jy = lerp(ROW1_Y + 34, 354, t);
    } else {
      jx = 70;
      jy = 354 - (p >= 0.84 ? Math.abs(Math.sin(seg(p, 0.84, 1) * Math.PI * 2)) * 10 : 0);
      armsUp = p >= 0.82;
    }
  } else if (step === 2) {
    // 0.75: J-man leaps up to 0.75 -> 0.75 blinks -> 75/100 -> 00 blinks -> fake dark ending -> twin sirens!
    if (p < 0.18) {
      const t = easeOutCubic(p / 0.18);
      jx = lerp(70, X_DEC + 4, t);
      jy = lerp(354, ROW2_Y + 34, t) + arcY(t, 24);
      armsUp = true;
    } else if (p < 0.32) {
      const t = easeInOutCubic((p - 0.18) / 0.14);
      jx = lerp(X_DEC + 4, 180, t);
      jy = lerp(ROW2_Y + 34, 354, t);
    } else if (isFakeChampPhase) {
      jx = 180;
      jy = 354 - Math.abs(Math.sin(seg(p, 0.56, 0.72) * Math.PI * 3)) * 14;
      armsUp = true;
    } else if (isTwistAlarm) {
      jx = 180;
      jy = 354;
      jrot = Math.sin(seg(p, 0.72, 1) * Math.PI * 6) * 10;
      isPanic = true;
    } else {
      jx = 180;
      jy = 354;
    }
  } else {
    // Step 3: carry purple ÷25 card to 75/100 -> slash + ÷25 stamps -> 3/4 -> real dark champion ending
    if (p < 0.24) {
      const t = easeOutCubic(p / 0.24);
      jx = lerp(180, X_STAMP + 12, t);
      jy = lerp(354, ROW2_Y + 26, t) + arcY(t, 26);
      jrot = lerp(0, 10, t);
      armsUp = true;
    } else if (p < 0.44) {
      const t = easeInOutCubic((p - 0.24) / 0.2);
      jx = lerp(X_STAMP + 12, 66, t);
      jy = lerp(ROW2_Y + 26, 354, t);
      jrot = lerp(10, 0, t);
    } else {
      const t = clamp01((p - 0.78) / 0.22);
      jx = 66;
      jy = 354 - (p >= 0.78 ? Math.abs(Math.sin(t * Math.PI * 2)) * 12 : 0);
      armsUp = p >= 0.48;
    }
  }

  const shake =
    step === 2 && p >= 0.72
      ? stageShake(p, 0.72, 7)
      : step === 3
      ? stageShake(p, 0.46, 4.5)
      : { x: 0, y: 0 };

  const carryNode =
    step === 3 && p < 0.28
      ? renderMiniCard('÷25', { color: '#7C3AED', border: '#7C3AED', bg: '#F5F3FF', w: 48, h: 26 })
      : undefined;

  const showHintSign = step === 0 && p >= 0.44;
  const hintAnim = step === 0 ? easeOutBack(clamp01((p - 0.44) / 0.24)) : 0;

  // Step 1 flags (0.4 -> 4/10 -> 0 blinks -> ÷2 -> 2/5)
  const blink04 = step === 1 && p >= 0.2 && p < 0.4;
  const pulse04 = blink04 ? 0.5 + 0.5 * Math.sin(seg(p, 0.2, 0.4) * Math.PI * 6) : 0;
  const show1kan = (step === 1 && p >= 0.22) || step >= 2;
  const show410 = (step === 1 && p >= 0.4) || step >= 2;
  const anim410 = step === 1 ? easeOutCubic(clamp01((p - 0.4) / 0.12)) : 1;
  const slam410 = step === 1 ? slamScale(seg(p, 0.4, 0.52)) : { sx: 1, sy: 1 };
  const blink10Zero = step === 1 && p >= 0.48 && p < 0.68;
  const pulse10Zero = blink10Zero ? 0.5 + 0.5 * Math.sin(seg(p, 0.48, 0.68) * Math.PI * 6) : 0;
  const slash1 = step === 1 ? easeOutCubic(clamp01((p - 0.68) / 0.1)) : step >= 2 ? 1 : 0;
  const showDiv2 = (step === 1 && p >= 0.7) || step >= 2;
  const show25 = (step === 1 && p >= 0.8) || step >= 2;
  const anim25 = step === 1 ? easeOutBack(clamp01((p - 0.8) / 0.12)) : 1;

  // Step 2 & 3 flags (0.75 -> 75/100 -> 00 blinks -> fake ending -> twin sirens -> ÷25 -> 3/4)
  const blink075 = step === 2 && p >= 0.18 && p < 0.34;
  const pulse075 = blink075 ? 0.5 + 0.5 * Math.sin(seg(p, 0.18, 0.34) * Math.PI * 6) : 0;
  const show2kan = (step === 2 && p >= 0.2) || step >= 3;
  const show75100 = (step === 2 && p >= 0.34) || step >= 3;
  const anim75100 = step === 2 ? easeOutCubic(clamp01((p - 0.34) / 0.12)) : 1;
  const slam75100 = step === 2 ? slamScale(seg(p, 0.34, 0.46)) : { sx: 1, sy: 1 };
  const blink100Zeros = step === 2 && p >= 0.42 && p < 0.56;
  const pulse100Zeros = blink100Zeros ? 0.5 + 0.5 * Math.sin(seg(p, 0.42, 0.56) * Math.PI * 6) : 0;

  const slash2 = step === 3 ? easeOutCubic(clamp01((p - 0.3) / 0.14)) : 0;
  const showDiv25 = step === 3 && p >= 0.26;
  const show34 = step === 3 && p >= 0.46;
  const anim34 = step === 3 ? easeOutBack(clamp01((p - 0.46) / 0.14)) : 0;
  const showReminder = step === 3 && p >= 0.62;
  const animReminder = step === 3 ? easeOutBack(clamp01((p - 0.62) / 0.14)) : 0;

  return (
    <g transform={`translate(${shake.x}, ${shake.y})`}>
      {step === 0 && (
        <g>
          {showHintSign && (
            <g transform={`translate(254, 344) scale(${hintAnim})`}>
              <rect x="-5" y="24" width="10" height="52" rx="3" fill="#B45309" stroke={INK} strokeWidth="2.2" />
              <ellipse cx="0" cy="76" rx="16" ry="5" fill="rgba(20,27,41,0.22)" />
              <rect x="-98" y="-24" width="196" height="48" rx="12" fill="#EFF6FF" stroke={BLUE_P} strokeWidth="2.8" />
              <text x="0" y="-3" textAnchor="middle" className="font-game" fontSize="11" fill="#1E3A8A">
                소수점 뒤 칸 수 =
              </text>
              <text x="0" y="14" textAnchor="middle" className="font-game" fontSize="12" fill={RED_WARN}>
                분모의 0 개수!
              </text>
            </g>
          )}
          <g transform={`translate(102, 276) scale(${easeOutBack(clamp01(p / 0.18))})`}>
            <rect x="-74" y="-20" width="148" height="34" rx="14" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
            <polygon points="-24,14 -18,24 -10,14" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
            <line x1="-23" y1="13" x2="-11" y2="13" stroke="#FFFFFF" strokeWidth="3.2" />
            <text x="0" y="2" textAnchor="middle" className="font-game" fontSize="10.8" fill={INK}>
              분수로 어떻게 바꾸지?
            </text>
          </g>
        </g>
      )}

      {/* Header */}
      <text x="24" y="58" className="font-game" fontSize="14" fill={isChampion ? '#7DD3FC' : BLUE_P}>
        ② 소수 → 분수 (분모의 0 개수!)
      </text>

      {/* Step 0 preview: 0.75 stacked below 0.4 */}
      {step === 0 && (
        <g>
          <text x="148" y="128" textAnchor="middle" className="font-mono-num font-bold" fontSize="30" fill={ORANGE_P}>0.4</text>
          <text x="218" y="124" textAnchor="middle" className="font-game" fontSize="22" fill={BLUE_P}>⇒ ?</text>

          <text x="148" y="190" textAnchor="middle" className="font-mono-num font-bold" fontSize="30" fill={BLUE_P}>0.75</text>
          <text x="218" y="186" textAnchor="middle" className="font-game" fontSize="22" fill={BLUE_P}>⇒ ?</text>
        </g>
      )}

      {/* Row 1 (Steps 1..3): 0.4 -> 4/10 (0 blinks) -> ÷2 -> 2/5 */}
      {step >= 1 && (
        <g opacity={step === 2 ? 0.58 : 1}>
          {blink04 && (
            <rect
              x={X_DEC - 34}
              y={ROW1_Y - 22}
              width="68"
              height="44"
              rx="12"
              fill={`rgba(250,204,21,${0.25 + pulse04 * 0.4})`}
              stroke="#F59E0B"
              strokeWidth="2.8"
            />
          )}
          <text x={X_DEC} y={ROW1_Y + 8} textAnchor="middle" className="font-mono-num font-bold" fontSize="26">
            <tspan fill={isChampion ? '#E2E8F0' : INK}>0.</tspan>
            <tspan fill={blink04 ? '#DC2626' : isChampion ? '#FDBA74' : ORANGE_P}>4</tspan>
          </text>
          {show1kan && (
            <g>
              <line x1={X_DEC + 3} y1={ROW1_Y + 14} x2={X_DEC + 20} y2={ROW1_Y + 14} stroke={isChampion ? '#FDBA74' : ORANGE_P} strokeWidth="2.8" strokeLinecap="round" />
              <text x={X_DEC + 11.5} y={ROW1_Y + 29} textAnchor="middle" className="font-game" fontSize="10.5" fill={isChampion ? '#FDBA74' : ORANGE_P}>1칸</text>
            </g>
          )}

          {show410 && (
            <g opacity={anim410}>
              <text x={X_EQ} y={ROW1_Y + 6} textAnchor="middle" className="font-game" fontSize="22" fill={isChampion ? GOLD_SUM : INK}>=</text>
              <g transform={`translate(${X_FRAC}, ${ROW1_Y}) scale(${slam410.sx}, ${slam410.sy})`}>
                <text
                  x="0"
                  y="-10"
                  textAnchor="middle"
                  className="font-mono-num font-bold"
                  fontSize="26"
                  fill={isChampion ? '#E2E8F0' : INK}
                  stroke={isChampion ? INK : '#FFFFFF'}
                  strokeWidth="5"
                  paintOrder="stroke"
                >
                  4
                </text>
                <line x1="-20" y1="0" x2="20" y2="0" stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" strokeLinecap="round" />
                <line x1="-20" y1="0" x2="20" y2="0" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="3.2" strokeLinecap="round" />
                {blink10Zero && (
                  <circle
                    cx="8"
                    cy="19"
                    r={13 + pulse10Zero * 4}
                    fill={`rgba(250,204,21,${0.28 + pulse10Zero * 0.36})`}
                    stroke="#F59E0B"
                    strokeWidth="2.4"
                  />
                )}
                <text
                  x="0"
                  y="28"
                  textAnchor="middle"
                  className="font-mono-num font-bold"
                  fontSize="26"
                  stroke={isChampion ? INK : '#FFFFFF'}
                  strokeWidth="5"
                  paintOrder="stroke"
                >
                  <tspan fill={isChampion ? '#FDBA74' : ORANGE_P}>1</tspan>
                  <tspan fill={blink10Zero ? '#DC2626' : isChampion ? '#FDBA74' : ORANGE_P}>0</tspan>
                </text>
              </g>
            </g>
          )}
          {slash1 > 0.05 && (
            <g>
              <line x1={X_FRAC - 16} y1={ROW1_Y - 12} x2={lerp(X_FRAC - 16, X_FRAC + 16, slash1)} y2={lerp(ROW1_Y - 12, ROW1_Y - 28, slash1)} stroke={RED_WARN} strokeWidth="3" strokeLinecap="round" />
              <line x1={X_FRAC - 16} y1={ROW1_Y + 26} x2={lerp(X_FRAC - 16, X_FRAC + 16, slash1)} y2={lerp(ROW1_Y + 26, ROW1_Y + 10, slash1)} stroke={RED_WARN} strokeWidth="3" strokeLinecap="round" />
            </g>
          )}
          {showDiv2 && (
            <g>
              <g transform={`translate(${X_STAMP}, ${ROW1_Y - 18})`}>
                <rect x="-17" y="-10" width="34" height="20" rx="6" fill="#FFF1F2" stroke={RED_WARN} strokeWidth="2" />
                <text x="0" y="4" textAnchor="middle" className="font-game" fontSize="11" fill={RED_WARN}>÷2</text>
              </g>
              <g transform={`translate(${X_STAMP}, ${ROW1_Y + 20})`}>
                <rect x="-17" y="-10" width="34" height="20" rx="6" fill="#FFF1F2" stroke={RED_WARN} strokeWidth="2" />
                <text x="0" y="4" textAnchor="middle" className="font-game" fontSize="11" fill={RED_WARN}>÷2</text>
              </g>
            </g>
          )}
          {show25 && (
            <g transform={`translate(${X_ANS}, ${ROW1_Y}) scale(${anim25})`}>
              <text x="-34" y="6" textAnchor="middle" className="font-game" fontSize="22" fill={isChampion ? GOLD_SUM : EMERALD_P}>⇒</text>
              <rect x="-24" y="-36" width="52" height="72" rx="10" fill={isChampion ? '#0F172A' : '#ECFDF5'} stroke={EMERALD_P} strokeWidth="2.4" />
              {renderStageFrac(2, 0, 2, 5, {
                barWidth: 30,
                scale: 0.96,
                numColor: isChampion ? GOLD_SUM : EMERALD_P,
                denColor: isChampion ? '#6EE7B7' : EMERALD_P,
                isChampion,
              })}
              <text x="48" y="4" textAnchor="middle" className="font-game" fontSize="11" fill={isChampion ? GOLD_SUM : EMERALD_P}>기약!</text>
            </g>
          )}
        </g>
      )}

      {/* Row 2 (Steps 2 & 3): 0.75 -> 75/100 (00 blinks) -> fake dark ending -> twin sirens -> ÷25 -> 3/4 */}
      {step >= 2 && (
        <g>
          <line x1="20" y1="178" x2="340" y2="178" stroke={isChampion ? '#334155' : '#93C5FD'} strokeWidth="2" strokeDasharray="6 4" />
          {blink075 && (
            <rect
              x={X_DEC - 38}
              y={ROW2_Y - 22}
              width="76"
              height="44"
              rx="12"
              fill={`rgba(250,204,21,${0.25 + pulse075 * 0.4})`}
              stroke="#F59E0B"
              strokeWidth="2.8"
            />
          )}
          <text x={X_DEC} y={ROW2_Y + 8} textAnchor="middle" className="font-mono-num font-bold" fontSize="24">
            <tspan fill={isChampion ? '#E2E8F0' : INK}>0.</tspan>
            <tspan fill={blink075 ? '#DC2626' : isChampion ? '#7DD3FC' : BLUE_P}>75</tspan>
          </text>
          {show2kan && (
            <g>
              <line x1={X_DEC - 2} y1={ROW2_Y + 14} x2={X_DEC + 27} y2={ROW2_Y + 14} stroke={isChampion ? '#7DD3FC' : BLUE_P} strokeWidth="2.8" strokeLinecap="round" />
              <text x={X_DEC + 12.5} y={ROW2_Y + 29} textAnchor="middle" className="font-game" fontSize="10.5" fill={isChampion ? '#7DD3FC' : BLUE_P}>2칸</text>
            </g>
          )}

          {show75100 && (
            <g opacity={anim75100}>
              <text x={X_EQ} y={ROW2_Y + 6} textAnchor="middle" className="font-game" fontSize="22" fill={isChampion ? GOLD_SUM : INK}>=</text>
              <g transform={`translate(${X_FRAC}, ${ROW2_Y}) scale(${slam75100.sx}, ${slam75100.sy})`}>
                <text
                  x="0"
                  y="-10"
                  textAnchor="middle"
                  className="font-mono-num font-bold"
                  fontSize="24"
                  fill={isTwistAlarm ? RED_WARN : isChampion ? GOLD_SUM : INK}
                  stroke={isChampion ? INK : '#FFFFFF'}
                  strokeWidth="5"
                  paintOrder="stroke"
                >
                  75
                </text>
                <line x1="-24" y1="0" x2="24" y2="0" stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" strokeLinecap="round" />
                <line x1="-24" y1="0" x2="24" y2="0" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="3.2" strokeLinecap="round" />
                {blink100Zeros && (
                  <rect
                    x="-7"
                    y="5"
                    width="34"
                    height="27"
                    rx="11"
                    fill={`rgba(250,204,21,${0.28 + pulse100Zeros * 0.36})`}
                    stroke="#F59E0B"
                    strokeWidth="2.4"
                  />
                )}
                <text
                  x="0"
                  y="27"
                  textAnchor="middle"
                  className="font-mono-num font-bold"
                  fontSize="24"
                  stroke={isChampion ? INK : '#FFFFFF'}
                  strokeWidth="5"
                  paintOrder="stroke"
                >
                  <tspan fill={isTwistAlarm ? RED_WARN : isChampion ? '#7DD3FC' : BLUE_P}>1</tspan>
                  <tspan fill={blink100Zeros ? '#DC2626' : isTwistAlarm ? RED_WARN : isChampion ? '#7DD3FC' : BLUE_P}>00</tspan>
                </text>
              </g>
            </g>
          )}

          {/* Step 2 Fake Dark Champion Badge -> Twin Siren "앗! 기약분수가 아냐!" */}
          {isFakeChampPhase && (
            <g transform="translate(180, 294)">
              <rect x="-86" y="-18" width="172" height="36" rx="12" fill={GOLD_SUM} stroke={INK} strokeWidth="2.4" />
              <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
                정답 완성~?!
              </text>
            </g>
          )}
          {isTwistAlarm && (
            <g>
              <rect x={X_FRAC - 32} y={ROW2_Y - 40} width="64" height="80" rx="10" fill="rgba(239,68,68,0.2)" stroke="#EF4444" strokeWidth="2.8" strokeDasharray="4 3" />
              <g transform="translate(180, 296)">
                <rect x="-120" y="-22" width="240" height="44" rx="12" fill={blinkOn ? '#DC2626' : '#991B1B'} stroke="#FFFFFF" strokeWidth="2.8" />
                <text x="0" y="-1" textAnchor="middle" className="font-game" fontSize="15.5" fill="#FEF08A">
                  앗! 기약분수가 아냐!
                </text>
                <text x="0" y="15" textAnchor="middle" className="font-game" fontSize="10.2" fill="#FFFFFF">
                  25로 더 약분해야 해!
                </text>
              </g>
            </g>
          )}

          {slash2 > 0.05 && (
            <g>
              <line x1={X_FRAC - 20} y1={ROW2_Y - 12} x2={lerp(X_FRAC - 20, X_FRAC + 20, slash2)} y2={lerp(ROW2_Y - 12, ROW2_Y - 28, slash2)} stroke="#7C3AED" strokeWidth="3" strokeLinecap="round" />
              <line x1={X_FRAC - 20} y1={ROW2_Y + 26} x2={lerp(X_FRAC - 20, X_FRAC + 20, slash2)} y2={lerp(ROW2_Y + 26, ROW2_Y + 10, slash2)} stroke="#7C3AED" strokeWidth="3" strokeLinecap="round" />
            </g>
          )}
          {showDiv25 && (
            <g>
              <g transform={`translate(${X_STAMP}, ${ROW2_Y - 18})`}>
                <rect x="-19" y="-10" width="38" height="20" rx="6" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="2" />
                <text x="0" y="4" textAnchor="middle" className="font-game" fontSize="10.2" fill="#7C3AED">÷25</text>
              </g>
              <g transform={`translate(${X_STAMP}, ${ROW2_Y + 20})`}>
                <rect x="-19" y="-10" width="38" height="20" rx="6" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="2" />
                <text x="0" y="4" textAnchor="middle" className="font-game" fontSize="10.2" fill="#7C3AED">÷25</text>
              </g>
            </g>
          )}
          {show34 && (
            <g transform={`translate(${X_ANS}, ${ROW2_Y}) scale(${anim34})`}>
              <text x="-34" y="6" textAnchor="middle" className="font-game" fontSize="22" fill={isChampion ? GOLD_SUM : EMERALD_P}>⇒</text>
              <rect x="-24" y="-36" width="52" height="72" rx="10" fill={isChampion ? '#0F172A' : '#ECFDF5'} stroke={EMERALD_P} strokeWidth="2.4" />
              {renderStageFrac(2, 0, 3, 4, {
                barWidth: 30,
                scale: 0.96,
                numColor: isChampion ? GOLD_SUM : EMERALD_P,
                denColor: isChampion ? '#6EE7B7' : EMERALD_P,
                isChampion,
              })}
              <text x="48" y="4" textAnchor="middle" className="font-game" fontSize="11" fill={isChampion ? GOLD_SUM : EMERALD_P}>기약!</text>
            </g>
          )}
        </g>
      )}

      {/* Clean 2-line reminder matching card 17 */}
      {showReminder && (
        <g opacity={animReminder} transform={`translate(226, 344) scale(${lerp(0.85, 1, animReminder)})`}>
          <rect x="-102" y="-26" width="204" height="52" rx="10" fill="#FFF1F2" stroke={RED_WARN} strokeWidth="2.6" />
          <text x="0" y="-5" textAnchor="middle" className="font-game" fontSize="13.5" fill={RED_WARN}>
            꼭 약분해!
          </text>
          <text x="0" y="16" textAnchor="middle" className="font-game" fontSize="12.8" fill={EMERALD_P}>
            기약분수까지 끝!
          </text>
        </g>
      )}

      {(isFakeChampPhase || (step === 3 && isChampion)) && renderChampionSparks(jx, jy - 8, p)}
      {renderJollaman(jx, jy, jrot, jScaleX, jScaleY, isFakeChampPhase || (step === 3 && isChampion), armsUp, isPanic, { carryNode, thinking })}
    </g>
  );
}


