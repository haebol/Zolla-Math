import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Gauge, Play, Volume2, VolumeX } from 'lucide-react';
import { cartoonAudio } from '../utils/cartoonAudioEngine';
import { ShortsCompactControlBar } from './ShortsCompactControlBar';

export type FracAdd5LessonId =
  | 'fracadd5_proper_sum_lt1'
  | 'fracadd5_no_reduce_trap'
  | 'fracadd5_mixed_add_carry'
  | 'fracadd5_proper_sub'
  | 'fracadd5_borrow_10_trap'
  | 'fracadd5_three_fractions'
  | 'fracadd5_reverse_box';

export interface FracAdd5LessonConfig {
  id: FracAdd5LessonId;
  badge: string;
  shortTag: string;
  title: string;
  problemLabel: string;
  summary: string;
}

export const FRACADD5_CURRICULUM_LESSONS: readonly FracAdd5LessonConfig[] = [
  {
    id: 'fracadd5_proper_sum_lt1',
    badge: '5-1-5 ① · 통분 덧셈',
    shortTag: '통분 → 분자 더하기',
    title: '1/2 + 1/3 = 3/6 + 2/6 = 5/6',
    problemLabel: '1/2 + 1/3 = 5/6',
    summary:
      '통분 안 하고 분모끼리 더해 2/5 쓰면 대참사! 최소공배수 6으로 통분한 뒤 3/6+2/6=5/6 완성해요.',
  },
  {
    id: 'fracadd5_no_reduce_trap',
    badge: '5-1-5 ② · 약분 깜빡 함정',
    shortTag: '마지막에 기약분수 약분!',
    title: '1/4 + 7/12 = 10/12 → 5/6',
    problemLabel: '10/12 → 5/6 약분!',
    summary:
      '10/12에서 멈추면 아까운 감점! 분모·분자를 ÷2로 약분해 기약분수 5/6까지 마무리해요.',
  },
  {
    id: 'fracadd5_mixed_add_carry',
    badge: '5-1-5 ③ · 대분수 받아올림',
    shortTag: '분수 합 ≥ 1 → 자연수 +1',
    title: '1 3/4 + 2 2/3 = 4와 5/12',
    problemLabel: '1 3/4 + 2 2/3',
    summary:
      '3과 17/12에서 멈추면 경광등! 가분수 17/12를 1과 5/12로 나눠 자연수 3에 +1 올려 4와 5/12 완성!',
  },
  {
    id: 'fracadd5_proper_sub',
    badge: '5-1-5 ④ · 이분모 뺄셈',
    shortTag: '통분 → 분자 빼기',
    title: '3/4 − 2/3 = 9/12 − 8/12 = 1/12',
    problemLabel: '3/4 − 2/3 = 1/12',
    summary:
      '분모까지 빼서 1/1 쓰면 경광등! 최소공배수 12로 통분해 분자만 9−8=1, 정답은 1/12!',
  },
  {
    id: 'fracadd5_borrow_10_trap',
    badge: '5-1-5 ⑤ · 받아내림 10 함정',
    shortTag: '10 ❌ · 분모 빌리기 ⭕',
    title: '2 1/6 − 1 5/6 = 2/6 = 1/3',
    problemLabel: '2 1/6 − 1 5/6',
    summary:
      '습관처럼 10을 빌려 11/6 만들면 대참사! 자연수 1은 6/6이므로 1+6=7/6 → 7/6−5/6=2/6=1/3!',
  },
  {
    id: 'fracadd5_three_fractions',
    badge: '5-1-5 ⑥ · 세 분수 한 방',
    shortTag: '세 분모 한 번에 통분!',
    title: '1/2 + 1/3 − 1/4 = 7/12',
    problemLabel: '1/2 + 1/3 − 1/4',
    summary:
      '앞 둘만 통분하고 두 번 일할 필요 없어요! 세 분모(2,3,4) 최소공배수 12로 6+4−3 = 7/12 한 방!',
  },
  {
    id: 'fracadd5_reverse_box',
    badge: '5-1-5 ⑦ · 잘못 계산한 식',
    shortTag: '□ 역산 → 바른 답 2스텝',
    title: '□+1/3=5/6 → □=1/2 → 1/2−1/3=1/6',
    problemLabel: '잘못 계산한 식 역산',
    summary:
      '□에서 멈추면 오답 경광등! ① 거꾸로 빼서 □=1/2 찾기 → ② 원래 식 1/2−1/3 = 1/6까지 끝!',
  },
] as const;

export function getFracAdd5LessonConfig(id: FracAdd5LessonId): FracAdd5LessonConfig {
  return FRACADD5_CURRICULUM_LESSONS.find((l) => l.id === id) ?? FRACADD5_CURRICULUM_LESSONS[0];
}

interface FracAdd5ShortsPlayerProps {
  lessonId: FracAdd5LessonId;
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
const TEAL_P = '#0D9488';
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
  if (t <= 0) return { sx: 0.72, sy: 0.72 };
  if (t < 0.35) {
    const k = t / 0.35;
    return { sx: lerp(0.8, 1.24, k), sy: lerp(0.8, 0.76, k) };
  }
  const k = easeOutBack((t - 0.35) / 0.65);
  return { sx: lerp(1.24, 1, k), sy: lerp(0.76, 1, k) };
};

