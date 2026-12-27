import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Gauge, Play, Volume2, VolumeX } from 'lucide-react';
import { cartoonAudio } from '../utils/cartoonAudioEngine';
import { ShortsCompactControlBar } from './ShortsCompactControlBar';

export type FracAdd4LessonId =
  | 'fracadd4_proper_add'
  | 'fracadd4_proper_carry'
  | 'fracadd4_mixed_add'
  | 'fracadd4_whole_sub'
  | 'fracadd4_mixed_borrow'
  | 'fracadd4_mixed_sub_improper'
  | 'fracadd4_compare_blank';

export interface FracAdd4LessonConfig {
  id: FracAdd4LessonId;
  badge: string;
  shortTag: string;
  title: string;
  problemLabel: string;
  summary: string;
}

export const FRAC_ADD4_CURRICULUM_LESSONS: readonly FracAdd4LessonConfig[] = [
  {
    id: 'fracadd4_proper_add',
    badge: '4-2-1 ① · 진분수의 덧셈',
    shortTag: '진분수 덧셈 (분모 고정)',
    title: '2/5 + 1/5 = 3/5 (분모는 그대로!)',
    problemLabel: '2/5 + 1/5 = 3/5',
    summary:
      '분모까지 더해 3/10 쓰면 피자 조각이 반토막 경광등! 분모 5는 이름표로 두고 분자 2+1=3만 더해요.',
  },
  {
    id: 'fracadd4_proper_carry',
    badge: '4-2-1 ② · 합이 1 넘는 덧셈',
    shortTag: '합이 1 넘는 덧셈 (올림)',
    title: '3/4 + 2/4 = 5/4 = 1과 1/4',
    problemLabel: '3/4 + 2/4 = 1 1/4',
    summary:
      '5/4 대두 가분수로 멈추면 경광등! 4/4를 1판으로 합체해 자연수 자리로 올리고 남은 1/4을 붙여요.',
  },
  {
    id: 'fracadd4_mixed_add',
    badge: '4-2-1 ③ · 대분수의 덧셈 2가지',
    shortTag: '대분수 덧셈 2가지 방법',
    title: '1과 3/5 + 2와 4/5 = 4와 2/5',
    problemLabel: '1 3/5 + 2 4/5 = 4 2/5',
    summary:
      '3과 7/5에서 멈추면 경광등! ① 따로 더해 받아올림, ② 둘 다 가분수로 바꿔 더하기 두 방법을 한 번에 익혀요.',
  },
  {
    id: 'fracadd4_whole_sub',
    badge: '4-2-1 ④ · 자연수 − 진분수',
    shortTag: '자연수 − 진분수 (1 쪼개기)',
    title: '3 − 1/4 = 2와 3/4 (1만 4/4 변신!)',
    problemLabel: '3 − 1/4 = 2 3/4',
    summary:
      '3과 1/4이나 3/4 쓰면 경광등! 3에서 1만 쪼개 4/4로 바꾸고 남은 자연수 2를 꼭 챙겨 2와 3/4를 만들어요.',
  },
  {
    id: 'fracadd4_mixed_borrow',
    badge: '4-2-1 ⑤ · 대분수 받아내림 뺄셈',
    shortTag: '대분수 뺄셈 (받아내림)',
    title: '3과 1/4 − 1과 3/4 = 1과 2/4',
    problemLabel: '3 1/4 − 1 3/4 = 1 2/4',
    summary:
      '거꾸로 3−1=2 빼면 경광등! 자연수 3을 2로 줄이고 빌려온 4/4를 분자 1에 더해 2와 5/4로 만든 뒤 빼요.',
  },
  {
    id: 'fracadd4_mixed_sub_improper',
    badge: '4-2-1 ⑥ · 가분수로 한 방 뺄셈',
    shortTag: '대분수 뺄셈 (가분수 변신)',
    title: '13/4 − 7/4 = 6/4 = 1과 2/4',
    problemLabel: '13/4 − 7/4 = 1 2/4',
    summary:
      '분자 +1을 빼먹고 12/4 쓰면 경광등! 곱하고 더해(3×4+1=13) 가분수로 바꾼 뒤 실수 없이 분자끼리 빼요.',
  },
  {
    id: 'fracadd4_compare_blank',
    badge: '4-2-1 ⑦ · 거꾸로 빈칸 □ 추리',
    shortTag: '빈칸 □ 거꾸로 뺄셈',
    title: '1과 2/5 + □ = 3과 1/5 → □ = 1과 4/5',
    problemLabel: '1 2/5 + □ = 3 1/5',
    summary:
      '더하기 빈칸 □에 둘을 또 더하면 경광등! 거꾸로 받아내림 뺄셈(2와 6/5 − 1과 2/5)으로 1과 4/5를 찾아요.',
  },
] as const;

export function getFracAdd4LessonConfig(id: FracAdd4LessonId): FracAdd4LessonConfig {
  return FRAC_ADD4_CURRICULUM_LESSONS.find((l) => l.id === id) ?? FRAC_ADD4_CURRICULUM_LESSONS[0];
}

