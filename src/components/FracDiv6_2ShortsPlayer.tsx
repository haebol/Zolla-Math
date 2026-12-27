import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Gauge, Play, Volume2, VolumeX } from 'lucide-react';
import { cartoonAudio } from '../utils/cartoonAudioEngine';
import { ShortsCompactControlBar } from './ShortsCompactControlBar';

export type FracDiv6_2LessonId =
  | 'fracdiv6_2_same_denom'
  | 'fracdiv6_2_diff_denom_common'
  | 'fracdiv6_2_why_reciprocal'
  | 'fracdiv6_2_flip_front_trap'
  | 'fracdiv6_2_cancel_after_flip'
  | 'fracdiv6_2_mixed_steps'
  | 'fracdiv6_2_chain_ops';

export interface FracDiv6_2LessonConfig {
  id: FracDiv6_2LessonId;
  badge: string;
  shortTag: string;
  title: string;
  problemLabel: string;
  summary: string;
}

export const FRACDIV6_2_CURRICULUM_LESSONS: readonly FracDiv6_2LessonConfig[] = [
  {
    id: 'fracdiv6_2_same_denom',
    badge: '6-2-1 ① · 동분모 나눗셈',
    shortTag: '분모 지우개 쓱싹!',
    title: '5/8 ÷ 3/8 = 5÷3 = 1과 2/3',
    problemLabel: '5/8 ÷ 3/8 = 1 2/3',
    summary:
      '분모까지 나눠 5÷3 / 8÷8 쓰면 경광등! 분모가 같으면 분모 지우개로 쓱 지우고 분자끼리 5÷3=5/3!',
  },
  {
    id: 'fracdiv6_2_diff_denom_common',
    badge: '6-2-1 ② · 통분 나눗셈',
    shortTag: '조각 크기 맞추기(통분)',
    title: '3/4 ÷ 2/5 = 15/20 ÷ 8/20 = 15/8',
    problemLabel: '3/4 ÷ 2/5 = 1 7/8',
    summary:
      '분모가 다르면 바로 못 나눠요! 최소공배수 20으로 통분해 15÷8 = 15/8 = 1과 7/8 완성!',
  },
  {
    id: 'fracdiv6_2_why_reciprocal',
    badge: '6-2-1 ③ · 역수 원리',
    shortTag: '÷ 분수 = × 뒤집기!',
    title: '왜 ÷ 2/5 = × 5/2 일까요?',
    problemLabel: '÷ 2/5 = × 5/2 원리',
    summary:
      '÷ 2/5는 2칸 중 1칸(×1/2)을 구한 뒤 전체 5칸(×5)을 곱하는 것! 합치면 한 방에 × 5/2 뒤집기!',
  },
  {
    id: 'fracdiv6_2_flip_front_trap',
    badge: '6-2-1 ④ · 앞 수 뒤집기 함정',
    shortTag: '÷ 뒤의 수만 물구나무!',
    title: '3/4 ÷ 2/5 = 3/4 × 5/2 (앞 수 고정!)',
    problemLabel: '3/4 × 5/2 = 1 7/8',
    summary:
      '앞의 3/4까지 4/3로 뒤집으면 대참사! 앞 수는 꼼짝 말고 ÷ 바로 뒤 분수만 뒤집어 곱해요.',
  },
  {
    id: 'fracdiv6_2_cancel_after_flip',
    badge: '6-2-1 ⑤ · 뒤집은 뒤 약분',
    shortTag: '÷ 상태 약분 절대 금지!',
    title: '3/8 ÷ 3/4 = 3/8 × 4/3 = 1/2',
    problemLabel: '3/8 ÷ 3/4 = 1/2',
    summary:
      '÷ 살아있을 때 약분 금지! 반드시 × 4/3으로 뒤집은 뒤 대각선(3↔3, 4↔8) 약분해 1/2 완성!',
  },
  {
    id: 'fracdiv6_2_mixed_steps',
    badge: '6-2-1 ⑥ · 대분수 3단계',
    shortTag: '변신 → 뒤집기 → X약분',
    title: '2 1/2 ÷ 1 1/4 = 5/2 × 4/5 = 2',
    problemLabel: '2 1/2 ÷ 1 1/4 = 2',
    summary:
      '대분수를 따로 나누면 폭발! ① 가분수 변신 ② × 뒤집기 ③ X자 약분 3단계로 깔끔하게 2!',
  },
  {
    id: 'fracdiv6_2_chain_ops',
    badge: '6-2-1 ⑦ · ÷·× 혼합 한 줄',
    shortTag: '÷ 뒤만 뒤집고 한 줄 약분',
    title: '3/4 ÷ 9/8 × 3/5 = 2/5',
    problemLabel: '3/4 ÷ 9/8 × 3/5 = 2/5',
    summary:
      '곱셈·나눗셈 섞여도 겁먹지 마요! ÷ 뒤의 9/8만 뒤집고 × 3/5는 그대로 둔 채 한 줄 약분 → 2/5!',
  },
] as const;

export function getFracDiv6_2LessonConfig(id: FracDiv6_2LessonId): FracDiv6_2LessonConfig {
  return FRACDIV6_2_CURRICULUM_LESSONS.find((l) => l.id === id) ?? FRACDIV6_2_CURRICULUM_LESSONS[0];
}

