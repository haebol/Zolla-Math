import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Gauge, Play, Volume2, VolumeX } from 'lucide-react';
import { cartoonAudio } from '../utils/cartoonAudioEngine';
import { ShortsCompactControlBar } from './ShortsCompactControlBar';

export type DivMul5LessonId =
  | 'divmul5_divisor_pairs'
  | 'divmul5_self_one_trap'
  | 'divmul5_gcd_ladder'
  | 'divmul5_lcm_ladder'
  | 'divmul5_word_problem_trap'
  | 'divmul5_three_numbers'
  | 'divmul5_boss';

export interface DivMul5LessonConfig {
  id: DivMul5LessonId;
  badge: string;
  shortTag: string;
  title: string;
  problemLabel: string;
  summary: string;
}

export const DIVMUL5_CURRICULUM_LESSONS: readonly DivMul5LessonConfig[] = [
  {
    id: 'divmul5_divisor_pairs',
    badge: '5-1-2 ① · 약수 짝꿍',
    shortTag: '곱셈 짝꿍 무지개',
    title: '12의 약수: 1, 2, 3, 4, 6, 12',
    problemLabel: '12의 약수 = 6개',
    summary:
      '하나씩 세다 3, 4를 빠뜨리면 경광등! 1×12, 2×6, 3×4 양쪽 짝꿍 무지개로 연결해 빠짐없이 찾아요.',
  },
  {
    id: 'divmul5_self_one_trap',
    badge: '5-1-2 ② · 1과 자기 자신',
    shortTag: '1과 자기 자신 함정',
    title: '8의 배수 첫째는 8! 약수는 1과 8 포함!',
    problemLabel: '8의 약수·배수 단골',
    summary:
      '8의 배수를 16부터 쓰면 8×1 누락 경광등! 1은 모든 수의 약수, 자기 자신은 최대 약수이자 최소 배수예요.',
  },
  {
    id: 'divmul5_gcd_ladder',
    badge: '5-1-2 ③ · 최대공약수 ㄴ자',
    shortTag: 'ㄴ자 왼쪽 기둥만 곱!',
    title: '18과 24의 최대공약수 = 2×3 = 6',
    problemLabel: '최대공약수(18, 24) = 6',
    summary:
      '2만 나누고 9, 12에서 멈추면 경광등! 서로소(3, 4)까지 나눈 뒤 왼쪽 줄(2×3=6)만 곱해요.',
  },
  {
    id: 'divmul5_lcm_ladder',
    badge: '5-1-2 ④ · 최소공배수 L라인',
    shortTag: 'ㄴ자 L자 싹 다 곱!',
    title: '18과 24의 최소공배수 = 2×3×3×4 = 72',
    problemLabel: '최소공배수(18, 24) = 72',
    summary:
      '왼쪽만 곱하면 최대공약수 6! 최소공배수는 욕심쟁이라 왼쪽 기둥과 아래(3, 4)까지 L자로 싹 다 곱해요.',
  },
  {
    id: 'divmul5_word_problem_trap',
    badge: '5-1-2 ⑤ · 문장제 판별',
    shortTag: '쪼개기=최대공약수 · 만남=최소공배수',
    title: '똑같이 나누기 vs 다시 만나기',
    problemLabel: '문장제 1초 판별',
    summary:
      '똑같이 나누어 주는데 최소공배수를 쓰면 대참사! 작아지면 최대공약수, 커져서 만나면 최소공배수예요.',
  },
  {
    id: 'divmul5_three_numbers',
    badge: '5-1-2 ⑥ · 세 수 ㄴ자',
    shortTag: '세 수: 둘만 돼도 계속!',
    title: '12, 18, 24: 최대공약수 6 · 최소공배수 72',
    problemLabel: '세 수 최대공약수·최소공배수',
    summary:
      '세 수일 때 최대공약수는 셋 다 나눠질 때까지만(2×3=6)! 최소공배수는 둘만(2, 4) 나눠져도 한 층 더 나누고 3은 그대로 내려요.',
  },
  {
    id: 'divmul5_boss',
    badge: '5-1-2 ⑦ · 타일 보스',
    shortTag: '자르기=최대공약수 · 붙이기=최소공배수',
    title: '24×16cm: 자르기 8cm · 붙이기 48cm',
    problemLabel: '24×16cm 타일 보스',
    summary:
      '큰 종이를 잘라내면 작아지니 최대공약수(8cm), 작은 카드를 이어 붙이면 커지니 최소공배수(48cm)!',
  },
] as const;

export function getDivMul5LessonConfig(id: DivMul5LessonId): DivMul5LessonConfig {
  return DIVMUL5_CURRICULUM_LESSONS.find((l) => l.id === id) ?? DIVMUL5_CURRICULUM_LESSONS[0];
}

