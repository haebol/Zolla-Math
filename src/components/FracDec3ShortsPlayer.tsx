import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Gauge, Play, Volume2, VolumeX } from 'lucide-react';
import { cartoonAudio } from '../utils/cartoonAudioEngine';
import { ShortsCompactControlBar } from './ShortsCompactControlBar';

export type FracDec3LessonId =
  | 'fracdec3_shaded_trap'
  | 'fracdec3_read_write'
  | 'fracdec3_complement'
  | 'fracdec3_unit_compare_trap'
  | 'fracdec3_decimal_birth'
  | 'fracdec3_whole_decimal'
  | 'fracdec3_decimal_compare_trap';

export interface FracDec3LessonConfig {
  id: FracDec3LessonId;
  title: string;
  problemLabel: string;
  shortTag: string;
  summary: string;
}

export const FRACDEC3_CURRICULUM_LESSONS: FracDec3LessonConfig[] = [
  {
    id: 'fracdec3_shaded_trap',
    title: '색칠한 부분 vs 남은 부분 함정',
    problemLabel: '남은 부분 = 1/4',
    shortTag: '3-1 분수와 소수 · ①',
    summary: '3조각이 색칠되어 있어도 "색칠하지 않은 부분"을 물으면 3/4이 아니라 1/4!',
  },
  {
    id: 'fracdec3_read_write',
    title: '분수 읽기와 쓰기 (밑→위!)',
    problemLabel: '3/5 = 5분의 3',
    shortTag: '3-1 분수와 소수 · ②',
    summary: '아래(분모 5)에서 위(분자 3)로 읽어요! 3/5는 "5분의 3"!',
  },
  {
    id: 'fracdec3_complement',
    title: '전체 1을 채우는 짝꿍 분수',
    problemLabel: '2/5 + 3/5 = 1',
    shortTag: '3-1 분수와 소수 · ③',
    summary: '피자 5조각 중 2조각을 먹으면 남은 짝꿍은 3/5! 합치면 5/5 = 1!',
  },
  {
    id: 'fracdec3_unit_compare_trap',
    title: '단위분수 크기 비교 함정',
    problemLabel: '1/2 > 1/8',
    shortTag: '3-1 분수와 소수 · ④',
    summary: '분자가 1인 단위분수는 분모가 클수록 조각이 작아져요! 1/2 > 1/8!',
  },
  {
    id: 'fracdec3_decimal_birth',
    title: '소수의 탄생 1/10 = 0.1',
    problemLabel: '6/10 = 0.6',
    shortTag: '3-1 분수와 소수 · ⑤',
    summary: '10칸 중 1칸은 1/10 = 0.1! 0.1 블록이 6개 모이면 0.6!',
  },
  {
    id: 'fracdec3_whole_decimal',
    title: '자연수 + 소수 합체 (1.4 cm)',
    problemLabel: '1 cm 4 mm = 1.4 cm',
    shortTag: '3-1 분수와 소수 · ⑥',
    summary: '자연수 1과 소수 0.4를 합치면 0 자리에 1이 쏙 들어가 1.4!',
  },
  {
    id: 'fracdec3_decimal_compare_trap',
    title: '소수 크기 비교 함정 (0.9 vs 1.2)',
    problemLabel: '0.9 < 1.2',
    shortTag: '3-1 분수와 소수 · ⑦',
    summary: '뒷자리 9에 속지 마세요! 소수점 앞 자연수부터 비교하면 0 < 1, 즉 0.9 < 1.2!',
  },
];

interface LessonStepMeta {
  step: number;
  tipBar: string;
}

const INK = '#0F172A';
const BLUE_P = '#0284C7';
const ORANGE_P = '#EA580C';
const EMERALD_P = '#059669';
const RED_WARN = '#DC2626';
const GOLD_SUM = '#FACC15';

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

const STEP0_HINTS: Record<
  FracDec3LessonId,
  { bubble: string; line1: string; line2: string; warn: string; answerBadge: string }
