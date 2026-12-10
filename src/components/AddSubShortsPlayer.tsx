import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Gauge, Play, Volume2, VolumeX } from 'lucide-react';
import { cartoonAudio } from '../utils/cartoonAudioEngine';
import { ShortsCompactControlBar } from './ShortsCompactControlBar';

export type AddSubLessonId =
  | 'add1_8plus5_horiz'
  | 'add1_7plus4_carry'
  | 'sub1_13minus5_borrow';

interface AddSubShortsPlayerProps {
  lessonId: AddSubLessonId;
  onClose: () => void;
  closeLabel?: string;
  isModal?: boolean;
  previewMode?: boolean;
  previewPaused?: boolean;
}

interface AddSubStepMeta {
  step: number;
  shortTitle: string;
  tipBar: string;
}

const INK = '#141B29';
const BLUE_1F = '#2563EB';
const EMERALD = '#059669';
const JOLLA_PURPLE = '#7C3AED';
const GOLD_SUM = '#FACC15';

const COL_TENS_X = 174;
const COL_ONES_X = 224;
const SQ_X = 254;
const SQ4_YS = [180, 195, 210, 225] as const;
const SQ3_TOP_YS = [136, 151, 166] as const;

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * clamp01(t);
const easeOutCubic = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
const easeInOutCubic = (t: number) => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};

export const AddSubShortsPlayer: React.FC<AddSubShortsPlayerProps> = ({
  lessonId,
  onClose,
  closeLabel = '카드로',
  isModal = false,
  previewMode = false,
  previewPaused = false,
}) => {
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

  const isHorizLesson = lessonId === 'add1_8plus5_horiz';
  const isBorrowLesson = lessonId === 'sub1_13minus5_borrow';

  const stepsMeta = useMemo<AddSubStepMeta[]>(
    () =>
      isHorizLesson
        ? [
            {
              step: 0,
              shortTitle: '문제 대기',
              tipBar: '0단계 · 8 + 5',
            },
            {
              step: 1,
              shortTitle: '8 고정 · 5 블록화',
              tipBar: '1단계 · 큰 수 고정과 작은 수 나누기',
            },
            {
              step: 2,
              shortTitle: '짝꿍수 · ㅅ 가르기',
              tipBar: '2단계 · 10 짝꿍수와 ㅅ 가르기',
            },
            {
              step: 3,
              shortTitle: '8 + 2 = 10 만들기',
              tipBar: '3단계 · 10 만들기',
            },
            {
              step: 4,
              shortTitle: '13 완성',
              tipBar: '4단계 · 13 완성',
            },
          ]
        : isBorrowLesson
        ? [
            {
              step: 0,
              shortTitle: '문제 대기',
              tipBar: '0단계 · 13 - 5',
            },
            {
              step: 1,
              shortTitle: '십의 자리에서 10 빌리기',
              tipBar: '1단계 · 3에서 5 못 빼! 10 빌려오기',
            },
            {
              step: 2,
              shortTitle: '짝꿍수 · 10 - 5 = 5',
              tipBar: '2단계 · 10 짝꿍수로 5 빼기',
            },
            {
              step: 3,
              shortTitle: '5 + 3 = 8 합체',
              tipBar: '3단계 · 남은 5와 3 합쳐 8!',
            },
            {
              step: 4,
              shortTitle: '8 완성',
              tipBar: '4단계 · 8 완성',
            },
          ]
        : [
            {
              step: 0,
              shortTitle: '문제 대기',
              tipBar: '0단계 · 7 + 4',
            },
            {
              step: 1,
              shortTitle: '7 고정 · 4 블록화',
              tipBar: '1단계 · 큰 수 고정과 작은 수 나누기',
            },
            {
              step: 2,
              shortTitle: '짝꿍수 · 3블록 합체',
              tipBar: '2단계 · 10 짝꿍수',
            },
            {
              step: 3,
              shortTitle: '10묶음 변신',
              tipBar: '3단계 · 10을 1묶음으로',
            },
            {
              step: 4,
              shortTitle: '11 완성',
              tipBar: '4단계 · 11 완성',
            },
          ],
    [isHorizLesson, isBorrowLesson]
  );

  const maxStep = stepsMeta.length - 1;
  const activeMeta = stepsMeta[step] ?? stepsMeta[0];

  useEffect(() => {
    pendingSeekProgressRef.current = 0;
    animProgressRef.current = 0;
    lastAnimStepKeyRef.current = '';
    setStep(previewMode ? 1 : 0);
    setAnimProgress(0);
    setIsPlaying(true);
  }, [lessonId, previewMode]);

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

    const baseMs = isHorizLesson
      ? step === 0
        ? 1800
        : step === 1
        ? 5200
        : step === 2
        ? 4800
        : step === 3
        ? 4600
        : 3200
      : isBorrowLesson
      ? step === 0
        ? 1800
        : step === 1
        ? 5400
        : step === 2
        ? 4800
        : step === 3
        ? 4600
        : 3000
      : step === 0
      ? 1800
      : step === 1
      ? 5400
      : step === 2
      ? 4400
      : step === 3
      ? 5200
      : 3000;

    const durationMs = previewMode
      ? baseMs * 0.72
      : slowMode
      ? baseMs * 1.75
      : baseMs;

    const holdMs = previewMode
      ? 120
      : step === 0
      ? 240
      : step === maxStep
      ? slowMode
        ? 1400
        : 850
      : slowMode
      ? 850
      : 420;

    let rafId = 0;
    let holdTimer: number | null = null;
    let startTime: number | null = null;
    const startOffsetMs = startProg * durationMs;

    const fireOnce = (
      key: string,
      cue: Parameters<typeof cartoonAudio.playSfx>[0],
      minProg = 0
    ) => {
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
        if (isHorizLesson) {
          if (step === 0) {
            if (prog >= 0.04) fireOnce('ah_s0_boing', 'boing', 0.04);
          } else if (step === 1) {
            if (prog >= 0.03) fireOnce('ah_s1_sign', 'whoosh', 0.03);
            if (prog >= 0.23) fireOnce('ah_s1_pick', 'pop', 0.23);
            if (prog >= 0.29) fireOnce('ah_s1_leap', 'jump', 0.29);
            if (prog >= 0.5) fireOnce('ah_s1_lock', 'thud', 0.5);
            if (prog >= 0.52) fireOnce('ah_s1_ding', 'ding', 0.52);
            if (prog >= 0.76) fireOnce('ah_s1_puff', 'pop', 0.76);
          } else if (step === 2) {
            if (prog >= 0.1) fireOnce('ah_s2_card', 'whoosh', 0.1);
            if (prog >= 0.24) fireOnce('ah_s2_match', 'ding', 0.24);
            if (prog >= 0.34) fireOnce('ah_s2_leap', 'jump', 0.34);
            if (prog >= 0.46) fireOnce('ah_s2_split', 'chop', 0.46);
            if (prog >= 0.74) fireOnce('ah_s2_pop', 'pop', 0.74);
          } else if (step === 3) {
            if (prog >= 0.06) fireOnce('ah_s3_leap', 'jump', 0.06);
            if (prog >= 0.18) fireOnce('ah_s3_pull', 'whoosh', 0.18);
            if (prog >= 0.54) fireOnce('ah_s3_ten', 'coin', 0.54);
          } else if (step === 4) {
            if (prog >= 0.08) fireOnce('ah_s4_ding', 'ding', 0.08);
            if (prog >= 0.34) fireOnce('ah_s4_win', 'fanfare', 0.34);
          }
        } else if (isBorrowLesson) {
          if (step === 0) {
            if (prog >= 0.04) fireOnce('sb_s0_boing', 'boing', 0.04);
          } else if (step === 1) {
            if (prog >= 0.03) fireOnce('sb_s1_sign', 'whoosh', 0.03);
            if (prog >= 0.16) fireOnce('sb_s1_leap1', 'jump', 0.16);
            if (prog >= 0.3) fireOnce('sb_s1_alert', 'boing', 0.3);
            if (prog >= 0.47) fireOnce('sb_s1_leap2', 'jump', 0.47);
            if (prog >= 0.6) fireOnce('sb_s1_bonk', 'bonk', 0.6);
            if (prog >= 0.65) fireOnce('sb_s1_pop10', 'pop', 0.65);
          } else if (step === 2) {
            if (prog >= 0.1) fireOnce('sb_s2_card', 'whoosh', 0.1);
            if (prog >= 0.22) fireOnce('sb_s2_match', 'ding', 0.22);
            if (prog >= 0.36) fireOnce('sb_s2_leap', 'jump', 0.36);
            if (prog >= 0.52) fireOnce('sb_s2_cut', 'chop', 0.52);
            if (prog >= 0.74) fireOnce('sb_s2_left', 'pop', 0.74);
          } else if (step === 3) {
            if (prog >= 0.08) fireOnce('sb_s3_leap', 'jump', 0.08);
            if (prog >= 0.24) fireOnce('sb_s3_merge', 'whoosh', 0.24);
            if (prog >= 0.52) fireOnce('sb_s3_ans', 'coin', 0.52);
            if (prog >= 0.68) fireOnce('sb_s3_ding', 'ding', 0.68);
          } else if (step === 4) {
            if (prog >= 0.08) fireOnce('sb_s4_ding', 'ding', 0.08);
            if (prog >= 0.32) fireOnce('sb_s4_win', 'fanfare', 0.32);
          }
        } else {
          if (step === 0) {
            if (prog >= 0.04) fireOnce('as_s0_boing', 'boing', 0.04);
          } else if (step === 1) {
            if (prog >= 0.03) fireOnce('as_s1_sign', 'whoosh', 0.03);
            if (prog >= 0.23) fireOnce('as_s1_pick', 'pop', 0.23);
            if (prog >= 0.29) fireOnce('as_s1_leap', 'jump', 0.29);
            if (prog >= 0.5) fireOnce('as_s1_lock', 'thud', 0.5);
            if (prog >= 0.52) fireOnce('as_s1_ding', 'ding', 0.52);
            if (prog >= 0.76) fireOnce('as_s1_puff', 'pop', 0.76);
          } else if (step === 2) {
            if (prog >= 0.1) fireOnce('as_s2_lift', 'whoosh', 0.1);
            if (prog >= 0.24) fireOnce('as_s2_match', 'ding', 0.24);
            if (prog >= 0.36) fireOnce('as_s2_grab', 'jump', 0.36);
            if (prog >= 0.5) fireOnce('as_s2_fly', 'whoosh', 0.5);
            if (prog >= 0.86) fireOnce('as_s2_merge', 'pop', 0.86);
          } else if (step === 3) {
            if (prog >= 0.04) fireOnce('as_s3_ones', 'thud', 0.04);
            if (prog >= 0.3) fireOnce('as_s3_slide', 'whoosh', 0.3);
            if (prog >= 0.42) fireOnce('as_s3_siren', 'siren', 0.42);
            if (prog >= 0.48) fireOnce('as_s3_j1', 'jump', 0.48);
            if (prog >= 0.6) fireOnce('as_s3_hit1', 'bonk', 0.6);
            if (prog >= 0.74) fireOnce('as_s3_morph', 'coin', 0.74);
          } else if (step === 4) {
            if (prog >= 0.08) fireOnce('as_s4_ding', 'ding', 0.08);
            if (prog >= 0.32) fireOnce('as_s4_win', 'fanfare', 0.32);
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
  }, [step, effectivePlaying, previewMode, slowMode, effectiveSound, lessonId, maxStep, isHorizLesson, isBorrowLesson]);

  const p = animProgress;
  const isSirenOrFlashActive = isHorizLesson
    ? step === 2 && p >= 0.22 && p < 0.72
    : isBorrowLesson
    ? (step === 1 && p >= 0.28 && p < 0.46) || (step === 2 && p >= 0.22 && p < 0.6)
    : (step === 2 && p >= 0.22 && p < 0.55) || (step === 3 && p >= 0.41 && p < 0.74);

  useEffect(() => {
    if (!isSirenOrFlashActive) {
      setBlinkOn(true);
      return;
    }
    const id = window.setInterval(() => setBlinkOn((v) => !v), 260);
    return () => window.clearInterval(id);
  }, [isSirenOrFlashActive]);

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

  const isChampion = step === 4 && p >= (isHorizLesson ? 0.34 : 0.32);
  const showRedSirenNow = !isHorizLesson && !isBorrowLesson && step === 3 && p >= 0.41 && p < 0.74;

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
              {isHorizLesson
                ? '8 + 5 = 13 받아올림 가로셈'
                : isBorrowLesson
                ? '13 - 5 = 8 받아내림 세로셈'
                : '7 + 4 = 11 받아올림 세로셈'}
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
              {soundEnabled ? (
                <Volume2 className="w-3.5 h-3.5" />
              ) : (
                <VolumeX className="w-3.5 h-3.5" />
              )}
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
            aria-label={
              isHorizLesson
                ? '8 + 5 = 13 받아올림 가로셈 3:4 제이맨 쇼츠'
                : isBorrowLesson
                ? '13 - 5 = 8 받아내림 세로셈 3:4 제이맨 쇼츠'
                : '7 + 4 = 11 받아올림 세로셈 3:4 제이맨 쇼츠'
            }
          >
            <defs>
              <linearGradient id="as-34-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="72%" stopColor="#BAE6FD" />
                <stop offset="100%" stopColor="#E0F2FE" />
              </linearGradient>
              <linearGradient id="as-34-night" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0F172A" />
                <stop offset="100%" stopColor="#1E293B" />
              </linearGradient>
            </defs>

            <rect
              x="0"
              y="0"
              width="360"
              height="480"
              fill={isChampion ? 'url(#as-34-night)' : 'url(#as-34-sky)'}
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
              <circle
                cx="0"
                cy="0"
                r="11"
                fill="none"
                stroke={isChampion ? GOLD_SUM : '#0369A1'}
                strokeWidth="4"
              />
              <line
                x1="0"
                y1="11"
                x2="0"
                y2="28"
                stroke={isChampion ? GOLD_SUM : '#0369A1'}
                strokeWidth="4"
              />
              <line
                x1="-10"
                y1="18"
                x2="10"
                y2="14"
                stroke={isChampion ? GOLD_SUM : '#0369A1'}
                strokeWidth="4"
              />
            </g>

            {/* Rolling Green Grass Hills */}
            <path
              d="M 0 388 Q 100 374 200 385 T 360 378 L 360 480 L 0 480 Z"
              fill={isChampion ? '#1E293B' : '#4ADE80'}
            />
            <path
              d="M 0 404 Q 150 394 360 402 L 360 480 L 0 480 Z"
              fill={isChampion ? '#0F172A' : '#22C55E'}
            />

            {/* Place-Value Rails (vertical carry lesson only) */}
            {!isHorizLesson &&
              (
                [
                  { label: '십', x: COL_TENS_X, isOnes: false },
                  { label: '일', x: COL_ONES_X, isOnes: true },
                ] as const
              ).map((col) => (
                <g key={col.label}>
                  <line
                    x1={col.x}
                    y1="106"
                    x2={col.x}
                    y2="424"
                    stroke={isChampion ? 'rgba(250,204,21,0.16)' : 'rgba(255,255,255,0.56)'}
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />
                  <text
                    x={col.x}
                    y="102"
                    textAnchor="middle"
                    className="font-game"
                    fontSize="12"
                    fill={isChampion ? '#FDE047' : col.isOnes ? BLUE_1F : '#0F766E'}
                  >
                    {col.label}
                  </text>
                </g>
              ))}

            {/* Rotating Red Siren (Step 3 101 Trap) */}
            {showRedSirenNow && (() => {
              const spinRad = p * Math.PI * 14;
              const sweepX = Math.sin(spinRad) * 26;
              const sweepUp = -16 - Math.abs(Math.cos(spinRad)) * 18;
              return (
                <g transform="translate(52, 124)">
                  <g opacity={blinkOn ? 0.94 : 0.42}>
                    <polygon
                      points={`0,-6 ${sweepX - 10},${sweepUp} ${sweepX + 10},${sweepUp}`}
                      fill="#EF4444"
                      opacity="0.48"
                    />
                    <polygon
                      points={`0,-6 ${-sweepX - 8},${sweepUp + 4} ${-sweepX + 8},${sweepUp + 4}`}
                      fill="#FCA5A5"
                      opacity="0.35"
                    />
                    <line
                      x1={sweepX * 0.7}
                      y1="-15"
                      x2={sweepX * 1.15}
                      y2={sweepUp - 4}
                      stroke="#EF4444"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                    />
                    <line
                      x1="0"
                      y1="-24"
                      x2="0"
                      y2="-35"
                      stroke="#EF4444"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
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
                  <rect
                    x="-17"
                    y="5"
                    width="34"
                    height="8"
                    rx="2.5"
                    fill="#1E293B"
                    stroke={INK}
                    strokeWidth="2"
                  />
                </g>
              );
            })()}

            {/* Main Interactive Scene */}
            {isHorizLesson
              ? renderHorizAddScene(step, p, isChampion, blinkOn)
              : isBorrowLesson
              ? renderBorrowSubScene(step, p, isChampion, blinkOn)
              : renderCarryAddScene(step, p, isChampion, blinkOn)}

            {/* Bottom TIP Bar */}
            <g transform="translate(12, 438)">
              <rect
                x="0"
                y="0"
                width="336"
                height="32"
                rx="6"
                fill="#0F172A"
                stroke="#334155"
                strokeWidth="1.6"
              />
              <text
                x="168"
                y="20"
                textAnchor="middle"
                className="font-game"
                fontSize="10.2"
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
// GOLDEN PADLOCK HELPER
// ============================================================================
function renderGoldenPadlock(x: number, y: number, scale = 1, rotate = 0) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      {/* Shackle */}
      <path
        d="M -6 -5 L -6 -11 A 6 6 0 0 1 6 -11 L 6 -5"
        fill="none"
        stroke="#B45309"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      {/* Lock Body */}
      <rect
        x="-10"
        y="-5"
        width="20"
        height="15"
        rx="3.5"
        fill="#FACC15"
        stroke={INK}
        strokeWidth="2"
      />
      {/* Keyhole */}
      <circle cx="0" cy="1.5" r="2.2" fill={INK} />
      <rect x="-1.1" y="2.5" width="2.2" height="4" rx="0.8" fill={INK} />
    </g>
  );
}

