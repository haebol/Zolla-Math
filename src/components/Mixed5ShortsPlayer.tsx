import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Gauge, Play, Volume2, VolumeX } from 'lucide-react';
import { cartoonAudio } from '../utils/cartoonAudioEngine';
import { ShortsCompactControlBar } from './ShortsCompactControlBar';

export type Mixed5LessonId =
  | 'mixed5_add_sub_order'
  | 'mixed5_mul_div_trap'
  | 'mixed5_priority_mul_over_add'
  | 'mixed5_four_ops_no_bracket'
  | 'mixed5_nested_brackets'
  | 'mixed5_drop_bracket_trap'
  | 'mixed5_boss';

export interface Mixed5LessonConfig {
  id: Mixed5LessonId;
  badge: string;
  shortTag: string;
  title: string;
  problemLabel: string;
  summary: string;
}

export const MIXED5_CURRICULUM_LESSONS: readonly Mixed5LessonConfig[] = [
  {
    id: 'mixed5_add_sub_order',
    badge: '5-1-1 ① · 덧·뺄셈 순서',
    shortTag: '덧·뺄 앞부터 차례대로',
    title: '15 − 6 + 4 = 13 (뒤의 6+4 함정!)',
    problemLabel: '15 − 6 + 4 = 13',
    summary:
      '6+4=10 짝꿍 유혹에 낚여 15−10=5 쓰면 경광등! 괄호 없는 덧·뺄셈은 동갑내기라 왼쪽부터 차례대로 계산해요.',
  },
  {
    id: 'mixed5_mul_div_trap',
    badge: '5-1-1 ② · 전국 오답 1위',
    shortTag: '곱·나 앞부터 차례대로',
    title: '24 ÷ 6 × 2 = 8 (24 ÷ 12 = 2 ❌)',
    problemLabel: '24 ÷ 6 × 2 = 8',
    summary:
      '곱셈이 세 보인다고 뒤의 6×2=12부터 풀면 2가 되는 대참사! 곱·나도 동갑내기라 앞(24÷6=4)부터 풀어요.',
  },
  {
    id: 'mixed5_priority_mul_over_add',
    badge: '5-1-1 ③ · 곱·나 우선권',
    shortTag: '곱셈·나눗셈 먼저!',
    title: '10 + 4 × 3 = 22 (14 × 3 = 42 ❌)',
    problemLabel: '10 + 4 × 3 = 22',
    summary:
      '앞부터 10+4=14해서 42 쓰면 경광등! 곱셈(×)과 나눗셈(÷)은 덧·뺄셈보다 윗등급이라 먼저 계산해요.',
  },
  {
    id: 'mixed5_four_ops_no_bracket',
    badge: '5-1-1 ④ · 사칙연산 3계명',
    shortTag: '①괄호 → ②곱·나 → ③덧·뺄',
    title: '28 − (3+5)×2 + 12÷4 = 15',
    problemLabel: '28−(3+5)×2+12÷4=15',
    summary:
      '아무리 긴 식도 ①괄호(3+5=8) ②곱·나(8×2=16, 12÷4=3) ③덧·뺄 앞부터 번호만 매기면 실수 제로!',
  },
  {
    id: 'mixed5_nested_brackets',
    badge: '5-1-1 ⑤ · 겹괄호 탈출',
    shortTag: '소괄호( ) → 중괄호{ }',
    title: '36 ÷ {2 × (7−4)} = 6',
    problemLabel: '36÷{2×(7−4)} = 6',
    summary:
      '바깥부터 뜯으려 하면 막혀요! 양파 껍질 벗기듯 안쪽 소괄호(7−4=3) → 중괄호{2×3=6} → 36÷6=6!',
  },
  {
    id: 'mixed5_drop_bracket_trap',
    badge: '5-1-1 ⑥ · 괄호 방패',
    shortTag: '한 식 합칠 때 ( ) 필수!',
    title: '(12 + 8) ÷ 4 = 5 (괄호 누락 ❌)',
    problemLabel: '(12+8)÷4 = 5',
    summary:
      '사탕 12개와 8개를 합쳐 4명에게 나눌 때 괄호를 빼먹으면 12+2=14 대참사! (12+8) 방패를 꼭 씌워요.',
  },
  {
    id: 'mixed5_boss',
    badge: '5-1-1 ⑦ · □ 역산 보스',
    shortTag: '덩어리 묶어 거꾸로!',
    title: '30 − □ × 4 = 10 → □ = 5',
    problemLabel: '30−□×4=10 → □=5',
    summary:
      '앞의 30−□를 먼저 떼면 폭발! 먼저 곱하는 [□×4]를 한 덩어리로 묶으면 30−20=10 → □=20÷4=5!',
  },
] as const;

export function getMixed5LessonConfig(id: Mixed5LessonId): Mixed5LessonConfig {
  return MIXED5_CURRICULUM_LESSONS.find((l) => l.id === id) ?? MIXED5_CURRICULUM_LESSONS[0];
}