export const FracAdd5ShortsPlayer: React.FC<FracAdd5ShortsPlayerProps> = ({
  lessonId,
  onClose,
  closeLabel = '목록',
  isModal = false,
  previewMode = false,
  previewPaused = false,
}) => {
  const config = getFracAdd5LessonConfig(lessonId);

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
    if (lessonId === 'fracadd5_proper_sum_lt1') {
      return [
        { step: 0, tipBar: '0단계 · 1/2 + 1/3, 분모가 달라 바로 못 더해요!' },
        { step: 1, tipBar: '1단계(경보) · 2/5?! 반 판보다 작아 오답!' },
        { step: 2, tipBar: '2단계 · 최소공배수 6 엄마옷 통분! 3/6 + 2/6!' },
        { step: 3, tipBar: '3단계 · 엄마옷 6 고정, 분자 3+2=5 → 5/6 완성!' },
      ];
    }
    if (lessonId === 'fracadd5_no_reduce_trap') {
      return [
        { step: 0, tipBar: '0단계 · 1/4 + 7/12, 계산 후 꼭 체크할 것은?' },
        { step: 1, tipBar: '1단계(경보) · 10/12에서 멈추면 약분 감점!' },
        { step: 2, tipBar: '2단계 · 공약수 2로 위·아래 똑같이 ÷2 다이어트!' },
        { step: 3, tipBar: '3단계 · 기약분수 끝판왕 5/6 완성! 1초 검사 습관!' },
      ];
    }
    if (lessonId === 'fracadd5_mixed_add_carry') {
      return [
        { step: 0, tipBar: '0단계 · 1과 3/4 + 2와 2/3, 통분하면 얼마?' },
        { step: 1, tipBar: '1단계(경보) · 3과 17/12 대두 가분수 멈춤 오답!' },
        { step: 2, tipBar: '2단계 · 17/12 = 1과 5/12! +1 점프!' },
        { step: 3, tipBar: '3단계 · (3+1)과 5/12 = 4와 5/12 클리어!' },
      ];
    }
    if (lessonId === 'fracadd5_proper_sub') {
      return [
        { step: 0, tipBar: '0단계 · 3/4 − 2/3, 분모가 다를 때 빼기는?' },
        { step: 1, tipBar: '1단계(경보) · 분모끼리 빼 1/1 쓰면 오답!' },
        { step: 2, tipBar: '2단계 · 최소공배수 12 통분! 9/12 − 8/12!' },
        { step: 3, tipBar: '3단계 · 분모 12 그대로, 분자 9−8=1 → 1/12!' },
      ];
    }
    if (lessonId === 'fracadd5_borrow_10_trap') {
      return [
        { step: 0, tipBar: '0단계 · 2와 1/6 − 1과 5/6, 받아내림 주의!' },
        { step: 1, tipBar: '1단계(경보) · 10 빌려 11/6 쓰면 오답!' },
        { step: 2, tipBar: '2단계 · 자연수 1은 6/6! 1+6 = 7/6으로 변신!' },
        { step: 3, tipBar: '3단계 · 7/6−5/6 = 2/6, 약분해 1/3 클리어!' },
      ];
    }
    if (lessonId === 'fracadd5_three_fractions') {
      return [
        { step: 0, tipBar: '0단계 · 1/2+1/3−1/4, 세 분모 통분!' },
        { step: 1, tipBar: '1단계(경보) · 분모 2+3−4=1?! 통분 누락 오답!' },
        { step: 2, tipBar: '2단계 · 최소공배수 12! 6/12+4/12−3/12!' },
        { step: 3, tipBar: '3단계 · 앞에서부터 6+4−3=7 → 7/12 클리어!' },
      ];
    }
    return [
      { step: 0, tipBar: '0단계 · 뺄 걸 잘못 더했더니 5/6! 바른 답은?' },
      { step: 1, tipBar: '1단계(경보) · □=1/2에서 멈추면 오답!' },
      { step: 2, tipBar: '2단계 · ① □ = 5/6−1/3 = 3/6 = 1/2!' },
      { step: 3, tipBar: '3단계 · ② 바른 답: 1/2−1/3 = 1/6!' },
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
          if (prog >= 0.05) fireOnce('fa5_s0_j', 'jump', 0.05);
          if (prog >= 0.44) fireOnce('fa5_s0_hint', 'pop', 0.44);
        } else if (step === 1) {
          if (prog >= 0.06) fireOnce('fa5_s1_jump', 'jump', 0.06);
          if (prog >= 0.56) fireOnce('fa5_s1_siren', 'siren', 0.56);
        } else if (step === 2) {
          if (prog >= 0.04) fireOnce('fa5_s2_j', 'jump', 0.04);
          if (prog >= 0.28) fireOnce('fa5_s2_pop', 'pop', 0.28);
          if (prog >= 0.52) fireOnce('fa5_s2_whoosh', 'whoosh', 0.52);
          if (prog >= 0.8) fireOnce('fa5_s2_ding', 'ding', 0.8);
        } else if (step === 3) {
          if (prog >= 0.05) fireOnce('fa5_s3_j', 'jump', 0.05);
          if (prog >= 0.36) fireOnce('fa5_s3_whoosh', 'whoosh', 0.36);
          if (prog >= 0.62) fireOnce('fa5_s3_ding', 'ding', 0.62);
          if (prog >= 0.78) fireOnce('fa5_s3_win', 'fanfare', 0.78);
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
                  ? 'bg-teal-600 text-white'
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
              ? 'relative w-full max-h-full aspect-[3/4] overflow-hidden bg-teal-100'
              : 'relative w-full max-w-[390px] aspect-[3/4] border-2 border-slate-900 overflow-hidden shadow-[4px_4px_0px_#141B29] bg-teal-100 cursor-pointer touch-manipulation focus:outline-none'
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
            aria-label={`${config.problemLabel} 3:4 제이맨 이분모 분수 덧뺄셈 쇼츠`}
          >
            <defs>
              <linearGradient id="fa5-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#99F6E4" />
                <stop offset="55%" stopColor="#ECFEFF" />
                <stop offset="100%" stopColor="#F0FDFA" />
              </linearGradient>
              <linearGradient id="fa5-night" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0F172A" />
                <stop offset="100%" stopColor="#134E4A" />
              </linearGradient>
            </defs>

            <rect x="0" y="0" width="360" height="480" fill={isChampion ? 'url(#fa5-night)' : 'url(#fa5-sky)'} />

            {isChampion && (
              <g opacity="0.34">
                <polygon points="180,240 0,0 75,0" fill="#115E59" />
                <polygon points="180,240 135,0 225,0" fill="#0F766E" />
                <polygon points="180,240 285,0 360,0" fill="#115E59" />
                <polygon points="180,240 360,120 360,220" fill="#134E4A" />
                <polygon points="180,240 0,120 0,220" fill="#134E4A" />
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

            <text x="16" y="26" className="font-game" fontSize="12" fill={isChampion ? GOLD_SUM : '#0F172A'}>
              {config.shortTag}
            </text>

            <text x="332" y="26" textAnchor="end" className="font-mono-num font-bold" fontSize="10.5" fill={isChampion ? '#94A3B8' : '#0F766E'}>
              haebolclass
            </text>
            <g transform="translate(343, 21) scale(0.3)">
              <circle cx="0" cy="0" r="11" fill="none" stroke={isChampion ? GOLD_SUM : '#0F766E'} strokeWidth="4" />
              <line x1="0" y1="11" x2="0" y2="28" stroke={isChampion ? GOLD_SUM : '#0F766E'} strokeWidth="4" />
              <line x1="-10" y1="18" x2="10" y2="14" stroke={isChampion ? GOLD_SUM : '#0F766E'} strokeWidth="4" />
            </g>

            {/* Hills */}
            <path d="M 0 388 Q 100 374 200 385 T 360 378 L 360 480 L 0 480 Z" fill={isChampion ? '#1E293B' : '#5EEAD4'} opacity={isChampion ? 1 : 0.45} />
            <path d="M 0 404 Q 150 394 360 402 L 360 480 L 0 480 Z" fill={isChampion ? '#0F172A' : '#14B8A6'} opacity={isChampion ? 1 : 0.28} />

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

            {lessonId === 'fracadd5_proper_sum_lt1'
              ? renderProperSumScene(step, p, isChampion, blinkOn)
              : lessonId === 'fracadd5_no_reduce_trap'
              ? renderNoReduceTrapScene(step, p, isChampion, blinkOn)
              : lessonId === 'fracadd5_mixed_add_carry'
              ? renderMixedAddCarryScene(step, p, isChampion, blinkOn)
              : lessonId === 'fracadd5_proper_sub'
              ? renderProperSubScene(step, p, isChampion, blinkOn)
              : lessonId === 'fracadd5_borrow_10_trap'
              ? renderBorrow10TrapScene(step, p, isChampion, blinkOn)
              : lessonId === 'fracadd5_three_fractions'
              ? renderThreeFractionsScene(step, p, isChampion, blinkOn)
              : renderReverseBoxScene(step, p, isChampion, blinkOn)}

            {step === 0 && renderFa5Step0HintAndBubble(lessonId, p)}
            {step === 1 && p >= 0.56 && renderFa5TrapWarnBanner(lessonId, p)}

            {/* Bottom TIP Bar */}
            <g transform="translate(12, 438)">
              <rect x="0" y="0" width="336" height="32" rx="6" fill="#0F172A" stroke="#115E59" strokeWidth="1.6" />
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
              accentColor="emerald"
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

const FRACADD5_STEP0_HINTS: Record<
  FracAdd5LessonId,
  { bubble: string; line1: string; line2: string; warn: string }
> = {
  fracadd5_proper_sum_lt1: {
    bubble: '엄마옷 통분!',
    line1: '분모 2와 3을',
    line2: '최소공배수 6으로!',
    warn: '앗! 분모끼리 더하면 안 돼!',
  },
  fracadd5_no_reduce_trap: {
    bubble: '끝판왕 체크!',
    line1: '계산 끝낸 뒤',
    line2: '÷2 다이어트 약분!',
    warn: '앗! 10/12는 끝판왕이 아냐!',
  },
  fracadd5_mixed_add_carry: {
    bubble: '올림 배달!',
    line1: '17/12 가분수를',
    line2: '자연수 +1로 올려!',
    warn: '앗! 3과 17/12에서 멈추지 마!',
  },
  fracadd5_proper_sub: {
    bubble: '엄마옷 통분!',
    line1: '분모 3과 4를',
    line2: '최소공배수 12로!',
    warn: '앗! 분모끼리 빼면 안 돼!',
  },
  fracadd5_borrow_10_trap: {
    bubble: '분모만큼 빌려!',
    line1: '자연수 1은 10이',
    line2: '아니라 6/6이야!',
    warn: '앗! 10을 빌려오면 안 돼!',
  },
  fracadd5_three_fractions: {
    bubble: '한 방에 통분!',
    line1: '2, 3, 4 최소공배수',
    line2: '12로 통일하자!',
    warn: '앗! 통분 없이 계산하면 안 돼!',
  },
  fracadd5_reverse_box: {
    bubble: '2단계 역산!',
    line1: '① □ 먼저 구하기',
    line2: '② 바르게 다시 계산!',
    warn: '앗! □에서 멈추면 안 돼!',
  },
};

function renderFa5Step0HintAndBubble(lessonId: FracAdd5LessonId, p: number) {
  const info = FRACADD5_STEP0_HINTS[lessonId];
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
          <rect x="-5" y="28" width="10" height="36" rx="2.5" fill="#92400E" stroke={INK} strokeWidth="2.2" />
          <rect x="-66" y="-28" width="132" height="58" rx="8" fill="#FEF3C7" stroke={INK} strokeWidth="2.6" />
          <rect x="-60" y="-22" width="120" height="46" rx="5" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.4" strokeDasharray="4 3" />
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

function renderFa5TrapWarnBanner(lessonId: FracAdd5LessonId, p: number) {
  const info = FRACADD5_STEP0_HINTS[lessonId];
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

function renderChampionSparks(cx: number, cy: number, p: number) {
  const pts = [
    { a: -135, r: 58, c: GOLD_SUM },
    { a: -90, r: 66, c: '#5EEAD4' },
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

type JollamanPose = 'idle' | 'run' | 'jump' | 'bonk' | 'carry' | 'panic' | 'cheer';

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
  } = opts;

  const strokeCol = isChampion ? GOLD_SUM : INK;
  const runSwing = pose === 'run' ? Math.sin(phase * 28) : 0;
  const isBonk = pose === 'bonk';
  const isCarry = pose === 'carry';
  const isPanic = pose === 'panic';
  const isCheer = pose === 'cheer' || isChampion;
  const isJump = pose === 'jump';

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
      {isChampion && (
        <path d="M -14 22 Q 0 12 14 22 L 22 40 L -22 40 Z" fill="#EF4444" stroke={INK} strokeWidth="2" />
      )}
      {!isChampion && (
        <path
          d={`M -13 -5 L -23 ${-10 + Math.sin(phase * 20) * 3} M -13 -3 L -22 ${-1 + Math.sin(phase * 20) * 2}`}
          stroke={TEAL_P}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      )}
      <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke={strokeCol} strokeWidth="2.8" />
      <path d="M 0 -14 C -2 -23, 8 -23, 5 -14" fill="none" stroke={strokeCol} strokeWidth="2.4" strokeLinecap="round" />
      {!isChampion && <rect x="-13" y="-6.5" width="26" height="4.2" rx="1" fill={TEAL_P} />}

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

      <line x1="0" y1="14" x2="0" y2="38" stroke={strokeCol} strokeWidth="4" strokeLinecap="round" />
      <line x1="0" y1="21" x2={armL.x} y2={armL.y} stroke={strokeCol} strokeWidth="3.6" strokeLinecap="round" />
      <line x1="0" y1="21" x2={armR.x} y2={armR.y} stroke={strokeCol} strokeWidth="3.6" strokeLinecap="round" />
      <line x1="0" y1="38" x2={footL.x} y2={footL.y} stroke={strokeCol} strokeWidth="3.8" strokeLinecap="round" />
      <line x1="0" y1="38" x2={footR.x} y2={footR.y} stroke={strokeCol} strokeWidth="3.8" strokeLinecap="round" />
      <ellipse cx={footL.x} cy={footL.y + 1.5} rx="4.8" ry="2.8" fill={isChampion ? GOLD_SUM : TEAL_P} stroke={INK} strokeWidth="1.2" />
      <ellipse cx={footR.x} cy={footR.y + 1.5} rx="4.8" ry="2.8" fill={isChampion ? GOLD_SUM : TEAL_P} stroke={INK} strokeWidth="1.2" />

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

      {carryNode && (
        <g transform={`translate(0, -16) scale(${facing}, 1)`}>{carryNode}</g>
      )}
    </g>
  );
}

// ============================================================================
// ① 이분모 진분수 덧셈: 1/2 + 1/3 = 3/6 + 2/6 = 5/6
// ============================================================================
function renderProperSumScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const sh = step === 1 ? stageShake(p, 0.25, 7) : { x: 0, y: 0 };

  const s0Hop = seg(p, 0.08, 0.88);
  const s0X = lerp(96, 206, easeInOutQuad(s0Hop));
  const s0Y = 236 + arcY(s0Hop < 0.5 ? s0Hop * 2 : (s0Hop - 0.5) * 2, 24);

  const s1Run = easeOutCubic(seg(p, 0.04, 0.24));
  const s1Hit = p >= 0.25;
  const s1Fly = seg(p, 0.25, 0.62);
  const s1Rec = seg(p, 0.25, 0.48);
  const s1JX = s1Hit ? lerp(236, 186, easeOutCubic(s1Rec)) : lerp(68, 236, s1Run);
  const s1JY = s1Hit ? 168 + arcY(s1Rec, 16) : 230 + arcY(s1Run, 68);

  const c1 = seg(p, 0.06, 0.42);
  const c2 = seg(p, 0.44, 0.78);
  const s2JX = p < 0.44 ? lerp(36, 106, easeInOutQuad(c1)) : lerp(106, 206, easeInOutQuad(c2));
  const s2JY = p < 0.44 ? 296 + arcY(c1, 42) : p < 0.78 ? 296 + arcY(c2, 46) : 296;
  const slot1On = p >= 0.42;
  const slot2On = p >= 0.78;

  const s3C = seg(p, 0.08, 0.54);
  const s3Slam = p >= 0.54;
  const s3Back = seg(p, 0.54, 0.76);
  const s3JX = !s3Slam ? lerp(320, 282, easeInOutQuad(s3C)) : lerp(282, 58, easeOutCubic(s3Back));
  const s3JY = !s3Slam ? 316 + arcY(s3C, 42) : isChampion ? 328 - Math.abs(Math.sin(p * 12)) * 16 : 328 + arcY(s3Back, 30);
  const ansSlam = slamScale(seg(p, 0.54, 0.76));

  return (
    <g transform={`translate(${sh.x}, ${sh.y})`}>
      <text x="180" y="66" textAnchor="middle" className="font-game" fontSize="18" fill={isChampion ? GOLD_SUM : INK}>
        {step === 1 ? '분모끼리 더해 2/5 쓰면 오답!' : '최소공배수 6 엄마옷 통분!'}
      </text>

      <g transform="translate(0, 128)">
        {renderFrac(106, 0, 1, 2, { isChampion, denColor: step === 0 ? ORANGE_P : undefined })}
        <text x="156" y="10" textAnchor="middle" className="font-game" fontSize="28" fill={EMERALD_P}>+</text>
        {renderFrac(206, 0, 1, 3, { isChampion, denColor: step === 0 ? ORANGE_P : undefined })}

        {step === 0 && (
          <text x="156" y="52" textAnchor="middle" className="font-game" fontSize="14.5" fill={ORANGE_P}>
            분모 2 ≠ 3! 크기부터 맞추자!
          </text>
        )}

        {step === 1 && s1Fly < 1 && (
          <g transform={`translate(${s1Hit ? 284 + s1Fly * 145 : 284}, ${s1Hit ? arcY(s1Fly, 44) + s1Fly * 105 : 0}) rotate(${s1Hit ? s1Fly * 340 : 0})`}>
            <text x="-30" y="10" textAnchor="middle" className="font-game" fontSize="24" fill={RED_WARN} opacity={s1Hit ? 0 : 1}>=</text>
            {renderFrac(10, 0, 2, 5, { numColor: RED_WARN, denColor: RED_WARN, scaleX: s1Hit ? 1.25 : 1, scaleY: s1Hit ? 0.68 : 1 })}
          </g>
        )}
      </g>

      {step === 1 && renderImpactBurst(284, 128, seg(p, 0.25, 0.58), '빡!', GOLD_SUM, RED_WARN)}
      {step === 1 && p >= 0.48 && (
        <text x="195" y="218" textAnchor="middle" className="font-game" fontSize="15.5" fill={RED_WARN} opacity={blinkOn ? 1 : 0.65}>
          반 판보다 작다니 말도 안 돼!!
        </text>
      )}

      {step >= 2 && (
        <g transform="translate(0, 214)">
          {(slot1On || step >= 3) && (
            <g transform={`translate(106, 0) scale(${step === 2 ? slamScale(seg(p, 0.42, 0.58)).sx : 1}, ${step === 2 ? slamScale(seg(p, 0.42, 0.58)).sy : 1})`}>
              {renderFrac(0, 0, 3, 6, { isChampion, denColor: EMERALD_P })}
              {step === 2 && renderImpactBurst(0, 0, seg(p, 0.42, 0.64), '탁!', '#A7F3D0', EMERALD_P)}
            </g>
          )}
          <text x="156" y="10" textAnchor="middle" className="font-game" fontSize="28" fill={EMERALD_P}>+</text>
          {(slot2On || step >= 3) && (
            <g transform={`translate(206, 0) scale(${step === 2 ? slamScale(seg(p, 0.78, 0.94)).sx : 1}, ${step === 2 ? slamScale(seg(p, 0.78, 0.94)).sy : 1})`}>
              {renderFrac(0, 0, 2, 6, { isChampion, denColor: EMERALD_P })}
              {step === 2 && renderImpactBurst(0, 0, seg(p, 0.78, 0.98), '탁!', '#A7F3D0', EMERALD_P)}
            </g>
          )}

          {step === 3 && s3Slam && (
            <g transform={`translate(274, 0) scale(${ansSlam.sx}, ${ansSlam.sy})`}>
              <text x="-30" y="10" textAnchor="middle" className="font-game" fontSize="26" fill={isChampion ? GOLD_SUM : INK}>=</text>
              {renderFrac(14, 0, 5, 6, { isChampion, numColor: isChampion ? GOLD_SUM : EMERALD_P, scale: 1.15 })}
              {renderImpactBurst(14, 0, seg(p, 0.54, 0.8), '쾅!', GOLD_SUM, EMERALD_P)}
            </g>
          )}
        </g>
      )}

      {/* Visual fraction bar at bottom (step 3) */}
      {step === 3 && s3Slam && (
        <g transform="translate(96, 266)">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect
              key={i}
              x={i * 28}
              y="0"
              width="27"
              height="24"
              rx="3"
              fill={i < 3 ? '#FDBA74' : i < 5 ? '#5EEAD4' : '#FFFFFF'}
              stroke={INK}
              strokeWidth="1.8"
            />
          ))}
          <text x="84" y="42" textAnchor="middle" className="font-game" fontSize="14" fill={isChampion ? GOLD_SUM : TEAL_P}>
            3칸 + 2칸 = 5/6!
          </text>
        </g>
      )}

      {isChampion && renderChampionSparks(288, 214, p)}

      {step === 0 && renderJollaman({ x: s0X, y: s0Y, pose: 'jump', phase: p, scale: 1.0 })}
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
          carryNode:
            p < 0.42
              ? renderMiniCard('3/6', { w: 46, color: EMERALD_P, border: EMERALD_P })
              : p >= 0.44 && p < 0.78
              ? renderMiniCard('2/6', { w: 46, color: EMERALD_P, border: EMERALD_P })
              : undefined,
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
          carryNode: !s3Slam ? renderMiniCard('5/6', { w: 46, color: EMERALD_P, border: EMERALD_P }) : undefined,
          scale: 0.9,
        })}
    </g>
  );
}