> = {
  fracdec3_shaded_trap: {
    bubble: '질문을 끝까지!',
    line1: '색칠한 칸 ❌',
    line2: '남은 하얀 칸 ⭕',
    warn: '앗! 색칠하지 않은 부분을 묻고 있어!',
    answerBadge: '남은 부분 = 1/4',
  },
  fracdec3_read_write: {
    bubble: '밑에서 위로!',
    line1: '분모(5) 먼저',
    line2: '분자(3) 나중에!',
    warn: '앗! "3분의 5"로 거꾸로 읽으면 안 돼!',
    answerBadge: '3/5 = 5분의 3',
  },
  fracdec3_complement: {
    bubble: '짝꿍 찾기!',
    line1: '분자끼리 더해',
    line2: '분모 5 만들기!',
    warn: '앗! 분모 5를 바꾸면 안 돼!',
    answerBadge: '2/5 + 3/5 = 1',
  },
  fracdec3_unit_compare_trap: {
    bubble: '조각 크기 봐!',
    line1: '많이 나누면',
    line2: '한 조각이 작아!',
    warn: '앗! 8 > 2라고 1/8이 큰 게 아니야!',
    answerBadge: '1/2 > 1/8 완성!',
  },
  fracdec3_decimal_birth: {
    bubble: '10칸 중 1칸!',
    line1: '1/10 = 0.1',
    line2: '0.1 × 6 = 0.6!',
    warn: '앗! 0.1이 6개는 0.06이 아니야!',
    answerBadge: '6/10 = 0.6 완성!',
  },
  fracdec3_whole_decimal: {
    bubble: '자연수 + 소수!',
    line1: '1과 0.4 합체',
    line2: '0 자리에 1 쏙!',
    warn: '앗! 1 + 0.4는 0.14가 아니야!',
    answerBadge: '1.4 cm 완성!',
  },
  fracdec3_decimal_compare_trap: {
    bubble: '앞자리부터!',
    line1: '소수점 앞 자연수',
    line2: '0 < 1 먼저 비교!',
    warn: '앗! 뒷자리 9만 보고 고르면 안 돼!',
    answerBadge: '0.9 < 1.2 완성!',
  },
};

export interface FracDec3ShortsPlayerProps {
  lessonId: FracDec3LessonId;
  onClose: () => void;
  closeLabel?: string;
  isModal?: boolean;
  previewMode?: boolean;
  previewPaused?: boolean;
}