// ============================================================================
// 10 PARTNER MINI CARD: Flat horizontal line (______) -> Upright on Left Ground (with 5↔5!)
// ============================================================================
function renderPartnerCardProp(
  standT: number,
  highlightPairA: number | null,
  blinkOn: boolean
) {
  const groundY = 384;
  const centerX = 56;

  if (standT <= 0.05) {
    return (
      <g transform={`translate(${centerX}, ${groundY})`}>
        <ellipse cx="0" cy="3" rx="34" ry="3" fill="rgba(20, 27, 41, 0.22)" />
        <line
          x1="-32"
          y1="0"
          x2="32"
          y2="0"
          stroke={INK}
          strokeWidth="5.2"
          strokeLinecap="round"
        />
        <line
          x1="-30"
          y1="0"
          x2="30"
          y2="0"
          stroke="#FFFFFF"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </g>
    );
  }

  const rows = [
    { a: 1, b: 9 },
    { a: 2, b: 8 },
    { a: 3, b: 7 },
    { a: 4, b: 6 },
    { a: 5, b: 5 },
  ];

  const cardH = 104;
  const cardW = 78;
  const scaleY = Math.max(0.08, standT);

  return (
    <g transform={`translate(${centerX}, ${groundY}) scale(0.92, ${0.92 * scaleY})`}>
      <ellipse cx="0" cy="2" rx="36" ry="4" fill="rgba(20, 27, 41, 0.24)" />
      <rect
        x={-cardW / 2 + 2}
        y={-cardH + 2}
        width={cardW}
        height={cardH}
        rx="5"
        fill={INK}
      />
      <rect
        x={-cardW / 2}
        y={-cardH}
        width={cardW}
        height={cardH}
        rx="5"
        fill="#FFFFFF"
        stroke={INK}
        strokeWidth="2.4"
      />
      <rect
        x={-cardW / 2}
        y={-cardH}
        width={cardW}
        height="18"
        rx="4.5"
        fill={JOLLA_PURPLE}
        stroke={INK}
        strokeWidth="2"
      />
      <text
        x="0"
        y={-cardH + 12.5}
        textAnchor="middle"
        className="font-game"
        fontSize="10.2"
        fill="#FFFFFF"
      >
        10 짝꿍수
      </text>

      {rows.map((r, idx) => {
        const ry = -cardH + 31.5 + idx * 14.8;
        const isGlow = highlightPairA !== null && r.a === highlightPairA;
        return (
          <g key={r.a}>
            {isGlow && (
              <rect
                x={-cardW / 2 + 5}
                y={ry - 10.5}
                width={cardW - 10}
                height="13.8"
                rx="3"
                fill={blinkOn ? '#FEF08A' : '#FDE047'}
                stroke="#D97706"
                strokeWidth="1.8"
              />
            )}
            <text
              x="0"
              y={ry}
              textAnchor="middle"
              className="font-mono-num font-bold"
              fontSize={isGlow ? '12.5' : '11.2'}
              fill={isGlow ? '#B45309' : '#475569'}
            >
              {r.a} ↔ {r.b}
            </text>
          </g>
        );
      })}
    </g>
  );
}