// ============================================================================
// ② 약분 깜빡 함정: 1/4 + 7/12 = 10/12 → 5/6
// ============================================================================
function renderNoReduceTrapScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const sh = step === 1 ? stageShake(p, 0.25, 8) : { x: 0, y: 0 };

  const s0X = lerp(96, 250, easeInOutQuad(seg(p, 0.08, 0.88)));
  const s0Y = 238 + arcY(seg(p, 0.08, 0.88), 20);

  const s1Run = easeOutCubic(seg(p, 0.04, 0.24));
  const s1Hit = p >= 0.25;
  const s1Fly = seg(p, 0.25, 0.62);
  const s1Rec = seg(p, 0.25, 0.48);
  const s1JX = s1Hit ? lerp(176, 118, easeOutCubic(s1Rec)) : lerp(60, 176, s1Run);
  const s1JY = s1Hit ? 204 + arcY(s1Rec, 14) : 254 + arcY(s1Run, 56);

  // Step 2: jump up to bonk numerator ÷2, then drop down to bonk denominator ÷2!
  const s2Up = p < 0.46;
  const s2JX = s2Up ? lerp(64, 144, easeInOutQuad(seg(p, 0.06, 0.34))) : lerp(144, 144, seg(p, 0.46, 0.8));
  const s2JY = s2Up ? 250 + arcY(seg(p, 0.06, 0.42), 48) : 292 + arcY(seg(p, 0.46, 0.78), 26);
  const topDone = p >= 0.38;
  const botDone = p >= 0.76;

  // Step 3: carry 5/6 card center-stage & slam Champion!
  const s3C = seg(p, 0.08, 0.56);
  const s3Slam = p >= 0.56;
  const s3Back = seg(p, 0.56, 0.78);
  const s3JX = !s3Slam ? lerp(62, 180, easeInOutQuad(s3C)) : lerp(180, 58, easeOutCubic(s3Back));
  const s3JY = !s3Slam ? 318 + arcY(s3C, 42) : isChampion ? 330 - Math.abs(Math.sin(p * 12)) * 16 : 330 + arcY(s3Back, 28);
  const ansSlam = slamScale(seg(p, 0.56, 0.76));

  return (
    <g transform={`translate(${sh.x}, ${sh.y})`}>
      <text x="180" y="66" textAnchor="middle" className="font-game" fontSize="18" fill={isChampion ? GOLD_SUM : INK}>
        {step === 1 ? '10/12에서 멈추면 약분 오답!' : '위·아래 똑같이 ÷2 기약분수!'}
      </text>

      <g transform="translate(0, 124)">
        {renderFrac(94, 0, 1, 4, { isChampion })}
        <text x="142" y="10" textAnchor="middle" className="font-game" fontSize="26" fill={EMERALD_P}>+</text>
        {renderFrac(190, 0, 7, 12, { isChampion })}
        <text x="238" y="10" textAnchor="middle" className="font-game" fontSize="26" fill={isChampion ? GOLD_SUM : INK}>=</text>
        {renderFrac(282, 0, 10, 12, { isChampion, numColor: RED_WARN, denColor: RED_WARN })}
      </g>

      {step === 1 && s1Fly < 1 && (
        <g transform={`translate(${180 + (s1Hit ? s1Fly * 160 : 0)}, ${206 + (s1Hit ? arcY(s1Fly, 46) + s1Fly * 95 : 0)}) rotate(${s1Hit ? s1Fly * 340 : 0})`}>
          <text x="0" y="0" textAnchor="middle" className="font-game" fontSize="24" fill={RED_WARN}>
            정답 = 10/12 끝!
          </text>
        </g>
      )}
      {step === 1 && renderImpactBurst(180, 200, seg(p, 0.25, 0.58), '쾅!', GOLD_SUM, RED_WARN)}
      {step === 1 && p >= 0.48 && (
        <text x="180" y="256" textAnchor="middle" className="font-game" fontSize="15.5" fill={RED_WARN} opacity={blinkOn ? 1 : 0.65}>
          둘 다 짝수잖아! ÷2 약분해야지!
        </text>
      )}

      {step >= 2 && (
        <g transform="translate(180, 212)">
          <text x="0" y="-14" textAnchor="middle" className="font-game" fontSize="20" fill={topDone || step >= 3 ? EMERALD_P : '#94A3B8'}>
            10 ÷ 2 = 5
          </text>
          {step === 2 && renderImpactBurst(0, -20, seg(p, 0.38, 0.58), '탁!', '#A7F3D0', EMERALD_P)}
          <line x1="-68" y1="2" x2="68" y2="2" stroke={isChampion ? '#FFFFFF' : INK} strokeWidth="3.2" strokeLinecap="round" />
          <text x="0" y="28" textAnchor="middle" className="font-game" fontSize="20" fill={botDone || step >= 3 ? BLUE_P : '#94A3B8'}>
            12 ÷ 2 = 6
          </text>
          {step === 2 && renderImpactBurst(0, 24, seg(p, 0.76, 0.96), '탁!', '#7DD3FC', BLUE_P)}
        </g>
      )}

      {step === 3 && s3Slam && (
        <g transform={`translate(180, 286) scale(${ansSlam.sx}, ${ansSlam.sy})`}>
          {renderFrac(0, 0, 5, 6, { isChampion, numColor: isChampion ? GOLD_SUM : EMERALD_P, scale: 1.18 })}
          {renderImpactBurst(0, 0, seg(p, 0.56, 0.82), '쾅!', GOLD_SUM, EMERALD_P)}
        </g>
      )}

      {isChampion && renderChampionSparks(180, 286, p)}

      {step === 0 && renderJollaman({ x: s0X, y: s0Y, pose: 'run', phase: p, scale: 1.0 })}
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
          pose: p >= 0.3 && p < 0.44 || p >= 0.68 && p < 0.82 ? 'bonk' : 'jump',
          phase: p,
          scale: 0.88,
        })}
      {step === 3 &&
        renderJollaman({
          x: s3JX,
          y: s3JY,
          pose: !s3Slam ? 'carry' : isChampion ? 'cheer' : 'jump',
          phase: p,
          isChampion,
          carryNode: !s3Slam ? renderMiniCard('5/6', { w: 46, color: EMERALD_P, border: EMERALD_P }) : undefined,
          scale: 0.9,
        })}
    </g>
  );
}