interface FracAdd4ShortsPlayerProps {
  lessonId: FracAdd4LessonId;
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

export const FracAdd4ShortsPlayer: React.FC<FracAdd4ShortsPlayerProps> = ({
  lessonId,
  onClose,
  closeLabel = '목록',
  isModal = false,
  previewMode = false,
  previewPaused = false,
}) => {
  const config = getFracAdd4LessonConfig(lessonId);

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
    if (lessonId === 'fracadd4_proper_add') {
      return [
        { step: 0, tipBar: '0단계 · 2/5+1/5 는 얼마? 막대로 봐요!' },
        { step: 1, tipBar: '1단계(경보) · 분모 더해 3/10 쓰면 오답!' },
        { step: 2, tipBar: '2단계 · 분모 5 고정! 분자 2+1 합체!' },
        { step: 3, tipBar: '3단계 · 분모 그대로, 분자만 2+1=3 → 3/5!' },
      ];
    }
    if (lessonId === 'fracadd4_proper_carry') {
      return [
        { step: 0, tipBar: '0단계 · 3/4 + 2/4 를 더하면 1을 넘을까요?' },
        { step: 1, tipBar: '1단계(경보) · 5/4 가분수로 멈추면 오답!' },
        { step: 2, tipBar: '2단계 · 4/4를 1판으로 합체! 자연수 1로 점프 이동!' },
        { step: 3, tipBar: '3단계 · 3/4+2/4 = 5/4 = 1과 1/4 완성!' },
      ];
    }
    if (lessonId === 'fracadd4_mixed_add') {
      return [
        { step: 0, tipBar: '0단계 · 1과3/5 + 2와4/5, 두 가지 풀이!' },
        { step: 1, tipBar: '1단계(경보) · 3과7/5?! 올림 누락 오답!' },
        { step: 2, tipBar: '2단계 · ① 3 + 7/5 = 4와 2/5 완성!' },
        { step: 3, tipBar: '3단계 · ② 가분수! 8/5+14/5=22/5=4와2/5!' },
      ];
    }
    if (lessonId === 'fracadd4_whole_sub') {
      return [
        { step: 0, tipBar: '0단계 · 자연수 3에서 1/4을 어떻게 뺄까요?' },
        { step: 1, tipBar: '1단계(경보) · 3/4?! 남은 2 까먹으면 오답!' },
        { step: 2, tipBar: '2단계 · 1만 쪼개 4/4! 3 = 2와 4/4!' },
        { step: 3, tipBar: '3단계 · 2와 4/4 − 1/4 = 2와 3/4 완성!' },
      ];
    }
    if (lessonId === 'fracadd4_mixed_borrow') {
      return [
        { step: 0, tipBar: '0단계 · 3과 1/4 − 1과 3/4, 받아내림!' },
        { step: 1, tipBar: '1단계(경보) · 거꾸로 3−1=2 쓰면 오답!' },
        { step: 2, tipBar: '2단계 · 3→2 줄이고 4/4 더해 2와 5/4!' },
        { step: 3, tipBar: '3단계 · (2−1)과(5/4−3/4) = 1과 2/4!' },
      ];
    }
    if (lessonId === 'fracadd4_mixed_sub_improper') {
      return [
        { step: 0, tipBar: '0단계 · 받아내림 없이 가분수로 한 방에 빼 볼까요?' },
        { step: 1, tipBar: '1단계(경보) · 3×4+1에서 +1 빠뜨리면 오답!' },
        { step: 2, tipBar: '2단계 · 3과1/4=13/4, 1과3/4=7/4 변신!' },
        { step: 3, tipBar: '3단계 · 13/4−7/4 = 6/4 = 1과 2/4!' },
      ];
    }
    return [
      { step: 0, tipBar: '0단계 · 1과 2/5 + □ = 3과 1/5, 숨은 □는?' },
      { step: 1, tipBar: '1단계(경보) · 빈칸 □인데 둘을 또 더하면 오답!' },
      { step: 2, tipBar: '2단계 · 3과 1/5 → 2와 6/5로 받아내림!' },
      { step: 3, tipBar: '3단계 · 2와 6/5 − 1과 2/5 = 1과 4/5!' },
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
      ? 220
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
          if (prog >= 0.05) fireOnce('fa4_s0_jump', 'jump', 0.05);
          if (prog >= 0.44) fireOnce('fa4_s0_hint', 'pop', 0.44);
        } else if (step === 1) {
          if (prog >= 0.06) fireOnce('fa4_s1_jump', 'jump', 0.06);
          if (prog >= 0.56) fireOnce('fa4_s1_siren', 'siren', 0.56);
        } else if (step === 2) {
          if (prog >= 0.04) fireOnce('fa4_s2_j', 'jump', 0.04);
          if (prog >= 0.28) fireOnce('fa4_s2_pop', 'pop', 0.28);
          if (prog >= 0.52) fireOnce('fa4_s2_whoosh', 'whoosh', 0.52);
          if (prog >= 0.8) fireOnce('fa4_s2_ding', 'ding', 0.8);
        } else if (step === 3) {
          if (prog >= 0.05) fireOnce('fa4_s3_j', 'jump', 0.05);
          if (prog >= 0.36) fireOnce('fa4_s3_whoosh', 'whoosh', 0.36);
          if (prog >= 0.62) fireOnce('fa4_s3_ding', 'ding', 0.62);
          if (prog >= 0.78) fireOnce('fa4_s3_win', 'fanfare', 0.78);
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
                  ? 'bg-emerald-600 text-white'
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
            aria-label={`${config.problemLabel} 3:4 제이맨 분수 덧뺄셈 쇼츠`}
          >
            <defs>
              <linearGradient id="fa4-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="72%" stopColor="#BAE6FD" />
                <stop offset="100%" stopColor="#E0F2FE" />
              </linearGradient>
              <linearGradient id="fa4-night" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0F172A" />
                <stop offset="100%" stopColor="#1E293B" />
              </linearGradient>
            </defs>

            <rect x="0" y="0" width="360" height="480" fill={isChampion ? 'url(#fa4-night)' : 'url(#fa4-sky)'} />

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

            <text x="16" y="26" className="font-game" fontSize="12" fill={isChampion ? GOLD_SUM : '#0F172A'}>
              {config.shortTag}
            </text>

            <text x="332" y="26" textAnchor="end" className="font-mono-num font-bold" fontSize="10.5" fill={isChampion ? '#94A3B8' : '#0369A1'}>
              haebolclass
            </text>
            <g transform="translate(343, 21) scale(0.3)">
              <circle cx="0" cy="0" r="11" fill="none" stroke={isChampion ? GOLD_SUM : '#0369A1'} strokeWidth="4" />
              <line x1="0" y1="11" x2="0" y2="28" stroke={isChampion ? GOLD_SUM : '#0369A1'} strokeWidth="4" />
              <line x1="-10" y1="18" x2="10" y2="14" stroke={isChampion ? GOLD_SUM : '#0369A1'} strokeWidth="4" />
            </g>

            {/* Hills */}
            <path d="M 0 388 Q 100 374 200 385 T 360 378 L 360 480 L 0 480 Z" fill={isChampion ? '#1E293B' : '#4ADE80'} />
            <path d="M 0 404 Q 150 394 360 402 L 360 480 L 0 480 Z" fill={isChampion ? '#0F172A' : '#22C55E'} />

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

            {lessonId === 'fracadd4_proper_add'
              ? renderProperAddScene(step, p, isChampion, blinkOn)
              : lessonId === 'fracadd4_proper_carry'
              ? renderProperCarryScene(step, p, isChampion, blinkOn)
              : lessonId === 'fracadd4_mixed_add'
              ? renderMixedAddScene(step, p, isChampion, blinkOn)
              : lessonId === 'fracadd4_whole_sub'
              ? renderWholeSubScene(step, p, isChampion, blinkOn)
              : lessonId === 'fracadd4_mixed_borrow'
              ? renderMixedBorrowScene(step, p, isChampion, blinkOn)
              : lessonId === 'fracadd4_mixed_sub_improper'
              ? renderMixedSubImproperScene(step, p, isChampion, blinkOn)
              : renderCompareBlankScene(step, p, isChampion, blinkOn)}

            {step === 0 && renderFa4Step0HintAndBubble(lessonId, p)}
            {step === 1 && p >= 0.56 && renderFa4TrapWarnBanner(lessonId, p)}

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
    numColor?: string;
    denColor?: string;
    wholeColor?: string;
    barColor?: string;
    isChampion?: boolean;
  }
) {
  const s = opts?.scale ?? 1;
  const isChamp = opts?.isChampion ?? false;
  const numCol = opts?.numColor ?? (isChamp ? GOLD_SUM : ORANGE_P);
  const denCol = opts?.denColor ?? (isChamp ? '#7DD3FC' : BLUE_P);
  const barCol = opts?.barColor ?? (isChamp ? '#FFFFFF' : INK);
  const wholeCol = opts?.wholeColor ?? (isChamp ? GOLD_SUM : INK);
  const hasWhole = opts?.whole !== undefined;

  return (
    <g transform={`translate(${cx}, ${cy}) scale(${s})`}>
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

const FRACADD4_STEP0_HINTS: Record<
  FracAdd4LessonId,
  { bubble: string; line1: string; line2: string; warn: string }
> = {
  fracadd4_proper_add: {
    bubble: '분모는 그대로!',
    line1: '분모 5 고정',
    line2: '분자 2 + 1 = 3!',
    warn: '앗! 분모끼리 더하면 안 돼!',
  },
  fracadd4_proper_carry: {
    bubble: '1이 넘었어!',
    line1: '5/4 가분수를',
    line2: '1과 1/4로 변신!',
    warn: '앗! 5/4에서 멈추면 안 돼!',
  },
  fracadd4_mixed_add: {
    bubble: '받아올림 확인!',
    line1: '7/5 → 1과 2/5',
    line2: '자연수에 +1 합체!',
    warn: '앗! 받아올림 1을 빼먹지 마!',
  },
  fracadd4_whole_sub: {
    bubble: '1을 빌려와!',
    line1: '3 = 2와 4/4',
    line2: '자연수 2 잊지 마!',
    warn: '앗! 남은 자연수 2를 놓쳤어!',
  },
  fracadd4_mixed_borrow: {
    bubble: '앞이 작아!',
    line1: '자연수 1 = 5/5',
    line2: '빌려 6/5로 변신!',
    warn: '앗! 빌림 없이 빼면 안 돼!',
  },
  fracadd4_mixed_sub_improper: {
    bubble: '가분수로 변신!',
    line1: '3과 1/4 = 13/4',
    line2: '분자 +1 꼭 챙겨!',
    warn: '앗! +1 분자를 빠뜨렸어!',
  },
  fracadd4_compare_blank: {
    bubble: '거꾸로 빼기!',
    line1: '□를 구할 땐',
    line2: '합 − 알고 있는 수!',
    warn: '앗! □인데 또 더하면 안 돼!',
  },
};

function renderFa4Step0HintAndBubble(lessonId: FracAdd4LessonId, p: number) {
  const info = FRACADD4_STEP0_HINTS[lessonId];
  const signT = easeOutBack(seg(p, 0.44, 0.62));
  const bubbleT = easeOutBack(seg(p, 0.14, 0.34));
  return (
    <g>
      {p >= 0.14 && (
        <g transform={`translate(94, 278) scale(${bubbleT})`}>
          <rect x="-56" y="-24" width="112" height="28" rx="10" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
          <polygon points="-6,4 6,4 -2,14" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
          <line x1="-5" y1="4" x2="5" y2="4" stroke="#FFFFFF" strokeWidth="3" />
          <text x="0" y="-5" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
            {info.bubble}
          </text>
        </g>
      )}
      {p >= 0.44 && (
        <g transform={`translate(248, 344) scale(${signT})`}>
          <rect x="-5" y="28" width="10" height="48" rx="2.5" fill="#92400E" stroke={INK} strokeWidth="2.2" />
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

function renderFa4TrapWarnBanner(lessonId: FracAdd4LessonId, p: number) {
  const info = FRACADD4_STEP0_HINTS[lessonId];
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
    { a: -90, r: 66, c: '#6EE7B7' },
    { a: -45, r: 58, c: '#34D399' },
    { a: -165, r: 44, c: '#7DD3FC' },
    { a: -15, r: 44, c: '#FDE047' },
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
  const h = opts?.h ?? 30;
  return (
    <g transform={`translate(${-w / 2}, ${-h - 2})`}>
      <rect x="0" y="0" width={w} height={h} rx="7" fill={opts?.bg ?? '#FFFFFF'} stroke={opts?.border ?? INK} strokeWidth="2.4" />
      <text
        x={w / 2}
        y={h / 2 + 5}
        textAnchor="middle"
        className="font-game"
        fontSize={opts?.fontSize ?? 14}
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
    scale = 0.88,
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
          stroke={EMERALD_P}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      )}
      <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke={strokeCol} strokeWidth="2.8" />
      <path d="M 0 -14 C -2 -23, 8 -23, 5 -14" fill="none" stroke={strokeCol} strokeWidth="2.4" strokeLinecap="round" />
      {!isChampion && <rect x="-13" y="-6.5" width="26" height="4.2" rx="1" fill={EMERALD_P} />}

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
      <ellipse cx={footL.x} cy={footL.y + 1.5} rx="4.8" ry="2.8" fill={isChampion ? GOLD_SUM : EMERALD_P} stroke={INK} strokeWidth="1.2" />
      <ellipse cx={footR.x} cy={footR.y + 1.5} rx="4.8" ry="2.8" fill={isChampion ? GOLD_SUM : EMERALD_P} stroke={INK} strokeWidth="1.2" />

      {isBonk && (
        <g transform={`translate(${armR.x}, ${armR.y}) rotate(${bonkHammer ? 18 : 0})`}>
          {bonkHammer ? (
            <>
              <line x1="0" y1="0" x2="0" y2="-16" stroke="#92400E" strokeWidth="4" strokeLinecap="round" />
              <rect x="-13" y="-27" width="26" height="14" rx="4" fill={GOLD_SUM} stroke={INK} strokeWidth="2.2" />
              <rect x="-13" y="-27" width="6" height="14" rx="2" fill={RED_WARN} />
              <rect x="7" y="-27" width="6" height="14" rx="2" fill={RED_WARN} />
            </>
          ) : (
            <circle cx="3" cy="-2" r="7.5" fill={GOLD_SUM} stroke={INK} strokeWidth="2" />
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
// ① 진분수 덧셈: 2/5 + 1/5 = 3/5
// ============================================================================
function renderProperAddScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const sh = step === 1 ? stageShake(p, 0.25, 7) : { x: 0, y: 0 };

  const s0Hop = seg(p, 0.08, 0.88);
  const s0X = lerp(90, 224, easeInOutQuad(s0Hop));
  const s0Y = 198 + arcY(s0Hop, 26);

  const s1Run = seg(p, 0.04, 0.24);
  const s1Hit = p >= 0.24 && p < 0.45;
  const s1Kick = seg(p, 0.25, 0.8);
  const s1X = p < 0.24 ? lerp(58, 240, easeOutCubic(s1Run)) : 240;
  const s1Y = p < 0.24 ? 196 + arcY(s1Run, 34) : 196;

  const s2T = seg(p, 0.08, 0.54);
  const placed3 = p >= 0.54;
  const s2X = lerp(64, 180, easeInOutQuad(s2T));
  const s2Y = 278 + arcY(s2T, 34);

  const s3Carry = seg(p, 0.06, 0.44);
  const s3Slam = seg(p, 0.44, 0.66);
  const s3Win = seg(p, 0.7, 1);
  const s3X = p < 0.44 ? lerp(72, 180, easeInOutQuad(s3Carry)) : 180;
  const s3Y = p < 0.44 ? 336 + arcY(s3Carry, 36) : 336 + arcY(s3Win, 28);

  return (
    <g transform={`translate(${sh.x}, ${sh.y})`}>
      <text x="180" y="66" textAnchor="middle" className="font-game" fontSize="18.5" fill={isChampion ? GOLD_SUM : INK}>
        분모는 이름표! 분자만 더해
      </text>

      {/* Main equation */}
      {renderFrac(108, 138, '2', '5', { isChampion })}
      <text x="150" y="146" textAnchor="middle" className="font-game" fontSize="26" fill={isChampion ? GOLD_SUM : EMERALD_P}>
        +
      </text>
      {renderFrac(192, 138, '1', '5', { isChampion })}
      <text x="234" y="146" textAnchor="middle" className="font-game" fontSize="26" fill={isChampion ? '#FFFFFF' : INK}>
        =
      </text>
      {step >= 2 && placed3
        ? renderFrac(274, 138, '3', '5', { isChampion, numColor: isChampion ? GOLD_SUM : EMERALD_P })
        : step === 3
        ? renderFrac(274, 138, '3', '5', { isChampion, numColor: isChampion ? GOLD_SUM : EMERALD_P })
        : (
          <circle cx="274" cy="140" r="18" fill={step === 1 && blinkOn ? '#FEE2E2' : '#FFFFFF'} stroke={step === 1 ? RED_WARN : EMERALD_P} strokeWidth="2.6" strokeDasharray="5 4" />
        )}

      {/* 5-slice fraction bar */}
      <g transform="translate(60, 224)">
        {[0, 1, 2, 3, 4].map((i) => {
          const fill = i < 2 ? ORANGE_P : i === 2 && (step === 3 || placed3) ? BLUE_P : '#FFFFFF';
          return (
            <rect
              key={i}
              x={i * 48}
              y="0"
              width="48"
              height="38"
              fill={fill}
              fillOpacity={fill === '#FFFFFF' ? 0.9 : 0.85}
              stroke={INK}
              strokeWidth="2.6"
            />
          );
        })}
        <text x="120" y="54" textAnchor="middle" className="font-game" fontSize="13.5" fill={isChampion ? '#7DD3FC' : BLUE_P}>
          5조각 기준 그대로! (2 + 1 = 3조각)
        </text>
      </g>

      {step === 1 && (
        <g transform={`translate(${242 + s1Kick * 175}, ${196 - s1Kick * 100}) rotate(${s1Kick * 155})`} opacity={p > 0.72 ? 0 : 1}>
          <rect x="-102" y="-18" width="204" height="36" rx="9" fill={blinkOn ? '#FEE2E2' : '#FFFFFF'} stroke={RED_WARN} strokeWidth="2.8" />
          <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="14.5" fill={RED_WARN}>
            3/10?! (분모+분모 ❌)
          </text>
        </g>
      )}
      {step === 1 && p >= 0.5 && (
        <text x="180" y="204" textAnchor="middle" className="font-game" fontSize="16" fill={RED_WARN}>
          분모 5는 더하면 안 돼!
        </text>
      )}

      {step === 3 && p >= 0.44 && (() => {
        const st = slamScale(s3Slam);
        return (
          <g transform={`translate(180, 318) scale(${st.sx}, ${st.sy})`}>
            <rect x="-112" y="-20" width="224" height="38" rx="10" fill={isChampion ? GOLD_SUM : '#ECFDF5'} stroke={INK} strokeWidth="3" />
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>
              정답 = 3/5 완성!
            </text>
          </g>
        );
      })()}

      {step === 1 && renderImpactBurst(256, 152, seg(p, 0.25, 0.56), '빡!')}
      {step === 2 && renderImpactBurst(180, 243, seg(p, 0.54, 0.78), '탁!', '#BFDBFE', BLUE_P)}
      {step === 3 && renderImpactBurst(180, 318, seg(p, 0.46, 0.7), '팡!', GOLD_SUM, EMERALD_P)}
      {isChampion && renderChampionSparks(180, 354, p)}

      {step === 0 && renderJollaman({ x: s0X, y: s0Y, pose: 'jump', phase: p, facing: 1, scale: 0.72 })}
      {step === 1 && renderJollaman({
        x: s1X,
        y: s1Y + 26,
        pose: s1Hit ? 'bonk' : p < 0.24 ? 'jump' : 'panic',
        phase: p,
        facing: 1,
        bonkHammer: s1Hit,
        scale: 0.82,
      })}
      {step === 2 && renderJollaman({
        x: s2X,
        y: s2Y + 34,
        pose: !placed3 ? 'carry' : 'cheer',
        phase: p,
        facing: 1,
        scale: 0.76,
        carryNode: !placed3 ? renderMiniCard('3/5', { w: 48, h: 28, bg: '#DBEAFE', border: BLUE_P, color: BLUE_P, fontSize: 15 }) : undefined,
      })}
      {step === 3 && renderJollaman({
        x: s3X,
        y: s3Y + 18,
        pose: isChampion ? 'cheer' : p < 0.44 ? 'carry' : 'jump',
        phase: p,
        isChampion,
        scale: 0.84,
        carryNode: p < 0.44 ? renderMiniCard('3/5!', { w: 50, h: 28, bg: '#FEF08A', border: INK, color: INK, fontSize: 15 }) : undefined,
      })}
    </g>
  );
}

// ============================================================================
// ② 합이 1 넘는 덧셈: 3/4 + 2/4 = 5/4 = 1과 1/4
// ============================================================================
function renderProperCarryScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const sh = step === 1 ? stageShake(p, 0.25, 7) : { x: 0, y: 0 };

  const s0Hop = seg(p, 0.08, 0.88);
  const s0X = lerp(92, 250, easeInOutQuad(s0Hop));
  const s0Y = 198 + arcY(s0Hop, 26);

  const s1Run = seg(p, 0.04, 0.24);
  const s1Hit = p >= 0.24 && p < 0.45;
  const s1Kick = seg(p, 0.25, 0.8);
  const s1X = p < 0.24 ? lerp(58, 224, easeOutCubic(s1Run)) : 224;
  const s1Y = p < 0.24 ? 196 + arcY(s1Run, 34) : 196;

  const s2T = seg(p, 0.08, 0.54);
  const carried = p >= 0.54;
  const s2X = lerp(240, 126, easeInOutQuad(s2T));
  const s2Y = 232 + arcY(s2T, 40);

  const s3Carry = seg(p, 0.06, 0.44);
  const s3Slam = seg(p, 0.44, 0.66);
  const s3Win = seg(p, 0.7, 1);
  const s3X = p < 0.44 ? lerp(72, 180, easeInOutQuad(s3Carry)) : 180;
  const s3Y = p < 0.44 ? 336 + arcY(s3Carry, 36) : 336 + arcY(s3Win, 28);

  return (
    <g transform={`translate(${sh.x}, ${sh.y})`}>
      <text x="180" y="66" textAnchor="middle" className="font-game" fontSize="18.5" fill={isChampion ? GOLD_SUM : INK}>
        4/4는 1판! 자연수로 올림
      </text>

      {renderFrac(102, 138, '3', '4', { isChampion })}
      <text x="142" y="146" textAnchor="middle" className="font-game" fontSize="26" fill={isChampion ? GOLD_SUM : EMERALD_P}>
        +
      </text>
      {renderFrac(182, 138, '2', '4', { isChampion })}
      <text x="224" y="146" textAnchor="middle" className="font-game" fontSize="26" fill={isChampion ? '#FFFFFF' : INK}>
        =
      </text>
      {renderFrac(266, 138, '5', '4', { isChampion, numColor: step === 1 ? RED_WARN : ORANGE_P })}

      {/* Step 1: bonk stopping at 5/4 */}
      {step === 1 && (
        <g transform={`translate(${242 + s1Kick * 175}, ${196 - s1Kick * 100}) rotate(${s1Kick * 155})`} opacity={p > 0.72 ? 0 : 1}>
          <rect x="-98" y="-18" width="196" height="36" rx="9" fill={blinkOn ? '#FEE2E2' : '#FFFFFF'} stroke={RED_WARN} strokeWidth="2.8" />
          <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="14.5" fill={RED_WARN}>
            5/4에서 멈추면 오답!
          </text>
        </g>
      )}
      {step === 1 && p >= 0.5 && (
        <text x="180" y="218" textAnchor="middle" className="font-game" fontSize="16" fill={RED_WARN}>
          4/4 한 판을 1로 올려!
        </text>
      )}

      {/* Step 2 & 3 visual: 4/4 -> 1 + 1/4 */}
      {step >= 2 && (
        <g transform="translate(180, 232)">
          <rect x="-126" y="-22" width="112" height="40" rx="10" fill={carried || step === 3 ? '#FEF08A' : '#FFFFFF'} stroke={ORANGE_P} strokeWidth="2.8" />
          <text x="-70" y="5" textAnchor="middle" className="font-game" fontSize="16" fill={INK}>
            {carried || step === 3 ? '1판 (4/4)' : '4/4 → ?'}
          </text>
          <text x="4" y="6" textAnchor="middle" className="font-game" fontSize="22" fill={isChampion ? '#FFFFFF' : INK}>
            +
          </text>
          <rect x="24" y="-22" width="90" height="40" rx="10" fill="#DBEAFE" stroke={BLUE_P} strokeWidth="2.8" />
          <text x="69" y="5" textAnchor="middle" className="font-game" fontSize="16" fill={BLUE_P}>
            남은 1/4
          </text>
        </g>
      )}

      {step === 3 && p >= 0.44 && (() => {
        const st = slamScale(s3Slam);
        return (
          <g transform={`translate(180, 318) scale(${st.sx}, ${st.sy})`}>
            <rect x="-118" y="-20" width="236" height="38" rx="10" fill={isChampion ? GOLD_SUM : '#ECFDF5'} stroke={INK} strokeWidth="3" />
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>
              5/4 = 1과 1/4 완성!
            </text>
          </g>
        );
      })()}

      {step === 1 && renderImpactBurst(256, 152, seg(p, 0.25, 0.56), '쾅!')}
      {step === 2 && renderImpactBurst(110, 230, seg(p, 0.54, 0.78), '올림!', '#FDE68A', ORANGE_P)}
      {step === 3 && renderImpactBurst(180, 318, seg(p, 0.46, 0.7), '팡!', GOLD_SUM, EMERALD_P)}
      {isChampion && renderChampionSparks(180, 354, p)}

      {step === 0 && renderJollaman({ x: s0X, y: s0Y, pose: 'jump', phase: p, facing: 1, scale: 0.72 })}
      {step === 1 && renderJollaman({
        x: s1X,
        y: s1Y + 26,
        pose: s1Hit ? 'bonk' : p < 0.24 ? 'jump' : 'panic',
        phase: p,
        facing: 1,
        bonkHammer: s1Hit,
        scale: 0.82,
      })}
      {step === 2 && renderJollaman({
        x: s2X,
        y: s2Y + 42,
        pose: !carried ? 'carry' : 'cheer',
        phase: p,
        facing: -1,
        scale: 0.76,
        carryNode: !carried ? renderMiniCard('4/4→1', { w: 58, h: 28, bg: '#FEF08A', border: ORANGE_P, color: INK, fontSize: 13.5 }) : undefined,
      })}
      {step === 3 && renderJollaman({
        x: s3X,
        y: s3Y + 18,
        pose: isChampion ? 'cheer' : p < 0.44 ? 'carry' : 'jump',
        phase: p,
        isChampion,
        scale: 0.84,
        carryNode: p < 0.44 ? renderMiniCard('1과 1/4', { w: 68, h: 28, bg: '#FEF08A', border: INK, color: INK, fontSize: 13.5 }) : undefined,
      })}
    </g>
  );
}

// ============================================================================
// ③ 대분수 덧셈 2가지: 1과 3/5 + 2와 4/5 = 4와 2/5
// ============================================================================
function renderMixedAddScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const sh = step === 1 ? stageShake(p, 0.25, 7) : { x: 0, y: 0 };

  const s0Hop = seg(p, 0.08, 0.88);
  const s0X = lerp(96, 250, easeInOutQuad(s0Hop));
  const s0Y = 198 + arcY(s0Hop, 26);

  const s1Run = seg(p, 0.04, 0.24);
  const s1Hit = p >= 0.24 && p < 0.45;
  const s1Kick = seg(p, 0.25, 0.8);
  const s1X = p < 0.24 ? lerp(58, 224, easeOutCubic(s1Run)) : 224;
  const s1Y = p < 0.24 ? 196 + arcY(s1Run, 34) : 196;

  const s2T = seg(p, 0.08, 0.54);
  const carried = p >= 0.54;
  const s2X = lerp(246, 118, easeInOutQuad(s2T));
  const s2Y = 236 + arcY(s2T, 38);

  const s3Carry = seg(p, 0.06, 0.44);
  const s3Slam = seg(p, 0.44, 0.66);
  const s3Win = seg(p, 0.7, 1);
  const s3X = p < 0.44 ? lerp(72, 180, easeInOutQuad(s3Carry)) : 180;
  const s3Y = p < 0.44 ? 336 + arcY(s3Carry, 36) : 336 + arcY(s3Win, 28);

  return (
    <g transform={`translate(${sh.x}, ${sh.y})`}>
      <text x="180" y="66" textAnchor="middle" className="font-game" fontSize="18.5" fill={isChampion ? GOLD_SUM : INK}>
        대분수 덧셈 2가지 방법!
      </text>

      {renderFrac(118, 138, '3', '5', { whole: '1', isChampion })}
      <text x="176" y="146" textAnchor="middle" className="font-game" fontSize="26" fill={isChampion ? GOLD_SUM : EMERALD_P}>
        +
      </text>
      {renderFrac(238, 138, '4', '5', { whole: '2', isChampion })}

      {step === 1 && (
        <g transform={`translate(${180 + s1Kick * 185}, ${214 - s1Kick * 100}) rotate(${s1Kick * 155})`} opacity={p > 0.72 ? 0 : 1}>
          <rect x="-106" y="-18" width="212" height="36" rx="9" fill={blinkOn ? '#FEE2E2' : '#FFFFFF'} stroke={RED_WARN} strokeWidth="2.8" />
          <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="14.5" fill={RED_WARN}>
            3과 7/5?! 올림 누락 오답!
          </text>
        </g>
      )}
      {step === 1 && p >= 0.5 && (
        <text x="180" y="232" textAnchor="middle" className="font-game" fontSize="16" fill={RED_WARN}>
          7/5 = 1과 2/5, 자연수에 +1!
        </text>
      )}

      {step >= 2 && (
        <g transform="translate(180, 224)">
          <text x="0" y="0" textAnchor="middle" className="font-game" fontSize="16" fill={isChampion ? '#7DD3FC' : BLUE_P}>
            {carried || step === 3 ? '① 3 + 1과 2/5 = 4와 2/5' : '① 3 + 7/5 (= 1과 2/5)'}
          </text>
        </g>
      )}
      {step === 3 && (
        <text x="180" y="264" textAnchor="middle" className="font-game" fontSize="15.5" fill={isChampion ? '#6EE7B7' : EMERALD_P}>
          ② 8/5 + 14/5 = 22/5 = 4와 2/5
        </text>
      )}

      {step === 3 && p >= 0.44 && (() => {
        const st = slamScale(s3Slam);
        return (
          <g transform={`translate(180, 318) scale(${st.sx}, ${st.sy})`}>
            <rect x="-118" y="-20" width="236" height="38" rx="10" fill={isChampion ? GOLD_SUM : '#ECFDF5'} stroke={INK} strokeWidth="3" />
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>
              정답 = 4와 2/5 완성!
            </text>
          </g>
        );
      })()}

      {step === 1 && renderImpactBurst(238, 152, seg(p, 0.25, 0.56), '빡!')}
      {step === 2 && renderImpactBurst(118, 224, seg(p, 0.54, 0.78), '+1!', '#FDE68A', ORANGE_P)}
      {step === 3 && renderImpactBurst(180, 318, seg(p, 0.46, 0.7), '팡!', GOLD_SUM, EMERALD_P)}
      {isChampion && renderChampionSparks(180, 354, p)}

      {step === 0 && renderJollaman({ x: s0X, y: s0Y, pose: 'jump', phase: p, facing: 1, scale: 0.72 })}
      {step === 1 && renderJollaman({
        x: s1X,
        y: s1Y + 26,
        pose: s1Hit ? 'bonk' : p < 0.24 ? 'jump' : 'panic',
        phase: p,
        facing: 1,
        bonkHammer: s1Hit,
        scale: 0.82,
      })}
      {step === 2 && renderJollaman({
        x: s2X,
        y: s2Y + 38,
        pose: !carried ? 'carry' : 'cheer',
        phase: p,
        facing: -1,
        scale: 0.76,
        carryNode: !carried ? renderMiniCard('+1', { w: 46, h: 28, bg: '#FEF08A', border: ORANGE_P, color: INK, fontSize: 16 }) : undefined,
      })}
      {step === 3 && renderJollaman({
        x: s3X,
        y: s3Y + 18,
        pose: isChampion ? 'cheer' : p < 0.44 ? 'carry' : 'jump',
        phase: p,
        isChampion,
        scale: 0.84,
        carryNode: p < 0.44 ? renderMiniCard('4와 2/5', { w: 68, h: 28, bg: '#FEF08A', border: INK, color: INK, fontSize: 13.5 }) : undefined,
      })}
    </g>
  );
}

// ============================================================================
// ④ 자연수 − 진분수: 3 − 1/4 = 2와 3/4
// ============================================================================
function renderWholeSubScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const sh = step === 1 ? stageShake(p, 0.25, 7) : { x: 0, y: 0 };

  const s0Hop = seg(p, 0.08, 0.88);
  const s0X = lerp(90, 250, easeInOutQuad(s0Hop));
  const s0Y = 196 + arcY(s0Hop, 28);

  const s1Run = seg(p, 0.04, 0.24);
  const s1Hit = p >= 0.24 && p < 0.45;
  const s1Kick = seg(p, 0.25, 0.8);
  const s1X = p < 0.24 ? lerp(58, 180, easeOutCubic(s1Run)) : 180;
  const s1Y = p < 0.24 ? 196 + arcY(s1Run, 34) : 196;

  const s2T = seg(p, 0.08, 0.54);
  const splitDone = p >= 0.54;
  const s2X = lerp(246, 154, easeInOutQuad(s2T));
  const s2Y = 250 + arcY(s2T, 34);

  const s3Carry = seg(p, 0.06, 0.44);
  const s3Slam = seg(p, 0.44, 0.66);
  const s3Win = seg(p, 0.7, 1);
  const s3X = p < 0.44 ? lerp(72, 180, easeInOutQuad(s3Carry)) : 180;
  const s3Y = p < 0.44 ? 336 + arcY(s3Carry, 36) : 336 + arcY(s3Win, 28);

  return (
    <g transform={`translate(${sh.x}, ${sh.y})`}>
      <text x="180" y="66" textAnchor="middle" className="font-game" fontSize="18.5" fill={isChampion ? GOLD_SUM : INK}>
        3에서 1만 4/4로 쪼개기!
      </text>

      <text x="120" y="150" textAnchor="middle" className="font-game" fontSize="34" fill={isChampion ? GOLD_SUM : INK}>
        {step >= 2 && splitDone ? '2' : '3'}
      </text>
      {step >= 2 && splitDone && renderFrac(158, 138, '4', '4', { isChampion, numColor: ORANGE_P })}
      <text x="200" y="148" textAnchor="middle" className="font-game" fontSize="28" fill={RED_WARN}>
        −
      </text>
      {renderFrac(240, 138, '1', '4', { isChampion })}

      {/* 3 whole pizzas/circles */}
      {[0, 1, 2].map((idx) => {
        const cx = 104 + idx * 76;
        const isSplit = idx === 2 && (step === 3 || splitDone);
        return (
          <g key={idx} transform={`translate(${cx}, 220)`}>
            <circle
              r="24"
              fill={isSplit ? '#FEF08A' : isChampion ? '#34D399' : '#6EE7B7'}
              stroke={INK}
              strokeWidth="2.8"
            />
            {isSplit && (
              <>
                <line x1="-24" y1="0" x2="24" y2="0" stroke={INK} strokeWidth="2.2" />
                <line x1="0" y1="-24" x2="0" y2="24" stroke={INK} strokeWidth="2.2" />
              </>
            )}
            <text y="6" textAnchor="middle" className="font-game" fontSize="13.5" fill={INK}>
              {isSplit ? '4/4' : '1'}
            </text>
          </g>
        );
      })}

      {step === 1 && (
        <g transform={`translate(${180 + s1Kick * 185}, ${188 - s1Kick * 100}) rotate(${s1Kick * 155})`} opacity={p > 0.72 ? 0 : 1}>
          <rect x="-106" y="-18" width="212" height="36" rx="9" fill={blinkOn ? '#FEE2E2' : '#FFFFFF'} stroke={RED_WARN} strokeWidth="2.8" />
          <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="14.5" fill={RED_WARN}>
            3/4?! (남은 2 까먹음!)
          </text>
        </g>
      )}
      {step === 1 && p >= 0.5 && (
        <text x="180" y="274" textAnchor="middle" className="font-game" fontSize="16" fill={RED_WARN}>
          1만 쪼개고 2는 꼭 챙겨!
        </text>
      )}

      {step === 3 && p >= 0.44 && (() => {
        const st = slamScale(s3Slam);
        return (
          <g transform={`translate(180, 318) scale(${st.sx}, ${st.sy})`}>
            <rect x="-118" y="-20" width="236" height="38" rx="10" fill={isChampion ? GOLD_SUM : '#ECFDF5'} stroke={INK} strokeWidth="3" />
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>
              정답 = 2와 3/4 완성!
            </text>
          </g>
        );
      })()}

      {step === 1 && renderImpactBurst(180, 178, seg(p, 0.25, 0.56), '쾅!')}
      {step === 2 && renderImpactBurst(158, 152, seg(p, 0.54, 0.78), '4/4!', '#FDE68A', ORANGE_P)}
      {step === 3 && renderImpactBurst(180, 318, seg(p, 0.46, 0.7), '팡!', GOLD_SUM, EMERALD_P)}
      {isChampion && renderChampionSparks(180, 354, p)}

      {step === 0 && renderJollaman({ x: s0X, y: s0Y, pose: 'jump', phase: p, facing: 1, scale: 0.72 })}
      {step === 1 && renderJollaman({
        x: s1X,
        y: s1Y + 26,
        pose: s1Hit ? 'bonk' : p < 0.24 ? 'jump' : 'panic',
        phase: p,
        facing: 1,
        bonkHammer: s1Hit,
        scale: 0.82,
      })}
      {step === 2 && renderJollaman({
        x: s2X,
        y: s2Y + 34,
        pose: !splitDone ? 'carry' : 'cheer',
        phase: p,
        facing: -1,
        scale: 0.76,
        carryNode: !splitDone ? renderMiniCard('4/4', { w: 48, h: 28, bg: '#FEF08A', border: ORANGE_P, color: INK, fontSize: 15 }) : undefined,
      })}
      {step === 3 && renderJollaman({
        x: s3X,
        y: s3Y + 18,
        pose: isChampion ? 'cheer' : p < 0.44 ? 'carry' : 'jump',
        phase: p,
        isChampion,
        scale: 0.84,
        carryNode: p < 0.44 ? renderMiniCard('2와 3/4', { w: 68, h: 28, bg: '#FEF08A', border: INK, color: INK, fontSize: 13.5 }) : undefined,
      })}
    </g>
  );
}

// ============================================================================
// ⑤ 대분수 받아내림 뺄셈: 3과 1/4 − 1과 3/4 = 1과 2/4
// ============================================================================
function renderMixedBorrowScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const sh = step === 1 ? stageShake(p, 0.25, 7) : { x: 0, y: 0 };

  const s0Hop = seg(p, 0.08, 0.88);
  const s0X = lerp(116, 238, easeInOutQuad(s0Hop));
  const s0Y = 196 + arcY(s0Hop, 26);

  const s1Run = seg(p, 0.04, 0.24);
  const s1Hit = p >= 0.24 && p < 0.45;
  const s1Kick = seg(p, 0.25, 0.8);
  const s1X = p < 0.24 ? lerp(58, 180, easeOutCubic(s1Run)) : 180;
  const s1Y = p < 0.24 ? 196 + arcY(s1Run, 34) : 196;

  const s2T = seg(p, 0.08, 0.54);
  const borrowed = p >= 0.54;
  const s2X = lerp(80, 180, easeInOutQuad(s2T));
  const s2Y = 236 + arcY(s2T, 34);

  const s3Carry = seg(p, 0.06, 0.44);
  const s3Slam = seg(p, 0.44, 0.66);
  const s3Win = seg(p, 0.7, 1);
  const s3X = p < 0.44 ? lerp(72, 180, easeInOutQuad(s3Carry)) : 180;
  const s3Y = p < 0.44 ? 336 + arcY(s3Carry, 36) : 336 + arcY(s3Win, 28);

  return (
    <g transform={`translate(${sh.x}, ${sh.y})`}>
      <text x="180" y="66" textAnchor="middle" className="font-game" fontSize="18.5" fill={isChampion ? GOLD_SUM : INK}>
        1/4 &lt; 3/4! 4/4 받아내림!
      </text>

      {renderFrac(118, 138, '1', '4', { whole: '3', isChampion })}
      <text x="176" y="146" textAnchor="middle" className="font-game" fontSize="28" fill={RED_WARN}>
        −
      </text>
      {renderFrac(238, 138, '3', '4', { whole: '1', isChampion })}

      {step === 1 && (
        <g transform={`translate(${180 + s1Kick * 185}, ${212 - s1Kick * 100}) rotate(${s1Kick * 155})`} opacity={p > 0.72 ? 0 : 1}>
          <rect x="-106" y="-18" width="212" height="36" rx="9" fill={blinkOn ? '#FEE2E2' : '#FFFFFF'} stroke={RED_WARN} strokeWidth="2.8" />
          <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="14.5" fill={RED_WARN}>
            거꾸로 3−1=2?! 폭발!
          </text>
        </g>
      )}
      {step === 1 && p >= 0.5 && (
        <text x="180" y="232" textAnchor="middle" className="font-game" fontSize="16" fill={RED_WARN}>
          3 → 2로 줄이고 4/4 빌려와!
        </text>
      )}

      {step >= 2 && borrowed && (
        <g transform="translate(180, 224)">
          <rect x="-126" y="-20" width="252" height="38" rx="10" fill="#DBEAFE" stroke={BLUE_P} strokeWidth="2.8" />
          <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="16" fill={BLUE_P}>
            2와 5/4 − 1과 3/4
          </text>
        </g>
      )}

      {step === 3 && p >= 0.44 && (() => {
        const st = slamScale(s3Slam);
        return (
          <g transform={`translate(180, 318) scale(${st.sx}, ${st.sy})`}>
            <rect x="-118" y="-20" width="236" height="38" rx="10" fill={isChampion ? GOLD_SUM : '#ECFDF5'} stroke={INK} strokeWidth="3" />
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>
              정답 = 1과 2/4 완성!
            </text>
          </g>
        );
      })()}

      {step === 1 && renderImpactBurst(180, 178, seg(p, 0.25, 0.56), '빡!')}
      {step === 2 && renderImpactBurst(180, 224, seg(p, 0.54, 0.78), '4/4!', '#FDE68A', ORANGE_P)}
      {step === 3 && renderImpactBurst(180, 318, seg(p, 0.46, 0.7), '팡!', GOLD_SUM, EMERALD_P)}
      {isChampion && renderChampionSparks(180, 354, p)}

      {step === 0 && renderJollaman({ x: s0X, y: s0Y, pose: 'jump', phase: p, facing: 1, scale: 0.72 })}
      {step === 1 && renderJollaman({
        x: s1X,
        y: s1Y + 26,
        pose: s1Hit ? 'bonk' : p < 0.24 ? 'jump' : 'panic',
        phase: p,
        facing: 1,
        bonkHammer: s1Hit,
        scale: 0.82,
      })}
      {step === 2 && renderJollaman({
        x: s2X,
        y: s2Y + 38,
        pose: !borrowed ? 'carry' : 'cheer',
        phase: p,
        facing: 1,
        scale: 0.76,
        carryNode: !borrowed ? renderMiniCard('4/4', { w: 48, h: 28, bg: '#FEF08A', border: ORANGE_P, color: INK, fontSize: 15 }) : undefined,
      })}
      {step === 3 && renderJollaman({
        x: s3X,
        y: s3Y + 18,
        pose: isChampion ? 'cheer' : p < 0.44 ? 'carry' : 'jump',
        phase: p,
        isChampion,
        scale: 0.84,
        carryNode: p < 0.44 ? renderMiniCard('1과 2/4', { w: 68, h: 28, bg: '#FEF08A', border: INK, color: INK, fontSize: 13.5 }) : undefined,
      })}
    </g>
  );
}

// ============================================================================
// ⑥ 가분수로 한 방 뺄셈: 13/4 − 7/4 = 6/4 = 1과 2/4
// ============================================================================
function renderMixedSubImproperScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const sh = step === 1 ? stageShake(p, 0.25, 7) : { x: 0, y: 0 };

  const s0Hop = seg(p, 0.08, 0.88);
  const s0X = lerp(116, 238, easeInOutQuad(s0Hop));
  const s0Y = 196 + arcY(s0Hop, 26);

  const s1Run = seg(p, 0.04, 0.24);
  const s1Hit = p >= 0.24 && p < 0.45;
  const s1Kick = seg(p, 0.25, 0.8);
  const s1X = p < 0.24 ? lerp(58, 128, easeOutCubic(s1Run)) : 128;
  const s1Y = p < 0.24 ? 196 + arcY(s1Run, 34) : 196;

  const c13 = seg(p, 0.06, 0.42);
  const c7 = seg(p, 0.48, 0.84);
  const placed13 = p >= 0.42;
  const placed7 = p >= 0.84;
  const s2X = p < 0.42 ? lerp(58, 124, easeInOutQuad(c13)) : lerp(124, 236, easeInOutQuad(c7));
  const s2Y = 236 + arcY(p < 0.42 ? c13 : c7, 28);

  const s3Carry = seg(p, 0.06, 0.44);
  const s3Slam = seg(p, 0.44, 0.66);
  const s3Win = seg(p, 0.7, 1);
  const s3X = p < 0.44 ? lerp(72, 180, easeInOutQuad(s3Carry)) : 180;
  const s3Y = p < 0.44 ? 336 + arcY(s3Carry, 36) : 336 + arcY(s3Win, 28);

  return (
    <g transform={`translate(${sh.x}, ${sh.y})`}>
      <text x="180" y="66" textAnchor="middle" className="font-game" fontSize="18.5" fill={isChampion ? GOLD_SUM : INK}>
        가분수로 한 방에 빼기!
      </text>

      {renderFrac(118, 138, '1', '4', { whole: '3', isChampion })}
      <text x="176" y="146" textAnchor="middle" className="font-game" fontSize="28" fill={RED_WARN}>
        −
      </text>
      {renderFrac(238, 138, '3', '4', { whole: '1', isChampion })}

      {step === 1 && (
        <g transform={`translate(${146 - s1Kick * 165}, ${214 - s1Kick * 100}) rotate(${-s1Kick * 155})`} opacity={p > 0.72 ? 0 : 1}>
          <rect x="-106" y="-18" width="212" height="36" rx="9" fill={blinkOn ? '#FEE2E2' : '#FFFFFF'} stroke={RED_WARN} strokeWidth="2.8" />
          <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="14.5" fill={RED_WARN}>
            12/4?! (+1 빠뜨림!)
          </text>
        </g>
      )}
      {step === 1 && p >= 0.5 && (
        <text x="180" y="232" textAnchor="middle" className="font-game" fontSize="16" fill={RED_WARN}>
          3 × 4 + 1 = 13/4 !
        </text>
      )}

      {step >= 2 && (
        <g>
          {(step === 3 || placed13) && renderFrac(124, 224, '13', '4', { isChampion, numColor: BLUE_P })}
          <text x="180" y="232" textAnchor="middle" className="font-game" fontSize="26" fill={RED_WARN}>
            −
          </text>
          {(step === 3 || placed7) && renderFrac(236, 224, '7', '4', { isChampion, numColor: ORANGE_P })}
        </g>
      )}

      {step === 3 && p >= 0.44 && (() => {
        const st = slamScale(s3Slam);
        return (
          <g transform={`translate(180, 318) scale(${st.sx}, ${st.sy})`}>
            <rect x="-126" y="-20" width="252" height="38" rx="10" fill={isChampion ? GOLD_SUM : '#ECFDF5'} stroke={INK} strokeWidth="3" />
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>
              6/4 = 1과 2/4 완성!
            </text>
          </g>
        );
      })()}

      {step === 1 && renderImpactBurst(128, 178, seg(p, 0.25, 0.56), '쾅!')}
      {step === 2 && renderImpactBurst(124, 224, seg(p, 0.42, 0.64), '탁!', '#BFDBFE', BLUE_P)}
      {step === 2 && renderImpactBurst(236, 224, seg(p, 0.84, 1), '탁!', '#FDE68A', ORANGE_P)}
      {step === 3 && renderImpactBurst(180, 318, seg(p, 0.46, 0.7), '팡!', GOLD_SUM, EMERALD_P)}
      {isChampion && renderChampionSparks(180, 354, p)}

      {step === 0 && renderJollaman({ x: s0X, y: s0Y, pose: 'jump', phase: p, facing: 1, scale: 0.72 })}
      {step === 1 && renderJollaman({
        x: s1X,
        y: s1Y + 26,
        pose: s1Hit ? 'bonk' : p < 0.24 ? 'jump' : 'panic',
        phase: p,
        facing: 1,
        bonkHammer: s1Hit,
        scale: 0.82,
      })}
      {step === 2 && renderJollaman({
        x: s2X,
        y: s2Y + 38,
        pose: 'carry',
        phase: p,
        facing: 1,
        scale: 0.76,
        carryNode: !placed13
          ? renderMiniCard('13/4', { w: 54, h: 28, bg: '#DBEAFE', border: BLUE_P, color: BLUE_P, fontSize: 14.5 })
          : !placed7
          ? renderMiniCard('7/4', { w: 48, h: 28, bg: '#FFEDD5', border: ORANGE_P, color: ORANGE_P, fontSize: 14.5 })
          : undefined,
      })}
      {step === 3 && renderJollaman({
        x: s3X,
        y: s3Y + 18,
        pose: isChampion ? 'cheer' : p < 0.44 ? 'carry' : 'jump',
        phase: p,
        isChampion,
        scale: 0.84,
        carryNode: p < 0.44 ? renderMiniCard('6/4!', { w: 50, h: 28, bg: '#FEF08A', border: INK, color: INK, fontSize: 14.5 }) : undefined,
      })}
    </g>
  );
}

// ============================================================================
// ⑦ 거꾸로 빈칸 □ 추리: 1과 2/5 + □ = 3과 1/5 → □ = 1과 4/5
// ============================================================================
function renderCompareBlankScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const sh = step === 1 ? stageShake(p, 0.25, 7) : { x: 0, y: 0 };

  const s0Hop = seg(p, 0.08, 0.88);
  const s0X = lerp(90, 260, easeInOutQuad(s0Hop));
  const s0Y = 196 + arcY(s0Hop, 26);

  const s1Run = seg(p, 0.04, 0.24);
  const s1Hit = p >= 0.24 && p < 0.45;
  const s1Kick = seg(p, 0.25, 0.8);
  const s1X = p < 0.24 ? lerp(58, 180, easeOutCubic(s1Run)) : 180;
  const s1Y = p < 0.24 ? 196 + arcY(s1Run, 34) : 196;

  const s2T = seg(p, 0.08, 0.54);
  const borrowed = p >= 0.54;
  const s2X = lerp(250, 146, easeInOutQuad(s2T));
  const s2Y = 236 + arcY(s2T, 34);

  const s3Carry = seg(p, 0.06, 0.44);
  const s3Slam = seg(p, 0.44, 0.66);
  const s3Win = seg(p, 0.7, 1);
  const s3X = p < 0.44 ? lerp(72, 180, easeInOutQuad(s3Carry)) : 180;
  const s3Y = p < 0.44 ? 336 + arcY(s3Carry, 36) : 336 + arcY(s3Win, 28);

  return (
    <g transform={`translate(${sh.x}, ${sh.y})`}>
      <text x="180" y="66" textAnchor="middle" className="font-game" fontSize="18.5" fill={isChampion ? GOLD_SUM : INK}>
        빈칸 □는 거꾸로 뺄셈!
      </text>

      {renderFrac(104, 138, '2', '5', { whole: '1', isChampion, scale: 0.92 })}
      <text x="150" y="146" textAnchor="middle" className="font-game" fontSize="24" fill={isChampion ? GOLD_SUM : EMERALD_P}>
        +
      </text>
      <rect x="166" y="120" width="38" height="38" rx="7" fill="#FEF08A" stroke={INK} strokeWidth="2.8" />
      <text x="185" y="146" textAnchor="middle" className="font-game" fontSize="20" fill={INK}>
        ?
      </text>
      <text x="220" y="146" textAnchor="middle" className="font-game" fontSize="24" fill={isChampion ? '#FFFFFF' : INK}>
        =
      </text>
      {renderFrac(268, 138, '1', '5', { whole: '3', isChampion, scale: 0.92 })}

      {step === 1 && (
        <g transform={`translate(${180 + s1Kick * 185}, ${214 - s1Kick * 100}) rotate(${s1Kick * 155})`} opacity={p > 0.72 ? 0 : 1}>
          <rect x="-112" y="-18" width="224" height="36" rx="9" fill={blinkOn ? '#FEE2E2' : '#FFFFFF'} stroke={RED_WARN} strokeWidth="2.8" />
          <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="14.5" fill={RED_WARN}>
            둘이 더해 4과 3/5?! 오답!
          </text>
        </g>
      )}
      {step === 1 && p >= 0.5 && (
        <text x="180" y="232" textAnchor="middle" className="font-game" fontSize="16" fill={RED_WARN}>
          3과 1/5 − 1과 2/5 로 거꾸로!
        </text>
      )}

      {step >= 2 && borrowed && (
        <g transform="translate(180, 224)">
          <rect x="-126" y="-20" width="252" height="38" rx="10" fill="#DBEAFE" stroke={BLUE_P} strokeWidth="2.8" />
          <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="16" fill={BLUE_P}>
            2와 6/5 − 1과 2/5
          </text>
        </g>
      )}

      {step === 3 && p >= 0.44 && (() => {
        const st = slamScale(s3Slam);
        return (
          <g transform={`translate(180, 318) scale(${st.sx}, ${st.sy})`}>
            <rect x="-126" y="-20" width="252" height="38" rx="10" fill={isChampion ? GOLD_SUM : '#ECFDF5'} stroke={INK} strokeWidth="3" />
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>
              □ = 1과 4/5 클리어!
            </text>
          </g>
        );
      })()}

      {step === 1 && renderImpactBurst(180, 178, seg(p, 0.25, 0.56), '빡!')}
      {step === 2 && renderImpactBurst(180, 224, seg(p, 0.54, 0.78), '탁!', '#BFDBFE', BLUE_P)}
      {step === 3 && renderImpactBurst(180, 318, seg(p, 0.46, 0.7), '팡!', GOLD_SUM, EMERALD_P)}
      {isChampion && renderChampionSparks(180, 354, p)}

      {step === 0 && renderJollaman({ x: s0X, y: s0Y, pose: 'jump', phase: p, facing: 1, scale: 0.72 })}
      {step === 1 && renderJollaman({
        x: s1X,
        y: s1Y + 26,
        pose: s1Hit ? 'bonk' : p < 0.24 ? 'jump' : 'panic',
        phase: p,
        facing: 1,
        bonkHammer: s1Hit,
        scale: 0.82,
      })}
      {step === 2 && renderJollaman({
        x: s2X,
        y: s2Y + 38,
        pose: !borrowed ? 'carry' : 'cheer',
        phase: p,
        facing: -1,
        scale: 0.76,
        carryNode: !borrowed ? renderMiniCard('2와 6/5', { w: 68, h: 28, bg: '#DBEAFE', border: BLUE_P, color: BLUE_P, fontSize: 13.5 }) : undefined,
      })}
      {step === 3 && renderJollaman({
        x: s3X,
        y: s3Y + 18,
        pose: isChampion ? 'cheer' : p < 0.44 ? 'carry' : 'jump',
        phase: p,
        isChampion,
        scale: 0.84,
        carryNode: p < 0.44 ? renderMiniCard('1과 4/5', { w: 68, h: 28, bg: '#FEF08A', border: INK, color: INK, fontSize: 13.5 }) : undefined,
      })}
    </g>
  );
}