interface DivMul5ShortsPlayerProps {
  lessonId: DivMul5LessonId;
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

export const DivMul5ShortsPlayer: React.FC<DivMul5ShortsPlayerProps> = ({
  lessonId,
  onClose,
  closeLabel = '목록',
  isModal = false,
  previewMode = false,
  previewPaused = false,
}) => {
  const config = getDivMul5LessonConfig(lessonId);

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
    if (lessonId === 'divmul5_divisor_pairs') {
      return [
        { step: 0, tipBar: '0단계 · 12의 약수를 빠짐없이 찾을 수 있을까요?' },
        { step: 1, tipBar: '1단계(경보) · 띄엄띄엄 찾다 3, 4를 빠뜨리면 땡!' },
        { step: 2, tipBar: '2단계 · 무지개 짝꿍! 1×12, 2×6, 3×4 연결!' },
        { step: 3, tipBar: '3단계 · 12의 약수: 1,2,3,4,6,12 완성!' },
      ];
    }
    if (lessonId === 'divmul5_self_one_trap') {
      return [
        { step: 0, tipBar: '0단계 · 8의 약수 맨 앞·뒤와 첫 번째 배수는?' },
        { step: 1, tipBar: '1단계(경보) · 8의 배수를 16부터 쓰면 8 누락 땡!' },
        { step: 2, tipBar: '2단계 · 1은 모든 수의 약수, 8은 자기 자신 단골!' },
        { step: 3, tipBar: '3단계 · 약수(1…8)·배수(8,16,24…) 완성!' },
      ];
    }
    if (lessonId === 'divmul5_gcd_ladder') {
      return [
        { step: 0, tipBar: '0단계 · 18과 24의 최대공약수 ㄴ자 1초 컷!' },
        { step: 1, tipBar: '1단계(경보) · 2에서 멈추면 공약수 3이 남아 땡!' },
        { step: 2, tipBar: '2단계 · ÷2(9,12)→÷3(3,4) 서로소까지!' },
        { step: 3, tipBar: '3단계 · 왼쪽 기둥만 쏙 곱해 2 × 3 = 6 완성!' },
      ];
    }
    if (lessonId === 'divmul5_lcm_ladder') {
      return [
        { step: 0, tipBar: '0단계 · 18과 24의 최소공배수, 어디까지 곱해요?' },
        { step: 1, tipBar: '1단계(경보) · 왼쪽만 곱해 6 쓰면 최대공약수 함정!' },
        { step: 2, tipBar: '2단계 · L라인 점등! 왼쪽 2×3 + 아래 3×4!' },
        { step: 3, tipBar: '3단계 · 2×3×3×4 = 72 최소공배수 완성!' },
      ];
    }
    if (lessonId === 'divmul5_word_problem_trap') {
      return [
        { step: 0, tipBar: '0단계 · 문장제가 최대공약수인지 최소공배수인지!' },
        { step: 1, tipBar: '1단계(경보) · 나누어 주기에 최소공배수 쓰면 땡!' },
        { step: 2, tipBar: '2단계 · 나누기→최대공약수 / 만남→최소공배수!' },
        { step: 3, tipBar: '3단계 · 작아지면 최대공약수, 커지면 최소공배수!' },
      ];
    }
    if (lessonId === 'divmul5_three_numbers') {
      return [
        { step: 0, tipBar: '0단계 · 세 수(12, 18, 24) ㄴ자 나눗셈 규칙은?' },
        { step: 1, tipBar: '1단계(경보) · 최소공배수인데 여기서 멈추면 땡!' },
        { step: 2, tipBar: '2단계 · 최대공약수 셋 다 끝! 둘만 돼도 계속!' },
        { step: 3, tipBar: '3단계 · ÷2(1,3,2), 3 유지! 최소공배수 72!' },
      ];
    }
    return [
      { step: 0, tipBar: '0단계 · 24×16cm 직사각형 종이 타일 보스!' },
      { step: 1, tipBar: '1단계(경보) · 자르기·붙이기를 거꾸로 쓰면 폭발!' },
      { step: 2, tipBar: '2단계 · 작게 잘라내기 → 최대공약수 8 cm!' },
      { step: 3, tipBar: '3단계 · 크게 이어 붙이기 → 최소공배수 48 cm!' },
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
          if (prog >= 0.44) fireOnce('dm5_hint_pop', 'pop', 0.44);
        } else if (step === 1) {
          if (prog >= 0.08) fireOnce('dm5_s1_pop', 'pop', 0.08);
          if (prog >= 0.56) fireOnce('dm5_s1_siren', 'siren', 0.56);
        } else if (step === 2) {
          if (prog >= 0.04) fireOnce('dm5_s2_j', 'jump', 0.04);
          if (prog >= 0.28) fireOnce('dm5_s2_pop', 'pop', 0.28);
          if (prog >= 0.52) fireOnce('dm5_s2_whoosh', 'whoosh', 0.52);
          if (prog >= 0.8) fireOnce('dm5_s2_ding', 'ding', 0.8);
        } else if (step === 3) {
          if (prog >= 0.05) fireOnce('dm5_s3_j', 'jump', 0.05);
          if (prog >= 0.36) fireOnce('dm5_s3_whoosh', 'whoosh', 0.36);
          if (prog >= 0.56) fireOnce('dm5_s3_ding', 'ding', 0.56);
          if (prog >= 0.78) fireOnce('dm5_s3_win', 'fanfare', 0.78);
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
                  ? 'bg-slate-900 text-white'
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
              ? 'relative w-full max-h-full aspect-[3/4] overflow-hidden bg-amber-100'
              : 'relative w-full max-w-[390px] aspect-[3/4] border-2 border-slate-900 overflow-hidden shadow-[4px_4px_0px_#141B29] bg-amber-100 cursor-pointer touch-manipulation focus:outline-none'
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
            aria-label={`${config.problemLabel} 3:4 제이맨 약수와배수 쇼츠`}
          >
            <defs>
              <linearGradient id="dm5-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#FEF3C7" />
                <stop offset="60%" stopColor="#FFFBEB" />
                <stop offset="100%" stopColor="#E0F2FE" />
              </linearGradient>
              <linearGradient id="dm5-night" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0F172A" />
                <stop offset="100%" stopColor="#1E293B" />
              </linearGradient>
            </defs>

            <rect x="0" y="0" width="360" height="480" fill={isChampion ? 'url(#dm5-night)' : 'url(#dm5-sky)'} />

            {isChampion && (
              <g opacity="0.34">
                <polygon points="180,240 0,0 75,0" fill="#1E3A8A" />
                <polygon points="180,240 135,0 225,0" fill="#334155" />
                <polygon points="180,240 285,0 360,0" fill="#1E3A8A" />
                <polygon points="180,240 360,120 360,220" fill="#0F172A" />
                <polygon points="180,240 0,120 0,220" fill="#0F172A" />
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

            <text x="332" y="26" textAnchor="end" className="font-mono-num font-bold" fontSize="10.5" fill={isChampion ? '#94A3B8' : '#1D4ED8'}>
              haebolclass
            </text>
            <g transform="translate(343, 21) scale(0.3)">
              <circle cx="0" cy="0" r="11" fill="none" stroke={isChampion ? GOLD_SUM : '#1D4ED8'} strokeWidth="4" />
              <line x1="0" y1="11" x2="0" y2="28" stroke={isChampion ? GOLD_SUM : '#1D4ED8'} strokeWidth="4" />
              <line x1="-10" y1="18" x2="10" y2="14" stroke={isChampion ? GOLD_SUM : '#1D4ED8'} strokeWidth="4" />
            </g>

            {/* Hills */}
            <path d="M 0 388 Q 100 374 200 385 T 360 378 L 360 480 L 0 480 Z" fill={isChampion ? '#1E293B' : '#93C5FD'} opacity={isChampion ? 1 : 0.45} />
            <path d="M 0 404 Q 150 394 360 402 L 360 480 L 0 480 Z" fill={isChampion ? '#0F172A' : '#3B82F6'} opacity={isChampion ? 1 : 0.25} />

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

            {lessonId === 'divmul5_divisor_pairs'
              ? renderDivisorPairsScene(step, p, isChampion, blinkOn)
              : lessonId === 'divmul5_self_one_trap'
              ? renderSelfOneTrapScene(step, p, isChampion, blinkOn)
              : lessonId === 'divmul5_gcd_ladder'
              ? renderGcdLadderScene(step, p, isChampion, blinkOn)
              : lessonId === 'divmul5_lcm_ladder'
              ? renderLcmLadderScene(step, p, isChampion, blinkOn)
              : lessonId === 'divmul5_word_problem_trap'
              ? renderWordProblemScene(step, p, isChampion, blinkOn)
              : lessonId === 'divmul5_three_numbers'
              ? renderThreeNumbersScene(step, p, isChampion, blinkOn)
              : renderTileBossScene(step, p, isChampion, blinkOn)}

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
              accentColor="slate"
            />
          </div>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// SHARED BIBLE HELPERS: STARBURST, HELD CARD, KINETIC J-MAN (Blue theme)
// ============================================================================
function renderStep0HintAndBubble(
  p: number,
  opts: {
    bubbleText: string;
    hintLine1: string;
    hintLine2: string;
    hintColor?: string;
    hintBg?: string;
    hintBorder?: string;
  }
) {
  const showHint = p >= 0.44;
  const hintAnim = showHint ? easeOutBack(clamp01((p - 0.44) / 0.24)) : 0;
  const bubbleAnim = easeOutBack(clamp01(p / 0.18));
  return (
    <g>
      {showHint && (
        <g transform={`translate(254, 358) scale(${hintAnim})`}>
          <rect x="-5" y="24" width="10" height="38" rx="3" fill="#B45309" stroke={INK} strokeWidth="2.2" />
          <ellipse cx="0" cy="62" rx="16" ry="5" fill="rgba(20,27,41,0.22)" />
          <rect
            x="-94"
            y="-24"
            width="188"
            height="48"
            rx="12"
            fill={opts.hintBg ?? '#FEF3C7'}
            stroke={opts.hintBorder ?? '#D97706'}
            strokeWidth="2.8"
          />
          <text x="0" y="-3" textAnchor="middle" className="font-game" fontSize="11" fill="#92400E">
            {opts.hintLine1}
          </text>
          <text x="0" y="14" textAnchor="middle" className="font-game" fontSize="11.6" fill={opts.hintColor ?? RED_WARN}>
            {opts.hintLine2}
          </text>
        </g>
      )}
      <g transform={`translate(98, 266) scale(${bubbleAnim})`}>
        <rect x="-74" y="-20" width="148" height="34" rx="14" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
        <polygon points="-24,14 -18,24 -10,14" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
        <line x1="-23" y1="13" x2="-11" y2="13" stroke="#FFFFFF" strokeWidth="3.2" />
        <text x="0" y="2" textAnchor="middle" className="font-game" fontSize="11.2" fill={INK}>
          {opts.bubbleText}
        </text>
      </g>
    </g>
  );
}

function renderTrapWarnBanner(y: number, blinkOn: boolean, content: string) {
  return (
    <g transform={`translate(180, ${y})`}>
      <rect
        x="-154"
        y="-23"
        width="308"
        height="46"
        rx="14"
        fill="#7F1D1D"
        stroke={blinkOn ? '#FEF08A' : '#FCA5A5'}
        strokeWidth="3.2"
      />
      <rect
        x="-148"
        y="-18"
        width="296"
        height="36"
        rx="10"
        fill="none"
        stroke="#FEF08A"
        strokeWidth="1.6"
        strokeDasharray="6 4"
        opacity="0.7"
      />
      <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="13.8" fill="#FEF08A">
        {content}
      </text>
    </g>
  );
}

function renderChampionSparks(cx: number, cy: number, p: number) {
  const pts = [
    { a: -135, r: 58, c: GOLD_SUM },
    { a: -90, r: 66, c: '#7DD3FC' },
    { a: -45, r: 58, c: '#34D399' },
    { a: -165, r: 44, c: '#FCD34D' },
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
        fill={opts?.color ?? BLUE_P}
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
  thinking?: boolean;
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
    thinking = false,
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
  const isThinking = thinking && !isChampion && !isPanic;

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
          stroke={BLUE_P}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      )}
      <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke={strokeCol} strokeWidth="2.8" />
      <path d="M 0 -14 C -2 -23, 8 -23, 5 -14" fill="none" stroke={strokeCol} strokeWidth="2.4" strokeLinecap="round" />
      {!isChampion && <rect x="-13" y="-6.5" width="26" height="4.2" rx="1" fill={BLUE_P} />}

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
      ) : isThinking ? (
        <>
          <line x1="-8" y1="-2.5" x2="-2.5" y2="-1.2" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <line x1="2.5" y1="-3" x2="8" y2="-1.5" stroke={INK} strokeWidth="2" strokeLinecap="round" />
          <circle cx="-4.5" cy="1" r="1.9" fill={INK} />
          <circle cx="4.5" cy="0.6" r="1.9" fill={INK} />
          <path d="M -3 6.5 Q 0 5.5 3.5 6.8" fill="none" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
          <text x="16" y="-13" className="font-game" fontSize="13" fill={BLUE_P}>
            ?
          </text>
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
      <ellipse cx={footL.x} cy={footL.y + 1.5} rx="4.8" ry="2.8" fill={isChampion ? GOLD_SUM : BLUE_P} stroke={INK} strokeWidth="1.2" />
      <ellipse cx={footR.x} cy={footR.y + 1.5} rx="4.8" ry="2.8" fill={isChampion ? GOLD_SUM : BLUE_P} stroke={INK} strokeWidth="1.2" />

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
// ① 약수 짝꿍 무지개: 12의 약수 (1, 2, 3, 4, 6, 12)
// ============================================================================
function renderDivisorPairsScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const showSiren = step === 1 && p >= 0.56;
  const sh = showSiren ? stageShake(p, 0.56, 6) : { x: 0, y: 0 };
  const slots = [
    { x: 52, n: '1', col: BLUE_P },
    { x: 104, n: '2', col: EMERALD_P },
    { x: 156, n: '3', col: ORANGE_P },
    { x: 208, n: '4', col: ORANGE_P },
    { x: 260, n: '6', col: EMERALD_P },
    { x: 312, n: '12', col: BLUE_P },
  ];
  const cy = step === 0 ? 168 : 246;

  // Step 2: carry '3' to slot 156, then carry '4' to slot 208
  const c3T = seg(p, 0.06, 0.4);
  const c4T = seg(p, 0.46, 0.8);
  const placed3 = p >= 0.4;
  const placed4 = p >= 0.8;
  const s2X = p < 0.4 ? lerp(58, 156, easeInOutQuad(c3T)) : p < 0.46 ? lerp(156, 294, seg(p, 0.4, 0.46)) : lerp(294, 208, easeInOutQuad(c4T));
  const s2Y = p < 0.4 ? 326 + lerp(0, -110, c3T) + arcY(c3T, 34) : p < 0.46 ? 286 + arcY(seg(p, 0.4, 0.46), 18) : 318 + lerp(0, -102, c4T) + arcY(c4T, 34);
  const s2Facing: 1 | -1 = p < 0.4 ? 1 : -1;

  // Step 3: carry '총 6개!' slam to (180, 304) -> clean hold 0.56..0.78 -> champion
  const s3Carry = seg(p, 0.06, 0.36);
  const s3Slam = seg(p, 0.36, 0.52);
  const s3Win = seg(p, 0.78, 1);
  const s3X = p < 0.36 ? lerp(72, 180, easeInOutQuad(s3Carry)) : 180;
  const s3Y = p < 0.36 ? 336 + arcY(s3Carry, 42) : p < 0.78 ? 332 : 332 + arcY(s3Win, 32);

  const s3StampScale = slamScale(s3Slam);
  const arcProg = step === 2 ? seg(p, 0.14, 0.92) : step === 3 ? 1 : 0;

  return (
    <g transform={`translate(${sh.x}, ${sh.y})`}>
      <text x="180" y="68" textAnchor="middle" className="font-game" fontSize="19" fill={isChampion ? GOLD_SUM : INK}>
        12의 약수, 빠짐없이 찾기!
      </text>

      {step === 0 &&
        renderStep0HintAndBubble(p, {
          bubbleText: '12의 약수.. 다 찾았나?',
          hintLine1: '1×12, 2×6 말고도',
          hintLine2: '가운데 짝꿍을 찾아봐!',
        })}

      {/* Rainbow pairing arcs */}
      {arcProg > 0 && (
        <g fill="none" strokeLinecap="round">
          <path
            d={`M 52 ${cy - 22} Q 182 54 312 ${cy - 22}`}
            stroke={isChampion ? '#7DD3FC' : BLUE_P}
            strokeWidth="4.2"
            strokeDasharray="460"
            strokeDashoffset={460 * (1 - clamp01(arcProg * 1.4))}
          />
          {arcProg > 0.25 && (
            <text x="182" y="138" textAnchor="middle" className="font-game" fontSize="12.5" fill={isChampion ? '#7DD3FC' : BLUE_P}>
              1 × 12 = 12
            </text>
          )}
          <path
            d={`M 104 ${cy - 22} Q 182 108 260 ${cy - 22}`}
            stroke={isChampion ? '#6EE7B7' : EMERALD_P}
            strokeWidth="4"
            strokeDasharray="300"
            strokeDashoffset={300 * (1 - seg(arcProg, 0.22, 0.72))}
          />
          {arcProg > 0.55 && (
            <text x="182" y="172" textAnchor="middle" className="font-game" fontSize="12.5" fill={isChampion ? '#6EE7B7' : EMERALD_P}>
              2 × 6 = 12
            </text>
          )}
          <path
            d={`M 156 ${cy - 22} Q 182 162 208 ${cy - 22}`}
            stroke={isChampion ? GOLD_SUM : ORANGE_P}
            strokeWidth="4.2"
            strokeDasharray="160"
            strokeDashoffset={160 * (1 - seg(arcProg, 0.55, 1))}
          />
          {arcProg > 0.82 && (
            <text x="182" y="205" textAnchor="middle" className="font-game" fontSize="12.5" fill={isChampion ? GOLD_SUM : ORANGE_P}>
              3 × 4 = 12
            </text>
          )}
        </g>
      )}

      {/* Divisor circles */}
      {slots.map((sl, idx) => {
        const isMiddle = idx === 2 || idx === 3;
        const showNum = step === 3 || (step === 2 ? (idx === 2 ? placed3 : idx === 3 ? placed4 : true) : !isMiddle);
        const hopBounce = step === 3 && isChampion ? arcY(clamp01((p * 2 + idx * 0.14) % 1), 10) : 0;
        const slScale = step === 2 && ((idx === 2 && placed3) || (idx === 3 && placed4))
          ? slamScale(idx === 2 ? seg(p, 0.4, 0.62) : seg(p, 0.8, 1))
          : { sx: 1, sy: 1 };
        return (
          <g key={sl.n} transform={`translate(${sl.x}, ${cy + hopBounce}) scale(${slScale.sx}, ${slScale.sy})`}>
            <circle
              r="21"
              fill={showNum ? (isChampion && isMiddle ? '#FEF08A' : '#FFFFFF') : '#FEE2E2'}
              stroke={showNum ? (isChampion ? GOLD_SUM : sl.col) : RED_WARN}
              strokeWidth={showNum ? '3.2' : '2.8'}
              strokeDasharray={showNum ? undefined : '5 4'}
            />
            <text
              y="7"
              textAnchor="middle"
              className="font-game"
              fontSize="20"
              fill={showNum ? (isChampion && isMiddle ? INK : sl.col) : RED_WARN}
            >
              {showNum ? sl.n : '?'}
            </text>
          </g>
        );
      })}

      {/* Step 1: hold wrong answer clearly, then siren + lower-center warning banner */}
      {step === 1 && (
        <g transform={`translate(182, 166) scale(${showSiren && blinkOn ? 1.04 : 1})`}>
          <rect
            x="-96"
            y="-22"
            width="192"
            height="42"
            rx="10"
            fill={blinkOn ? '#FEE2E2' : '#FFFFFF'}
            stroke={RED_WARN}
            strokeWidth="3.2"
            strokeDasharray={showSiren ? '7 4' : undefined}
          />
          <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="15" fill={RED_WARN}>
            4개뿐?! (3, 4 누락)
          </text>
        </g>
      )}
      {showSiren && renderTrapWarnBanner(316, blinkOn, '앗! 가운데 짝꿍 3 × 4 빠졌어!')}

      {/* Step 2 hint */}
      {step === 2 && (
        <text x="182" y="302" textAnchor="middle" className="font-game" fontSize="14.5" fill={ORANGE_P}>
          양쪽 짝꿍을 곱하면 항상 12!
        </text>
      )}

      {/* Step 3 final stamp */}
      {step === 3 && p >= 0.36 && (
        <g transform={`translate(180, 304) scale(${s3StampScale.sx}, ${s3StampScale.sy})`}>
          <rect x="-92" y="-20" width="184" height="38" rx="10" fill={isChampion ? GOLD_SUM : '#DBEAFE'} stroke={INK} strokeWidth="3" />
          <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>
            12의 약수 = 총 6개!
          </text>
        </g>
      )}

      {isChampion && renderChampionSparks(180, 332, p)}

      {/* J-man */}
      {step === 0 && renderJollaman({ x: 76, y: 340, pose: 'idle', thinking: true, phase: p, facing: 1, scale: 1 })}
      {step === 1 && renderJollaman({
        x: showSiren ? 76 + Math.sin(p * 36) * 4 : 76,
        y: 344,
        pose: showSiren ? 'panic' : 'idle',
        phase: p,
        facing: 1,
        scale: 0.86,
      })}
      {step === 2 && renderJollaman({
        x: s2X,
        y: s2Y + 34,
        pose: 'carry',
        phase: p,
        facing: s2Facing,
        scale: 0.78,
        carryNode: !placed3
          ? renderMiniCard('3', { w: 38, h: 30, bg: '#FFEDD5', border: ORANGE_P, color: ORANGE_P, fontSize: 18 })
          : !placed4
          ? renderMiniCard('4', { w: 38, h: 30, bg: '#FFEDD5', border: ORANGE_P, color: ORANGE_P, fontSize: 18 })
          : undefined,
      })}
      {step === 3 && renderJollaman({
        x: s3X,
        y: s3Y + 18,
        pose: isChampion ? 'cheer' : p < 0.36 ? 'carry' : 'idle',
        phase: p,
        isChampion,
        scale: 0.86,
        carryNode: p < 0.36 ? renderMiniCard('총 6개!', { w: 74, h: 30, bg: '#FEF08A', border: INK, color: INK, fontSize: 14 }) : undefined,
      })}
    </g>
  );
}

// ============================================================================
// ② 1과 자기 자신 함정: 8의 약수·배수
// ============================================================================
function renderSelfOneTrapScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const showSiren = step === 1 && p >= 0.56;
  const sh = showSiren ? stageShake(p, 0.56, 6) : { x: 0, y: 0 };
  const divNums = ['1', '2', '4', '8'];
  const mulNums = ['8', '16', '24', '32…'];
  const topRowY = step === 0 ? 128 : 154;
  const botRowY = step === 0 ? 190 : 258;

  // Step 2: carry '1' to (134, 154), then carry '8' to (134, 258)
  const c1T = seg(p, 0.06, 0.4);
  const c8T = seg(p, 0.46, 0.82);
  const placed1 = p >= 0.4;
  const placed8 = p >= 0.82;
  const s2X = p < 0.4 ? lerp(54, 134, easeInOutQuad(c1T)) : 134;
  const s2Y = p < 0.4 ? 196 + lerp(0, -18, c1T) + arcY(c1T, 34) : 178 + lerp(0, 102, easeInOutQuad(c8T)) + arcY(c8T, 28);

  // Step 3: carry '8' slam -> hold 0.52..0.78 -> champion
  const s3Carry = seg(p, 0.06, 0.36);
  const s3Slam = seg(p, 0.36, 0.52);
  const s3Win = seg(p, 0.78, 1);
  const s3X = p < 0.36 ? lerp(62, 180, easeInOutQuad(s3Carry)) : 180;
  const s3Y = p < 0.36 ? 336 + arcY(s3Carry, 36) : p < 0.78 ? 336 : 336 + arcY(s3Win, 28);

  return (
    <g transform={`translate(${sh.x}, ${sh.y})`}>
      <text x="180" y="68" textAnchor="middle" className="font-game" fontSize="19" fill={isChampion ? GOLD_SUM : INK}>
        8의 약수와 배수, 맨 앞은?
      </text>

      {step === 0 &&
        renderStep0HintAndBubble(p, {
          bubbleText: '배수는 16부터였나?',
          hintLine1: '약수는 1부터,',
          hintLine2: '배수는 자기 자신(8)부터!',
        })}

      {/* Top row: 8의 약수 */}
      <text x="26" y={topRowY + 6} className="font-game" fontSize="15" fill={isChampion ? '#7DD3FC' : BLUE_P}>
        8의 약수
      </text>
      <line x1="26" y1={topRowY + 32} x2="334" y2={topRowY + 32} stroke={isChampion ? '#334155' : '#BFDBFE'} strokeWidth="2.4" />
      {divNums.map((n, i) => {
        const cx = 134 + i * 58;
        const isFirst = i === 0;
        const isSelf = i === 3;
        const filled = step === 3 || (step === 2 ? (!isFirst || placed1) : !isFirst || step === 0);
        const st = step === 2 && isFirst && placed1 ? slamScale(seg(p, 0.4, 0.64)) : { sx: 1, sy: 1 };
        return (
          <g key={`d-${n}`} transform={`translate(${cx}, ${topRowY}) scale(${st.sx}, ${st.sy})`}>
            <circle
              r="21"
              fill={filled ? (isSelf ? '#FEF08A' : isFirst ? '#DBEAFE' : '#FFFFFF') : '#FEE2E2'}
              stroke={filled ? (isSelf ? ORANGE_P : BLUE_P) : RED_WARN}
              strokeWidth="3"
              strokeDasharray={filled ? undefined : '5 4'}
            />
            <text y="7" textAnchor="middle" className="font-game" fontSize="19" fill={filled ? (isSelf ? INK : BLUE_P) : RED_WARN}>
              {filled ? n : '?'}
            </text>
          </g>
        );
      })}

      {/* Bottom row: 8의 배수 */}
      <text x="26" y={botRowY + 6} className="font-game" fontSize="15" fill={isChampion ? '#6EE7B7' : EMERALD_P}>
        8의 배수
      </text>
      <line x1="26" y1={botRowY + 32} x2="334" y2={botRowY + 32} stroke={isChampion ? '#334155' : '#A7F3D0'} strokeWidth="2.4" />
      {mulNums.map((n, i) => {
        const cx = 134 + i * 58;
        const isFirst = i === 0;
        const filled = step === 3 || (step === 2 ? (!isFirst || placed8) : !isFirst);
        const st = step === 2 && isFirst && placed8 ? slamScale(seg(p, 0.82, 1)) : { sx: 1, sy: 1 };
        if (step === 1 && isFirst) {
          return (
            <g key={`m-${n}`} transform={`translate(${cx}, ${botRowY})`}>
              <circle r="21" fill={blinkOn ? '#FEE2E2' : '#FFFFFF'} stroke={RED_WARN} strokeWidth="3" strokeDasharray="5 4" />
              <text y="7" textAnchor="middle" className="font-game" fontSize="19" fill={RED_WARN}>
                ?
              </text>
            </g>
          );
        }
        return (
          <g key={`m-${n}`} transform={`translate(${cx}, ${botRowY}) scale(${st.sx}, ${st.sy})`}>
            <circle
              r="21"
              fill={filled ? (isFirst ? '#FEF08A' : '#FFFFFF') : '#ECFDF5'}
              stroke={filled ? (isFirst ? ORANGE_P : EMERALD_P) : EMERALD_P}
              strokeWidth="3"
              strokeDasharray={filled ? undefined : '5 4'}
            />
            <text y="6" textAnchor="middle" className="font-game" fontSize={n.length > 2 ? 14 : 18} fill={filled ? (isFirst ? INK : EMERALD_P) : EMERALD_P}>
              {filled ? n : '?'}
            </text>
          </g>
        );
      })}

      {/* Step 1: hold wrong answer clearly, then siren + lower-center warning banner */}
      {step === 1 && (
        <g transform={`translate(216, 214) scale(${showSiren && blinkOn ? 1.04 : 1})`}>
          <rect
            x="-96"
            y="-19"
            width="192"
            height="36"
            rx="9"
            fill={blinkOn ? '#FEE2E2' : '#FFFFFF'}
            stroke={RED_WARN}
            strokeWidth="3"
            strokeDasharray={showSiren ? '7 4' : undefined}
          />
          <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="14.5" fill={RED_WARN}>
            16부터 시작?! (8 누락)
          </text>
        </g>
      )}
      {showSiren && renderTrapWarnBanner(328, blinkOn, '앗! 8 × 1 = 8이 첫 번째 배수야!')}

      {/* Step 3 summary stamp */}
      {step === 3 && p >= 0.36 && (() => {
        const st = slamScale(s3Slam);
        return (
          <g transform={`translate(180, 318) scale(${st.sx}, ${st.sy})`}>
            <rect x="-126" y="-20" width="252" height="38" rx="10" fill={isChampion ? GOLD_SUM : '#FEF3C7'} stroke={INK} strokeWidth="3" />
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="15.5" fill={INK}>
              8 = 최대 약수 · 최소 배수!
            </text>
          </g>
        );
      })()}

      {isChampion && renderChampionSparks(180, 352, p)}

      {step === 0 && renderJollaman({ x: 76, y: 340, pose: 'idle', thinking: true, phase: p, facing: 1, scale: 1 })}
      {step === 1 && renderJollaman({
        x: showSiren ? 76 + Math.sin(p * 36) * 4 : 76,
        y: 344,
        pose: showSiren ? 'panic' : 'idle',
        phase: p,
        facing: 1,
        scale: 0.86,
      })}
      {step === 2 && renderJollaman({
        x: s2X,
        y: s2Y + 18,
        pose: 'carry',
        phase: p,
        facing: 1,
        scale: 0.74,
        carryNode: !placed1
          ? renderMiniCard('1', { w: 38, h: 28, bg: '#DBEAFE', border: BLUE_P, color: BLUE_P, fontSize: 17 })
          : !placed8
          ? renderMiniCard('8', { w: 38, h: 28, bg: '#FEF08A', border: ORANGE_P, color: INK, fontSize: 17 })
          : undefined,
      })}
      {step === 3 && renderJollaman({
        x: s3X,
        y: s3Y + 18,
        pose: isChampion ? 'cheer' : p < 0.36 ? 'carry' : 'idle',
        phase: p,
        isChampion,
        scale: 0.82,
        carryNode: p < 0.36 ? renderMiniCard('8!', { w: 46, h: 28, bg: '#FEF08A', border: INK, color: INK, fontSize: 16 }) : undefined,
      })}
    </g>
  );
}

// ============================================================================
// ③ 최대공약수 ㄴ자: GCD(18, 24) = 2×3 = 6
// ============================================================================
function renderGcdLadderScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const showSiren = step === 1 && p >= 0.56;
  const sh = showSiren ? stageShake(p, 0.56, 6) : { x: 0, y: 0 };

  const c3T = seg(p, 0.08, 0.48);
  const placed3 = p >= 0.48;
  const row2T = seg(p, 0.5, 0.86);
  const s2X = p < 0.48 ? lerp(56, 114, easeInOutQuad(c3T)) : lerp(114, 206, easeInOutQuad(row2T));
  const s2Y = p < 0.48 ? 224 + arcY(c3T, 34) : 224 + arcY(row2T, 28);

  const s3Walk = seg(p, 0.06, 0.36);
  const s3Slam = seg(p, 0.36, 0.52);
  const s3Win = seg(p, 0.78, 1);
  const s3X = p < 0.36 ? lerp(88, 180, easeInOutQuad(s3Walk)) : 180;
  const s3Y = p < 0.36 ? lerp(176, 336, s3Walk) + arcY(s3Walk, 30) : p < 0.78 ? 336 : 336 + arcY(s3Win, 28);

  const showRow2 = step === 3 || (step === 2 && placed3);
  const lineCol = isChampion ? '#64748B' : INK;
  const numCol = isChampion ? '#FFFFFF' : INK;

  return (
    <g transform={`translate(${sh.x}, ${sh.y})`}>
      <text x="180" y="68" textAnchor="middle" className="font-game" fontSize="19" fill={isChampion ? GOLD_SUM : INK}>
        18과 24의 최대공약수 (ㄴ자)
      </text>

      {step === 0 &&
        renderStep0HintAndBubble(p, {
          bubbleText: '2로 나눴는데 끝인가?',
          hintLine1: '9와 12는 아직',
          hintLine2: '3으로 한 번 더 나눠져!',
        })}

      {/* Left-column highlight in Step 3 */}
      {step === 3 && (
        <rect
          x="90"
          y="124"
          width="46"
          height="108"
          rx="12"
          fill="#FEF08A"
          fillOpacity={isChampion ? 0.25 : 0.72}
          stroke={isChampion ? GOLD_SUM : ORANGE_P}
          strokeWidth="3.2"
        />
      )}

      {/* Row 0: 2 | 18  24 */}
      <text x="114" y="156" textAnchor="middle" className="font-game" fontSize="26" fill={isChampion ? GOLD_SUM : BLUE_P}>
        2
      </text>
      <path d="M 136 128 L 136 168 L 284 168" fill="none" stroke={lineCol} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <text x="176" y="156" textAnchor="middle" className="font-game" fontSize="26" fill={numCol}>
        18
      </text>
      <text x="246" y="156" textAnchor="middle" className="font-game" fontSize="26" fill={numCol}>
        24
      </text>

      {/* Row 1: 3 | 9  12 */}
      {step >= 1 && (
        <g>
          {showRow2 || step === 3 ? (
            <text x="114" y="212" textAnchor="middle" className="font-game" fontSize="26" fill={isChampion ? GOLD_SUM : BLUE_P}>
              3
            </text>
          ) : (
            <circle cx="114" cy="202" r="16" fill={step === 1 && blinkOn ? '#FEE2E2' : '#EFF6FF'} stroke={step === 1 ? RED_WARN : BLUE_P} strokeWidth="2.4" strokeDasharray="4 3" />
          )}
          <path d="M 136 184 L 136 224 L 284 224" fill="none" stroke={showRow2 || step === 3 ? lineCol : '#94A3B8'} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" strokeDasharray={showRow2 || step === 3 ? undefined : '6 5'} />
          <text x="176" y="212" textAnchor="middle" className="font-game" fontSize="26" fill={numCol}>
            9
          </text>
          <text x="246" y="212" textAnchor="middle" className="font-game" fontSize="26" fill={numCol}>
            12
          </text>
        </g>
      )}

      {/* Row 2: 3  4 (서로소!) */}
      {showRow2 && (() => {
        const pop = step === 2 ? slamScale(row2T) : { sx: 1, sy: 1 };
        return (
          <g transform={`translate(211, 260) scale(${pop.sx}, ${pop.sy})`}>
            <text x="-35" y="10" textAnchor="middle" className="font-game" fontSize="26" fill={isChampion ? '#6EE7B7' : EMERALD_P}>
              3
            </text>
            <text x="35" y="10" textAnchor="middle" className="font-game" fontSize="26" fill={isChampion ? '#6EE7B7' : EMERALD_P}>
              4
            </text>
            <text x="96" y="8" textAnchor="middle" className="font-game" fontSize="13" fill={isChampion ? '#6EE7B7' : EMERALD_P}>
              서로소 끝!
            </text>
          </g>
        );
      })()}

      {/* Step 1: hold wrong card clearly, then siren + lower-center warning banner */}
      {step === 1 && (
        <g transform={`translate(210, 264) scale(${showSiren && blinkOn ? 1.04 : 1})`}>
          <rect
            x="-76"
            y="-18"
            width="152"
            height="36"
            rx="9"
            fill={blinkOn ? '#FEE2E2' : '#FFFFFF'}
            stroke={RED_WARN}
            strokeWidth="3"
            strokeDasharray={showSiren ? '7 4' : undefined}
          />
          <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="13.5" fill={RED_WARN}>
            끝! 최대공약수 = 2?!
          </text>
        </g>
      )}
      {showSiren && renderTrapWarnBanner(326, blinkOn, '앗! 9와 12는 3으로 더 나눠져!')}

      {/* Step 3 stamp */}
      {step === 3 && p >= 0.36 && (() => {
        const st = slamScale(s3Slam);
        return (
          <g transform={`translate(180, 314) scale(${st.sx}, ${st.sy})`}>
            <rect x="-112" y="-20" width="224" height="38" rx="10" fill={isChampion ? GOLD_SUM : '#DBEAFE'} stroke={INK} strokeWidth="3" />
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>
              왼쪽만! 2 × 3 = 6
            </text>
          </g>
        );
      })()}

      {isChampion && renderChampionSparks(180, 352, p)}

      {step === 0 && renderJollaman({ x: 76, y: 340, pose: 'idle', thinking: true, phase: p, facing: 1, scale: 1 })}
      {step === 1 && renderJollaman({
        x: showSiren ? 76 + Math.sin(p * 36) * 4 : 76,
        y: 344,
        pose: showSiren ? 'panic' : 'idle',
        phase: p,
        facing: 1,
        scale: 0.86,
      })}
      {step === 2 && renderJollaman({
        x: s2X,
        y: s2Y + 34,
        pose: !placed3 ? 'carry' : 'jump',
        phase: p,
        facing: 1,
        scale: 0.78,
        carryNode: !placed3 ? renderMiniCard('÷3', { w: 46, h: 28, bg: '#DBEAFE', border: BLUE_P, color: BLUE_P, fontSize: 16 }) : undefined,
      })}
      {step === 3 && renderJollaman({
        x: s3X,
        y: s3Y + 18,
        pose: isChampion ? 'cheer' : p < 0.36 ? 'carry' : 'idle',
        phase: p,
        isChampion,
        scale: 0.84,
        carryNode: p < 0.36 ? renderMiniCard('2×3=6', { w: 68, h: 28, bg: '#FEF08A', border: INK, color: INK, fontSize: 14 }) : undefined,
      })}
    </g>
  );
}

// ============================================================================
// ④ 최소공배수 L라인: LCM(18, 24) = 2×3×3×4 = 72
// ============================================================================
function renderLcmLadderScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const showSiren = step === 1 && p >= 0.56;
  const sh = showSiren ? stageShake(p, 0.56, 6) : { x: 0, y: 0 };

  const nodes = [
    { x: 112, y: 152, v: '2' },
    { x: 112, y: 208, v: '3' },
    { x: 174, y: 264, v: '3' },
    { x: 244, y: 264, v: '4' },
  ];

  // Step 2: literally hop along the L-path vertices (2 -> 3 -> 3 -> 4)
  const lT = seg(p, 0.06, 0.9);
  const leg = lT * 3;
  const legIdx = Math.min(2, Math.floor(leg));
  const legFrac = leg - legIdx;
  const nA = nodes[legIdx];
  const nB = nodes[legIdx + 1];
  const s2X = lerp(nA.x, nB.x, easeInOutQuad(legFrac));
  const s2Y = lerp(nA.y, nB.y, easeInOutQuad(legFrac)) + arcY(legFrac, 22) - 42;

  // Step 3: carry '= 72!' card and slam -> hold 0.52..0.78 -> champion
  const s3Carry = seg(p, 0.06, 0.36);
  const s3Slam = seg(p, 0.36, 0.52);
  const s3Win = seg(p, 0.78, 1);
  const s3X = p < 0.36 ? lerp(250, 180, easeInOutQuad(s3Carry)) : 180;
  const s3Y = p < 0.36 ? 336 + arcY(s3Carry, 36) : p < 0.78 ? 336 : 336 + arcY(s3Win, 28);

  const lPathDash = step === 2 ? lT : step === 3 ? 1 : 0;

  return (
    <g transform={`translate(${sh.x}, ${sh.y})`}>
      <text x="180" y="68" textAnchor="middle" className="font-game" fontSize="19" fill={isChampion ? GOLD_SUM : INK}>
        최소공배수는 L라인 싹 다 곱!
      </text>

      {step === 0 &&
        renderStep0HintAndBubble(p, {
          bubbleText: '최소공배수.. 어디까지 곱해?',
          hintLine1: '왼쪽(2, 3)만 말고',
          hintLine2: '아래(3, 4)까지 L자 전체!',
          hintColor: VIOLET_P,
          hintBg: '#F5F3FF',
          hintBorder: VIOLET_P,
        })}

      {/* Glowing L-line */}
      {lPathDash > 0 && (
        <path
          d="M 112 140 L 112 264 L 266 264"
          fill="none"
          stroke={isChampion ? GOLD_SUM : VIOLET_P}
          strokeWidth="22"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={isChampion ? 0.25 : 0.22}
          strokeDasharray="285"
          strokeDashoffset={285 * (1 - lPathDash)}
        />
      )}

      {/* Ladder */}
      <path d="M 134 128 L 134 168 L 284 168" fill="none" stroke={isChampion ? '#64748B' : INK} strokeWidth="3.2" strokeLinecap="round" />
      {step >= 1 && (
        <path d="M 134 184 L 134 224 L 284 224" fill="none" stroke={isChampion ? '#64748B' : INK} strokeWidth="3.2" strokeLinecap="round" />
      )}

      <text x="174" y="156" textAnchor="middle" className="font-game" fontSize="25" fill={isChampion ? '#CBD5E1' : INK}>
        18
      </text>
      <text x="244" y="156" textAnchor="middle" className="font-game" fontSize="25" fill={isChampion ? '#CBD5E1' : INK}>
        24
      </text>
      {step >= 1 && (
        <>
          <text x="174" y="212" textAnchor="middle" className="font-game" fontSize="25" fill={isChampion ? '#CBD5E1' : INK}>
            9
          </text>
          <text x="244" y="212" textAnchor="middle" className="font-game" fontSize="25" fill={isChampion ? '#CBD5E1' : INK}>
            12
          </text>
        </>
      )}

      {/* L-line factors */}
      {nodes
        .filter((_, idx) => step >= 1 || idx === 0)
        .map((nd, idx) => {
          const active = step === 3 || (step === 2 && leg >= idx - 0.15);
          return (
            <g key={idx} transform={`translate(${nd.x}, ${nd.y})`}>
              {active && (
                <circle r="19" fill={isChampion ? GOLD_SUM : '#EDE9FE'} stroke={isChampion ? GOLD_SUM : VIOLET_P} strokeWidth="2.8" />
              )}
              <text
                y="7"
                textAnchor="middle"
                className="font-game"
                fontSize="24"
                fill={active ? (isChampion ? INK : VIOLET_P) : isChampion ? '#FFFFFF' : BLUE_P}
              >
                {nd.v}
              </text>
            </g>
          );
        })}

      {/* Step 1: hold wrong card clearly, then siren + lower-center warning banner */}
      {step === 1 && (
        <g transform={`translate(182, 304) scale(${showSiren && blinkOn ? 1.04 : 1})`}>
          <rect
            x="-98"
            y="-18"
            width="196"
            height="36"
            rx="9"
            fill={blinkOn ? '#FEE2E2' : '#FFFFFF'}
            stroke={RED_WARN}
            strokeWidth="3"
            strokeDasharray={showSiren ? '7 4' : undefined}
          />
          <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="13" fill={RED_WARN}>
            최소공배수 = 6?! (함정)
          </text>
        </g>
      )}
      {showSiren && renderTrapWarnBanner(342, blinkOn, '앗! 아래 3, 4까지 L자로 다 곱해!')}

      {/* Step 2 running equation */}
      {step === 2 && (
        <text x="180" y="324" textAnchor="middle" className="font-game" fontSize="19" fill={VIOLET_P}>
          {leg < 0.9 ? '2' : leg < 1.9 ? '2 × 3' : leg < 2.8 ? '2 × 3 × 3' : '2 × 3 × 3 × 4'}
        </text>
      )}

      {/* Step 3 stamp */}
      {step === 3 && p >= 0.36 && (() => {
        const st = slamScale(s3Slam);
        return (
          <g transform={`translate(180, 316) scale(${st.sx}, ${st.sy})`}>
            <rect x="-126" y="-20" width="252" height="38" rx="10" fill={isChampion ? GOLD_SUM : '#EDE9FE'} stroke={INK} strokeWidth="3" />
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>
              2 × 3 × 3 × 4 = 72!
            </text>
          </g>
        );
      })()}

      {isChampion && renderChampionSparks(180, 352, p)}

      {step === 0 && renderJollaman({ x: 76, y: 340, pose: 'idle', thinking: true, phase: p, facing: 1, scale: 1 })}
      {step === 1 && renderJollaman({
        x: showSiren ? 76 + Math.sin(p * 36) * 4 : 76,
        y: 344,
        pose: showSiren ? 'panic' : 'idle',
        phase: p,
        facing: 1,
        scale: 0.86,
      })}
      {step === 2 && renderJollaman({
        x: s2X,
        y: s2Y,
        pose: 'jump',
        phase: p,
        facing: 1,
        scale: 0.72,
      })}
      {step === 3 && renderJollaman({
        x: s3X,
        y: s3Y + 18,
        pose: isChampion ? 'cheer' : p < 0.36 ? 'carry' : 'idle',
        phase: p,
        isChampion,
        facing: p < 0.36 ? -1 : 1,
        scale: 0.84,
        carryNode: p < 0.36 ? renderMiniCard('= 72!', { w: 62, h: 28, bg: '#FEF08A', border: INK, color: INK, fontSize: 15 }) : undefined,
      })}
    </g>
  );
}

// ============================================================================
// ⑤ 문장제 판별: 쪼개면 GCD · 만나면 LCM
// ============================================================================
function renderWordProblemScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const showSiren = step === 1 && p >= 0.56;
  const sh = showSiren ? stageShake(p, 0.56, 6) : { x: 0, y: 0 };