export const FracDec3ShortsPlayer: React.FC<FracDec3ShortsPlayerProps> = ({
  lessonId,
  onClose,
  closeLabel = '카드로',
  isModal = false,
  previewMode = false,
  previewPaused = false,
}) => {
  const config = useMemo(
    () => FRACDEC3_CURRICULUM_LESSONS.find((l) => l.id === lessonId) ?? FRACDEC3_CURRICULUM_LESSONS[0],
    [lessonId]
  );

  const [step, setStep] = useState(0);
  const [animProgress, setAnimProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [slowMode, setSlowMode] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [blinkOn, setBlinkOn] = useState(true);

  const effectivePlaying = previewMode ? !previewPaused : isPlaying;
  const effectiveSound = previewMode ? false : soundEnabled;

  const animProgressRef = useRef(0);
  const pendingSeekProgressRef = useRef<number | null>(null);
  const lastAnimStepKeyRef = useRef<string>('');
  const animAudioCueRef = useRef<Set<string>>(new Set());

  useEffect(() => {
    setStep(previewMode ? 1 : 0);
    setAnimProgress(0);
    animProgressRef.current = 0;
    pendingSeekProgressRef.current = null;
    lastAnimStepKeyRef.current = '';
    animAudioCueRef.current.clear();
    setIsPlaying(true);
  }, [lessonId, previewMode]);

  const stepsMeta = useMemo<LessonStepMeta[]>(() => {
    switch (lessonId) {
      case 'fracdec3_shaded_trap':
        return [
          { step: 0, tipBar: '0단계 · 4조각 중 색칠하지 않은 부분은?' },
          { step: 1, tipBar: '1단계(경보) · 색칠한 3/4을 쓰면 오답!' },
          { step: 2, tipBar: '2단계 · 남은 하얀 칸 1개를 정확히 세기!' },
          { step: 3, tipBar: '3단계 · 정답 1/4! 마지막 단어를 꼭 체크!' },
        ];
      case 'fracdec3_read_write':
        return [
          { step: 0, tipBar: '0단계 · 3/5는 어떻게 읽을까요?' },
          { step: 1, tipBar: '1단계(경보) · 위→아래 "3분의 5"는 오답!' },
          { step: 2, tipBar: '2단계 · 아래 분모(5) → 위 분자(3) 순서!' },
          { step: 3, tipBar: '3단계 · "5분의 3" 완성! 밑에서 위로 읽기!' },
        ];
      case 'fracdec3_complement':
        return [
          { step: 0, tipBar: '0단계 · 2/5 + □ = 1, 짝꿍 분수는?' },
          { step: 1, tipBar: '1단계(경보) · 분모 5를 바꾸면 오답!' },
          { step: 2, tipBar: '2단계 · 빈 칸 3개를 채워 5/5 = 1 완성!' },
          { step: 3, tipBar: '3단계 · 2/5 + 3/5 = 5/5 = 1 클리어!' },
        ];
      case 'fracdec3_unit_compare_trap':
        return [
          { step: 0, tipBar: '0단계 · 1/2와 1/8 중 더 큰 분수는?' },
          { step: 1, tipBar: '1단계(경보) · 8 > 2니까 1/8이 크다? 오답!' },
          { step: 2, tipBar: '2단계 · 같은 막대로 비교! 반쪽(1/2)이 훨씬 커!' },
          { step: 3, tipBar: '3단계 · 단위분수는 분모 작을수록 크다! 1/2 > 1/8!' },
        ];
      case 'fracdec3_decimal_birth':
        return [
          { step: 0, tipBar: '0단계 · 10칸 중 6칸을 소수로 쓰면?' },
          { step: 1, tipBar: '1단계(경보) · 0.06으로 쓰면 오답!' },
          { step: 2, tipBar: '2단계 · 1/10 = 0.1 블록을 6칸 채우기!' },
          { step: 3, tipBar: '3단계 · 6/10 = 0.6("영 점 육") 완성!' },
        ];
      case 'fracdec3_whole_decimal':
        return [
          { step: 0, tipBar: '0단계 · 1 cm 4 mm를 소수 cm로 바꾸면?' },
          { step: 1, tipBar: '1단계(경보) · 0.14 cm로 합치면 오답!' },
          { step: 2, tipBar: '2단계 · 자연수 1 + 소수 0.4 합체!' },
          { step: 3, tipBar: '3단계 · 1 cm 4 mm = 1.4 cm 클리어!' },
        ];
      case 'fracdec3_decimal_compare_trap':
        return [
          { step: 0, tipBar: '0단계 · 0.9와 1.2 중 더 큰 소수는?' },
          { step: 1, tipBar: '1단계(경보) · 끝자리 9만 보고 0.9 고르면 오답!' },
          { step: 2, tipBar: '2단계 · 소수점 앞 자연수 대결! 0 < 1!' },
          { step: 3, tipBar: '3단계 · 0.9 < 1.2! 앞자리부터 비교하자!' },
        ];
    }
  }, [lessonId]);

  const maxStep = stepsMeta.length - 1;
  const activeMeta = stepsMeta[step] ?? stepsMeta[0];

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
    const holdMs = previewMode ? 120 : step === 0 ? 220 : isFinalStep ? (slowMode ? 1400 : 900) : slowMode ? 900 : 450;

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
          if (prog >= 0.05) fireOnce('fd3_s0_jump', 'jump', 0.05);
          if (prog >= 0.44) fireOnce('fd3_s0_hint', 'pop', 0.44);
        } else if (step === 1) {
          if (prog >= 0.06) fireOnce('fd3_s1_jump', 'jump', 0.06);
          if (prog >= 0.56) fireOnce('fd3_s1_siren', 'siren', 0.56);
        } else if (step === 2) {
          if (prog >= 0.04) fireOnce('fd3_s2_j', 'jump', 0.04);
          if (prog >= 0.32) fireOnce('fd3_s2_pop', 'pop', 0.32);
          if (prog >= 0.72) fireOnce('fd3_s2_ding', 'ding', 0.72);
        } else if (step === 3) {
          if (prog >= 0.08) fireOnce('fd3_s3_j', 'jump', 0.08);
          if (prog >= 0.54) fireOnce('fd3_s3_ding', 'ding', 0.54);
          if (prog >= 0.78) fireOnce('fd3_s3_win', 'fanfare', 0.78);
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
  const hintInfo = STEP0_HINTS[lessonId];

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
            <h1 className="font-game text-sm sm:text-base text-slate-900 truncate">{config.title}</h1>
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
                soundEnabled ? 'bg-sky-600 text-white' : 'bg-white hover:bg-slate-100 text-slate-800'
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

          <svg viewBox="0 0 360 480" className="w-full h-full block select-none" role="img" aria-label={`${config.problemLabel} 3:4 제이맨 분수와 소수 쇼츠`}>
            <defs>
              <linearGradient id="fd3-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="72%" stopColor="#BAE6FD" />
                <stop offset="100%" stopColor="#E0F2FE" />
              </linearGradient>
              <linearGradient id="fd3-night" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0F172A" />
                <stop offset="100%" stopColor="#1E293B" />
              </linearGradient>
            </defs>

            <rect x="0" y="0" width="360" height="480" fill={isChampion ? 'url(#fd3-night)' : 'url(#fd3-sky)'} />

            {isChampion && (
              <g opacity="0.34">
                <polygon points="180,240 0,0 75,0" fill="#332C14" />
                <polygon points="180,240 135,0 225,0" fill="#422006" />
                <polygon points="180,240 285,0 360,0" fill="#332C14" />
                <polygon points="180,240 360,120 360,220" fill="#1E293B" />
                <polygon points="180,240 0,120 0,220" fill="#1E293B" />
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

            {/* Siren */}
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

            {/* Title */}
            <text x="180" y="64" textAnchor="middle" className="font-game" fontSize="18" fill={isChampion ? GOLD_SUM : INK}>
              {config.title}
            </text>

            {/* Scene visual area */}
            {renderFracDec3Visual(lessonId, step, p, isChampion, blinkOn)}

            {/* J-Man + Step 0 Bubble & Ground-Anchored HINT Sign */}
            {step === 0 && (
              <g>
                {renderJollaman({ x: 92, y: 344, pose: 'idle', phase: p, thinking: true, scale: 0.92 })}
                {p >= 0.14 && (
                  <g transform={`translate(92, 276) scale(${easeOutBack(seg(p, 0.14, 0.34))})`}>
                    <rect x="-58" y="-26" width="116" height="30" rx="11" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
                    <polygon points="-6,4 6,4 -2,14" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
                    <line x1="-5" y1="4" x2="5" y2="4" stroke="#FFFFFF" strokeWidth="3" />
                    <text x="0" y="-6" textAnchor="middle" className="font-game" fontSize="11.5" fill={INK}>
                      {hintInfo.bubble}
                    </text>
                  </g>
                )}
                {p >= 0.44 && (
                  <g transform={`translate(248, 344) scale(${easeOutBack(seg(p, 0.44, 0.62))})`}>
                    <rect x="-5" y="28" width="10" height="48" rx="2.5" fill="#92400E" stroke={INK} strokeWidth="2.2" />
                    <rect x="-66" y="-28" width="132" height="60" rx="8" fill="#FEF3C7" stroke={INK} strokeWidth="2.6" />
                    <rect x="-60" y="-22" width="120" height="48" rx="5" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.4" strokeDasharray="4 3" />
                    <text x="0" y="-2" textAnchor="middle" className="font-game" fontSize="11" fill={INK}>{hintInfo.line1}</text>
                    <text x="0" y="15" textAnchor="middle" className="font-game" fontSize="11" fill="#B45309">{hintInfo.line2}</text>
                  </g>
                )}
              </g>
            )}

            {step === 1 && (
              <g>
                {renderJollaman({
                  x: 82,
                  y: 344 + (showRedSirenNow ? 0 : arcY(seg(p, 0.05, 0.3), 18)),
                  pose: showRedSirenNow ? 'panic' : 'idle',
                  phase: p,
                  scale: 0.9,
                })}
                {showRedSirenNow && (
                  <g transform={`translate(180, 356) scale(${easeOutBack(seg(p, 0.56, 0.72))})`}>
                    <rect x="-152" y="-22" width="304" height="44" rx="11" fill="#7F1D1D" stroke="#F8FAFC" strokeWidth="2.6" />
                    <rect x="-145" y="-16" width="290" height="32" rx="7" fill="none" stroke="#FEF08A" strokeWidth="1.4" strokeDasharray="6 4" />
                    <text x="0" y="5.5" textAnchor="middle" className="font-game" fontSize="13.2" fill="#FEF08A">
                      {hintInfo.warn}
                    </text>
                  </g>
                )}
              </g>
            )}

            {step === 2 &&
              renderJollaman({
                x: lerp(70, 260, easeInOutQuad(seg(p, 0.08, 0.72))),
                y: 344 + arcY(seg(p, 0.08, 0.72), 26),
                pose: 'run',
                phase: p,
                scale: 0.88,
              })}

            {step === 3 && (
              <g>
                {isChampion && renderChampionSparks(180, 268, p)}
                <g transform={`translate(180, 314) scale(${isChampion ? 1.05 : easeOutBack(seg(p, 0.1, 0.35))})`}>
                  <rect x="-118" y="-20" width="236" height="40" rx="12" fill={isChampion ? GOLD_SUM : '#ECFDF5'} stroke={INK} strokeWidth="2.8" />
                  <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="16.5" fill={INK}>
                    {hintInfo.answerBadge}
                  </text>
                </g>
                {renderJollaman({
                  x: 180,
                  y: isChampion ? 366 - Math.abs(Math.sin(p * 12)) * 12 : 368,
                  pose: isChampion ? 'cheer' : 'idle',
                  phase: p,
                  scale: 0.82,
                })}
              </g>
            )}

            {/* Bottom TIP Bar */}
            <g transform="translate(12, 438)">
              <rect x="0" y="0" width="336" height="32" rx="6" fill="#0F172A" stroke="#0284C7" strokeWidth="1.6" />
              <text x="168" y="20" textAnchor="middle" className="font-game" fontSize="10.8" fill={GOLD_SUM}>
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

function renderFrac(cx: number, cy: number, num: number | string, den: number | string, opts?: { numColor?: string; denColor?: string; barColor?: string; scale?: number }) {
  const s = opts?.scale ?? 1;
  return (
    <g transform={`translate(${cx}, ${cy}) scale(${s})`}>
      <text x="0" y="-6" textAnchor="middle" className="font-game" fontSize="24" fill={opts?.numColor ?? ORANGE_P}>{num}</text>
      <line x1="-18" y1="2" x2="18" y2="2" stroke={opts?.barColor ?? INK} strokeWidth="3.2" strokeLinecap="round" />
      <text x="0" y="26" textAnchor="middle" className="font-game" fontSize="24" fill={opts?.denColor ?? BLUE_P}>{den}</text>
    </g>
  );
}

function renderFracDec3Visual(lessonId: FracDec3LessonId, step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const barStroke = isChampion ? '#F8FAFC' : INK;

  if (lessonId === 'fracdec3_shaded_trap') {
    const showAns = step >= 3 || (step === 2 && p >= 0.55);
    return (
      <g>
        <g transform="translate(56, 118)">
          {[0, 1, 2, 3].map((i) => {
            const isRemaining = i === 3;
            const highlight = isRemaining && showAns;
            return (
              <rect
                key={i}
                x={i * 62}
                y="0"
                width="62"
                height="58"
                fill={i < 3 ? '#F97316' : highlight ? '#10B981' : '#FFFFFF'}
                stroke={barStroke}
                strokeWidth="3"
              />
            );
          })}
          <text x="124" y="-12" textAnchor="middle" className="font-game" fontSize="13.5" fill={isChampion ? '#FDE68A' : RED_WARN}>
            문제: “색칠하지 않은 부분은?”
          </text>
        </g>
        {step === 1 && (
          <g transform="translate(180, 232)">
            <rect x="-102" y="-34" width="204" height="68" rx="12" fill={blinkOn ? '#FEE2E2' : '#FFFFFF'} stroke={RED_WARN} strokeWidth="3" />
            <text x="0" y="-4" textAnchor="middle" className="font-game" fontSize="20" fill={RED_WARN}>3 / 4 ❌</text>
            <text x="0" y="20" textAnchor="middle" className="font-game" fontSize="12" fill="#991B1B">색칠한 3칸을 세면 오답!</text>
          </g>
        )}
        {showAns && (
          <g transform="translate(180, 236)">
            <rect x="-92" y="-34" width="184" height="68" rx="12" fill={isChampion ? '#1E293B' : '#ECFDF5'} stroke={EMERALD_P} strokeWidth="3" />
            {renderFrac(0, 0, 1, 4, { numColor: isChampion ? GOLD_SUM : EMERALD_P, denColor: isChampion ? '#7DD3FC' : BLUE_P, barColor: isChampion ? '#FFFFFF' : INK })}
          </g>
        )}
      </g>
    );
  }

  if (lessonId === 'fracdec3_read_write') {
    const arrowT = step >= 2 ? easeOutCubic(seg(p, 0.1, 0.65)) : 0;
    return (
      <g>
        <g transform="translate(180, 162)">
          <rect x="-78" y="-58" width="156" height="116" rx="16" fill={isChampion ? '#1E293B' : '#FFFFFF'} stroke={barStroke} strokeWidth="3" />
          {renderFrac(0, -4, 3, 5, {
            scale: 1.5,
            numColor: isChampion ? GOLD_SUM : ORANGE_P,
            denColor: isChampion ? '#7DD3FC' : BLUE_P,
            barColor: isChampion ? '#FFFFFF' : INK,
          })}
          {step >= 2 && (
            <g opacity={arrowT}>
              <path d="M 52 34 C 78 18, 78 -22, 52 -34" fill="none" stroke={EMERALD_P} strokeWidth="4" strokeLinecap="round" />
              <polygon points="48,-36 59,-38 55,-27" fill={EMERALD_P} />
              <text x="90" y="4" textAnchor="start" className="font-game" fontSize="11.5" fill={isChampion ? '#6EE7B7' : EMERALD_P}>밑→위!</text>
            </g>
          )}
        </g>
        {step === 1 && (
          <g transform="translate(180, 266)">
            <rect x="-102" y="-22" width="204" height="44" rx="10" fill={blinkOn ? '#FEE2E2' : '#FFFFFF'} stroke={RED_WARN} strokeWidth="2.8" />
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="17" fill={RED_WARN}>“3분의 5” ❌</text>
          </g>
        )}
        {step >= 2 && p >= 0.45 && (
          <g transform="translate(180, 256)">
            <text x="0" y="0" textAnchor="middle" className="font-game" fontSize="19" fill={isChampion ? GOLD_SUM : EMERALD_P}>
              “5분의 3” ⭕
            </text>
          </g>
        )}
      </g>
    );
  }

  if (lessonId === 'fracdec3_complement') {
    const fillExtra = step >= 3 ? 3 : step === 2 ? Math.round(seg(p, 0.15, 0.7) * 3) : 0;
    return (
      <g>
        <g transform="translate(50, 126)">
          {[0, 1, 2, 3, 4].map((i) => {
            const isBase = i < 2;
            const isAdded = !isBase && i - 2 < fillExtra;
            return (
              <rect
                key={i}
                x={i * 52}
                y="0"
                width="52"
                height="50"
                fill={isBase ? ORANGE_P : isAdded ? BLUE_P : '#FFFFFF'}
                stroke={barStroke}
                strokeWidth="2.8"
              />
            );
          })}
          <text x="130" y="72" textAnchor="middle" className="font-game" fontSize="14" fill={isChampion ? '#E2E8F0' : INK}>
            {step >= 2 ? `2 + ${fillExtra} = ${2 + fillExtra} (5조각 중)` : '5조각 중 2조각 색칠'}
          </text>
        </g>
        <g transform="translate(180, 240)">
          {renderFrac(-68, 0, 2, 5, { barColor: barStroke, numColor: isChampion ? GOLD_SUM : ORANGE_P, denColor: isChampion ? '#7DD3FC' : BLUE_P })}
          <text x="-28" y="8" textAnchor="middle" className="font-game" fontSize="24" fill={barStroke}>+</text>
          {step === 1 ? (
            <text x="20" y="8" textAnchor="middle" className="font-game" fontSize="20" fill={RED_WARN}>3/10 ❌</text>
          ) : (
            renderFrac(16, 0, step >= 2 ? '3' : '?', 5, { barColor: barStroke, numColor: isChampion ? '#6EE7B7' : EMERALD_P, denColor: isChampion ? '#7DD3FC' : BLUE_P })
          )}
          <text x="64" y="8" textAnchor="middle" className="font-game" fontSize="24" fill={barStroke}>=</text>
          <text x="98" y="9" textAnchor="middle" className="font-game" fontSize="26" fill={isChampion ? GOLD_SUM : EMERALD_P}>1</text>
        </g>
      </g>
    );
  }

  if (lessonId === 'fracdec3_unit_compare_trap') {
    const showCompare = step >= 2;
    return (
      <g>
        <g transform="translate(60, 114)">
          <text x="-24" y="28" textAnchor="middle" className="font-game" fontSize="14" fill={isChampion ? GOLD_SUM : ORANGE_P}>1/2</text>
          <rect x="0" y="4" width="120" height="36" fill={ORANGE_P} stroke={barStroke} strokeWidth="2.8" />
          <rect x="120" y="4" width="120" height="36" fill="#FFFFFF" stroke={barStroke} strokeWidth="2.8" />
        </g>
        <g transform="translate(60, 174)">
          <text x="-24" y="28" textAnchor="middle" className="font-game" fontSize="14" fill={isChampion ? '#7DD3FC' : BLUE_P}>1/8</text>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <rect key={i} x={i * 30} y="4" width="30" height="36" fill={i === 0 ? BLUE_P : '#FFFFFF'} stroke={barStroke} strokeWidth="2.4" />
          ))}
        </g>
        {step === 1 && (
          <g transform="translate(180, 260)">
            <rect x="-108" y="-26" width="216" height="52" rx="11" fill={blinkOn ? '#FEE2E2' : '#FFFFFF'} stroke={RED_WARN} strokeWidth="2.8" />
            <text x="0" y="7" textAnchor="middle" className="font-game" fontSize="20" fill={RED_WARN}>1/2 &lt; 1/8 ❌</text>
          </g>
        )}
        {showCompare && (
          <g transform="translate(180, 256)">
            <text x="0" y="0" textAnchor="middle" className="font-game" fontSize="22" fill={isChampion ? GOLD_SUM : EMERALD_P}>
              1/2 &gt; 1/8 ⭕
            </text>
            <text x="0" y="24" textAnchor="middle" className="font-game" fontSize="12" fill={isChampion ? '#CBD5E1' : '#334155'}>
              분자 1일 때: 분모 작을수록 큰 조각!
            </text>
          </g>
        )}
      </g>
    );
  }

  if (lessonId === 'fracdec3_decimal_birth') {
    const filled = step === 0 ? 1 : step >= 3 ? 6 : step === 2 ? Math.max(1, Math.round(seg(p, 0.08, 0.65) * 6)) : 6;
    return (
      <g>
        <g transform="translate(30, 126)">
          {Array.from({ length: 10 }).map((_, i) => (
            <rect
              key={i}
              x={i * 30}
              y="0"
              width="30"
              height="48"
              fill={i < filled ? '#0EA5E9' : '#FFFFFF'}
              stroke={barStroke}
              strokeWidth="2.4"
            />
          ))}
          <text x="150" y="72" textAnchor="middle" className="font-game" fontSize="13.5" fill={isChampion ? '#E2E8F0' : INK}>
            10칸 중 {filled}칸 = {filled}/10 = 0.{filled}
          </text>
        </g>
        {step === 1 && (
          <g transform="translate(180, 252)">
            <rect x="-92" y="-26" width="184" height="52" rx="11" fill={blinkOn ? '#FEE2E2' : '#FFFFFF'} stroke={RED_WARN} strokeWidth="2.8" />
            <text x="0" y="8" textAnchor="middle" className="font-game" fontSize="22" fill={RED_WARN}>0.06 ❌</text>
          </g>
        )}
        {step >= 2 && (
          <g transform="translate(180, 252)">
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="24" fill={isChampion ? GOLD_SUM : BLUE_P}>
              {filled}/10 = 0.{filled}
            </text>
          </g>
        )}
      </g>
    );
  }

  if (lessonId === 'fracdec3_whole_decimal') {
    const mergeT = step >= 2 ? easeOutCubic(seg(p, 0.12, 0.62)) : 0;
    const oneX = step >= 3 ? -32 : lerp(-68, -32, mergeT);
    const decX = step >= 3 ? 16 : lerp(48, 16, mergeT);
    return (
      <g>
        <g transform="translate(50, 122)">
          <rect x="0" y="0" width="180" height="44" fill="#F59E0B" stroke={barStroke} strokeWidth="2.8" />
          <text x="90" y="28" textAnchor="middle" className="font-game" fontSize="16" fill="#FFFFFF">1 cm</text>
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x={180 + i * 20} y="0" width="20" height="44" fill="#38BDF8" stroke={barStroke} strokeWidth="2.2" />
          ))}
          <text x="220" y="64" textAnchor="middle" className="font-game" fontSize="12.5" fill={isChampion ? '#7DD3FC' : BLUE_P}>4 mm = 0.4 cm</text>
        </g>
        {step === 1 ? (
          <g transform="translate(180, 252)">
            <rect x="-98" y="-26" width="196" height="52" rx="11" fill={blinkOn ? '#FEE2E2' : '#FFFFFF'} stroke={RED_WARN} strokeWidth="2.8" />
            <text x="0" y="8" textAnchor="middle" className="font-game" fontSize="22" fill={RED_WARN}>0.14 cm ❌</text>
          </g>
        ) : (
          <g transform="translate(180, 248)">
            <text x={oneX} y="8" textAnchor="middle" className="font-game" fontSize="34" fill={isChampion ? GOLD_SUM : ORANGE_P}>1</text>
            <text x={decX} y="8" textAnchor="middle" className="font-game" fontSize="34" fill={isChampion ? '#7DD3FC' : BLUE_P}>
              {step >= 2 && mergeT > 0.7 ? '.4' : '0.4'}
            </text>
            {step >= 3 && (
              <text x="68" y="8" textAnchor="middle" className="font-game" fontSize="20" fill="#F8FAFC">cm</text>
            )}
          </g>
        )}
      </g>
    );
  }

  // fracdec3_decimal_compare_trap
  return (
    <g>
      <g transform="translate(180, 152)">
        <g transform="translate(-76, 0)">
          <rect x="-54" y="-38" width="108" height="76" rx="12" fill={isChampion ? '#1E293B' : '#FFFFFF'} stroke={step >= 2 ? RED_WARN : barStroke} strokeWidth="2.8" />
          <text x="0" y="10" textAnchor="middle" className="font-game" fontSize="32" fill={isChampion ? '#FCA5A5' : ORANGE_P}>
            0.9
          </text>
          {step >= 2 && (
            <circle cx="-18" cy="-2" r="20" fill="none" stroke={EMERALD_P} strokeWidth="3" />
          )}
        </g>
        <text x="0" y="12" textAnchor="middle" className="font-game" fontSize="28" fill={step === 1 ? RED_WARN : step >= 2 ? EMERALD_P : barStroke}>
          {step === 1 ? '>' : step >= 2 ? '<' : '?'}
        </text>
        <g transform="translate(76, 0)">
          <rect x="-54" y="-38" width="108" height="76" rx="12" fill={isChampion ? '#1E293B' : '#FFFFFF'} stroke={step >= 2 ? EMERALD_P : barStroke} strokeWidth="2.8" />
          <text x="0" y="10" textAnchor="middle" className="font-game" fontSize="32" fill={isChampion ? GOLD_SUM : BLUE_P}>
            1.2
          </text>
          {step >= 2 && (
            <circle cx="-18" cy="-2" r="20" fill="none" stroke={EMERALD_P} strokeWidth="3" />
          )}
        </g>
      </g>
      {step === 1 && (
        <g transform="translate(180, 246)">
          <rect x="-106" y="-24" width="212" height="48" rx="10" fill={blinkOn ? '#FEE2E2' : '#FFFFFF'} stroke={RED_WARN} strokeWidth="2.8" />
          <text x="0" y="7" textAnchor="middle" className="font-game" fontSize="19" fill={RED_WARN}>0.9 &gt; 1.2 ❌</text>
        </g>
      )}
      {step >= 2 && (
        <g transform="translate(180, 238)">
          <text x="0" y="0" textAnchor="middle" className="font-game" fontSize="16" fill={isChampion ? '#6EE7B7' : EMERALD_P}>
            자연수 비교: 0 &lt; 1 → 1.2 승!
          </text>
        </g>
      )}
    </g>
  );
}