// ============================================================================
// ③ 대분수 받아올림: 1 3/4 + 2 2/3 = 3 17/12 = 4와 5/12
// ============================================================================
function renderMixedAddCarryScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const sh = step === 1 ? stageShake(p, 0.25, 8) : { x: 0, y: 0 };

  const s0Hop = seg(p, 0.08, 0.86);
  const s0X = lerp(106, 224, easeInOutQuad(s0Hop));
  const s0Y = 236 + arcY(s0Hop, 26);

  const s1Run = easeOutCubic(seg(p, 0.04, 0.24));
  const s1Hit = p >= 0.25;
  const s1Fly = seg(p, 0.25, 0.62);
  const s1Rec = seg(p, 0.25, 0.48);
  const s1JX = s1Hit ? lerp(180, 122, easeOutCubic(s1Rec)) : lerp(60, 180, s1Run);
  const s1JY = s1Hit ? 204 + arcY(s1Rec, 14) : 254 + arcY(s1Run, 56);

  // Step 2: carry "+1" card from 17/12 over to whole number 3 -> 4!
  const carryT = seg(p, 0.14, 0.68);
  const carried = p >= 0.68;
  const s2JX = lerp(226, 134, easeInOutQuad(carryT));
  const s2JY = 294 + arcY(carryT, 44);

  const s3C = seg(p, 0.08, 0.56);
  const s3Slam = p >= 0.56;
  const s3Back = seg(p, 0.56, 0.78);
  const s3JX = !s3Slam ? lerp(60, 180, easeInOutQuad(s3C)) : lerp(180, 56, easeOutCubic(s3Back));
  const s3JY = !s3Slam ? 320 + arcY(s3C, 42) : isChampion ? 330 - Math.abs(Math.sin(p * 12)) * 16 : 330 + arcY(s3Back, 28);
  const ansSlam = slamScale(seg(p, 0.56, 0.76));

  return (
    <g transform={`translate(${sh.x}, ${sh.y})`}>
      <text x="180" y="66" textAnchor="middle" className="font-game" fontSize="18" fill={isChampion ? GOLD_SUM : INK}>
        {step === 1 ? '3과 17/12 대두 멈춤 오답!' : '17/12 → 자연수 +1 배달!'}
      </text>

      <g transform="translate(0, 124)">
        {renderFrac(108, 0, 3, 4, { whole: 1, isChampion })}
        <text x="164" y="10" textAnchor="middle" className="font-game" fontSize="28" fill={EMERALD_P}>+</text>
        {renderFrac(228, 0, 2, 3, { whole: 2, isChampion })}
      </g>

      {step === 1 && s1Fly < 1 && (
        <g transform={`translate(${180 + (s1Hit ? s1Fly * 165 : 0)}, ${206 + (s1Hit ? arcY(s1Fly, 46) + s1Fly * 95 : 0)}) rotate(${s1Hit ? s1Fly * 340 : 0})`}>
          <text x="0" y="0" textAnchor="middle" className="font-game" fontSize="26" fill={RED_WARN}>
            3과 17/12 멈춤?
          </text>
        </g>
      )}
      {step === 1 && renderImpactBurst(180, 200, seg(p, 0.25, 0.58), '빡!', GOLD_SUM, RED_WARN)}
      {step === 1 && p >= 0.48 && (
        <text x="180" y="254" textAnchor="middle" className="font-game" fontSize="15.5" fill={RED_WARN} opacity={blinkOn ? 1 : 0.65}>
          분자가 크면 자연수로 올려야지!
        </text>
      )}

      {step >= 2 && (
        <g transform="translate(180, 206)">
          <text x="-38" y="8" textAnchor="middle" className="font-game" fontSize="28" fill={carried || step >= 3 ? EMERALD_P : INK}>
            {carried || step >= 3 ? '3 + 1' : '3'}
          </text>
          <text x="48" y="8" textAnchor="middle" className="font-game" fontSize="22" fill={carried || step >= 3 ? BLUE_P : ORANGE_P}>
            {carried || step >= 3 ? '과 5/12' : '과 17/12'}
          </text>
          {step === 2 && renderImpactBurst(-38, -2, seg(p, 0.68, 0.9), '탁!', GOLD_SUM, EMERALD_P)}
          <text x="0" y="38" textAnchor="middle" className="font-game" fontSize="14.5" fill={isChampion ? '#5EEAD4' : TEAL_P}>
            17/12 = 1과 5/12 (자연수 +1 점프!)
          </text>
        </g>
      )}

      {step === 3 && s3Slam && (
        <g transform={`translate(180, 290) scale(${ansSlam.sx}, ${ansSlam.sy})`}>
          {renderFrac(0, 0, 5, 12, { whole: 4, isChampion, numColor: isChampion ? GOLD_SUM : EMERALD_P, scale: 1.15 })}
          {renderImpactBurst(0, 0, seg(p, 0.56, 0.82), '쾅!', GOLD_SUM, EMERALD_P)}
        </g>
      )}

      {isChampion && renderChampionSparks(180, 290, p)}

      {step === 0 && renderJollaman({ x: s0X, y: s0Y, pose: 'jump', phase: p, scale: 1.0 })}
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
          pose: !carried ? 'carry' : 'jump',
          phase: p,
          facing: -1,
          carryNode: !carried ? renderMiniCard('+1', { w: 42, color: GOLD_SUM, bg: '#0F172A', border: GOLD_SUM, fontSize: 16 }) : undefined,
          scale: 0.88,
        })}
      {step === 3 &&
        renderJollaman({
          x: s3JX,
          y: s3JY,
          pose: !s3Slam ? 'carry' : isChampion ? 'cheer' : 'jump',
          phase: p,
          isChampion,
          carryNode: !s3Slam ? renderMiniCard('4와5/12', { w: 68, color: EMERALD_P, border: EMERALD_P, fontSize: 13 }) : undefined,
          scale: 0.9,
        })}
    </g>
  );
}