  const cTop = seg(p, 0.06, 0.42);
  const cBot = seg(p, 0.48, 0.84);
  const placedTop = p >= 0.42;
  const placedBot = p >= 0.84;
  const s2X = p < 0.42 ? lerp(56, 268, easeInOutQuad(cTop)) : 268;
  const s2Y = p < 0.42 ? 156 + arcY(cTop, 38) : 156 + lerp(0, 106, easeInOutQuad(cBot)) + arcY(cBot, 22);

  const s3Walk = seg(p, 0.06, 0.36);
  const s3Slam = seg(p, 0.36, 0.52);
  const s3Win = seg(p, 0.78, 1);
  const s3X = p < 0.36 ? lerp(268, 180, easeInOutQuad(s3Walk)) : 180;
  const s3Y = p < 0.36 ? 336 + arcY(s3Walk, 34) : p < 0.78 ? 336 : 336 + arcY(s3Win, 28);

  const topBaseY = step === 0 ? 96 : 126;
  const botBaseY = step === 0 ? 164 : 234;

  return (
    <g transform={`translate(${sh.x}, ${sh.y})`}>
      <text x="180" y="68" textAnchor="middle" className="font-game" fontSize="19" fill={isChampion ? GOLD_SUM : INK}>
        문장제 1초 판별: 작아져? 커져?
      </text>

      {step === 0 &&
        renderStep0HintAndBubble(p, {
          bubbleText: '공약수? 공배수? 헷갈려!',
          hintLine1: '똑같이 나누기 = 최대공약수',
          hintLine2: '다시 만나기 = 최소공배수!',
          hintColor: EMERALD_P,
          hintBg: '#ECFDF5',
          hintBorder: EMERALD_P,
        })}

      {/* Top lane: 똑같이 나누기 */}
      <line x1="22" y1={topBaseY} x2="22" y2={topBaseY + 46} stroke={isChampion ? '#7DD3FC' : BLUE_P} strokeWidth="6" strokeLinecap="round" />
      <text x="34" y={topBaseY + 20} className="font-game" fontSize="15" fill={isChampion ? '#FFFFFF' : INK}>
        사과 12 · 배 18
      </text>
      <text x="34" y={topBaseY + 40} className="font-game" fontSize="13.5" fill={isChampion ? '#7DD3FC' : BLUE_P}>
        똑같이 나누기 (작아짐 ↓)
      </text>
      <line x1="22" y1={topBaseY + 54} x2="338" y2={topBaseY + 54} stroke={isChampion ? '#334155' : '#BFDBFE'} strokeWidth="2.2" />

      {/* Top slot */}
      {step === 3 || placedTop ? (() => {
        const st = step === 2 ? slamScale(seg(p, 0.42, 0.64)) : { sx: 1, sy: 1 };
        return (
          <g transform={`translate(284, ${topBaseY + 26}) scale(${st.sx}, ${st.sy})`}>
            <rect x="-46" y="-20" width="92" height="38" rx="9" fill="#DBEAFE" stroke={BLUE_P} strokeWidth="2.8" />
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="11.2" fill={BLUE_P}>
              최대공약수 6명
            </text>
          </g>
        );
      })() : step === 1 ? (
        <g transform={`translate(284, ${topBaseY + 26}) scale(${showSiren && blinkOn ? 1.06 : 1})`}>
          <rect
            x="-46"
            y="-20"
            width="92"
            height="38"
            rx="9"
            fill={blinkOn ? '#FEE2E2' : '#FFFFFF'}
            stroke={RED_WARN}
            strokeWidth="3"
            strokeDasharray={showSiren ? '6 4' : undefined}
          />
          <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="14" fill={RED_WARN}>
            36명에게??
          </text>
        </g>
      ) : (
        <circle cx="284" cy={topBaseY + 26} r="20" fill="#EFF6FF" stroke={BLUE_P} strokeWidth="2.4" strokeDasharray="5 4" />
      )}

      {/* Bottom lane: 다시 만나기 */}
      <line x1="22" y1={botBaseY} x2="22" y2={botBaseY + 46} stroke={isChampion ? '#6EE7B7' : EMERALD_P} strokeWidth="6" strokeLinecap="round" />
      <text x="34" y={botBaseY + 20} className="font-game" fontSize="15" fill={isChampion ? '#FFFFFF' : INK}>
        버스 12분 · 18분
      </text>
      <text x="34" y={botBaseY + 40} className="font-game" fontSize="13.5" fill={isChampion ? '#6EE7B7' : EMERALD_P}>
        다시 만나기 (커짐 ↑)
      </text>
      <line x1="22" y1={botBaseY + 54} x2="338" y2={botBaseY + 54} stroke={isChampion ? '#334155' : '#A7F3D0'} strokeWidth="2.2" />

      {/* Bottom slot */}
      {step === 3 || placedBot ? (() => {
        const st = step === 2 ? slamScale(seg(p, 0.84, 1)) : { sx: 1, sy: 1 };
        return (
          <g transform={`translate(284, ${botBaseY + 26}) scale(${st.sx}, ${st.sy})`}>
            <rect x="-46" y="-20" width="92" height="38" rx="9" fill="#ECFDF5" stroke={EMERALD_P} strokeWidth="2.8" />
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="11.2" fill={EMERALD_P}>
              최소공배수 36분
            </text>
          </g>
        );
      })() : (
        <circle cx="284" cy={botBaseY + 26} r="20" fill="#ECFDF5" stroke={EMERALD_P} strokeWidth="2.4" strokeDasharray="5 4" />
      )}

      {showSiren && renderTrapWarnBanner(340, blinkOn, '앗! 나누면 작아져! 최대공약수 6명이 맞아!')}

      {step === 3 && p >= 0.36 && (() => {
        const st = slamScale(s3Slam);
        return (
          <g transform={`translate(180, 326) scale(${st.sx}, ${st.sy})`}>
            <rect x="-142" y="-19" width="284" height="36" rx="10" fill={isChampion ? GOLD_SUM : '#FEF3C7'} stroke={INK} strokeWidth="3" />
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="12.2" fill={INK}>
              작아짐=최대공약수 · 커짐=최소공배수!
            </text>
          </g>
        );
      })()}

      {isChampion && renderChampionSparks(180, 354, p)}

      {step === 0 && renderJollaman({ x: 76, y: 340, pose: 'idle', thinking: true, phase: p, facing: 1, scale: 1 })}
      {step === 1 && renderJollaman({
        x: showSiren ? 76 + Math.sin(p * 36) * 4 : 76,
        y: 344,
        pose: showSiren ? 'panic' : 'idle',
        phase: p,
        facing: 1,
        scale: 0.86,
      })}
      {step === 2 && renderJollaman({
        x: s2X - 38,
        y: s2Y + 8,
        pose: 'carry',
        phase: p,
        facing: 1,
        scale: 0.72,
        carryNode: !placedTop
          ? renderMiniCard('최대 6', { w: 60, h: 28, bg: '#DBEAFE', border: BLUE_P, color: BLUE_P, fontSize: 13 })
          : !placedBot
          ? renderMiniCard('최소 36', { w: 66, h: 28, bg: '#ECFDF5', border: EMERALD_P, color: EMERALD_P, fontSize: 13 })
          : undefined,
      })}
      {step === 3 && renderJollaman({
        x: s3X,
        y: s3Y + 18,
        pose: isChampion ? 'cheer' : p < 0.36 ? 'carry' : 'idle',
        phase: p,
        isChampion,
        facing: p < 0.36 ? -1 : 1,
        scale: 0.8,
        carryNode: p < 0.36 ? renderMiniCard('공약·공배', { w: 72, h: 28, bg: '#FEF08A', border: INK, color: INK, fontSize: 12 }) : undefined,
      })}
    </g>
  );
}