interface Mixed5ShortsPlayerProps {
  lessonId: Mixed5LessonId;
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

export const Mixed5ShortsPlayer: React.FC<Mixed5ShortsPlayerProps> = ({
  lessonId,
  onClose,
  closeLabel = '목록',
  isModal = false,
  previewMode = false,
  previewPaused = false,
}) => {
  const config = getMixed5LessonConfig(lessonId);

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
    if (lessonId === 'mixed5_add_sub_order') {
      return [
        { step: 0, tipBar: '0단계 · 15 − 6 + 4, 어디부터 먼저 계산할까요?' },
        { step: 1, tipBar: '1단계(경보) · 6+4 먼저하면 15−10=5 땡!' },
        { step: 2, tipBar: '2단계 · 덧·뺄 동갑내기! 왼쪽 ① 15−6 = 9 먼저!' },
        { step: 3, tipBar: '3단계 · ② 9+4=13! 괄호 없으면 앞부터!' },
      ];
    }
    if (lessonId === 'mixed5_mul_div_trap') {
      return [
        { step: 0, tipBar: '0단계 · 전국 오답 1위! 24 ÷ 6 × 2 의 답은?' },
        { step: 1, tipBar: '1단계(경보) · 6×2 먼저면 24÷12=2 폭발!' },
        { step: 2, tipBar: '2단계 · 곱·나 동갑! 앞 ① 24÷6=4 먼저!' },
        { step: 3, tipBar: '3단계 · ② 4 × 2 = 8! 왼쪽부터 차례대로 클리어!' },
      ];
    }
    if (lessonId === 'mixed5_priority_mul_over_add') {
      return [
        { step: 0, tipBar: '0단계 · 10 + 4 × 3, 더하기와 곱하기 대결!' },
        { step: 1, tipBar: '1단계(경보) · 14×3=42?! 서열 무시 땡!' },
        { step: 2, tipBar: '2단계 · 윗등급 왕관 × 먼저! ① 4 × 3 = 12!' },
        { step: 3, tipBar: '3단계 · ② 10 + 12 = 22 정답 완성!' },
      ];
    }
    if (lessonId === 'mixed5_four_ops_no_bracket') {
      return [
        { step: 0, tipBar: '0단계 · 긴 식도 순서 번호부터 적으면 끝!' },
        { step: 1, tipBar: '1단계(경보) · 번호 없이 마구 풀면 답이 폭발! 삐용!' },
        { step: 2, tipBar: '2단계 · ① 괄호(8) → ② 8×2=16, 12÷4=3!' },
        { step: 3, tipBar: '3단계 · ③ 28−16+3 = 12+3 = 15 클리어!' },
      ];
    }
    if (lessonId === 'mixed5_nested_brackets') {
      return [
        { step: 0, tipBar: '0단계 · 36 ÷ {2 × (7−4)}, 양파 껍질 괄호!' },
        { step: 1, tipBar: '1단계(경보) · 바깥 36÷2부터 뜯으면 막혀요! 삐용!' },
        { step: 2, tipBar: '2단계 · ① (7−4)=3 → ② {2×3}=6!' },
        { step: 3, tipBar: '3단계 · ③ 바깥 36 ÷ 6 = 6 깔끔 탈출 성공!' },
      ];
    }
    if (lessonId === 'mixed5_drop_bracket_trap') {
      return [
        { step: 0, tipBar: '0단계 · 사탕 12+8개를 합쳐 4명에게 나누면?' },
        { step: 1, tipBar: '1단계(경보) · 12+8÷4=14?! 괄호 누락 땡!' },
        { step: 2, tipBar: '2단계 · ( ) 방패 출동! 먼저 합친 (12+8) 보호!' },
        { step: 3, tipBar: '3단계 · (12+8)÷4 = 20÷4 = 5개 완성!' },
      ];
    }
    return [
      { step: 0, tipBar: '0단계 · 보스! 30 − □ × 4 = 10 의 □는?' },
      { step: 1, tipBar: '1단계(경보) · 앞의 30−□ 먼저 떼어내면 폭발! 삐용!' },
      { step: 2, tipBar: '2단계 · [□×4] 덩어리! 30−[20]=10!' },
      { step: 3, tipBar: '3단계 · □×4=20 → □=20÷4=5 격파!' },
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
    const baseMs = step === 0 ? 1800 : step === 1 ? 3500 : step === 2 ? 4100 : 4100;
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
          if (prog >= 0.05) fireOnce('m5_s0_jump', 'jump', 0.05);
          if (prog >= 0.5) fireOnce('m5_s0_boing', 'boing', 0.5);
        } else if (step === 1) {
          if (prog >= 0.06) fireOnce('m5_s1_jump', 'jump', 0.06);
          if (prog >= 0.25) fireOnce('m5_s1_bonk', 'bonk', 0.25);
          if (prog >= 0.52) fireOnce('m5_s1_boing', 'boing', 0.52);
          if (prog >= 0.58) fireOnce('m5_s1_siren', 'siren', 0.58);
        } else if (step === 2) {
          if (prog >= 0.04) fireOnce('m5_s2_j', 'jump', 0.04);
          if (prog >= 0.28) fireOnce('m5_s2_pop', 'pop', 0.28);
          if (prog >= 0.52) fireOnce('m5_s2_whoosh', 'whoosh', 0.52);
          if (prog >= 0.8) fireOnce('m5_s2_ding', 'ding', 0.8);
        } else if (step === 3) {
          if (prog >= 0.05) fireOnce('m5_s3_j', 'jump', 0.05);
          if (prog >= 0.36) fireOnce('m5_s3_whoosh', 'whoosh', 0.36);
          if (prog >= 0.68) fireOnce('m5_s3_ding', 'ding', 0.68);
          if (prog >= 0.76) fireOnce('m5_s3_win', 'fanfare', 0.76);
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
  const isChampion = step === maxStep && p >= 0.74;
  const showRedSirenNow = step === 1 && p >= 0.54;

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
            aria-label={`${config.problemLabel} 3:4 제이맨 혼합계산 쇼츠`}
          >
            <defs>
              <linearGradient id="m5-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#DDD6FE" />
                <stop offset="55%" stopColor="#EEF2FF" />
                <stop offset="100%" stopColor="#FFFBEB" />
              </linearGradient>
              <linearGradient id="m5-night" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0F172A" />
                <stop offset="100%" stopColor="#1E1B4B" />
              </linearGradient>
            </defs>

            <rect x="0" y="0" width="360" height="480" fill={isChampion ? 'url(#m5-night)' : 'url(#m5-sky)'} />

            {isChampion && (
              <g opacity="0.34">
                <polygon points="180,240 0,0 75,0" fill="#4C1D95" />
                <polygon points="180,240 135,0 225,0" fill="#5B21B6" />
                <polygon points="180,240 285,0 360,0" fill="#4C1D95" />
                <polygon points="180,240 360,120 360,220" fill="#3B0764" />
                <polygon points="180,240 0,120 0,220" fill="#3B0764" />
              </g>
            )}

            {!isChampion && (
              <g fill="#FFFFFF" opacity="0.78">
                <ellipse cx="64" cy="70" rx="30" ry="13" />
                <ellipse cx="86" cy="64" rx="20" ry="11" />
                <ellipse cx="294" cy="64" rx="32" ry="14" />
                <ellipse cx="316" cy="70" rx="20" ry="10" />
              </g>
            )}

            <text x="16" y="26" className="font-game" fontSize="12" fill={isChampion ? GOLD_SUM : '#1E1B4B'}>
              {config.shortTag}
            </text>

            <text x="332" y="26" textAnchor="end" className="font-mono-num font-bold" fontSize="10.5" fill={isChampion ? '#94A3B8' : '#4338CA'}>
              haebolclass
            </text>
            <g transform="translate(343, 21) scale(0.3)">
              <circle cx="0" cy="0" r="11" fill="none" stroke={isChampion ? GOLD_SUM : '#4338CA'} strokeWidth="4" />
              <line x1="0" y1="11" x2="0" y2="28" stroke={isChampion ? GOLD_SUM : '#4338CA'} strokeWidth="4" />
              <line x1="-10" y1="18" x2="10" y2="14" stroke={isChampion ? GOLD_SUM : '#4338CA'} strokeWidth="4" />
            </g>

            {/* Hills */}
            <path d="M 0 388 Q 100 374 200 385 T 360 378 L 360 480 L 0 480 Z" fill={isChampion ? '#1E293B' : '#A78BFA'} opacity={isChampion ? 1 : 0.45} />
            <path d="M 0 404 Q 150 394 360 402 L 360 480 L 0 480 Z" fill={isChampion ? '#0F172A' : '#7C3AED'} opacity={isChampion ? 1 : 0.25} />
            <line x1="0" y1="398" x2="360" y2="398" stroke={isChampion ? '#334155' : '#6D28D9'} strokeWidth="1.5" opacity="0.25" />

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

            {lessonId === 'mixed5_add_sub_order'
              ? renderAddSubOrderScene(step, p, isChampion, blinkOn)
              : lessonId === 'mixed5_mul_div_trap'
              ? renderMulDivTrapScene(step, p, isChampion, blinkOn)
              : lessonId === 'mixed5_priority_mul_over_add'
              ? renderPriorityMulScene(step, p, isChampion, blinkOn)
              : lessonId === 'mixed5_four_ops_no_bracket'
              ? renderFourOpsScene(step, p, isChampion, blinkOn)
              : lessonId === 'mixed5_nested_brackets'
              ? renderNestedBracketsScene(step, p, isChampion, blinkOn)
              : lessonId === 'mixed5_drop_bracket_trap'
              ? renderDropBracketScene(step, p, isChampion, blinkOn)
              : renderBossScene(step, p, isChampion, blinkOn)}

            {/* Bottom TIP Bar */}
            <g transform="translate(12, 438)">
              <rect x="0" y="0" width="336" height="32" rx="6" fill="#0F172A" stroke="#4C1D95" strokeWidth="1.6" />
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
// SHARED BIBLE HELPERS: BRIDGE, BADGE, CROWN, BURST, CARD, KINETIC J-MAN
// ============================================================================
function renderStepBadge(cx: number, cy: number, num: string, bg: string, scale = 1) {
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
      <circle cx="0" cy="0" r="10.5" fill={bg} stroke={INK} strokeWidth="2" />
      <text x="0" y="4" textAnchor="middle" className="font-game" fontSize="11.5" fill="#FFFFFF">
        {num}
      </text>
    </g>
  );
}

function renderOrderBridge(
  x1: number,
  x2: number,
  yTop: number,
  dropH: number,
  color: string,
  progress: number,
  dashed = false
) {
  const mx = (x1 + x2) / 2;
  const yBot = yTop + dropH;
  const d = `M ${x1} ${yTop} L ${x1} ${yBot - 6} Q ${x1} ${yBot} ${x1 + 6} ${yBot} L ${x2 - 6} ${yBot} Q ${x2} ${yBot} ${x2} ${yBot - 6} L ${x2} ${yTop}`;
  return (
    <g opacity={clamp01(progress * 1.6)}>
      <path
        d={d}
        fill="none"
        stroke={color}
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeDasharray={dashed ? '6 4' : undefined}
      />
      <circle cx={mx} cy={yBot} r="3.5" fill={color} />
    </g>
  );
}

function renderCrown(cx: number, cy: number, scale = 1) {
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${scale})`}>
      <path
        d="M -11 6 L -13 -5 L -5 0 L 0 -8 L 5 0 L 13 -5 L 11 6 Z"
        fill={GOLD_SUM}
        stroke={INK}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </g>
  );
}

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
        const r1 = lerp(8, 22, grow);
        const r2 = lerp(16, 40, grow);
        return (
          <line
            key={deg}
            x1={Math.cos(rad) * r1}
            y1={Math.sin(rad) * r1}
            x2={Math.cos(rad) * r2}
            y2={Math.sin(rad) * r2}
            stroke={deg % 90 === 0 ? stroke : color}
            strokeWidth={deg % 90 === 0 ? 4 : 2.8}
            strokeLinecap="round"
          />
        );
      })}
      <circle cx="0" cy="0" r={lerp(12, 24, grow)} fill="#FEF08A" stroke={stroke} strokeWidth="2.5" opacity={0.88} />
      <text x="0" y="6" textAnchor="middle" className="font-game" fontSize={lerp(14, 21, grow)} fill={stroke}>
        {label}
      </text>
    </g>
  );
}

function renderChampionSparks(cx: number, cy: number, p: number) {
  const pts = [
    { a: -135, r: 58, c: GOLD_SUM },
    { a: -90, r: 66, c: '#C4B5FD' },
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
        fill={opts?.color ?? VIOLET_P}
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
          stroke={VIOLET_P}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      )}
      <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke={strokeCol} strokeWidth="2.8" />
      <path d="M 0 -14 C -2 -23, 8 -23, 5 -14" fill="none" stroke={strokeCol} strokeWidth="2.4" strokeLinecap="round" />
      {!isChampion && <rect x="-13" y="-6.5" width="26" height="4.2" rx="1" fill={VIOLET_P} />}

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
      <ellipse cx={footL.x} cy={footL.y + 1.5} rx="4.8" ry="2.8" fill={isChampion ? GOLD_SUM : VIOLET_P} stroke={INK} strokeWidth="1.2" />
      <ellipse cx={footR.x} cy={footR.y + 1.5} rx="4.8" ry="2.8" fill={isChampion ? GOLD_SUM : VIOLET_P} stroke={INK} strokeWidth="1.2" />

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
// ① 덧·뺄셈 순서: 15 − 6 + 4 = 13
// ============================================================================
function renderAddSubOrderScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const sh = step === 1 ? stageShake(p, 0.25, 7) : { x: 0, y: 0 };

  const s0Hop = seg(p, 0.08, 0.88);
  const s0X = lerp(96, 260, easeInOutQuad(s0Hop));
  const s0Y = 104 + arcY(s0Hop < 0.5 ? s0Hop * 2 : (s0Hop - 0.5) * 2, 24);

  const s1Run = seg(p, 0.04, 0.24);
  const s1Hit = p >= 0.24 && p < 0.45;
  const s1Kick = seg(p, 0.25, 0.8);
  const s1X = p < 0.24 ? lerp(58, 224, easeOutCubic(s1Run)) : 224;
  const s1Y = p < 0.24 ? 196 + arcY(s1Run, 34) : 196;

  const s2T = seg(p, 0.08, 0.52);
  const placed9 = p >= 0.52;
  const s2X = p < 0.52 ? lerp(58, 138, easeInOutQuad(s2T)) : lerp(138, 248, seg(p, 0.56, 0.9));
  const s2Y = p < 0.52 ? 236 + arcY(s2T, 34) : 236 + arcY(seg(p, 0.56, 0.9), 26);

  const s3Carry = seg(p, 0.06, 0.44);
  const s3Slam = seg(p, 0.44, 0.66);
  const s3Win = seg(p, 0.7, 1);
  const s3X = p < 0.44 ? lerp(72, 180, easeInOutQuad(s3Carry)) : 180;
  const s3Y = p < 0.44 ? 336 + arcY(s3Carry, 36) : 336 + arcY(s3Win, 28);

  const numCol = isChampion ? '#FFFFFF' : INK;

  return (
    <g transform={`translate(${sh.x}, ${sh.y})`}>
      <text x="180" y="68" textAnchor="middle" className="font-game" fontSize="18.5" fill={isChampion ? GOLD_SUM : INK}>
        동갑내기! 왼쪽부터 차례대로
      </text>

      {/* Main equation */}
      <text x="102" y="156" textAnchor="middle" className="font-game" fontSize="34" fill={numCol}>
        15
      </text>
      <text x="148" y="155" textAnchor="middle" className="font-game" fontSize="30" fill={step >= 2 ? BLUE_P : RED_WARN}>
        −
      </text>
      <text x="190" y="156" textAnchor="middle" className="font-game" fontSize="34" fill={numCol}>
        6
      </text>
      <text x="228" y="155" textAnchor="middle" className="font-game" fontSize="30" fill={step === 1 ? RED_WARN : EMERALD_P}>
        +
      </text>
      <text x="266" y="156" textAnchor="middle" className="font-game" fontSize="34" fill={numCol}>
        4
      </text>

      {/* Step 1: bonk wrong 6+4 bridge */}
      {step === 1 && (
        <g transform={`translate(${228 + s1Kick * 185}, ${222 - s1Kick * 100}) rotate(${s1Kick * 155})`} opacity={p > 0.72 ? 0 : 1}>
          <rect x="-102" y="-18" width="204" height="36" rx="9" fill={blinkOn ? '#FEE2E2' : '#FFFFFF'} stroke={RED_WARN} strokeWidth="2.8" />
          <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="14.5" fill={RED_WARN}>
            6+4 먼저 → 15−10=5?!
          </text>
        </g>
      )}
      {step === 1 && p >= 0.5 && (
        <text x="180" y="248" textAnchor="middle" className="font-game" fontSize="16" fill={RED_WARN}>
          6+4 유혹 노노! 왼쪽부터!
        </text>
      )}

      {/* Step 2 & 3: correct ① bridge 15 - 6 = 9 */}
      {step >= 2 && (
        <g>
          {renderOrderBridge(102, 190, 166, 28, isChampion ? '#7DD3FC' : BLUE_P, 1)}
          {renderStepBadge(146, 194, '1', BLUE_P, step === 2 ? 1.05 : 0.95)}
          {(step === 3 || placed9) && (() => {
            const st = step === 2 ? slamScale(seg(p, 0.52, 0.74)) : { sx: 1, sy: 1 };
            return (
              <g transform={`translate(146, 236) scale(${st.sx}, ${st.sy})`}>
                <rect x="-26" y="-19" width="52" height="38" rx="9" fill="#DBEAFE" stroke={BLUE_P} strokeWidth="2.8" />
                <text x="0" y="8" textAnchor="middle" className="font-game" fontSize="24" fill={BLUE_P}>
                  9
                </text>
              </g>
            );
          })()}
          <text x="228" y="245" textAnchor="middle" className="font-game" fontSize="28" fill={isChampion ? '#6EE7B7' : EMERALD_P}>
            + 4
          </text>
        </g>
      )}

      {/* Step 3 final stamp */}
      {step === 3 && p >= 0.44 && (() => {
        const st = slamScale(s3Slam);
        return (
          <g transform={`translate(180, 314) scale(${st.sx}, ${st.sy})`}>
            <rect x="-112" y="-20" width="224" height="38" rx="10" fill={isChampion ? GOLD_SUM : '#EDE9FE'} stroke={INK} strokeWidth="3" />
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>
              9 + 4 = 13 완성!
            </text>
          </g>
        );
      })()}

      {step === 1 && renderImpactBurst(228, 178, seg(p, 0.25, 0.56), '빡!')}
      {step === 2 && renderImpactBurst(146, 236, seg(p, 0.52, 0.74), '탁!', '#BFDBFE', BLUE_P)}
      {step === 3 && renderImpactBurst(180, 314, seg(p, 0.46, 0.7), '팡!', GOLD_SUM, VIOLET_P)}
      {isChampion && renderChampionSparks(180, 352, p)}

      {step === 0 && renderJollaman({ x: s0X, y: s0Y, pose: 'jump', phase: p, facing: 1, scale: 0.74 })}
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
        pose: !placed9 ? 'carry' : 'jump',
        phase: p,
        facing: 1,
        scale: 0.78,
        carryNode: !placed9 ? renderMiniCard('9', { w: 40, h: 28, bg: '#DBEAFE', border: BLUE_P, color: BLUE_P, fontSize: 17 }) : undefined,
      })}
      {step === 3 && renderJollaman({
        x: s3X,
        y: s3Y + 18,
        pose: isChampion ? 'cheer' : p < 0.44 ? 'carry' : 'jump',
        phase: p,
        isChampion,
        scale: 0.84,
        carryNode: p < 0.44 ? renderMiniCard('13!', { w: 48, h: 28, bg: '#FEF08A', border: INK, color: INK, fontSize: 16 }) : undefined,
      })}
    </g>
  );
}

// ============================================================================
// ② 곱·나 순서 (전국 오답 1위): 24 ÷ 6 × 2 = 8
// ============================================================================
function renderMulDivTrapScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const sh = step === 1 ? stageShake(p, 0.25, 7) : { x: 0, y: 0 };

  const s0Hop = seg(p, 0.08, 0.88);
  const s0X = lerp(100, 260, easeInOutQuad(s0Hop));
  const s0Y = 104 + arcY(s0Hop, 28);

  const s1Run = seg(p, 0.04, 0.24);
  const s1Hit = p >= 0.24 && p < 0.45;
  const s1Kick = seg(p, 0.25, 0.8);
  const s1X = p < 0.24 ? lerp(58, 224, easeOutCubic(s1Run)) : 224;
  const s1Y = p < 0.24 ? 196 + arcY(s1Run, 34) : 196;

  const s2T = seg(p, 0.08, 0.52);
  const placed4 = p >= 0.52;
  const s2X = p < 0.52 ? lerp(58, 144, easeInOutQuad(s2T)) : lerp(144, 244, seg(p, 0.56, 0.9));
  const s2Y = p < 0.52 ? 236 + arcY(s2T, 34) : 236 + arcY(seg(p, 0.56, 0.9), 26);

  const s3Carry = seg(p, 0.06, 0.44);
  const s3Slam = seg(p, 0.44, 0.66);
  const s3Win = seg(p, 0.7, 1);
  const s3X = p < 0.44 ? lerp(72, 180, easeInOutQuad(s3Carry)) : 180;
  const s3Y = p < 0.44 ? 336 + arcY(s3Carry, 36) : 336 + arcY(s3Win, 28);

  const numCol = isChampion ? '#FFFFFF' : INK;

  return (
    <g transform={`translate(${sh.x}, ${sh.y})`}>
      <text x="180" y="68" textAnchor="middle" className="font-game" fontSize="18.5" fill={isChampion ? GOLD_SUM : INK}>
        곱·나도 동갑! 앞부터 차례대로
      </text>

      <text x="100" y="156" textAnchor="middle" className="font-game" fontSize="34" fill={numCol}>
        24
      </text>
      <text x="148" y="155" textAnchor="middle" className="font-game" fontSize="30" fill={step >= 2 ? VIOLET_P : BLUE_P}>
        ÷
      </text>
      <text x="190" y="156" textAnchor="middle" className="font-game" fontSize="34" fill={numCol}>
        6
      </text>
      <text x="228" y="155" textAnchor="middle" className="font-game" fontSize="30" fill={step === 1 ? RED_WARN : ORANGE_P}>
        ×
      </text>
      <text x="266" y="156" textAnchor="middle" className="font-game" fontSize="34" fill={numCol}>
        2
      </text>

      {step === 1 && (
        <g transform={`translate(${228 + s1Kick * 185}, ${222 - s1Kick * 100}) rotate(${s1Kick * 155})`} opacity={p > 0.72 ? 0 : 1}>
          <rect x="-104" y="-18" width="208" height="36" rx="9" fill={blinkOn ? '#FEE2E2' : '#FFFFFF'} stroke={RED_WARN} strokeWidth="2.8" />
          <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="14.5" fill={RED_WARN}>
            6×2 먼저 → 24÷12=2?!
          </text>
        </g>
      )}
      {step === 1 && p >= 0.5 && (
        <text x="180" y="248" textAnchor="middle" className="font-game" fontSize="16" fill={RED_WARN}>
          곱셈 새치기 금지! 24 ÷ 6 먼저!
        </text>
      )}

      {step >= 2 && (
        <g>
          {renderOrderBridge(100, 190, 166, 28, isChampion ? '#C4B5FD' : VIOLET_P, 1)}
          {renderStepBadge(145, 194, '1', VIOLET_P, step === 2 ? 1.05 : 0.95)}
          {(step === 3 || placed4) && (() => {
            const st = step === 2 ? slamScale(seg(p, 0.52, 0.74)) : { sx: 1, sy: 1 };
            return (
              <g transform={`translate(145, 236) scale(${st.sx}, ${st.sy})`}>
                <rect x="-26" y="-19" width="52" height="38" rx="9" fill="#EDE9FE" stroke={VIOLET_P} strokeWidth="2.8" />
                <text x="0" y="8" textAnchor="middle" className="font-game" fontSize="24" fill={VIOLET_P}>
                  4
                </text>
              </g>
            );
          })()}
          <text x="228" y="245" textAnchor="middle" className="font-game" fontSize="28" fill={isChampion ? '#FDE047' : ORANGE_P}>
            × 2
          </text>
        </g>
      )}

      {step === 3 && p >= 0.44 && (() => {
        const st = slamScale(s3Slam);
        return (
          <g transform={`translate(180, 314) scale(${st.sx}, ${st.sy})`}>
            <rect x="-112" y="-20" width="224" height="38" rx="10" fill={isChampion ? GOLD_SUM : '#EDE9FE'} stroke={INK} strokeWidth="3" />
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>
              4 × 2 = 8 완성!
            </text>
          </g>
        );
      })()}

      {step === 1 && renderImpactBurst(228, 178, seg(p, 0.25, 0.56), '쾅!')}
      {step === 2 && renderImpactBurst(145, 236, seg(p, 0.52, 0.74), '탁!', '#DDD6FE', VIOLET_P)}
      {step === 3 && renderImpactBurst(180, 314, seg(p, 0.46, 0.7), '팡!', GOLD_SUM, VIOLET_P)}
      {isChampion && renderChampionSparks(180, 352, p)}

      {step === 0 && renderJollaman({ x: s0X, y: s0Y, pose: 'jump', phase: p, facing: 1, scale: 0.74 })}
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
        pose: !placed4 ? 'carry' : 'jump',
        phase: p,
        facing: 1,
        scale: 0.78,
        carryNode: !placed4 ? renderMiniCard('4', { w: 40, h: 28, bg: '#EDE9FE', border: VIOLET_P, color: VIOLET_P, fontSize: 17 }) : undefined,
      })}
      {step === 3 && renderJollaman({
        x: s3X,
        y: s3Y + 18,
        pose: isChampion ? 'cheer' : p < 0.44 ? 'carry' : 'jump',
        phase: p,
        isChampion,
        scale: 0.84,
        carryNode: p < 0.44 ? renderMiniCard('8!', { w: 44, h: 28, bg: '#FEF08A', border: INK, color: INK, fontSize: 16 }) : undefined,
      })}
    </g>
  );
}

// ============================================================================
// ③ 곱·나 우선권: 10 + 4 × 3 = 22
// ============================================================================
function renderPriorityMulScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const sh = step === 1 ? stageShake(p, 0.25, 7) : { x: 0, y: 0 };

  const s0Hop = seg(p, 0.08, 0.88);
  const s0X = lerp(102, 232, easeInOutQuad(s0Hop));
  const s0Y = 104 + arcY(s0Hop, 26);

  const s1Run = seg(p, 0.04, 0.24);
  const s1Hit = p >= 0.24 && p < 0.45;
  const s1Kick = seg(p, 0.25, 0.8);
  const s1X = p < 0.24 ? lerp(58, 146, easeOutCubic(s1Run)) : 146;
  const s1Y = p < 0.24 ? 196 + arcY(s1Run, 34) : 196;

  const s2T = seg(p, 0.08, 0.52);
  const placed12 = p >= 0.52;
  const s2X = p < 0.52 ? lerp(294, 224, easeInOutQuad(s2T)) : lerp(224, 128, seg(p, 0.56, 0.9));
  const s2Y = p < 0.52 ? 236 + arcY(s2T, 34) : 236 + arcY(seg(p, 0.56, 0.9), 26);

  const s3Carry = seg(p, 0.06, 0.44);
  const s3Slam = seg(p, 0.44, 0.66);
  const s3Win = seg(p, 0.7, 1);
  const s3X = p < 0.44 ? lerp(260, 180, easeInOutQuad(s3Carry)) : 180;
  const s3Y = p < 0.44 ? 336 + arcY(s3Carry, 36) : 336 + arcY(s3Win, 28);

  const numCol = isChampion ? '#FFFFFF' : INK;

  return (
    <g transform={`translate(${sh.x}, ${sh.y})`}>
      <text x="180" y="68" textAnchor="middle" className="font-game" fontSize="18.5" fill={isChampion ? GOLD_SUM : INK}>
        곱셈(×)에 왕관! 먼저 계산해
      </text>

      {renderCrown(228, 124, 1.05)}
      <text x="102" y="158" textAnchor="middle" className="font-game" fontSize="34" fill={numCol}>
        10
      </text>
      <text x="148" y="157" textAnchor="middle" className="font-game" fontSize="30" fill={step === 1 ? RED_WARN : EMERALD_P}>
        +
      </text>
      <text x="190" y="158" textAnchor="middle" className="font-game" fontSize="34" fill={numCol}>
        4
      </text>
      <text x="228" y="157" textAnchor="middle" className="font-game" fontSize="30" fill={ORANGE_P}>
        ×
      </text>
      <text x="266" y="158" textAnchor="middle" className="font-game" fontSize="34" fill={numCol}>
        3
      </text>

      {step === 1 && (
        <g transform={`translate(${146 - s1Kick * 165}, ${222 - s1Kick * 100}) rotate(${-s1Kick * 155})`} opacity={p > 0.72 ? 0 : 1}>
          <rect x="-104" y="-18" width="208" height="36" rx="9" fill={blinkOn ? '#FEE2E2' : '#FFFFFF'} stroke={RED_WARN} strokeWidth="2.8" />
          <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="14.5" fill={RED_WARN}>
            10+4 먼저 → 14×3=42?!
          </text>
        </g>
      )}
      {step === 1 && p >= 0.5 && (
        <text x="180" y="248" textAnchor="middle" className="font-game" fontSize="16" fill={RED_WARN}>
          윗등급 × 먼저! + 는 대기!
        </text>
      )}

      {step >= 2 && (
        <g>
          {renderOrderBridge(190, 266, 168, 28, ORANGE_P, 1)}
          {renderStepBadge(228, 196, '1', ORANGE_P, step === 2 ? 1.05 : 0.95)}
          <text x="134" y="245" textAnchor="middle" className="font-game" fontSize="28" fill={isChampion ? '#6EE7B7' : EMERALD_P}>
            10 +
          </text>
          {(step === 3 || placed12) && (() => {
            const st = step === 2 ? slamScale(seg(p, 0.52, 0.74)) : { sx: 1, sy: 1 };
            return (
              <g transform={`translate(228, 236) scale(${st.sx}, ${st.sy})`}>
                <rect x="-30" y="-19" width="60" height="38" rx="9" fill="#FFEDD5" stroke={ORANGE_P} strokeWidth="2.8" />
                <text x="0" y="8" textAnchor="middle" className="font-game" fontSize="24" fill={ORANGE_P}>
                  12
                </text>
              </g>
            );
          })()}
        </g>
      )}

      {step === 3 && p >= 0.44 && (() => {
        const st = slamScale(s3Slam);
        return (
          <g transform={`translate(180, 314) scale(${st.sx}, ${st.sy})`}>
            <rect x="-118" y="-20" width="236" height="38" rx="10" fill={isChampion ? GOLD_SUM : '#EDE9FE'} stroke={INK} strokeWidth="3" />
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>
              10 + 12 = 22 완성!
            </text>
          </g>
        );
      })()}

      {step === 1 && renderImpactBurst(146, 178, seg(p, 0.25, 0.56), '빡!')}
      {step === 2 && renderImpactBurst(228, 236, seg(p, 0.52, 0.74), '탁!', '#FED7AA', ORANGE_P)}
      {step === 3 && renderImpactBurst(180, 314, seg(p, 0.46, 0.7), '팡!', GOLD_SUM, VIOLET_P)}
      {isChampion && renderChampionSparks(180, 352, p)}

      {step === 0 && renderJollaman({ x: s0X, y: s0Y, pose: 'jump', phase: p, facing: 1, scale: 0.74 })}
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
        pose: !placed12 ? 'carry' : 'jump',
        phase: p,
        facing: -1,
        scale: 0.78,
        carryNode: !placed12 ? renderMiniCard('12', { w: 46, h: 28, bg: '#FFEDD5', border: ORANGE_P, color: ORANGE_P, fontSize: 17 }) : undefined,
      })}
      {step === 3 && renderJollaman({
        x: s3X,
        y: s3Y + 18,
        pose: isChampion ? 'cheer' : p < 0.44 ? 'carry' : 'jump',
        phase: p,
        isChampion,
        facing: p < 0.44 ? -1 : 1,
        scale: 0.84,
        carryNode: p < 0.44 ? renderMiniCard('22!', { w: 48, h: 28, bg: '#FEF08A', border: INK, color: INK, fontSize: 16 }) : undefined,
      })}
    </g>
  );
}

// ============================================================================
// ④ 사칙연산 3계명: 28 − (3+5)×2 + 12÷4 = 15
// ============================================================================
function renderFourOpsScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const sh = step === 1 ? stageShake(p, 0.25, 7) : { x: 0, y: 0 };

  const s0Hop = seg(p, 0.08, 0.88);
  const s0X = lerp(62, 298, easeInOutQuad(s0Hop));
  const s0Y = 104 + arcY(s0Hop, 26);

  const s1Run = seg(p, 0.05, 0.24);
  const s1Hit = p >= 0.24 && p < 0.45;
  const s1Kick = seg(p, 0.25, 0.8);
  const s1X = p < 0.24 ? lerp(58, 224, easeOutCubic(s1Run)) : 224;
  const s1Y = p < 0.24 ? 196 + arcY(s1Run, 34) : 196;

  const c16 = seg(p, 0.08, 0.44);
  const c3 = seg(p, 0.48, 0.84);
  const placed16 = p >= 0.44;
  const placed3 = p >= 0.84;
  const s2X = p < 0.44 ? lerp(110, 174, easeInOutQuad(c16)) : lerp(174, 274, easeInOutQuad(c3));
  const s2Y = 236 + arcY(p < 0.44 ? c16 : c3, 28);

  const s3Carry = seg(p, 0.06, 0.44);
  const s3Slam = seg(p, 0.44, 0.66);
  const s3Win = seg(p, 0.7, 1);
  const s3X = p < 0.44 ? lerp(76, 180, easeInOutQuad(s3Carry)) : 180;
  const s3Y = p < 0.44 ? 336 + arcY(s3Carry, 36) : 336 + arcY(s3Win, 28);

  const numCol = isChampion ? '#FFFFFF' : INK;

  return (
    <g transform={`translate(${sh.x}, ${sh.y})`}>
      <text x="180" y="66" textAnchor="middle" className="font-game" fontSize="18" fill={isChampion ? GOLD_SUM : INK}>
        ①괄호 → ②곱·나 → ③덧·뺄
      </text>

      <text x="180" y="150" textAnchor="middle" className="font-game" fontSize="22" fill={numCol}>
        28 − (3+5)×2 + 12÷4
      </text>

      {step >= 2 && (
        <g>
          {renderStepBadge(136, 118, '1', VIOLET_P, 0.95)}
          {renderStepBadge(196, 118, '2', ORANGE_P, 0.95)}
          {renderStepBadge(274, 118, '2', ORANGE_P, 0.95)}
        </g>
      )}

      {step === 1 && (
        <g transform={`translate(${180 + s1Kick * 195}, ${222 - s1Kick * 100}) rotate(${s1Kick * 155})`} opacity={p > 0.72 ? 0 : 1}>
          <rect x="-102" y="-18" width="204" height="36" rx="9" fill={blinkOn ? '#FEE2E2' : '#FFFFFF'} stroke={RED_WARN} strokeWidth="2.8" />
          <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="14.5" fill={RED_WARN}>
            순서 없이 마구 계산?! 땡!
          </text>
        </g>
      )}
      {step === 1 && p >= 0.5 && (
        <text x="180" y="248" textAnchor="middle" className="font-game" fontSize="15.5" fill={RED_WARN}>
          ① (3+5)=8 번호부터 매겨!
        </text>
      )}

      {step >= 2 && (
        <g>
          <text x="90" y="242" textAnchor="middle" className="font-game" fontSize="26" fill={numCol}>
            28 −
          </text>
          {(step === 3 || placed16) && (() => {
            const st = step === 2 ? slamScale(seg(p, 0.44, 0.66)) : { sx: 1, sy: 1 };
            return (
              <g transform={`translate(174, 234) scale(${st.sx}, ${st.sy})`}>
                <rect x="-28" y="-19" width="56" height="36" rx="8" fill="#FFEDD5" stroke={ORANGE_P} strokeWidth="2.6" />
                <text x="0" y="7" textAnchor="middle" className="font-game" fontSize="22" fill={ORANGE_P}>
                  16
                </text>
              </g>
            );
          })()}
          <text x="228" y="242" textAnchor="middle" className="font-game" fontSize="24" fill={isChampion ? '#6EE7B7' : EMERALD_P}>
            +
          </text>
          {(step === 3 || placed3) && (() => {
            const st = step === 2 ? slamScale(seg(p, 0.84, 1)) : { sx: 1, sy: 1 };
            return (
              <g transform={`translate(274, 234) scale(${st.sx}, ${st.sy})`}>
                <rect x="-26" y="-19" width="52" height="36" rx="8" fill="#ECFDF5" stroke={EMERALD_P} strokeWidth="2.6" />
                <text x="0" y="7" textAnchor="middle" className="font-game" fontSize="22" fill={EMERALD_P}>
                  3
                </text>
              </g>
            );
          })()}
        </g>
      )}

      {step === 3 && p >= 0.44 && (() => {
        const st = slamScale(s3Slam);
        return (
          <g transform={`translate(180, 314) scale(${st.sx}, ${st.sy})`}>
            <rect x="-126" y="-20" width="252" height="38" rx="10" fill={isChampion ? GOLD_SUM : '#EDE9FE'} stroke={INK} strokeWidth="3" />
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="17" fill={INK}>
              12 + 3 = 15 클리어!
            </text>
          </g>
        );
      })()}

      {step === 1 && renderImpactBurst(208, 198, seg(p, 0.25, 0.56), '쾅!')}
      {step === 2 && renderImpactBurst(174, 234, seg(p, 0.44, 0.66), '탁!', '#FED7AA', ORANGE_P)}
      {step === 2 && renderImpactBurst(274, 234, seg(p, 0.84, 1), '탁!', '#A7F3D0', EMERALD_P)}
      {step === 3 && renderImpactBurst(180, 314, seg(p, 0.46, 0.7), '팡!', GOLD_SUM, VIOLET_P)}
      {isChampion && renderChampionSparks(180, 352, p)}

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
        carryNode: !placed16
          ? renderMiniCard('16', { w: 46, h: 28, bg: '#FFEDD5', border: ORANGE_P, color: ORANGE_P, fontSize: 16 })
          : !placed3
          ? renderMiniCard('3', { w: 40, h: 28, bg: '#ECFDF5', border: EMERALD_P, color: EMERALD_P, fontSize: 16 })
          : undefined,
      })}
      {step === 3 && renderJollaman({
        x: s3X,
        y: s3Y + 18,
        pose: isChampion ? 'cheer' : p < 0.44 ? 'carry' : 'jump',
        phase: p,
        isChampion,
        scale: 0.84,
        carryNode: p < 0.44 ? renderMiniCard('15!', { w: 48, h: 28, bg: '#FEF08A', border: INK, color: INK, fontSize: 16 }) : undefined,
      })}
    </g>
  );
}

// ============================================================================
// ⑤ 겹괄호 탈출: 36 ÷ {2 × (7−4)} = 6
// ============================================================================
function renderNestedBracketsScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const sh = step === 1 ? stageShake(p, 0.25, 7) : { x: 0, y: 0 };

  const s0Hop = seg(p, 0.08, 0.88);
  const s0X = lerp(90, 260, easeInOutQuad(s0Hop));
  const s0Y = 104 + arcY(s0Hop, 28);

  const s1Run = seg(p, 0.04, 0.24);
  const s1Hit = p >= 0.24 && p < 0.45;
  const s1Kick = seg(p, 0.25, 0.8);
  const s1X = p < 0.24 ? lerp(280, 128, easeOutCubic(s1Run)) : 128;
  const s1Y = p < 0.24 ? 196 + arcY(s1Run, 34) : 196;

  const c3 = seg(p, 0.06, 0.42);
  const c6 = seg(p, 0.48, 0.84);
  const placed3 = p >= 0.42;
  const placed6 = p >= 0.84;
  const s2X = p < 0.42 ? lerp(290, 232, easeInOutQuad(c3)) : lerp(232, 180, easeInOutQuad(c6));
  const s2Y = 236 + arcY(p < 0.42 ? c3 : c6, 28);

  const s3Carry = seg(p, 0.06, 0.44);
  const s3Slam = seg(p, 0.44, 0.66);
  const s3Win = seg(p, 0.7, 1);
  const s3X = p < 0.44 ? lerp(80, 180, easeInOutQuad(s3Carry)) : 180;
  const s3Y = p < 0.44 ? 336 + arcY(s3Carry, 36) : 336 + arcY(s3Win, 28);

  const numCol = isChampion ? '#FFFFFF' : INK;

  return (
    <g transform={`translate(${sh.x}, ${sh.y})`}>
      <text x="180" y="66" textAnchor="middle" className="font-game" fontSize="18" fill={isChampion ? GOLD_SUM : INK}>
        양파 껍질! 안쪽 ( )부터!
      </text>

      <text x="180" y="152" textAnchor="middle" className="font-game" fontSize="26" fill={numCol}>
        36 ÷ {'{2 × (7−4)}'}
      </text>
      {step >= 2 && (
        <g>
          {renderStepBadge(256, 118, '1', VIOLET_P, 0.95)}
          {renderStepBadge(196, 118, '2', BLUE_P, 0.95)}
        </g>
      )}

      {step === 1 && (
        <g transform={`translate(${126 - s1Kick * 165}, ${222 - s1Kick * 100}) rotate(${-s1Kick * 155})`} opacity={p > 0.72 ? 0 : 1}>
          <rect x="-86" y="-18" width="172" height="36" rx="9" fill={blinkOn ? '#FEE2E2' : '#FFFFFF'} stroke={RED_WARN} strokeWidth="2.8" />
          <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="14.5" fill={RED_WARN}>
            바깥 36÷2부터? 막힘!
          </text>
        </g>
      )}
      {step === 1 && p >= 0.5 && (
        <text x="180" y="248" textAnchor="middle" className="font-game" fontSize="16" fill={RED_WARN}>
          안쪽 (7−4) 먼저 까기!
        </text>
      )}

      {step >= 2 && (
        <g>
          <text x="180" y="240" textAnchor="middle" className="font-game" fontSize="23" fill={isChampion ? '#7DD3FC' : BLUE_P}>
            {placed6 || step === 3 ? '36 ÷ 6' : placed3 ? '36 ÷ {2 × 3}' : '36 ÷ {2 × ?}'}
          </text>
        </g>
      )}

      {step === 3 && p >= 0.44 && (() => {
        const st = slamScale(s3Slam);
        return (
          <g transform={`translate(180, 314) scale(${st.sx}, ${st.sy})`}>
            <rect x="-112" y="-20" width="224" height="38" rx="10" fill={isChampion ? GOLD_SUM : '#EDE9FE'} stroke={INK} strokeWidth="3" />
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>
              36 ÷ 6 = 6 탈출!
            </text>
          </g>
        );
      })()}

      {step === 1 && renderImpactBurst(126, 178, seg(p, 0.25, 0.56), '빡!')}
      {step === 2 && renderImpactBurst(232, 232, seg(p, 0.42, 0.64), '탁!', '#DDD6FE', VIOLET_P)}
      {step === 2 && renderImpactBurst(180, 232, seg(p, 0.84, 1), '탁!', '#BFDBFE', BLUE_P)}
      {step === 3 && renderImpactBurst(180, 314, seg(p, 0.46, 0.7), '팡!', GOLD_SUM, VIOLET_P)}
      {isChampion && renderChampionSparks(180, 352, p)}

      {step === 0 && renderJollaman({ x: s0X, y: s0Y, pose: 'jump', phase: p, facing: 1, scale: 0.72 })}
      {step === 1 && renderJollaman({
        x: s1X,
        y: s1Y + 26,
        pose: s1Hit ? 'bonk' : p < 0.24 ? 'jump' : 'panic',
        phase: p,
        facing: -1,
        bonkHammer: s1Hit,
        scale: 0.82,
      })}
      {step === 2 && renderJollaman({
        x: s2X,
        y: s2Y + 38,
        pose: 'carry',
        phase: p,
        facing: -1,
        scale: 0.76,
        carryNode: !placed3
          ? renderMiniCard('3', { w: 40, h: 28, bg: '#EDE9FE', border: VIOLET_P, color: VIOLET_P, fontSize: 17 })
          : !placed6
          ? renderMiniCard('6', { w: 40, h: 28, bg: '#DBEAFE', border: BLUE_P, color: BLUE_P, fontSize: 17 })
          : undefined,
      })}
      {step === 3 && renderJollaman({
        x: s3X,
        y: s3Y + 18,
        pose: isChampion ? 'cheer' : p < 0.44 ? 'carry' : 'jump',
        phase: p,
        isChampion,
        scale: 0.84,
        carryNode: p < 0.44 ? renderMiniCard('6!', { w: 44, h: 28, bg: '#FEF08A', border: INK, color: INK, fontSize: 16 }) : undefined,
      })}
    </g>
  );
}

// ============================================================================
// ⑥ 괄호 방패: (12 + 8) ÷ 4 = 5
// ============================================================================
function renderDropBracketScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const sh = step === 1 ? stageShake(p, 0.25, 7) : { x: 0, y: 0 };

  const s0Hop = seg(p, 0.08, 0.88);
  const s0X = lerp(96, 264, easeInOutQuad(s0Hop));
  const s0Y = 104 + arcY(s0Hop, 26);

  const s1Run = seg(p, 0.04, 0.24);
  const s1Hit = p >= 0.24 && p < 0.45;
  const s1Kick = seg(p, 0.25, 0.8);
  const s1X = p < 0.24 ? lerp(58, 210, easeOutCubic(s1Run)) : 210;
  const s1Y = p < 0.24 ? 196 + arcY(s1Run, 34) : 196;

  const s2T = seg(p, 0.08, 0.54);
  const shielded = p >= 0.54;
  const s2X = lerp(52, 146, easeInOutQuad(s2T));
  const s2Y = 236 + arcY(s2T, 34);

  const s3Carry = seg(p, 0.06, 0.44);
  const s3Slam = seg(p, 0.44, 0.66);
  const s3Win = seg(p, 0.7, 1);
  const s3X = p < 0.44 ? lerp(72, 180, easeInOutQuad(s3Carry)) : 180;
  const s3Y = p < 0.44 ? 336 + arcY(s3Carry, 36) : 336 + arcY(s3Win, 28);

  const numCol = isChampion ? '#FFFFFF' : INK;

  return (
    <g transform={`translate(${sh.x}, ${sh.y})`}>
      <text x="180" y="66" textAnchor="middle" className="font-game" fontSize="18" fill={isChampion ? GOLD_SUM : INK}>
        합쳐서 나눌 땐 ( ) 방패!
      </text>

      <text x="180" y="102" textAnchor="middle" className="font-game" fontSize="13.5" fill={isChampion ? '#C4B5FD' : VIOLET_P}>
        사탕 12개와 8개를 합쳐 4명에게 나누기
      </text>

      {/* Main expression */}
      {(step === 3 || shielded) ? (() => {
        const st = step === 2 ? slamScale(seg(p, 0.54, 0.76)) : { sx: 1, sy: 1 };
        return (
          <g transform={`translate(180, 158) scale(${st.sx}, ${st.sy})`}>
            <rect x="-118" y="-26" width="156" height="44" rx="12" fill={isChampion ? '#4C1D95' : '#EDE9FE'} stroke={isChampion ? GOLD_SUM : VIOLET_P} strokeWidth="3.2" />
            <text x="-40" y="8" textAnchor="middle" className="font-game" fontSize="29" fill={numCol}>
              (12 + 8)
            </text>
            <text x="76" y="8" textAnchor="middle" className="font-game" fontSize="29" fill={numCol}>
              ÷ 4
            </text>
          </g>
        );
      })() : (
        <text x="180" y="166" textAnchor="middle" className="font-game" fontSize="30" fill={numCol}>
          12 + 8 ÷ 4
        </text>
      )}

      {step === 1 && (
        <g transform={`translate(${180 + s1Kick * 185}, ${228 - s1Kick * 100}) rotate(${s1Kick * 155})`} opacity={p > 0.72 ? 0 : 1}>
          <rect x="-110" y="-18" width="220" height="36" rx="9" fill={blinkOn ? '#FEE2E2' : '#FFFFFF'} stroke={RED_WARN} strokeWidth="2.8" />
          <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="14.5" fill={RED_WARN}>
            12 + 2 = 14?! 괄호 누락!
          </text>
        </g>
      )}
      {step === 1 && p >= 0.5 && (
        <text x="180" y="252" textAnchor="middle" className="font-game" fontSize="16" fill={RED_WARN}>
          괄호 없으면 8÷4부터 계산돼!
        </text>
      )}

      {step === 2 && shielded && (
        <text x="180" y="232" textAnchor="middle" className="font-game" fontSize="18" fill={VIOLET_P}>
          (12 + 8) 방패 장착 완료!
        </text>
      )}

      {step === 3 && p >= 0.44 && (() => {
        const st = slamScale(s3Slam);
        return (
          <g transform={`translate(180, 314) scale(${st.sx}, ${st.sy})`}>
            <rect x="-118" y="-20" width="236" height="38" rx="10" fill={isChampion ? GOLD_SUM : '#EDE9FE'} stroke={INK} strokeWidth="3" />
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>
              20 ÷ 4 = 5개 완성!
            </text>
          </g>
        );
      })()}

      {step === 1 && renderImpactBurst(210, 178, seg(p, 0.25, 0.56), '쾅!')}
      {step === 2 && renderImpactBurst(130, 158, seg(p, 0.54, 0.78), '방패!', '#DDD6FE', VIOLET_P)}
      {step === 3 && renderImpactBurst(180, 314, seg(p, 0.46, 0.7), '팡!', GOLD_SUM, VIOLET_P)}
      {isChampion && renderChampionSparks(180, 352, p)}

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
        pose: !shielded ? 'carry' : 'cheer',
        phase: p,
        facing: 1,
        scale: 0.78,
        carryNode: !shielded ? renderMiniCard('(  )', { w: 48, h: 28, bg: '#FEF08A', border: VIOLET_P, color: VIOLET_P, fontSize: 16 }) : undefined,
      })}
      {step === 3 && renderJollaman({
        x: s3X,
        y: s3Y + 18,
        pose: isChampion ? 'cheer' : p < 0.44 ? 'carry' : 'jump',
        phase: p,
        isChampion,
        scale: 0.84,
        carryNode: p < 0.44 ? renderMiniCard('20÷4=5', { w: 72, h: 28, bg: '#FEF08A', border: INK, color: INK, fontSize: 13.5 }) : undefined,
      })}
    </g>
  );
}

// ============================================================================
// ⑦ □ 역산 보스: 30 − □ × 4 = 10 → □ = 5
// ============================================================================
function renderBossScene(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const sh = step === 1 ? stageShake(p, 0.25, 7) : { x: 0, y: 0 };

  const s0Hop = seg(p, 0.08, 0.88);
  const s0X = lerp(80, 280, easeInOutQuad(s0Hop));
  const s0Y = 104 + arcY(s0Hop, 26);

  const s1Run = seg(p, 0.04, 0.24);
  const s1Hit = p >= 0.24 && p < 0.45;
  const s1Kick = seg(p, 0.25, 0.8);
  const s1X = p < 0.24 ? lerp(58, 134, easeOutCubic(s1Run)) : 134;
  const s1Y = p < 0.24 ? 196 + arcY(s1Run, 34) : 196;

  const s2T = seg(p, 0.08, 0.52);
  const chunkLocked = p >= 0.52;
  const s2X = p < 0.52 ? lerp(58, 180, easeInOutQuad(s2T)) : 180;
  const s2Y = 236 + arcY(s2T, 34);

  const s3Carry = seg(p, 0.06, 0.44);
  const s3Slam = seg(p, 0.44, 0.66);
  const s3Win = seg(p, 0.7, 1);
  const s3X = p < 0.44 ? lerp(72, 180, easeInOutQuad(s3Carry)) : 180;
  const s3Y = p < 0.44 ? 336 + arcY(s3Carry, 36) : 336 + arcY(s3Win, 28);

  const numCol = isChampion ? '#FFFFFF' : INK;

  return (
    <g transform={`translate(${sh.x}, ${sh.y})`}>
      <text x="180" y="66" textAnchor="middle" className="font-game" fontSize="18" fill={isChampion ? GOLD_SUM : INK}>
        보스! [□×4] 덩어리로 묶어!
      </text>

      {/* Main equation */}
      <text x="180" y="156" textAnchor="middle" className="font-game" fontSize="29" fill={numCol}>
        30 − □ × 4 = 10
      </text>
      {(step === 3 || chunkLocked) && (
        <rect
          x="130"
          y="124"
          width="94"
          height="44"
          rx="10"
          fill={isChampion ? GOLD_SUM : '#EDE9FE'}
          fillOpacity={isChampion ? 0.25 : 0.4}
          stroke={isChampion ? GOLD_SUM : VIOLET_P}
          strokeWidth="3.2"
        />
      )}

      {step === 1 && (
        <g transform={`translate(${146 - s1Kick * 165}, ${222 - s1Kick * 100}) rotate(${-s1Kick * 155})`} opacity={p > 0.72 ? 0 : 1}>
          <rect x="-90" y="-18" width="180" height="36" rx="9" fill={blinkOn ? '#FEE2E2' : '#FFFFFF'} stroke={RED_WARN} strokeWidth="2.8" />
          <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="14.5" fill={RED_WARN}>
            앞 30−□ 먼저? 폭발!
          </text>
        </g>
      )}
      {step === 1 && p >= 0.5 && (
        <text x="180" y="248" textAnchor="middle" className="font-game" fontSize="16" fill={RED_WARN}>
          곱하기 [□×4] 가 한 덩어리!
        </text>
      )}

      {step >= 2 && chunkLocked && (
        <g transform="translate(180, 224)">
          <rect x="-136" y="-18" width="272" height="36" rx="9" fill="#DBEAFE" stroke={BLUE_P} strokeWidth="2.8" />
          <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="14.5" fill={BLUE_P}>
            30 − [20] = 10 → □×4 = 20
          </text>
        </g>
      )}

      {step === 3 && p >= 0.44 && (() => {
        const st = slamScale(s3Slam);
        return (
          <g transform={`translate(180, 314) scale(${st.sx}, ${st.sy})`}>
            <rect x="-118" y="-20" width="236" height="38" rx="10" fill={isChampion ? GOLD_SUM : '#EDE9FE'} stroke={INK} strokeWidth="3" />
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="18" fill={INK}>
              □ = 20 ÷ 4 = 5 격파!
            </text>
          </g>
        );
      })()}

      {step === 1 && renderImpactBurst(134, 178, seg(p, 0.25, 0.56), '빡!')}
      {step === 2 && renderImpactBurst(180, 146, seg(p, 0.52, 0.76), '잠금!', '#DDD6FE', VIOLET_P)}
      {step === 3 && renderImpactBurst(180, 314, seg(p, 0.46, 0.7), '팡!', GOLD_SUM, VIOLET_P)}
      {isChampion && renderChampionSparks(180, 352, p)}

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
        pose: !chunkLocked ? 'carry' : 'cheer',
        phase: p,
        facing: 1,
        scale: 0.76,
        carryNode: !chunkLocked ? renderMiniCard('20', { w: 46, h: 28, bg: '#DBEAFE', border: BLUE_P, color: BLUE_P, fontSize: 16 }) : undefined,
      })}
      {step === 3 && renderJollaman({
        x: s3X,
        y: s3Y + 18,
        pose: isChampion ? 'cheer' : p < 0.44 ? 'carry' : 'jump',
        phase: p,
        isChampion,
        scale: 0.84,
        carryNode: p < 0.44 ? renderMiniCard('□ = 5', { w: 62, h: 28, bg: '#FEF08A', border: INK, color: INK, fontSize: 14.5 }) : undefined,
      })}
    </g>
  );
}
