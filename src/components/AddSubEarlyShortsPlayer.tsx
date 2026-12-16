import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Gauge, Play, Volume2, VolumeX } from 'lucide-react';
import { cartoonAudio } from '../utils/cartoonAudioEngine';
import { ShortsCompactControlBar } from './ShortsCompactControlBar';

export type AddSubEarlyLessonId =
  | 'add1_1_4plus3_horiz'
  | 'add1_1_5plus3_vert'
  | 'sub1_1_7minus3_horiz'
  | 'sub1_1_8minus3_vert'
  | 'add2_1_28plus15_horiz'
  | 'sub2_1_43minus15_horiz';

interface AddSubEarlyShortsPlayerProps {
  lessonId: AddSubEarlyLessonId;
  onClose: () => void;
  closeLabel?: string;
  isModal?: boolean;
  previewMode?: boolean;
  previewPaused?: boolean;
}

interface StepMeta {
  step: number;
  tipBar: string;
}

const INK = '#141B29';
const BLUE_1F = '#2563EB';
const EMERALD = '#059669';
const JOLLA_PURPLE = '#7C3AED';
const GOLD_SUM = '#FACC15';

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * clamp01(t);
const easeOutCubic = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
const easeInOutCubic = (t: number) => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};

interface EarlyLessonSpec {
  headerTitle: string;
  ariaLabel: string;
  isVertical?: boolean;
  hasTenRail?: boolean;
  stepsMeta: StepMeta[];
}

const EARLY_SPECS: Record<AddSubEarlyLessonId, EarlyLessonSpec> = {
  add1_1_4plus3_horiz: {
    headerTitle: '4 + 3 = 7 덧셈 가로셈 (1-2-6-04 참조)',
    ariaLabel: '4 + 3 = 7 덧셈 가로셈 3:4 제이맨 쇼츠',
    stepsMeta: [
      { step: 0, tipBar: '0단계 · 4 + 3' },
      { step: 1, tipBar: '1단계 · 큰 수 4 자물쇠 고정 · 3 블록 소환!' },
      { step: 2, tipBar: '2단계 · 4 뒤로 하나씩 이어 세기 → 5!' },
      { step: 3, tipBar: '3단계 · 두 칸 더 옮겨 6 → 7!' },
      { step: 4, tipBar: '4단계 · 7을 답 칸에 옮겨 4 + 3 = 7 완성!' },
    ],
  },
  add1_1_5plus3_vert: {
    headerTitle: '5 + 3 = 8 덧셈 세로셈 (1-2-6-05 참조)',
    ariaLabel: '5 + 3 = 8 덧셈 세로셈 3:4 제이맨 쇼츠',
    isVertical: true,
    stepsMeta: [
      { step: 0, tipBar: '0단계 · 5 + 3 세로셈' },
      { step: 1, tipBar: '1단계 · 일의 자리 큰 수 5 고정 · 3 블록 소환!' },
      { step: 2, tipBar: '2단계 · 제이맨이 3 블록 올려 5와 합체!' },
      { step: 3, tipBar: '3단계 · 합친 8이 일의 자리 답 칸으로 쏙!' },
      { step: 4, tipBar: '4단계 · 5 + 3 = 8 완성!' },
    ],
  },
  sub1_1_7minus3_horiz: {
    headerTitle: '7 - 3 = 4 뺄셈 가로셈 (1-2-6-07 참조)',
    ariaLabel: '7 - 3 = 4 뺄셈 가로셈 3:4 제이맨 쇼츠',
    stepsMeta: [
      { step: 0, tipBar: '0단계 · 7 - 3' },
      { step: 1, tipBar: '1단계 · 7+3=10❌ 더하기 착각 꿀밤! 뒤에서 빼!' },
      { step: 2, tipBar: '2단계 · 7 블록에서 1개, 2개 들어내 지우기 (6→5)' },
      { step: 3, tipBar: '3단계 · 3개째 지우니 4개 남았다!' },
      { step: 4, tipBar: '4단계 · 남은 4를 답 칸에 옮겨 7 - 3 = 4 완성!' },
    ],
  },
  sub1_1_8minus3_vert: {
    headerTitle: '8 - 3 = 5 뺄셈 세로셈 (1-2-6-08 참조)',
    ariaLabel: '8 - 3 = 5 뺄셈 세로셈 3:4 제이맨 쇼츠',
    isVertical: true,
    stepsMeta: [
      { step: 0, tipBar: '0단계 · 8 - 3 세로셈' },
      { step: 1, tipBar: '1단계 · 11❌ 더하기 함정 꿀밤! 위에서 아래 빼!' },
      { step: 2, tipBar: '2단계 · 큰 수 8 고정 · 파랑 화살표 ↓ 3 빼기!' },
      { step: 3, tipBar: '3단계 · 8에서 3 지우니 5 남았다!' },
      { step: 4, tipBar: '4단계 · 8 - 3 = 5 완성!' },
    ],
  },
  add2_1_28plus15_horiz: {
    headerTitle: '28 + 15 = 43 받아올림 가로셈 (1-2-6-04 바이블)',
    ariaLabel: '28 + 15 = 43 받아올림 가로셈 3:4 제이맨 쇼츠',
    stepsMeta: [
      { step: 0, tipBar: '0단계 · 28 + 15' },
      { step: 1, tipBar: '1단계 · 큰 수 28 자물쇠 고정 · 15 블록 소환!' },
      { step: 2, tipBar: '2단계 · 10 짝꿍수 2↔8! 15를 2와 13으로 ㅅ 가르기' },
      { step: 3, tipBar: '3단계 · 제이맨이 2 옮겨 28 + 2 = 30 만들기!' },
      { step: 4, tipBar: '4단계 · 30과 13 차례로 옮겨 28 + 15 = 43 완성!' },
    ],
  },
  sub2_1_43minus15_horiz: {
    headerTitle: '43 - 15 = 28 나눠서 두 번 빼기 (1-2-6-07 바이블)',
    ariaLabel: '43 - 15 = 28 가로셈 뺄셈 3:4 제이맨 쇼츠',
    stepsMeta: [
      { step: 0, tipBar: '0단계 · 43 - 15' },
      { step: 1, tipBar: '1단계 · 거꾸로 빼기 32❌ 꿀밤! 15를 10과 5로 가르기' },
      { step: 2, tipBar: '2단계 · 제이맨이 10 옮겨 43 - 10 = 33!' },
      { step: 3, tipBar: '3단계 · 5를 3·2로 갈라 33 - 3 = 30, 30 - 2 = 28!' },
      { step: 4, tipBar: '4단계 · 28을 답 칸에 옮겨 43 - 15 = 28 완성!' },
    ],
  },
};