// ============================================================================
// ④ 이분모 뺄셈: 3/4 − 2/3 = 9/12 − 8/12 = 1/12
// ============================================================================
function renderProperSubScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const sh = step === 1 ? stageShake(p, 0.25, 8) : { x: 0, y: 0 };

  const s0Hop = seg(p, 0.08, 0.88);
  const s0X = lerp(106, 206, easeInOutQuad(s0Hop));
  const s0Y = 236 + arcY(s0Hop < 0.5 ? s0Hop * 2 : (s0Hop - 0.5) * 2, 24);

  const s1Run = easeOutCubic(seg(p, 0.04, 0.24));
  const s1Hit = p >= 0.25;
  const s1Fly = seg(p, 0.25, 0.62);
  const s1Rec = seg(p, 0.25, 0.48);
  const s1JX = s1Hit ? lerp(236, 186, easeOutCubic(s1Rec)) : lerp(68, 236, s1Run);
  const s1JY = s1Hit ? 168 + arcY(s1Rec, 16) : 230 + arcY(s1Run, 68);

  const c1 = seg(p, 0.06, 0.42);
  const c2 = seg(p, 0.44, 0.78);
  const s2JX = p < 0.44 ? lerp(36, 106, easeInOutQuad(c1)) : lerp(106, 206, easeInOutQuad(c2));
  const s2JY = p < 0.44 ? 296 + arcY(c1, 42) : p < 0.78 ? 296 + arcY(c2, 46) : 296;
  const slot1On = p >= 0.42;
  const slot2On = p >= 0.78;

  const s3C = seg(p, 0.08, 0.54);
  const s3Slam = p >= 0.54;
  const s3Back = seg(p, 0.54, 0.76);
  const s3JX = !s3Slam ? lerp(320, 282, easeInOutQuad(s3C)) : lerp(282, 58, easeOutCubic(s3Back));
  const s3JY = !s3Slam ? 316 + arcY(s3C, 42) : isChampion ? 328 - Math.abs(Math.sin(p * 12)) * 16 : 328 + arcY(s3Back, 30);
  const ansSlam = slamScale(seg(p, 0.54, 0.76));

  return (
    <g transform={`translate(${sh.x}, ${sh.y})`}>
      <text x="180" y="66" textAnchor="middle" className="font-game" fontSize="18" fill={isChampion ? GOLD_SUM : INK}>
        {step === 1 ? '분모끼리 빼 1/1 쓰면 오답!' : '최소공배수 12 엄마옷 통분!'}
      </text>

      <g transform="translate(0, 128)">
        {renderFrac(106, 0, 3, 4, { isChampion })}
        <text x="156" y="10" textAnchor="middle" className="font-game" fontSize="28" fill={RED_WARN}>−</text>
        {renderFrac(206, 0, 2, 3, { isChampion })}

        {step === 0 && (
          <text x="156" y="52" textAnchor="middle" className="font-game" fontSize="14.5" fill={ORANGE_P}>
            분모 4 ≠ 3! 12로 통분하자!
          </text>
        )}

        {step === 1 && s1Fly < 1 && (
          <g transform={`translate(${s1Hit ? 284 + s1Fly * 145 : 284}, ${s1Hit ? arcY(s1Fly, 44) + s1Fly * 105 : 0}) rotate(${s1Hit ? s1Fly * 340 : 0})`}>
            <text x="-30" y="10" textAnchor="middle" className="font-game" fontSize="24" fill={RED_WARN} opacity={s1Hit ? 0 : 1}>=</text>
            {renderFrac(10, 0, 1, 1, { numColor: RED_WARN, denColor: RED_WARN, scaleX: s1Hit ? 1.25 : 1, scaleY: s1Hit ? 0.68 : 1 })}
          </g>
        )}
      </g>

      {step === 1 && renderImpactBurst(284, 128, seg(p, 0.25, 0.58), '쾅!', GOLD_SUM, RED_WARN)}
      {step === 1 && p >= 0.48 && (
        <text x="195" y="218" textAnchor="middle" className="font-game" fontSize="15.5" fill={RED_WARN} opacity={blinkOn ? 1 : 0.65}>
          분모는 절대 빼면 안 돼!!
        </text>
      )}

      {step >= 2 && (
        <g transform="translate(0, 214)">
          {(slot1On || step >= 3) && (
            <g transform={`translate(106, 0) scale(${step === 2 ? slamScale(seg(p, 0.42, 0.58)).sx : 1}, ${step === 2 ? slamScale(seg(p, 0.42, 0.58)).sy : 1})`}>
              {renderFrac(0, 0, 9, 12, { isChampion, denColor: EMERALD_P })}
              {step === 2 && renderImpactBurst(0, 0, seg(p, 0.42, 0.64), '탁!', '#A7F3D0', EMERALD_P)}
            </g>
          )}
          <text x="156" y="10" textAnchor="middle" className="font-game" fontSize="28" fill={RED_WARN}>−</text>
          {(slot2On || step >= 3) && (
            <g transform={`translate(206, 0) scale(${step === 2 ? slamScale(seg(p, 0.78, 0.94)).sx : 1}, ${step === 2 ? slamScale(seg(p, 0.78, 0.94)).sy : 1})`}>
              {renderFrac(0, 0, 8, 12, { isChampion, denColor: EMERALD_P })}
              {step === 2 && renderImpactBurst(0, 0, seg(p, 0.78, 0.98), '탁!', '#A7F3D0', EMERALD_P)}
            </g>
          )}

          {step === 3 && s3Slam && (
            <g transform={`translate(274, 0) scale(${ansSlam.sx}, ${ansSlam.sy})`}>
              <text x="-30" y="10" textAnchor="middle" className="font-game" fontSize="26" fill={isChampion ? GOLD_SUM : INK}>=</text>
              {renderFrac(16, 0, 1, 12, { isChampion, numColor: isChampion ? GOLD_SUM : EMERALD_P, scale: 1.12 })}
              {renderImpactBurst(16, 0, seg(p, 0.54, 0.8), '쾅!', GOLD_SUM, EMERALD_P)}
            </g>
          )}
        </g>
      )}

      {isChampion && renderChampionSparks(290, 214, p)}

      {step === 0 && renderJollaman({ x: s0X, y: s0Y, pose: 'jump', phase: p, scale: 1.0 })}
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
          carryNode:
            p < 0.42
              ? renderMiniCard('9/12', { w: 48, color: EMERALD_P, border: EMERALD_P })
              : p >= 0.44 && p < 0.78
              ? renderMiniCard('8/12', { w: 48, color: EMERALD_P, border: EMERALD_P })
              : undefined,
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
          carryNode: !s3Slam ? renderMiniCard('1/12', { w: 48, color: EMERALD_P, border: EMERALD_P }) : undefined,
          scale: 0.9,
        })}
    </g>
  );
}