// ============================================================================
// ⑥ 세 수 ㄴ자: 12, 18, 24 (GCD=6 · LCM=72)
// ============================================================================
function renderThreeNumbersScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const showSiren = step === 1 && p >= 0.56;
  const sh = showSiren ? stageShake(p, 0.56, 6) : { x: 0, y: 0 };

  const s2T = seg(p, 0.08, 0.48);
  const placedGcd = p >= 0.48;
  const s2X = p < 0.48 ? lerp(42, 62, easeInOutQuad(s2T)) : lerp(62, 152, seg(p, 0.52, 0.88));
  const s2Y = p < 0.48 ? 168 + arcY(s2T, 28) : 168 + arcY(seg(p, 0.52, 0.88), 24);

  const s3DivT = seg(p, 0.06, 0.3);
  const placedDiv2 = p >= 0.3;
  const s3Slam = seg(p, 0.42, 0.56);
  const s3Win = seg(p, 0.78, 1);
  const s3X = p < 0.3 ? lerp(44, 92, easeInOutQuad(s3DivT)) : lerp(92, 180, seg(p, 0.32, 0.46));
  const s3Y = p < 0.3 ? 248 + arcY(s3DivT, 28) : p < 0.78 ? lerp(248, 348, seg(p, 0.32, 0.46)) : 348 + arcY(s3Win, 26);

  const showRow3 = step === 3 && placedDiv2;
  const numCol = isChampion ? '#FFFFFF' : INK;
  const lineCol = isChampion ? '#64748B' : INK;

  return (
    <g transform={`translate(${sh.x}, ${sh.y})`}>
      <text x="180" y="64" textAnchor="middle" className="font-game" fontSize="18" fill={isChampion ? GOLD_SUM : INK}>
        세 수(12, 18, 24) ㄴ자 규칙!
      </text>

      {step === 0 &&
        renderStep0HintAndBubble(p, {
          bubbleText: '세 수 모두 안 나눠져!',
          hintLine1: '최대공약수는 여기서 끝,',
          hintLine2: '최소공배수는 둘만 돼도 GO!',
          hintColor: VIOLET_P,
          hintBg: '#F5F3FF',
          hintBorder: VIOLET_P,
        })}

      {/* Row 0 */}
      <text x="92" y="146" textAnchor="middle" className="font-game" fontSize="24" fill={isChampion ? GOLD_SUM : BLUE_P}>
        2
      </text>
      <path d="M 114 120 L 114 156 L 310 156" fill="none" stroke={lineCol} strokeWidth="3.2" strokeLinecap="round" />
      <text x="152" y="146" textAnchor="middle" className="font-game" fontSize="23" fill={numCol}>
        12
      </text>
      <text x="216" y="146" textAnchor="middle" className="font-game" fontSize="23" fill={numCol}>
        18
      </text>
      <text x="280" y="146" textAnchor="middle" className="font-game" fontSize="23" fill={numCol}>
        24
      </text>

      {/* Row 1 */}
      <text x="92" y="194" textAnchor="middle" className="font-game" fontSize="24" fill={isChampion ? GOLD_SUM : BLUE_P}>
        3
      </text>
      <path d="M 114 168 L 114 204 L 310 204" fill="none" stroke={lineCol} strokeWidth="3.2" strokeLinecap="round" />
      <text x="152" y="194" textAnchor="middle" className="font-game" fontSize="23" fill={numCol}>
        6
      </text>
      <text x="216" y="194" textAnchor="middle" className="font-game" fontSize="23" fill={numCol}>
        9
      </text>
      <text x="280" y="194" textAnchor="middle" className="font-game" fontSize="23" fill={numCol}>
        12
      </text>

      {/* Row 2: 2, 3, 4 (hidden in Step 0 to keep clean clearance above HINT sign) */}
      {step >= 1 && (
        <>
          {showRow3 ? (
            <text x="92" y="242" textAnchor="middle" className="font-game" fontSize="24" fill={isChampion ? '#C4B5FD' : VIOLET_P}>
              2
            </text>
          ) : (
            <circle cx="92" cy="234" r="15" fill={step === 2 ? '#EDE9FE' : '#F8FAFC'} stroke={VIOLET_P} strokeWidth="2.2" strokeDasharray="4 3" />
          )}
          {showRow3 && (
            <path d="M 114 216 L 114 252 L 310 252" fill="none" stroke={isChampion ? '#C4B5FD' : VIOLET_P} strokeWidth="3.2" strokeLinecap="round" />
          )}
          <text x="152" y="242" textAnchor="middle" className="font-game" fontSize="23" fill={isChampion ? '#7DD3FC' : BLUE_P}>
            2
          </text>
          <text x="216" y="242" textAnchor="middle" className="font-game" fontSize="23" fill={isChampion ? '#6EE7B7' : EMERALD_P}>
            3
          </text>
          <text x="280" y="242" textAnchor="middle" className="font-game" fontSize="23" fill={isChampion ? '#7DD3FC' : BLUE_P}>
            4
          </text>
        </>
      )}

      {/* Step 2: GCD=6 stamped on left cutoff */}
      {(step === 3 || placedGcd) && (
        <g transform="translate(44, 162)">
          <rect x="-34" y="-16" width="68" height="32" rx="8" fill={isChampion ? GOLD_SUM : '#DBEAFE'} stroke={INK} strokeWidth="2.4" />
          <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="10.2" fill={INK}>
            최대공약수 6
          </text>
        </g>
      )}
      {step === 2 && (
        <text x="216" y="294" textAnchor="middle" className="font-game" fontSize="15" fill={VIOLET_P}>
          둘(2, 4)만 돼도 한 층 더!
        </text>
      )}

      {/* Row 3: 1, 3(unchanged), 2 */}
      {showRow3 && (
        <g>
          <line x1="216" y1="250" x2="216" y2="270" stroke={isChampion ? '#6EE7B7' : EMERALD_P} strokeWidth="2.4" strokeDasharray="3 3" />
          <text x="152" y="292" textAnchor="middle" className="font-game" fontSize="23" fill={isChampion ? GOLD_SUM : VIOLET_P}>
            1
          </text>
          <text x="216" y="292" textAnchor="middle" className="font-game" fontSize="23" fill={isChampion ? '#6EE7B7' : EMERALD_P}>
            3
          </text>
          <text x="280" y="292" textAnchor="middle" className="font-game" fontSize="23" fill={isChampion ? GOLD_SUM : VIOLET_P}>
            2
          </text>
          <text x="216" y="310" textAnchor="middle" className="font-game" fontSize="10.5" fill={isChampion ? '#6EE7B7' : EMERALD_P}>
            3 그대로 ↓
          </text>
        </g>
      )}

      {/* Step 1: hold wrong stop card clearly, then siren + lower-center warning banner */}
      {step === 1 && (
        <g transform={`translate(216, 282) scale(${showSiren && blinkOn ? 1.04 : 1})`}>
          <rect
            x="-86"
            y="-18"
            width="172"
            height="36"
            rx="9"
            fill={blinkOn ? '#FEE2E2' : '#FFFFFF'}
            stroke={RED_WARN}
            strokeWidth="3"
            strokeDasharray={showSiren ? '7 4' : undefined}
          />
          <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="12.6" fill={RED_WARN}>
            최소공배수도 여기서 끝?!
          </text>
        </g>
      )}
      {showSiren && renderTrapWarnBanner(338, blinkOn, '앗! 2와 4는 둘 다 2로 더 나눠져!')}

      {/* Step 3 stamp */}
      {step === 3 && p >= 0.42 && (() => {
        const st = slamScale(s3Slam);
        return (
          <g transform={`translate(180, 336) scale(${st.sx}, ${st.sy})`}>
            <rect x="-146" y="-19" width="292" height="36" rx="10" fill={isChampion ? GOLD_SUM : '#EDE9FE'} stroke={INK} strokeWidth="3" />
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="12.8" fill={INK}>
              최소공배수 = 2×3×2×1×3×2 = 72
            </text>
          </g>
        );
      })()}

      {isChampion && renderChampionSparks(180, 368, p)}

      {step === 0 && renderJollaman({ x: 76, y: 340, pose: 'idle', thinking: true, phase: p, facing: 1, scale: 1 })}
      {step === 1 && renderJollaman({
        x: showSiren ? 76 + Math.sin(p * 36) * 4 : 76,
        y: 344,
        pose: showSiren ? 'panic' : 'idle',
        phase: p,
        facing: 1,
        scale: 0.86,
      })}
      {step === 2 && renderJollaman({
        x: s2X,
        y: s2Y + 42,
        pose: !placedGcd ? 'carry' : 'jump',
        phase: p,
        facing: 1,
        scale: 0.72,
        carryNode: !placedGcd ? renderMiniCard('최대 6', { w: 62, h: 28, bg: '#DBEAFE', border: BLUE_P, color: BLUE_P, fontSize: 12.5 }) : undefined,
      })}
      {step === 3 && renderJollaman({
        x: s3X,
        y: s3Y + 18,
        pose: isChampion ? 'cheer' : !placedDiv2 ? 'carry' : 'idle',
        phase: p,
        isChampion,
        scale: 0.76,
        carryNode: !placedDiv2 ? renderMiniCard('÷2', { w: 46, h: 28, bg: '#EDE9FE', border: VIOLET_P, color: VIOLET_P, fontSize: 16 }) : undefined,
      })}
    </g>
  );
}