// ============================================================================
// TOY HAMMER HELPER
// ============================================================================
function renderToyHammer(x: number, y: number, angleDeg: number, scale = 1) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${angleDeg}) scale(${scale})`}>
      <rect
        x="-2.5"
        y="-34"
        width="5"
        height="36"
        rx="2"
        fill="#FDE047"
        stroke={INK}
        strokeWidth="2"
      />
      <rect
        x="-14"
        y="-48"
        width="28"
        height="16"
        rx="4"
        fill="#EF4444"
        stroke={INK}
        strokeWidth="2.4"
      />
      <line x1="-8" y1="-48" x2="-8" y2="-32" stroke={GOLD_SUM} strokeWidth="3" />
      <line x1="8" y1="-48" x2="8" y2="-32" stroke={GOLD_SUM} strokeWidth="3" />
    </g>
  );
}

// ============================================================================
// SIGNBOARD HELPER ("큰 수는 고정!" / "못 빼면 10 빌려!")
// ============================================================================
function renderBigNumberSignboard(
  x: number,
  y: number,
  rotate = 0,
  scale = 1,
  label = '큰 수는 고정!'
) {
  const w = Math.max(72, label.length * 8.6 + 18);
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      <line x1="0" y1="0" x2="0" y2="-28" stroke="#92400E" strokeWidth="3.2" strokeLinecap="round" />
      <rect x={-w / 2 + 1} y="-50" width={w} height="24" rx="4.5" fill={INK} />
      <rect
        x={-w / 2 - 1}
        y="-52"
        width={w}
        height="24"
        rx="4.5"
        fill="#FEF08A"
        stroke={INK}
        strokeWidth="2"
      />
      <text x="-1" y="-36" textAnchor="middle" className="font-game" fontSize="9.8" fill={INK}>
        {label}
      </text>
    </g>
  );
}

// ============================================================================
// JOLLAMAN HELPER (Signature Purple #7C3AED headband, tails, shoes)
// ============================================================================
function renderAddJman(opts: {
  x: number;
  y: number;
  rotate?: number;
  scaleX?: number;
  scaleY?: number;
  isChampion?: boolean;
  armsUp?: boolean;
  pointLeftPose?: boolean;
  carryBlocksPose?: boolean;
  holdingSignPose?: boolean;
  signLabel?: string;
  carryPadlockPose?: boolean;
  hammerAngle?: number | null;
  sweat?: boolean;
}) {
  const {
    x,
    y,
    rotate = 0,
    scaleX = 0.74,
    scaleY = 0.74,
    isChampion = false,
    armsUp = false,
    pointLeftPose = false,
    carryBlocksPose = false,
    holdingSignPose = false,
    signLabel = '큰 수는 고정!',
    carryPadlockPose = false,
    hammerAngle = null,
    sweat = false,
  } = opts;

  const strokeCol = isChampion ? GOLD_SUM : INK;

  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scaleX}, ${scaleY})`}>
      {isChampion && (
        <path
          d="M -15 22 Q 0 12 15 22 L 22 40 L -22 40 Z"
          fill="#EF4444"
          stroke={INK}
          strokeWidth="2.1"
        />
      )}

      {/* Signature Purple Ninja Headband Tails */}
      {!isChampion && (
        <path
          d="M -13 -5 L -23 -10 M -13 -3 L -22 0"
          stroke={JOLLA_PURPLE}
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      )}

      {/* Head */}
      <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke={strokeCol} strokeWidth="2.8" />
      <path
        d="M 0 -14 C -2 -23, 8 -23, 5 -14"
        fill="none"
        stroke={strokeCol}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {!isChampion && <rect x="-13" y="-6.5" width="26" height="4.2" rx="1" fill={JOLLA_PURPLE} />}

      {/* Eyes & Smile / Shock */}
      {isChampion ? (
        <>
          <rect x="-10" y="-4" width="8.5" height="5" rx="1.2" fill={INK} />
          <rect x="1.5" y="-4" width="8.5" height="5" rx="1.2" fill={INK} />
          <line x1="-1.5" y1="-1.5" x2="1.5" y2="-1.5" stroke={INK} strokeWidth="1.6" />
          <path d="M -5 5 Q 0 10.5 5 5" fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />
        </>
      ) : (
        <>
          <circle cx="-4.5" cy="0" r="1.9" fill={INK} />
          <circle cx="4.5" cy="0" r="1.9" fill={INK} />
          {sweat ? (
            <ellipse cx="0" cy="6.5" rx="3" ry="3.5" fill="#EF4444" stroke={INK} strokeWidth="1.4" />
          ) : (
            <path d="M -4 5.5 Q 0 9 4 5.5" fill="none" stroke={INK} strokeWidth="1.9" strokeLinecap="round" />
          )}
        </>
      )}

      {/* Sweat drop */}
      {sweat && (
        <path
          d="M 16 -6 C 19 -1 19 4 16 4 C 13 4 13 -1 16 -6 Z"
          fill="#38BDF8"
          stroke={INK}
          strokeWidth="1.4"
        />
      )}

      {/* Torso */}
      <line x1="0" y1="14" x2="0" y2="38" stroke={strokeCol} strokeWidth="4" strokeLinecap="round" />

      {/* Arms */}
      {pointLeftPose ? (
        <>
          <line x1="0" y1="21" x2="-20" y2="12" stroke={strokeCol} strokeWidth="3.2" strokeLinecap="round" />
          <line x1="0" y1="21" x2="14" y2="29" stroke={strokeCol} strokeWidth="3.2" strokeLinecap="round" />
        </>
      ) : carryBlocksPose ? (
        <>
          <line x1="0" y1="21" x2="-15" y2="-3" stroke={strokeCol} strokeWidth="3.2" strokeLinecap="round" />
          <line x1="0" y1="21" x2="15" y2="-3" stroke={strokeCol} strokeWidth="3.2" strokeLinecap="round" />
        </>
      ) : holdingSignPose ? (
        <>
          <line x1="0" y1="21" x2="-19" y2="12" stroke={strokeCol} strokeWidth="3.2" strokeLinecap="round" />
          <line x1="0" y1="21" x2="15" y2="29" stroke={strokeCol} strokeWidth="3.2" strokeLinecap="round" />
          {renderBigNumberSignboard(-19, 12, -10, 1.08, signLabel)}
        </>
      ) : carryPadlockPose ? (
        <>
          <line x1="0" y1="21" x2="-18" y2="7" stroke={strokeCol} strokeWidth="3.2" strokeLinecap="round" />
          <line x1="0" y1="21" x2="15" y2="28" stroke={strokeCol} strokeWidth="3.2" strokeLinecap="round" />
        </>
      ) : hammerAngle !== null ? (
        <>
          <line x1="0" y1="21" x2="-15" y2="29" stroke={strokeCol} strokeWidth="3.2" strokeLinecap="round" />
          <line x1="0" y1="21" x2="14" y2="6" stroke={strokeCol} strokeWidth="3.2" strokeLinecap="round" />
          {renderToyHammer(14, 6, hammerAngle, 1.05)}
        </>
      ) : (
        <>
          <line
            x1="0"
            y1="21"
            x2={armsUp ? -18 : -15}
            y2={armsUp ? 2 : 28}
            stroke={strokeCol}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <line
            x1="0"
            y1="21"
            x2={armsUp ? 18 : 16}
            y2={armsUp ? 2 : 14}
            stroke={strokeCol}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </>
      )}

      {/* Legs & Signature Purple Shoes */}
      <line x1="0" y1="38" x2="-9" y2="54" stroke={strokeCol} strokeWidth="3.3" strokeLinecap="round" />
      <line x1="0" y1="38" x2="9" y2="54" stroke={strokeCol} strokeWidth="3.3" strokeLinecap="round" />
      <ellipse
        cx="-10"
        cy="56"
        rx="5.5"
        ry="3"
        fill={isChampion ? GOLD_SUM : JOLLA_PURPLE}
        stroke={isChampion ? '#FFFFFF' : INK}
        strokeWidth="1.2"
      />
      <ellipse
        cx="10"
        cy="56"
        rx="5.5"
        ry="3"
        fill={isChampion ? GOLD_SUM : JOLLA_PURPLE}
        stroke={isChampion ? '#FFFFFF' : INK}
        strokeWidth="1.2"
      />
    </g>
  );
}