// ============================================================================
// ⑤ 받아내림 10 함정: 2 1/6 − 1 5/6 = 1 7/6 − 1 5/6 = 2/6 = 1/3
// ============================================================================
function renderBorrow10TrapScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const sh = step === 1 ? stageShake(p, 0.25, 8) : { x: 0, y: 0 };

  const s0Hop = seg(p, 0.08, 0.86);
  const s0X = lerp(108, 224, easeInOutQuad(s0Hop));
  const s0Y = 236 + arcY(s0Hop, 24);

  const s1Run = easeOutCubic(seg(p, 0.04, 0.24));
  const s1Hit = p >= 0.25;
  const s1Fly = seg(p, 0.25, 0.62);
  const s1Rec = seg(p, 0.25, 0.48);
  const s1JX = s1Hit ? lerp(218, 152, easeOutCubic(s1Rec)) : lerp(60, 218, s1Run);
  const s1JY = s1Hit ? 202 + arcY(s1Rec, 14) : 254 + arcY(s1Run, 56);

  // Step 2: carry 6/6 card from 2 over to 1/6 -> 1과 7/6!
  const bT = seg(p, 0.14, 0.68);
  const bDone = p >= 0.68;
  const s2JX = lerp(94, 212, easeInOutQuad(bT));
  const s2JY = 294 + arcY(bT, 44);

  const s3C = seg(p, 0.08, 0.56);
  const s3Slam = p >= 0.56;
  const s3Back = seg(p, 0.56, 0.78);
  const s3JX = !s3Slam ? lerp(60, 180, easeInOutQuad(s3C)) : lerp(180, 56, easeOutCubic(s3Back));
  const s3JY = !s3Slam ? 320 + arcY(s3C, 42) : isChampion ? 330 - Math.abs(Math.sin(p * 12)) * 16 : 330 + arcY(s3Back, 28);
  const ansSlam = slamScale(seg(p, 0.56, 0.76));

  return (
    <g transform={`translate(${sh.x}, ${sh.y})`}>
      <text x="180" y="66" textAnchor="middle" className="font-game" fontSize="18" fill={isChampion ? GOLD_SUM : INK}>
        {step === 1 ? '10 빌려 11/6 쓰면 오답!' : '자연수 1 = 6/6 배달하기!'}
      </text>

      <g transform="translate(0, 124)">
        {renderFrac(108, 0, 1, 6, { whole: 2, isChampion })}
        <text x="164" y="10" textAnchor="middle" className="font-game" fontSize="28" fill={RED_WARN}>−</text>
        {renderFrac(228, 0, 5, 6, { whole: 1, isChampion })}
      </g>

      {step === 1 && s1Fly < 1 && (
        <g transform={`translate(${180 + (s1Hit ? s1Fly * 165 : 0)}, ${206 + (s1Hit ? arcY(s1Fly, 46) + s1Fly * 95 : 0)}) rotate(${s1Hit ? s1Fly * 340 : 0})`}>
          <text x="0" y="0" textAnchor="middle" className="font-game" fontSize="25" fill={RED_WARN}>
            2 1/6 → 1 11/6?
          </text>
        </g>
      )}
      {step === 1 && renderImpactBurst(218, 200, seg(p, 0.25, 0.58), '쾅!', GOLD_SUM, RED_WARN)}
      {step === 1 && p >= 0.48 && (
        <text x="180" y="254" textAnchor="middle" className="font-game" fontSize="15" fill={RED_WARN} opacity={blinkOn ? 1 : 0.65}>
          10이 아니라 분모 6을 빌려야지!!
        </text>
      )}

      {step >= 2 && (
        <g transform="translate(180, 202)">
          <text x="0" y="-12" textAnchor="middle" className="font-game" fontSize="18" fill={isChampion ? '#7DD3FC' : BLUE_P}>
            2와 1/6 = 1 + (6/6 + 1/6)
          </text>
          <text x="0" y="14" textAnchor="middle" className="font-game" fontSize="20" fill={bDone || step >= 3 ? EMERALD_P : ORANGE_P}>
            {bDone || step >= 3 ? '= 1과 7/6!' : '6/6 배달 중…'}
          </text>
          {step === 2 && renderImpactBurst(0, 10, seg(p, 0.68, 0.9), '탁!', GOLD_SUM, EMERALD_P)}

          {step === 3 && (
            <g transform="translate(0, 52)">
              <text x="0" y="0" textAnchor="middle" className="font-game" fontSize="21" fill={isChampion ? '#FFFFFF' : INK}>
                1 7/6 − 1 5/6 = 2/6
              </text>
              {s3Slam && (
                <g transform={`translate(0, 36) scale(${ansSlam.sx}, ${ansSlam.sy})`}>
                  <text x="0" y="0" textAnchor="middle" className="font-game" fontSize="28" fill={isChampion ? GOLD_SUM : EMERALD_P}>
                    약분 → 1/3 정답!
                  </text>
                  {renderImpactBurst(0, -8, seg(p, 0.56, 0.82), '쾅!', GOLD_SUM, EMERALD_P)}
                </g>
              )}
            </g>
          )}
        </g>
      )}

      {isChampion && renderChampionSparks(180, 290, p)}

      {step === 0 && renderJollaman({ x: s0X, y: s0Y, pose: 'jump', phase: p, scale: 1.0 })}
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
          pose: !bDone ? 'carry' : 'jump',
          phase: p,
          carryNode: !bDone ? renderMiniCard('6/6', { w: 46, color: BLUE_P, border: BLUE_P }) : undefined,
          scale: 0.88,
        })}
      {step === 3 &&
        renderJollaman({
          x: s3JX,
          y: s3JY,
          pose: !s3Slam ? 'carry' : isChampion ? 'cheer' : 'jump',
          phase: p,
          isChampion,
          carryNode: !s3Slam ? renderMiniCard('1/3', { w: 46, color: EMERALD_P, border: EMERALD_P }) : undefined,
          scale: 0.9,
        })}
    </g>
  );
}