interface FracDiv6_2ShortsPlayerProps {
  lessonId: FracDiv6_2LessonId;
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
const ROSE_P = '#E11D48';
const BLUE_P = '#2563EB';
const ORANGE_P = '#EA580C';
const EMERALD_P = '#059669';
const VIOLET_P = '#7C3AED';
const RED_WARN = '#DC2626';
const GOLD_SUM = '#FACC15';

// ============================================================================
// KINETIC PHYSICS HELPERS (Bible 4-1 곱셈·나눗셈 기준)
// ============================================================================
const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const seg = (p: number, a: number, b: number) => clamp01((p - a) / Math.max(0.0001, b - a));
const lerp = (a: number, b: number, t: number) => a + (b - a) * clamp01(t);
const easeOutCubic = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
const easeInOutQuad = (t: number) => {
  const x = clamp01(t);
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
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
  if (t <= 0) return { sx: 0.7, sy: 0.7 };
  if (t < 0.35) {
    const k = t / 0.35;
    return { sx: lerp(0.8, 1.24, k), sy: lerp(0.8, 0.76, k) };
  }
  const k = easeOutBack((t - 0.35) / 0.65);
  return { sx: lerp(1.24, 1, k), sy: lerp(0.76, 1, k) };
};

export const FracDiv6_2ShortsPlayer: React.FC<FracDiv6_2ShortsPlayerProps> = ({
  lessonId,
  onClose,
  closeLabel = '목록',
  isModal = false,
  previewMode = false,
  previewPaused = false,
}) => {
  const config = getFracDiv6_2LessonConfig(lessonId);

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
    if (lessonId === 'fracdiv6_2_same_denom') {
      return [
        { step: 0, tipBar: '0단계 · 5/8 ÷ 3/8, 분모가 똑같을 때는?' },
        { step: 1, tipBar: '1단계(경보) · 분모 8까지 살려 5/8 쓰면 오답!' },
        { step: 2, tipBar: '2단계 · 분모 8 지우개 쓱싹! 분자끼리 5 ÷ 3!' },
        { step: 3, tipBar: '3단계 · 5/3 = 1과 2/3 깔끔하게 클리어!' },
      ];
    }
    if (lessonId === 'fracdiv6_2_diff_denom_common') {
      return [
        { step: 0, tipBar: '0단계 · 3/4 ÷ 2/5, 분모가 달라 바로 못 나눠요!' },
        { step: 1, tipBar: '1단계(경보) · 그냥 분자÷분모 하면 조각이 달라 오답!' },
        { step: 2, tipBar: '2단계 · LCM 20! 15/20 ÷ 8/20 = 15÷8!' },
        { step: 3, tipBar: '3단계 · 15/8 = 1과 7/8 통분 나눗셈 완성!' },
      ];
    }
    if (lessonId === 'fracdiv6_2_why_reciprocal') {
      return [
        { step: 0, tipBar: '0단계 · 왜 ÷ 2/5 가 × 5/2 가 될까요?' },
        { step: 1, tipBar: '1단계(경보) · 안 뒤집고 그냥 × 2/5 하면 오답!' },
        { step: 2, tipBar: '2단계 · ÷2/5 = (÷2 = ×1/2) × 5!' },
        { step: 3, tipBar: '3단계 · 합치면 한 방에 × 5/2 뒤집기 완성!' },
      ];
    }
    if (lessonId === 'fracdiv6_2_flip_front_trap') {
      return [
        { step: 0, tipBar: '0단계 · 3/4 ÷ 2/5, 어느 분수를 뒤집을까요?' },
        { step: 1, tipBar: '1단계(경보) · 앞의 3/4까지 4/3 뒤집으면 대참사!' },
        { step: 2, tipBar: '2단계 · 앞 3/4 고정! ÷ 뒤의 2/5만 5/2 회전!' },
        { step: 3, tipBar: '3단계 · 3/4×5/2 = 15/8 = 1과 7/8!' },
      ];
    }
    if (lessonId === 'fracdiv6_2_cancel_after_flip') {
      return [
        { step: 0, tipBar: '0단계 · 3/8 ÷ 3/4, 언제 약분해야 할까요?' },
        { step: 1, tipBar: '1단계(경보) · ÷ 기호 그대로 약분 금지! 꼭 뒤집기!' },
        { step: 2, tipBar: '2단계 · 먼저 × 4/3 뒤집기! 그다음 X자 약분!' },
        { step: 3, tipBar: '3단계 · 3↔3, 4↔8 약분 → 1/2 완벽 클리어!' },
      ];
    }
    if (lessonId === 'fracdiv6_2_mixed_steps') {
      return [
        { step: 0, tipBar: '0단계 · 2와 1/2 ÷ 1과 1/4, 3단계 공식!' },
        { step: 1, tipBar: '1단계(경보) · 자연수·분수 따로 나누면 폭발!' },
        { step: 2, tipBar: '2단계 · ① 5/2÷5/4 → ② 5/2×4/5!' },
        { step: 3, tipBar: '3단계 · ③ X약분(5↔5, 4↔2) → 정답 2 클리어!' },
      ];
    }
    return [
      { step: 0, tipBar: '0단계 · 3/4 ÷ 9/8 × 3/5, 어느 것만 뒤집죠?' },
      { step: 1, tipBar: '1단계(경보) · × 3/5까지 5/3 뒤집으면 대참사!' },
      { step: 2, tipBar: '2단계 · ÷ 뒤 9/8만 8/9 변신! 3/5는 그대로!' },
      { step: 3, tipBar: '3단계 · 한 줄 약분 → 2/5 분수 나눗셈 완결!' },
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
    const baseMs = step === 0 ? 3400 : step === 1 ? 4600 : step === 2 ? 4600 : 5200;
    const durationMs = previewMode ? baseMs * 0.72 : slowMode ? baseMs * 1.8 : baseMs;
    const holdMs = previewMode
      ? 120
      : step === 0
      ? 200
      : isFinalStep
      ? slowMode
        ? 1400
        : 900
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
        if (step === 0) {
          if (prog >= 0.05) fireOnce('fd62_s0_jump', 'jump', 0.05);
          if (prog >= 0.44) fireOnce('fd62_s0_hint', 'pop', 0.44);
        } else if (step === 1) {
          if (prog >= 0.06) fireOnce('fd62_s1_jump', 'jump', 0.06);
          if (prog >= 0.56) fireOnce('fd62_s1_siren', 'siren', 0.56);
        } else if (step === 2) {
          if (prog >= 0.04) fireOnce('fd62_s2_j', 'jump', 0.04);
          if (prog >= 0.28) fireOnce('fd62_s2_pop', 'pop', 0.28);
          if (prog >= 0.52) fireOnce('fd62_s2_whoosh', 'whoosh', 0.52);
          if (prog >= 0.8) fireOnce('fd62_s2_ding', 'ding', 0.8);
        } else if (step === 3) {
          if (prog >= 0.05) fireOnce('fd62_s3_j', 'jump', 0.05);
          if (prog >= 0.36) fireOnce('fd62_s3_whoosh', 'whoosh', 0.36);
          if (prog >= 0.62) fireOnce('fd62_s3_ding', 'ding', 0.62);
          if (prog >= 0.78) fireOnce('fd62_s3_win', 'fanfare', 0.78);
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

  const hasSirenThisStep = step === 1;
  useEffect(() => {
    if (!hasSirenThisStep) {
      setBlinkOn(true);
      return;
    }
    const id = window.setInterval(() => setBlinkOn((v) => !v), 300);
    return () => window.clearInterval(id);
  }, [hasSirenThisStep]);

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
  const isChampion = step === maxStep && p >= 0.78;
  const showRedSirenNow = step === 1 && p >= 0.56;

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
                  ? 'bg-rose-600 text-white'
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
          aria-label={previewMode ? undefined : isPlaying ? '화면 눌러 일시정지' : '화면 눌러 재생'}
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
              ? 'relative w-full max-h-full aspect-[3/4] overflow-hidden bg-rose-100'
              : 'relative w-full max-w-[390px] aspect-[3/4] border-2 border-slate-900 overflow-hidden shadow-[4px_4px_0px_#141B29] bg-rose-100 cursor-pointer touch-manipulation focus:outline-none'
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
            aria-label={`${config.problemLabel} 3:4 제이맨 분수의 나눗셈 쇼츠`}
          >
            <defs>
              <linearGradient id="fd62-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FFE4E6" />
                <stop offset="55%" stopColor="#FFF1F2" />
                <stop offset="100%" stopColor="#FEF3C7" />
              </linearGradient>
              <linearGradient id="fd62-night" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0F172A" />
                <stop offset="100%" stopColor="#4C0519" />
              </linearGradient>
            </defs>

            <rect x="0" y="0" width="360" height="480" fill={isChampion ? 'url(#fd62-night)' : 'url(#fd62-sky)'} />

            {isChampion && (
              <g opacity="0.34">
                <polygon points="180,240 0,0 75,0" fill="#881337" />
                <polygon points="180,240 135,0 225,0" fill="#9F1239" />
                <polygon points="180,240 285,0 360,0" fill="#881337" />
                <polygon points="180,240 360,120 360,220" fill="#4C0519" />
                <polygon points="180,240 0,120 0,220" fill="#4C0519" />
              </g>
            )}

            {!isChampion && (
              <g fill="#FFFFFF" opacity="0.82">
                <ellipse cx="64" cy="70" rx="30" ry="13" />
                <ellipse cx="86" cy="64" rx="20" ry="11" />
                <ellipse cx="294" cy="64" rx="32" ry="14" />
                <ellipse cx="316" cy="70" rx="20" ry="10" />
              </g>
            )}

            <text x="16" y="26" className="font-game" fontSize="12" fill={isChampion ? GOLD_SUM : '#881337'}>
              {config.shortTag}
            </text>

            <text x="332" y="26" textAnchor="end" className="font-mono-num font-bold" fontSize="10.5" fill={isChampion ? '#94A3B8' : '#BE123C'}>
              haebolclass
            </text>
            <g transform="translate(343, 21) scale(0.3)">
              <circle cx="0" cy="0" r="11" fill="none" stroke={isChampion ? GOLD_SUM : '#BE123C'} strokeWidth="4" />
              <line x1="0" y1="11" x2="0" y2="28" stroke={isChampion ? GOLD_SUM : '#BE123C'} strokeWidth="4" />
              <line x1="-10" y1="18" x2="10" y2="14" stroke={isChampion ? GOLD_SUM : '#BE123C'} strokeWidth="4" />
            </g>

            {/* Hills */}
            <path d="M 0 388 Q 100 374 200 385 T 360 378 L 360 480 L 0 480 Z" fill={isChampion ? '#1E293B' : '#FDA4AF'} opacity={isChampion ? 1 : 0.45} />
            <path d="M 0 404 Q 150 394 360 402 L 360 480 L 0 480 Z" fill={isChampion ? '#0F172A' : '#FB7185'} opacity={isChampion ? 1 : 0.25} />

            {/* Red Warning Siren */}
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
                  <path d="M -13 6 L -11 -12 A 11 11 0 0 1 11 -12 L 13 6 Z" fill={blinkOn ? '#EF4444' : '#B91C1C'} stroke={INK} strokeWidth="2.4" />
                  <ellipse cx={Math.sin(spinRad) * 5} cy="-10" rx="3.2" ry="5.2" fill="#FEF08A" opacity="0.9" />
                  <rect x="-17" y="5" width="34" height="8" rx="2.5" fill="#1E293B" stroke={INK} strokeWidth="2" />
                </g>
              );
            })()}

            {lessonId === 'fracdiv6_2_same_denom'
              ? renderSameDenomScene(step, p, isChampion, blinkOn)
              : lessonId === 'fracdiv6_2_diff_denom_common'
              ? renderDiffDenomCommonScene(step, p, isChampion, blinkOn)
              : lessonId === 'fracdiv6_2_why_reciprocal'
              ? renderWhyReciprocalScene(step, p, isChampion, blinkOn)
              : lessonId === 'fracdiv6_2_flip_front_trap'
              ? renderFlipFrontTrapScene(step, p, isChampion, blinkOn)
              : lessonId === 'fracdiv6_2_cancel_after_flip'
              ? renderCancelAfterFlipScene(step, p, isChampion, blinkOn)
              : lessonId === 'fracdiv6_2_mixed_steps'
              ? renderMixedStepsScene(step, p, isChampion, blinkOn)
              : renderChainOpsScene(step, p, isChampion, blinkOn)}

            {step === 0 && renderFd62Step0HintAndBubble(lessonId, p)}
            {step === 1 && p >= 0.56 && renderFd62TrapWarnBanner(lessonId, p)}

            {/* Bottom TIP Bar */}
            <g transform="translate(12, 438)">
              <rect x="0" y="0" width="336" height="32" rx="6" fill="#0F172A" stroke="#881337" strokeWidth="1.6" />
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
// SHARED BIBLE HELPERS: FRACTION STACK, STARBURST, HELD CARD, KINETIC J-MAN
// ============================================================================
function renderFrac(
  cx: number,
  cy: number,
  num: number | string,
  den: number | string,
  opts?: {
    whole?: number | string;
    scale?: number;
    scaleX?: number;
    scaleY?: number;
    numColor?: string;
    denColor?: string;
    wholeColor?: string;
    barColor?: string;
    isChampion?: boolean;
    rotate?: number;
    opacity?: number;
  }
) {
  const s = opts?.scale ?? 1;
  const sx = (opts?.scaleX ?? 1) * s;
  const sy = (opts?.scaleY ?? 1) * s;
  const r = opts?.rotate ?? 0;
  const isChamp = opts?.isChampion ?? false;
  const numCol = opts?.numColor ?? (isChamp ? GOLD_SUM : ORANGE_P);
  const denCol = opts?.denColor ?? (isChamp ? '#7DD3FC' : BLUE_P);
  const barCol = opts?.barColor ?? (isChamp ? '#FFFFFF' : INK);
  const wholeCol = opts?.wholeColor ?? (isChamp ? GOLD_SUM : INK);
  const hasWhole = opts?.whole !== undefined;

  return (
    <g
      transform={`translate(${cx}, ${cy}) rotate(${r}) scale(${sx}, ${sy})`}
      opacity={opts?.opacity ?? 1}
    >
      {hasWhole && (
        <text x="-24" y="10" textAnchor="middle" className="font-game" fontSize="29" fill={wholeCol}>
          {opts.whole}
        </text>
      )}
      <text x={hasWhole ? 6 : 0} y="-6" textAnchor="middle" className="font-game" fontSize="23" fill={numCol}>
        {num}
      </text>
      <line
        x1={hasWhole ? -11 : -17}
        y1="2"
        x2={hasWhole ? 23 : 17}
        y2="2"
        stroke={barCol}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <text x={hasWhole ? 6 : 0} y="25" textAnchor="middle" className="font-game" fontSize="23" fill={denCol}>
        {den}
      </text>
    </g>
  );
}

function renderImpactBurst(
  _x: number,
  _y: number,
  _t: number,
  _label = '',
  _color = GOLD_SUM,
  _stroke = RED_WARN
) {
  return null;
}

const FRACDIV62_STEP0_HINTS: Record<
  FracDiv6_2LessonId,
  { bubble: string; line1: string; line2: string; warn: string }
> = {
  fracdiv6_2_same_denom: {
    bubble: '분모가 같네!',
    line1: '분모 8 지우고',
    line2: '분자끼리 5 ÷ 3!',
    warn: '앗! 분모 8까지 남기면 안 돼!',
  },
  fracdiv6_2_diff_denom_common: {
    bubble: '분모가 달라!',
    line1: 'LCM 20으로 통분',
    line2: '15 ÷ 8 계산!',
    warn: '앗! 통분 없이 그냥 나누면 안 돼!',
  },
  fracdiv6_2_why_reciprocal: {
    bubble: '÷를 ×로!',
    line1: '뒤 분수 2/5를',
    line2: '5/2로 뒤집기!',
    warn: '앗! 안 뒤집고 곱하면 안 돼!',
  },
  fracdiv6_2_flip_front_trap: {
    bubble: '앞은 고정!',
    line1: '앞 3/4 그대로',
    line2: '뒤 2/5만 뒤집기!',
    warn: '앗! 앞 분수는 절대 뒤집지 마!',
  },
  fracdiv6_2_cancel_after_flip: {
    bubble: '먼저 뒤집기!',
    line1: '× 4/3 바꾼 뒤',
    line2: '대각선 약분!',
    warn: '앗! ÷ 상태에서 약분하면 안 돼!',
  },
  fracdiv6_2_mixed_steps: {
    bubble: '가분수로 변신!',
    line1: '대분수 → 가분수',
    line2: '× 역수 → 약분!',
    warn: '앗! 대분수 따로 나누면 안 돼!',
  },
  fracdiv6_2_chain_ops: {
    bubble: '기호 주의!',
    line1: '÷ 뒤 분수만',
    line2: '역수로 뒤집기!',
    warn: '앗! × 뒤 분수까지 뒤집지 마!',
  },
};

