import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Gauge,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { cartoonAudio } from '../utils/cartoonAudioEngine';
import {
  analyzeMulBible,
  clampMulOperands,
  MUL_BIBLE_PRESETS,
  MulBibleStepNum,
  splitDigitsRightAligned,
} from '../utils/mulBibleEngine';
import { ShortsCompactControlBar } from './ShortsCompactControlBar';

interface MulBibleJollamanStudioProps {
  initialNumA?: number;
  initialNumB?: number;
  lockedLessonTitle?: string;
  onClose: () => void;
  closeLabel?: string;
  isModal?: boolean;
}

interface StepMeta {
  step: MulBibleStepNum;
  shortTitle: string;
  tipBar: string;
}

const INK = '#141B29';
const BLUE_1F = '#2563EB';
const RED_2F = '#DC2626';
const GOLD_SUM = '#FACC15';
const GOLD_DARK = '#B45309';

// 4-column grid: [천, 백, 십, 일] with 62px pitch and generous left operator margin (x=36)
const COL_X = [90, 152, 214, 276] as const;
const COL_STEP = 62;

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * clamp01(t);
const easeOutCubic = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
const easeInOutCubic = (t: number) => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};

export const MulBibleJollamanStudio: React.FC<MulBibleJollamanStudioProps> = ({
  initialNumA = 98,
  initialNumB = 67,
  lockedLessonTitle,
  onClose,
  closeLabel = '목록',
  isModal = false,
}) => {
  const [numA, setNumA] = useState<number>(() => clampMulOperands(initialNumA, initialNumB).a);
  const [numB, setNumB] = useState<number>(() => clampMulOperands(initialNumA, initialNumB).b);
  const [step, setStep] = useState<MulBibleStepNum>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [slowMode, setSlowMode] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [blinkOn, setBlinkOn] = useState<boolean>(true);
  const [animProgress, setAnimProgress] = useState<number>(0);

  const animAudioCueRef = useRef<Set<string>>(new Set());
  const animProgressRef = useRef<number>(0);
  const pendingSeekProgressRef = useRef<number | null>(null);
  const lastAnimStepKeyRef = useRef<string>('');

  const math = useMemo(() => analyzeMulBible(numA, numB), [numA, numB]);

  useEffect(() => {
    const clamped = clampMulOperands(initialNumA, initialNumB);
    pendingSeekProgressRef.current = 0;
    animProgressRef.current = 0;
    lastAnimStepKeyRef.current = '';
    setNumA(clamped.a);
    setNumB(clamped.b);
    setStep(0);
    setAnimProgress(0);
    setIsPlaying(true);
  }, [initialNumA, initialNumB]);

  // Keep current step valid when switching between 2-digit and 1-digit multiplier presets (e.g. 27x4)
  useEffect(() => {
    if (!math.activeSteps.includes(step)) {
      setStep(0);
    }
  }, [math.activeSteps, step]);

  const stepsMeta = useMemo<StepMeta[]>(() => {
    const isOneFloor = !math.mechanics.hasFloor2;
    const all: StepMeta[] = [
      {
        step: 0,
        shortTitle: '문제 대기',
        tipBar: isOneFloor
          ? `0단계 · ${math.numA} × ${math.numB} 시작 전! ${math.b0} 아래 제이맨 대기!`
          : `0단계 · ${math.numA} × ${math.numB} 시작 전! 파란 ${math.b0} 아래 제이맨 대기!`,
      },
      {
        step: 1,
        shortTitle: isOneFloor ? `일 ${math.a0}×${math.b0}` : `1층 ${math.a0}×${math.b0}`,
        tipBar: isOneFloor
          ? math.carry1 > 0
            ? `1단계 · ${math.a0}×${math.b0}=${math.prod1Ones}! 올림 ${math.carry1} 위로 쏙, ${math.ones1} 아래로 쑥!`
            : `1단계 · ${math.a0}×${math.b0}=${math.prod1Ones}! ${math.ones1}이 일의 자리 아래로 쑥!`
          : math.carry1 > 0
          ? `1단계(파랑) · ${math.a0}×${math.b0}=${math.prod1Ones}! 올림 ${math.carry1} 위로 쏙, ${math.ones1} 아래로 쑥!`
          : `1단계(파랑) · ${math.a0}×${math.b0}=${math.prod1Ones}! ${math.ones1}이 아래로 쑥!`,
      },
      {
        step: 2,
        shortTitle: isOneFloor ? `십 ${math.b0}×${math.a1}` : `사선 ${math.b0}×${math.a1}`,
        tipBar: isOneFloor
          ? `2단계 · ${math.b0}×${math.a1}=${math.rawTensProd}! ${
              math.rawTensProd >= 10 ? '백·십 자리 맞춰' : '십의 자리에 맞춰'
            } 아래로 쿵!!`
          : `2단계(파랑) · ${math.b0}×${math.a1}=${math.rawTensProd}! 두 자리도 자리 맞춰 아래로 쿵!!`,
      },
      {
        step: 3,
        shortTitle: isOneFloor ? (math.carry1 > 0 ? '꿀밤→완성!' : '완성!') : '꿀밤→사용✓',
        tipBar: isOneFloor
          ? math.carry1 > 0
            ? `3단계 · 꿀밤! 올림 ${math.carry1} 합쳐 ${math.floor1} 완성 → 올림 ${math.carry1} 사용 완료 /!`
            : `3단계 · ${math.numA} × ${math.numB} = ${math.floor1} 세로셈 완성!`
          : math.carry1 > 0
          ? `3단계(파랑) · 꿀밤! 올림 ${math.carry1} 합쳐 ${math.floor1} 완성 → 올림 ${math.carry1} 사용 완료 /!`
          : `3단계(파랑) · 파란 1층 ${math.floor1} 완성!`,
      },
      {
        step: 4,
        shortTitle: '2층 실수!',
        tipBar: `4단계(빨강) · 앗! ${math.a0}×${math.b1}=${math.prod2Ones}을 올림도 0도 없이 그냥 써버렸다!`,
      },
      {
        step: 5,
        shortTitle: '경광등·0쿵!',
        tipBar: `5단계(경보) · 빨간 0 벽돌 추락!! 잘못 쓴 ${math.prod2Ones} 산산조각!`,
      },
      {
        step: 6,
        shortTitle: `바른 ${math.a0}×${math.b1}`,
        tipBar:
          math.carry2 > 0
            ? `6단계(빨강) · ${math.a0}×${math.b1}=${math.prod2Ones}! 백의 올림 ${math.carry2} 위로, ${math.ones2}는 0 옆으로!`
            : `6단계(빨강) · ${math.prod2Ones}을 0 벽돌 왼쪽 바른 자리에 착지!`,
      },
      {
        step: 7,
        shortTitle: `위로 ${math.b1}×${math.a1}`,
        tipBar:
          math.carry2 > 0
            ? `7단계(빨강) · ${math.rawTens2}+올림 ${math.carry2}=${math.floor2TensWithCarry} → ${math.floor2Full} 완성 · 사용 완료 /!`
            : `7단계(빨강) · 빨간 2층 ${math.floor2Full} 완성!`,
      },
      {
        step: 8,
        shortTitle: '×→+ 변신!',
        tipBar: `8단계(금빛) · 위 × 기호가 45° 돌아 + 로 내려오며 금빛 테두리 반짝!`,
      },
      {
        step: 9,
        shortTitle: '금빛 합체!',
        tipBar: math.mechanics.hasAddCarry
          ? `9단계(금빛) · 오른쪽부터 더하며 금빛 받아올림까지 합체 → 정답 ${math.total}!`
          : `9단계(금빛) · 일의 자리부터 왼쪽으로 행진하며 더하기 → 정답 ${math.total}!`,
      },
    ];
    return all.filter((m) => math.activeSteps.includes(m.step));
  }, [math]);

  const activeMeta = useMemo(
    () => stepsMeta.find((m) => m.step === step) ?? stepsMeta[0],
    [stepsMeta, step]
  );

  const digitsRawTens = useMemo(() => String(math.rawTensProd).split(''), [math.rawTensProd]);
  const digitsRawTens2 = useMemo(() => String(math.rawTens2).split(''), [math.rawTens2]);

  // Unlock Web Audio on interaction
  useEffect(() => {
    if (!soundEnabled) return;
    const unlockHandler = () => cartoonAudio.unlock();
    window.addEventListener('pointerdown', unlockHandler, { once: true, passive: true });
    window.addEventListener('keydown', unlockHandler, { once: true, passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlockHandler);
      window.removeEventListener('keydown', unlockHandler);
    };
  }, [soundEnabled]);

  // Unified continuous rAF + auto-advance loop supporting true pause/resume & full-video scrubbing
  useEffect(() => {
    const animKey = `${math.numA}:${math.numB}:${step}`;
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

    if (!isPlaying) return;

    const baseMs =
      step === 0
        ? 1400
        : step === 3
        ? 3000
        : step === 8
        ? 2800
        : step === 7
        ? 4000
        : step === 9
        ? math.mechanics.hasAddCarry
          ? 4800
          : 4000
        : step === 5
        ? 3600
        : 3400;
    const durationMs = slowMode ? baseMs * 1.8 : baseMs;
    const isFinalStep =
      step === math.activeSteps[math.activeSteps.length - 1];
    const holdMs =
      step === 0
        ? 200
        : isFinalStep
        ? slowMode
          ? 1600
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
        setStep((prev) => {
          const idx = math.activeSteps.indexOf(prev);
          if (idx === -1 || idx === math.activeSteps.length - 1) return math.activeSteps[0];
          return math.activeSteps[idx + 1];
        });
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

      if (soundEnabled) {
        if (step === 0) {
          if (prog >= 0.02) fireOnce('b_s0_boing', 'boing', 0.02);
        } else if (step === 1) {
          if (prog >= 0.02) fireOnce('b_s1_jump', 'jump', 0.02);
          if (prog >= 0.16) fireOnce('b_s1_hit4', 'bonk', 0.16);
          if (prog >= 0.3) fireOnce('b_s1_hit7', 'pop', 0.3);
          if (prog >= 0.56) fireOnce('b_s1_fly', 'whoosh', 0.56);
          if (prog >= 0.86) fireOnce('b_s1_land', 'ding', 0.86);
        } else if (step === 2) {
          if (prog >= 0.02) fireOnce('b_s2_jump', 'jump', 0.02);
          if (prog >= 0.18) fireOnce('b_s2_hit4', 'bonk', 0.18);
          if (prog >= 0.33) fireOnce('b_s2_hit2', 'pop', 0.33);
          if (prog >= 0.86) fireOnce('b_s2_kung', 'thud', 0.86);
        } else if (step === 3) {
          if (math.carry1 > 0) {
            if (prog >= 0.02) fireOnce('b_s3_reach', 'whoosh', 0.02);
            if (prog >= 0.04) fireOnce('b_s3_siren', 'siren', 0.04);
            if (prog >= 0.07) fireOnce('b_s3_bonk', 'bonk', 0.07);
            if (prog >= 0.22) fireOnce('b_s3_fetch', 'whoosh', 0.22);
            if (prog >= 0.48) fireOnce('b_s3_morph', 'ding', 0.48);
          } else {
            if (prog >= 0.2) fireOnce('b_s3_clean', 'ding', 0.2);
          }
          if (!math.mechanics.hasFloor2 && prog >= 0.72) {
            fireOnce('b_s3_fanfare', 'fanfare', 0.72);
          }
        } else if (step === 4) {
          if (prog >= 0.02) fireOnce('b_s4_jump', 'jump', 0.02);
          if (prog >= 0.17) fireOnce('b_s4_hit3', 'bonk', 0.17);
          if (prog >= 0.33) fireOnce('b_s4_pop', 'pop', 0.33);
          if (prog >= 0.85) fireOnce('b_s4_oops', 'boing', 0.85);
        } else if (step === 5) {
          if (prog >= 0.02) fireOnce('b_s5_siren', 'siren', 0.02);
          if (prog >= 0.37) fireOnce('b_s5_thud', 'thud', 0.37);
          if (prog >= 0.41) fireOnce('b_s5_shatter', 'shatter', 0.41);
        } else if (step === 6) {
          if (prog >= 0.02) fireOnce('b_s6_jump', 'jump', 0.02);
          if (prog >= 0.17) fireOnce('b_s6_hit3', 'bonk', 0.17);
          if (prog >= 0.33) fireOnce('b_s6_pop', 'pop', 0.33);
          if (prog >= 0.56) fireOnce('b_s6_arc', 'whoosh', 0.56);
          if (prog >= 0.85) fireOnce('b_s6_land', 'ding', 0.85);
        } else if (step === 7) {
          if (prog >= 0.1) fireOnce('b_s7_jump', 'jump', 0.1);
          if (prog >= 0.22) fireOnce('b_s7_hit3', 'bonk', 0.22);
          if (prog >= 0.33) fireOnce('b_s7_hit2', 'pop', 0.33);
          if (math.carry2 > 0 && prog >= 0.6) fireOnce('b_s7_fetch', 'whoosh', 0.6);
          if (prog >= (math.carry2 > 0 ? 0.8 : 0.72)) fireOnce('b_s7_merge', 'ding', math.carry2 > 0 ? 0.8 : 0.72);
        } else if (step === 8) {
          if (prog >= 0.06) fireOnce('b_s8_spin', 'whoosh', 0.06);
          if (prog >= 0.38) fireOnce('b_s8_drop', 'pop', 0.38);
          if (prog >= 0.68) fireOnce('b_s8_gold', 'coin', 0.68);
        } else if (step === 9) {
          const seg = 0.84 / math.totalColsRtl.length;
          for (let k = 0; k < math.totalColsRtl.length; k++) {
            const colIdx = math.totalColsRtl[k];
            const colInfo = math.addCols[colIdx];
            const stepAt = k * seg + 0.02;
            const carryPullAt = k * seg + seg * 0.28;
            const revealAt = k * seg + seg * 0.48;
            const carryOutAt = k * seg + seg * 0.56;
            if (prog >= stepAt) fireOnce(`b_s9_step_${k}`, 'step', stepAt);
            if (colInfo.carryIn > 0 && prog >= carryPullAt) {
              fireOnce(`b_s9_pull_${k}`, 'whoosh', carryPullAt);
            }
            if (prog >= revealAt) fireOnce(`b_s9_coin_${k}`, 'coin', revealAt);
            if (colInfo.carryOut > 0 && prog >= carryOutAt) {
              fireOnce(`b_s9_carryout_${k}`, 'pop', carryOutAt);
            }
          }
          if (prog >= 0.86) fireOnce('b_s9_fanfare', 'fanfare', 0.86);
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
  }, [
    step,
    isPlaying,
    slowMode,
    soundEnabled,
    math.numA,
    math.numB,
    math.carry1,
    math.carry2,
    math.mechanics.hasFloor2,
    math.mechanics.hasAddCarry,
    math.totalColsRtl,
    math.addCols,
    math.activeSteps,
  ]);

  // Blink timer for Step 3 carry bonk siren, Step 5 red siren & Steps 8~9 gold '+'
  useEffect(() => {
    const needsBlink = (step === 3 && math.carry1 > 0) || step === 5 || step === 8 || step === 9;
    if (!needsBlink) {
      setBlinkOn(true);
      return;
    }
    const id = window.setInterval(() => setBlinkOn((v) => !v), 320);
    return () => window.clearInterval(id);
  }, [step, math.carry1]);

  useEffect(() => {
    if (!isModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isModal, onClose]);

  const totalStepsCount = Math.max(1, stepsMeta.length);
  const currentPosIdx = Math.max(
    0,
    stepsMeta.findIndex((m) => m.step === step)
  );
  const globalProgress01 = clamp01((currentPosIdx + animProgress) / totalStepsCount);

  const handleToggleStagePlay = () => {
    if (soundEnabled) cartoonAudio.unlock();
    setIsPlaying((prev) => !prev);
  };

  const handleSeekGlobal01 = (val01: number) => {
    if (soundEnabled) cartoonAudio.unlock();
    setIsPlaying(false);
    const clamped = clamp01(val01);
    const scaled = clamped * totalStepsCount;
    const targetPosIdx = Math.min(totalStepsCount - 1, Math.floor(scaled));
    const targetStepNum = stepsMeta[targetPosIdx]?.step ?? 0;
    const targetProg = clamped >= 0.999 ? 1 : clamp01(scaled - targetPosIdx);
    animProgressRef.current = targetProg;
    if (targetStepNum !== step) {
      pendingSeekProgressRef.current = targetProg;
      setAnimProgress(targetProg);
      setStep(targetStepNum);
    } else {
      setAnimProgress(targetProg);
    }
  };

  const handlePreset = (a: number, b: number) => {
    const clamped = clampMulOperands(a, b);
    pendingSeekProgressRef.current = 0;
    animProgressRef.current = 0;
    setNumA(clamped.a);
    setNumB(clamped.b);
    setStep(0);
    setAnimProgress(0);
    setIsPlaying(true);
  };

  const isChampion =
    (step === 9 && animProgress >= 0.86) ||
    (!math.mechanics.hasFloor2 && step === 3 && animProgress >= 0.72);

  // Per-step normalized progress
  const p = step === 1 ? animProgress : step > 1 ? 1 : 0;
  const p2 = step === 2 ? animProgress : step > 2 ? 1 : 0;
  const p3 = step === 3 ? animProgress : step > 3 ? 1 : 0;
  const p4 = step === 4 ? animProgress : 0;
  const p5 = step === 5 ? animProgress : 0;
  const p6 = step === 6 ? animProgress : 0;
  const p7 = step === 7 ? animProgress : 0;
  const p8 = step === 8 ? animProgress : step > 8 ? 1 : 0;
  const p9 = step === 9 ? animProgress : 0;

  // === STEP 1 MARIO JUMP UNDER b0 (COL_X[3] = 276) ===
  const jollaStep1Y = useMemo(() => {
    if (p < 0.17) return lerp(332, 224, easeOutCubic(p / 0.17));
    if (p < 0.34) return lerp(224, 332, easeInOutCubic((p - 0.17) / 0.17));
    return 332;
  }, [p]);

  // === STEP 2 DIAGONAL JUMP FROM RIGHT (316, 318) ===
  const jollaStep2 = useMemo(() => {
    if (p2 < 0.18) {
      const t = easeOutCubic(p2 / 0.18);
      return { x: lerp(316, 286, t), y: lerp(318, 220, t), rotate: lerp(0, -26, t) };
    }
    if (p2 < 0.4) {
      const t = easeInOutCubic((p2 - 0.18) / 0.22);
      return { x: lerp(286, 316, t), y: lerp(220, 318, t), rotate: lerp(-26, 0, t) };
    }
    return { x: 316, y: 318, rotate: 0 };
  }, [p2]);

  // === STEP 3 FAST IN-PLACE BONK + CARRY PULL FROM (316, 318) ===
  const jollaStep3 = useMemo(() => {
    if (math.carry1 === 0) {
      return { x: 316, y: 318, rotate: 0, bonkExt: 0, fetchReach: 0, fetchPullY: 76 };
    }
    let x = 316;
    let y = 318;
    let rotate = 0;

    if (p3 < 0.04) {
      const t = easeOutCubic(p3 / 0.04);
      x = lerp(316, 320, t);
      rotate = lerp(0, 8, t);
    } else if (p3 < 0.14) {
      const t = clamp01((p3 - 0.04) / 0.1);
      x = t < 0.35 ? lerp(320, 312, t / 0.35) : lerp(312, 316, (t - 0.35) / 0.65);
      rotate = t < 0.35 ? lerp(8, -10, t / 0.35) : lerp(-10, 0, (t - 0.35) / 0.65);
    } else if (p3 >= 0.22 && p3 < 0.44) {
      const t = clamp01((p3 - 0.22) / 0.22);
      x = lerp(316, 321, Math.sin(t * Math.PI));
      rotate = lerp(0, 11, Math.sin(t * Math.PI));
    } else if (p3 >= 0.54) {
      const t = clamp01((p3 - 0.54) / 0.3);
      y = 318 - Math.sin(t * Math.PI) * 10;
    }

    let bonkExt = 0;
    if (p3 >= 0.02 && p3 < 0.08) bonkExt = easeOutCubic((p3 - 0.02) / 0.06);
    else if (p3 >= 0.08 && p3 < 0.15) bonkExt = 1 - easeInOutCubic((p3 - 0.08) / 0.07);

    let fetchReach = 0;
    if (p3 >= 0.16 && p3 < 0.24) fetchReach = easeOutCubic((p3 - 0.16) / 0.08);
    else if (p3 >= 0.24 && p3 < 0.44) fetchReach = 1;
    else if (p3 >= 0.44 && p3 < 0.52) fetchReach = 1 - easeInOutCubic((p3 - 0.44) / 0.08);

    const fetchPullY =
      p3 < 0.24
        ? 76
        : p3 < 0.44
        ? lerp(76, 256, easeInOutCubic((p3 - 0.24) / 0.2))
        : lerp(256, 276, easeOutCubic((p3 - 0.44) / 0.06));

    return { x, y, rotate, bonkExt, fetchReach, fetchPullY };
  }, [math.carry1, p3]);

  // === STEP 4 & 6 DIAGONAL JUMP FROM LEFT (124, 304) -> HITS b1 (214, 204) -> HITS a0 (276, 138) ===
  const step46P = step === 4 ? p4 : p6;
  const jollaStep46 = useMemo(() => {
    if (step46P < 0.18) {
      const t = easeOutCubic(step46P / 0.18);
      return { x: lerp(124, 198, t), y: lerp(304, 222, t), rotate: lerp(0, 26, t) };
    }
    if (step46P < 0.4) {
      const t = easeInOutCubic((step46P - 0.18) / 0.22);
      return { x: lerp(198, 124, t), y: lerp(222, 304, t), rotate: lerp(26, 0, t) };
    }
    return { x: 124, y: 304, rotate: 0 };
  }, [step46P]);

  // === STEP 7 STRAIGHT-UP JUMP UNDER b1 (214) -> b1 HITS a1 (214, 138) ===
  const jollaStep7 = useMemo(() => {
    if (p7 < 0.1) {
      const t = easeOutCubic(p7 / 0.1);
      return { x: lerp(124, 214, t), y: lerp(304, 290, t) - Math.sin(t * Math.PI) * 14 };
    }
    if (p7 < 0.24) {
      const t = easeOutCubic((p7 - 0.1) / 0.14);
      return { x: 214, y: lerp(290, 224, t) };
    }
    if (p7 < 0.42) {
      const t = easeInOutCubic((p7 - 0.24) / 0.18);
      return { x: lerp(214, 124, t), y: lerp(224, 304, t) };
    }
    if (p7 >= 0.78) {
      const t = clamp01((p7 - 0.78) / 0.22);
      return { x: 124, y: 304 - Math.sin(t * Math.PI) * 10 };
    }
    return { x: 124, y: 304 };
  }, [p7]);

  // === STEP 9 RIGHT-TO-LEFT MARCH + GOLD ADDITION CARRIES ===
  const step9Seg = 0.84 / math.totalColsRtl.length;
  const step9ActiveK = useMemo(() => {
    if (step !== 9) return -1;
    return Math.min(math.totalColsRtl.length - 1, Math.floor(p9 / step9Seg));
  }, [step, p9, step9Seg, math.totalColsRtl.length]);

  const jollaStep9 = useMemo(() => {
    if (p9 >= 0.86) {
      return { x: 324, y: 374 };
    }
    const k = Math.min(math.totalColsRtl.length - 1, Math.floor(p9 / step9Seg));
    const localT = clamp01((p9 - k * step9Seg) / step9Seg);
    const curX = COL_X[math.totalColsRtl[k]] + 26;
    const prevX = k === 0 ? 316 : COL_X[math.totalColsRtl[k - 1]] + 26;
    const x = localT < 0.26 ? lerp(prevX, curX, easeOutCubic(localT / 0.26)) : curX;
    const hop = localT < 0.26 ? Math.sin((localT / 0.26) * Math.PI) * 8 : 0;
    return { x, y: 388 - hop };
  }, [p9, step9Seg, math.totalColsRtl]);

  // Recoil offsets for numB (b0 at COL_X[3]=276, b1 at COL_X[2]=214) & numA (a0 at 276, a1 at 214)
  const b0Offset = useMemo(() => {
    if (step === 1) {
      if (p >= 0.17 && p < 0.29) return { x: 0, y: lerp(0, -52, easeOutCubic((p - 0.17) / 0.12)) };
      if (p >= 0.29 && p < 0.43) return { x: 0, y: lerp(-52, 0, easeInOutCubic((p - 0.29) / 0.14)) };
    }
    if (step === 2) {
      if (p2 >= 0.18 && p2 < 0.33) {
        const t = easeOutCubic((p2 - 0.18) / 0.15);
        return { x: lerp(0, -48, t), y: lerp(0, -54, t) };
      }
      if (p2 >= 0.33 && p2 < 0.52) {
        const t = easeInOutCubic((p2 - 0.33) / 0.19);
        return { x: lerp(-48, 0, t), y: lerp(-54, 0, t) };
      }
    }
    return { x: 0, y: 0 };
  }, [step, p, p2]);

  const b1Offset = useMemo(() => {
    if (step === 4 || step === 6) {
      if (step46P >= 0.18 && step46P < 0.33) {
        const t = easeOutCubic((step46P - 0.18) / 0.15);
        return { x: lerp(0, 48, t), y: lerp(0, -54, t) };
      }
      if (step46P >= 0.33 && step46P < 0.52) {
        const t = easeInOutCubic((step46P - 0.33) / 0.19);
        return { x: lerp(48, 0, t), y: lerp(-54, 0, t) };
      }
    }
    if (step === 7) {
      if (p7 >= 0.22 && p7 < 0.34) return { x: 0, y: lerp(0, -52, easeOutCubic((p7 - 0.22) / 0.12)) };
      if (p7 >= 0.34 && p7 < 0.48) return { x: 0, y: lerp(-52, 0, easeInOutCubic((p7 - 0.34) / 0.14)) };
    }
    return { x: 0, y: 0 };
  }, [step, step46P, p7]);

  const a0Offset = useMemo(() => {
    if (step === 1) {
      if (p >= 0.29 && p < 0.37) return { x: 0, y: lerp(0, -14, easeOutCubic((p - 0.29) / 0.08)) };
      if (p >= 0.37 && p < 0.46) return { x: 0, y: lerp(-14, 0, easeInOutCubic((p - 0.37) / 0.09)) };
    }
    if (step === 4 || step === 6) {
      if (step46P >= 0.33 && step46P < 0.42) {
        const t = easeOutCubic((step46P - 0.33) / 0.09);
        return { x: lerp(0, 7, t), y: lerp(0, -12, t) };
      }
      if (step46P >= 0.42 && step46P < 0.52) {
        const t = easeInOutCubic((step46P - 0.42) / 0.1);
        return { x: lerp(7, 0, t), y: lerp(-12, 0, t) };
      }
    }
    return { x: 0, y: 0 };
  }, [step, p, step46P]);

  const a1Offset = useMemo(() => {
    if (step === 2) {
      if (p2 >= 0.33 && p2 < 0.42) {
        const t = easeOutCubic((p2 - 0.33) / 0.09);
        return { x: lerp(0, -7, t), y: lerp(0, -12, t) };
      }
      if (p2 >= 0.42 && p2 < 0.52) {
        const t = easeInOutCubic((p2 - 0.42) / 0.1);
        return { x: lerp(-7, 0, t), y: lerp(-12, 0, t) };
      }
    }
    if (step === 7) {
      if (p7 >= 0.32 && p7 < 0.4) return { x: 0, y: lerp(0, -14, easeOutCubic((p7 - 0.32) / 0.08)) };
      if (p7 >= 0.4 && p7 < 0.5) return { x: 0, y: lerp(-14, 0, easeInOutCubic((p7 - 0.4) / 0.1)) };
    }
    return { x: 0, y: 0 };
  }, [step, p2, p7]);

  // === 1F BLUE CARRY1 (above tens COL_X[2]=214, y=76) ===
  const carry1Anim = useMemo(() => {
    if (math.carry1 === 0 || step === 0) return null;
    const targetX = COL_X[2];
    const targetY = 76;
    if (step === 1) {
      if (p < 0.34) return null;
      if (p < 0.54) {
        const t = easeOutCubic((p - 0.34) / 0.2);
        return { x: lerp(COL_X[3], COL_X[3] - 16, t), y: lerp(126, 86, t), scale: lerp(0.5, 1.15, t) };
      }
      if (p < 0.86) {
        const t = easeInOutCubic((p - 0.54) / 0.32);
        const arcLift = Math.sin(t * Math.PI) * 18;
        return { x: lerp(COL_X[3] - 16, targetX, t), y: lerp(86, targetY, t) - arcLift, scale: lerp(1.15, 1.0, t) };
      }
      const settleT = clamp01((p - 0.86) / 0.14);
      return { x: targetX, y: targetY, scale: 1 + Math.sin(settleT * Math.PI) * 0.22 };
    }
    return { x: targetX, y: targetY, scale: 1 };
  }, [math.carry1, step, p]);

  const carry1CopyDrop = useMemo(() => {
    if (math.carry1 === 0 || step !== 3) return null;
    if (p3 < 0.24 || p3 >= 0.5) return null;
    if (p3 < 0.44) return { x: COL_X[2], y: jollaStep3.fetchPullY, scale: 1.05, opacity: 1 };
    const t = clamp01((p3 - 0.44) / 0.06);
    return { x: COL_X[2], y: lerp(256, 280, t), scale: lerp(1.05, 0.5, t), opacity: 1 - t };
  }, [math.carry1, step, p3, jollaStep3.fetchPullY]);

  const ones1Anim = useMemo(() => {
    if (step === 0) return null;
    if (step >= 2) return { x: COL_X[3], y: 286, scale: 1 };
    if (p < 0.34) return null;
    if (p < 0.54) {
      const t = easeOutCubic((p - 0.34) / 0.2);
      return { x: lerp(COL_X[3], COL_X[3] + 16, t), y: lerp(126, 94, t), scale: lerp(0.5, 1.12, t) };
    }
    if (p < 0.86) {
      const t = easeInOutCubic((p - 0.54) / 0.32);
      const detourRight = Math.sin(t * Math.PI) * 40;
      return { x: lerp(COL_X[3] + 16, COL_X[3], t) + detourRight, y: lerp(94, 286, t), scale: lerp(1.12, 1.0, t) };
    }
    const settleT = clamp01((p - 0.86) / 0.14);
    return { x: COL_X[3], y: 286, scale: 1 + Math.sin(settleT * Math.PI) * 0.2 };
  }, [step, p]);

  // Step 2 rawTensProd (1 or 2 digits, e.g. '63' -> '6' at 152 백, '3' at 214 십!)
  const rawTensAnim = useMemo(() => {
    if (step === 2) {
      if (p2 < 0.36) return null;
      if (p2 < 0.56) {
        const t = easeOutCubic((p2 - 0.36) / 0.2);
        return { x: COL_X[2], y: lerp(126, 86, t), scaleX: lerp(0.45, 1.16, t), scaleY: lerp(0.45, 1.16, t) };
      }
      if (p2 < 0.86) {
        const t = (p2 - 0.56) / 0.3;
        const grav = t * t;
        return { x: COL_X[2], y: lerp(86, 286, grav), scaleX: 1, scaleY: lerp(1.06, 0.94, grav) };
      }
      const impactT = clamp01((p2 - 0.86) / 0.14);
      const squash = impactT < 0.45 ? lerp(0.76, 1.08, impactT / 0.45) : lerp(1.08, 1, (impactT - 0.45) / 0.55);
      return { x: COL_X[2], y: 286, scaleX: impactT < 0.45 ? 1.2 : 1, scaleY: squash };
    }
    if (step === 3 && math.carry1 > 0 && p3 < 0.48) {
      if (p3 >= 0.06 && p3 < 0.16) {
        const bt = (p3 - 0.06) / 0.1;
        const squashed = bt < 0.35 ? lerp(1, 0.7, bt / 0.35) : lerp(0.7, 1, (bt - 0.35) / 0.65);
        return { x: COL_X[2], y: 286, scaleX: bt < 0.35 ? 1.2 : 1, scaleY: squashed };
      }
      return { x: COL_X[2], y: 286, scaleX: 1, scaleY: 1 };
    }
    return null;
  }, [step, p2, p3, math.carry1]);

  const floor1MorphScale = useMemo(() => {
    if (step !== 3 || math.carry1 === 0) return 1;
    if (p3 < 0.48) return 0;
    const t = clamp01((p3 - 0.48) / 0.16);
    return 1 + Math.sin(t * Math.PI) * 0.24;
  }, [step, math.carry1, p3]);

  // === STEP 4 WRONG prod2Ones ('40' / '21') BURSTING FROM HIT a0 ABOVE PROBLEM (y=86) ===
  const step4WrongAnim = useMemo(() => {
    if (step !== 4) return null;
    if (p4 < 0.34) return null;
    const str = String(math.prod2Ones);
    return str.split('').map((ch, i) => {
      const targetColIdx = 4 - str.length + i;
      const targetX = COL_X[targetColIdx];
      const peakX = str.length === 1 ? COL_X[3] : i === 0 ? COL_X[3] - 16 : COL_X[3] + 16;
      if (p4 < 0.56) {
        const t = easeOutCubic((p4 - 0.34) / 0.22);
        return { char: ch, x: lerp(COL_X[3], peakX, t), y: lerp(126, 86, t), scale: lerp(0.45, 1.15, t) };
      }
      if (p4 < 0.86) {
        const t = easeInOutCubic((p4 - 0.56) / 0.3);
        return { char: ch, x: lerp(peakX, targetX, t), y: lerp(86, 346, t), scale: lerp(1.15, 1.0, t) };
      }
      const settleT = clamp01((p4 - 0.86) / 0.14);
      return { char: ch, x: targetX, y: 346, scale: 1 + Math.sin(settleT * Math.PI) * 0.16 };
    });
  }, [step, p4, math.prod2Ones]);

  // === STEP 5 0-BRICK SLAM & SHATTERING SHARDS ===
  const step5BrickY = useMemo(() => {
    if (step !== 5) return 333;
    if (p5 < 0.38) {
      const t = p5 / 0.38;
      return lerp(224, 333, t * t);
    }
    return 333;
  }, [step, p5]);

  const step5BrickScale = useMemo(() => {
    if (step !== 5) return { x: 1, y: 1 };
    if (p5 >= 0.38 && p5 < 0.52) {
      const t = (p5 - 0.38) / 0.14;
      return { x: lerp(1.22, 1, t), y: lerp(0.76, 1, t) };
    }
    return { x: 1, y: 1 };
  }, [step, p5]);

  const step5Shards = useMemo(() => {
    if (step !== 5 || p5 < 0.38 || p5 > 0.86) return [];
    const t = clamp01((p5 - 0.38) / 0.48);
    const seeds = [
      { ox: COL_X[2], oy: 334, vx: -68, vy: -52, rot: -220 },
      { ox: COL_X[2], oy: 334, vx: -42, vy: -84, rot: 180 },
      { ox: COL_X[2], oy: 334, vx: -20, vy: 28, rot: -140 },
      { ox: COL_X[2], oy: 334, vx: -78, vy: 12, rot: 260 },
      { ox: COL_X[2], oy: 334, vx: 18, vy: -74, rot: -190 },
      { ox: COL_X[3], oy: 334, vx: 58, vy: -64, rot: 210 },
      { ox: COL_X[3], oy: 334, vx: 72, vy: -18, rot: -260 },
      { ox: COL_X[3], oy: 334, vx: 44, vy: 34, rot: 170 },
      { ox: COL_X[3], oy: 334, vx: -36, vy: -68, rot: -150 },
      { ox: COL_X[3], oy: 334, vx: 16, vy: -90, rot: 240 },
    ];
    return seeds.map((s, idx) => ({
      id: idx,
      x: s.ox + s.vx * t,
      y: s.oy + s.vy * t + 75 * t * t,
      rot: s.rot * t,
      opacity: clamp01(1 - t * 1.15),
    }));
  }, [step, p5]);

  // === STEP 6 PROPER 2F ONES2 + RED CARRY2 IN HUNDREDS (COL_X[1]=152, y=76) ===
  const carry2Anim = useMemo(() => {
    if (math.carry2 === 0 || step < 6) return null;
    const targetX = COL_X[1];
    const targetY = 76;
    if (step === 6) {
      if (p6 < 0.34) return null;
      if (p6 < 0.54) {
        const t = easeOutCubic((p6 - 0.34) / 0.2);
        return { x: lerp(COL_X[3], COL_X[3] - 16, t), y: lerp(126, 84, t), scale: lerp(0.5, 1.14, t) };
      }
      if (p6 < 0.86) {
        const t = easeInOutCubic((p6 - 0.54) / 0.32);
        const arcLift = Math.sin(t * Math.PI) * 20;
        return { x: lerp(COL_X[3] - 16, targetX, t), y: lerp(84, targetY, t) - arcLift, scale: lerp(1.14, 1.0, t) };
      }
      const settleT = clamp01((p6 - 0.86) / 0.14);
      return { x: targetX, y: targetY, scale: 1 + Math.sin(settleT * Math.PI) * 0.2 };
    }
    return { x: targetX, y: targetY, scale: 1 };
  }, [math.carry2, step, p6]);

  const ones2Anim = useMemo(() => {
    if (step < 6) return null;
    if (step >= 7) return { x: COL_X[2], y: 346, scale: 1 };
    if (p6 < 0.34) return null;
    if (p6 < 0.54) {
      const t = easeOutCubic((p6 - 0.34) / 0.2);
      return { x: lerp(COL_X[3], COL_X[3] + 16, t), y: lerp(126, 88, t), scale: lerp(0.5, 1.14, t) };
    }
    if (p6 < 0.86) {
      const t = easeInOutCubic((p6 - 0.54) / 0.32);
      const curveX = Math.sin(t * Math.PI) * 24;
      return { x: lerp(COL_X[3] + 16, COL_X[2], t) + curveX, y: lerp(88, 346, t), scale: lerp(1.14, 1.0, t) };
    }
    const settleT = clamp01((p6 - 0.86) / 0.14);
    return { x: COL_X[2], y: 346, scale: 1 + Math.sin(settleT * Math.PI) * 0.18 };
  }, [step, p6]);

  // === STEP 7 rawTens2 (1 or 2 digits, e.g. '45' -> '4' at 천 COL_X[0], '5' at 백 COL_X[1]!) ===
  const rawTens2Anim = useMemo(() => {
    if (step !== 7) return null;
    if (math.carry2 === 0 && p7 >= 0.72) return null;
    if (math.carry2 > 0 && p7 >= 0.8) return null;
    if (p7 < 0.36) return null;
    if (p7 < 0.52) {
      const t = easeOutCubic((p7 - 0.36) / 0.16);
      return { x: lerp(COL_X[2], COL_X[1] + 28, t), y: lerp(126, 86, t), scale: lerp(0.45, 1.14, t) };
    }
    if (p7 < 0.68) {
      const t = easeInOutCubic((p7 - 0.52) / 0.16);
      return { x: lerp(COL_X[1] + 28, COL_X[1], t), y: lerp(86, 346, t), scale: lerp(1.14, 1.0, t) };
    }
    return { x: COL_X[1], y: 346, scale: 1 };
  }, [step, p7, math.carry2]);

  const carry2CopyDrop = useMemo(() => {
    if (math.carry2 === 0 || step !== 7) return null;
    if (p7 < 0.6 || p7 >= 0.82) return null;
    const t = easeInOutCubic((p7 - 0.6) / 0.22);
    return {
      x: COL_X[1],
      y: lerp(76, 340, t),
      scale: lerp(1.05, 0.55, t),
      opacity: p7 > 0.76 ? clamp01(1 - (p7 - 0.76) / 0.06) : 1,
    };
  }, [math.carry2, step, p7]);

  const floor2TensMorphScale = useMemo(() => {
    if (step !== 7) return 1;
    const revealAt = math.carry2 > 0 ? 0.8 : 0.72;
    if (p7 < revealAt) return 0;
    const t = clamp01((p7 - revealAt) / 0.14);
    return 1 + Math.sin(t * Math.PI) * 0.24;
  }, [step, p7, math.carry2]);

  // === STEP 9 GOLD ADDITION CARRY COINS (rendered dynamically per column in `y=240` lane!) ===
  const goldAdditionCarries = useMemo(() => {
    if (step !== 9) return [];
    const items: Array<{
      targetColIdx: number;
      value: number;
      x: number;
      y: number;
      scale: number;
      used: boolean;
      slashT: number;
    }> = [];

    for (let k = 0; k < math.totalColsRtl.length; k++) {
      const sourceCol = math.totalColsRtl[k];
      const info = math.addCols[sourceCol];
      if (info.carryOut <= 0 || sourceCol === 0) continue;

      const targetColIdx = sourceCol - 1;
      const flyStart = k * step9Seg + step9Seg * 0.52;
      const flyEnd = k * step9Seg + step9Seg * 0.9;
      if (p9 < flyStart) continue;

      const targetRank = math.totalColsRtl.indexOf(targetColIdx);
      const useStart = targetRank * step9Seg + step9Seg * 0.28;
      const useEnd = targetRank * step9Seg + step9Seg * 0.48;

      let x: number = COL_X[targetColIdx];
      let y = 240;
      let scale = 1;
      if (p9 < flyEnd) {
        const t = easeInOutCubic((p9 - flyStart) / (flyEnd - flyStart));
        x = lerp(COL_X[sourceCol], COL_X[targetColIdx], t);
        y = lerp(392, 240, t) - Math.sin(t * Math.PI) * 24;
        scale = lerp(0.55, 1.05, t);
      }
      const used = targetRank !== -1 && p9 >= useEnd;
      const slashT =
        targetRank === -1
          ? 0
          : p9 < useEnd
          ? 0
          : clamp01((p9 - useEnd) / 0.08);

      // Pull-down copy while target column is actively absorbing carryIn
      items.push({ targetColIdx, value: info.carryOut, x, y, scale, used, slashT });

      if (targetRank !== -1 && p9 >= useStart && p9 < useEnd) {
        const dropT = easeInOutCubic((p9 - useStart) / (useEnd - useStart));
        items.push({
          targetColIdx: -1 - targetColIdx,
          value: info.carryOut,
          x: COL_X[targetColIdx],
          y: lerp(240, 396, dropT),
          scale: lerp(1.05, 0.55, dropT),
          used: false,
          slashT: 0,
        });
      }
    }
    return items;
  }, [step, p9, step9Seg, math.totalColsRtl, math.addCols]);

  // Jollaman transform across Steps 0~9
  const jollaTransform = useMemo(() => {
    switch (step) {
      case 0:
        return { x: COL_X[3], y: 334, rotate: 0, scaleX: 0.84, scaleY: 0.64 };
      case 1:
        return {
          x: COL_X[3],
          y: jollaStep1Y,
          rotate: 0,
          scaleX: p < 0.17 ? 0.72 : 0.75,
          scaleY: p < 0.17 ? 0.82 : 0.75,
        };
      case 2:
        return { x: jollaStep2.x, y: jollaStep2.y, rotate: jollaStep2.rotate, scaleX: 0.72, scaleY: 0.72 };
      case 3:
        return {
          x: jollaStep3.x,
          y: jollaStep3.y,
          rotate: jollaStep3.rotate,
          scaleX: isChampion ? 0.76 : 0.72,
          scaleY: isChampion ? 0.76 : 0.72,
        };
      case 4:
      case 6:
        return { x: jollaStep46.x, y: jollaStep46.y, rotate: jollaStep46.rotate, scaleX: 0.7, scaleY: 0.7 };
      case 5: {
        const hop = p5 >= 0.38 && p5 < 0.56 ? Math.sin(((p5 - 0.38) / 0.18) * Math.PI) * 14 : 0;
        return { x: 124, y: 304 - hop, rotate: p5 >= 0.38 && p5 < 0.56 ? -10 : 0, scaleX: 0.7, scaleY: 0.7 };
      }
      case 7:
        return { x: jollaStep7.x, y: jollaStep7.y, rotate: 0, scaleX: 0.7, scaleY: 0.7 };
      case 8:
        return { x: 318, y: 386, rotate: 0, scaleX: 0.64, scaleY: 0.64 };
      case 9:
        return {
          x: jollaStep9.x,
          y: jollaStep9.y,
          rotate: 0,
          scaleX: isChampion ? 0.74 : 0.62,
          scaleY: isChampion ? 0.74 : 0.62,
        };
    }
  }, [step, isChampion, jollaStep1Y, jollaStep2, jollaStep3, jollaStep46, p5, jollaStep7, jollaStep9, p]);

  const showRedSiren = step === 5 || (step === 3 && math.carry1 > 0 && p3 < 0.56);
  const showStep3BonkArm = step === 3 && math.carry1 > 0 && jollaStep3.bonkExt > 0.02;
  const showStep3FetchArm = step === 3 && math.carry1 > 0 && jollaStep3.fetchReach > 0.02;

  const xSignRot = useMemo(() => {
    if (step !== 8) return 0;
    if (p8 < 0.38) return lerp(0, 45, easeInOutCubic(p8 / 0.38));
    if (p8 < 0.58) return lerp(45, 0, easeInOutCubic((p8 - 0.38) / 0.2));
    return 0;
  }, [step, p8]);

  const step3ShoulderX = jollaTransform.x - 4;
  const step3ShoulderY = jollaTransform.y + 14;
  const bonkCurve = useMemo(() => {
    const t = jollaStep3.bonkExt;
    const p0x = step3ShoulderX;
    const p0y = step3ShoulderY;
    const cpx = 264;
    const cpy = 204;
    const p2x = COL_X[2];
    const p2y = 248;
    const q0x = lerp(p0x, cpx, t);
    const q0y = lerp(p0y, cpy, t);
    const q1x = lerp(cpx, p2x, t);
    const q1y = lerp(cpy, p2y, t);
    return { p0x, p0y, cpx: q0x, cpy: q0y, endX: lerp(q0x, q1x, t), endY: lerp(q0y, q1y, t) };
  }, [jollaStep3.bonkExt, step3ShoulderX, step3ShoulderY]);

  const fetchTargetX = COL_X[2] + 2;
  const fetchTargetY = p3 < 0.24 ? 76 : jollaStep3.fetchPullY;
  const fetchEndX = lerp(step3ShoulderX, fetchTargetX, jollaStep3.fetchReach);
  const fetchEndY = lerp(step3ShoulderY, fetchTargetY, jollaStep3.fetchReach);

  return (
    <div
      onPointerDown={() => {
        if (soundEnabled) cartoonAudio.unlock();
      }}
      className={
        isModal
          ? 'w-full flex flex-col items-center'
          : 'max-w-[440px] mx-auto px-3 py-4 space-y-3'
      }
    >
      {/* Top Header (standalone editor only) */}
      {!isModal && (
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
              {lockedLessonTitle ?? `곱셈 바이블 (${math.numA}×${math.numB})`}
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

      {/* Single-Column 3:4 Bible Shorts Stage */}
      <div
        className={isModal ? 'w-full flex flex-col items-center gap-1.5' : 'flex flex-col items-center gap-2.5'}
        style={
          isModal
            ? { width: 'min(390px, calc((100dvh - 88px) * 0.75), calc(100vw - 20px))' }
            : undefined
        }
      >
        {/* Slim Tier Presets + Inline Inputs (standalone non-modal only) */}
        {!isModal && !lockedLessonTitle && (
          <div className="w-full max-w-[390px] flex flex-wrap items-center justify-between gap-1.5">
            <div className="flex flex-wrap items-center gap-1">
              {MUL_BIBLE_PRESETS.map((preset) => {
                const selected = math.numA === preset.a && math.numB === preset.b;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    title={preset.tierTag}
                    onClick={() => handlePreset(preset.a, preset.b)}
                    className={`h-7 px-1.5 border-2 font-mono-num text-[10.5px] font-bold cursor-pointer transition-colors whitespace-nowrap ${
                      selected
                        ? 'border-slate-900 bg-violet-600 text-white'
                        : 'border-slate-300 bg-white hover:border-slate-900 text-slate-800'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <input
                type="number"
                min={10}
                max={99}
                aria-label="위의 수"
                value={numA}
                onChange={(e) => {
                  const parsed = Number(e.target.value);
                  if (!Number.isNaN(parsed)) setNumA(clampMulOperands(parsed, numB).a);
                }}
                className="w-11 h-7 px-1 text-center border-2 border-slate-900 font-mono-num font-bold text-xs bg-white"
              />
              <span className="font-mono-num font-bold text-xs text-slate-600">×</span>
              <input
                type="number"
                min={1}
                max={99}
                aria-label="아래 수"
                value={numB}
                onChange={(e) => {
                  const parsed = Number(e.target.value);
                  if (!Number.isNaN(parsed)) setNumB(clampMulOperands(numA, parsed).b);
                }}
                className="w-11 h-7 px-1 text-center border-2 border-slate-900 font-mono-num font-bold text-xs bg-white"
              />
            </div>
          </div>
        )}

        {/* 3:4 Portrait Bible Canvas — Tap anywhere to toggle Play/Pause */}
        <div
          role="button"
          tabIndex={0}
          aria-label={isPlaying ? '화면 눌러 일시정지' : '화면 눌러 재생'}
          onClick={handleToggleStagePlay}
          onKeyDown={(e) => {
            if (e.key === ' ' || e.key === 'Enter') {
              e.preventDefault();
              handleToggleStagePlay();
            }
          }}
          className="relative w-full max-w-[390px] aspect-[3/4] border-2 border-slate-900 overflow-hidden shadow-[4px_4px_0px_#141B29] bg-sky-300 cursor-pointer touch-manipulation focus:outline-none"
        >
          {!isPlaying && (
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
            aria-label={`${math.numA} 곱하기 ${math.numB} 곱셈 바이블 애니메이션`}
          >
            <defs>
              <linearGradient id="jbible-34-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="72%" stopColor="#BAE6FD" />
                <stop offset="100%" stopColor="#E0F2FE" />
              </linearGradient>
              <linearGradient id="jbible-34-night" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0F172A" />
                <stop offset="100%" stopColor="#1E293B" />
              </linearGradient>
            </defs>

            <rect
              x="0"
              y="0"
              width="360"
              height="480"
              fill={isChampion ? 'url(#jbible-34-night)' : 'url(#jbible-34-sky)'}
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

            {/* Green Grass Hill */}
            <path
              d="M 0 388 Q 100 374 200 385 T 360 378 L 360 480 L 0 480 Z"
              fill={isChampion ? '#1E293B' : '#4ADE80'}
            />
            <path
              d="M 0 404 Q 150 394 360 402 L 360 480 L 0 480 Z"
              fill={isChampion ? '#0F172A' : '#22C55E'}
            />

            {/* Place-Value Rails & Headers */}
            {(['천', '백', '십', '일'] as const).map((label, idx) => (
              <g key={label}>
                <line
                  x1={COL_X[idx]}
                  y1="52"
                  x2={COL_X[idx]}
                  y2="424"
                  stroke={isChampion ? 'rgba(250,204,21,0.16)' : 'rgba(255,255,255,0.52)'}
                  strokeWidth="1.4"
                  strokeDasharray="4 4"
                />
                <text
                  x={COL_X[idx]}
                  y="44"
                  textAnchor="middle"
                  className="font-game"
                  fontSize="11"
                  fill={
                    isChampion
                      ? '#FDE047'
                      : idx === 3
                      ? BLUE_1F
                      : idx === 2 && step >= 4
                      ? RED_2F
                      : '#334155'
                  }
                >
                  {label}
                </text>
              </g>
            ))}

            {/* STEP 3 BONK & STEP 5 ROTATING RED SIREN */}
            {showRedSiren && (() => {
              const spinRad = (step === 3 ? p3 : p5) * Math.PI * 10;
              const sweepX = Math.sin(spinRad) * 26;
              const sweepUp = -16 - Math.abs(Math.cos(spinRad)) * 18;
              return (
                <g transform="translate(50, 120)">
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

            {/* Step Trajectory Guides */}
            {step === 1 && p >= 0.46 && p < 0.88 && (
              <g opacity="0.55">
                {math.carry1 > 0 && (
                  <path d={`M ${COL_X[3] - 16} 86 Q 238 64 ${COL_X[2] + 2} 76`} fill="none" stroke={BLUE_1F} strokeWidth="2" strokeDasharray="3 3" />
                )}
                <path d={`M ${COL_X[3] + 16} 94 Q 328 190 ${COL_X[3] + 4} 274`} fill="none" stroke={BLUE_1F} strokeWidth="2" strokeDasharray="3 3" />
              </g>
            )}

            {step === 2 && p2 >= 0.48 && p2 < 0.88 && (
              <line x1={COL_X[2]} y1="92" x2={COL_X[2]} y2="266" stroke={BLUE_1F} strokeWidth="2" strokeDasharray="4 3" opacity="0.55" />
            )}

            {step === 3 && math.carry1 > 0 && p3 >= 0.18 && p3 < 0.5 && (
              <line x1={COL_X[2]} y1="92" x2={COL_X[2]} y2="254" stroke={BLUE_1F} strokeWidth="2.4" strokeDasharray="4 3" opacity="0.7" />
            )}

            {step === 7 && math.carry2 > 0 && p7 >= 0.58 && p7 < 0.82 && (
              <line x1={COL_X[1]} y1="92" x2={COL_X[1]} y2="328" stroke={RED_2F} strokeWidth="2.4" strokeDasharray="4 3" opacity="0.75" />
            )}

            {/* TOP NUMBER (numA) at y=138 */}
            {math.digitsA.map((d, idx) => {
              if (d === null) return null;
              const dx = idx === 3 ? a0Offset.x : idx === 2 ? a1Offset.x : 0;
              const dy = idx === 3 ? a0Offset.y : idx === 2 ? a1Offset.y : 0;
              return (
                <text
                  key={`ba-${idx}`}
                  x={COL_X[idx] + dx}
                  y={138 + dy}
                  textAnchor="middle"
                  className="font-mono-num font-bold"
                  fontSize="42"
                  fill={INK}
                  stroke="#FFFFFF"
                  strokeWidth="5.5"
                  paintOrder="stroke"
                >
                  {d}
                </text>
              );
            })}

            {/* V-SHAPED MULTIPLICATION CONNECTORS */}
            {step === 2 && (
              <g opacity={p2 >= 0.16 ? 1 : 0.45}>
                <line x1={COL_X[3]} y1="170" x2={COL_X[3]} y2="148" stroke={BLUE_1F} strokeWidth="3.2" strokeLinecap="round" opacity="0.45" />
                <polygon points={`${COL_X[3] - 6},153 ${COL_X[3]},142 ${COL_X[3] + 6},153`} fill={BLUE_1F} opacity="0.45" />
                <line x1={COL_X[3]} y1="170" x2={COL_X[2] + 5} y2="148" stroke={BLUE_1F} strokeWidth="3.8" strokeLinecap="round" />
                <polygon points={`${COL_X[2] + 1},155 ${COL_X[2]},143 ${COL_X[2] + 11},147`} fill={BLUE_1F} />
              </g>
            )}

            {(step === 4 || step === 6) && (
              <g opacity={step46P >= 0.16 ? 1 : 0.45}>
                <line x1={COL_X[2]} y1="170" x2={COL_X[3] - 5} y2="148" stroke={RED_2F} strokeWidth="3.8" strokeLinecap="round" />
                <polygon points={`${COL_X[3] - 11},147 ${COL_X[3]},143 ${COL_X[3] - 1},155`} fill={RED_2F} />
              </g>
            )}

            {step === 7 && (
              <g>
                <line x1={COL_X[2]} y1="170" x2={COL_X[3] - 5} y2="148" stroke={RED_2F} strokeWidth="3.2" strokeLinecap="round" opacity="0.45" />
                <polygon points={`${COL_X[3] - 11},147 ${COL_X[3]},143 ${COL_X[3] - 1},155`} fill={RED_2F} opacity="0.45" />
                <line x1={COL_X[2]} y1="170" x2={COL_X[2]} y2="148" stroke={RED_2F} strokeWidth="3.8" strokeLinecap="round" />
                <polygon points={`${COL_X[2] - 6},153 ${COL_X[2]},142 ${COL_X[2] + 6},153`} fill={RED_2F} />
              </g>
            )}

            {/* BOTTOM NUMBER (× numB) at y=204 */}
            <g transform={`translate(36, 192) rotate(${xSignRot})`}>
              {step === 8 && p8 < 0.56 && (
                <>
                  <circle cx="0" cy="0" r="18" fill="rgba(250, 204, 21, 0.28)" stroke={GOLD_SUM} strokeWidth="2" strokeDasharray="3 3" />
                  <path d="M 12 -13 A 18 18 0 0 1 17 4" fill="none" stroke="#D97706" strokeWidth="2.2" strokeLinecap="round" />
                </>
              )}
              <text
                x="0"
                y="10"
                textAnchor="middle"
                className="font-mono-num font-bold"
                fontSize="28"
                fill={step === 8 && p8 < 0.56 ? GOLD_DARK : '#1E293B'}
                stroke={step === 8 && p8 < 0.56 ? '#FEF08A' : '#FFFFFF'}
                strokeWidth="4.5"
                paintOrder="stroke"
              >
                ×
              </text>
            </g>

            {math.digitsB.map((d, idx) => {
              if (d === null) return null;
              const isB0 = idx === 3;
              const isB1 = idx === 2;
              const isB1RedNow = isB1 && step >= 4;
              const fillColor = isB0 ? BLUE_1F : isB1RedNow ? RED_2F : INK;
              const dx = isB0 ? b0Offset.x : isB1 ? b1Offset.x : 0;
              const dy = isB0 ? b0Offset.y : isB1 ? b1Offset.y : 0;
              return (
                <text
                  key={`bb-${idx}`}
                  x={COL_X[idx] + dx}
                  y={204 + dy}
                  textAnchor="middle"
                  className="font-mono-num font-bold"
                  fontSize="42"
                  fill={fillColor}
                  stroke="#FFFFFF"
                  strokeWidth="5.5"
                  paintOrder="stroke"
                >
                  {d}
                </text>
              );
            })}

            {/* Horizontal Bar 1 */}
            <line x1="22" y1="218" x2="314" y2="218" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
            <line x1="22" y1="218" x2="314" y2="218" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />

            {/* === 1F BLUE CARRY1 WITH USED SLASH '/' IN STEP 3+ === */}
            {carry1Anim && (() => {
              const carry1Used = (step === 3 && p3 >= 0.48) || step >= 4;
              const slashT =
                step === 3 && p3 >= 0.48
                  ? clamp01((p3 - 0.48) / 0.16)
                  : step >= 4
                  ? 1
                  : 0;
              return (
                <g
                  opacity={carry1Used ? 0.58 : 1}
                  transform={`translate(${carry1Anim.x}, ${carry1Anim.y}) scale(${carry1Anim.scale})`}
                >
                  <circle
                    cx="0"
                    cy="0"
                    r="11.5"
                    fill={carry1Used ? '#F1F5F9' : '#DBEAFE'}
                    stroke={carry1Used ? '#64748B' : BLUE_1F}
                    strokeWidth="2.3"
                  />
                  <text
                    x="0"
                    y="4.5"
                    textAnchor="middle"
                    className="font-mono-num font-bold"
                    fontSize="13.5"
                    fill={carry1Used ? '#475569' : BLUE_1F}
                  >
                    {math.carry1}
                  </text>
                  {slashT > 0 && (
                    <line
                      x1="-9.5"
                      y1="9.5"
                      x2={lerp(-9.5, 9.5, slashT)}
                      y2={lerp(9.5, -9.5, slashT)}
                      stroke="#475569"
                      strokeWidth="2.6"
                      strokeLinecap="round"
                    />
                  )}
                </g>
              );
            })()}

            {carry1CopyDrop && (
              <g
                opacity={carry1CopyDrop.opacity}
                transform={`translate(${carry1CopyDrop.x}, ${carry1CopyDrop.y}) scale(${carry1CopyDrop.scale})`}
              >
                <circle cx="0" cy="0" r="11.5" fill={BLUE_1F} stroke="#FFFFFF" strokeWidth="2.2" />
                <text x="0" y="4.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="12.5" fill="#FFFFFF">
                  +{math.carry1}
                </text>
              </g>
            )}

            {/* 1F ONES1 */}
            {(step === 1 || step === 2 || (step === 3 && math.carry1 > 0 && p3 < 0.48)) && ones1Anim && (
              <g transform={`translate(${ones1Anim.x}, ${ones1Anim.y}) scale(${ones1Anim.scale})`}>
                <text
                  x="0"
                  y="0"
                  textAnchor="middle"
                  className="font-mono-num font-bold"
                  fontSize="36"
                  fill={BLUE_1F}
                  stroke="#FFFFFF"
                  strokeWidth="5"
                  paintOrder="stroke"
                >
                  {math.ones1}
                </text>
              </g>
            )}

            {/* 1F RAW TENS PROD (handles 1-digit '8' AND 2-digit '63' spilling into 백 COL_X[1]!) */}
            {rawTensAnim && (
              <g transform={`translate(${rawTensAnim.x}, ${rawTensAnim.y}) scale(${rawTensAnim.scaleX}, ${rawTensAnim.scaleY})`}>
                {digitsRawTens.map((digitChar, i) => {
                  const idxFromRight = digitsRawTens.length - 1 - i;
                  return (
                    <text
                      key={`brawt-${i}`}
                      x={-idxFromRight * COL_STEP}
                      y="0"
                      textAnchor="middle"
                      className="font-mono-num font-bold"
                      fontSize="36"
                      fill={BLUE_1F}
                      stroke="#FFFFFF"
                      strokeWidth="5"
                      paintOrder="stroke"
                    >
                      {digitChar}
                    </text>
                  );
                })}
              </g>
            )}

            {/* 1F COMPLETE FLOOR 1 (e.g. '6 8 6' in 98×67) */}
            {((step === 3 && (math.carry1 === 0 || p3 >= 0.48)) || step >= 4) && (
              <g>
                {math.digitsF1.map((d, idx) =>
                  d !== null ? (
                    <text
                      key={`bf1-${idx}`}
                      x={COL_X[idx]}
                      y="286"
                      textAnchor="middle"
                      className="font-mono-num font-bold"
                      fontSize={!math.mechanics.hasFloor2 && isChampion ? '40' : '36'}
                      fill={!math.mechanics.hasFloor2 && isChampion ? GOLD_SUM : BLUE_1F}
                      stroke={!math.mechanics.hasFloor2 && isChampion ? INK : '#FFFFFF'}
                      strokeWidth="5"
                      paintOrder="stroke"
                      style={
                        step === 3 && idx < 3 && floor1MorphScale !== 1
                          ? {
                              transform: `scale(${floor1MorphScale})`,
                              transformOrigin: `${COL_X[idx]}px 274px`,
                            }
                          : undefined
                      }
                    >
                      {d}
                    </text>
                  ) : null
                )}
              </g>
            )}

            {/* === 2F RED CARRY2 WITH USED SLASH '/' IN STEP 7+ === */}
            {carry2Anim && (() => {
              const carry2Used = (step === 7 && p7 >= 0.8) || step >= 8;
              const slashT =
                step === 7 && p7 >= 0.8
                  ? clamp01((p7 - 0.8) / 0.14)
                  : step >= 8
                  ? 1
                  : 0;
              return (
                <g
                  opacity={carry2Used ? 0.58 : 1}
                  transform={`translate(${carry2Anim.x}, ${carry2Anim.y}) scale(${carry2Anim.scale})`}
                >
                  <circle
                    cx="0"
                    cy="0"
                    r="11"
                    fill={carry2Used ? '#F1F5F9' : '#FEE2E2'}
                    stroke={carry2Used ? '#64748B' : RED_2F}
                    strokeWidth="2.2"
                  />
                  <text
                    x="0"
                    y="4"
                    textAnchor="middle"
                    className="font-mono-num font-bold"
                    fontSize="13"
                    fill={carry2Used ? '#475569' : RED_2F}
                  >
                    {math.carry2}
                  </text>
                  {slashT > 0 && (
                    <line
                      x1="-9"
                      y1="9"
                      x2={lerp(-9, 9, slashT)}
                      y2={lerp(9, -9, slashT)}
                      stroke="#64748B"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  )}
                </g>
              );
            })()}

            {carry2CopyDrop && (
              <g
                opacity={carry2CopyDrop.opacity}
                transform={`translate(${carry2CopyDrop.x}, ${carry2CopyDrop.y}) scale(${carry2CopyDrop.scale})`}
              >
                <circle cx="0" cy="0" r="11" fill={RED_2F} stroke="#FFFFFF" strokeWidth="2.2" />
                <text x="0" y="4" textAnchor="middle" className="font-mono-num font-bold" fontSize="12" fill="#FFFFFF">
                  +{math.carry2}
                </text>
              </g>
            )}

            {/* === 2F ROW (STEPS 4~9) === */}
            {step >= 4 && (
              <g>
                {step4WrongAnim &&
                  step4WrongAnim.map((item, idx) => (
                    <g key={`b4w-${idx}`} transform={`translate(${item.x}, ${item.y}) scale(${item.scale})`}>
                      <text
                        x="0"
                        y="0"
                        textAnchor="middle"
                        className="font-mono-num font-bold"
                        fontSize="36"
                        fill={RED_2F}
                        stroke="#FFFFFF"
                        strokeWidth="5"
                        paintOrder="stroke"
                      >
                        {item.char}
                      </text>
                    </g>
                  ))}

                {step === 5 && p5 < 0.38 && (
                  <g>
                    {splitDigitsRightAligned(math.prod2Ones, 4).map((d, idx) =>
                      d !== null ? (
                        <text
                          key={`b5pre-${idx}`}
                          x={COL_X[idx]}
                          y="346"
                          textAnchor="middle"
                          className="font-mono-num font-bold"
                          fontSize="36"
                          fill={RED_2F}
                          stroke="#FFFFFF"
                          strokeWidth="5"
                          paintOrder="stroke"
                        >
                          {d}
                        </text>
                      ) : null
                    )}
                  </g>
                )}

                {step5Shards.map((shard) => (
                  <polygon
                    key={`bsh-${shard.id}`}
                    points="-6,-4 5,-6 7,4 -4,6"
                    fill={RED_2F}
                    stroke="#FFFFFF"
                    strokeWidth="1.2"
                    opacity={shard.opacity}
                    transform={`translate(${shard.x}, ${shard.y}) rotate(${shard.rot})`}
                  />
                ))}

                {/* RED 0-BRICK AT (COL_X[3]=276, 333) */}
                {step >= 5 && (
                  <g
                    transform={`translate(${COL_X[3]}, ${step === 5 ? step5BrickY : 333}) scale(${
                      step === 5 ? step5BrickScale.x : 1
                    }, ${step === 5 ? step5BrickScale.y : 1})`}
                  >
                    <rect x="-22" y="-16" width="44" height="32" rx="5" fill="#FEE2E2" stroke={RED_2F} strokeWidth="2.8" />
                    <text x="0" y="9" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill={RED_2F}>
                      0
                    </text>
                  </g>
                )}

                {ones2Anim && step === 6 && (
                  <g transform={`translate(${ones2Anim.x}, ${ones2Anim.y}) scale(${ones2Anim.scale})`}>
                    <text
                      x="0"
                      y="0"
                      textAnchor="middle"
                      className="font-mono-num font-bold"
                      fontSize="36"
                      fill={RED_2F}
                      stroke="#FFFFFF"
                      strokeWidth="5"
                      paintOrder="stroke"
                    >
                      {math.ones2}
                    </text>
                  </g>
                )}

                {/* STEP 7 RAW TENS2 (handles 1-digit '6' AND 2-digit '45' spilling into 천 COL_X[0]!) */}
                {rawTens2Anim && (
                  <g transform={`translate(${rawTens2Anim.x}, ${rawTens2Anim.y}) scale(${rawTens2Anim.scale})`}>
                    {digitsRawTens2.map((digitChar, i) => (
                      <text
                        key={`brt2-${i}`}
                        x={-(digitsRawTens2.length - 1 - i) * COL_STEP}
                        y="0"
                        textAnchor="middle"
                        className="font-mono-num font-bold"
                        fontSize="36"
                        fill={RED_2F}
                        stroke="#FFFFFF"
                        strokeWidth="5"
                        paintOrder="stroke"
                      >
                        {digitChar}
                      </text>
                    ))}
                  </g>
                )}

                {/* 2F COMPLETE DIGITS (e.g. '4 9 0' next to 0-brick -> '4900') */}
                {step >= 7 &&
                  math.digitsF2Correct.map((d, idx) => {
                    if (idx >= 3 || d === null) return null;
                    const isStep7Tens = step === 7 && idx < 2;
                    const showTensNow = math.carry2 > 0 ? p7 >= 0.8 : p7 >= 0.72;
                    if (isStep7Tens && !showTensNow) return null;
                    return (
                      <text
                        key={`bf2c-${idx}`}
                        x={COL_X[idx]}
                        y="346"
                        textAnchor="middle"
                        className="font-mono-num font-bold"
                        fontSize="36"
                        fill={RED_2F}
                        stroke="#FFFFFF"
                        strokeWidth="5"
                        paintOrder="stroke"
                        style={
                          isStep7Tens && floor2TensMorphScale !== 1
                            ? {
                                transform: `scale(${floor2TensMorphScale})`,
                                transformOrigin: `${COL_X[idx]}px 334px`,
                              }
                            : undefined
                        }
                      >
                        {d}
                      </text>
                    );
                  })}
              </g>
            )}

            {/* === STEP 8~9 GOLD '+' + BAR 2 + GOLD ADDITION CARRIES + TOTAL === */}
            {(step === 8 || step === 9) && (() => {
              const isStep8Anim = step === 8;
              const plusY = isStep8Anim
                ? p8 < 0.38
                  ? 192
                  : p8 < 0.68
                  ? lerp(192, 333, easeInOutCubic((p8 - 0.38) / 0.3))
                  : 333
                : 333;
              const showGoldHalo = step === 9 || (isStep8Anim && p8 >= 0.68);
              const showDroppingPlus = !isStep8Anim || p8 >= 0.38;
              const barEndX = isStep8Anim
                ? p8 < 0.42
                  ? 22
                  : p8 < 0.68
                  ? lerp(22, 314, easeOutCubic((p8 - 0.42) / 0.26))
                  : 314
                : 314;

              return (
                <g>
                  {showGoldHalo && (
                    <circle
                      cx="36"
                      cy="333"
                      r={blinkOn ? 20 : 17}
                      fill="rgba(250, 204, 21, 0.28)"
                      stroke={GOLD_SUM}
                      strokeWidth="2"
                    />
                  )}
                  {showDroppingPlus && (
                    <text
                      x="36"
                      y={plusY + 12}
                      textAnchor="middle"
                      className="font-mono-num font-bold"
                      fontSize="34"
                      fill={INK}
                      stroke={showGoldHalo ? (blinkOn ? GOLD_SUM : '#FDE047') : '#FDE047'}
                      strokeWidth="6"
                      paintOrder="stroke"
                      style={{
                        transform: showGoldHalo && blinkOn ? 'scale(1.14)' : 'scale(1)',
                        transformOrigin: `36px ${plusY}px`,
                        transition: 'transform 200ms ease',
                      }}
                    >
                      +
                    </text>
                  )}

                  {barEndX > 24 && (
                    <>
                      <line x1="22" y1="364" x2={barEndX} y2="364" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
                      <line x1="22" y1="364" x2={barEndX} y2="364" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
                    </>
                  )}

                  {/* STEP 9 GOLD ADDITION CARRY CIRCLES (with slash once absorbed!) */}
                  {goldAdditionCarries.map((gc) => (
                    <g
                      key={`gcarry-${gc.targetColIdx}`}
                      opacity={gc.used ? 0.62 : 1}
                      transform={`translate(${gc.x}, ${gc.y}) scale(${gc.scale})`}
                    >
                      <circle
                        cx="0"
                        cy="0"
                        r="11"
                        fill={gc.targetColIdx < 0 ? '#D97706' : gc.used ? '#FEF9C3' : '#FEF08A'}
                        stroke={gc.targetColIdx < 0 ? '#FFFFFF' : '#D97706'}
                        strokeWidth="2.2"
                      />
                      <text
                        x="0"
                        y="4"
                        textAnchor="middle"
                        className="font-mono-num font-bold"
                        fontSize="12.5"
                        fill={gc.targetColIdx < 0 ? '#FFFFFF' : '#92400E'}
                      >
                        {gc.targetColIdx < 0 ? `+${gc.value}` : gc.value}
                      </text>
                      {gc.slashT > 0 && (
                        <line
                          x1="-9"
                          y1="9"
                          x2={lerp(-9, 9, gc.slashT)}
                          y2={lerp(9, -9, gc.slashT)}
                          stroke="#92400E"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                        />
                      )}
                    </g>
                  ))}

                  {/* STEP 9 RIGHT-TO-LEFT TOTAL */}
                  {math.digitsTotal.map((d, idx) => {
                    if (d === null || step !== 9) return null;
                    const rtlRank = math.totalColsRtl.indexOf(idx);
                    if (rtlRank === -1) return null;
                    const revealAt = rtlRank * step9Seg + step9Seg * 0.48;
                    if (p9 < revealAt) return null;
                    const popT = clamp01((p9 - revealAt) / 0.12);
                    const popScale = 1 + Math.sin(popT * Math.PI) * 0.28;

                    return (
                      <g key={`btot-${idx}`}>
                        {rtlRank === step9ActiveK && popT < 0.9 && (
                          <circle cx={COL_X[idx]} cy="400" r="23" fill="none" stroke={GOLD_SUM} strokeWidth="2.5" strokeDasharray="4 3" />
                        )}
                        <text
                          x={COL_X[idx]}
                          y="414"
                          textAnchor="middle"
                          className="font-mono-num font-bold"
                          fontSize="42"
                          fill={GOLD_SUM}
                          stroke={INK}
                          strokeWidth="6"
                          paintOrder="stroke"
                          style={{
                            transform: `scale(${popScale})`,
                            transformOrigin: `${COL_X[idx]}px 402px`,
                          }}
                        >
                          {d}
                        </text>
                      </g>
                    );
                  })}
                </g>
              );
            })()}

            {/* STEP 3 STRETCHY ARMS */}
            {showStep3BonkArm && (
              <g>
                <path
                  d={`M ${bonkCurve.p0x} ${bonkCurve.p0y} Q ${bonkCurve.cpx} ${bonkCurve.cpy} ${bonkCurve.endX} ${bonkCurve.endY}`}
                  fill="none"
                  stroke={INK}
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <circle cx={bonkCurve.endX} cy={bonkCurve.endY} r="6.5" fill="#FDE047" stroke={INK} strokeWidth="2.2" />
              </g>
            )}

            {showStep3FetchArm && (
              <g>
                <line
                  x1={step3ShoulderX}
                  y1={step3ShoulderY}
                  x2={fetchEndX}
                  y2={fetchEndY}
                  stroke={INK}
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <circle cx={fetchEndX} cy={fetchEndY} r="5.5" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
              </g>
            )}

            {/* JOLLAMAN */}
            <g
              transform={`translate(${jollaTransform.x}, ${jollaTransform.y}) rotate(${jollaTransform.rotate}) scale(${jollaTransform.scaleX}, ${jollaTransform.scaleY})`}
            >
              {isChampion && (
                <path d="M -14 22 Q 0 13 14 22 L 20 38 L -20 38 Z" fill="#EF4444" stroke={INK} strokeWidth="2" />
              )}

              {!isChampion && (
                <path d="M -13 -5 L -22 -9 M -13 -3 L -21 -1" stroke="#7C3AED" strokeWidth="2.8" strokeLinecap="round" />
              )}

              <circle
                cx="0"
                cy="0"
                r="14"
                fill="#FFFFFF"
                stroke={isChampion ? GOLD_SUM : INK}
                strokeWidth="2.8"
              />

              <path
                d="M 0 -14 C -2 -23, 8 -23, 5 -14"
                fill="none"
                stroke={isChampion ? GOLD_SUM : INK}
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
              ) : (
                <>
                  <circle cx="-4.5" cy="0" r="1.9" fill={INK} />
                  <circle cx="4.5" cy="0" r="1.9" fill={INK} />
                  <path d="M -4 5.5 Q 0 9 4 5.5" fill="none" stroke={INK} strokeWidth="1.8" strokeLinecap="round" />
                </>
              )}

              {step === 6 && (
                <rect x="4" y="2" width="7" height="3.2" rx="0.8" fill="#FEF3C7" stroke="#D97706" strokeWidth="0.9" transform="rotate(-12 7 3)" />
              )}

              <line x1="0" y1="14" x2="0" y2="38" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="4" strokeLinecap="round" />
              {!(showStep3BonkArm || showStep3FetchArm) && (
                <line
                  x1="0"
                  y1="21"
                  x2={
                    (step === 1 && p < 0.2) || (step === 3 && p3 >= 0.76) || step === 9
                      ? -18
                      : isChampion
                      ? -16
                      : -14
                  }
                  y2={
                    step === 9
                      ? -4
                      : step === 1 && p < 0.2
                      ? 6
                      : step === 3 && p3 >= 0.76
                      ? 4
                      : isChampion
                      ? 10
                      : 28
                  }
                  stroke={isChampion ? GOLD_SUM : INK}
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              )}
              <line
                x1="0"
                y1="21"
                x2={(step === 1 && p < 0.2) || (step === 3 && p3 >= 0.76) || step === 9 ? 18 : isChampion ? 18 : 15}
                y2={step === 9 ? 6 : step === 1 && p < 0.2 ? -4 : step === 3 && p3 >= 0.76 ? 4 : isChampion ? 4 : 15}
                stroke={isChampion ? GOLD_SUM : INK}
                strokeWidth="3"
                strokeLinecap="round"
              />
              <line x1="0" y1="38" x2="-9" y2="54" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="3.2" strokeLinecap="round" />
              <line x1="0" y1="38" x2="9" y2="54" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="3.2" strokeLinecap="round" />
              <ellipse cx="-10" cy="56" rx="5.5" ry="3" fill={isChampion ? GOLD_SUM : '#7C3AED'} stroke={isChampion ? '#FFFFFF' : INK} strokeWidth="1.2" />
              <ellipse cx="10" cy="56" rx="5.5" ry="3" fill={isChampion ? GOLD_SUM : '#7C3AED'} stroke={isChampion ? '#FFFFFF' : INK} strokeWidth="1.2" />
            </g>

            {/* Bottom TIP Bar */}
            <g transform="translate(12, 438)">
              <rect x="0" y="0" width="336" height="32" rx="6" fill="#0F172A" stroke="#334155" strokeWidth="1.6" />
              <text x="168" y="20" textAnchor="middle" className="font-game" fontSize="10.5" fill={GOLD_SUM}>
                {activeMeta.tipBar}
              </text>
            </g>
          </svg>
        </div>

        {/* Single-row Compact Control Bar only (no step tiles below) */}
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
      </div>
    </div>
  );
};