export const AddSubEarlyShortsPlayer: React.FC<AddSubEarlyShortsPlayerProps> = ({
  lessonId,
  onClose,
  closeLabel = '카드로',
  isModal = false,
  previewMode = false,
  previewPaused = false,
}) => {
  const spec = EARLY_SPECS[lessonId];
  const [step, setStep] = useState<number>(previewMode ? 1 : 0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [slowMode, setSlowMode] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(!previewMode);
  const [blinkOn, setBlinkOn] = useState<boolean>(true);
  const [animProgress, setAnimProgress] = useState<number>(0);

  const effectiveSound = soundEnabled && !previewMode;
  const effectivePlaying = isPlaying && !previewPaused;
  const maxStep = spec.stepsMeta.length - 1;

  const animAudioCueRef = useRef<Set<string>>(new Set());
  const animProgressRef = useRef<number>(0);
  const pendingSeekProgressRef = useRef<number | null>(null);
  const lastAnimStepKeyRef = useRef<string>('');

  const stepsMeta = spec.stepsMeta;
  const activeMeta = useMemo(
    () => stepsMeta[Math.min(step, stepsMeta.length - 1)] ?? stepsMeta[0],
    [stepsMeta, step]
  );

  useEffect(() => {
    setStep(previewMode ? 1 : 0);
    setAnimProgress(0);
    animProgressRef.current = 0;
    pendingSeekProgressRef.current = null;
    animAudioCueRef.current.clear();
  }, [lessonId, previewMode]);

  useEffect(() => {
    const stepKey = `${lessonId}_s${step}`;
    const stepChanged = lastAnimStepKeyRef.current !== stepKey;
    lastAnimStepKeyRef.current = stepKey;

    if (stepChanged) animAudioCueRef.current.clear();

    const seekProg = pendingSeekProgressRef.current;
    pendingSeekProgressRef.current = null;

    if (seekProg !== null) {
      animProgressRef.current = seekProg;
      setAnimProgress(seekProg);
    } else if (stepChanged) {
      animProgressRef.current = 0;
      setAnimProgress(0);
    }

    if (!effectivePlaying) return;

    const getDurationMs = () => {
      if (step === 0) return previewMode ? 550 : 1200;
      if (step === 1) return 5000;
      if (step === 2) return 4600;
      if (step === 3) return 4800;
      return previewMode ? 3200 : 4800;
    };

    const durationMs = getDurationMs() * (slowMode ? 1.85 : 1);
    const startOffsetMs = animProgressRef.current * durationMs;
    const startTime = performance.now() - startOffsetMs;
    let rafId = 0;
    let holdTimer: number | null = null;

    const fireOnce = (
      cueKey: string,
      sfx: Parameters<typeof cartoonAudio.playSfx>[0],
      triggerAt: number
    ) => {
      if (!effectiveSound) return;
      if (seekProg !== null && triggerAt < seekProg) return;
      if (!animAudioCueRef.current.has(cueKey)) {
        animAudioCueRef.current.add(cueKey);
        cartoonAudio.playSfx(sfx);
      }
    };

    const scheduleAdvance = () => {
      const holdMs = step === maxStep ? (previewMode ? 500 : 1500) : 280;
      holdTimer = window.setTimeout(() => {
        setStep((prev) => {
          if (previewMode) return prev >= maxStep ? 1 : prev + 1;
          return prev >= maxStep ? 0 : prev + 1;
        });
      }, holdMs);
    };

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const prog = Math.min(1, elapsed / durationMs);
      animProgressRef.current = prog;
      setAnimProgress(prog);

      if (effectiveSound) {
        if (
          lessonId === 'sub1_1_7minus3_horiz' ||
          lessonId === 'sub1_1_8minus3_vert' ||
          lessonId === 'sub2_1_43minus15_horiz'
        ) {
          if (step === 0) {
            if (prog >= 0.04) fireOnce('es_s0_boing', 'boing', 0.04);
          } else if (step === 1) {
            if (prog >= 0.06) fireOnce('es_s1_trap', 'thud', 0.06);
            if (prog >= 0.22) fireOnce('es_s1_siren', 'siren', 0.22);
            if (prog >= 0.36) fireOnce('es_s1_bonk', 'bonk', 0.36);
            if (prog >= 0.64) fireOnce('es_s1_sign', 'whoosh', 0.64);
          } else if (step === 2) {
            if (prog >= 0.08) fireOnce('es_s2_jump', 'jump', 0.08);
            if (prog >= 0.36) fireOnce('es_s2_act', 'whoosh', 0.36);
            if (prog >= 0.68) fireOnce('es_s2_pop', 'pop', 0.68);
          } else if (step === 3) {
            if (prog >= 0.08) fireOnce('es_s3_act', 'whoosh', 0.08);
            if (prog >= 0.52) fireOnce('es_s3_ding', 'ding', 0.52);
            if (prog >= 0.78) fireOnce('es_s3_coin', 'coin', 0.78);
          } else if (step === 4) {
            if (prog >= 0.16) fireOnce('es_s4_whoosh', 'whoosh', 0.16);
            if (prog >= 0.42) fireOnce('es_s4_coin', 'coin', 0.42);
            if (prog >= 0.65) fireOnce('es_s4_win', 'fanfare', 0.65);
          }
        } else {
          if (step === 0) {
            if (prog >= 0.04) fireOnce('ea_s0_boing', 'boing', 0.04);
          } else if (step === 1) {
            if (prog >= 0.04) fireOnce('ea_s1_drop', 'whoosh', 0.04);
            if (prog >= 0.22) fireOnce('ea_s1_jump', 'jump', 0.22);
            if (prog >= 0.48) fireOnce('ea_s1_lock', 'thud', 0.48);
            if (prog >= 0.76) fireOnce('ea_s1_pop', 'pop', 0.76);
          } else if (step === 2) {
            if (prog >= 0.12) fireOnce('ea_s2_card', 'whoosh', 0.12);
            if (prog >= 0.28) fireOnce('ea_s2_ding', 'ding', 0.28);
            if (prog >= 0.56) fireOnce('ea_s2_chop', 'chop', 0.56);
            if (prog >= 0.8) fireOnce('ea_s2_pop', 'pop', 0.8);
          } else if (step === 3) {
            if (prog >= 0.08) fireOnce('ea_s3_jump', 'jump', 0.08);
            if (prog >= 0.34) fireOnce('ea_s3_whoosh', 'whoosh', 0.34);
            if (prog >= 0.72) fireOnce('ea_s3_coin', 'coin', 0.72);
          } else if (step === 4) {
            if (prog >= 0.18) fireOnce('ea_s4_whoosh', 'whoosh', 0.18);
            if (prog >= 0.5) fireOnce('ea_s4_coin', 'coin', 0.5);
            if (prog >= 0.74) fireOnce('ea_s4_win', 'fanfare', 0.74);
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

  const p = animProgress;
  const isTrapLesson =
    lessonId === 'sub1_1_7minus3_horiz' ||
    lessonId === 'sub1_1_8minus3_vert' ||
    lessonId === 'sub2_1_43minus15_horiz';

  const isSirenOrFlashActive =
    (isTrapLesson && step === 1 && p >= 0.22 && p < 0.58) ||
    (lessonId === 'add2_1_28plus15_horiz' && step === 2 && p >= 0.22 && p < 0.72);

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
    const total = Math.max(1, stepsMeta.length);
    const scaled = clamp01(val01) * total;
    const targetStep = Math.min(maxStep, Math.floor(scaled));
    const targetProg = targetStep === maxStep && val01 >= 0.999 ? 1 : scaled - targetStep;
    pendingSeekProgressRef.current = targetProg;
    animProgressRef.current = targetProg;
    setAnimProgress(targetProg);
    setStep(targetStep);
  };

  const isChampion = step === 4 && p >= 0.72;
  const showRedSirenNow = isTrapLesson && step === 1 && p >= 0.22 && p < 0.56;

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
              {spec.headerTitle}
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
          aria-label={
            previewMode ? undefined : isPlaying ? '화면 눌러 일시정지' : '화면 눌러 재생'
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
            aria-label={spec.ariaLabel}
          >
            <defs>
              <linearGradient id="ase-34-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="72%" stopColor="#BAE6FD" />
                <stop offset="100%" stopColor="#E0F2FE" />
              </linearGradient>
              <linearGradient id="ase-34-night" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0F172A" />
                <stop offset="100%" stopColor="#1E293B" />
              </linearGradient>
            </defs>

            <rect
              x="0"
              y="0"
              width="360"
              height="480"
              fill={isChampion ? 'url(#ase-34-night)' : 'url(#ase-34-sky)'}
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
              <circle cx="0" cy="0" r="11" fill="none" stroke={isChampion ? GOLD_SUM : '#0369A1'} strokeWidth="4" />
              <line x1="0" y1="11" x2="0" y2="28" stroke={isChampion ? GOLD_SUM : '#0369A1'} strokeWidth="4" />
              <line x1="-10" y1="18" x2="10" y2="14" stroke={isChampion ? GOLD_SUM : '#0369A1'} strokeWidth="4" />
            </g>

            {/* Rolling Green Grass Hills */}
            <path d="M 0 388 Q 100 374 200 385 T 360 378 L 360 480 L 0 480 Z" fill={isChampion ? '#1E293B' : '#4ADE80'} />
            <path d="M 0 404 Q 150 394 360 402 L 360 480 L 0 480 Z" fill={isChampion ? '#0F172A' : '#22C55E'} />

            {/* Place-Value Rail for Vertical Single-Digit Lessons */}
            {spec.isVertical && (
              <g>
                <line
                  x1="196"
                  y1="106"
                  x2="196"
                  y2="424"
                  stroke={isChampion ? 'rgba(250,204,21,0.16)' : 'rgba(255,255,255,0.56)'}
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                <text x="196" y="102" textAnchor="middle" className="font-game" fontSize="12" fill={isChampion ? '#FDE047' : BLUE_1F}>
                  일
                </text>
              </g>
            )}

            {/* Rotating Red Siren */}
            {showRedSirenNow && (() => {
              const spinRad = p * Math.PI * 14;
              const sweepX = Math.sin(spinRad) * 26;
              const sweepUp = -16 - Math.abs(Math.cos(spinRad)) * 18;
              return (
                <g transform="translate(52, 124)">
                  <g opacity={blinkOn ? 0.94 : 0.42}>
                    <polygon points={`0,-6 ${sweepX - 10},${sweepUp} ${sweepX + 10},${sweepUp}`} fill="#EF4444" opacity="0.48" />
                    <polygon points={`0,-6 ${-sweepX - 8},${sweepUp + 4} ${-sweepX + 8},${sweepUp + 4}`} fill="#FCA5A5" opacity="0.35" />
                    <line x1={sweepX * 0.7} y1="-15" x2={sweepX * 1.15} y2={sweepUp - 4} stroke="#EF4444" strokeWidth="2.6" strokeLinecap="round" />
                  </g>
                  <path d="M -13 6 L -11 -12 A 11 11 0 0 1 11 -12 L 13 6 Z" fill={blinkOn ? '#EF4444' : '#B91C1C'} stroke={INK} strokeWidth="2.4" />
                  <ellipse cx={Math.sin(spinRad) * 5} cy="-10" rx="3.2" ry="5.2" fill="#FEF08A" opacity="0.9" />
                  <rect x="-17" y="5" width="34" height="8" rx="2.5" fill="#1E293B" stroke={INK} strokeWidth="2" />
                </g>
              );
            })()}

            {lessonId === 'add1_1_4plus3_horiz' && renderAdd114Plus3Horiz(step, p, isChampion)}
            {lessonId === 'add1_1_5plus3_vert' && renderAdd115Plus3Vert(step, p, isChampion)}
            {lessonId === 'sub1_1_7minus3_horiz' && renderSub117Minus3Horiz(step, p, isChampion, blinkOn)}
            {lessonId === 'sub1_1_8minus3_vert' && renderSub118Minus3Vert(step, p, isChampion, blinkOn)}
            {lessonId === 'add2_1_28plus15_horiz' && renderAdd2128Plus15Horiz(step, p, isChampion, blinkOn)}
            {lessonId === 'sub2_1_43minus15_horiz' && renderSub2143Minus15Horiz(step, p, isChampion, blinkOn)}

            {/* Bottom TIP Bar */}
            <g transform="translate(12, 438)">
              <rect x="0" y="0" width="336" height="32" rx="6" fill="#0F172A" stroke="#334155" strokeWidth="1.6" />
              <text x="168" y="20" textAnchor="middle" className="font-game" fontSize="9.8" fill={GOLD_SUM}>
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
// SHARED PROPS & JOLLAMAN SPRITE
// ============================================================================
function renderGoldenPadlock(x: number, y: number, scale = 1, rotate = 0) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      <path d="M -6 -5 L -6 -11 A 6 6 0 0 1 6 -11 L 6 -5" fill="none" stroke="#B45309" strokeWidth="3.2" strokeLinecap="round" />
      <rect x="-10" y="-5" width="20" height="15" rx="3.5" fill="#FACC15" stroke={INK} strokeWidth="2" />
      <circle cx="0" cy="1.5" r="2.2" fill={INK} />
      <rect x="-1.1" y="2.5" width="2.2" height="4" rx="0.8" fill={INK} />
    </g>
  );
}

function renderPartnerCardProp(standT: number, highlightPairA: number | null, blinkOn: boolean) {
  const groundY = 384;
  const centerX = 56;
  if (standT <= 0.05) {
    return (
      <g transform={`translate(${centerX}, ${groundY})`}>
        <ellipse cx="0" cy="3" rx="34" ry="3" fill="rgba(20, 27, 41, 0.22)" />
        <line x1="-32" y1="0" x2="32" y2="0" stroke={INK} strokeWidth="5.2" strokeLinecap="round" />
        <line x1="-30" y1="0" x2="30" y2="0" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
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
      <rect x={-cardW / 2 + 2} y={-cardH + 2} width={cardW} height={cardH} rx="5" fill={INK} />
      <rect x={-cardW / 2} y={-cardH} width={cardW} height={cardH} rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
      <rect x={-cardW / 2} y={-cardH} width={cardW} height="18" rx="4.5" fill={JOLLA_PURPLE} stroke={INK} strokeWidth="2" />
      <text x="0" y={-cardH + 12.5} textAnchor="middle" className="font-game" fontSize="10.2" fill="#FFFFFF">
        10 짝꿍수
      </text>
      {rows.map((r, idx) => {
        const ry = -cardH + 31.5 + idx * 14.8;
        const isGlow = highlightPairA !== null && r.a === highlightPairA;
        return (
          <g key={r.a}>
            {isGlow && (
              <rect x={-cardW / 2 + 5} y={ry - 10.5} width={cardW - 10} height="13.8" rx="3" fill={blinkOn ? '#FEF08A' : '#FDE047'} stroke="#D97706" strokeWidth="1.8" />
            )}
            <text x="0" y={ry} textAnchor="middle" className="font-mono-num font-bold" fontSize={isGlow ? '12.5' : '11.2'} fill={isGlow ? '#B45309' : '#475569'}>
              {r.a} ↔ {r.b}
            </text>
          </g>
        );
      })}
    </g>
  );
}

function renderSignboard(x: number, y: number, rotate = 0, scale = 1, label = '큰 수는 고정!') {
  const w = Math.max(96, label.length * 11.8 + 22);
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      <line x1="0" y1="0" x2="0" y2="-32" stroke="#92400E" strokeWidth="3.4" strokeLinecap="round" />
      <rect x={-w / 2 + 1.5} y="-62" width={w} height="32" rx="5.5" fill={INK} />
      <rect x={-w / 2 - 1} y="-64" width={w} height="32" rx="5.5" fill="#FEF08A" stroke={INK} strokeWidth="2.2" />
      <text x="-1" y="-42.5" textAnchor="middle" className="font-game" fontSize="13.8" fill={INK}>
        {label}
      </text>
    </g>
  );
}

function renderEarlyJman(opts: {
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
  sweat?: boolean;
  hideLeftArm?: boolean;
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
    sweat = false,
    hideLeftArm = false,
  } = opts;

  const strokeCol = isChampion ? GOLD_SUM : INK;

  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scaleX}, ${scaleY})`}>
      {isChampion && (
        <path d="M -15 22 Q 0 12 15 22 L 22 40 L -22 40 Z" fill="#EF4444" stroke={INK} strokeWidth="2.1" />
      )}
      {!isChampion && (
        <path d="M -13 -5 L -23 -10 M -13 -3 L -22 0" stroke={JOLLA_PURPLE} strokeWidth="2.8" strokeLinecap="round" />
      )}
      <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke={strokeCol} strokeWidth="2.8" />
      <path d="M 0 -14 C -2 -23, 8 -23, 5 -14" fill="none" stroke={strokeCol} strokeWidth="2.4" strokeLinecap="round" />
      {!isChampion && <rect x="-13" y="-6.5" width="26" height="4.2" rx="1" fill={JOLLA_PURPLE} />}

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

      {sweat && (
        <path d="M 16 -6 C 19 -1 19 4 16 4 C 13 4 13 -1 16 -6 Z" fill="#38BDF8" stroke={INK} strokeWidth="1.4" />
      )}

      <line x1="0" y1="14" x2="0" y2="38" stroke={strokeCol} strokeWidth="4" strokeLinecap="round" />

      {pointLeftPose ? (
        <>
          {!hideLeftArm && <line x1="0" y1="21" x2="-20" y2="12" stroke={strokeCol} strokeWidth="3.2" strokeLinecap="round" />}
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
          {renderSignboard(-19, 12, -10, 1.12, signLabel)}
        </>
      ) : carryPadlockPose ? (
        <>
          <line x1="0" y1="21" x2="-18" y2="7" stroke={strokeCol} strokeWidth="3.2" strokeLinecap="round" />
          <line x1="0" y1="21" x2="15" y2="28" stroke={strokeCol} strokeWidth="3.2" strokeLinecap="round" />
        </>
      ) : (
        <>
          {!hideLeftArm && (
            <line x1="0" y1="21" x2={armsUp ? -18 : -15} y2={armsUp ? 2 : 28} stroke={strokeCol} strokeWidth="3.2" strokeLinecap="round" />
          )}
          <line x1="0" y1="21" x2={armsUp ? 18 : 16} y2={armsUp ? 2 : 14} stroke={strokeCol} strokeWidth="3.2" strokeLinecap="round" />
        </>
      )}

      <line x1="0" y1="38" x2="-9" y2="54" stroke={strokeCol} strokeWidth="3.3" strokeLinecap="round" />
      <line x1="0" y1="38" x2="9" y2="54" stroke={strokeCol} strokeWidth="3.3" strokeLinecap="round" />
      <ellipse cx="-10" cy="56" rx="5.5" ry="3" fill={isChampion ? GOLD_SUM : JOLLA_PURPLE} stroke={isChampion ? '#FFFFFF' : INK} strokeWidth="1.2" />
      <ellipse cx="10" cy="56" rx="5.5" ry="3" fill={isChampion ? GOLD_SUM : JOLLA_PURPLE} stroke={isChampion ? '#FFFFFF' : INK} strokeWidth="1.2" />
    </g>
  );
}

// ============================================================================
// 1. 1-1-3-03: 4 + 3 = 7 HORIZONTAL COUNT-ON (1-2-6-04 참조)
// ============================================================================
function renderAdd114Plus3Horiz(step: number, p: number, isChampion: boolean) {
  const X4 = 90;
  const X_PLUS = 136;
  const X3 = 182;
  const X_EQ = 228;
  const X_ANS = 282;
  const EQ_Y = 148;

  let jx = 286;
  let jy = 336;
  let jArmsUp = false;
  let jHoldingSign = false;
  let jCarryPadlock = false;
  let jCarryBlocks = false;
  let lockPos: { x: number; y: number; scale: number; rotate: number } | null = null;
  let droppedSign: { x: number; y: number; rot: number; opacity: number } | null = null;

  if (step === 0) {
    jy = 336 + Math.sin(p * Math.PI * 2) * 1.5;
    jHoldingSign = true;
    lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
  } else if (step === 1) {
    if (p < 0.12) {
      const t = easeOutCubic(p / 0.12);
      droppedSign = { x: lerp(272, 180, t), y: lerp(344, 384, t), rot: lerp(-10, -76, t), opacity: 1 };
      lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
    } else if (p < 0.48) {
      const t = easeInOutCubic((p - 0.12) / 0.36);
      droppedSign = { x: 180, y: 384, rot: -76, opacity: clamp01(1 - (p - 0.26) / 0.16) };
      if (t < 0.35) {
        jx = lerp(286, 232, t / 0.35);
        lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
      } else {
        const up = (t - 0.35) / 0.65;
        jx = lerp(232, X4 - 28, up);
        jy = lerp(336, 130, up) - Math.sin(up * Math.PI) * 20;
        jCarryPadlock = true;
        lockPos = { x: lerp(jx + 10, X4 - 20, up), y: lerp(jy + 2, 112, up), scale: 1, rotate: 0 };
      }
    } else {
      const t = easeInOutCubic(clamp01((p - 0.48) / 0.2));
      jx = lerp(X4 - 28, 182, t);
      jy = lerp(130, 336, t);
      jArmsUp = p >= 0.78;
      lockPos = { x: X4 - 20, y: 112, scale: 1, rotate: 0 };
    }
  } else if (step === 2) {
    lockPos = { x: X4 - 20, y: 112, scale: 0.94, rotate: 0 };
    if (p < 0.25) {
      const t = easeOutCubic(p / 0.25);
      jx = lerp(182, 166, t);
      jy = lerp(336, 236, t);
      jCarryBlocks = true;
    } else if (p < 0.68) {
      const t = easeInOutCubic((p - 0.25) / 0.43);
      jx = lerp(166, 90, t);
      jy = lerp(236, 198, t) - Math.sin(t * Math.PI) * 14;
      jCarryBlocks = true;
    } else {
      const t = easeInOutCubic((p - 0.68) / 0.32);
      jx = lerp(90, 182, t);
      jy = lerp(198, 336, t);
      jArmsUp = t > 0.4;
    }
  } else if (step === 3) {
    lockPos = p < 0.85 ? { x: X4 - 20, y: 112, scale: 0.94, rotate: 0 } : null;
    if (p < 0.45) {
      const t = easeInOutCubic(p / 0.45);
      jx = lerp(182, 110, t);
      jy = lerp(336, 200, t) - Math.sin(t * Math.PI) * 16;
      jCarryBlocks = true;
    } else if (p < 0.82) {
      const t = easeInOutCubic((p - 0.45) / 0.37);
      jx = lerp(110, 130, t);
      jy = lerp(200, 198, t) - Math.sin(t * Math.PI) * 12;
      jCarryBlocks = true;
    } else {
      const t = easeInOutCubic((p - 0.82) / 0.18);
      jx = lerp(130, 286, t);
      jy = lerp(198, 336, t);
      jArmsUp = true;
    }
  } else {
    if (p < 0.35) {
      const t = easeOutCubic(p / 0.35);
      jx = lerp(286, 146, t);
      jy = lerp(336, 214, t) - Math.sin(t * Math.PI) * 14;
      jCarryBlocks = true;
    } else if (p < 0.65) {
      const t = easeInOutCubic((p - 0.35) / 0.3);
      jx = lerp(146, X_ANS, t);
      jy = lerp(214, EQ_Y + 12, t) - Math.sin(t * Math.PI) * 14;
      jCarryBlocks = true;
    } else if (p < 0.78) {
      const t = easeInOutCubic((p - 0.65) / 0.13);
      jx = lerp(X_ANS, 286, t);
      jy = lerp(EQ_Y + 12, 336, t);
      jArmsUp = true;
    } else {
      const jl = Math.sin(((p - 0.78) / 0.22) * Math.PI * 2);
      jx = 286;
      jy = 334 - Math.abs(jl) * 14;
      jArmsUp = true;
    }
  }

  const showBlocks = (step === 1 && p >= 0.74) || step === 2 || step === 3 || (step === 4 && p < 0.45);
  const block0Move = step === 2 ? easeInOutCubic(clamp01((p - 0.25) / 0.43)) : step >= 3 ? 1 : 0;
  const block1Move = step === 3 ? easeInOutCubic(clamp01(p / 0.42)) : step >= 4 ? 1 : 0;
  const block2Move = step === 3 ? easeInOutCubic(clamp01((p - 0.45) / 0.37)) : step >= 4 ? 1 : 0;
  const bPos = [
    { x: lerp(164, 72, block0Move), y: lerp(210, 178, block0Move) },
    { x: lerp(182, 92, block1Move), y: lerp(210, 178, block1Move) },
    { x: lerp(200, 112, block2Move), y: lerp(210, 178, block2Move) },
  ];
  const countBadge =
    step === 2 && p >= 0.62
      ? '5'
      : step === 3 && p >= 0.4 && p < 0.78
      ? '6'
      : (step === 3 && p >= 0.78) || (step === 4 && p < 0.35)
      ? '7'
      : null;
  const ansSettled = step === 4 && p >= 0.65;

  return (
    <g>
      {droppedSign && droppedSign.opacity > 0.02 && (
        <g opacity={droppedSign.opacity}>{renderSignboard(droppedSign.x, droppedSign.y, droppedSign.rot, 0.72)}</g>
      )}
      <text x={X4} y={EQ_Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="44" fill={isChampion ? '#FFFFFF' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
        4
      </text>
      <text x={X_PLUS} y={EQ_Y - 2} textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? '#CBD5E1' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">
        +
      </text>
      <text x={X3} y={EQ_Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="44" fill={isChampion ? '#93C5FD' : BLUE_1F} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
        3
      </text>
      <text x={X_EQ} y={EQ_Y - 2} textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? '#CBD5E1' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">
        =
      </text>

      {!ansSettled ? (
        <rect x={X_ANS - 24} y={EQ_Y - 36} width="48" height="44" rx="8" fill="rgba(255,255,255,0.45)" stroke="#64748B" strokeWidth="2" strokeDasharray="5 4" />
      ) : (
        <text x={X_ANS} y={EQ_Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="44" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
          7
        </text>
      )}

      {showBlocks &&
        bPos.map((bp, i) => (
          <g key={i} transform={`translate(${bp.x}, ${bp.y})`}>
            <rect x="-7" y="-7" width="14" height="14" rx="3" fill="#DBEAFE" stroke={BLUE_1F} strokeWidth="2" />
          </g>
        ))}

      {countBadge && (
        <g transform="translate(110, 224)">
          <rect x="-20" y="-14" width="40" height="26" rx="12" fill="#FEF08A" stroke="#D97706" strokeWidth="2.4" />
          <text x="0" y="5" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill="#B45309">
            {countBadge}
          </text>
        </g>
      )}

      {step === 4 && p >= 0.35 && p < 0.65 && (
        <g transform={`translate(${lerp(146, X_ANS, (p - 0.35) / 0.3)}, ${lerp(210, EQ_Y - 12, (p - 0.35) / 0.3)})`}>
          <circle cx="0" cy="0" r="18" fill="#FEF08A" stroke="#D97706" strokeWidth="2.4" />
          <text x="0" y="7" textAnchor="middle" className="font-mono-num font-bold" fontSize="22" fill="#B45309">
            7
          </text>
        </g>
      )}

      {isChampion && (
        <g>
          {[{ x: 64, y: 112 }, { x: 116, y: 218 }, { x: 310, y: 112 }, { x: 266, y: 224 }].map((sp, i) => (
            <polygon key={i} transform={`translate(${sp.x}, ${sp.y})`} points="0,-10 2.5,-2.5 10,0 2.5,2.5 0,10 -2.5,2.5 -10,0 -2.5,-2.5" fill={GOLD_SUM} />
          ))}
        </g>
      )}

      {renderEarlyJman({
        x: jx,
        y: jy,
        isChampion,
        armsUp: jArmsUp,
        holdingSignPose: jHoldingSign,
        carryPadlockPose: jCarryPadlock,
        carryBlocksPose: jCarryBlocks,
      })}
      {lockPos && renderGoldenPadlock(lockPos.x, lockPos.y, lockPos.scale, lockPos.rotate)}
    </g>
  );
}

// ============================================================================
// 2. 1-1-3-04: 5 + 3 = 8 VERTICAL SINGLE-DIGIT ADDITION (1-2-6-05 참조)
// ============================================================================
function renderAdd115Plus3Vert(step: number, p: number, isChampion: boolean) {
  const X_ONES = 196;
  let jx = 286;
  let jy = 336;
  let jArmsUp = false;
  let jHoldingSign = false;
  let jCarryPadlock = false;
  let jCarryBlocks = false;
  let lockPos: { x: number; y: number; scale: number; rotate: number } | null = null;
  let droppedSign: { x: number; y: number; rot: number; opacity: number } | null = null;

  if (step === 0) {
    jy = 336 + Math.sin(p * Math.PI * 2) * 1.5;
    jHoldingSign = true;
    lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
  } else if (step === 1) {
    if (p < 0.12) {
      const t = easeOutCubic(p / 0.12);
      droppedSign = { x: lerp(272, 180, t), y: lerp(344, 384, t), rot: lerp(-10, -76, t), opacity: 1 };
      lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
    } else if (p < 0.48) {
      const t = easeInOutCubic((p - 0.12) / 0.36);
      droppedSign = { x: 180, y: 384, rot: -76, opacity: clamp01(1 - (p - 0.26) / 0.16) };
      if (t < 0.35) {
        jx = lerp(286, 232, t / 0.35);
        lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
      } else {
        const up = (t - 0.35) / 0.65;
        jx = lerp(232, X_ONES - 40, up);
        jy = lerp(336, 152, up) - Math.sin(up * Math.PI) * 18;
        jCarryPadlock = true;
        lockPos = { x: lerp(jx + 10, X_ONES - 26, up), y: lerp(jy + 2, 134, up), scale: 1, rotate: 0 };
      }
    } else {
      const t = easeInOutCubic(clamp01((p - 0.48) / 0.22));
      jx = lerp(X_ONES - 40, 286, t);
      jy = lerp(152, 336, t);
      jArmsUp = p >= 0.78;
      lockPos = { x: X_ONES - 26, y: 134, scale: 1, rotate: 0 };
    }
  } else if (step === 2) {
    lockPos = { x: X_ONES - 26, y: 134, scale: 0.94, rotate: 0 };
    if (p < 0.52) {
      const t = easeInOutCubic(p / 0.52);
      jx = lerp(286, 260, t);
      jy = lerp(336, 176, t) - Math.sin(t * Math.PI) * 14;
      jCarryBlocks = true;
    } else {
      const t = easeInOutCubic((p - 0.52) / 0.48);
      jx = lerp(260, 286, t);
      jy = lerp(176, 336, t);
      jArmsUp = true;
    }
  } else if (step === 3) {
    jy = 336 - Math.sin(p * Math.PI) * 12;
    jArmsUp = p >= 0.5;
  } else {
    const jl = Math.sin(p * Math.PI * 3);
    jy = 334 - Math.abs(jl) * 14;
    jArmsUp = true;
  }

  const showBlocks = (step === 1 && p >= 0.74) || step === 2 || (step === 3 && p < 0.35);
  const climbT = step === 2 ? easeInOutCubic(clamp01(p / 0.52)) : step >= 3 ? 1 : 0;
  const loopDrawT = step === 2 ? clamp01((p - 0.54) / 0.28) : step === 3 && p < 0.35 ? 1 : 0;
  const showMerged8 = (step === 2 && p >= 0.82) || (step === 3 && p < 0.6);
  const ansSettled = (step === 3 && p >= 0.58) || step === 4;

  return (
    <g>
      {droppedSign && droppedSign.opacity > 0.02 && (
        <g opacity={droppedSign.opacity}>{renderSignboard(droppedSign.x, droppedSign.y, droppedSign.rot, 0.72)}</g>
      )}
      {loopDrawT > 0 && (
        <ellipse cx={X_ONES + 14} cy="151" rx="28" ry="27" fill={loopDrawT >= 0.95 ? 'rgba(16,185,129,0.14)' : 'none'} stroke="#EF4444" strokeWidth="2.8" strokeDasharray={180} strokeDashoffset={180 * (1 - loopDrawT)} strokeLinecap="round" />
      )}
      <text x={X_ONES} y="166" textAnchor="middle" className="font-mono-num font-bold" fontSize="44" fill={isChampion ? '#FFFFFF' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
        5
      </text>
      <text x="128" y="220" textAnchor="middle" className="font-mono-num font-bold" fontSize="30" fill={isChampion ? '#CBD5E1' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">
        +
      </text>
      <text x={X_ONES} y="222" textAnchor="middle" className="font-mono-num font-bold" fontSize="44" fill={isChampion ? '#93C5FD' : BLUE_1F} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
        3
      </text>

      {showBlocks &&
        [0, 1, 2].map((idx) => (
          <g key={idx} transform={`translate(${X_ONES + 34}, ${lerp(188 + idx * 13, 138 + idx * 12, climbT)})`}>
            <rect x="-5" y="-5" width="10" height="10" rx="2" fill="#DBEAFE" stroke={BLUE_1F} strokeWidth="1.8" />
          </g>
        ))}

      {showMerged8 && (
        <g transform="translate(216, 112)">
          <rect x="-18" y="-13" width="36" height="24" rx="11" fill="#FEF08A" stroke="#D97706" strokeWidth="2.2" />
          <text x="0" y="5" textAnchor="middle" className="font-mono-num font-bold" fontSize="16" fill="#B45309">
            8
          </text>
        </g>
      )}

      <line x1="110" y1="236" x2="254" y2="236" stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6.5" strokeLinecap="round" />
      <line x1="110" y1="236" x2="254" y2="236" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="3.5" strokeLinecap="round" />

      {ansSettled && (
        <text x={X_ONES} y="288" textAnchor="middle" className="font-mono-num font-bold" fontSize="46" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
          8
        </text>
      )}

      {isChampion && (
        <g>
          {[{ x: 68, y: 158 }, { x: 102, y: 242 }, { x: 298, y: 146 }, { x: 262, y: 262 }].map((sp, i) => (
            <polygon key={i} transform={`translate(${sp.x}, ${sp.y})`} points="0,-10 2.5,-2.5 10,0 2.5,2.5 0,10 -2.5,2.5 -10,0 -2.5,-2.5" fill={GOLD_SUM} />
          ))}
        </g>
      )}

      {renderEarlyJman({
        x: jx,
        y: jy,
        isChampion,
        armsUp: jArmsUp,
        holdingSignPose: jHoldingSign,
        signLabel: '일의 자리 맞춰!',
        carryPadlockPose: jCarryPadlock,
        carryBlocksPose: jCarryBlocks,
      })}
      {lockPos && renderGoldenPadlock(lockPos.x, lockPos.y, lockPos.scale, lockPos.rotate)}
    </g>
  );
}

// ============================================================================
// 3. 1-1-3-06: 7 - 3 = 4 HORIZONTAL TAKE-AWAY (1-2-6-07 참조)
// ============================================================================
function renderSub117Minus3Horiz(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const X7 = 86;
  const X_MIN = 132;
  const X3 = 178;
  const X_EQ = 224;
  const X_ANS = 278;
  const EQ_Y = 148;

  let jx = 286;
  let jy = 336;
  let jArmsUp = false;
  let jHoldingSign = false;
  let jCarryBlocks = false;
  let jSweat = false;
  let bonkExt = 0;

  if (step === 1) {
    jSweat = p >= 0.08 && p < 0.48;
    if (p >= 0.28 && p < 0.54) {
      const bt = (p - 0.28) / 0.26;
      bonkExt = bt < 0.5 ? easeOutCubic(bt / 0.5) : easeInOutCubic(1 - (bt - 0.5) / 0.5);
    }
    if (p >= 0.62) {
      jHoldingSign = true;
      jy = 336 - Math.sin(clamp01((p - 0.62) / 0.14) * Math.PI) * 10;
    }
  } else if (step === 2) {
    if (p < 0.5) {
      const t = easeInOutCubic(p / 0.5);
      jx = lerp(286, 178, t);
      jy = lerp(336, 232, t) - Math.sin(t * Math.PI) * 14;
      jCarryBlocks = true;
    } else {
      const t = easeInOutCubic((p - 0.5) / 0.5);
      jx = lerp(178, 152, t);
      jy = lerp(232, 232, t) - Math.sin(t * Math.PI) * 10;
      jCarryBlocks = true;
    }
  } else if (step === 3) {
    if (p < 0.48) {
      const t = easeInOutCubic(p / 0.48);
      jx = lerp(152, 128, t);
      jy = lerp(232, 224, t);
      jCarryBlocks = true;
    } else {
      const t = easeInOutCubic((p - 0.48) / 0.52);
      jx = lerp(128, 286, t);
      jy = lerp(224, 336, t);
      jArmsUp = true;
    }
  } else if (step === 4) {
    if (p < 0.35) {
      const t = easeOutCubic(p / 0.35);
      jx = lerp(286, 118, t);
      jy = lerp(336, 240, t) - Math.sin(t * Math.PI) * 14;
      jCarryBlocks = true;
    } else if (p < 0.65) {
      const t = easeInOutCubic((p - 0.35) / 0.3);
      jx = lerp(118, X_ANS, t);
      jy = lerp(240, EQ_Y + 12, t) - Math.sin(t * Math.PI) * 14;
      jCarryBlocks = true;
    } else if (p < 0.78) {
      const t = easeInOutCubic((p - 0.65) / 0.13);
      jx = lerp(X_ANS, 286, t);
      jy = lerp(EQ_Y + 12, 336, t);
      jArmsUp = true;
    } else {
      const jl = Math.sin(((p - 0.78) / 0.22) * Math.PI * 2);
      jx = 286;
      jy = 334 - Math.abs(jl) * 14;
      jArmsUp = true;
    }
  }

  const showWrongTrap = step === 1 && p >= 0.08 && p < 0.56;
  const wrongFlyT = step === 1 && p >= 0.42 ? easeOutCubic((p - 0.42) / 0.14) : 0;
  const showBonkStar = step === 1 && p >= 0.39 && p < 0.51;
  const showBlocks = step === 2 || step === 3 || (step === 4 && p < 0.45);
  const removedCount = step === 2 ? (p >= 0.75 ? 2 : p >= 0.32 ? 1 : 0) : step >= 3 ? 3 : 0;
  const ansSettled = step === 4 && p >= 0.65;

  const sX = jx - 10;
  const sY = jy + 14;
  const bonkEndX = lerp(sX, X_ANS, bonkExt);
  const bonkEndY = lerp(sY, EQ_Y - 12, bonkExt);

  return (
    <g>
      <text x={X7} y={EQ_Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="44" fill={isChampion ? '#FFFFFF' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
        7
      </text>
      <text x={X_MIN} y={EQ_Y - 2} textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? '#CBD5E1' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">
        -
      </text>
      <text x={X3} y={EQ_Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="44" fill={isChampion ? '#93C5FD' : BLUE_1F} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
        3
      </text>
      <text x={X_EQ} y={EQ_Y - 2} textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? '#CBD5E1' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">
        =
      </text>

      {!ansSettled ? (
        <rect x={X_ANS - 24} y={EQ_Y - 36} width="48" height="44" rx="8" fill="rgba(255,255,255,0.45)" stroke="#64748B" strokeWidth="2" strokeDasharray="5 4" />
      ) : (
        <text x={X_ANS} y={EQ_Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="44" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
          4
        </text>
      )}

      {showWrongTrap && (
        <g transform={`translate(${X_ANS - wrongFlyT * 180}, ${EQ_Y - wrongFlyT * 90}) rotate(${-wrongFlyT * 42})`} opacity={1 - wrongFlyT}>
          <rect x="-34" y="-36" width="68" height="44" rx="8" fill={blinkOn ? 'rgba(239,68,68,0.22)' : 'rgba(239,68,68,0.08)'} stroke="#EF4444" strokeWidth="2.4" strokeDasharray="4 3" />
          <text x="0" y="0" textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill="#DC2626" stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">
            10❌
          </text>
        </g>
      )}

      {showBonkStar && (
        <g transform={`translate(${X_ANS}, ${EQ_Y - 14})`}>
          <polygon points="0,-18 6,-6 19,-9 9,1 18,11 5,7 0,18 -6,7 -19,11 -9,1 -18,-9 -6,-6" fill="#FEF08A" stroke="#EF4444" strokeWidth="2.2" />
        </g>
      )}

      {showBlocks &&
        Array.from({ length: 7 }, (_, i) => {
          const isRemoved = i >= 7 - removedCount;
          const bx = 70 + i * 24;
          return (
            <g key={i} transform={`translate(${bx}, 208)`} opacity={isRemoved ? 0.25 : 1}>
              <rect x="-8" y="-8" width="16" height="16" rx="3" fill={isRemoved ? '#FEE2E2' : '#D1FAE5'} stroke={isRemoved ? '#EF4444' : EMERALD} strokeWidth="2" />
              {isRemoved && <line x1="-8" y1="8" x2="8" y2="-8" stroke="#EF4444" strokeWidth="2.4" strokeLinecap="round" />}
            </g>
          );
        })}

      {showBlocks && removedCount > 0 && (
        <g transform="translate(106, 250)">
          <rect x="-22" y="-14" width="44" height="26" rx="12" fill="#FEF08A" stroke="#D97706" strokeWidth="2.4" />
          <text x="0" y="5" textAnchor="middle" className="font-mono-num font-bold" fontSize="16" fill="#B45309">
            {7 - removedCount}
          </text>
        </g>
      )}

      {step === 4 && p >= 0.35 && p < 0.65 && (
        <g transform={`translate(${lerp(118, X_ANS, (p - 0.35) / 0.3)}, ${lerp(240, EQ_Y - 12, (p - 0.35) / 0.3)})`}>
          <circle cx="0" cy="0" r="18" fill="#FEF08A" stroke="#D97706" strokeWidth="2.4" />
          <text x="0" y="7" textAnchor="middle" className="font-mono-num font-bold" fontSize="22" fill="#B45309">
            4
          </text>
        </g>
      )}

      {step === 1 && bonkExt > 0.02 && (
        <g>
          <path d={`M ${sX} ${sY} Q ${lerp(sX, X_ANS, bonkExt) + 20} ${sY - 60} ${bonkEndX} ${bonkEndY}`} fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx={bonkEndX} cy={bonkEndY} r="7" fill="#FDE047" stroke={INK} strokeWidth="2.2" />
        </g>
      )}

      {isChampion && (
        <g>
          {[{ x: 64, y: 112 }, { x: 116, y: 218 }, { x: 310, y: 112 }, { x: 266, y: 224 }].map((sp, i) => (
            <polygon key={i} transform={`translate(${sp.x}, ${sp.y})`} points="0,-10 2.5,-2.5 10,0 2.5,2.5 0,10 -2.5,2.5 -10,0 -2.5,-2.5" fill={GOLD_SUM} />
          ))}
        </g>
      )}

      {renderEarlyJman({
        x: jx,
        y: jy,
        isChampion,
        armsUp: jArmsUp,
        holdingSignPose: jHoldingSign,
        signLabel: '뒤에서 빼!',
        carryBlocksPose: jCarryBlocks,
        sweat: jSweat,
        hideLeftArm: step === 1 && bonkExt > 0.02,
      })}
    </g>
  );
}

// ============================================================================
// 4. 1-1-3-07: 8 - 3 = 5 VERTICAL SINGLE-DIGIT SUBTRACTION (1-2-6-08 참조)
// ============================================================================
function renderSub118Minus3Vert(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const X_ONES = 196;
  let jx = 286;
  let jy = 336;
  let jArmsUp = false;
  let jHoldingSign = false;
  let jCarryPadlock = false;
  let jSweat = false;
  let bonkExt = 0;
  let lockPos: { x: number; y: number; scale: number; rotate: number } | null = null;

  if (step === 1) {
    jSweat = p >= 0.08 && p < 0.48;
    if (p >= 0.28 && p < 0.54) {
      const bt = (p - 0.28) / 0.26;
      bonkExt = bt < 0.5 ? easeOutCubic(bt / 0.5) : easeInOutCubic(1 - (bt - 0.5) / 0.5);
    }
    if (p >= 0.62) {
      jHoldingSign = true;
      jy = 336 - Math.sin(clamp01((p - 0.62) / 0.14) * Math.PI) * 10;
    }
  } else if (step === 2) {
    const t = easeInOutCubic(clamp01(p / 0.45));
    jx = lerp(286, X_ONES - 40, t);
    jy = lerp(336, 152, t) - Math.sin(t * Math.PI) * 16;
    jCarryPadlock = p < 0.45;
    lockPos = p < 0.45 ? { x: lerp(jx + 10, X_ONES - 26, t), y: lerp(jy + 2, 134, t), scale: 1, rotate: 0 } : { x: X_ONES - 26, y: 134, scale: 1, rotate: 0 };
    if (p >= 0.52) {
      const b = clamp01((p - 0.52) / 0.48);
      jx = lerp(X_ONES - 40, 286, b);
      jy = lerp(152, 336, b);
    }
  } else if (step === 3) {
    lockPos = { x: X_ONES - 26, y: 134, scale: 0.94, rotate: 0 };
    jy = 336 - Math.sin(p * Math.PI) * 10;
    jArmsUp = p >= 0.6;
  } else if (step === 4) {
    const jl = Math.sin(p * Math.PI * 3);
    jy = 334 - Math.abs(jl) * 14;
    jArmsUp = true;
  }

  const showWrongTrap = step === 1 && p >= 0.08 && p < 0.56;
  const wrongFlyT = step === 1 && p >= 0.42 ? easeOutCubic((p - 0.42) / 0.14) : 0;
  const showBonkStar = step === 1 && p >= 0.39 && p < 0.51;
  const blueArrowT = step === 2 ? clamp01((p - 0.48) / 0.4) : step >= 3 ? 1 : 0;
  const showBlocks = step === 2 || step === 3;
  const cutCount = step === 3 ? (p >= 0.55 ? 3 : p >= 0.25 ? 2 : 1) : 0;
  const ansSettled = (step === 3 && p >= 0.72) || step === 4;

  const sX = jx - 10;
  const sY = jy + 14;
  const bonkEndX = lerp(sX, X_ONES + 8, bonkExt);
  const bonkEndY = lerp(sY, 272, bonkExt);

  return (
    <g>
      <text x={X_ONES} y="166" textAnchor="middle" className="font-mono-num font-bold" fontSize="44" fill={isChampion ? '#FFFFFF' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
        8
      </text>
      <text x="128" y="220" textAnchor="middle" className="font-mono-num font-bold" fontSize="30" fill={isChampion ? '#CBD5E1' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">
        -
      </text>
      <text x={X_ONES} y="222" textAnchor="middle" className="font-mono-num font-bold" fontSize="44" fill={isChampion ? '#93C5FD' : BLUE_1F} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
        3
      </text>

      {blueArrowT > 0 && (
        <g>
          <path d={`M ${X_ONES + 26} 152 C ${X_ONES + 82} 162, ${X_ONES + 82} 214, ${X_ONES + 26} 218`} fill="none" stroke={BLUE_1F} strokeWidth="3.2" strokeLinecap="round" pathLength={100} strokeDasharray={blueArrowT < 1 ? 100 : undefined} strokeDashoffset={blueArrowT < 1 ? 100 * (1 - blueArrowT) : undefined} />
          {blueArrowT >= 0.9 && (
            <>
              <polygon points={`${X_ONES + 18},218 ${X_ONES + 30},212 ${X_ONES + 29},224`} fill={BLUE_1F} />
              <circle cx={X_ONES + 68} cy="184" r="11" fill="#DBEAFE" stroke={BLUE_1F} strokeWidth="2.2" />
              <text x={X_ONES + 68} y="189" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill="#1D4ED8">-</text>
            </>
          )}
        </g>
      )}

      {showBlocks &&
        Array.from({ length: 8 }, (_, i) => {
          const isCut = i >= 8 - cutCount;
          const bx = 66 + (i % 4) * 18;
          const by = 148 + Math.floor(i / 4) * 20;
          return (
            <g key={i} transform={`translate(${bx}, ${by})`} opacity={isCut ? 0.25 : 1}>
              <rect x="-6.5" y="-6.5" width="13" height="13" rx="2.5" fill={isCut ? '#FEE2E2' : '#D1FAE5'} stroke={isCut ? '#EF4444' : EMERALD} strokeWidth="1.8" />
              {isCut && <line x1="-6" y1="6" x2="6" y2="-6" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />}
            </g>
          );
        })}

      <line x1="110" y1="236" x2="254" y2="236" stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6.5" strokeLinecap="round" />
      <line x1="110" y1="236" x2="254" y2="236" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="3.5" strokeLinecap="round" />

      {showWrongTrap && (
        <g transform={`translate(${X_ONES - wrongFlyT * 180}, ${288 - wrongFlyT * 85}) rotate(${-wrongFlyT * 42})`} opacity={1 - wrongFlyT}>
          <rect x="-34" y="-38" width="68" height="44" rx="8" fill={blinkOn ? 'rgba(239,68,68,0.22)' : 'rgba(239,68,68,0.08)'} stroke="#EF4444" strokeWidth="2.4" strokeDasharray="4 3" />
          <text x="0" y="0" textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill="#DC2626" stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">
            11❌
          </text>
        </g>
      )}

      {showBonkStar && (
        <g transform={`translate(${X_ONES}, 270)`}>
          <polygon points="0,-18 6,-6 19,-9 9,1 18,11 5,7 0,18 -6,7 -19,11 -9,1 -18,-9 -6,-6" fill="#FEF08A" stroke="#EF4444" strokeWidth="2.2" />
        </g>
      )}

      {ansSettled && (
        <text x={X_ONES} y="288" textAnchor="middle" className="font-mono-num font-bold" fontSize="46" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
          5
        </text>
      )}

      {step === 1 && bonkExt > 0.02 && (
        <g>
          <path d={`M ${sX} ${sY} Q ${lerp(sX, X_ONES, bonkExt) + 18} ${sY - 34} ${bonkEndX} ${bonkEndY}`} fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx={bonkEndX} cy={bonkEndY} r="7" fill="#FDE047" stroke={INK} strokeWidth="2.2" />
        </g>
      )}

      {isChampion && (
        <g>
          {[{ x: 68, y: 158 }, { x: 102, y: 242 }, { x: 298, y: 146 }, { x: 262, y: 262 }].map((sp, i) => (
            <polygon key={i} transform={`translate(${sp.x}, ${sp.y})`} points="0,-10 2.5,-2.5 10,0 2.5,2.5 0,10 -2.5,2.5 -10,0 -2.5,-2.5" fill={GOLD_SUM} />
          ))}
        </g>
      )}

      {renderEarlyJman({
        x: jx,
        y: jy,
        isChampion,
        armsUp: jArmsUp,
        holdingSignPose: jHoldingSign,
        signLabel: '위에서 아래 빼!',
        carryPadlockPose: jCarryPadlock,
        sweat: jSweat,
        hideLeftArm: step === 1 && bonkExt > 0.02,
      })}
      {lockPos && renderGoldenPadlock(lockPos.x, lockPos.y, lockPos.scale, lockPos.rotate)}
    </g>
  );
}

// ============================================================================
// 5. 2-1-3-02: 28 + 15 = 43 HORIZONTAL MAKE-10 (1-2-6-04 바이블)
// ============================================================================
function renderAdd2128Plus15Horiz(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const X28 = 84;
  const X_PLUS = 134;
  const X15 = 186;
  const X_EQ = 236;
  const X_ANS = 294;
  const EQ_Y = 148;
  const X_SPLIT_L = 128;
  const X_SPLIT_R = 236;
  const Y_SPLIT_NUM = 216;

  let jx = 286;
  let jy = 336;
  let jArmsUp = false;
  let jPointLeft = false;
  let jHoldingSign = false;
  let jCarryPadlock = false;
  let jCarryBlocks = false;
  let lockPos: { x: number; y: number; scale: number; rotate: number } | null = null;
  let droppedSign: { x: number; y: number; rot: number; opacity: number } | null = null;

  if (step === 0) {
    jy = 336 + Math.sin(p * Math.PI * 2) * 1.5;
    jHoldingSign = true;
    lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
  } else if (step === 1) {
    if (p < 0.12) {
      const t = easeOutCubic(p / 0.12);
      droppedSign = { x: lerp(272, 180, t), y: lerp(344, 384, t), rot: lerp(-10, -76, t), opacity: 1 };
      lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
    } else if (p < 0.5) {
      const t = easeInOutCubic((p - 0.12) / 0.38);
      droppedSign = { x: 180, y: 384, rot: -76, opacity: clamp01(1 - (p - 0.28) / 0.16) };
      if (t < 0.35) {
        jx = lerp(286, 232, t / 0.35);
        lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
      } else {
        const up = (t - 0.35) / 0.65;
        jx = lerp(232, X28 - 28, up);
        jy = lerp(336, 130, up) - Math.sin(up * Math.PI) * 20;
        jCarryPadlock = true;
        lockPos = { x: lerp(jx + 10, X28 - 30, up), y: lerp(jy + 2, 112, up), scale: 1, rotate: 0 };
      }
    } else {
      const t = easeInOutCubic(clamp01((p - 0.5) / 0.22));
      jx = lerp(X28 - 28, 114, t);
      jy = lerp(130, 336, t);
      jArmsUp = p >= 0.78;
      lockPos = { x: X28 - 30, y: 112, scale: 1, rotate: 0 };
    }
  } else if (step === 2) {
    lockPos = { x: X28 - 30, y: 112, scale: 0.94, rotate: 0 };
    if (p < 0.78) {
      jx = 114;
      jy = 336;
      jPointLeft = p >= 0.1 && p < 0.46;
    } else {
      jx = lerp(114, 128, easeInOutCubic((p - 0.78) / 0.22));
      jy = 336;
    }
  } else if (step === 3) {
    lockPos = p < 0.54 ? { x: X28 - 30, y: 112, scale: 0.94, rotate: 0 } : null;
    if (p < 0.16) {
      jx = 128;
      jy = lerp(336, 246, easeOutCubic(p / 0.16));
      jCarryBlocks = true;
    } else if (p < 0.42) {
      const t = easeInOutCubic((p - 0.16) / 0.26);
      jx = lerp(128, 96, t);
      jy = lerp(246, 192, t) - Math.sin(t * Math.PI) * 10;
      jCarryBlocks = true;
    } else if (p < 0.72) {
      jx = lerp(96, 56, easeOutCubic(clamp01((p - 0.42) / 0.16)));
      jy = 192;
      jArmsUp = p >= 0.5;
    } else {
      const t = easeInOutCubic((p - 0.72) / 0.28);
      jx = lerp(56, 286, t);
      jy = lerp(192, 336, t);
      jArmsUp = t > 0.5;
    }
  } else {
    if (p < 0.3) {
      jx = 286;
      jy = 336;
    } else if (p < 0.52) {
      const t = easeInOutCubic((p - 0.3) / 0.22);
      jx = lerp(286, X_ANS, t);
      jy = lerp(336, EQ_Y + 6, t) - Math.sin(t * Math.PI) * 16;
      jCarryBlocks = true;
    } else if (p < 0.78) {
      const t = easeInOutCubic((p - 0.52) / 0.26);
      jx = lerp(X_ANS, X_SPLIT_R, clamp01(t * 2)) * (t < 0.5 ? 1 : 0) + lerp(X_SPLIT_R, X_ANS, clamp01((t - 0.5) * 2)) * (t >= 0.5 ? 1 : 0);
      jy = t < 0.5 ? lerp(EQ_Y + 6, Y_SPLIT_NUM + 16, t * 2) : lerp(Y_SPLIT_NUM + 16, EQ_Y + 12, (t - 0.5) * 2);
      jCarryBlocks = true;
    } else if (p < 0.86) {
      const t = easeInOutCubic((p - 0.78) / 0.08);
      jx = lerp(X_ANS, 286, t);
      jy = lerp(EQ_Y + 12, 336, t);
      jArmsUp = true;
    } else {
      const jl = Math.sin(((p - 0.86) / 0.14) * Math.PI * 2);
      jx = 286;
      jy = 334 - Math.abs(jl) * 14;
      jArmsUp = true;
    }
  }

  const cardStandT = step === 2 ? easeOutCubic(clamp01((p - 0.08) / 0.14)) : 0;
  const splitDrawT = step === 2 ? clamp01((p - 0.44) / 0.24) : step >= 3 ? 1 : 0;
  const showSplitDigits = (step === 2 && p >= 0.72) || step >= 3;
  const groupLoopT = step === 3 ? clamp01((p - 0.42) / 0.14) : step === 4 && p < 0.18 ? 1 : 0;
  const showThirtyBadge = (step === 3 && p >= 0.56) || (step === 4 && p < 0.78);
  const ansSettled = step === 4 && p >= 0.78;

  return (
    <g>
      {step <= 2 && renderPartnerCardProp(cardStandT, step === 2 && p >= 0.22 ? 2 : null, blinkOn)}
      {droppedSign && droppedSign.opacity > 0.02 && (
        <g opacity={droppedSign.opacity}>{renderSignboard(droppedSign.x, droppedSign.y, droppedSign.rot, 0.72)}</g>
      )}
      {groupLoopT > 0 && (
        <ellipse cx={X28} cy="151" rx="34" ry="38" fill={groupLoopT >= 0.92 ? 'rgba(16,185,129,0.13)' : 'none'} stroke="#EF4444" strokeWidth="2.6" strokeDasharray={240} strokeDashoffset={240 * (1 - groupLoopT)} strokeLinecap="round" />
      )}
      <text x={X28} y={EQ_Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={isChampion ? '#FFFFFF' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
        28
      </text>
      <text x={X_PLUS} y={EQ_Y - 2} textAnchor="middle" className="font-mono-num font-bold" fontSize="30" fill={isChampion ? '#CBD5E1' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">
        +
      </text>
      <text x={X15} y={EQ_Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={isChampion ? '#93C5FD' : BLUE_1F} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
        15
      </text>
      <text x={X_EQ} y={EQ_Y - 2} textAnchor="middle" className="font-mono-num font-bold" fontSize="30" fill={isChampion ? '#CBD5E1' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">
        =
      </text>

      {!ansSettled ? (
        <rect x={X_ANS - 28} y={EQ_Y - 36} width="56" height="44" rx="8" fill="rgba(255,255,255,0.45)" stroke="#64748B" strokeWidth="2" strokeDasharray="5 4" />
      ) : (
        <text x={X_ANS} y={EQ_Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
          43
        </text>
      )}

      {splitDrawT > 0 && (
        <g>
          <line x1={X15 - 6} y1={EQ_Y + 8} x2={lerp(X15 - 6, X_SPLIT_L + 4, splitDrawT)} y2={lerp(EQ_Y + 8, Y_SPLIT_NUM - 24, splitDrawT)} stroke="#DC2626" strokeWidth="3" strokeLinecap="round" />
          <line x1={X15 + 6} y1={EQ_Y + 8} x2={lerp(X15 + 6, X_SPLIT_R - 4, splitDrawT)} y2={lerp(EQ_Y + 8, Y_SPLIT_NUM - 24, splitDrawT)} stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
        </g>
      )}

      {showSplitDigits && (
        <g>
          {step === 2 && (
            <text x={X_SPLIT_L} y={Y_SPLIT_NUM} textAnchor="middle" className="font-mono-num font-bold" fontSize="22" fill="#DC2626" stroke="#FFFFFF" strokeWidth="4" paintOrder="stroke">
              2
            </text>
          )}
          {step === 3 && p < 0.42 && (
            <text x={lerp(X_SPLIT_L, X28, clamp01((p - 0.16) / 0.26))} y={lerp(Y_SPLIT_NUM, 174, clamp01((p - 0.16) / 0.26))} textAnchor="middle" className="font-mono-num font-bold" fontSize="22" fill="#DC2626" stroke="#FFFFFF" strokeWidth="4" paintOrder="stroke">
              2
            </text>
          )}
          {!(step === 4 && p >= 0.78) && (
            <text
              x={step === 4 && p >= 0.64 ? lerp(X_SPLIT_R, X_ANS, (p - 0.64) / 0.14) : X_SPLIT_R}
              y={step === 4 && p >= 0.64 ? lerp(Y_SPLIT_NUM, EQ_Y, (p - 0.64) / 0.14) : Y_SPLIT_NUM}
              textAnchor="middle"
              className="font-mono-num font-bold"
              fontSize="22"
              fill={step === 4 ? '#B45309' : BLUE_1F}
              stroke="#FFFFFF"
              strokeWidth="4"
              paintOrder="stroke"
            >
              13
            </text>
          )}
        </g>
      )}

      {showThirtyBadge && (
        <g transform={`translate(${step === 4 && p >= 0.36 ? lerp(X28, X_ANS, clamp01((p - 0.36) / 0.16)) : X28}, ${step === 4 && p >= 0.36 ? lerp(212, EQ_Y - 12, clamp01((p - 0.36) / 0.16)) : 212})`}>
          <rect x="-22" y="-14" width="44" height="26" rx="12" fill="#FDE047" stroke="#B45309" strokeWidth="2.4" />
          <text x="0" y="5" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill="#92400E">
            30
          </text>
        </g>
      )}

      {isChampion && (
        <g>
          {[{ x: 64, y: 112 }, { x: 116, y: 218 }, { x: 310, y: 112 }, { x: 266, y: 224 }].map((sp, i) => (
            <polygon key={i} transform={`translate(${sp.x}, ${sp.y})`} points="0,-10 2.5,-2.5 10,0 2.5,2.5 0,10 -2.5,2.5 -10,0 -2.5,-2.5" fill={GOLD_SUM} />
          ))}
        </g>
      )}

      {renderEarlyJman({
        x: jx,
        y: jy,
        isChampion,
        armsUp: jArmsUp,
        pointLeftPose: jPointLeft,
        holdingSignPose: jHoldingSign,
        carryPadlockPose: jCarryPadlock,
        carryBlocksPose: jCarryBlocks,
      })}
      {lockPos && renderGoldenPadlock(lockPos.x, lockPos.y, lockPos.scale, lockPos.rotate)}
    </g>
  );
}

// ============================================================================
// 6. 2-1-3-06: 43 - 15 = 28 HORIZONTAL SPLIT SUBTRACTION (1-2-6-07 바이블)
// ============================================================================
function renderSub2143Minus15Horiz(step: number, p: number, isChampion: boolean, blinkOn: boolean) {
  const X43 = 82;
  const X_MIN = 132;
  const X15 = 182;
  const X_EQ = 232;
  const X_ANS = 290;
  const EQ_Y = 148;

  let jx = 286;
  let jy = 336;
  let jArmsUp = false;
  let jCarryBlocks = false;
  let jSweat = false;
  let bonkExt = 0;

  if (step === 1) {
    jSweat = p >= 0.08 && p < 0.48;
    if (p >= 0.28 && p < 0.54) {
      const bt = (p - 0.28) / 0.26;
      bonkExt = bt < 0.5 ? easeOutCubic(bt / 0.5) : easeInOutCubic(1 - (bt - 0.5) / 0.5);
    }
    jArmsUp = p >= 0.62;
  } else if (step === 2) {
    if (p < 0.22) {
      jx = lerp(286, 134, easeOutCubic(p / 0.22));
      jy = lerp(336, 232, easeOutCubic(p / 0.22));
      jCarryBlocks = true;
    } else if (p < 0.65) {
      const t = easeInOutCubic((p - 0.22) / 0.43);
      jx = lerp(134, X43, t);
      jy = lerp(232, 198, t) - Math.sin(t * Math.PI) * 14;
      jCarryBlocks = true;
    } else {
      jx = lerp(X43, 224, easeInOutCubic((p - 0.65) / 0.35));
      jy = lerp(198, 250, easeInOutCubic((p - 0.65) / 0.35));
      jArmsUp = p >= 0.82;
    }
  } else if (step === 3) {
    if (p < 0.48) {
      const t = easeInOutCubic(p / 0.48);
      jx = lerp(224, X43, t);
      jy = lerp(250, 210, t) - Math.sin(t * Math.PI) * 14;
      jCarryBlocks = true;
    } else if (p < 0.85) {
      const t = easeInOutCubic((p - 0.48) / 0.37);
      jx = lerp(X43, 180, clamp01(t * 2)) * (t < 0.5 ? 1 : 0) + lerp(180, X43, clamp01((t - 0.5) * 2)) * (t >= 0.5 ? 1 : 0);
      jy = 216;
      jCarryBlocks = true;
    } else {
      jx = lerp(X43, 286, easeInOutCubic((p - 0.85) / 0.15));
      jy = lerp(216, 336, easeInOutCubic((p - 0.85) / 0.15));
      jArmsUp = true;
    }
  } else if (step === 4) {
    if (p < 0.32) {
      jx = lerp(286, X43, easeOutCubic(p / 0.32));
      jy = lerp(336, 224, easeOutCubic(p / 0.32));
      jCarryBlocks = true;
    } else if (p < 0.65) {
      const t = easeInOutCubic((p - 0.32) / 0.33);
      jx = lerp(X43, X_ANS, t);
      jy = lerp(224, EQ_Y + 12, t) - Math.sin(t * Math.PI) * 14;
      jCarryBlocks = true;
    } else if (p < 0.78) {
      const t = easeInOutCubic((p - 0.65) / 0.13);
      jx = lerp(X_ANS, 286, t);
      jy = lerp(EQ_Y + 12, 336, t);
      jArmsUp = true;
    } else {
      const jl = Math.sin(((p - 0.78) / 0.22) * Math.PI * 2);
      jx = 286;
      jy = 334 - Math.abs(jl) * 14;
      jArmsUp = true;
    }
  }

  const showWrongTrap = step === 1 && p >= 0.08 && p < 0.56;
  const wrongFlyT = step === 1 && p >= 0.42 ? easeOutCubic((p - 0.42) / 0.14) : 0;
  const showBonkStar = step === 1 && p >= 0.39 && p < 0.51;
  const split1Draw = step === 1 ? clamp01((p - 0.6) / 0.28) : step >= 2 ? 1 : 0;
  const split2Draw = step === 3 ? clamp01(p / 0.24) : step >= 4 ? 1 : 0;
  const show33 = (step === 2 && p >= 0.62) || (step === 3 && p < 0.45);
  const show30 = step === 3 && p >= 0.45 && p < 0.78;
  const show28Mid = (step === 3 && p >= 0.78) || (step === 4 && p < 0.65);
  const ansSettled = step === 4 && p >= 0.65;

  const sX = jx - 10;
  const sY = jy + 14;
  const bonkEndX = lerp(sX, X_ANS, bonkExt);
  const bonkEndY = lerp(sY, EQ_Y - 12, bonkExt);

  return (
    <g>
      <text x={X43} y={EQ_Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={isChampion ? '#FFFFFF' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
        43
      </text>
      <text x={X_MIN} y={EQ_Y - 2} textAnchor="middle" className="font-mono-num font-bold" fontSize="30" fill={isChampion ? '#CBD5E1' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">
        -
      </text>
      <text x={X15} y={EQ_Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={isChampion ? '#93C5FD' : BLUE_1F} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
        15
      </text>
      <text x={X_EQ} y={EQ_Y - 2} textAnchor="middle" className="font-mono-num font-bold" fontSize="30" fill={isChampion ? '#CBD5E1' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">
        =
      </text>

      {!ansSettled ? (
        <rect x={X_ANS - 28} y={EQ_Y - 36} width="56" height="44" rx="8" fill="rgba(255,255,255,0.45)" stroke="#64748B" strokeWidth="2" strokeDasharray="5 4" />
      ) : (
        <text x={X_ANS} y={EQ_Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
          28
        </text>
      )}

      {showWrongTrap && (
        <g transform={`translate(${X_ANS - wrongFlyT * 180}, ${EQ_Y - wrongFlyT * 90}) rotate(${-wrongFlyT * 42})`} opacity={1 - wrongFlyT}>
          <rect x="-34" y="-36" width="68" height="44" rx="8" fill={blinkOn ? 'rgba(239,68,68,0.22)' : 'rgba(239,68,68,0.08)'} stroke="#EF4444" strokeWidth="2.4" strokeDasharray="4 3" />
          <text x="0" y="0" textAnchor="middle" className="font-mono-num font-bold" fontSize="30" fill="#DC2626" stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">
            32❌
          </text>
        </g>
      )}

      {showBonkStar && (
        <g transform={`translate(${X_ANS}, ${EQ_Y - 14})`}>
          <polygon points="0,-18 6,-6 19,-9 9,1 18,11 5,7 0,18 -6,7 -19,11 -9,1 -18,-9 -6,-6" fill="#FEF08A" stroke="#EF4444" strokeWidth="2.2" />
        </g>
      )}

      {split1Draw > 0 && (
        <g>
          <line x1={X15 - 6} y1={EQ_Y + 8} x2={lerp(X15 - 6, 134, split1Draw)} y2={lerp(EQ_Y + 8, 192, split1Draw)} stroke="#DC2626" strokeWidth="3" strokeLinecap="round" />
          <line x1={X15 + 6} y1={EQ_Y + 8} x2={lerp(X15 + 6, 224, split1Draw)} y2={lerp(EQ_Y + 8, 192, split1Draw)} stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
          {split1Draw >= 0.85 && (
            <>
              <text x="134" y="216" textAnchor="middle" className="font-mono-num font-bold" fontSize="21" fill="#DC2626" stroke="#FFFFFF" strokeWidth="4" paintOrder="stroke">10</text>
              <text x="224" y="216" textAnchor="middle" className="font-mono-num font-bold" fontSize="21" fill={BLUE_1F} stroke="#FFFFFF" strokeWidth="4" paintOrder="stroke">5</text>
            </>
          )}
        </g>
      )}

      {split2Draw > 0 && (
        <g>
          <line x1="220" y1="222" x2={lerp(220, 186, split2Draw)} y2={lerp(222, 250, split2Draw)} stroke="#DC2626" strokeWidth="2.6" strokeLinecap="round" />
          <line x1="228" y1="222" x2={lerp(228, 256, split2Draw)} y2={lerp(222, 250, split2Draw)} stroke="#64748B" strokeWidth="2.6" strokeLinecap="round" />
          {split2Draw >= 0.85 && (
            <>
              <text x="184" y="272" textAnchor="middle" className="font-mono-num font-bold" fontSize="19" fill="#DC2626" stroke="#FFFFFF" strokeWidth="3.5" paintOrder="stroke">3</text>
              <text x="256" y="272" textAnchor="middle" className="font-mono-num font-bold" fontSize="19" fill={BLUE_1F} stroke="#FFFFFF" strokeWidth="3.5" paintOrder="stroke">2</text>
            </>
          )}
        </g>
      )}

      {show33 && (
        <g transform={`translate(${X43}, 210)`}>
          <rect x="-24" y="-14" width="48" height="26" rx="11" fill="#DBEAFE" stroke={BLUE_1F} strokeWidth="2.2" />
          <text x="0" y="5" textAnchor="middle" className="font-mono-num font-bold" fontSize="16" fill="#1D4ED8">33</text>
        </g>
      )}

      {show30 && (
        <g transform={`translate(${X43}, 210)`}>
          <rect x="-24" y="-14" width="48" height="26" rx="11" fill="#FEF08A" stroke="#D97706" strokeWidth="2.2" />
          <text x="0" y="5" textAnchor="middle" className="font-mono-num font-bold" fontSize="16" fill="#B45309">30</text>
        </g>
      )}

      {show28Mid && (
        <g transform={`translate(${step === 4 && p >= 0.32 ? lerp(X43, X_ANS, clamp01((p - 0.32) / 0.33)) : X43}, ${step === 4 && p >= 0.32 ? lerp(210, EQ_Y - 12, clamp01((p - 0.32) / 0.33)) : 210})`}>
          <rect x="-24" y="-14" width="48" height="26" rx="11" fill="#D1FAE5" stroke={EMERALD} strokeWidth="2.2" />
          <text x="0" y="5" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill="#065F46">28</text>
        </g>
      )}

      {step === 1 && bonkExt > 0.02 && (
        <g>
          <path d={`M ${sX} ${sY} Q ${lerp(sX, X_ANS, bonkExt) + 20} ${sY - 60} ${bonkEndX} ${bonkEndY}`} fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx={bonkEndX} cy={bonkEndY} r="7" fill="#FDE047" stroke={INK} strokeWidth="2.2" />
        </g>
      )}

      {isChampion && (
        <g>
          {[{ x: 64, y: 112 }, { x: 116, y: 218 }, { x: 310, y: 112 }, { x: 266, y: 224 }].map((sp, i) => (
            <polygon key={i} transform={`translate(${sp.x}, ${sp.y})`} points="0,-10 2.5,-2.5 10,0 2.5,2.5 0,10 -2.5,2.5 -10,0 -2.5,-2.5" fill={GOLD_SUM} />
          ))}
        </g>
      )}

      {renderEarlyJman({
        x: jx,
        y: jy,
        isChampion,
        armsUp: jArmsUp,
        carryBlocksPose: jCarryBlocks,
        sweat: jSweat,
        hideLeftArm: step === 1 && bonkExt > 0.02,
      })}
    </g>
  );
}