// ============================================================================
// MAIN 5-STEP VERTICAL CARRY RENDERER (7 + 4 = 11, SIMPLIFIED LANDINGS + RIGHT-TO-LEFT HAMMER)
// ============================================================================
function renderCarryAddScene(
  step: number,
  p: number,
  isChampion: boolean,
  blinkOn: boolean
) {
  // --------------------------------------------------------------------------
  // 1. J-man Acting & Golden Padlock Lock-In on Top Digit '7' (7 & 4 ALWAYS stay visible)
  // --------------------------------------------------------------------------
  let jx = 286;
  let jy = 336;
  let jrot = 0;
  let jScaleX = 0.74;
  const jScaleY = 0.74;
  let jArmsUp = false;
  let jPointLeft = false;
  let jCarryBlocks = false;
  let jHoldingSign = false;
  let jCarryPadlock = false;
  let jHammerAngle: number | null = null;
  let jSweat = false;

  // Discarded "큰 수는 고정!" signboard dropped to middle ground then fading away
  let droppedSign: { x: number; y: number; rot: number; opacity: number } | null = null;

  // Golden padlock world position (ground -> J-man hand -> left-side hesitation -> locked onto 7)
  let lockPos: { x: number; y: number; scale: number; rotate: number } | null = null;

  if (step === 0) {
    jx = 286;
    jy = 336 + Math.sin(p * Math.PI * 2) * 1.5;
    jHoldingSign = true;
    lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
  } else if (step === 1) {
    if (p < 0.14) {
      // Toss/drop "큰 수는 고정!" signboard onto the middle ground (x = 180)
      const t = easeOutCubic(p / 0.14);
      jx = 286;
      jy = 336;
      jrot = lerp(4, -6, Math.sin(t * Math.PI));
      droppedSign = {
        x: lerp(272, 180, t),
        y: lerp(344, 384, t) - Math.sin(t * Math.PI) * 18,
        rot: lerp(-10, -76, t),
        opacity: 1,
      };
      lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
    } else if (p < 0.28) {
      // Hop over to the padlock on the ground and pick it up
      const t = easeInOutCubic((p - 0.14) / 0.14);
      const hopT = clamp01(t / 0.65);
      jx = lerp(286, 232, hopT);
      jy = 336 - Math.sin(hopT * Math.PI) * 16;
      droppedSign = { x: 180, y: 384, rot: -76, opacity: 1 };
      if (t < 0.65) {
        lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
      } else {
        const scoopT = (t - 0.65) / 0.35;
        jCarryPadlock = true;
        lockPos = {
          x: lerp(232, jx - 14, scoopT),
          y: lerp(382, jy + 4, scoopT),
          scale: 0.95,
          rotate: lerp(12, 0, scoopT),
        };
      }
    } else if (p < 0.45) {
      // Leap ONCE straight to the LEFT side of 7 & 4, then briefly hesitate between 4 and 7
      droppedSign = {
        x: 180,
        y: 384,
        rot: -76,
        opacity: clamp01(1 - (p - 0.32) / 0.13),
      };
      jCarryPadlock = true;
      if (p < 0.35) {
        const t = easeOutCubic((p - 0.28) / 0.07);
        jx = lerp(232, 166, t);
        jy = lerp(336, 180, t) - Math.sin(t * Math.PI) * 20;
        jrot = lerp(0, 6, t);
      } else {
        const h = (p - 0.35) / 0.1;
        jx = 166;
        if (h < 0.45) {
          const st = easeInOutCubic(h / 0.45);
          jy = lerp(180, 194, st);
          jrot = lerp(6, 12, st);
        } else {
          const st = easeInOutCubic((h - 0.45) / 0.55);
          jy = lerp(194, 156, st);
          jrot = lerp(12, 4, st);
        }
      }
      lockPos = { x: jx + 12, y: jy + 2, scale: 0.96, rotate: 0 };
    } else if (p < 0.58) {
      // Lock Golden Padlock directly onto 7 -> land straight at (114, 338) for Step 2!
      if (p < 0.5) {
        const t = easeInOutCubic((p - 0.45) / 0.05);
        jx = lerp(166, 174, t);
        jy = lerp(156, 144, t);
        jrot = lerp(4, 0, t);
        jCarryPadlock = true;
        lockPos = {
          x: lerp(jx + 12, COL_ONES_X - 24, t),
          y: lerp(jy + 2, 134, t),
          scale: lerp(0.96, 1.04, t),
          rotate: 0,
        };
      } else {
        const t = easeInOutCubic((p - 0.5) / 0.08);
        jx = lerp(174, 114, t);
        jy = lerp(144, 338, t);
        const pulse = 1 + Math.sin(((p - 0.5) / 0.08) * Math.PI) * 0.24;
        lockPos = { x: COL_ONES_X - 24, y: 134, scale: pulse, rotate: 0 };
      }
    } else if (p < 0.76) {
      // Breathing pause at Step 2 start spot (114, 338) before 4 squares spawn
      jx = 114;
      jy = 338;
      lockPos = { x: COL_ONES_X - 24, y: 134, scale: 1, rotate: 0 };
    } else {
      jx = 114;
      jy = 338;
      jArmsUp = p >= 0.88;
      lockPos = { x: COL_ONES_X - 24, y: 134, scale: 1, rotate: 0 };
    }
  } else if (step === 2) {
    lockPos = p < 0.86 ? { x: COL_ONES_X - 24, y: 134, scale: 0.94, rotate: 0 } : null;
  }

  // --------------------------------------------------------------------------
  // 2. Soft Comic Puff Beside Intact '4' -> 4 Vertical Dot-Free Squares Right Beside '4'
  // --------------------------------------------------------------------------
  const showFourPuff = step === 1 && p >= 0.75 && p < 0.88;
  const blocksRevealT =
    step === 1 ? clamp01((p - 0.78) / 0.18) : step >= 2 ? 1 : 0;

  const showThreeSquares =
    (step === 1 && p >= 0.78) || step === 2 || (step === 3 && p < 0.14);

  const showLeftoverOneBlock =
    (step === 1 && p >= 0.78) ||
    step === 2 ||
    (step === 3 && p < 0.14);

  // --------------------------------------------------------------------------
  // 3. '10 짝꿍수' Card (flat ______ -> upright on bottom-left ground)
  // --------------------------------------------------------------------------
  let cardStandT = 0;
  let cardHighlight = false;
  if (step === 2) {
    if (p < 0.1) {
      cardStandT = 0;
    } else if (p < 0.24) {
      cardStandT = easeOutCubic((p - 0.1) / 0.14);
    } else {
      cardStandT = 1;
      cardHighlight = true;
    }
  }

  // --------------------------------------------------------------------------
  // 4. Top 3 Vertical Squares Climb Right Beside '7' -> Red Grouping Circle -> '10' Above Circle
  // --------------------------------------------------------------------------
  const threeBlockPositions: { x: number; y: number }[] = [0, 1, 2].map((idx) => {
    const startY = SQ4_YS[idx];
    const targetY = SQ3_TOP_YS[idx];
    if (step === 1) {
      return { x: SQ_X, y: startY };
    }
    if (step >= 3) {
      return { x: SQ_X, y: targetY };
    }
    if (p < 0.48) {
      return { x: SQ_X, y: startY };
    }
    const liftT = easeInOutCubic(clamp01((p - 0.48) / 0.24));
    const arcX = Math.sin(liftT * Math.PI) * 14;
    return {
      x: SQ_X + arcX,
      y: lerp(startY, targetY, liftT),
    };
  });

  // Small '3' cue beside the 3 squares while moving/combining -> erased once '10' pops (p >= 0.86)
  const showMiniThreeLabel = step === 2 && p >= 0.44 && p < 0.86;

  // Grouping circle around '7' + 3 squares next to '7' (draws p: 0.70 -> 0.86)
  const loopPerimeter = 180;
  const loopDrawT =
    step === 2
      ? clamp01((p - 0.7) / 0.16)
      : step === 3 && p < 0.14
      ? 1
      : 0;

  // '10' badge pops ABOVE that grouping circle (y = 112) at p >= 0.86
  const showMergedTenBadge =
    (step === 2 && p >= 0.86) || (step === 3 && p < 0.14);
  const mergeTenPopBurst = step === 2 && p >= 0.86 && p < 0.96;

  // Leftover 4th square stays beside 4 during Step 1 & Step 2, then drops to [일] at start of Step 3
  const leftoverBlockPos = (() => {
    if (step <= 2) return { x: SQ_X, y: SQ4_YS[3] };
    if (step === 3 && p < 0.14) {
      const dropT = easeInOutCubic(p / 0.14);
      return {
        x: lerp(SQ_X, COL_ONES_X, dropT),
        y: lerp(SQ4_YS[3], 272, dropT),
      };
    }
    return { x: COL_ONES_X, y: 272 };
  })();

  // --------------------------------------------------------------------------
  // 5. Step 3: Settled '1' -> Pause -> '10' Enters [십] -> 101 Siren -> Right-to-Left Hammer Hit -> In-Place '1'
  // --------------------------------------------------------------------------
  const onesSettled = (step === 3 && p >= 0.14) || step === 4;

  let tenSlideState: { x: number; y: number; showRedTrap: boolean } | null = null;
  let bundleVisualPhase: 'loose10' | 'bundled_rod' | 'none' = 'none';
  let bundleSqueezeProgress = 0;

  if (step === 3) {
    if (p >= 0.14 && p < 0.3) {
      tenSlideState = {
        x: 239,
        y: 112,
        showRedTrap: false,
      };
    } else if (p >= 0.3 && p < 0.42) {
      const t = easeInOutCubic((p - 0.3) / 0.12);
      tenSlideState = {
        x: lerp(239, COL_TENS_X - 10, t),
        y: lerp(112, 288, t),
        showRedTrap: t > 0.72,
      };
    } else if (p >= 0.42 && p < 0.6) {
      tenSlideState = {
        x: COL_TENS_X - 10,
        y: 288,
        showRedTrap: true,
      };
      bundleVisualPhase = 'loose10';
    } else if (p >= 0.6 && p < 0.74) {
      bundleVisualPhase = 'bundled_rod';
      bundleSqueezeProgress = clamp01((p - 0.6) / 0.14);
    }
  }

  const tensSettled = (step === 3 && p >= 0.74) || step === 4;
  const tensMorphBurst = step === 3 && p >= 0.74 && p < 0.88;

  // --------------------------------------------------------------------------
  // 6. J-man Animation Across Steps 2..4 (landing directly at next action spot!)
  // --------------------------------------------------------------------------
  if (step === 2) {
    if (p < 0.36) {
      // Already standing at (114, 338) right beside the 10-partner card!
      jx = 114;
      jy = 334;
      jPointLeft = p >= 0.12;
    } else if (p < 0.48) {
      const t = easeOutCubic((p - 0.36) / 0.12);
      jx = lerp(114, 294, t);
      jy = lerp(334, 198, t) - Math.sin(t * Math.PI) * 18;
      jCarryBlocks = true;
    } else if (p < 0.72) {
      const t = easeInOutCubic((p - 0.48) / 0.24);
      jx = 294 + Math.sin(t * Math.PI) * 10;
      jy = lerp(198, 152, t);
      jrot = -10;
      jCarryBlocks = true;
    } else if (p < 0.88) {
      const t = (p - 0.72) / 0.16;
      jx = 294 + Math.cos(t * Math.PI * 2) * 7;
      jy = 152 + Math.sin(t * Math.PI * 2) * 8;
      jrot = -8;
      jArmsUp = true;
    } else {
      // Land straight onto (286, 336) for Step 3!
      const t = easeInOutCubic((p - 0.88) / 0.12);
      jx = lerp(294, 286, t);
      jy = lerp(152, 336, t);
      jrot = lerp(-8, 0, t);
      jArmsUp = true;
    }
  } else if (step === 3) {
    if (p < 0.4) {
      jx = 286;
      jy = 336;
    } else if (p < 0.48) {
      jx = 286;
      jy = 336;
      jSweat = true;
      jScaleX = -0.74;
      jHammerAngle = -20;
    } else if (p < 0.58) {
      // Leap up to right of [십] 10, facing LEFT (scaleX = -0.74)
      const t = easeOutCubic((p - 0.48) / 0.1);
      jx = lerp(286, 226, t);
      jy = lerp(336, 250, t) - Math.sin(t * Math.PI) * 20;
      jScaleX = -0.74;
      jrot = lerp(0, -10, t);
      jHammerAngle = lerp(-20, -56, t);
    } else if (p < 0.74) {
      // Single hammer strike from RIGHT to LEFT!
      const t = (p - 0.58) / 0.16;
      jx = 226;
      jy = 250;
      jScaleX = -0.74;
      jrot = t < 0.35 ? lerp(-10, 12, t / 0.35) : lerp(12, 0, (t - 0.35) / 0.65);
      jHammerAngle = t < 0.35 ? lerp(-56, 62, t / 0.35) : lerp(62, 18, (t - 0.35) / 0.65);
    } else if (p < 0.88) {
      // Land straight back at original spot (286, 336) for Step 4!
      const t = easeInOutCubic((p - 0.74) / 0.14);
      jx = lerp(226, 286, t);
      jy = lerp(250, 336, t);
      jScaleX = t < 0.5 ? -0.74 : 0.74;
      jArmsUp = t > 0.6;
    } else {
      jx = 286;
      jy = 336;
      jArmsUp = true;
    }
  } else if (step === 4) {
    if (p < 0.32) {
      jx = 286;
      jy = 336;
    } else {
      const jumpLoop = Math.sin(((p - 0.32) / 0.68) * Math.PI * 3);
      jx = 286;
      jy = 334 - Math.abs(jumpLoop) * 14;
      jArmsUp = true;
    }
  }

  return (
    <g>
      {/* Left '10 짝꿍수' Card: flat ______ on grass -> standing upright on bottom-left grass */}
      {(step <= 2) && renderPartnerCardProp(cardStandT, cardHighlight ? 3 : null, blinkOn)}

      {/* Discarded "큰 수는 고정!" signboard lying on ground in Step 1 */}
      {droppedSign && droppedSign.opacity > 0.02 && (
        <g opacity={droppedSign.opacity}>
          {renderBigNumberSignboard(droppedSign.x, droppedSign.y, droppedSign.rot, 0.72)}
        </g>
      )}

      {/* Grouping Circle Enclosing '7' + 3 Squares Next to '7' */}
      {loopDrawT > 0 && (
        <ellipse
          cx="239"
          cy="151"
          rx="28"
          ry="29"
          fill={loopDrawT >= 0.95 ? 'rgba(16, 185, 129, 0.14)' : 'none'}
          stroke="#EF4444"
          strokeWidth="2.8"
          strokeDasharray={loopPerimeter}
          strokeDashoffset={loopPerimeter * (1 - loopDrawT)}
          strokeLinecap="round"
        />
      )}

      {/* Top Digit: 7 (ALWAYS visible!) */}
      <text
        x={COL_ONES_X}
        y="166"
        textAnchor="middle"
        className="font-mono-num font-bold"
        fontSize="44"
        fill={isChampion ? '#FFFFFF' : INK}
        stroke={isChampion ? INK : '#FFFFFF'}
        strokeWidth="6"
        paintOrder="stroke"
      >
        7
      </text>

      {/* Plus Sign */}
      <text
        x="128"
        y="220"
        textAnchor="middle"
        className="font-mono-num font-bold"
        fontSize="30"
        fill={isChampion ? '#CBD5E1' : INK}
        stroke={isChampion ? INK : '#FFFFFF'}
        strokeWidth="5"
        paintOrder="stroke"
      >
        +
      </text>

      {/* Bottom Digit: 4 (ALWAYS visible!) */}
      <text
        x={COL_ONES_X}
        y="222"
        textAnchor="middle"
        className="font-mono-num font-bold"
        fontSize="44"
        fill={isChampion ? '#93C5FD' : BLUE_1F}
        stroke={isChampion ? INK : '#FFFFFF'}
        strokeWidth="6"
        paintOrder="stroke"
      >
        4
      </text>

      {/* Soft Comic Puff Right Beside '4' When 4 Squares Spawn (No Text) */}
      {showFourPuff && (() => {
        const pt = (p - 0.75) / 0.13;
        return (
          <g transform={`translate(${SQ_X + 6}, 202) scale(${0.65 + pt * 0.45})`} opacity={1 - pt}>
            <circle cx="-12" cy="-3" r="9" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.4" />
            <circle cx="0" cy="-9" r="10.5" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.4" />
            <circle cx="12" cy="-3" r="9" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.4" />
          </g>
        );
      })()}

      {/* Top 3 Vertical Squares (Start beside 4 -> Climb beside 7) */}
      {showThreeSquares &&
        threeBlockPositions.map((pos, idx) => {
          const itemT = step === 1 ? easeOutCubic(clamp01((blocksRevealT - idx * 0.14) / 0.55)) : 1;
          const sqSize = 10.5;
          const inGroup = (step === 2 && p >= 0.72) || step === 3;
          return (
            <g
              key={idx}
              transform={`translate(${pos.x}, ${pos.y}) scale(${0.5 + itemT * 0.5})`}
              opacity={itemT}
            >
              <rect
                x={-sqSize / 2}
                y={-sqSize / 2}
                width={sqSize}
                height={sqSize}
                rx="2.2"
                fill={inGroup ? '#D1FAE5' : '#DBEAFE'}
                stroke={inGroup ? EMERALD : BLUE_1F}
                strokeWidth="1.9"
              />
            </g>
          );
        })}

      {/* Small '3' Cue Beside the 3 Squares -> Erased Right After '10' Appears */}
      {showMiniThreeLabel && (
        <text
          x={threeBlockPositions[1].x + 15}
          y={threeBlockPositions[1].y + 4}
          textAnchor="start"
          className="font-mono-num font-bold"
          fontSize="13.5"
          fill="#DC2626"
          stroke="#FFFFFF"
          strokeWidth="3.5"
          paintOrder="stroke"
        >
          3
        </text>
      )}

      {/* 4th Leftover Square Block Below Beside '4' */}
      {showLeftoverOneBlock && (() => {
        const itemT = step === 1 ? easeOutCubic(clamp01((blocksRevealT - 0.42) / 0.55)) : 1;
        const sqSize = 10.5;
        const glowSolo = step === 2 && p >= 0.86;
        return (
          <g
            transform={`translate(${leftoverBlockPos.x}, ${leftoverBlockPos.y}) scale(${
              glowSolo ? 1.15 : 0.5 + itemT * 0.5
            })`}
            opacity={itemT}
          >
            {glowSolo && (
              <circle
                cx="0"
                cy="0"
                r="11"
                fill="#FEF08A"
                opacity={blinkOn ? 0.85 : 0.45}
              />
            )}
            <rect
              x={-sqSize / 2}
              y={-sqSize / 2}
              width={sqSize}
              height={sqSize}
              rx="2.2"
              fill={glowSolo ? '#FEF08A' : '#DBEAFE'}
              stroke={glowSolo ? '#D97706' : BLUE_1F}
              strokeWidth="1.9"
            />
          </g>
        );
      })()}

      {/* '10' Badge Floating ABOVE the Grouping Circle */}
      {showMergedTenBadge && (() => {
        const popT = step === 2 ? easeOutCubic(clamp01((p - 0.86) / 0.12)) : 1;
        return (
          <g transform={`translate(239, 112) scale(${0.65 + popT * 0.35})`}>
            {mergeTenPopBurst && (
              <circle cx="0" cy="0" r="24" fill="#FEF08A" opacity="0.45" />
            )}
            <rect
              x="-21"
              y="-14"
              width="42"
              height="26"
              rx="12"
              fill="#FEF08A"
              stroke="#D97706"
              strokeWidth="2.4"
            />
            <text
              x="0"
              y="5"
              textAnchor="middle"
              className="font-mono-num font-bold"
              fontSize="17"
              fill="#B45309"
            >
              10
            </text>
          </g>
        );
      })()}

      {/* Horizontal Addition Bar */}
      <line
        x1="110"
        y1="236"
        x2="268"
        y2="236"
        stroke={isChampion ? INK : '#FFFFFF'}
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <line
        x1="110"
        y1="236"
        x2="268"
        y2="236"
        stroke={isChampion ? GOLD_SUM : INK}
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Settled Ones Answer Digit '1' */}
      {onesSettled && (
        <text
          x={COL_ONES_X}
          y="288"
          textAnchor="middle"
          className="font-mono-num font-bold"
          fontSize="46"
          fill={isChampion ? GOLD_SUM : EMERALD}
          stroke={isChampion ? INK : '#FFFFFF'}
          strokeWidth="6"
          paintOrder="stroke"
        >
          1
        </text>
      )}

      {/* Step 3A: '10' Waiting Above Then Entering [십] -> '101' Trap */}
      {tenSlideState && (
        <g transform={`translate(${tenSlideState.x}, ${tenSlideState.y})`}>
          {tenSlideState.showRedTrap && (
            <rect
              x="-34"
              y="-38"
              width="66"
              height="44"
              rx="8"
              fill={blinkOn ? 'rgba(239, 68, 68, 0.22)' : 'rgba(239, 68, 68, 0.08)'}
              stroke="#EF4444"
              strokeWidth="2.4"
              strokeDasharray="4 3"
            />
          )}
          <text
            x="0"
            y="0"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="44"
            fill={tenSlideState.showRedTrap ? '#DC2626' : '#D97706'}
            stroke="#FFFFFF"
            strokeWidth="6"
            paintOrder="stroke"
          >
            10
          </text>
        </g>
      )}

      {/* Step 3B: Visual 10 Loose Unit Squares -> Snap Together Into 1 Bundled Ten-Rod (No Text) */}
      {bundleVisualPhase === 'loose10' && (
        <g transform={`translate(${COL_TENS_X - 10}, 322)`}>
          <rect
            x="-46"
            y="-18"
            width="92"
            height="42"
            rx="6"
            fill="#FFF1F2"
            stroke="#EF4444"
            strokeWidth="1.8"
          />
          {Array.from({ length: 10 }).map((_, idx) => {
            const col = idx % 5;
            const row = Math.floor(idx / 5);
            const dx = -34 + col * 14 + (row === 1 ? 3 : 0);
            const dy = -10 + row * 14;
            return (
              <rect
                key={idx}
                x={dx}
                y={dy}
                width="9.5"
                height="9.5"
                rx="1.8"
                fill="#DBEAFE"
                stroke={BLUE_1F}
                strokeWidth="1.5"
              />
            );
          })}
        </g>
      )}

      {bundleVisualPhase === 'bundled_rod' && (
        <g transform={`translate(${COL_TENS_X}, 272)`}>
          {Array.from({ length: 10 }).map((_, idx) => {
            const looseCol = idx % 2;
            const looseRow = Math.floor(idx / 2);
            const looseX = looseCol === 0 ? -13 : 3;
            const looseY = -22 + looseRow * 10;
            const rodX = -6;
            const rodY = -25 + idx * 5;
            const sqW = lerp(9, 12, bundleSqueezeProgress);
            const sqH = lerp(9, 4.8, bundleSqueezeProgress);
            return (
              <rect
                key={idx}
                x={lerp(looseX, rodX, bundleSqueezeProgress)}
                y={lerp(looseY, rodY, bundleSqueezeProgress)}
                width={sqW}
                height={sqH}
                rx="1.2"
                fill="#DBEAFE"
                stroke={BLUE_1F}
                strokeWidth="1.5"
              />
            );
          })}

          <g opacity={bundleSqueezeProgress}>
            <rect
              x="-9"
              y="-5"
              width="18"
              height="9"
              rx="2"
              fill={GOLD_SUM}
              stroke={JOLLA_PURPLE}
              strokeWidth="2"
            />
          </g>
        </g>
      )}

      {/* Single Hammer Hit Impact Star (No Text) */}
      {step === 3 && p >= 0.6 && p < 0.71 && (
        <g transform="translate(182, 248)">
          <polygon
            points="0,-18 6,-6 20,-10 9,1 19,11 5,7 0,19 -6,7 -20,11 -9,1 -19,-10 -6,-6"
            fill="#FEF08A"
            stroke="#EF4444"
            strokeWidth="2.2"
          />
        </g>
      )}

      {/* Settled Tens Answer Digit '1' Transformed IN PLACE Inside [십] Answer Box */}
      {tensSettled && (
        <g>
          {tensMorphBurst && (
            <circle cx={COL_TENS_X} cy="272" r="28" fill="#FEF08A" opacity={0.45} />
          )}
          <text
            x={COL_TENS_X}
            y="288"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="46"
            fill={isChampion ? GOLD_SUM : EMERALD}
            stroke={isChampion ? INK : '#FFFFFF'}
            strokeWidth="6"
            paintOrder="stroke"
          >
            1
          </text>
        </g>
      )}

      {/* Champion Sparkles */}
      {isChampion && (
        <g>
          {[
            { x: 68, y: 158 },
            { x: 102, y: 242 },
            { x: 298, y: 146 },
            { x: 262, y: 262 },
          ].map((sp, i) => (
            <polygon
              key={i}
              transform={`translate(${sp.x}, ${sp.y})`}
              points="0,-10 2.5,-2.5 10,0 2.5,2.5 0,10 -2.5,2.5 -10,0 -2.5,-2.5"
              fill={GOLD_SUM}
            />
          ))}
        </g>
      )}

      {/* J-man Sprite (Signature Purple #7C3AED!) */}
      {renderAddJman({
        x: jx,
        y: jy,
        rotate: jrot,
        scaleX: jScaleX,
        scaleY: jScaleY,
        isChampion,
        armsUp: jArmsUp,
        pointLeftPose: jPointLeft,
        carryBlocksPose: jCarryBlocks,
        holdingSignPose: jHoldingSign,
        carryPadlockPose: jCarryPadlock,
        hammerAngle: jHammerAngle,
        sweat: jSweat,
      })}

      {/* Golden Padlock (rendered after J-man so carried lock stays crisp in hand) */}
      {lockPos && renderGoldenPadlock(lockPos.x, lockPos.y, lockPos.scale, lockPos.rotate)}
    </g>
  );
}