function renderFd62Step0HintAndBubble(lessonId: FracDiv6_2LessonId, p: number) {
  const info = FRACDIV62_STEP0_HINTS[lessonId];
  const signT = easeOutBack(seg(p, 0.44, 0.62));
  const bubbleT = easeOutBack(seg(p, 0.14, 0.34));
  return (
    <g>
      {p >= 0.14 && (
        <g transform={`translate(94, 266) scale(${bubbleT})`}>
          <rect x="-56" y="-24" width="112" height="28" rx="10" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <polygon points="-6,4 6,4 -2,14" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
          <line x1="-5" y1="4" x2="5" y2="4" stroke="#FFFFFF" strokeWidth="3" />
          <text x="0" y="-5" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
            {info.bubble}
          </text>
        </g>
      )}
      {p >= 0.44 && (
        <g transform={`translate(248, 358) scale(${signT})`}>
          <rect x="-5" y="28" width="10" height="34" rx="2.5" fill="#92400E" stroke={INK} strokeWidth="2.2" />
          <rect x="-66" y="-28" width="132" height="60" rx="8" fill="#FEF3C7" stroke={INK} strokeWidth="2.6" />
          <rect x="-60" y="-22" width="120" height="48" rx="5" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.4" strokeDasharray="4 3" />
          <text x="0" y="-2" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>
            {info.line1}
          </text>
          <text x="0" y="15" textAnchor="middle" className="font-game" fontSize="11" fill="#B45309">
            {info.line2}
          </text>
        </g>
      )}
    </g>
  );
}

function renderFd62TrapWarnBanner(lessonId: FracDiv6_2LessonId, p: number) {
  const info = FRACDIV62_STEP0_HINTS[lessonId];
  const t = easeOutBack(seg(p, 0.56, 0.72));
  return (
    <g transform={`translate(180, 356) scale(${t})`}>
      <rect x="-152" y="-22" width="304" height="44" rx="11" fill="#7F1D1D" stroke="#F8FAFC" strokeWidth="2.6" />
      <rect x="-145" y="-16" width="290" height="32" rx="7" fill="none" stroke="#FEF08A" strokeWidth="1.4" strokeDasharray="6 4" />
      <text x="0" y="5.5" textAnchor="middle" className="font-game" fontSize="13.5" fill="#FEF08A">
        {info.warn}
      </text>
    </g>
  );
}