// ============================================================================
// ⑥ 세 분수 한 방 통분: 1/2 + 1/3 − 1/4 = 6/12 + 4/12 − 3/12 = 7/12
// ============================================================================
function renderThreeFractionsScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const sh = step === 1 ? stageShake(p, 0.25, 8) : { x: 0, y: 0 };

  const s0Hop = seg(p, 0.06, 0.88);
  const s0X = lerp(88, 272, easeInOutQuad(s0Hop));
  const s0Y = 236 + arcY((s0Hop * 2) % 1, 22);

  const s1Run = easeOutCubic(seg(p, 0.04, 0.24));
  const s1Hit = p >= 0.25;
  const s1Fly = seg(p, 0.25, 0.62);
  const s1Rec = seg(p, 0.25, 0.48);
  const s1JX = s1Hit ? lerp(218, 152, easeOutCubic(s1Rec)) : lerp(60, 218, s1Run);
  const s1JY = s1Hit ? 202 + arcY(s1Rec, 14) : 254 + arcY(s1Run, 56);

  // Step 2: 3 consecutive card deliveries -> 6/12, 4/12, 3/12!
  const slot1On = p >= 0.3;
  const slot2On = p >= 0.6;
  const slot3On = p >= 0.88;
  const s2JX = p < 0.3
    ? lerp(32, 88, easeInOutQuad(seg(p, 0.04, 0.3)))
    : p < 0.6
    ? lerp(88, 180, easeInOutQuad(seg(p, 0.3, 0.6)))
    : lerp(180, 272, easeInOutQuad(seg(p, 0.6, 0.88)));
  const s2JY = 294 + arcY(p < 0.3 ? seg(p, 0.04, 0.3) : p < 0.6 ? seg(p, 0.3, 0.6) : seg(p, 0.6, 0.88), 38);

  const s3C = seg(p, 0.08, 0.56);
  const s3Slam = p >= 0.56;
  const s3Back = seg(p, 0.56, 0.78);
  const s3JX = !s3Slam ? lerp(60, 180, easeInOutQuad(s3C)) : lerp(180, 54, easeOutCubic(s3Back));
  const s3JY = !s3Slam ? 320 + arcY(s3C, 42) : isChampion ? 332 - Math.abs(Math.sin(p * 12)) * 16 : 332 + arcY(s3Back, 28);
  const ansSlam = slamScale(seg(p, 0.56, 0.76));

  return (
    <g transform={`translate(${sh.x}, ${sh.y})`}>
      <text x="180" y="66" textAnchor="middle" className="font-game" fontSize="18" fill={isChampion ? GOLD_SUM : INK}>
        {step === 1 ? '분모 2+3−4=1 쓰면 오답!' : '세 분모(2,3,4) → 12 한 방 통분!'}
      </text>

      <g transform="translate(0, 124)">
        {renderFrac(88, 0, 1, 2, { isChampion })}
        <text x="134" y="10" textAnchor="middle" className="font-game" fontSize="26" fill={EMERALD_P}>+</text>
        {renderFrac(180, 0, 1, 3, { isChampion })}
        <text x="226" y="10" textAnchor="middle" className="font-game" fontSize="26" fill={RED_WARN}>−</text>
        {renderFrac(272, 0, 1, 4, { isChampion })}
      </g>

      {step === 1 && s1Fly < 1 && (
        <g transform={`translate(${180 + (s1Hit ? s1Fly * 165 : 0)}, ${206 + (s1Hit ? arcY(s1Fly, 46) + s1Fly * 95 : 0)}) rotate(${s1Hit ? s1Fly * 340 : 0})`}>
          <text x="0" y="0" textAnchor="middle" className="font-game" fontSize="23" fill={RED_WARN}>
            (1+1−1) / (2+3−4) = 1/1?
          </text>
        </g>
      )}
      {step === 1 && renderImpactBurst(218, 200, seg(p, 0.25, 0.58), '빡!', GOLD_SUM, RED_WARN)}
      {step === 1 && p >= 0.48 && (
        <text x="180" y="256" textAnchor="middle" className="font-game" fontSize="15.5" fill={RED_WARN} opacity={blinkOn ? 1 : 0.65}>
          세 분모 한 번에 12로 통분!!
        </text>
      )}

      {step >= 2 && (
        <g transform="translate(0, 212)">
          {(slot1On || step >= 3) && (
            <g transform={`translate(88, 0) scale(${step === 2 ? slamScale(seg(p, 0.3, 0.46)).sx : 1}, ${step === 2 ? slamScale(seg(p, 0.3, 0.46)).sy : 1})`}>
              {renderFrac(0, 0, 6, 12, { isChampion, numColor: ORANGE_P, denColor: EMERALD_P })}
              {step === 2 && renderImpactBurst(0, 0, seg(p, 0.3, 0.5), '탁!', '#A7F3D0', EMERALD_P)}
            </g>
          )}
          <text x="134" y="10" textAnchor="middle" className="font-game" fontSize="26" fill={EMERALD_P}>+</text>
          {(slot2On || step >= 3) && (
            <g transform={`translate(180, 0) scale(${step === 2 ? slamScale(seg(p, 0.6, 0.76)).sx : 1}, ${step === 2 ? slamScale(seg(p, 0.6, 0.76)).sy : 1})`}>
              {renderFrac(0, 0, 4, 12, { isChampion, numColor: ORANGE_P, denColor: EMERALD_P })}
              {step === 2 && renderImpactBurst(0, 0, seg(p, 0.6, 0.8), '탁!', '#A7F3D0', EMERALD_P)}
            </g>
          )}
          <text x="226" y="10" textAnchor="middle" className="font-game" fontSize="26" fill={RED_WARN}>−</text>
          {(slot3On || step >= 3) && (
            <g transform={`translate(272, 0) scale(${step === 2 ? slamScale(seg(p, 0.88, 1)).sx : 1}, ${step === 2 ? slamScale(seg(p, 0.88, 1)).sy : 1})`}>
              {renderFrac(0, 0, 3, 12, { isChampion, numColor: ORANGE_P, denColor: EMERALD_P })}
              {step === 2 && renderImpactBurst(0, 0, seg(p, 0.88, 1), '탁!', '#A7F3D0', EMERALD_P)}
            </g>
          )}

          {step === 3 && (
            <g transform="translate(180, 62)">
              <text x="0" y="0" textAnchor="middle" className="font-game" fontSize="21" fill={isChampion ? '#FFFFFF' : INK}>
                6 + 4 − 3 = 7
              </text>
              {s3Slam && (
                <g transform={`translate(0, 34) scale(${ansSlam.sx}, ${ansSlam.sy})`}>
                  <text x="0" y="0" textAnchor="middle" className="font-game" fontSize="28" fill={isChampion ? GOLD_SUM : EMERALD_P}>
                    → 7/12 클리어!
                  </text>
                  {renderImpactBurst(0, -8, seg(p, 0.56, 0.82), '쾅!', GOLD_SUM, EMERALD_P)}
                </g>
              )}
            </g>
          )}
        </g>
      )}

      {isChampion && renderChampionSparks(180, 300, p)}

      {step === 0 && renderJollaman({ x: s0X, y: s0Y, pose: 'jump', phase: p, scale: 0.98 })}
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
          pose: !slot3On ? 'carry' : 'jump',
          phase: p,
          carryNode:
            p < 0.3
              ? renderMiniCard('6/12', { w: 48, color: EMERALD_P, border: EMERALD_P })
              : p < 0.6
              ? renderMiniCard('4/12', { w: 48, color: EMERALD_P, border: EMERALD_P })
              : p < 0.88
              ? renderMiniCard('3/12', { w: 48, color: EMERALD_P, border: EMERALD_P })
              : undefined,
          scale: 0.86,
        })}
      {step === 3 &&
        renderJollaman({
          x: s3JX,
          y: s3JY,
          pose: !s3Slam ? 'carry' : isChampion ? 'cheer' : 'jump',
          phase: p,
          isChampion,
          carryNode: !s3Slam ? renderMiniCard('7/12', { w: 48, color: EMERALD_P, border: EMERALD_P }) : undefined,
          scale: 0.88,
        })}
    </g>
  );
}