// ============================================================================
// HORIZONTAL CARRY ADDITION RENDERER (1-2-6-04: 8 + 5 = 13, 'ㅅ' SPLIT SYMBOL)
// ============================================================================
function renderHorizAddScene(
  step: number,
  p: number,
  isChampion: boolean,
  blinkOn: boolean
) {
  const X8 = 94;
  const X_PLUS = 144;
  const X5 = 188;
  const X_EQ = 236;
  const X_ANS = 286;
  const EQ_Y = 144;

  // Gentler 'ㅅ' split child positions bringing '2' much closer to '8'!
  const X_SPLIT_L = 128;
  const X_SPLIT_R = 240;
  const Y_SPLIT_NUM = 206;

  // --------------------------------------------------------------------------
  // 1. J-man Acting & Golden Padlock Lock-In on '8' (starts on right like Mul!)
  // --------------------------------------------------------------------------
  let jx = 286;
  let jy = 336;
  let jrot = 0;
  let jScaleX = 0.74;
  const jScaleY = 0.74;
  let jArmsUp = false;
  let jPointLeft = false;
  let jCarryBlocks = false;
  let jHoldingSign = false;
  let jCarryPadlock = false;

  let droppedSign: { x: number; y: number; rot: number; opacity: number } | null = null;
  let lockPos: { x: number; y: number; scale: number; rotate: number } | null = null;

  if (step === 0) {
    jx = 286;
    jy = 336 + Math.sin(p * Math.PI * 2) * 1.5;
    jHoldingSign = true;
    lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
  } else if (step === 1) {
    if (p < 0.14) {
      // Drop "큰 수는 고정!" signboard onto the middle ground (x = 180)
      const t = easeOutCubic(p / 0.14);
      jx = 286;
      jy = 336;
      jrot = lerp(4, -6, Math.sin(t * Math.PI));
      droppedSign = {
        x: lerp(272, 180, t),
        y: lerp(344, 384, t) - Math.sin(t * Math.PI) * 18,
        rot: lerp(-10, -76, t),
        opacity: 1,
      };
      lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
    } else if (p < 0.28) {
      // Hop over to the padlock on the ground and pick it up
      const t = easeInOutCubic((p - 0.14) / 0.14);
      const hopT = clamp01(t / 0.65);
      jx = lerp(286, 232, hopT);
      jy = 336 - Math.sin(hopT * Math.PI) * 16;
      droppedSign = { x: 180, y: 384, rot: -76, opacity: 1 };
      if (t < 0.65) {
        lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
      } else {
        const scoopT = (t - 0.65) / 0.35;
        jCarryPadlock = true;
        lockPos = {
          x: lerp(232, jx - 14, scoopT),
          y: lerp(382, jy + 4, scoopT),
          scale: 0.95,
          rotate: lerp(12, 0, scoopT),
        };
      }
    } else if (p < 0.45) {
      // Leap once straight to LEFT side of '8', briefly compare 8 vs 5
      droppedSign = {
        x: 180,
        y: 384,
        rot: -76,
        opacity: clamp01(1 - (p - 0.32) / 0.13),
      };
      jCarryPadlock = true;
      if (p < 0.35) {
        const t = easeOutCubic((p - 0.28) / 0.07);
        jx = lerp(232, 54, t);
        jy = lerp(336, 128, t) - Math.sin(t * Math.PI) * 22;
        jrot = lerp(0, 8, t);
      } else {
        const h = (p - 0.35) / 0.1;
        jx = 54;
        if (h < 0.48) {
          const st = easeInOutCubic(h / 0.48);
          jy = lerp(128, 120, st);
          jrot = lerp(8, 16, st);
        } else {
          const st = easeInOutCubic((h - 0.48) / 0.52);
          jy = lerp(120, 128, st);
          jrot = lerp(16, 4, st);
        }
      }
      lockPos = { x: jx + 14, y: jy + 2, scale: 0.96, rotate: 0 };
    } else if (p < 0.58) {
      // Lock Golden Padlock onto '8' -> land straight at (114, 338) for Step 2!
      if (p < 0.5) {
        const t = easeInOutCubic((p - 0.45) / 0.05);
        jx = lerp(54, 60, t);
        jy = lerp(128, 122, t);
        jrot = lerp(4, 0, t);
        jCarryPadlock = true;
        lockPos = {
          x: lerp(jx + 14, X8 - 22, t),
          y: lerp(jy + 2, 112, t),
          scale: lerp(0.96, 1.04, t),
          rotate: 0,
        };
      } else {
        const t = easeInOutCubic((p - 0.5) / 0.08);
        jx = lerp(60, 114, t);
        jy = lerp(122, 338, t);
        const pulse = 1 + Math.sin(((p - 0.5) / 0.08) * Math.PI) * 0.24;
        lockPos = { x: X8 - 22, y: 112, scale: pulse, rotate: 0 };
      }
    } else if (p < 0.76) {
      jx = 114;
      jy = 338;
      lockPos = { x: X8 - 22, y: 112, scale: 1, rotate: 0 };
    } else {
      jx = 114;
      jy = 338;
      jArmsUp = p >= 0.88;
      lockPos = { x: X8 - 22, y: 112, scale: 1, rotate: 0 };
    }
  } else if (step === 2) {
    lockPos = { x: X8 - 22, y: 112, scale: 0.94, rotate: 0 };
    if (p < 0.34) {
      jx = 114;
      jy = 334;
      jPointLeft = p >= 0.1;
    } else if (p < 0.46) {
      // Leap once straight beside '5' to draw gentle 'ㅅ' split
      const t = easeOutCubic((p - 0.34) / 0.12);
      jx = lerp(114, 268, t);
      jy = lerp(334, 180, t) - Math.sin(t * Math.PI) * 18;
      jScaleX = -0.74;
      jCarryBlocks = true;
    } else if (p < 0.78) {
      const t = (p - 0.46) / 0.32;
      jx = 268;
      jy = 180 - Math.sin(t * Math.PI) * 10;
      jScaleX = -0.74;
      jArmsUp = true;
    } else {
      // Land straight under left '2' squares at (128, 336) for Step 3 pickup!
      const t = easeInOutCubic((p - 0.78) / 0.22);
      jx = lerp(268, 128, t);
      jy = lerp(180, 336, t);
      jScaleX = t < 0.5 ? -0.74 : 0.74;
    }
  } else if (step === 3) {
    lockPos = p < 0.54 ? { x: X8 - 22, y: 112, scale: 0.94, rotate: 0 } : null;
    if (p < 0.16) {
      // Jump straight up to grab the 2 squares below '2' at (128, 230)
      const t = easeOutCubic(p / 0.16);
      jx = 128;
      jy = lerp(336, 246, t);
      jCarryBlocks = true;
    } else if (p < 0.4) {
      // J-man PHYSICALLY carries the 2 squares right over to 8's side!
      const t = easeInOutCubic((p - 0.16) / 0.24);
      jx = lerp(128, 98, t);
      jy = lerp(246, 192, t) - Math.sin(t * Math.PI) * 10;
      jCarryBlocks = true;
    } else if (p < 0.62) {
      // Step slightly left beside '8' while red loop unites 8 + 2 -> '10' pops!
      const t = easeOutCubic(clamp01((p - 0.4) / 0.14));
      jx = lerp(98, 56, t);
      jy = 192 - Math.sin(t * Math.PI) * 6;
      jArmsUp = p >= 0.48;
    } else if (p < 0.82) {
      // Land straight onto (286, 336) for Step 4!
      const t = easeInOutCubic((p - 0.62) / 0.2);
      jx = lerp(56, 286, t);
      jy = lerp(192, 336, t);
      jArmsUp = t > 0.6;
    } else {
      jx = 286;
      jy = 336;
      jArmsUp = true;
    }
  } else if (step === 4) {
    if (p < 0.34) {
      jx = 286;
      jy = 336;
      jArmsUp = true;
    } else {
      const jumpLoop = Math.sin(((p - 0.34) / 0.66) * Math.PI * 3);
      jx = 286;
      jy = 334 - Math.abs(jumpLoop) * 14;
      jArmsUp = true;
    }
  }

  // --------------------------------------------------------------------------
  // 2. 10-Partner Card (2 ↔ 8 highlighted, 5 ↔ 5 included)
  // --------------------------------------------------------------------------
  let cardStandT = 0;
  let cardHighlight = false;
  if (step === 2) {
    if (p < 0.08) {
      cardStandT = 0;
    } else if (p < 0.22) {
      cardStandT = easeOutCubic((p - 0.08) / 0.14);
    } else {
      cardStandT = 1;
      cardHighlight = true;
    }
  }

  // --------------------------------------------------------------------------
  // 3. 5 Unit Squares Under '5' -> Gentler 'ㅅ' Split Into 2 (near 8) + 3
  // --------------------------------------------------------------------------
  const showFivePuff = step === 1 && p >= 0.75 && p < 0.88;
  const blocksRevealT =
    step === 1 ? clamp01((p - 0.78) / 0.18) : step >= 2 ? 1 : 0;

  const splitDrawT =
    step === 2 ? clamp01((p - 0.44) / 0.24) : step >= 3 ? 1 : 0;

  const splitSlideT =
    step === 2 ? easeInOutCubic(clamp01((p - 0.56) / 0.22)) : step >= 3 ? 1 : 0;

  const showSplitDigits = (step === 2 && p >= 0.72) || step >= 3;

  // Step 3: J-man carries the 2 squares directly in his hands (p: 0.16 -> 0.40) to 8's side
  const isCarryingTwo = step === 3 && p >= 0.16 && p < 0.4;
  const twoArrivedAtEight = (step === 3 && p >= 0.4) || step >= 4;
  const groupLoopT = step === 3 ? clamp01((p - 0.4) / 0.14) : step === 4 && p < 0.26 ? 1 : 0;
  const showTenBadge = (step === 3 && p >= 0.54) || (step === 4 && p < 0.34);
  const tenPopBurst = step === 3 && p >= 0.54 && p < 0.66;

  // Step 4: '10' + '3' combine into '13' at (X_ANS, EQ_Y)
  const mergeAnsT = step === 4 ? easeInOutCubic(clamp01(p / 0.3)) : 0;
  const ansSettled = step === 4 && p >= 0.28;

  const rowXs = [162, 175, 188, 201, 214];
  const splitTargetPos = [
    { x: 121, y: 230 }, // left branch 2 - #1
    { x: 135, y: 230 }, // left branch 2 - #2
    { x: 226, y: 230 }, // right branch 3 - #1
    { x: 240, y: 230 }, // right branch 3 - #2
    { x: 254, y: 230 }, // right branch 3 - #3
  ];
  const liftedTwoPos = [
    { x: X8 - 7, y: 174 },
    { x: X8 + 7, y: 174 },
  ];

  const showUnitSquares =
    (step === 1 && p >= 0.78) || step === 2 || step === 3 || (step === 4 && p < 0.26);

  return (
    <g>
      {/* Left '10 짝꿍수' Card (with 5↔5!) */}
      {(step <= 2) && renderPartnerCardProp(cardStandT, cardHighlight ? 2 : null, blinkOn)}

      {/* Discarded "큰 수는 고정!" signboard dropped to middle ground */}
      {droppedSign && droppedSign.opacity > 0.02 && (
        <g opacity={droppedSign.opacity}>
          {renderBigNumberSignboard(droppedSign.x, droppedSign.y, droppedSign.rot, 0.72)}
        </g>
      )}

      {/* Grouping Loop Around 8 + Carried 2 Squares */}
      {groupLoopT > 0 && (
        <ellipse
          cx={X8}
          cy="151"
          rx="28"
          ry="41"
          fill={groupLoopT >= 0.92 ? 'rgba(16, 185, 129, 0.13)' : 'none'}
          stroke="#EF4444"
          strokeWidth="2.6"
          strokeDasharray={240}
          strokeDashoffset={240 * (1 - groupLoopT)}
          strokeLinecap="round"
        />
      )}

      {/* Horizontal Equation: 8 + 5 = [13] */}
      <text
        x={X8}
        y={EQ_Y}
        textAnchor="middle"
        className="font-mono-num font-bold"
        fontSize="44"
        fill={isChampion ? '#FFFFFF' : INK}
        stroke={isChampion ? INK : '#FFFFFF'}
        strokeWidth="6"
        paintOrder="stroke"
      >
        8
      </text>
      <text
        x={X_PLUS}
        y={EQ_Y - 2}
        textAnchor="middle"
        className="font-mono-num font-bold"
        fontSize="32"
        fill={isChampion ? '#CBD5E1' : INK}
        stroke={isChampion ? INK : '#FFFFFF'}
        strokeWidth="5"
        paintOrder="stroke"
      >
        +
      </text>
      <text
        x={X5}
        y={EQ_Y}
        textAnchor="middle"
        className="font-mono-num font-bold"
        fontSize="44"
        fill={isChampion ? '#93C5FD' : BLUE_1F}
        stroke={isChampion ? INK : '#FFFFFF'}
        strokeWidth="6"
        paintOrder="stroke"
      >
        5
      </text>
      <text
        x={X_EQ}
        y={EQ_Y - 2}
        textAnchor="middle"
        className="font-mono-num font-bold"
        fontSize="32"
        fill={isChampion ? '#CBD5E1' : INK}
        stroke={isChampion ? INK : '#FFFFFF'}
        strokeWidth="5"
        paintOrder="stroke"
      >
        =
      </text>

      {/* Answer Slot -> '13' */}
      {!ansSettled ? (
        <rect
          x={X_ANS - 28}
          y={EQ_Y - 36}
          width="56"
          height="44"
          rx="8"
          fill="rgba(255,255,255,0.45)"
          stroke="#64748B"
          strokeWidth="2"
          strokeDasharray="5 4"
        />
      ) : (
        <g>
          {step === 4 && p < 0.44 && (
            <circle cx={X_ANS} cy={EQ_Y - 14} r="30" fill="#FEF08A" opacity="0.48" />
          )}
          <text
            x={X_ANS}
            y={EQ_Y}
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="44"
            fill={isChampion ? GOLD_SUM : EMERALD}
            stroke={isChampion ? INK : '#FFFFFF'}
            strokeWidth="6"
            paintOrder="stroke"
          >
            13
          </text>
        </g>
      )}

      {/* Gentler 'ㅅ' Split Symbol Under '5' (bringing 2 closer to 8) */}
      {splitDrawT > 0 && (
        <g>
          <line
            x1={X5 - 4}
            y1="158"
            x2={lerp(X5 - 4, X_SPLIT_L + 6, splitDrawT)}
            y2={lerp(158, 184, splitDrawT)}
            stroke={isChampion ? '#FCA5A5' : '#DC2626'}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <line
            x1={X5 + 4}
            y1="158"
            x2={lerp(X5 + 4, X_SPLIT_R - 6, splitDrawT)}
            y2={lerp(158, 184, splitDrawT)}
            stroke={isChampion ? '#93C5FD' : BLUE_1F}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* Split Digits '2' and '3' Below 'ㅅ' Legs */}
      {showSplitDigits && (
        <g>
          <text
            x={X_SPLIT_L}
            y={Y_SPLIT_NUM}
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="26"
            fill={isChampion ? '#FCA5A5' : '#DC2626'}
            stroke={isChampion ? INK : '#FFFFFF'}
            strokeWidth="4.5"
            paintOrder="stroke"
          >
            2
          </text>
          <text
            x={X_SPLIT_R}
            y={Y_SPLIT_NUM}
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="26"
            fill={isChampion ? '#93C5FD' : BLUE_1F}
            stroke={isChampion ? INK : '#FFFFFF'}
            strokeWidth="4.5"
            paintOrder="stroke"
          >
            3
          </text>
        </g>
      )}

      {/* Soft Comic Puff Under '5' When 5 Squares Spawn (No Text) */}
      {showFivePuff && (() => {
        const pt = (p - 0.75) / 0.13;
        return (
          <g transform={`translate(${X5}, 176) scale(${0.65 + pt * 0.45})`} opacity={1 - pt}>
            <circle cx="-14" cy="-2" r="9" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.4" />
            <circle cx="0" cy="-8" r="10.5" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.4" />
            <circle cx="14" cy="-2" r="9" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.4" />
          </g>
        );
      })()}

      {/* 5 Dot-Free Unit Squares (row -> split 2 + 3 -> 2 carried by J-man to '8') */}
      {showUnitSquares &&
        [0, 1, 2, 3, 4].map((idx) => {
          const itemT = step === 1 ? easeOutCubic(clamp01((blocksRevealT - idx * 0.1) / 0.5)) : 1;
          const baseX = lerp(rowXs[idx], splitTargetPos[idx].x, splitSlideT);
          const baseY = lerp(176, splitTargetPos[idx].y, splitSlideT);
          const isLeftTwo = idx < 2;
          let posX = baseX;
          let posY = baseY;
          if (isLeftTwo) {
            if (isCarryingTwo) {
              posX = jx + (idx === 0 ? -7 : 7);
              posY = jy - 18;
            } else if (twoArrivedAtEight) {
              posX = liftedTwoPos[idx].x;
              posY = liftedTwoPos[idx].y;
            }
          }
          const fadeInStep4 = step === 4 ? clamp01(1 - mergeAnsT * 2.5) : 1;
          const sqSize = 10.5;
          const inGroup = isLeftTwo && ((step === 3 && p >= 0.42) || step >= 4);
          return (
            <g
              key={idx}
              transform={`translate(${posX}, ${posY}) scale(${0.5 + itemT * 0.5})`}
              opacity={itemT * fadeInStep4}
            >
              <rect
                x={-sqSize / 2}
                y={-sqSize / 2}
                width={sqSize}
                height={sqSize}
                rx="2.2"
                fill={inGroup ? '#D1FAE5' : isLeftTwo && splitSlideT > 0.5 ? '#FEE2E2' : '#DBEAFE'}
                stroke={inGroup ? EMERALD : isLeftTwo && splitSlideT > 0.5 ? '#DC2626' : BLUE_1F}
                strokeWidth="1.9"
              />
            </g>
          );
        })}

      {/* '10' Badge From 8 + 2 */}
      {showTenBadge && (() => {
        const popT = step === 3 ? easeOutCubic(clamp01((p - 0.54) / 0.12)) : 1;
        const moveX = step === 4 ? lerp(X8, X_ANS, mergeAnsT) : X8;
        const moveY = step === 4 ? lerp(214, EQ_Y - 14, mergeAnsT) : 214;
        const fadeOut = step === 4 ? clamp01(1 - (mergeAnsT - 0.72) / 0.28) : 1;
        return (
          <g
            transform={`translate(${moveX}, ${moveY}) scale(${0.65 + popT * 0.35})`}
            opacity={fadeOut}
          >
            {tenPopBurst && <circle cx="0" cy="0" r="24" fill="#FEF08A" opacity="0.45" />}
            <rect
              x="-21"
              y="-14"
              width="42"
              height="26"
              rx="12"
              fill="#FEF08A"
              stroke="#D97706"
              strokeWidth="2.4"
            />
            <text
              x="0"
              y="5"
              textAnchor="middle"
              className="font-mono-num font-bold"
              fontSize="17"
              fill="#B45309"
            >
              10
            </text>
          </g>
        );
      })()}

      {/* Step 4: Remaining '3' Glides Into Answer Alongside '10' -> '13' */}
      {step === 4 && p < 0.32 && (
        <g opacity={clamp01(1 - (mergeAnsT - 0.72) / 0.28)}>
          <text
            x={lerp(X_SPLIT_R, X_ANS, mergeAnsT)}
            y={lerp(Y_SPLIT_NUM, EQ_Y - 4, mergeAnsT)}
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="26"
            fill={BLUE_1F}
            stroke="#FFFFFF"
            strokeWidth="4"
            paintOrder="stroke"
          >
            3
          </text>
        </g>
      )}

      {/* Champion Sparkles */}
      {isChampion && (
        <g>
          {[
            { x: 64, y: 112 },
            { x: 116, y: 218 },
            { x: 310, y: 112 },
            { x: 266, y: 224 },
          ].map((sp, i) => (
            <polygon
              key={i}
              transform={`translate(${sp.x}, ${sp.y})`}
              points="0,-10 2.5,-2.5 10,0 2.5,2.5 0,10 -2.5,2.5 -10,0 -2.5,-2.5"
              fill={GOLD_SUM}
            />
          ))}
        </g>
      )}

      {/* J-man Sprite */}
      {renderAddJman({
        x: jx,
        y: jy,
        rotate: jrot,
        scaleX: jScaleX,
        scaleY: jScaleY,
        isChampion,
        armsUp: jArmsUp,
        pointLeftPose: jPointLeft,
        carryBlocksPose: jCarryBlocks,
        holdingSignPose: jHoldingSign,
        carryPadlockPose: jCarryPadlock,
      })}

      {/* Golden Padlock */}
      {lockPos && renderGoldenPadlock(lockPos.x, lockPos.y, lockPos.scale, lockPos.rotate)}
    </g>
  );
}

// ============================================================================
// VERTICAL BORROW SUBTRACTION RENDERER (1-2-6-08: 13 - 5 = 8, 05 AS BIBLE!)
// ============================================================================
function renderBorrowSubScene(
  step: number,
  p: number,
  isChampion: boolean,
  blinkOn: boolean
) {
  // --------------------------------------------------------------------------
  // 1. J-man Acting (starts on RIGHT like 04/05 & Mul, drops sign in middle)
  // --------------------------------------------------------------------------
  let jx = 286;
  let jy = 336;
  let jrot = 0;
  let jScaleX = 0.74;
  const jScaleY = 0.74;
  let jArmsUp = false;
  let jPointLeft = false;
  let jCarryBlocks = false;
  let jHoldingSign = false;
  let jHammerAngle: number | null = null;
  let jSweat = false;

  let droppedSign: { x: number; y: number; rot: number; opacity: number } | null = null;

  if (step === 0) {
    jx = 286;
    jy = 336 + Math.sin(p * Math.PI * 2) * 1.5;
    jHoldingSign = true;
  } else if (step === 1) {
    if (p < 0.14) {
      // Drop "못 빼면 10 빌려!" signboard onto the middle ground (x = 180)
      const t = easeOutCubic(p / 0.14);
      jx = 286;
      jy = 336;
      jrot = lerp(4, -6, Math.sin(t * Math.PI));
      droppedSign = {
        x: lerp(272, 180, t),
        y: lerp(344, 384, t) - Math.sin(t * Math.PI) * 18,
        rot: lerp(-10, -76, t),
        opacity: 1,
      };
    } else if (p < 0.28) {
      // Leap up to RIGHT side of [일] 3 - 5 to check subtraction
      const t = easeOutCubic((p - 0.14) / 0.14);
      jx = lerp(286, 278, t);
      jy = lerp(336, 174, t) - Math.sin(t * Math.PI) * 18;
      jScaleX = -0.74;
      droppedSign = { x: 180, y: 384, rot: -76, opacity: 1 };
    } else if (p < 0.46) {
      // Notice 3 < 5! Sweat & shake
      const shake = Math.sin(((p - 0.28) / 0.18) * Math.PI * 6) * 4;
      jx = 278 + shake;
      jy = 174;
      jScaleX = -0.74;
      jSweat = true;
      droppedSign = {
        x: 180,
        y: 384,
        rot: -76,
        opacity: clamp01(1 - (p - 0.34) / 0.12),
      };
    } else if (p < 0.58) {
      // Leap across to LEFT side of [십] 1 to borrow 10!
      const t = easeOutCubic((p - 0.46) / 0.12);
      jx = lerp(278, 124, t);
      jy = lerp(174, 150, t) - Math.sin(t * Math.PI) * 18;
      jScaleX = 0.74;
      jHammerAngle = lerp(-15, -52, t);
    } else if (p < 0.74) {
      // Single bonk onto [십] 1 -> crosses out 1 and pops 10 above [일] 3!
      const t = (p - 0.58) / 0.16;
      jx = 124;
      jy = 150;
      jScaleX = 0.74;
      jrot = t < 0.35 ? lerp(-8, 12, t / 0.35) : lerp(12, 0, (t - 0.35) / 0.65);
      jHammerAngle = t < 0.35 ? lerp(-52, 56, t / 0.35) : lerp(56, 12, (t - 0.35) / 0.65);
    } else {
      // Land straight at (114, 338) right beside bottom-left 10-partner card for Step 2!
      const t = easeInOutCubic((p - 0.74) / 0.26);
      jx = lerp(124, 114, t);
      jy = lerp(150, 338, t);
      jArmsUp = t > 0.7;
    }
  } else if (step === 2) {
    if (p < 0.34) {
      // Point at highlighted 5 ↔ 5 on the 10-partner card
      jx = 114;
      jy = 334;
      jPointLeft = p >= 0.1;
    } else if (p < 0.48) {
      // Leap straight up to right side of the borrowed 10 squares
      const t = easeOutCubic((p - 0.34) / 0.14);
      jx = lerp(114, 326, t);
      jy = lerp(334, 118, t) - Math.sin(t * Math.PI) * 20;
      jScaleX = -0.74;
      jHammerAngle = lerp(-20, -48, t);
    } else if (p < 0.7) {
      // Strike/cross out 5 squares from 10 -> 5 emerald squares remain!
      const t = (p - 0.48) / 0.22;
      jx = 326;
      jy = 118;
      jScaleX = -0.74;
      jrot = t < 0.35 ? lerp(-8, 12, t / 0.35) : lerp(12, 0, (t - 0.35) / 0.65);
      jHammerAngle = t < 0.35 ? lerp(-48, 54, t / 0.35) : lerp(54, 10, (t - 0.35) / 0.65);
    } else {
      // Land straight at (286, 336) ready for Step 3!
      const t = easeInOutCubic((p - 0.7) / 0.3);
      jx = lerp(326, 286, t);
      jy = lerp(118, 336, t);
      jScaleX = t < 0.45 ? -0.74 : 0.74;
      jArmsUp = t > 0.65;
    }
  } else if (step === 3) {
    if (p < 0.18) {
      // Leap up beside the remaining 5 squares + original 3 squares
      const t = easeOutCubic(p / 0.18);
      jx = lerp(286, 304, t);
      jy = lerp(336, 152, t) - Math.sin(t * Math.PI) * 14;
      jScaleX = -0.74;
      jCarryBlocks = true;
    } else if (p < 0.46) {
      // Scoop & combine 5 + 3 -> 8!
      const t = (p - 0.18) / 0.28;
      jx = 304 + Math.sin(t * Math.PI) * 6;
      jy = 152 - Math.sin(t * Math.PI) * 10;
      jScaleX = -0.74;
      jArmsUp = p >= 0.34;
    } else if (p < 0.72) {
      // Land straight back at (286, 336) for Step 4!
      const t = easeInOutCubic((p - 0.46) / 0.26);
      jx = lerp(304, 286, t);
      jy = lerp(152, 336, t);
      jScaleX = t < 0.5 ? -0.74 : 0.74;
      jArmsUp = true;
    } else {
      jx = 286;
      jy = 336;
      jArmsUp = true;
    }
  } else if (step === 4) {
    if (p < 0.32) {
      jx = 286;
      jy = 336;
      jArmsUp = true;
    } else {
      const jumpLoop = Math.sin(((p - 0.32) / 0.68) * Math.PI * 3);
      jx = 286;
      jy = 334 - Math.abs(jumpLoop) * 14;
      jArmsUp = true;
    }
  }

  // --------------------------------------------------------------------------
  // 2. Borrow State & Unit Squares (3 original + 10 borrowed)
  // --------------------------------------------------------------------------
  const showThreeCantSubBox = step === 1 && p >= 0.28 && p < 0.46;
  const showOriginalThreeSq = (step === 1 && p >= 0.24) || step === 2 || (step === 3 && p < 0.46);
  const tensSlashed = (step === 1 && p >= 0.64) || step >= 2;
  const showTensImpactStar = step === 1 && p >= 0.62 && p < 0.73;

  // Borrowed '10' badge slides from [십] (174, 126) -> [일] (224, 112), then unfolds into 10 squares in Step 2
  const borrowSlideT = step === 1 ? easeInOutCubic(clamp01((p - 0.65) / 0.2)) : 1;
  const showBorrowTenBadge =
    (step === 1 && p >= 0.65) || (step === 2 && p < 0.28);

  // 10 borrowed dot-free squares (2x5 grid above right of [일])
  const showTenBorrowedSquares =
    (step === 2 && p >= 0.26) || (step === 3 && p < 0.46);
  const tenSquaresRevealT =
    step === 2 ? easeOutCubic(clamp01((p - 0.26) / 0.16)) : 1;
  const fiveCrossedOut = (step === 2 && p >= 0.56) || step >= 3;
  const fiveDimFade = step === 2 ? clamp01(1 - (p - 0.58) / 0.2) : 0;

  // '10 짝꿍수' card on bottom-left (highlights 5 ↔ 5!)
  let cardStandT = 0;
  let cardHighlight = false;
  if (step === 2) {
    if (p < 0.08) cardStandT = 0;
    else if (p < 0.22) cardStandT = easeOutCubic((p - 0.08) / 0.14);
    else {
      cardStandT = 1;
      cardHighlight = true;
    }
  }

  // Step 3: Remaining 5 squares + 3 original squares merge -> '8' drops to [일] answer!
  const mergeGroupT = step === 3 ? easeInOutCubic(clamp01((p - 0.18) / 0.24)) : 0;
  const showEightLoop = step === 3 && p >= 0.26 && p < 0.56;
  const eightLoopDrawT = step === 3 ? clamp01((p - 0.26) / 0.18) : 0;

  const showMergedEightBadge = step === 3 && p >= 0.42 && p < 0.64;
  const eightDropT = step === 3 ? easeInOutCubic(clamp01((p - 0.48) / 0.18)) : 1;
  const onesSettled = (step === 3 && p >= 0.64) || step === 4;
  const onesBurst = step === 3 && p >= 0.64 && p < 0.78;

  return (
    <g>
      {/* Left '10 짝꿍수' Card (highlights 5 ↔ 5!) */}
      {step <= 2 && renderPartnerCardProp(cardStandT, cardHighlight ? 5 : null, blinkOn)}

      {/* Discarded "못 빼면 10 빌려!" signboard dropped to middle ground */}
      {droppedSign && droppedSign.opacity > 0.02 && (
        <g opacity={droppedSign.opacity}>
          {renderBigNumberSignboard(
            droppedSign.x,
            droppedSign.y,
            droppedSign.rot,
            0.72,
            '못 빼면 10 빌려!'
          )}
        </g>
      )}

      {/* Red alert dashed box on [일] 3 - 5 when noticing 3 < 5 */}
      {showThreeCantSubBox && (
        <rect
          x={COL_ONES_X - 24}
          y="124"
          width="48"
          height="104"
          rx="8"
          fill={blinkOn ? 'rgba(239, 68, 68, 0.16)' : 'rgba(239, 68, 68, 0.06)'}
          stroke="#EF4444"
          strokeWidth="2.4"
          strokeDasharray="4 3"
        />
      )}

      {/* Top Tens Digit: 1 (crossed out after borrowing -> small 0 above) */}
      <text
        x={COL_TENS_X}
        y="166"
        textAnchor="middle"
        className="font-mono-num font-bold"
        fontSize="44"
        fill={tensSlashed ? (isChampion ? '#64748B' : '#94A3B8') : isChampion ? '#FFFFFF' : INK}
        stroke={isChampion ? INK : '#FFFFFF'}
        strokeWidth="6"
        paintOrder="stroke"
      >
        1
      </text>
      {tensSlashed && (
        <g>
          <line
            x1={COL_TENS_X - 15}
            y1="162"
            x2={COL_TENS_X + 15}
            y2="136"
            stroke="#EF4444"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <text
            x={COL_TENS_X}
            y="122"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="18"
            fill={isChampion ? '#94A3B8' : '#DC2626'}
            stroke={isChampion ? INK : '#FFFFFF'}
            strokeWidth="3.5"
            paintOrder="stroke"
          >
            0
          </text>
        </g>
      )}

      {/* Top Ones Digit: 3 */}
      <text
        x={COL_ONES_X}
        y="166"
        textAnchor="middle"
        className="font-mono-num font-bold"
        fontSize="44"
        fill={isChampion ? '#FFFFFF' : INK}
        stroke={isChampion ? INK : '#FFFFFF'}
        strokeWidth="6"
        paintOrder="stroke"
      >
        3
      </text>

      {/* Minus Sign & Bottom Digit: 5 */}
      <text
        x="128"
        y="220"
        textAnchor="middle"
        className="font-mono-num font-bold"
        fontSize="30"
        fill={isChampion ? '#CBD5E1' : INK}
        stroke={isChampion ? INK : '#FFFFFF'}
        strokeWidth="5"
        paintOrder="stroke"
      >
        -
      </text>
      <text
        x={COL_ONES_X}
        y="222"
        textAnchor="middle"
        className="font-mono-num font-bold"
        fontSize="44"
        fill={isChampion ? '#93C5FD' : BLUE_1F}
        stroke={isChampion ? INK : '#FFFFFF'}
        strokeWidth="6"
        paintOrder="stroke"
      >
        5
      </text>

      {/* Bonk Impact Star on [십] 1 */}
      {showTensImpactStar && (
        <g transform={`translate(${COL_TENS_X - 12}, 150)`}>
          <polygon
            points="0,-16 5,-5 17,-8 8,1 16,10 4,6 0,16 -5,6 -17,10 -8,1 -16,-8 -5,-5"
            fill="#FEF08A"
            stroke="#EF4444"
            strokeWidth="2.2"
          />
        </g>
      )}

      {/* Borrowed '10' Badge Sliding Over to [일] */}
      {showBorrowTenBadge && (
        <g
          transform={`translate(${lerp(COL_TENS_X, COL_ONES_X, borrowSlideT)}, ${lerp(
            124,
            112,
            borrowSlideT
          ) - Math.sin(borrowSlideT * Math.PI) * 14})`}
        >
          <rect
            x="-20"
            y="-13"
            width="40"
            height="24"
            rx="11"
            fill="#FEF08A"
            stroke="#D97706"
            strokeWidth="2.2"
          />
          <text
            x="0"
            y="4"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="16"
            fill="#B45309"
          >
            10
          </text>
        </g>
      )}

      {/* 10 Borrowed Dot-Free Squares (2x5 grid: top 5 crossed out, bottom 5 emerald remain!) */}
      {showTenBorrowedSquares &&
        Array.from({ length: 10 }).map((_, idx) => {
          const col = idx % 5;
          const row = Math.floor(idx / 5); // row 0 = crossed out (5), row 1 = remaining emerald (5)
          const isCrossed = row === 0;
          if (isCrossed && fiveCrossedOut && fiveDimFade <= 0.02) return null;

          const startX = 248 + col * 13;
          const startY = 104 + row * 14;
          const sqX = !isCrossed ? lerp(startX, 248 + col * 13, mergeGroupT) : startX;
          const sqY = !isCrossed ? lerp(startY, 128, mergeGroupT) : startY;
          const sqSize = 10;
          const opacity = isCrossed
            ? fiveCrossedOut
              ? fiveDimFade
              : tenSquaresRevealT
            : tenSquaresRevealT;

          return (
            <g key={idx} transform={`translate(${sqX}, ${sqY})`} opacity={opacity}>
              <rect
                x={-sqSize / 2}
                y={-sqSize / 2}
                width={sqSize}
                height={sqSize}
                rx="2"
                fill={isCrossed ? (fiveCrossedOut ? '#E2E8F0' : '#DBEAFE') : '#D1FAE5'}
                stroke={isCrossed ? (fiveCrossedOut ? '#94A3B8' : BLUE_1F) : EMERALD}
                strokeWidth="1.8"
              />
              {isCrossed && fiveCrossedOut && (
                <line
                  x1="-5"
                  y1="-5"
                  x2="5"
                  y2="5"
                  stroke="#EF4444"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              )}
            </g>
          );
        })}

      {/* Original 3 Dot-Free Blue Squares Beside '3' -> Glide Up to Merge With Remaining 5 */}
      {showOriginalThreeSq &&
        [0, 1, 2].map((idx) => {
          const baseX = 252 + idx * 13;
          const baseY = 158;
          const sqX = lerp(baseX, 254 + idx * 13, mergeGroupT);
          const sqY = lerp(baseY, 146, mergeGroupT);
          const sqSize = 10;
          return (
            <g key={idx} transform={`translate(${sqX}, ${sqY})`}>
              <rect
                x={-sqSize / 2}
                y={-sqSize / 2}
                width={sqSize}
                height={sqSize}
                rx="2"
                fill={mergeGroupT > 0.5 ? '#D1FAE5' : '#DBEAFE'}
                stroke={mergeGroupT > 0.5 ? EMERALD : BLUE_1F}
                strokeWidth="1.8"
              />
            </g>
          );
        })}

      {/* Grouping Loop Around Remaining 5 + Original 3 = 8 */}
      {showEightLoop && (
        <ellipse
          cx="272"
          cy="137"
          rx="36"
          ry="24"
          fill={eightLoopDrawT >= 0.9 ? 'rgba(16, 185, 129, 0.14)' : 'none'}
          stroke="#EF4444"
          strokeWidth="2.5"
          strokeDasharray={195}
          strokeDashoffset={195 * (1 - eightLoopDrawT)}
          strokeLinecap="round"
        />
      )}

      {/* '8' Badge Dropping Smoothly Into [일] Answer */}
      {showMergedEightBadge && (
        <g
          transform={`translate(${lerp(272, COL_ONES_X, eightDropT)}, ${lerp(
            138,
            274,
            eightDropT
          )})`}
        >
          <rect
            x="-16"
            y="-14"
            width="32"
            height="26"
            rx="11"
            fill="#FEF08A"
            stroke="#D97706"
            strokeWidth="2.2"
          />
          <text
            x="0"
            y="5"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="17"
            fill="#B45309"
          >
            8
          </text>
        </g>
      )}

      {/* Horizontal Subtraction Bar */}
      <line
        x1="110"
        y1="236"
        x2="268"
        y2="236"
        stroke={isChampion ? INK : '#FFFFFF'}
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <line
        x1="110"
        y1="236"
        x2="268"
        y2="236"
        stroke={isChampion ? GOLD_SUM : INK}
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Settled Answer Digit '8' at [일] */}
      {onesSettled && (
        <g>
          {onesBurst && <circle cx={COL_ONES_X} cy="272" r="28" fill="#FEF08A" opacity="0.45" />}
          <text
            x={COL_ONES_X}
            y="288"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="46"
            fill={isChampion ? GOLD_SUM : EMERALD}
            stroke={isChampion ? INK : '#FFFFFF'}
            strokeWidth="6"
            paintOrder="stroke"
          >
            8
          </text>
        </g>
      )}

      {/* Champion Sparkles */}
      {isChampion && (
        <g>
          {[
            { x: 68, y: 158 },
            { x: 102, y: 242 },
            { x: 298, y: 146 },
            { x: 262, y: 262 },
          ].map((sp, i) => (
            <polygon
              key={i}
              transform={`translate(${sp.x}, ${sp.y})`}
              points="0,-10 2.5,-2.5 10,0 2.5,2.5 0,10 -2.5,2.5 -10,0 -2.5,-2.5"
              fill={GOLD_SUM}
            />
          ))}
        </g>
      )}

      {/* J-man Sprite */}
      {renderAddJman({
        x: jx,
        y: jy,
        rotate: jrot,
        scaleX: jScaleX,
        scaleY: jScaleY,
        isChampion,
        armsUp: jArmsUp,
        pointLeftPose: jPointLeft,
        carryBlocksPose: jCarryBlocks,
        holdingSignPose: jHoldingSign,
        signLabel: '못 빼면 10 빌려!',
        hammerAngle: jHammerAngle,
        sweat: jSweat,
      })}
    </g>
  );
}