/** Confetti sparks around Champion J-man */
function renderChampionSparks(cx: number, cy: number, p: number) {
  const pts = [
    { a: -135, r: 58, c: GOLD_SUM },
    { a: -90, r: 66, c: '#FB7185' },
    { a: -45, r: 58, c: '#34D399' },
    { a: -165, r: 44, c: '#7DD3FC' },
    { a: -15, r: 44, c: '#C4B5FD' },
  ];
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      {pts.map((pt, i) => {
        const rad = (pt.a * Math.PI) / 180;
        const pulse = 0.8 + 0.3 * Math.sin(p * 16 + i * 1.4);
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

/** Physical held card (rendered inside J-man's raised hands) */
function renderMiniCard(
  text: string,
  opts?: { bg?: string; border?: string; color?: string; w?: number; h?: number; fontSize?: number }
) {
  const w = opts?.w ?? 52;
  const h = opts?.h ?? 32;
  return (
    <g transform={`translate(${-w / 2}, ${-h - 2})`}>
      <rect x="0" y="0" width={w} height={h} rx="7" fill={opts?.bg ?? '#FFFFFF'} stroke={opts?.border ?? INK} strokeWidth="2.4" />
      <text
        x={w / 2}
        y={h / 2 + 5}
        textAnchor="middle"
        className="font-game"
        fontSize={opts?.fontSize ?? 15}
        fill={opts?.color ?? EMERALD_P}
      >
        {text}
      </text>
    </g>
  );
}

/** Dust puff behind eraser scrubbing */
function renderEraserPuff(x: number, y: number, t: number) {
  if (t <= 0 || t >= 1) return null;
  const a = 1 - t;
  return (
    <g transform={`translate(${x}, ${y})`} opacity={a * 0.85}>
      <circle cx={-10 - t * 10} cy={-t * 8} r={5 + t * 4} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
      <circle cx={10 + t * 10} cy={-t * 10} r={4 + t * 5} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.2" />
    </g>
  );
}

/** Kinetic J-man actor (supports idle, run, jump, bonk, carry, erase, panic, cheer) */
type JollamanPose = 'idle' | 'run' | 'jump' | 'bonk' | 'carry' | 'erase' | 'panic' | 'cheer';

function renderJollaman(opts: {
  x: number;
  y: number;
  rotate?: number;
  scale?: number;
  scaleX?: number;
  scaleY?: number;
  facing?: 1 | -1;
  pose?: JollamanPose;
  phase?: number;
  isChampion?: boolean;
  carryNode?: React.ReactNode;
  bonkHammer?: boolean;
  eraserTool?: boolean;
}) {
  const {
    x,
    y,
    rotate = 0,
    scale = 0.9,
    scaleX = 1,
    scaleY = 1,
    facing = 1,
    pose = 'idle',
    phase = 0,
    isChampion = false,
    carryNode,
    bonkHammer = false,
    eraserTool = false,
  } = opts;

  const strokeCol = isChampion ? GOLD_SUM : INK;
  const runSwing = pose === 'run' ? Math.sin(phase * 28) : 0;
  const isBonk = pose === 'bonk';
  const isCarry = pose === 'carry';
  const isPanic = pose === 'panic';
  const isCheer = pose === 'cheer' || isChampion;
  const isJump = pose === 'jump';
  const isErase = pose === 'erase';

  // Left/right arm endpoints (in local coords where facing=+1 looks right)
  const armL = isCarry
    ? { x: -13, y: -6 }
    : isCheer
    ? { x: -18, y: 2 }
    : isPanic
    ? { x: -19, y: 4 }
    : isBonk
    ? { x: -15, y: 12 }
    : isJump
    ? { x: -18, y: 8 }
    : { x: -14 - runSwing * 6, y: 28 - Math.abs(runSwing) * 4 };

  const armR = isCarry
    ? { x: 13, y: -6 }
    : isCheer
    ? { x: 18, y: 2 }
    : isPanic
    ? { x: 19, y: 4 }
    : isBonk
    ? { x: 24, y: 8 }
    : isErase
    ? { x: 24, y: 18 + Math.sin(phase * 36) * 5 }
    : isJump
    ? { x: 18, y: 8 }
    : { x: 14 + runSwing * 6, y: 28 - Math.abs(runSwing) * 4 };

  const footL = isJump
    ? { x: -11, y: 48 }
    : { x: -8 + runSwing * 9, y: 55 - Math.max(0, -runSwing) * 5 };
  const footR = isJump
    ? { x: 11, y: 48 }
    : { x: 8 - runSwing * 9, y: 55 - Math.max(0, runSwing) * 5 };

  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale * scaleX * facing}, ${scale * scaleY})`}>
      {/* Ground shadow subtle */}
      {isChampion && (
        <path d="M -14 22 Q 0 12 14 22 L 22 40 L -22 40 Z" fill="#EF4444" stroke={INK} strokeWidth="2" />
      )}
      {/* Headband tail */}
      {!isChampion && (
        <path
          d={`M -13 -5 L -23 ${-10 + Math.sin(phase * 20) * 3} M -13 -3 L -22 ${-1 + Math.sin(phase * 20) * 2}`}
          stroke={ROSE_P}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      )}
      {/* Head */}
      <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke={strokeCol} strokeWidth="2.8" />
      <path d="M 0 -14 C -2 -23, 8 -23, 5 -14" fill="none" stroke={strokeCol} strokeWidth="2.4" strokeLinecap="round" />
      {!isChampion && <rect x="-13" y="-6.5" width="26" height="4.2" rx="1" fill={ROSE_P} />}

      {/* Face */}
      {isChampion ? (
        <>
          <rect x="-10" y="-4" width="8.5" height="5" rx="1.2" fill={INK} />
          <rect x="1.5" y="-4" width="8.5" height="5" rx="1.2" fill={INK} />
          <line x1="-1.5" y1="-1.5" x2="1.5" y2="-1.5" stroke={INK} strokeWidth="1.6" />
          <path d="M -5 5 Q 0 10 5 5" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        </>
      ) : isBonk ? (
        <>
          <line x1="-8" y1="-3" x2="-2" y2="-0.5" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <line x1="8" y1="-3" x2="2" y2="-0.5" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
          <circle cx="-4.2" cy="1.5" r="1.9" fill={INK} />
          <circle cx="4.2" cy="1.5" r="1.9" fill={INK} />
          <path d="M -5 8 Q 0 4.5 5 8" fill="none" stroke={RED_WARN} strokeWidth="2.2" strokeLinecap="round" />
        </>
      ) : isPanic ? (
        <>
          <circle cx="-4.5" cy="-1" r="2.7" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
          <circle cx="-4.5" cy="-1" r="1" fill={INK} />
          <circle cx="4.5" cy="-1" r="2.7" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
          <circle cx="4.5" cy="-1" r="1" fill={INK} />
          <ellipse cx="0" cy="6.5" rx="3.2" ry="4" fill="#EF4444" stroke={INK} strokeWidth="1.3" />
        </>
      ) : (
        <>
          <circle cx="-4.5" cy="0" r="1.9" fill={INK} />
          <circle cx="4.5" cy="0" r="1.9" fill={INK} />
          <path d="M -4 5.5 Q 0 9 4 5.5" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
        </>
      )}

      {/* Body & limbs */}
      <line x1="0" y1="14" x2="0" y2="38" stroke={strokeCol} strokeWidth="4" strokeLinecap="round" />
      <line x1="0" y1="21" x2={armL.x} y2={armL.y} stroke={strokeCol} strokeWidth="3.6" strokeLinecap="round" />
      <line x1="0" y1="21" x2={armR.x} y2={armR.y} stroke={strokeCol} strokeWidth="3.6" strokeLinecap="round" />
      <line x1="0" y1="38" x2={footL.x} y2={footL.y} stroke={strokeCol} strokeWidth="3.8" strokeLinecap="round" />
      <line x1="0" y1="38" x2={footR.x} y2={footR.y} stroke={strokeCol} strokeWidth="3.8" strokeLinecap="round" />
      <ellipse cx={footL.x} cy={footL.y + 1.5} rx="4.8" ry="2.8" fill={isChampion ? GOLD_SUM : ROSE_P} stroke={INK} strokeWidth="1.2" />
      <ellipse cx={footR.x} cy={footR.y + 1.5} rx="4.8" ry="2.8" fill={isChampion ? GOLD_SUM : ROSE_P} stroke={INK} strokeWidth="1.2" />

      {/* Big fist / honey-bonk mallet */}
      {isBonk && (
        <g transform={`translate(${armR.x}, ${armR.y}) rotate(${bonkHammer ? 18 : 0})`}>
          {bonkHammer ? (
            <>
              <line x1="0" y1="0" x2="0" y2="-16" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
              <rect x="-13" y="-27" width="26" height="14" rx="4" fill="#FACC15" stroke={INK} strokeWidth="2.2" />
              <rect x="-13" y="-27" width="6" height="14" rx="2" fill={RED_WARN} />
              <rect x="7" y="-27" width="6" height="14" rx="2" fill={RED_WARN} />
            </>
          ) : (
            <circle cx="3" cy="-2" r="7.5" fill="#FACC15" stroke={INK} strokeWidth="2" />
          )}
        </g>
      )}

      {/* Pink/blue chalkboard eraser */}
      {isErase && eraserTool && (
        <g transform={`translate(${armR.x + 6}, ${armR.y}) rotate(-10)`}>
          <rect x="-11" y="-7" width="22" height="13" rx="3" fill="#FDA4AF" stroke={INK} strokeWidth="2" />
          <rect x="-11" y="1" width="22" height="5" rx="1.5" fill="#3B82F6" stroke={INK} strokeWidth="1.2" />
        </g>
      )}

      {/* Carried card — un-flip horizontally so text always reads left-to-right! */}
      {carryNode && (
        <g transform={`translate(0, -16) scale(${facing}, 1)`}>{carryNode}</g>
      )}
    </g>
  );
}

// ============================================================================
// ① 동분모 분수 나눗셈: 5/8 ÷ 3/8 = 5÷3 = 5/3 = 1과 2/3
// ============================================================================
function renderSameDenomScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const sh = step === 1 ? stageShake(p, 0.25, 7) : { x: 0, y: 0 };

  // Step 0: hop between both matching 8s
  const s0Hop = seg(p, 0.08, 0.88);
  const s0X = lerp(96, 198, easeInOutQuad(s0Hop));
  const s0Y = 236 + arcY(s0Hop < 0.5 ? s0Hop * 2 : (s0Hop - 0.5) * 2, 24);

  // Step 1: sprint & BONK wrong 5/8 (stuck with denominator 8)
  const s1Run = easeOutCubic(seg(p, 0.04, 0.24));
  const s1Hit = p >= 0.25;
  const s1Fly = seg(p, 0.25, 0.62);
  const s1Recoil = seg(p, 0.25, 0.48);
  const s1JX = s1Hit ? lerp(236, 188, easeOutCubic(s1Recoil)) : lerp(74, 236, s1Run);
  const s1JY = s1Hit ? 168 + arcY(s1Recoil, 16) : 230 + arcY(s1Run, 68);
  const s1WrongX = s1Hit ? 284 + s1Fly * 150 : 284;
  const s1WrongY = s1Hit ? arcY(s1Fly, 46) + s1Fly * 110 : 0;
  const s1WrongRot = s1Hit ? s1Fly * 340 : 0;

  // Step 2: scrub both 8 denominators with eraser, then carry 5÷3 card down
  const erasePhase = seg(p, 0.06, 0.56);
  const carryPhase = seg(p, 0.56, 0.84);
  const s2JX = erasePhase < 1
    ? lerp(78, 224, easeInOutQuad(erasePhase))
    : lerp(224, 150, easeInOutQuad(carryPhase));
  const s2JY = erasePhase < 1
    ? 162 + Math.abs(Math.sin(erasePhase * Math.PI * 3)) * -8
    : 224 + arcY(carryPhase, 36);
  const erasedLeft = p >= 0.2;
  const erasedRight = p >= 0.44;
  const cardLanded = p >= 0.82;
  const s2CardSlam = slamScale(seg(p, 0.82, 0.98));

  // Step 3: carry 1과 2/3 card up & slam it!
  const s3Carry = seg(p, 0.06, 0.56);
  const s3Slam = p >= 0.56;
  const s3Back = seg(p, 0.56, 0.78);
  const s3JX = !s3Slam
    ? lerp(64, 180, easeInOutQuad(s3Carry))
    : lerp(180, 62, easeOutCubic(s3Back));
  const s3JY = !s3Slam
    ? 316 + arcY(s3Carry, 42)
    : isChampion
    ? 326 - Math.abs(Math.sin(p * 12)) * 18
    : 326 + arcY(s3Back, 28);
  const ansSlam = slamScale(seg(p, 0.56, 0.76));

  return (
    <g transform={`translate(${sh.x}, ${sh.y})`}>
      <text x="180" y="66" textAnchor="middle" className="font-game" fontSize="18" fill={isChampion ? GOLD_SUM : INK}>
        {step === 1 ? '분모 8까지 살려두면 오답!' : '분모 지우개 쓱싹! 분자÷분자!'}
      </text>

      {/* Main equation row */}
      <g transform="translate(0, 128)">
        {renderFrac(106, 0, 5, 8, {
          isChampion,
          denColor: step >= 2 && erasedLeft ? '#94A3B8' : isChampion ? '#7DD3FC' : BLUE_P,
          scale: step === 0 && s0Hop < 0.5 ? 1.08 : 1,
        })}
        <text x="156" y="10" textAnchor="middle" className="font-game" fontSize="28" fill={ROSE_P}>÷</text>
        {renderFrac(206, 0, 3, 8, {
          isChampion,
          denColor: step >= 2 && erasedRight ? '#94A3B8' : isChampion ? '#7DD3FC' : BLUE_P,
          scale: step === 0 && s0Hop >= 0.5 ? 1.08 : 1,
        })}

        {/* Matching 8 pulse indicator in step 0 */}
        {step === 0 && (
          <g opacity={0.85}>
            <circle cx={s0Hop < 0.5 ? 106 : 206} cy="16" r="15" fill="none" stroke={EMERALD_P} strokeWidth="2.8" strokeDasharray="4 3" />
            <text x="156" y="54" textAnchor="middle" className="font-game" fontSize="14" fill={EMERALD_P}>
              분모 8이 똑같네!
            </text>
          </g>
        )}

        {/* Eraser strikes + dust puffs in step 2 */}
        {step >= 2 && erasedLeft && (
          <g>
            <line x1="88" y1="22" x2="124" y2="10" stroke={RED_WARN} strokeWidth="4" strokeLinecap="round" />
            {step === 2 && renderEraserPuff(106, 18, seg(p, 0.2, 0.42))}
          </g>
        )}
        {step >= 2 && erasedRight && (
          <g>
            <line x1="188" y1="22" x2="224" y2="10" stroke={RED_WARN} strokeWidth="4" strokeLinecap="round" />
            {step === 2 && renderEraserPuff(206, 18, seg(p, 0.44, 0.66))}
          </g>
        )}

        {/* Wrong 5/8 punched flying off-screen in step 1 */}
        {step === 1 && s1Fly < 1 && (
          <g transform={`translate(${s1WrongX}, ${s1WrongY}) rotate(${s1WrongRot})`}>
            <text x="-30" y="10" textAnchor="middle" className="font-game" fontSize="24" fill={RED_WARN} opacity={s1Hit ? 0 : 1}>=</text>
            {renderFrac(10, 0, 5, 8, {
              numColor: RED_WARN,
              denColor: RED_WARN,
              scaleX: s1Hit ? 1.25 : 1,
              scaleY: s1Hit ? 0.68 : 1,
            })}
          </g>
        )}
      </g>

      {/* Impact burst + flying warning text in step 1 */}
      {step === 1 && renderImpactBurst(284, 128, seg(p, 0.25, 0.58), '빡!', GOLD_SUM, RED_WARN)}
      {step === 1 && p >= 0.48 && (
        <text x="195" y="218" textAnchor="middle" className="font-game" fontSize="16" fill={RED_WARN} opacity={blinkOn ? 1 : 0.65}>
          분모 8은 지워야 해!!
        </text>
      )}

      {/* Step 2/3 result line: 5 ÷ 3 = 5/3 */}
      {step >= 2 && (step >= 3 || cardLanded) && (
        <g transform={`translate(180, 214) scale(${step === 2 ? s2CardSlam.sx : 1}, ${step === 2 ? s2CardSlam.sy : 1})`}>
          <text x="0" y="0" textAnchor="middle" className="font-game" fontSize="27" fill={isChampion ? '#FFFFFF' : BLUE_P}>
            = 5 ÷ 3 = 5/3
          </text>
          {step === 2 && renderImpactBurst(0, -6, seg(p, 0.82, 1.0), '탁!', '#7DD3FC', BLUE_P)}
        </g>
      )}

      {/* Step 3 final answer slammed by J-man */}
      {step === 3 && s3Slam && (
        <g transform={`translate(180, 278) scale(${ansSlam.sx * 1.15}, ${ansSlam.sy * 1.15})`}>
          {renderFrac(0, 0, 2, 3, { whole: 1, isChampion, numColor: isChampion ? GOLD_SUM : EMERALD_P })}
          {renderImpactBurst(0, 0, seg(p, 0.56, 0.82), '쾅!', GOLD_SUM, EMERALD_P)}
        </g>
      )}

      {isChampion && renderChampionSparks(180, 278, p)}

      {/* Kinetic J-man */}
      {step === 0 &&
        renderJollaman({ x: s0X, y: s0Y, pose: 'jump', phase: p, facing: 1, scale: 0.9 })}
      {step === 1 &&
        renderJollaman({
          x: s1JX,
          y: s1JY,
          pose: s1Hit && p < 0.45 ? 'bonk' : p >= 0.45 ? 'panic' : 'jump',
          phase: p,
          facing: 1,
          rotate: s1Hit && p < 0.45 ? 10 : 0,
          bonkHammer: true,
          scale: 0.9,
        })}
      {step === 2 &&
        renderJollaman({
          x: s2JX,
          y: s2JY,
          pose: erasePhase < 1 ? 'erase' : cardLanded ? 'jump' : 'carry',
          phase: p,
          facing: erasePhase < 1 ? 1 : -1,
          eraserTool: erasePhase < 1,
          carryNode: erasePhase >= 1 && !cardLanded ? renderMiniCard('5÷3', { color: BLUE_P, border: BLUE_P }) : undefined,
          scale: 0.9,
        })}
      {step === 3 &&
        renderJollaman({
          x: s3JX,
          y: s3JY,
          pose: !s3Slam ? 'carry' : isChampion ? 'cheer' : 'jump',
          phase: p,
          facing: s3Slam ? 1 : 1,
          isChampion,
          carryNode: !s3Slam ? renderMiniCard('1과 2/3', { w: 66, color: EMERALD_P, border: EMERALD_P, fontSize: 13.5 }) : undefined,
          scale: 0.92,
        })}
    </g>
  );
}

// ============================================================================
// ② 통분해서 분자÷분자: 3/4 ÷ 2/5 = 15/20 ÷ 8/20 = 15/8 = 1과 7/8
// ============================================================================
function renderDiffDenomCommonScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const sh = step === 1 ? stageShake(p, 0.25, 7) : { x: 0, y: 0 };

  // Step 0: hop from 4 to 5 showing mismatch
  const s0Hop = seg(p, 0.06, 0.85);
  const s0X = lerp(96, 200, easeInOutQuad(s0Hop));
  const s0Y = 236 + arcY(s0Hop < 0.5 ? s0Hop * 2 : (s0Hop - 0.5) * 2, 26);

  // Step 1: leap and bonk wrong 3/2
  const s1Run = easeOutCubic(seg(p, 0.04, 0.24));
  const s1Hit = p >= 0.25;
  const s1Fly = seg(p, 0.25, 0.62);
  const s1Rec = seg(p, 0.25, 0.48);
  const s1JX = s1Hit ? lerp(234, 186, easeOutCubic(s1Rec)) : lerp(68, 234, s1Run);
  const s1JY = s1Hit ? 168 + arcY(s1Rec, 14) : 230 + arcY(s1Run, 66);

  // Step 2: carry 15/20 to left slot, then carry 8/20 to right slot!
  const c1 = seg(p, 0.06, 0.42);
  const c2 = seg(p, 0.44, 0.78);
  const s2JX = p < 0.44 ? lerp(32, 106, easeInOutQuad(c1)) : lerp(106, 206, easeInOutQuad(c2));
  const s2JY = p < 0.44
    ? 294 + arcY(c1, 44)
    : p < 0.78
    ? 294 + arcY(c2, 46)
    : 294;
  const slot1On = p >= 0.42;
  const slot2On = p >= 0.78;

  // Step 3: carry 1과 7/8 card into answer slot and slam Champion!
  const s3C = seg(p, 0.08, 0.54);
  const s3Slam = p >= 0.54;
  const s3Back = seg(p, 0.54, 0.76);
  const s3JX = !s3Slam ? lerp(62, 198, easeInOutQuad(s3C)) : lerp(198, 56, easeOutCubic(s3Back));
  const s3JY = !s3Slam ? 316 + arcY(s3C, 42) : isChampion ? 328 - Math.abs(Math.sin(p * 12)) * 16 : 328 + arcY(s3Back, 24);
  const ansSlam = slamScale(seg(p, 0.54, 0.76));

  return (
    <g transform={`translate(${sh.x}, ${sh.y})`}>
      <text x="180" y="66" textAnchor="middle" className="font-game" fontSize="18" fill={isChampion ? GOLD_SUM : INK}>
        {step === 1 ? '조각 다른데 그냥 나누면 오답!' : 'LCM 20 통분 카드 직접 꽂기!'}
      </text>

      <g transform="translate(0, 128)">
        {renderFrac(106, 0, 3, 4, { isChampion, denColor: step === 0 ? ORANGE_P : undefined })}
        <text x="156" y="10" textAnchor="middle" className="font-game" fontSize="28" fill={ROSE_P}>÷</text>
        {renderFrac(206, 0, 2, 5, { isChampion, denColor: step === 0 ? ORANGE_P : undefined })}

        {step === 0 && (
          <text x="156" y="52" textAnchor="middle" className="font-game" fontSize="14.5" fill={ORANGE_P}>
            분모 4 ≠ 5! 크기부터 맞추자!
          </text>
        )}

        {/* Wrong 3/2 bonked off-screen */}
        {step === 1 && s1Fly < 1 && (
          <g transform={`translate(${s1Hit ? 284 + s1Fly * 145 : 284}, ${s1Hit ? arcY(s1Fly, 44) + s1Fly * 105 : 0}) rotate(${s1Hit ? s1Fly * 320 : 0})`}>
            <text x="-30" y="10" textAnchor="middle" className="font-game" fontSize="24" fill={RED_WARN} opacity={s1Hit ? 0 : 1}>=</text>
            {renderFrac(10, 0, 3, 2, { numColor: RED_WARN, denColor: RED_WARN, scaleX: s1Hit ? 1.24 : 1, scaleY: s1Hit ? 0.68 : 1 })}
          </g>
        )}
      </g>

      {step === 1 && renderImpactBurst(284, 128, seg(p, 0.25, 0.58), '빡!', GOLD_SUM, RED_WARN)}
      {step === 1 && p >= 0.48 && (
        <text x="195" y="218" textAnchor="middle" className="font-game" fontSize="15.5" fill={RED_WARN} opacity={blinkOn ? 1 : 0.65}>
          통분 안 하고 나누기 금지!
        </text>
      )}

      {/* Step 2/3 slammed common-denominator cards */}
      {step >= 2 && (
        <g transform="translate(0, 212)">
          {(slot1On || step >= 3) && (
            <g transform={`translate(106, 0) scale(${step === 2 ? slamScale(seg(p, 0.42, 0.58)).sx : 1}, ${step === 2 ? slamScale(seg(p, 0.42, 0.58)).sy : 1})`}>
              {renderFrac(0, 0, 15, 20, { isChampion, denColor: EMERALD_P })}
              {step === 2 && renderImpactBurst(0, 0, seg(p, 0.42, 0.64), '탁!', '#A7F3D0', EMERALD_P)}
            </g>
          )}
          <text x="156" y="10" textAnchor="middle" className="font-game" fontSize="28" fill={ROSE_P}>÷</text>
          {(slot2On || step >= 3) && (
            <g transform={`translate(206, 0) scale(${step === 2 ? slamScale(seg(p, 0.78, 0.94)).sx : 1}, ${step === 2 ? slamScale(seg(p, 0.78, 0.94)).sy : 1})`}>
              {renderFrac(0, 0, 8, 20, { isChampion, denColor: EMERALD_P })}
              {step === 2 && renderImpactBurst(0, 0, seg(p, 0.78, 0.98), '탁!', '#A7F3D0', EMERALD_P)}
            </g>
          )}
          {(slot2On || step >= 3) && (
            <text x="278" y="10" textAnchor="middle" className="font-game" fontSize="22" fill={isChampion ? GOLD_SUM : INK}>= 15÷8</text>
          )}
        </g>
      )}

      {step === 3 && s3Slam && (
        <g transform={`translate(186, 286) scale(${ansSlam.sx}, ${ansSlam.sy})`}>
          <text x="-60" y="10" textAnchor="middle" className="font-game" fontSize="25" fill={isChampion ? '#FFFFFF' : BLUE_P}>
            15/8 =
          </text>
          {renderFrac(28, 0, 7, 8, { whole: 1, isChampion, numColor: isChampion ? GOLD_SUM : EMERALD_P })}
          {renderImpactBurst(26, 0, seg(p, 0.54, 0.8), '쾅!', GOLD_SUM, EMERALD_P)}
        </g>
      )}

      {isChampion && renderChampionSparks(186, 286, p)}

      {step === 0 && renderJollaman({ x: s0X, y: s0Y, pose: 'jump', phase: p, facing: 1, scale: 0.9 })}
      {step === 1 &&
        renderJollaman({
          x: s1JX,
          y: s1JY,
          pose: s1Hit && p < 0.45 ? 'bonk' : p >= 0.45 ? 'panic' : 'jump',
          phase: p,
          bonkHammer: true,
          scale: 0.9,
        })}
      {step === 2 &&
        renderJollaman({
          x: s2JX,
          y: s2JY,
          pose: p < 0.78 ? 'carry' : 'jump',
          phase: p,
          facing: 1,
          carryNode:
            p < 0.42
              ? renderMiniCard('15/20', { color: EMERALD_P, border: EMERALD_P })
              : p >= 0.44 && p < 0.78
              ? renderMiniCard('8/20', { color: EMERALD_P, border: EMERALD_P })
              : undefined,
          scale: 0.88,
        })}
      {step === 3 &&
        renderJollaman({
          x: s3JX,
          y: s3JY,
          pose: !s3Slam ? 'carry' : isChampion ? 'cheer' : 'jump',
          phase: p,
          isChampion,
          carryNode: !s3Slam ? renderMiniCard('1과 7/8', { w: 66, color: EMERALD_P, border: EMERALD_P, fontSize: 13.5 }) : undefined,
          scale: 0.9,
        })}
    </g>
  );
}

// ============================================================================
// ③ 역수 원리: ÷ 2/5 = (÷2 = ×1/2) × 5 = × 5/2
// ============================================================================
function renderWhyReciprocalScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const sh = step === 1 ? stageShake(p, 0.25, 7) : { x: 0, y: 0 };

  const s0Hop = seg(p, 0.08, 0.88);
  const s0X = lerp(128, 224, easeInOutQuad(s0Hop));
  const s0Y = 236 + arcY(s0Hop < 0.5 ? s0Hop * 2 : (s0Hop - 0.5) * 2, 22);

  // Step 1: rush up and bonk unflipped × 2/5
  const s1Run = easeOutCubic(seg(p, 0.04, 0.24));
  const s1Hit = p >= 0.25;
  const s1Fly = seg(p, 0.25, 0.62);
  const s1Rec = seg(p, 0.25, 0.48);
  const s1JX = s1Hit ? lerp(112, 74, easeOutCubic(s1Rec)) : lerp(46, 126, s1Run);
  const s1JY = s1Hit ? 202 + arcY(s1Rec, 14) : 262 + arcY(s1Run, 54);

  // Step 2: carry card ① (÷2 = ×1/2), then card ② (×5)
  const c1 = seg(p, 0.06, 0.44);
  const c2 = seg(p, 0.46, 0.82);
  const s2JX = p < 0.46 ? lerp(58, 178, easeInOutQuad(c1)) : lerp(178, 178, easeInOutQuad(c2));
  const s2JY = p < 0.46 ? 276 + arcY(c1, 46) : 316 + arcY(c2, 34);
  const line1On = p >= 0.44;
  const line2On = p >= 0.8;

  // Step 3: jump to 2/5 and physically flip it upside down into 5/2!
  const s3Reach = seg(p, 0.06, 0.28);
  const flipT = seg(p, 0.28, 0.66);
  const s3Back = seg(p, 0.66, 0.82);
  const showFlipped = flipT >= 0.5;
  const flipScaleY = showFlipped ? Math.max(0.1, (flipT - 0.5) * 2) : Math.max(0.1, 1 - flipT * 2);
  const popScale = lerp(0.95, 1.18, easeOutBack(Math.max(0, flipT - 0.45) / 0.55));
  const s3JX = p < 0.28
    ? lerp(62, 168, easeInOutQuad(s3Reach))
    : p < 0.66
    ? 168
    : lerp(168, 58, easeOutCubic(s3Back));
  const s3JY = p < 0.28
    ? 316 + arcY(s3Reach, 36)
    : p < 0.66
    ? 294 + arcY(flipT, 34)
    : isChampion
    ? 328 - Math.abs(Math.sin(p * 12)) * 18
    : 328 + arcY(s3Back, 20);

  return (
    <g transform={`translate(${sh.x}, ${sh.y})`}>
      <text x="180" y="66" textAnchor="middle" className="font-game" fontSize="18" fill={isChampion ? GOLD_SUM : INK}>
        {step === 1 ? '안 뒤집고 × 2/5 쓰면 오답!' : '왜 ÷ 2/5 = × 5/2 일까요?'}
      </text>

      <g transform="translate(180, 128)">
        <text x="-48" y="10" textAnchor="middle" className="font-game" fontSize="34" fill={ROSE_P}>÷</text>
        {renderFrac(16, 0, 2, 5, { isChampion, scale: 1.15 })}
      </g>

      {/* Wrong unflipped × 2/5 bonked away */}
      {step === 1 && s1Fly < 1 && (
        <g transform={`translate(${s1Hit ? 204 + s1Fly * 185 : 204}, ${s1Hit ? 202 + arcY(s1Fly, 48) + s1Fly * 90 : 202}) rotate(${s1Hit ? s1Fly * 360 : 0})`}>
          <text x="0" y="0" textAnchor="middle" className="font-game" fontSize="22" fill={RED_WARN}>
            = × 2/5 (안 뒤집음!)
          </text>
        </g>
      )}
      {step === 1 && renderImpactBurst(194, 198, seg(p, 0.25, 0.58), '빡!', GOLD_SUM, RED_WARN)}
      {step === 1 && p >= 0.48 && (
        <text x="180" y="256" textAnchor="middle" className="font-game" fontSize="15.5" fill={RED_WARN} opacity={blinkOn ? 1 : 0.65}>
          ÷ 뒤 분수는 꼭 물구나무!
        </text>
      )}

      {/* Step 2/3 carried cards */}
      {step >= 2 && (
        <g transform="translate(180, 200)">
          {(line1On || step >= 3) && (
            <g transform={`scale(${step === 2 ? slamScale(seg(p, 0.44, 0.6)).sx : 1}, ${step === 2 ? slamScale(seg(p, 0.44, 0.6)).sy : 1})`}>
              <text x="0" y="0" textAnchor="middle" className="font-game" fontSize="18" fill={isChampion ? '#7DD3FC' : BLUE_P}>
                ① 2칸 중 1칸 → ÷2 (= × 1/2)
              </text>
              {step === 2 && renderImpactBurst(0, -4, seg(p, 0.44, 0.64), '탁!', '#7DD3FC', BLUE_P)}
            </g>
          )}
          {(line2On || step >= 3) && (
            <g transform={`translate(0, 34) scale(${step === 2 ? slamScale(seg(p, 0.8, 0.96)).sx : 1}, ${step === 2 ? slamScale(seg(p, 0.8, 0.96)).sy : 1})`}>
              <text x="0" y="0" textAnchor="middle" className="font-game" fontSize="18" fill={isChampion ? '#34D399' : EMERALD_P}>
                ② 전체 5칸으로 → × 5
              </text>
              {step === 2 && renderImpactBurst(0, -4, seg(p, 0.8, 0.98), '탁!', '#A7F3D0', EMERALD_P)}
            </g>
          )}

          {step === 3 && (
            <g transform="translate(0, 88)">
              <text x="-56" y="10" textAnchor="middle" className="font-game" fontSize="26" fill={isChampion ? GOLD_SUM : EMERALD_P}>
                합쳐서 ×
              </text>
              <g transform={`translate(40, 0) scale(${popScale}, ${popScale * flipScaleY})`}>
                {showFlipped
                  ? renderFrac(0, 0, 5, 2, { isChampion, numColor: isChampion ? GOLD_SUM : EMERALD_P, denColor: isChampion ? '#7DD3FC' : ORANGE_P })
                  : renderFrac(0, 0, 2, 5, { isChampion, numColor: isChampion ? '#7DD3FC' : ORANGE_P, denColor: isChampion ? GOLD_SUM : EMERALD_P })}
              </g>
              {renderImpactBurst(40, 0, seg(p, 0.56, 0.82), '슝!', GOLD_SUM, EMERALD_P)}
            </g>
          )}
        </g>
      )}

      {isChampion && renderChampionSparks(220, 288, p)}

      {step === 0 && renderJollaman({ x: s0X, y: s0Y, pose: 'jump', phase: p, scale: 0.9 })}
      {step === 1 &&
        renderJollaman({
          x: s1JX,
          y: s1JY,
          pose: s1Hit && p < 0.45 ? 'bonk' : p >= 0.45 ? 'panic' : 'jump',
          phase: p,
          bonkHammer: true,
          scale: 0.9,
        })}
      {step === 2 &&
        renderJollaman({
          x: s2JX,
          y: s2JY,
          pose: p < 0.82 ? 'carry' : 'jump',
          phase: p,
          carryNode:
            p < 0.44
              ? renderMiniCard('×1/2', { color: BLUE_P, border: BLUE_P })
              : p >= 0.46 && p < 0.8
              ? renderMiniCard('× 5', { color: EMERALD_P, border: EMERALD_P })
              : undefined,
          scale: 0.88,
        })}
      {step === 3 &&
        renderJollaman({
          x: s3JX,
          y: s3JY,
          pose: p < 0.66 ? 'jump' : isChampion ? 'cheer' : 'jump',
          phase: p,
          facing: p < 0.66 ? 1 : 1,
          rotate: p >= 0.28 && p < 0.62 ? Math.sin(flipT * Math.PI) * -14 : 0,
          isChampion,
          scale: 0.9,
        })}
    </g>
  );
}

// ============================================================================
// ④ 앞 분수 뒤집기 함정: 3/4 ÷ 2/5 = 3/4 × 5/2 = 15/8 = 1과 7/8
// ============================================================================
function renderFlipFrontTrapScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const sh = step === 1 ? stageShake(p, 0.25, 8) : { x: 0, y: 0 };

  const s0Hop = seg(p, 0.08, 0.86);
  const s0X = lerp(112, 216, easeInOutQuad(s0Hop));
  const s0Y = 236 + arcY(s0Hop, 26);

  // Step 1: BONK the wrongly flipped front 4/3 flying off the LEFT!
  const s1Run = easeOutCubic(seg(p, 0.04, 0.24));
  const s1Hit = p >= 0.25;
  const s1Fly = seg(p, 0.25, 0.62);
  const s1Rec = seg(p, 0.25, 0.48);
  const s1JX = s1Hit ? lerp(152, 186, easeOutCubic(s1Rec)) : lerp(276, 152, s1Run);
  const s1JY = s1Hit ? 228 + arcY(s1Rec, 14) : 262 + arcY(s1Run, 58);

  // Step 2: lock front 3/4, then jump right & physically flip 2/5 -> 5/2!
  const lockT = seg(p, 0.06, 0.36);
  const flipGo = seg(p, 0.38, 0.56);
  const flipT = seg(p, 0.56, 0.86);
  const showFlipped = flipT >= 0.5;
  const flipSY = showFlipped ? Math.max(0.1, (flipT - 0.5) * 2) : Math.max(0.1, 1 - flipT * 2);
  const s2JX = p < 0.38 ? lerp(52, 94, easeInOutQuad(lockT)) : lerp(94, 190, easeInOutQuad(flipGo));
  const s2JY = p < 0.38 ? 294 + arcY(lockT, 22) : p < 0.56 ? 294 + arcY(flipGo, 40) : 292 + arcY(flipT, 26);

  // Step 3: carry 1과 7/8 card into right slot & slam!
  const s3C = seg(p, 0.08, 0.56);
  const s3Slam = p >= 0.56;
  const s3Back = seg(p, 0.56, 0.78);
  const s3JX = !s3Slam ? lerp(320, 282, easeInOutQuad(s3C)) : lerp(282, 58, easeOutCubic(s3Back));
  const s3JY = !s3Slam ? 316 + arcY(s3C, 40) : isChampion ? 328 - Math.abs(Math.sin(p * 12)) * 16 : 328 + arcY(s3Back, 34);
  const ansSlam = slamScale(seg(p, 0.56, 0.76));

  return (
    <g transform={`translate(${sh.x}, ${sh.y})`}>
      <text x="180" y="66" textAnchor="middle" className="font-game" fontSize="18" fill={isChampion ? GOLD_SUM : INK}>
        {step === 1 ? '앞의 3/4 뒤집으면 오답!' : '앞 3/4 고정 · 뒤 2/5만 회전!'}
      </text>

      <g transform="translate(0, 128)">
        {renderFrac(112, 0, 3, 4, { isChampion })}
        <text x="164" y="10" textAnchor="middle" className="font-game" fontSize="28" fill={ROSE_P}>÷</text>
        {renderFrac(216, 0, 2, 5, { isChampion })}
      </g>

      {/* Step 1: wrongly flipped 4/3 gets smashed off left! */}
      {step === 1 && (
        <g transform="translate(0, 218)">
          {s1Fly < 1 && (
            <g transform={`translate(${s1Hit ? 112 - s1Fly * 165 : 112}, ${s1Hit ? arcY(s1Fly, 46) + s1Fly * 95 : 0}) rotate(${s1Hit ? -s1Fly * 340 : 0})`}>
              {renderFrac(0, 0, 4, 3, { numColor: RED_WARN, denColor: RED_WARN, scaleX: s1Hit ? 1.25 : 1, scaleY: s1Hit ? 0.68 : 1 })}
            </g>
          )}
          <text x="164" y="10" textAnchor="middle" className="font-game" fontSize="28" fill={RED_WARN}>×</text>
          {renderFrac(216, 0, 5, 2, { numColor: RED_WARN, denColor: RED_WARN })}
          {renderImpactBurst(112, 0, seg(p, 0.25, 0.58), '쾅!', GOLD_SUM, RED_WARN)}
          {p >= 0.48 && (
            <text x="180" y="56" textAnchor="middle" className="font-game" fontSize="15" fill={RED_WARN} opacity={blinkOn ? 1 : 0.65}>
              앞 분수는 절대 꼼짝 마!!
            </text>
          )}
        </g>
      )}

      {/* Step 2/3 */}
      {step >= 2 && (
        <g transform="translate(0, 218)">
          {renderFrac(94, 0, 3, 4, { isChampion })}
          <text x="94" y="-34" textAnchor="middle" className="font-game" fontSize="12" fill={BLUE_P}>고정!</text>
          <text x="142" y="10" textAnchor="middle" className="font-game" fontSize="28" fill={p >= 0.56 || step >= 3 ? EMERALD_P : ROSE_P}>
            {p >= 0.56 || step >= 3 ? '×' : '÷'}
          </text>
          {renderFrac(190, 0, step >= 3 || showFlipped ? 5 : 2, step >= 3 || showFlipped ? 2 : 5, {
            isChampion,
            numColor: EMERALD_P,
            denColor: ORANGE_P,
            scaleY: step === 2 ? flipSY : 1,
          })}
          <text x="190" y="-34" textAnchor="middle" className="font-game" fontSize="12" fill={EMERALD_P}>뒤집기!</text>
          {step === 2 && renderImpactBurst(190, 0, seg(p, 0.72, 0.96), '슝!', GOLD_SUM, EMERALD_P)}

          {step === 3 && s3Slam && (
            <g transform={`translate(268, 0) scale(${ansSlam.sx}, ${ansSlam.sy})`}>
              <text x="-32" y="10" textAnchor="middle" className="font-game" fontSize="25" fill={isChampion ? GOLD_SUM : INK}>=</text>
              {renderFrac(18, 0, 7, 8, { whole: 1, isChampion, numColor: isChampion ? GOLD_SUM : EMERALD_P })}
              {renderImpactBurst(18, 0, seg(p, 0.56, 0.82), '탁!', GOLD_SUM, EMERALD_P)}
            </g>
          )}
        </g>
      )}

      {isChampion && renderChampionSparks(286, 218, p)}

      {step === 0 && renderJollaman({ x: s0X, y: s0Y, pose: 'jump', phase: p, scale: 0.9 })}
      {step === 1 &&
        renderJollaman({
          x: s1JX,
          y: s1JY,
          pose: s1Hit && p < 0.45 ? 'bonk' : p >= 0.45 ? 'panic' : 'jump',
          phase: p,
          facing: -1,
          bonkHammer: true,
          scale: 0.9,
        })}
      {step === 2 &&
        renderJollaman({
          x: s2JX,
          y: s2JY,
          pose: p < 0.38 ? 'run' : 'jump',
          phase: p,
          facing: 1,
          scale: 0.88,
        })}
      {step === 3 &&
        renderJollaman({
          x: s3JX,
          y: s3JY,
          pose: !s3Slam ? 'carry' : isChampion ? 'cheer' : 'jump',
          phase: p,
          facing: s3Slam ? 1 : -1,
          isChampion,
          carryNode: !s3Slam ? renderMiniCard('1과 7/8', { w: 66, color: EMERALD_P, border: EMERALD_P, fontSize: 13.5 }) : undefined,
          scale: 0.9,
        })}
    </g>
  );
}

// ============================================================================
// ⑤ 뒤집고 나서 약분: 3/8 ÷ 3/4 = 3/8 × 4/3 = 1/2
// ============================================================================
function renderCancelAfterFlipScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const sh = step === 1 ? stageShake(p, 0.25, 8) : { x: 0, y: 0 };

  const s0X = lerp(98, 224, easeInOutQuad(seg(p, 0.1, 0.88)));
  const s0Y = 238 + arcY(seg(p, 0.1, 0.88), 18);

  // Step 1: leap straight onto ÷ and shatter premature cancel slash!
  const s1Run = easeOutCubic(seg(p, 0.04, 0.24));
  const s1Hit = p >= 0.25;
  const s1Rec = seg(p, 0.25, 0.5);
  const s1JX = s1Hit ? lerp(164, 96, easeOutCubic(s1Rec)) : lerp(60, 164, s1Run);
  const s1JY = s1Hit ? 228 + arcY(s1Rec, 14) : 230 + arcY(s1Run, 76);

  // Step 2: flip 3/4 -> 4/3, then slash 3↔3, then slash 4↔8!
  const flipT = seg(p, 0.12, 0.42);
  const showFlipped = flipT >= 0.5;
  const flipSY = showFlipped ? Math.max(0.1, (flipT - 0.5) * 2) : Math.max(0.1, 1 - flipT * 2);
  const slash3On = p >= 0.54;
  const slash4On = p >= 0.78;
  const s2JX = p < 0.42
    ? lerp(62, 190, easeInOutQuad(seg(p, 0.04, 0.26)))
    : p < 0.66
    ? lerp(190, 94, easeInOutQuad(seg(p, 0.42, 0.66)))
    : lerp(94, 190, easeInOutQuad(seg(p, 0.66, 0.86)));
  const s2JY = p < 0.42
    ? 294 + arcY(seg(p, 0.04, 0.42), 34)
    : p < 0.66
    ? 292 + arcY(seg(p, 0.42, 0.66), 34)
    : 292 + arcY(seg(p, 0.66, 0.86), 34);

  // Step 3: carry 1/2 card into answer slot and slam!
  const s3C = seg(p, 0.08, 0.54);
  const s3Slam = p >= 0.54;
  const s3Back = seg(p, 0.54, 0.76);
  const s3JX = !s3Slam ? lerp(320, 276, easeInOutQuad(s3C)) : lerp(276, 58, easeOutCubic(s3Back));
  const s3JY = !s3Slam ? 316 + arcY(s3C, 42) : isChampion ? 328 - Math.abs(Math.sin(p * 12)) * 16 : 328 + arcY(s3Back, 34);
  const ansSlam = slamScale(seg(p, 0.54, 0.76));

  return (
    <g transform={`translate(${sh.x}, ${sh.y})`}>
      <text x="180" y="66" textAnchor="middle" className="font-game" fontSize="18" fill={isChampion ? GOLD_SUM : INK}>
        {step === 1 ? '÷ 상태에서 약분하면 오답!' : '먼저 × 뒤집기 → X자 약분!'}
      </text>

      <g transform="translate(0, 128)">
        {renderFrac(112, 0, 3, 8, { isChampion })}
        <text x="164" y="10" textAnchor="middle" className="font-game" fontSize="28" fill={ROSE_P}>÷</text>
        {renderFrac(216, 0, 3, 4, { isChampion })}
        {step === 1 && p < 0.28 && (
          <line x1="100" y1="6" x2="230" y2="-16" stroke={RED_WARN} strokeWidth="5.5" strokeLinecap="round" opacity={blinkOn ? 1 : 0.45} />
        )}
      </g>

      {step === 1 && renderImpactBurst(164, 124, seg(p, 0.25, 0.58), '빡!', GOLD_SUM, RED_WARN)}
      {step === 1 && p >= 0.46 && (
        <text x="180" y="218" textAnchor="middle" className="font-game" fontSize="15.5" fill={RED_WARN} opacity={blinkOn ? 1 : 0.65}>
          ÷ 기호 그대로 약분 절대 금지!
        </text>
      )}

      {step >= 2 && (
        <g transform="translate(0, 218)">
          {renderFrac(94, 0, 3, 8, { isChampion })}
          <text x="142" y="10" textAnchor="middle" className="font-game" fontSize="28" fill={step >= 3 || p >= 0.42 ? EMERALD_P : ROSE_P}>
            {step >= 3 || p >= 0.42 ? '×' : '÷'}
          </text>
          {renderFrac(190, 0, step >= 3 || showFlipped ? 4 : 3, step >= 3 || showFlipped ? 3 : 4, {
            isChampion,
            scaleY: step === 2 ? flipSY : 1,
          })}

          {(slash3On || step >= 3) && (
            <g>
              <line x1="83" y1="-5" x2="105" y2="-23" stroke={RED_WARN} strokeWidth="2.8" strokeLinecap="round" />
              <text x="94" y="-32" textAnchor="middle" className="font-game" fontSize="14" fill={RED_WARN}>1</text>
              <line x1="179" y1="26" x2="201" y2="8" stroke={RED_WARN} strokeWidth="2.8" strokeLinecap="round" />
              <text x="190" y="44" textAnchor="middle" className="font-game" fontSize="14" fill={RED_WARN}>1</text>
              {step === 2 && renderImpactBurst(94, -14, seg(p, 0.54, 0.74), '슥!', '#FCA5A5', RED_WARN)}
            </g>
          )}

          {(slash4On || step >= 3) && (
            <g>
              <line x1="83" y1="26" x2="105" y2="8" stroke={VIOLET_P} strokeWidth="2.8" strokeLinecap="round" />
              <text x="94" y="44" textAnchor="middle" className="font-game" fontSize="14" fill={VIOLET_P}>2</text>
              <line x1="179" y1="-5" x2="201" y2="-23" stroke={VIOLET_P} strokeWidth="2.8" strokeLinecap="round" />
              <text x="190" y="-32" textAnchor="middle" className="font-game" fontSize="14" fill={VIOLET_P}>1</text>
              {step === 2 && renderImpactBurst(190, -14, seg(p, 0.78, 0.98), '슥!', '#DDD6FE', VIOLET_P)}
            </g>
          )}

          {step === 3 && s3Slam && (
            <g transform={`translate(264, 0) scale(${ansSlam.sx}, ${ansSlam.sy})`}>
              <text x="-30" y="10" textAnchor="middle" className="font-game" fontSize="26" fill={isChampion ? GOLD_SUM : INK}>=</text>
              {renderFrac(12, 0, 1, 2, { isChampion, numColor: isChampion ? GOLD_SUM : EMERALD_P, scale: 1.15 })}
              {renderImpactBurst(12, 0, seg(p, 0.54, 0.8), '탁!', GOLD_SUM, EMERALD_P)}
            </g>
          )}
        </g>
      )}

      {isChampion && renderChampionSparks(276, 218, p)}

      {step === 0 && renderJollaman({ x: s0X, y: s0Y, pose: 'run', phase: p, scale: 0.9 })}
      {step === 1 &&
        renderJollaman({
          x: s1JX,
          y: s1JY,
          pose: s1Hit && p < 0.45 ? 'bonk' : p >= 0.45 ? 'panic' : 'jump',
          phase: p,
          bonkHammer: true,
          scale: 0.9,
        })}
      {step === 2 &&
        renderJollaman({
          x: s2JX,
          y: s2JY,
          pose: 'jump',
          phase: p,
          facing: p < 0.66 && p >= 0.42 ? -1 : 1,
          scale: 0.88,
        })}
      {step === 3 &&
        renderJollaman({
          x: s3JX,
          y: s3JY,
          pose: !s3Slam ? 'carry' : isChampion ? 'cheer' : 'jump',
          phase: p,
          facing: s3Slam ? 1 : -1,
          isChampion,
          carryNode: !s3Slam ? renderMiniCard('1/2', { w: 46, color: EMERALD_P, border: EMERALD_P }) : undefined,
          scale: 0.9,
        })}
    </g>
  );
}

// ============================================================================
// ⑥ 대분수 나눗셈 3단계: 2와 1/2 ÷ 1과 1/4 = 5/2 × 4/5 = 2
// ============================================================================
function renderMixedStepsScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const sh = step === 1 ? stageShake(p, 0.25, 8) : { x: 0, y: 0 };

  const s0Hop = seg(p, 0.08, 0.86);
  const s0X = lerp(108, 228, easeInOutQuad(s0Hop));
  const s0Y = 236 + arcY(s0Hop, 26);

  // Step 1: charge and smash the illegal split expression!
  const s1Run = easeOutCubic(seg(p, 0.04, 0.24));
  const s1Hit = p >= 0.25;
  const s1Fly = seg(p, 0.25, 0.62);
  const s1Rec = seg(p, 0.25, 0.48);
  const s1JX = s1Hit ? lerp(172, 118, easeOutCubic(s1Rec)) : lerp(58, 172, s1Run);
  const s1JY = s1Hit ? 202 + arcY(s1Rec, 14) : 254 + arcY(s1Run, 54);

  // Step 2: carry improper card ① (5/2 ÷ 5/4), then flip card ② (5/2 × 4/5)!
  const c1 = seg(p, 0.06, 0.42);
  const c2 = seg(p, 0.46, 0.82);
  const s2JX = p < 0.46 ? lerp(58, 178, easeInOutQuad(c1)) : lerp(178, 178, easeInOutQuad(c2));
  const s2JY = p < 0.46 ? 276 + arcY(c1, 46) : 312 + arcY(c2, 34);
  const row1On = p >= 0.42;
  const row2On = p >= 0.82;

  // Step 3: carry giant golden 2 card, jump & slam center stage!
  const s3C = seg(p, 0.08, 0.56);
  const s3Slam = p >= 0.56;
  const s3Back = seg(p, 0.56, 0.78);
  const s3JX = !s3Slam ? lerp(60, 180, easeInOutQuad(s3C)) : lerp(180, 56, easeOutCubic(s3Back));
  const s3JY = !s3Slam ? 320 + arcY(s3C, 42) : isChampion ? 330 - Math.abs(Math.sin(p * 12)) * 16 : 330 + arcY(s3Back, 28);
  const ansSlam = slamScale(seg(p, 0.56, 0.76));

  return (
    <g transform={`translate(${sh.x}, ${sh.y})`}>
      <text x="180" y="66" textAnchor="middle" className="font-game" fontSize="18" fill={isChampion ? GOLD_SUM : INK}>
        {step === 1 ? '대분수 따로 나누면 오답!' : '변신 → 뒤집기 → X약분!'}
      </text>

      <g transform="translate(0, 124)">
        {renderFrac(108, 0, 1, 2, { whole: 2, isChampion })}
        <text x="164" y="10" textAnchor="middle" className="font-game" fontSize="28" fill={ROSE_P}>÷</text>
        {renderFrac(228, 0, 1, 4, { whole: 1, isChampion })}
      </g>

      {step === 1 && s1Fly < 1 && (
        <g transform={`translate(${180 + (s1Hit ? s1Fly * 170 : 0)}, ${206 + (s1Hit ? arcY(s1Fly, 46) + s1Fly * 95 : 0)}) rotate(${s1Hit ? s1Fly * 320 : 0})`}>
          <text x="0" y="0" textAnchor="middle" className="font-game" fontSize="21" fill={RED_WARN}>
            (2÷1)과 (1/2÷1/4) = 2와 2?
          </text>
        </g>
      )}
      {step === 1 && renderImpactBurst(180, 200, seg(p, 0.25, 0.58), '쾅!', GOLD_SUM, RED_WARN)}
      {step === 1 && p >= 0.48 && (
        <text x="180" y="254" textAnchor="middle" className="font-game" fontSize="15" fill={RED_WARN} opacity={blinkOn ? 1 : 0.65}>
          무조건 가분수로 통째 변신!!
        </text>
      )}

      {step >= 2 && (
        <g transform="translate(180, 198)">
          {(row1On || step >= 3) && (
            <g transform={`scale(${step === 2 ? slamScale(seg(p, 0.42, 0.58)).sx : 1}, ${step === 2 ? slamScale(seg(p, 0.42, 0.58)).sy : 1})`}>
              <text x="0" y="0" textAnchor="middle" className="font-game" fontSize="20" fill={isChampion ? '#7DD3FC' : BLUE_P}>
                ① 가분수: 5/2 ÷ 5/4
              </text>
              {step === 2 && renderImpactBurst(0, -4, seg(p, 0.42, 0.64), '탁!', '#7DD3FC', BLUE_P)}
            </g>
          )}
          {(row2On || step >= 3) && (
            <g transform={`translate(0, 34) scale(${step === 2 ? slamScale(seg(p, 0.82, 0.96)).sx : 1}, ${step === 2 ? slamScale(seg(p, 0.82, 0.96)).sy : 1})`}>
              <text x="0" y="0" textAnchor="middle" className="font-game" fontSize="20" fill={isChampion ? '#FFFFFF' : ORANGE_P}>
                ② 뒤집기: 5/2 × 4/5
              </text>
              {step === 2 && renderImpactBurst(0, -4, seg(p, 0.82, 0.98), '슝!', '#FED7AA', ORANGE_P)}
            </g>
          )}

          {step === 3 && (
            <g transform="translate(0, 72)">
              <text x="0" y="0" textAnchor="middle" className="font-game" fontSize="18" fill={isChampion ? '#34D399' : EMERALD_P}>
                ③ X약분: 5↔5(1), 4↔2(2)
              </text>
              {s3Slam && (
                <g transform={`translate(0, 38) scale(${ansSlam.sx}, ${ansSlam.sy})`}>
                  <text x="0" y="0" textAnchor="middle" className="font-game" fontSize="32" fill={isChampion ? GOLD_SUM : EMERALD_P}>
                    정답 = 2!
                  </text>
                  {renderImpactBurst(0, -8, seg(p, 0.56, 0.82), '쾅!', GOLD_SUM, EMERALD_P)}
                </g>
              )}
            </g>
          )}
        </g>
      )}

      {isChampion && renderChampionSparks(180, 300, p)}

      {step === 0 && renderJollaman({ x: s0X, y: s0Y, pose: 'jump', phase: p, scale: 0.9 })}
      {step === 1 &&
        renderJollaman({
          x: s1JX,
          y: s1JY,
          pose: s1Hit && p < 0.45 ? 'bonk' : p >= 0.45 ? 'panic' : 'jump',
          phase: p,
          bonkHammer: true,
          scale: 0.9,
        })}
      {step === 2 &&
        renderJollaman({
          x: s2JX,
          y: s2JY,
          pose: p < 0.82 ? 'carry' : 'jump',
          phase: p,
          carryNode:
            p < 0.42
              ? renderMiniCard('5/2÷5/4', { w: 68, color: BLUE_P, border: BLUE_P, fontSize: 13 })
              : p >= 0.46 && p < 0.82
              ? renderMiniCard('× 4/5', { w: 54, color: ORANGE_P, border: ORANGE_P, fontSize: 13.5 })
              : undefined,
          scale: 0.88,
        })}
      {step === 3 &&
        renderJollaman({
          x: s3JX,
          y: s3JY,
          pose: !s3Slam ? 'carry' : isChampion ? 'cheer' : 'jump',
          phase: p,
          isChampion,
          carryNode: !s3Slam ? renderMiniCard('정답 2', { w: 58, color: EMERALD_P, border: EMERALD_P, fontSize: 14 }) : undefined,
          scale: 0.88,
        })}
    </g>
  );
}

// ============================================================================
// ⑦ 세 분수 혼합 한 줄 약분: 3/4 ÷ 9/8 × 3/5 = 3/4 × 8/9 × 3/5 = 2/5
// ============================================================================
function renderChainOpsScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const sh = step === 1 ? stageShake(p, 0.25, 8) : { x: 0, y: 0 };

  const s0Hop = seg(p, 0.06, 0.88);
  const s0X = lerp(88, 272, easeInOutQuad(s0Hop));
  const s0Y = 236 + arcY((s0Hop * 2) % 1, 22);

  // Step 1: leap right and smash the illegally flipped 5/3!
  const s1Run = easeOutCubic(seg(p, 0.04, 0.24));
  const s1Hit = p >= 0.25;
  const s1Fly = seg(p, 0.25, 0.62);
  const s1Rec = seg(p, 0.25, 0.48);
  const s1JX = s1Hit ? lerp(236, 178, easeOutCubic(s1Rec)) : lerp(62, 236, s1Run);
  const s1JY = s1Hit ? 204 + arcY(s1Rec, 14) : 256 + arcY(s1Run, 60);

  // Step 2: jump to middle 9/8 and flip -> 8/9, then hop right to pat × 3/5 ("그대로!")
  const flipGo = seg(p, 0.06, 0.34);
  const flipT = seg(p, 0.34, 0.66);
  const patGo = seg(p, 0.66, 0.9);
  const showFlipped = flipT >= 0.5;
  const flipSY = showFlipped ? Math.max(0.1, (flipT - 0.5) * 2) : Math.max(0.1, 1 - flipT * 2);
  const s2JX = p < 0.34
    ? lerp(58, 180, easeInOutQuad(flipGo))
    : p < 0.66
    ? 180
    : lerp(180, 272, easeInOutQuad(patGo));
  const s2JY = p < 0.34
    ? 294 + arcY(flipGo, 38)
    : p < 0.66
    ? 292 + arcY(flipT, 24)
    : 294 + arcY(patGo, 30);

  // Step 3: carry 2/5 card into center and slam Champion!
  const s3C = seg(p, 0.08, 0.56);
  const s3Slam = p >= 0.56;
  const s3Back = seg(p, 0.56, 0.78);
  const s3JX = !s3Slam ? lerp(60, 180, easeInOutQuad(s3C)) : lerp(180, 50, easeOutCubic(s3Back));
  const s3JY = !s3Slam ? 320 + arcY(s3C, 42) : isChampion ? 334 - Math.abs(Math.sin(p * 12)) * 14 : 334 + arcY(s3Back, 28);
  const ansSlam = slamScale(seg(p, 0.56, 0.76));

  return (
    <g transform={`translate(${sh.x}, ${sh.y})`}>
      <text x="180" y="64" textAnchor="middle" className="font-game" fontSize="17.5" fill={isChampion ? GOLD_SUM : INK}>
        {step === 1 ? '× 3/5까지 뒤집으면 오답!' : '÷ 뒤 9/8만 뒤집고 한 줄 약분!'}
      </text>

      <g transform="translate(0, 124)">
        {renderFrac(88, 0, 3, 4, { isChampion })}
        <text x="134" y="10" textAnchor="middle" className="font-game" fontSize="26" fill={ROSE_P}>÷</text>
        {renderFrac(180, 0, 9, 8, { isChampion })}
        <text x="226" y="10" textAnchor="middle" className="font-game" fontSize="26" fill={EMERALD_P}>×</text>
        {renderFrac(272, 0, 3, 5, { isChampion })}
      </g>

      {step === 1 && s1Fly < 1 && (
        <g transform={`translate(${180 + (s1Hit ? s1Fly * 165 : 0)}, ${208 + (s1Hit ? arcY(s1Fly, 46) + s1Fly * 95 : 0)}) rotate(${s1Hit ? s1Fly * 340 : 0})`}>
          <text x="0" y="0" textAnchor="middle" className="font-game" fontSize="21" fill={RED_WARN}>
            3/4 × 8/9 × 5/3 ??
          </text>
        </g>
      )}
      {step === 1 && renderImpactBurst(236, 204, seg(p, 0.25, 0.58), '쾅!', GOLD_SUM, RED_WARN)}
      {step === 1 && p >= 0.48 && (
        <text x="180" y="256" textAnchor="middle" className="font-game" fontSize="15" fill={RED_WARN} opacity={blinkOn ? 1 : 0.65}>
          원래 × 3/5는 그대로 둬야지!!
        </text>
      )}

      {step >= 2 && (
        <g transform="translate(0, 206)">
          {renderFrac(88, 0, 3, 4, { isChampion })}
          <text x="134" y="10" textAnchor="middle" className="font-game" fontSize="26" fill={step >= 3 || p >= 0.5 ? EMERALD_P : ROSE_P}>
            {step >= 3 || p >= 0.5 ? '×' : '÷'}
          </text>
          {renderFrac(180, 0, step >= 3 || showFlipped ? 8 : 9, step >= 3 || showFlipped ? 9 : 8, {
            isChampion,
            numColor: EMERALD_P,
            denColor: ORANGE_P,
            scaleY: step === 2 ? flipSY : 1,
          })}
          <text x="180" y="-34" textAnchor="middle" className="font-game" fontSize="11.5" fill={EMERALD_P}>뒤집기!</text>
          {step === 2 && renderImpactBurst(180, 0, seg(p, 0.54, 0.78), '슝!', GOLD_SUM, EMERALD_P)}

          <text x="226" y="10" textAnchor="middle" className="font-game" fontSize="26" fill={EMERALD_P}>×</text>
          {renderFrac(272, 0, 3, 5, { isChampion })}
          <text x="272" y="-34" textAnchor="middle" className="font-game" fontSize="11.5" fill={BLUE_P}>그대로!</text>

          {step === 3 && (
            <g transform="translate(180, 68)">
              <text x="0" y="0" textAnchor="middle" className="font-game" fontSize="18" fill={isChampion ? '#7DD3FC' : BLUE_P}>
                약분: 3×3↔9, 8↔4(2)
              </text>
              {s3Slam && (
                <g transform={`translate(0, 34) scale(${ansSlam.sx}, ${ansSlam.sy})`}>
                  <text x="0" y="0" textAnchor="middle" className="font-game" fontSize="30" fill={isChampion ? GOLD_SUM : EMERALD_P}>
                    = 2/5 올 클리어!
                  </text>
                  {renderImpactBurst(0, -8, seg(p, 0.56, 0.82), '쾅!', GOLD_SUM, EMERALD_P)}
                </g>
              )}
            </g>
          )}
        </g>
      )}

      {isChampion && renderChampionSparks(180, 300, p)}

      {step === 0 && renderJollaman({ x: s0X, y: s0Y, pose: 'jump', phase: p, scale: 0.88 })}
      {step === 1 &&
        renderJollaman({
          x: s1JX,
          y: s1JY,
          pose: s1Hit && p < 0.45 ? 'bonk' : p >= 0.45 ? 'panic' : 'jump',
          phase: p,
          bonkHammer: true,
          scale: 0.88,
        })}
      {step === 2 &&
        renderJollaman({
          x: s2JX,
          y: s2JY,
          pose: 'jump',
          phase: p,
          facing: 1,
          scale: 0.86,
        })}
      {step === 3 &&
        renderJollaman({
          x: s3JX,
          y: s3JY,
          pose: !s3Slam ? 'carry' : isChampion ? 'cheer' : 'jump',
          phase: p,
          isChampion,
          carryNode: !s3Slam ? renderMiniCard('2/5', { w: 46, color: EMERALD_P, border: EMERALD_P }) : undefined,
          scale: 0.86,
        })}
    </g>
  );
}