// ============================================================================
// ⑦ 잘못 계산한 식 바로잡기: □+1/3=5/6 → □=1/2 → 1/2−1/3=1/6
// ============================================================================
function renderReverseBoxScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const sh = step === 1 ? stageShake(p, 0.25, 8) : { x: 0, y: 0 };

  const s0Hop = seg(p, 0.08, 0.86);
  const s0X = lerp(84, 268, easeInOutQuad(s0Hop));
  const s0Y = 236 + arcY(s0Hop, 26);

  const s1Run = easeOutCubic(seg(p, 0.04, 0.24));
  const s1Hit = p >= 0.25;
  const s1Fly = seg(p, 0.25, 0.62);
  const s1Rec = seg(p, 0.25, 0.48);
  const s1JX = s1Hit ? lerp(176, 118, easeOutCubic(s1Rec)) : lerp(58, 176, s1Run);
  const s1JY = s1Hit ? 202 + arcY(s1Rec, 14) : 254 + arcY(s1Run, 56);

  // Step 2: carry □ = 1/2 card into place!
  const s2C = seg(p, 0.08, 0.62);
  const s2Done = p >= 0.62;
  const s2JX = lerp(56, 180, easeInOutQuad(s2C));
  const s2JY = 286 + arcY(s2C, 42);

  // Step 3: carry 1/6 final answer card & slam Champion!
  const s3C = seg(p, 0.08, 0.56);
  const s3Slam = p >= 0.56;
  const s3Back = seg(p, 0.56, 0.78);
  const s3JX = !s3Slam ? lerp(60, 180, easeInOutQuad(s3C)) : lerp(180, 54, easeOutCubic(s3Back));
  const s3JY = !s3Slam ? 320 + arcY(s3C, 42) : isChampion ? 332 - Math.abs(Math.sin(p * 12)) * 16 : 332 + arcY(s3Back, 28);
  const ansSlam = slamScale(seg(p, 0.56, 0.76));

  return (
    <g transform={`translate(${sh.x}, ${sh.y})`}>
      <text x="180" y="64" textAnchor="middle" className="font-game" fontSize="17" fill={isChampion ? GOLD_SUM : INK}>
        {step === 1 ? '□=1/2에서 멈추면 오답!' : '잘못 계산한 식 2스텝 역산!'}
      </text>

      <g transform="translate(0, 124)">
        <rect x="64" y="-22" width="38" height="38" rx="6" fill="#FEF08A" stroke={INK} strokeWidth="2.4" />
        <text x="83" y="6" textAnchor="middle" className="font-game" fontSize="24" fill={RED_WARN}>□</text>
        <text x="128" y="8" textAnchor="middle" className="font-game" fontSize="26" fill={EMERALD_P}>+</text>
        {renderFrac(172, 0, 1, 3, { isChampion })}
        <text x="220" y="8" textAnchor="middle" className="font-game" fontSize="26" fill={isChampion ? GOLD_SUM : INK}>=</text>
        {renderFrac(268, 0, 5, 6, { isChampion })}
      </g>

      {step === 1 && s1Fly < 1 && (
        <g transform={`translate(${180 + (s1Hit ? s1Fly * 165 : 0)}, ${206 + (s1Hit ? arcY(s1Fly, 46) + s1Fly * 95 : 0)}) rotate(${s1Hit ? s1Fly * 340 : 0})`}>
          <text x="0" y="0" textAnchor="middle" className="font-game" fontSize="24" fill={RED_WARN}>
            정답 = 1/2 ??
          </text>
        </g>
      )}
      {step === 1 && renderImpactBurst(180, 200, seg(p, 0.25, 0.58), '쾅!', GOLD_SUM, RED_WARN)}
      {step === 1 && p >= 0.48 && (
        <text x="180" y="254" textAnchor="middle" className="font-game" fontSize="14.5" fill={RED_WARN} opacity={blinkOn ? 1 : 0.65}>
          원래 문제(빼기)까지 다시 계산해야지!
        </text>
      )}

      {step >= 2 && (
        <g transform="translate(180, 206)">
          {(s2Done || step >= 3) && (
            <g transform={`scale(${step === 2 ? slamScale(seg(p, 0.62, 0.8)).sx : 1}, ${step === 2 ? slamScale(seg(p, 0.62, 0.8)).sy : 1})`}>
              <text x="0" y="0" textAnchor="middle" className="font-game" fontSize="18.5" fill={isChampion ? '#7DD3FC' : BLUE_P}>
                ① □ = 5/6 − 2/6 = 3/6 = 1/2
              </text>
              {step === 2 && renderImpactBurst(0, -4, seg(p, 0.62, 0.84), '탁!', '#7DD3FC', BLUE_P)}
            </g>
          )}
          {step === 3 && (
            <g transform="translate(0, 48)">
              <text x="0" y="0" textAnchor="middle" className="font-game" fontSize="16" fill={isChampion ? '#FFFFFF' : INK}>
                ② 바른 식: 1/2 − 1/3 = 3/6 − 2/6
              </text>
              {s3Slam && (
                <g transform={`translate(0, 38) scale(${ansSlam.sx}, ${ansSlam.sy})`}>
                  <text x="0" y="0" textAnchor="middle" className="font-game" fontSize="30" fill={isChampion ? GOLD_SUM : EMERALD_P}>
                    = 1/6 정답!
                  </text>
                  {renderImpactBurst(0, -8, seg(p, 0.56, 0.82), '쾅!', GOLD_SUM, EMERALD_P)}
                </g>
              )}
            </g>
          )}
        </g>
      )}

      {isChampion && renderChampionSparks(180, 290, p)}

      {step === 0 && renderJollaman({ x: s0X, y: s0Y, pose: 'jump', phase: p, scale: 1.0 })}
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
          pose: !s2Done ? 'carry' : 'jump',
          phase: p,
          carryNode: !s2Done ? renderMiniCard('□=1/2', { w: 58, color: BLUE_P, border: BLUE_P, fontSize: 13.5 }) : undefined,
          scale: 0.88,
        })}
      {step === 3 &&
        renderJollaman({
          x: s3JX,
          y: s3JY,
          pose: !s3Slam ? 'carry' : isChampion ? 'cheer' : 'jump',
          phase: p,
          isChampion,
          carryNode: !s3Slam ? renderMiniCard('1/6', { w: 46, color: EMERALD_P, border: EMERALD_P }) : undefined,
          scale: 0.88,
        })}
    </g>
  );
}