function renderChampionSparks(cx: number, cy: number, p: number) {
  const pts = [
    { a: -135, r: 62, c: GOLD_SUM },
    { a: -90, r: 72, c: '#7DD3FC' },
    { a: -45, r: 62, c: '#34D399' },
    { a: -165, r: 48, c: '#FDE047' },
    { a: -15, r: 48, c: '#6EE7B7' },
  ];
  return (
    <g transform={`translate(${cx}, ${cy})`}>
      {pts.map((pt, i) => {
        const rad = (pt.a * Math.PI) / 180;
        const pulse = 1 + Math.sin(p * 18 + i) * 0.14;
        return (
          <circle
            key={i}
            cx={Math.cos(rad) * pt.r * pulse}
            cy={Math.sin(rad) * pt.r * pulse}
            r={4.2}
            fill={pt.c}
          />
        );
      })}
    </g>
  );
}

function renderJollaman(opts: {
  x: number;
  y: number;
  pose: 'idle' | 'run' | 'panic' | 'cheer';
  phase: number;
  scale?: number;
  thinking?: boolean;
}) {
  const s = opts.scale ?? 1;
  const swing = opts.pose === 'run' ? Math.sin(opts.phase * Math.PI * 6) * 16 : 0;
  const armUp = opts.pose === 'cheer' || opts.pose === 'panic';
  const mouth =
    opts.pose === 'panic'
      ? 'M -5 4 Q 0 -1 5 4'
      : opts.pose === 'cheer'
      ? 'M -5 1 Q 0 7 5 1'
      : opts.thinking
      ? 'M -4 3 L 4 2'
      : 'M -4 2 Q 0 5 4 2';

  return (
    <g transform={`translate(${opts.x}, ${opts.y}) scale(${s})`}>
      {/* Head */}
      <circle cx="0" cy="-24" r="14" fill="#FFFFFF" stroke={INK} strokeWidth="3.2" />
      <circle cx="-4.5" cy="-26" r="2.2" fill={INK} />
      <circle cx="4.5" cy="-26" r="2.2" fill={INK} />
      <g transform="translate(0, -21)">
        <path d={mouth} fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      </g>
      {/* Body */}
      <line x1="0" y1="-10" x2="0" y2="18" stroke={INK} strokeWidth="4.2" strokeLinecap="round" />
      {/* Arms */}
      {armUp ? (
        <>
          <line x1="0" y1="-2" x2="-18" y2="-22" stroke={INK} strokeWidth="3.8" strokeLinecap="round" />
          <line x1="0" y1="-2" x2="18" y2="-22" stroke={INK} strokeWidth="3.8" strokeLinecap="round" />
        </>
      ) : opts.thinking ? (
        <>
          <line x1="0" y1="-2" x2="-15" y2="10" stroke={INK} strokeWidth="3.8" strokeLinecap="round" />
          <line x1="0" y1="-2" x2="13" y2="-13" stroke={INK} strokeWidth="3.8" strokeLinecap="round" />
        </>
      ) : (
        <>
          <line x1="0" y1="-2" x2={-14 - swing * 0.4} y2="10" stroke={INK} strokeWidth="3.8" strokeLinecap="round" />
          <line x1="0" y1="-2" x2={14 + swing * 0.4} y2="10" stroke={INK} strokeWidth="3.8" strokeLinecap="round" />
        </>
      )}
      {/* Legs */}
      <line x1="0" y1="18" x2={-10 + swing * 0.6} y2="40" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <line x1="0" y1="18" x2={10 - swing * 0.6} y2="40" stroke={INK} strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}