// ============================================================================
// ⑦ 타일 보스: 24×16cm 자르기(8cm GCD) vs 붙이기(48cm LCM)
// ============================================================================
function renderTileBossScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const showSiren = step === 1 && p >= 0.56;
  const sh = showSiren ? stageShake(p, 0.56, 6) : { x: 0, y: 0 };

  const s2T = seg(p, 0.06, 0.56);
  const sliced = p >= 0.56;
  const s2X = lerp(64, 240, easeInOutQuad(s2T));
  const s2Y = 148 + arcY(s2T, 34);

  const s3Carry = seg(p, 0.06, 0.36);
  const s3Slam = seg(p, 0.36, 0.52);
  const s3Win = seg(p, 0.78, 1);
  const s3X = p < 0.36 ? lerp(66, 180, easeInOutQuad(s3Carry)) : 180;
  const s3Y = p < 0.36 ? 336 + arcY(s3Carry, 36) : p < 0.78 ? 336 : 336 + arcY(s3Win, 28);

  return (
    <g transform={`translate(${sh.x}, ${sh.y})`}>
      <text x="180" y="66" textAnchor="middle" className="font-game" fontSize="18.5" fill={isChampion ? GOLD_SUM : INK}>
        타일 보스: 24 × 16 cm!
      </text>

      {step === 0 &&
        renderStep0HintAndBubble(p, {
          bubbleText: '자르기? 붙이기? 뭐지?',
          hintLine1: '자르기 = 최대공약수 8cm',
          hintLine2: '붙이기 = 최소공배수 48cm!',
          hintColor: EMERALD_P,
          hintBg: '#ECFDF5',
          hintBorder: EMERALD_P,
        })}

      {/* Top rectangle: 24×16cm */}
      <g transform="translate(108, 118)">
        <rect
          x="0"
          y="0"
          width="144"
          height="96"
          rx="6"
          fill={isChampion ? '#1E3A8A' : '#DBEAFE'}
          stroke={isChampion ? GOLD_SUM : BLUE_P}
          strokeWidth="3.2"
        />
        {(step === 3 || (step === 2 && s2T > 0.35)) && (
          <g stroke={isChampion ? GOLD_SUM : ORANGE_P} strokeWidth="2.8" strokeDasharray="6 4">
            <line x1="48" y1="0" x2="48" y2="96" />
            <line x1="96" y1="0" x2="96" y2="96" />
            <line x1="0" y1="48" x2="144" y2="48" />
          </g>
        )}
        <text x="72" y="-7" textAnchor="middle" className="font-game" fontSize="13.5" fill={isChampion ? '#7DD3FC' : BLUE_P}>
          24 cm
        </text>
        <text x="-10" y="53" textAnchor="end" className="font-game" fontSize="13.5" fill={isChampion ? '#7DD3FC' : BLUE_P}>
          16
        </text>
        {(step === 3 || sliced) && (
          <text x="24" y="29" textAnchor="middle" className="font-game" fontSize="12" fill={isChampion ? GOLD_SUM : ORANGE_P}>
            8cm
          </text>
        )}
      </g>

      {/* Step 1: hold swapped wrong tags clearly, then siren + lower-center warning banner */}
      {step === 1 && (
        <>
          <g transform={`translate(180, 166) scale(${showSiren && blinkOn ? 1.04 : 1})`}>
            <rect
              x="-76"
              y="-17"
              width="152"
              height="34"
              rx="9"
              fill={blinkOn ? '#FEE2E2' : '#FFFFFF'}
              stroke={RED_WARN}
              strokeWidth="3"
              strokeDasharray={showSiren ? '6 4' : undefined}
            />
            <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="14" fill={RED_WARN}>
              자르기 48cm?!
            </text>
          </g>
          <g transform={`translate(180, 260) scale(${showSiren && blinkOn ? 1.04 : 1})`}>
            <rect
              x="-76"
              y="-17"
              width="152"
              height="34"
              rx="9"
              fill={blinkOn ? '#FEE2E2' : '#FFFFFF'}
              stroke={RED_WARN}
              strokeWidth="3"
              strokeDasharray={showSiren ? '6 4' : undefined}
            />
            <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="14" fill={RED_WARN}>
              붙이기 8cm?!
            </text>
          </g>
        </>
      )}
      {showSiren && renderTrapWarnBanner(332, blinkOn, '앗! 거꾸로야! 자르면 작아져(8cm)!')}

      {/* Step 2 GCD label */}
      {step === 2 && sliced && (() => {
        const st = slamScale(seg(p, 0.56, 0.78));
        return (
          <g transform={`translate(180, 260) scale(${st.sx}, ${st.sy})`}>
            <rect x="-112" y="-19" width="224" height="36" rx="10" fill="#FFEDD5" stroke={ORANGE_P} strokeWidth="3" />
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="13.5" fill={ORANGE_P}>
              자르기 = 최대공약수 8cm!
            </text>
          </g>
        );
      })()}

      {/* Step 3: Joined 48×48cm miniature preview grid */}
      {step === 3 && (
        <g transform="translate(132, 232)">
          <rect x="0" y="0" width="96" height="96" rx="6" fill="#ECFDF5" stroke={isChampion ? GOLD_SUM : EMERALD_P} strokeWidth="3.2" />
          <line x1="48" y1="0" x2="48" y2="96" stroke={EMERALD_P} strokeWidth="2" />
          <line x1="0" y1="32" x2="96" y2="32" stroke={EMERALD_P} strokeWidth="2" />
          <line x1="0" y1="64" x2="96" y2="64" stroke={EMERALD_P} strokeWidth="2" />
          <text x="108" y="26" className="font-game" fontSize="12.5" fill={isChampion ? GOLD_SUM : ORANGE_P}>
            자르기 8cm
          </text>
          <text x="108" y="54" className="font-game" fontSize="12.5" fill={isChampion ? '#6EE7B7' : EMERALD_P}>
            붙이기 48cm
          </text>
          <text x="48" y="16" textAnchor="middle" className="font-game" fontSize="10.5" fill={EMERALD_P}>
            48×48
          </text>
        </g>
      )}
      {step === 3 && p >= 0.36 && (() => {
        const st = slamScale(s3Slam);
        return (
          <g transform={`translate(180, 342) scale(${st.sx}, ${st.sy})`}>
            <rect x="-146" y="-18" width="292" height="36" rx="10" fill={isChampion ? GOLD_SUM : '#ECFDF5'} stroke={INK} strokeWidth="3" />
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="12.2" fill={INK}>
              최대공약수 8cm · 최소공배수 48cm!
            </text>
          </g>
        );
      })()}

      {isChampion && renderChampionSparks(180, 370, p)}

      {step === 0 && renderJollaman({ x: 76, y: 340, pose: 'idle', thinking: true, phase: p, facing: 1, scale: 1 })}
      {step === 1 && renderJollaman({
        x: showSiren ? 76 + Math.sin(p * 36) * 4 : 76,
        y: 344,
        pose: showSiren ? 'panic' : 'idle',
        phase: p,
        facing: 1,
        scale: 0.86,
      })}
      {step === 2 && renderJollaman({
        x: s2X,
        y: s2Y + 30,
        pose: !sliced ? 'carry' : 'jump',
        phase: p,
        facing: 1,
        scale: 0.78,
        carryNode: !sliced ? renderMiniCard('8 cm', { w: 58, h: 28, bg: '#FFEDD5', border: ORANGE_P, color: ORANGE_P, fontSize: 14 }) : undefined,
      })}
      {step === 3 && renderJollaman({
        x: s3X,
        y: s3Y + 18,
        pose: isChampion ? 'cheer' : p < 0.36 ? 'carry' : 'idle',
        phase: p,
        isChampion,
        scale: 0.78,
        carryNode: p < 0.36 ? renderMiniCard('48 cm', { w: 66, h: 28, bg: '#ECFDF5', border: EMERALD_P, color: EMERALD_P, fontSize: 14 }) : undefined,
      })}
    </g>
  );
}
