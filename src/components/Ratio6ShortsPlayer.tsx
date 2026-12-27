import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Gauge, Play, Volume2, VolumeX } from 'lucide-react';
import { cartoonAudio } from '../utils/cartoonAudioEngine';
import { ShortsCompactControlBar } from './ShortsCompactControlBar';

export type Ratio6LessonId =
  | 'ratio6_order_trap'
  | 'ratio6_rate_reverse_trap'
  | 'ratio6_percent_convert'
  | 'ratio6_concentration_trap'
  | 'ratio6_prop_zero_trap'
  | 'ratio6_simple_decimal_frac'
  | 'ratio6_outer_inner_eq'
  | 'ratio6_alloc_denom_trap';

export interface Ratio6LessonConfig {
  id: Ratio6LessonId;
  unitTag: '6-1-4' | '6-2-4';
  title: string;
  problemLabel: string;
  shortTag: string;
  summary: string;
}

export const RATIO6_CURRICULUM_LESSONS: Ratio6LessonConfig[] = [
  {
    id: 'ratio6_order_trap',
    unitTag: '6-1-4',
    title: '“5에 대한 3의 비” 순서 함정',
    problemLabel: '3 : 5',
    shortTag: '6-1 비와 비율 · ①',
    summary: '“~에 대한”이 붙은 5가 기준량(뒤쪽)! 5 : 3(❌) → 3 : 5(⭕)!',
  },
  {
    id: 'ratio6_rate_reverse_trap',
    unitTag: '6-1-4',
    title: '비율 = 비교하는 양 ÷ 기준량',
    problemLabel: '8 ÷ 20 = 0.4',
    shortTag: '6-1 비와 비율 · ②',
    summary: '전체 20명 중 8명의 비율! 20÷8이 아니라 8÷20 = 2/5 = 0.4!',
  },
  {
    id: 'ratio6_percent_convert',
    unitTag: '6-1-4',
    title: '백분율(%) = 비율 × 100!',
    problemLabel: '3/5 = 0.6 = 60%',
    shortTag: '6-1 비와 비율 · ③',
    summary: '비율에 ×100 하고 % 붙이기! 3/5 = 0.6 = 60% 삼각 변신!',
  },
  {
    id: 'ratio6_concentration_trap',
    unitTag: '6-1-4',
    title: '소금물 진하기 분모 함정',
    problemLabel: '30 ÷ 200 × 100 = 15%',
    shortTag: '6-1 비와 비율 · ④',
    summary: '분모는 물(170g)이 아니라 물+소금 전체(200g)! 진하기는 15%!',
  },
  {
    id: 'ratio6_prop_zero_trap',
    unitTag: '6-2-4',
    title: '비의 성질 (×0 · 덧셈 금지!)',
    problemLabel: '2 : 3 = 8 : 12',
    shortTag: '6-2 비례식 · ①',
    summary: '0이 아닌 같은 수를 곱하거나 나눌 때만 성립! ×0, +2는 오답!',
  },
  {
    id: 'ratio6_simple_decimal_frac',
    unitTag: '6-2-4',
    title: '소수·분수의 비 → 자연수의 비',
    problemLabel: '1/2 : 1/3 = 3 : 2',
    shortTag: '6-2 비례식 · ②',
    summary: '소수는 ×10·×100, 분수는 분모 공배수 ×6을 양쪽에 곱해 간단히!',
  },
  {
    id: 'ratio6_outer_inner_eq',
    unitTag: '6-2-4',
    title: '외항의 곱 = 내항의 곱!',
    problemLabel: '2×6 = 3×4 = 12',
    shortTag: '6-2 비례식 · ③',
    summary: '바깥(외항)끼리 곱한 값 = 안쪽(내항)끼리 곱한 값! □도 1초 해결!',
  },
  {
    id: 'ratio6_alloc_denom_trap',
    unitTag: '6-2-4',
    title: '비례배분 분모 합치기 함정',
    problemLabel: '20 × 2/5 = 8',
    shortTag: '6-2 비례식 · ④',
    summary: '20을 2:3으로 나눌 때 2/3 곱하면 오답! 분모는 2+3=5로 20×2/5=8!',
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
const VIOLET_P = '#7C3AED';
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
  Ratio6LessonId,
  { bubble: string; line1: string; line2: string; warn: string; answerBadge: string }
> = {
  ratio6_order_trap: {
    bubble: '“~에 대한” 확인!',
    line1: '5가 기준량(뒤)',
    line2: '3이 비교하는 양(앞)',
    warn: '앗! “~에 대한” 붙은 수가 뒤쪽이야!',
    answerBadge: '3 : 5 완성!',
  },
  ratio6_rate_reverse_trap: {
    bubble: '전체가 분모!',
    line1: '비교(8) ÷ 기준(20)',
    line2: '8/20 = 2/5 = 0.4',
    warn: '앗! 기준량 20이 분모로 가야 해!',
    answerBadge: '비율 = 0.4 (2/5)',
  },
  ratio6_percent_convert: {
    bubble: '×100 변신!',
    line1: '3/5 = 0.6',
    line2: '0.6 × 100 = 60%!',
    warn: '앗! 0.6을 6%로 쓰면 안 돼!',
    answerBadge: '60% 변신 완성!',
  },
  ratio6_concentration_trap: {
    bubble: '전체 무게 체크!',
    line1: '물 170 + 소금 30',
    line2: '= 소금물 200 g!',
    warn: '앗! 분모는 물이 아니라 물+소금(200g)!',
    answerBadge: '진하기 15% 완성!',
  },
  ratio6_prop_zero_trap: {
    bubble: '0 곱하기 주의!',
    line1: '0 아닌 같은 수',
    line2: '× 또는 ÷만 가능!',
    warn: '앗! ×0이나 +2는 비율이 바뀌어!',
    answerBadge: '2 : 3 = 8 : 12!',
  },
  ratio6_simple_decimal_frac: {
    bubble: '분모 날리기!',
    line1: '분모 2, 3 공배수',
    line2: '양쪽에 ×6 곱해!',
    warn: '앗! 한쪽에만 6을 곱하면 안 돼!',
    answerBadge: '3 : 2 자연수 비!',
  },
  ratio6_outer_inner_eq: {
    bubble: '무지개 곱셈!',
    line1: '외항 2 × 6 = 12',
    line2: '내항 3 × 4 = 12',
    warn: '앗! 같은 쪽끼리 곱하면 안 돼!',
    answerBadge: '외항 = 내항 = 12!',
  },
  ratio6_alloc_denom_trap: {
    bubble: '두 비를 합쳐!',
    line1: '분모 = 2 + 3 = 5',
    line2: '20 × 2/5 = 8!',
    warn: '앗! 분모에 한쪽 수(3)만 넣지 마!',
    answerBadge: '8개 · 12개 배분!',
  },
};

export interface Ratio6ShortsPlayerProps {
  lessonId: Ratio6LessonId;
  onClose: () => void;
  closeLabel?: string;
  isModal?: boolean;
  previewMode?: boolean;
  previewPaused?: boolean;
}

export const Ratio6ShortsPlayer: React.FC<Ratio6ShortsPlayerProps> = ({
  lessonId,
  onClose,
  closeLabel = '카드로',
  isModal = false,
  previewMode = false,
  previewPaused = false,
}) => {
  const config = useMemo(
    () => RATIO6_CURRICULUM_LESSONS.find((l) => l.id === lessonId) ?? RATIO6_CURRICULUM_LESSONS[0],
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
      case 'ratio6_order_trap':
        return [
          { step: 0, tipBar: '0단계 · “5에 대한 3의 비”를 기호로 쓰면?' },
          { step: 1, tipBar: '1단계(경보) · 5 : 3 으로 쓰면 순서 오답!' },
          { step: 2, tipBar: '2단계 · “~에 대한” 붙은 5는 콜론 뒤쪽!' },
          { step: 3, tipBar: '3단계 · 정답 3 : 5! 앞=비교, 뒤=기준!' },
        ];
      case 'ratio6_rate_reverse_trap':
        return [
          { step: 0, tipBar: '0단계 · 전체 20명 중 8명의 비율은?' },
          { step: 1, tipBar: '1단계(경보) · 20 ÷ 8 = 2.5는 거꾸로 오답!' },
          { step: 2, tipBar: '2단계 · 비교하는 양(8) ÷ 기준량(20)!' },
          { step: 3, tipBar: '3단계 · 8/20 = 2/5 = 0.4 클리어!' },
        ];
      case 'ratio6_percent_convert':
        return [
          { step: 0, tipBar: '0단계 · 비율 3/5를 백분율(%)로 바꾸면?' },
          { step: 1, tipBar: '1단계(경보) · 0.6을 6%로 쓰면 오답!' },
          { step: 2, tipBar: '2단계 · 0.6 × 100 = 60, 기호 % 붙이기!' },
          { step: 3, tipBar: '3단계 · 3/5 = 0.6 = 60% 완벽 변신!' },
        ];
      case 'ratio6_concentration_trap':
        return [
          { step: 0, tipBar: '0단계 · 물 170g + 소금 30g의 진하기는?' },
          { step: 1, tipBar: '1단계(경보) · 분모를 170g으로 쓰면 오답!' },
          { step: 2, tipBar: '2단계 · 소금물 전체 = 170+30 = 200g!' },
          { step: 3, tipBar: '3단계 · 30/200 × 100 = 15% 완성!' },
        ];
      case 'ratio6_prop_zero_trap':
        return [
          { step: 0, tipBar: '0단계 · 비 2 : 3과 같은 비를 만들려면?' },
          { step: 1, tipBar: '1단계(경보) · ×0 또는 +2 하면 비율 깨짐!' },
          { step: 2, tipBar: '2단계 · 0 아닌 같은 수(×4)를 양쪽에 곱하기!' },
          { step: 3, tipBar: '3단계 · 2 : 3 = 8 : 12 비의 성질 클리어!' },
        ];
      case 'ratio6_simple_decimal_frac':
        return [
          { step: 0, tipBar: '0단계 · 1/2 : 1/3을 간단한 자연수의 비로!' },
          { step: 1, tipBar: '1단계(경보) · 한쪽 항에만 곱하면 오답!' },
          { step: 2, tipBar: '2단계 · 공배수 6을 양쪽에 똑같이 곱하기!' },
          { step: 3, tipBar: '3단계 · 1/2 : 1/3 = 3 : 2 깔끔 완성!' },
        ];
      case 'ratio6_outer_inner_eq':
        return [
          { step: 0, tipBar: '0단계 · 비례식 2 : 3 = 4 : 6 의 절대 법칙!' },
          { step: 1, tipBar: '1단계(경보) · 전항끼리(2×4) 곱하면 오답!' },
          { step: 2, tipBar: '2단계 · 외항(2×6=12) · 내항(3×4=12)!' },
          { step: 3, tipBar: '3단계 · 외항의 곱 = 내항의 곱 = 12!' },
        ];
      case 'ratio6_alloc_denom_trap':
        return [
          { step: 0, tipBar: '0단계 · 사탕 20개를 2 : 3으로 비례배분!' },
          { step: 1, tipBar: '1단계(경보) · 20 × 2/3 쓰면 분모 오답!' },
          { step: 2, tipBar: '2단계 · 분모는 반드시 2 + 3 = 5!' },
          { step: 3, tipBar: '3단계 · 형 8개 + 동생 12개 = 20개 확인!' },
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
          if (prog >= 0.05) fireOnce('r6_s0_jump', 'jump', 0.05);
          if (prog >= 0.44) fireOnce('r6_s0_hint', 'pop', 0.44);
        } else if (step === 1) {
          if (prog >= 0.06) fireOnce('r6_s1_jump', 'jump', 0.06);
          if (prog >= 0.56) fireOnce('r6_s1_siren', 'siren', 0.56);
        } else if (step === 2) {
          if (prog >= 0.04) fireOnce('r6_s2_j', 'jump', 0.04);
          if (prog >= 0.32) fireOnce('r6_s2_pop', 'pop', 0.32);
          if (prog >= 0.72) fireOnce('r6_s2_ding', 'ding', 0.72);
        } else if (step === 3) {
          if (prog >= 0.08) fireOnce('r6_s3_j', 'jump', 0.08);
          if (prog >= 0.54) fireOnce('r6_s3_ding', 'ding', 0.54);
          if (prog >= 0.78) fireOnce('r6_s3_win', 'fanfare', 0.78);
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
                soundEnabled ? 'bg-violet-600 text-white' : 'bg-white hover:bg-slate-100 text-slate-800'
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
              ? 'relative w-full max-h-full aspect-[3/4] overflow-hidden bg-violet-100'
              : 'relative w-full max-w-[390px] aspect-[3/4] border-2 border-slate-900 overflow-hidden shadow-[4px_4px_0px_#141B29] bg-violet-100 cursor-pointer touch-manipulation focus:outline-none'
          }
        >
          {!isPlaying && !previewMode && (
            <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center bg-slate-950/15">
              <div className="w-14 h-14 rounded-full bg-slate-950/70 border-2 border-white text-white flex items-center justify-center shadow-lg">
                <Play className="w-6 h-6 fill-current ml-0.5" />
              </div>
            </div>
          )}

          <svg viewBox="0 0 360 480" className="w-full h-full block select-none" role="img" aria-label={`${config.problemLabel} 3:4 제이맨 비와 비율·비례식 쇼츠`}>
            <defs>
              <linearGradient id="r6-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#C4B5FD" />
                <stop offset="68%" stopColor="#EDE9FE" />
                <stop offset="100%" stopColor="#F5F3FF" />
              </linearGradient>
              <linearGradient id="r6-night" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0F172A" />
                <stop offset="100%" stopColor="#2E1065" />
              </linearGradient>
            </defs>

            <rect x="0" y="0" width="360" height="480" fill={isChampion ? 'url(#r6-night)' : 'url(#r6-sky)'} />

            {isChampion && (
              <g opacity="0.36">
                <polygon points="180,240 0,0 75,0" fill="#4C1D95" />
                <polygon points="180,240 135,0 225,0" fill="#5B21B6" />
                <polygon points="180,240 285,0 360,0" fill="#4C1D95" />
                <polygon points="180,240 360,120 360,220" fill="#2E1065" />
                <polygon points="180,240 0,120 0,220" fill="#2E1065" />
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

            <text x="16" y="26" className="font-game" fontSize="12" fill={isChampion ? GOLD_SUM : '#3B0764'}>
              {config.shortTag}
            </text>
            <text x="332" y="26" textAnchor="end" className="font-mono-num font-bold" fontSize="10.5" fill={isChampion ? '#94A3B8' : '#5B21B6'}>
              haebolclass
            </text>
            <g transform="translate(343, 21) scale(0.3)">
              <circle cx="0" cy="0" r="11" fill="none" stroke={isChampion ? GOLD_SUM : '#5B21B6'} strokeWidth="4" />
              <line x1="0" y1="11" x2="0" y2="28" stroke={isChampion ? GOLD_SUM : '#5B21B6'} strokeWidth="4" />
              <line x1="-10" y1="18" x2="10" y2="14" stroke={isChampion ? GOLD_SUM : '#5B21B6'} strokeWidth="4" />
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

            <text x="180" y="64" textAnchor="middle" className="font-game" fontSize="18" fill={isChampion ? GOLD_SUM : INK}>
              {config.title}
            </text>

            {renderRatio6Visual(lessonId, step, p, isChampion, blinkOn)}

            {/* Step 0 J-man + Bubble + Ground-Anchored HINT Sign */}
            {step === 0 && (
              <g>
                {renderJollaman({ x: 92, y: 344, pose: 'idle', phase: p, thinking: true, scale: 0.92 })}
                {p >= 0.14 && (
                  <g transform={`translate(92, 276) scale(${easeOutBack(seg(p, 0.14, 0.34))})`}>
                    <rect x="-60" y="-26" width="120" height="30" rx="11" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" />
                    <polygon points="-6,4 6,4 -2,14" fill="#FFFFFF" stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
                    <line x1="-5" y1="4" x2="5" y2="4" stroke="#FFFFFF" strokeWidth="3" />
                    <text x="0" y="-6" textAnchor="middle" className="font-game" fontSize="11.2" fill={INK}>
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
                  <rect x="-122" y="-20" width="244" height="40" rx="12" fill={isChampion ? GOLD_SUM : '#ECFDF5'} stroke={INK} strokeWidth="2.8" />
                  <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="16.2" fill={INK}>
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
              <rect x="0" y="0" width="336" height="32" rx="6" fill="#0F172A" stroke="#7C3AED" strokeWidth="1.6" />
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
              accentColor="violet"
            />
          </div>
        )}
      </div>
    </div>
  );
};

function renderRatio6Visual(lessonId: Ratio6LessonId, step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const stroke = isChampion ? '#F8FAFC' : INK;

  if (lessonId === 'ratio6_order_trap') {
    const swapT = step >= 2 ? easeOutCubic(seg(p, 0.15, 0.65)) : 0;
    const x3 = step >= 3 ? -56 : step === 1 ? 56 : step === 2 ? lerp(56, -56, swapT) : -56;
    const x5 = step >= 3 ? 56 : step === 1 ? -56 : step === 2 ? lerp(-56, 56, swapT) : 56;
    return (
      <g>
        <text x="180" y="106" textAnchor="middle" className="font-game" fontSize="16" fill={isChampion ? '#FDE68A' : VIOLET_P}>
          “5에 대한 3의 비”
        </text>
        <g transform="translate(180, 178)">
          <g transform={`translate(${x3}, 0)`}>
            <rect x="-34" y="-34" width="68" height="68" rx="14" fill="#FED7AA" stroke={ORANGE_P} strokeWidth="3" />
            <text x="0" y="10" textAnchor="middle" className="font-game" fontSize="30" fill={INK}>3</text>
            <text x="0" y="52" textAnchor="middle" className="font-game" fontSize="10.5" fill={isChampion ? '#FDE68A' : ORANGE_P}>비교하는 양</text>
          </g>
          <text x="0" y="10" textAnchor="middle" className="font-game" fontSize="34" fill={stroke}>:</text>
          <g transform={`translate(${x5}, 0)`}>
            <rect x="-34" y="-34" width="68" height="68" rx="14" fill="#BFDBFE" stroke={BLUE_P} strokeWidth="3" />
            <text x="0" y="10" textAnchor="middle" className="font-game" fontSize="30" fill={INK}>5</text>
            <text x="0" y="52" textAnchor="middle" className="font-game" fontSize="10.5" fill={isChampion ? '#7DD3FC' : BLUE_P}>기준량(~에 대한)</text>
          </g>
        </g>
        {step === 1 && (
          <g transform="translate(180, 266)">
            <rect x="-92" y="-18" width="184" height="36" rx="10" fill={blinkOn ? '#FEE2E2' : '#FFFFFF'} stroke={RED_WARN} strokeWidth="2.6" />
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="16" fill={RED_WARN}>5 : 3 ❌</text>
          </g>
        )}
      </g>
    );
  }

  if (lessonId === 'ratio6_rate_reverse_trap') {
    return (
      <g>
        <text x="180" y="106" textAnchor="middle" className="font-game" fontSize="14.5" fill={isChampion ? '#E2E8F0' : INK}>
          전체 20명 중 안경 쓴 학생 8명
        </text>
        {step === 1 ? (
          <g transform="translate(180, 194)">
            <rect x="-112" y="-38" width="224" height="76" rx="14" fill={blinkOn ? '#FEE2E2' : '#FFFFFF'} stroke={RED_WARN} strokeWidth="3" />
            <text x="0" y="-4" textAnchor="middle" className="font-game" fontSize="22" fill={RED_WARN}>20 ÷ 8 = 2.5 ❌</text>
            <text x="0" y="20" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">기준량 20이 앞으로 오면 오답!</text>
          </g>
        ) : (
          <g transform="translate(180, 194)">
            <rect x="-126" y="-40" width="252" height="80" rx="14" fill={isChampion ? '#1E293B' : '#FFFFFF'} stroke={EMERALD_P} strokeWidth="3" />
            <text x="-66" y="-6" textAnchor="middle" className="font-game" fontSize="22" fill={isChampion ? GOLD_SUM : ORANGE_P}>8</text>
            <line x1="-88" y1="2" x2="-44" y2="2" stroke={stroke} strokeWidth="3" />
            <text x="-66" y="24" textAnchor="middle" className="font-game" fontSize="22" fill={isChampion ? '#7DD3FC' : BLUE_P}>20</text>
            <text x="-12" y="10" textAnchor="middle" className="font-game" fontSize="22" fill={stroke}>=</text>
            <text x="58" y="-2" textAnchor="middle" className="font-game" fontSize="22" fill={isChampion ? '#6EE7B7' : EMERALD_P}>2/5</text>
            <text x="58" y="24" textAnchor="middle" className="font-game" fontSize="18" fill={isChampion ? GOLD_SUM : VIOLET_P}>= 0.4</text>
          </g>
        )}
      </g>
    );
  }

  if (lessonId === 'ratio6_percent_convert') {
    const showPct = step >= 3 || (step === 2 && p >= 0.52);
    return (
      <g>
        <g transform="translate(180, 168)">
          <g transform="translate(-88, 0)">
            <rect x="-42" y="-36" width="84" height="72" rx="12" fill={isChampion ? '#1E293B' : '#FFFFFF'} stroke={BLUE_P} strokeWidth="2.8" />
            <text x="0" y="-4" textAnchor="middle" className="font-game" fontSize="22" fill={isChampion ? GOLD_SUM : ORANGE_P}>3</text>
            <line x1="-16" y1="2" x2="16" y2="2" stroke={stroke} strokeWidth="3" />
            <text x="0" y="24" textAnchor="middle" className="font-game" fontSize="22" fill={isChampion ? '#7DD3FC' : BLUE_P}>5</text>
          </g>
          <text x="-38" y="8" textAnchor="middle" className="font-game" fontSize="22" fill={stroke}>=</text>
          <g transform="translate(8, 0)">
            <rect x="-36" y="-30" width="72" height="60" rx="12" fill={isChampion ? '#1E293B' : '#FFFFFF'} stroke={VIOLET_P} strokeWidth="2.8" />
            <text x="0" y="8" textAnchor="middle" className="font-game" fontSize="22" fill={isChampion ? '#C4B5FD' : VIOLET_P}>0.6</text>
          </g>
          <text x="58" y="-22" textAnchor="middle" className="font-game" fontSize="11.5" fill={EMERALD_P}>×100</text>
          <text x="56" y="8" textAnchor="middle" className="font-game" fontSize="22" fill={EMERALD_P}>→</text>
          <g transform="translate(106, 0)">
            <rect x="-38" y="-32" width="76" height="64" rx="12" fill={step === 1 ? (blinkOn ? '#FEE2E2' : '#FFFFFF') : isChampion ? '#1E293B' : '#ECFDF5'} stroke={step === 1 ? RED_WARN : EMERALD_P} strokeWidth="3" />
            <text x="0" y="9" textAnchor="middle" className="font-game" fontSize="22" fill={step === 1 ? RED_WARN : isChampion ? GOLD_SUM : EMERALD_P}>
              {step === 1 ? '6%' : showPct ? '60%' : '?'}
            </text>
          </g>
        </g>
        {step >= 2 && (
          <text x="180" y="244" textAnchor="middle" className="font-game" fontSize="13.5" fill={isChampion ? '#FDE68A' : VIOLET_P}>
            비율 0.6 × 100 = 백분율 60%!
          </text>
        )}
      </g>
    );
  }

  if (lessonId === 'ratio6_concentration_trap') {
    return (
      <g>
        {/* Beaker */}
        <g transform="translate(76, 120)">
          <rect x="-42" y="0" width="84" height="96" rx="8" fill="#E0F2FE" stroke={stroke} strokeWidth="3" />
          <rect x="-40" y="34" width="80" height="60" rx="5" fill="#38BDF8" opacity="0.6" />
          <text x="0" y="64" textAnchor="middle" className="font-game" fontSize="11.5" fill="#0F172A">물 170g</text>
          <text x="0" y="82" textAnchor="middle" className="font-game" fontSize="11.5" fill="#0F172A">+ 소금 30g</text>
        </g>
        <g transform="translate(226, 170)">
          {step === 1 ? (
            <g>
              <rect x="-86" y="-42" width="172" height="84" rx="12" fill={blinkOn ? '#FEE2E2' : '#FFFFFF'} stroke={RED_WARN} strokeWidth="3" />
              <text x="0" y="-8" textAnchor="middle" className="font-game" fontSize="17" fill={RED_WARN}>30 / 170 ❌</text>
              <text x="0" y="18" textAnchor="middle" className="font-game" fontSize="11.5" fill="#991B1B">물 무게만 넣으면 오답!</text>
            </g>
          ) : (
            <g>
              <rect x="-90" y="-44" width="180" height="88" rx="12" fill={isChampion ? '#1E293B' : '#FFFFFF'} stroke={EMERALD_P} strokeWidth="3" />
              <text x="0" y="-12" textAnchor="middle" className="font-game" fontSize="17" fill={isChampion ? GOLD_SUM : ORANGE_P}>30</text>
              <line x1="-58" y1="-4" x2="58" y2="-4" stroke={stroke} strokeWidth="2.8" />
              <text x="0" y="16" textAnchor="middle" className="font-game" fontSize="14.5" fill={isChampion ? '#7DD3FC' : BLUE_P}>170+30 = 200</text>
              <text x="0" y="36" textAnchor="middle" className="font-game" fontSize="14" fill={isChampion ? '#6EE7B7' : EMERALD_P}>× 100 = 15%</text>
            </g>
          )}
        </g>
      </g>
    );
  }

  if (lessonId === 'ratio6_prop_zero_trap') {
    return (
      <g>
        <g transform="translate(180, 166)">
          <rect x="-112" y="-34" width="96" height="68" rx="12" fill={isChampion ? '#1E293B' : '#FFFFFF'} stroke={BLUE_P} strokeWidth="3" />
          <text x="-64" y="9" textAnchor="middle" className="font-game" fontSize="26" fill={isChampion ? GOLD_SUM : BLUE_P}>2 : 3</text>
          <text x="0" y="10" textAnchor="middle" className="font-game" fontSize="26" fill={step === 1 ? RED_WARN : EMERALD_P}>
            {step === 1 ? '≠' : '='}
          </text>
          <rect x="20" y="-34" width="106" height="68" rx="12" fill={step === 1 ? (blinkOn ? '#FEE2E2' : '#FFFFFF') : isChampion ? '#1E293B' : '#ECFDF5'} stroke={step === 1 ? RED_WARN : EMERALD_P} strokeWidth="3" />
          <text x="73" y="9" textAnchor="middle" className="font-game" fontSize="24" fill={step === 1 ? RED_WARN : isChampion ? GOLD_SUM : EMERALD_P}>
            {step === 1 ? '0 : 0' : '8 : 12'}
          </text>
          {step >= 2 && (
            <text x="4" y="-44" textAnchor="middle" className="font-game" fontSize="13.5" fill={EMERALD_P}>
              앞·뒤 똑같이 ×4!
            </text>
          )}
          {step === 1 && (
            <text x="4" y="-44" textAnchor="middle" className="font-game" fontSize="13.5" fill={RED_WARN}>
              ×0 절대 금지!
            </text>
          )}
        </g>
      </g>
    );
  }

  if (lessonId === 'ratio6_simple_decimal_frac') {
    return (
      <g>
        <g transform="translate(180, 148)">
          <text x="0" y="0" textAnchor="middle" className="font-game" fontSize="26" fill={isChampion ? '#E2E8F0' : INK}>
            1/2 : 1/3
          </text>
          {step === 1 && (
            <g transform="translate(0, 68)">
              <rect x="-102" y="-26" width="204" height="52" rx="11" fill={blinkOn ? '#FEE2E2' : '#FFFFFF'} stroke={RED_WARN} strokeWidth="2.8" />
              <text x="0" y="7" textAnchor="middle" className="font-game" fontSize="18" fill={RED_WARN}>1 : 1/3 ❌ (한쪽만 ×2)</text>
            </g>
          )}
          {step >= 2 && (
            <g transform="translate(0, 56)">
              <text x="0" y="-12" textAnchor="middle" className="font-game" fontSize="14.5" fill={EMERALD_P}>
                양쪽에 공배수 ×6 곱하기!
              </text>
              <rect x="-86" y="6" width="172" height="54" rx="12" fill={isChampion ? '#1E293B' : '#ECFDF5'} stroke={EMERALD_P} strokeWidth="3" />
              <text x="0" y="42" textAnchor="middle" className="font-game" fontSize="28" fill={isChampion ? GOLD_SUM : EMERALD_P}>
                3 : 2
              </text>
            </g>
          )}
        </g>
      </g>
    );
  }

  if (lessonId === 'ratio6_outer_inner_eq') {
    const showArcs = step >= 2;
    return (
      <g>
        <g transform="translate(180, 184)">
          {/* Outer & Inner rainbow arcs */}
          {showArcs && (
            <>
              <path d="M -96 -22 Q 0 -106 96 -22" fill="none" stroke={ORANGE_P} strokeWidth="4.2" strokeLinecap="round" />
              <text x="0" y="-76" textAnchor="middle" className="font-game" fontSize="13.5" fill={isChampion ? GOLD_SUM : ORANGE_P}>
                외항: 2 × 6 = 12
              </text>
              <path d="M -32 22 Q 0 78 32 22" fill="none" stroke={BLUE_P} strokeWidth="4.2" strokeLinecap="round" />
              <text x="0" y="72" textAnchor="middle" className="font-game" fontSize="13.5" fill={isChampion ? '#7DD3FC' : BLUE_P}>
                내항: 3 × 4 = 12
              </text>
            </>
          )}
          <text x="-96" y="8" textAnchor="middle" className="font-game" fontSize="30" fill={isChampion ? GOLD_SUM : ORANGE_P}>2</text>
          <text x="-64" y="6" textAnchor="middle" className="font-game" fontSize="24" fill={stroke}>:</text>
          <text x="-32" y="8" textAnchor="middle" className="font-game" fontSize="30" fill={isChampion ? '#7DD3FC' : BLUE_P}>3</text>
          <text x="0" y="8" textAnchor="middle" className="font-game" fontSize="26" fill={stroke}>=</text>
          <text x="32" y="8" textAnchor="middle" className="font-game" fontSize="30" fill={isChampion ? '#7DD3FC' : BLUE_P}>4</text>
          <text x="64" y="6" textAnchor="middle" className="font-game" fontSize="24" fill={stroke}>:</text>
          <text x="96" y="8" textAnchor="middle" className="font-game" fontSize="30" fill={isChampion ? GOLD_SUM : ORANGE_P}>6</text>
        </g>
        {step === 1 && (
          <g transform="translate(180, 266)">
            <rect x="-108" y="-18" width="216" height="36" rx="10" fill={blinkOn ? '#FEE2E2' : '#FFFFFF'} stroke={RED_WARN} strokeWidth="2.6" />
            <text x="0" y="6" textAnchor="middle" className="font-game" fontSize="15.5" fill={RED_WARN}>2 × 4 = 8 ≠ 3 × 6 ❌</text>
          </g>
        )}
      </g>
    );
  }

  // ratio6_alloc_denom_trap
  return (
    <g>
      <text x="180" y="106" textAnchor="middle" className="font-game" fontSize="15" fill={isChampion ? '#E2E8F0' : INK}>
        사탕 20개를 2 : 3 으로 비례배분!
      </text>
      <g transform="translate(50, 126)">
        {[0, 1, 2, 3, 4].map((i) => (
          <rect
            key={i}
            x={i * 52}
            y="0"
            width="52"
            height="42"
            fill={i < 2 ? ORANGE_P : BLUE_P}
            stroke={stroke}
            strokeWidth="2.6"
          />
        ))}
        <text x="52" y="62" textAnchor="middle" className="font-game" fontSize="12" fill={isChampion ? GOLD_SUM : ORANGE_P}>형 2/5 (8개)</text>
        <text x="182" y="62" textAnchor="middle" className="font-game" fontSize="12" fill={isChampion ? '#7DD3FC' : BLUE_P}>동생 3/5 (12개)</text>
      </g>
      {step === 1 ? (
        <g transform="translate(180, 248)">
          <rect x="-102" y="-26" width="204" height="52" rx="11" fill={blinkOn ? '#FEE2E2' : '#FFFFFF'} stroke={RED_WARN} strokeWidth="2.8" />
          <text x="0" y="7" textAnchor="middle" className="font-game" fontSize="18" fill={RED_WARN}>20 × 2/3 ❌</text>
        </g>
      ) : step >= 2 ? (
        <g transform="translate(180, 244)">
          <text x="0" y="0" textAnchor="middle" className="font-game" fontSize="17" fill={isChampion ? GOLD_SUM : EMERALD_P}>
            20 × 2/(2+3) = 20 × 2/5 = 8!
          </text>
          <text x="0" y="24" textAnchor="middle" className="font-game" fontSize="12.5" fill={isChampion ? '#CBD5E1' : '#334155'}>
            검산: 8 + 12 = 20개 딱 맞아!
          </text>
        </g>
      ) : null}
    </g>
  );
}

function renderChampionSparks(cx: number, cy: number, p: number) {
  const pts = [
    { a: -135, r: 62, c: GOLD_SUM },
    { a: -90, r: 72, c: '#C4B5FD' },
    { a: -45, r: 62, c: '#34D399' },
    { a: -165, r: 48, c: '#7DD3FC' },
    { a: -15, r: 48, c: '#FDE047' },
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
      <circle cx="0" cy="-24" r="14" fill="#FFFFFF" stroke={INK} strokeWidth="3.2" />
      <circle cx="-4.5" cy="-26" r="2.2" fill={INK} />
      <circle cx="4.5" cy="-26" r="2.2" fill={INK} />
      <g transform="translate(0, -21)">
        <path d={mouth} fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
      </g>
      <line x1="0" y1="-10" x2="0" y2="18" stroke={INK} strokeWidth="4.2" strokeLinecap="round" />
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
      <line x1="0" y1="18" x2={-10 + swing * 0.6} y2="40" stroke={INK} strokeWidth="4" strokeLinecap="round" />
      <line x1="0" y1="18" x2={10 - swing * 0.6} y2="40" stroke={INK} strokeWidth="4" strokeLinecap="round" />
    </g>
  );
}
