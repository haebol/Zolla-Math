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
  previewMode?: boolean;
  previewPaused?: boolean;
  playbackSpeed?: number;
  normalSpeedOnCarryBonk?: boolean;
  skipFloor2ShiftTrap?: boolean;
  bareStage?: boolean;
  externalPlaying?: boolean;
  externalSoundEnabled?: boolean;
  holdAtEnd?: boolean;
  onAnimationEnd?: () => void;
  replayToken?: number;
  globalEnglish?: boolean;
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

// Dynamic 4-column [천, 백, 십, 일] or 5-column [만, 천, 백, 십, 일] grid
const COL_X_4 = [90, 152, 214, 276] as const;
const COL_X_5 = [74, 126, 178, 230, 282] as const;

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
  previewMode = false,
  previewPaused = false,
  playbackSpeed = 1,
  normalSpeedOnCarryBonk = false,
  skipFloor2ShiftTrap = false,
  bareStage = false,
  externalPlaying,
  externalSoundEnabled,
  holdAtEnd = false,
  onAnimationEnd,
  replayToken = 0,
  globalEnglish = false,
}) => {
  const [numA, setNumA] = useState<number>(() => clampMulOperands(initialNumA, initialNumB).a);
  const [numB, setNumB] = useState<number>(() => clampMulOperands(initialNumA, initialNumB).b);
  const [step, setStep] = useState<MulBibleStepNum>(previewMode ? 1 : 0);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [slowMode, setSlowMode] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(!previewMode);
  const [blinkOn, setBlinkOn] = useState<boolean>(true);
  const [animProgress, setAnimProgress] = useState<number>(0);

  const effectiveSound =
    externalSoundEnabled !== undefined ? externalSoundEnabled : soundEnabled && !previewMode;
  const effectivePlaying =
    externalPlaying !== undefined ? externalPlaying : isPlaying && !previewPaused;

  const animAudioCueRef = useRef<Set<string>>(new Set());
  const animProgressRef = useRef<number>(0);
  const pendingSeekProgressRef = useRef<number | null>(null);
  const lastAnimStepKeyRef = useRef<string>('');
  const onAnimationEndRef = useRef<(() => void) | undefined>(onAnimationEnd);
  onAnimationEndRef.current = onAnimationEnd;
  const endedFiredRef = useRef<boolean>(false);

  const math = useMemo(
    () => analyzeMulBible(numA, numB, { skipFloor2ShiftTrap }),
    [numA, numB, skipFloor2ShiftTrap]
  );

  useEffect(() => {
    const clamped = clampMulOperands(initialNumA, initialNumB);
    pendingSeekProgressRef.current = 0;
    animProgressRef.current = 0;
    lastAnimStepKeyRef.current = '';
    animAudioCueRef.current.clear();
    endedFiredRef.current = false;
    setNumA(clamped.a);
    setNumB(clamped.b);
    setStep(previewMode ? 1 : 0);
    setAnimProgress(0);
    setIsPlaying(true);
  }, [initialNumA, initialNumB, previewMode, skipFloor2ShiftTrap, replayToken]);

  // Keep current step valid when switching between 2-digit and 1-digit multiplier presets (e.g. 27x4)
  useEffect(() => {
    if (!math.activeSteps.includes(step)) {
      setStep(0);
    }
  }, [math.activeSteps, step]);

  const COL_X = math.colCount === 5 ? COL_X_5 : COL_X_4;
  const COL_STEP = math.colCount === 5 ? 52 : 62;
  const colLabels =
    math.colCount === 5
      ? globalEnglish
        ? (['10K', '1K', 'H', 'T', 'O'] as const)
        : (['만', '천', '백', '십', '일'] as const)
      : globalEnglish
      ? (['1K', 'H', 'T', 'O'] as const)
      : (['천', '백', '십', '일'] as const);
  const onesCol = math.onesCol;
  const tensCol = math.tensCol;
  const hundCol = math.hundCol;
  const thouCol = math.thouCol;

  const isMidZeroTrap = math.hasHundredsA && math.a1 === 0 && math.carry1 > 0;
  const skipStep3Mistake = math.hasHundredsA && math.mechanics.hasFloor2 && !isMidZeroTrap;
  const carry1TargetY = math.mechanics.hasFloor2 ? 90 : 76;
  const carry2TargetY = 65;

  // Step 3 timeline thresholds (shifted earlier & smoother when bonk/siren intro is skipped)
  const s3ReachStart = skipStep3Mistake ? 0.04 : 0.16;
  const s3PullStart = skipStep3Mistake ? 0.14 : 0.24;
  const s3PullEnd = skipStep3Mistake ? 0.36 : 0.44;
  const s3MorphAt = skipStep3Mistake ? 0.42 : 0.48;
  const s3ArmRetractEnd = skipStep3Mistake ? 0.44 : 0.52;
  const s3Carry1HStart = skipStep3Mistake ? 0.46 : 0.52;
  const s3HopStart = skipStep3Mistake ? 0.48 : 0.54;
  const s3VictoryPoseAt = skipStep3Mistake ? 0.68 : 0.76;

  const stepsMeta = useMemo<StepMeta[]>(() => {
    const isOneFloor = !math.mechanics.hasFloor2;
    const is3Digit = math.hasHundredsA;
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
          : `2단계(파랑) · ${math.b0}×${math.a1}=${math.rawTensProd}! 자리 맞춰 십의 자리 아래로 쿵!!`,
      },
      {
        step: 3,
        shortTitle: isOneFloor
          ? math.carry1 > 0
            ? '꿀밤→합체!'
            : '확인!'
          : skipStep3Mistake
          ? math.carry1 > 0
            ? '올림 합체✓'
            : '십 확인✓'
          : '꿀밤→사용✓',
        tipBar:
          math.carry1 > 0
            ? is3Digit
              ? skipStep3Mistake
                ? math.carry1H > 0
                  ? `3단계(파랑) · ${math.rawTensProd}+올림 ${math.carry1}=${math.tensWithCarry} 합체 → ${math.tens1Digit} 남고 ${math.carry1H}은 백의 올림!`
                  : `3단계(파랑) · ${math.rawTensProd}+올림 ${math.carry1}=${math.tensWithCarry} 합체 → 올림 ${math.carry1} 사용 완료 /!`
                : math.carry1H > 0
                ? `3단계(파랑) · 꿀밤! ${math.rawTensProd}+${math.carry1}=${math.tensWithCarry} → ${math.tens1Digit} 남고 ${math.carry1H}은 백의 올림!`
                : isMidZeroTrap
                ? `3단계(파랑) · 경광등+꿀밤! 0×${math.b0}=0이어도 올림 ${math.carry1} 생존 → 0+${math.carry1}=${math.tensWithCarry}!!`
                : `3단계(파랑) · 꿀밤! ${math.rawTensProd}+${math.carry1}=${math.tensWithCarry} 합체 → 올림 ${math.carry1} 사용 완료 /!`
              : `3단계(파랑) · 꿀밤! 올림 ${math.carry1} 합쳐 ${math.floor1} 완성 → 올림 ${math.carry1} 사용 완료 /!`
            : is3Digit
            ? `3단계(파랑) · 십의 자리 ${math.tens1Digit} 확인 완료! 이제 백의 자리로!`
            : `3단계(파랑) · 파란 1층 ${math.floor1} 완성!`,
      },
      {
        step: 3.5,
        shortTitle: `백 ${math.b0}×${math.a2}`,
        tipBar:
          math.carry1H > 0
            ? `1층 백의 자리 · ${math.b0}×${math.a2}=${math.rawHundProd}에 백의 올림 ${math.carry1H} 합쳐 ${math.floor1} 완성!`
            : `1층 백의 자리 · ${math.b0}×${math.a2}=${math.rawHundProd} 착지 → 파란 1층 ${math.floor1} 완성!`,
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
            ? skipFloor2ShiftTrap
              ? `6단계(빨강) · 일의 자리 0 벽돌 깔고, ${math.a0}×${math.b1}=${math.prod2Ones}! 백의 올림 ${math.carry2} 위로, ${math.ones2}는 십의 자리로!`
              : `6단계(빨강) · ${math.a0}×${math.b1}=${math.prod2Ones}! 백의 올림 ${math.carry2} 위로, ${math.ones2}는 0 옆으로!`
            : skipFloor2ShiftTrap
            ? `6단계(빨강) · 일의 자리 0 벽돌 깔고, ${math.a0}×${math.b1}=${math.prod2Ones} 십의 자리에 착지!`
            : `6단계(빨강) · ${math.prod2Ones}을 0 벽돌 왼쪽 바른 자리에 착지!`,
      },
      {
        step: 7,
        shortTitle: `위로 ${math.b1}×${math.a1}`,
        tipBar:
          math.carry2 > 0
            ? is3Digit
              ? math.carry2H > 0
                ? `7단계(빨강) · ${math.rawTens2}+올림 ${math.carry2}=${math.floor2TensWithCarry} → ${math.tens2Digit} 남고 ${math.carry2H}은 천의 올림!`
                : `7단계(빨강) · ${math.rawTens2}+올림 ${math.carry2}=${math.floor2TensWithCarry} → 사용 완료 /!`
              : `7단계(빨강) · ${math.rawTens2}+올림 ${math.carry2}=${math.floor2TensWithCarry} → ${math.floor2Full} 완성 · 사용 완료 /!`
            : is3Digit
            ? isMidZeroTrap
              ? `7단계(빨강) · ${math.b1}×0=0! 가운데 0 빼먹지 말고 백의 자리에 0 착지!`
              : `7단계(빨강) · 십의 자리 ${math.b1}×${math.a1}=${math.rawTens2} 백의 자리에 착지!`
            : `7단계(빨강) · 빨간 2층 ${math.floor2Full} 완성!`,
      },
      {
        step: 7.5,
        shortTitle: `2층 ${math.b1}×${math.a2}`,
        tipBar:
          math.carry2H > 0
            ? `2층 백의 자리 · ${math.b1}×${math.a2}=${math.rawHund2}+올림 ${math.carry2H}=${math.hund2WithCarry} → ${math.floor2Full} 완성!`
            : `2층 백의 자리 · ${math.b1}×${math.a2}=${math.rawHund2} 천의 자리 착지 → 2층 ${math.floor2Full} 완성!`,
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
  }, [math, skipStep3Mistake, skipFloor2ShiftTrap, isMidZeroTrap]);

  const activeMeta = useMemo(
    () => stepsMeta.find((m) => m.step === step) ?? stepsMeta[0],
    [stepsMeta, step]
  );

  const digitsRawTens = useMemo(() => String(math.rawTensProd).split(''), [math.rawTensProd]);
  const digitsRawHund = useMemo(() => String(math.rawHundProd).split(''), [math.rawHundProd]);
  const digitsRawTens2 = useMemo(() => String(math.rawTens2).split(''), [math.rawTens2]);
  const digitsRawHund2 = useMemo(() => String(math.rawHund2).split(''), [math.rawHund2]);

  // Unlock Web Audio on interaction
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

    if (!effectivePlaying) return;

    const baseMs =
      step === 0
        ? 1400
        : step === 3
        ? math.hasHundredsA && math.carry1 === 0
          ? 420
          : 3000
        : step === 3.5 || step === 7.5
        ? 3400
        : step === 8
        ? 2800
        : step === 7
        ? 4000
        : step === 9
        ? math.mechanics.hasAddCarry
          ? 5600
          : 4000
        : step === 5
        ? 3600
        : 3400;
    const isErrorFixBonkStep =
      normalSpeedOnCarryBonk && step === 3 && math.carry1 > 0 && !skipStep3Mistake;
    const isCarryAddMorphStep =
      (step === 3 && math.carry1 > 0) ||
      (step === 3.5 && math.carry1H > 0) ||
      (step === 7 && math.carry2 > 0) ||
      (step === 7.5 && math.carry2H > 0) ||
      (step === 9 && math.mechanics.hasAddCarry);
    const speedDivisor = isErrorFixBonkStep
      ? 1
      : isCarryAddMorphStep
      ? Math.min(Math.max(0.25, playbackSpeed), 1.05)
      : Math.max(0.25, playbackSpeed);
    const rawDurationMs = previewMode
      ? baseMs * 0.72
      : slowMode
      ? baseMs * 1.8
      : baseMs;
    const durationMs = rawDurationMs / speedDivisor;
    const isFinalStep =
      step === math.activeSteps[math.activeSteps.length - 1];
    const isSnappyNoCarryStep =
      math.hasHundredsA && math.carry1 === 0 && (step === 2 || step === 3);
    const rawHoldMs = previewMode
      ? 120
      : step === 0
      ? 200
      : isSnappyNoCarryStep
      ? slowMode
        ? 350
        : 120
      : isFinalStep
      ? slowMode
        ? 1600
        : 900
      : slowMode
      ? 900
      : 450;
    const baseHoldMs = rawHoldMs / speedDivisor;
    const holdMs = isFinalStep && holdAtEnd ? Math.max(baseHoldMs, 1000) : baseHoldMs;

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
      if (isFinalStep && holdAtEnd) {
        if (!endedFiredRef.current) {
          holdTimer = window.setTimeout(() => {
            endedFiredRef.current = true;
            onAnimationEndRef.current?.();
          }, holdMs);
        }
        return;
      }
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

      if (effectiveSound) {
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
            if (skipStep3Mistake) {
              if (prog >= s3PullStart) fireOnce('b_s3_fetch', 'whoosh', s3PullStart);
              if (prog >= s3MorphAt) fireOnce('b_s3_morph', 'ding', s3MorphAt);
              if (math.carry1H > 0 && prog >= s3Carry1HStart + 0.02) {
                fireOnce('b_s3_c1h', 'pop', s3Carry1HStart + 0.02);
              }
            } else {
              if (prog >= 0.02) fireOnce('b_s3_reach', 'whoosh', 0.02);
              if (prog >= 0.04) fireOnce('b_s3_siren', 'siren', 0.04);
              if (prog >= 0.07) fireOnce('b_s3_bonk', 'bonk', 0.07);
              if (prog >= 0.22) fireOnce('b_s3_fetch', 'whoosh', 0.22);
              if (prog >= 0.48) fireOnce('b_s3_morph', 'ding', 0.48);
              if (math.carry1H > 0 && prog >= 0.54) fireOnce('b_s3_c1h', 'pop', 0.54);
            }
          } else {
            if (prog >= 0.2) fireOnce('b_s3_clean', 'ding', 0.2);
          }
          if (!math.mechanics.hasFloor2 && !math.hasHundredsA && prog >= 0.72) {
            fireOnce('b_s3_fanfare', 'fanfare', 0.72);
          }
        } else if (step === 3.5) {
          if (prog >= 0.04) fireOnce('b_s35_jump', 'jump', 0.04);
          if (prog >= 0.2) fireOnce('b_s35_hit', 'bonk', 0.2);
          if (prog >= 0.34) fireOnce('b_s35_pop', 'pop', 0.34);
          if (math.carry1H > 0 && prog >= 0.62) fireOnce('b_s35_fetch', 'whoosh', 0.62);
          if (prog >= (math.carry1H > 0 ? 0.8 : 0.74)) fireOnce('b_s35_land', 'ding', math.carry1H > 0 ? 0.8 : 0.74);
          if (!math.mechanics.hasFloor2 && prog >= 0.84) fireOnce('b_s35_fanfare', 'fanfare', 0.84);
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
          if (skipFloor2ShiftTrap && prog >= 0.16) fireOnce('b_s6_zthud', 'thud', 0.16);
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
          if (math.carry2H > 0 && prog >= 0.82) fireOnce('b_s7_c2h', 'pop', 0.82);
        } else if (step === 7.5) {
          if (prog >= 0.04) fireOnce('b_s75_jump', 'jump', 0.04);
          if (prog >= 0.2) fireOnce('b_s75_hit', 'bonk', 0.2);
          if (prog >= 0.34) fireOnce('b_s75_pop', 'pop', 0.34);
          if (math.carry2H > 0 && prog >= 0.62) fireOnce('b_s75_fetch', 'whoosh', 0.62);
          if (prog >= (math.carry2H > 0 ? 0.8 : 0.74)) fireOnce('b_s75_land', 'ding', math.carry2H > 0 ? 0.8 : 0.74);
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
    effectivePlaying,
    previewMode,
    slowMode,
    playbackSpeed,
    normalSpeedOnCarryBonk,
    effectiveSound,
    math.numA,
    math.numB,
    math.hasHundredsA,
    math.carry1,
    math.carry1H,
    math.carry2,
    math.carry2H,
    math.mechanics.hasFloor2,
    math.mechanics.hasAddCarry,
    math.totalColsRtl,
    math.addCols,
    math.activeSteps,
    skipStep3Mistake,
    s3PullStart,
    s3MorphAt,
    s3Carry1HStart,
    holdAtEnd,
    replayToken,
  ]);

  // Blink timer for Step 3 carry bonk siren, Step 5 red siren & Steps 8~9 gold '+'
  useEffect(() => {
    const needsBlink = (step === 3 && math.carry1 > 0 && !skipStep3Mistake) || step === 5 || step === 8 || step === 9;
    if (!needsBlink) {
      setBlinkOn(true);
      return;
    }
    const id = window.setInterval(() => setBlinkOn((v) => !v), 320);
    return () => window.clearInterval(id);
  }, [step, math.carry1, skipStep3Mistake]);

  useEffect(() => {
    if (!isModal || previewMode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isModal, previewMode, onClose]);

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
    (!math.mechanics.hasFloor2 &&
      ((math.hasHundredsA && step === 3.5 && animProgress >= 0.84) ||
        (!math.hasHundredsA && step === 3 && animProgress >= 0.72)));

  // Per-step normalized progress
  const p = step === 1 ? animProgress : step > 1 ? 1 : 0;
  const p2 = step === 2 ? animProgress : step > 2 ? 1 : 0;
  const p3 = step === 3 ? animProgress : step > 3 ? 1 : 0;
  const p35 = step === 3.5 ? animProgress : step > 3.5 ? 1 : 0;
  const p4 = step === 4 ? animProgress : 0;
  const p5 = step === 5 ? animProgress : 0;
  const p6 = step === 6 ? animProgress : 0;
  const p7 = step === 7 ? animProgress : step > 7 ? 1 : 0;
  const p75 = step === 7.5 ? animProgress : step > 7.5 ? 1 : 0;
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
      return { x: lerp(316, COL_X[onesCol] + 10, t), y: lerp(318, 220, t), rotate: lerp(0, -26, t) };
    }
    if (p2 < 0.4) {
      const t = easeInOutCubic((p2 - 0.18) / 0.22);
      return { x: lerp(COL_X[onesCol] + 10, 316, t), y: lerp(220, 318, t), rotate: lerp(-26, 0, t) };
    }
    return { x: 316, y: 318, rotate: 0 };
  }, [p2, COL_X, onesCol]);

  // === STEP 3 CARRY PULL FROM (316, 318) (+ OPTIONAL BONK FOR 1F/2-DIGIT) ===
  const jollaStep3 = useMemo(() => {
    if (math.carry1 === 0) {
      return { x: 316, y: 318, rotate: 0, bonkExt: 0, fetchReach: 0, fetchPullY: carry1TargetY };
    }
    let x = 316;
    let y = 318;
    let rotate = 0;

    if (skipStep3Mistake) {
      if (p3 >= s3PullStart && p3 < s3PullEnd) {
        const t = clamp01((p3 - s3PullStart) / (s3PullEnd - s3PullStart));
        x = lerp(316, 321, Math.sin(t * Math.PI));
        rotate = lerp(0, 11, Math.sin(t * Math.PI));
      } else if (p3 >= s3HopStart) {
        const t = clamp01((p3 - s3HopStart) / 0.3);
        y = 318 - Math.sin(t * Math.PI) * 10;
      }

      let fetchReach = 0;
      if (p3 >= s3ReachStart && p3 < s3PullStart) {
        fetchReach = easeOutCubic((p3 - s3ReachStart) / (s3PullStart - s3ReachStart));
      } else if (p3 >= s3PullStart && p3 < s3PullEnd) {
        fetchReach = 1;
      } else if (p3 >= s3PullEnd && p3 < s3ArmRetractEnd) {
        fetchReach = 1 - easeInOutCubic((p3 - s3PullEnd) / (s3ArmRetractEnd - s3PullEnd));
      }

      const fetchPullY =
        p3 < s3PullStart
          ? carry1TargetY
          : p3 < s3PullEnd
          ? lerp(carry1TargetY, 256, easeInOutCubic((p3 - s3PullStart) / (s3PullEnd - s3PullStart)))
          : lerp(256, 276, easeOutCubic((p3 - s3PullEnd) / 0.06));

      return { x, y, rotate, bonkExt: 0, fetchReach, fetchPullY };
    }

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
        ? carry1TargetY
        : p3 < 0.44
        ? lerp(carry1TargetY, 256, easeInOutCubic((p3 - 0.24) / 0.2))
        : lerp(256, 276, easeOutCubic((p3 - 0.44) / 0.06));

    return { x, y, rotate, bonkExt, fetchReach, fetchPullY };
  }, [math.carry1, p3, skipStep3Mistake, s3ReachStart, s3PullStart, s3PullEnd, s3ArmRetractEnd, s3HopStart, carry1TargetY]);

  // === STEP 3.5 (1F HUNDREDS a2 * b0) + OPTIONAL carry1H PULL ===
  const jollaStep35 = useMemo(() => {
    const idleX = 316;
    const idleY = 318;
    let x = idleX;
    let y = idleY;
    let rotate = 0;
    let fetchReach = 0;
    let fetchPullY = carry1TargetY;

    if (p35 < 0.18) {
      const t = easeOutCubic(p35 / 0.18);
      x = lerp(idleX, COL_X[onesCol] + 4, t);
      y = lerp(idleY, 218, t);
      rotate = lerp(0, -30, t);
    } else if (p35 < 0.4) {
      const t = easeInOutCubic((p35 - 0.18) / 0.22);
      x = lerp(COL_X[onesCol] + 4, idleX, t);
      y = lerp(218, idleY, t);
      rotate = lerp(-30, 0, t);
    } else if (math.carry1H > 0) {
      if (p35 >= 0.56 && p35 < 0.64) {
        fetchReach = easeOutCubic((p35 - 0.56) / 0.08);
      } else if (p35 >= 0.64 && p35 < 0.8) {
        fetchReach = 1;
        const t = easeInOutCubic((p35 - 0.64) / 0.16);
        fetchPullY = lerp(carry1TargetY, 256, t);
        x = lerp(idleX, idleX + 4, Math.sin(t * Math.PI));
      } else if (p35 >= 0.8 && p35 < 0.88) {
        fetchReach = 1 - easeInOutCubic((p35 - 0.8) / 0.08);
        fetchPullY = 276;
      }
    }
    if (isChampion && p35 >= 0.84) {
      const t = clamp01((p35 - 0.84) / 0.16);
      y = idleY - Math.sin(t * Math.PI) * 10;
    }
    return { x, y, rotate, fetchReach, fetchPullY };
  }, [p35, math.carry1H, COL_X, onesCol, isChampion, carry1TargetY]);

  // === STEP 4 & 6 DIAGONAL JUMP FROM LEFT -> HITS b1 -> HITS a0 ===
  const step46P = step === 4 ? p4 : p6;
  const step46IdleX = math.colCount === 5 ? 92 : 124;
  const jollaStep46 = useMemo(() => {
    const hitX = COL_X[tensCol] - 14;
    if (step46P < 0.18) {
      const t = easeOutCubic(step46P / 0.18);
      return { x: lerp(step46IdleX, hitX, t), y: lerp(304, 222, t), rotate: lerp(0, 26, t) };
    }
    if (step46P < 0.4) {
      const t = easeInOutCubic((step46P - 0.18) / 0.22);
      return { x: lerp(hitX, step46IdleX, t), y: lerp(222, 304, t), rotate: lerp(26, 0, t) };
    }
    return { x: step46IdleX, y: 304, rotate: 0 };
  }, [step46P, COL_X, tensCol, step46IdleX]);

  // === STEP 7 STRAIGHT-UP JUMP UNDER b1 -> b1 HITS a1 ===
  const step75IdleX = COL_X[onesCol] + (math.colCount === 5 ? 26 : 32);
  const step7LandX = math.hasHundredsA ? step75IdleX : step46IdleX;
  const jollaStep7 = useMemo(() => {
    const b1X = COL_X[tensCol];
    if (p7 < 0.1) {
      const t = easeOutCubic(p7 / 0.1);
      return { x: lerp(step46IdleX, b1X, t), y: lerp(304, 290, t) - Math.sin(t * Math.PI) * 14 };
    }
    if (p7 < 0.24) {
      const t = easeOutCubic((p7 - 0.1) / 0.14);
      return { x: b1X, y: lerp(290, 224, t) };
    }
    if (p7 < 0.42) {
      const t = easeInOutCubic((p7 - 0.24) / 0.18);
      return { x: lerp(b1X, step7LandX, t), y: lerp(224, 304, t) };
    }
    if (!math.hasHundredsA && math.carry2 > 0 && p7 >= 0.78) {
      const t = clamp01((p7 - 0.78) / 0.22);
      return { x: step7LandX, y: 304 - Math.sin(t * Math.PI) * 10 };
    }
    return { x: step7LandX, y: 304 };
  }, [p7, COL_X, tensCol, step46IdleX, step7LandX, math.hasHundredsA, math.carry2]);

  // === STEP 7.5 (2F HUNDREDS a2 * b1) + OPTIONAL carry2H PULL ===
  const jollaStep75 = useMemo(() => {
    let x = step75IdleX;
    let y = 304;
    let rotate = 0;
    let fetchReach = 0;
    let fetchPullY = carry2TargetY;
    const hitX = COL_X[tensCol] + 10;

    if (p75 < 0.18) {
      const t = easeOutCubic(p75 / 0.18);
      x = lerp(step75IdleX, hitX, t);
      y = lerp(304, 220, t);
      rotate = lerp(0, -24, t);
    } else if (p75 < 0.4) {
      const t = easeInOutCubic((p75 - 0.18) / 0.22);
      x = lerp(hitX, step75IdleX, t);
      y = lerp(220, 304, t);
      rotate = lerp(-24, 0, t);
    } else if (math.carry2H > 0) {
      if (p75 >= 0.56 && p75 < 0.64) {
        fetchReach = easeOutCubic((p75 - 0.56) / 0.08);
      } else if (p75 >= 0.64 && p75 < 0.8) {
        fetchReach = 1;
        const t = easeInOutCubic((p75 - 0.64) / 0.16);
        fetchPullY = lerp(carry2TargetY, 320, t);
        x = lerp(step75IdleX, step75IdleX + 4, Math.sin(t * Math.PI));
      } else if (p75 >= 0.8 && p75 < 0.88) {
        fetchReach = 1 - easeInOutCubic((p75 - 0.8) / 0.08);
        fetchPullY = 338;
      }
    }
    return { x, y, rotate, fetchReach, fetchPullY };
  }, [p75, math.carry2H, COL_X, tensCol, step75IdleX, carry2TargetY]);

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
  }, [p9, step9Seg, math.totalColsRtl, COL_X]);

  // Recoil offsets for numB (b0 at onesCol, b1 at tensCol) & numA (a0 at onesCol, a1 at tensCol, a2 at hundCol)
  const b0Offset = useMemo(() => {
    if (step === 1) {
      if (p >= 0.17 && p < 0.29) return { x: 0, y: lerp(0, -52, easeOutCubic((p - 0.17) / 0.12)) };
      if (p >= 0.29 && p < 0.43) return { x: 0, y: lerp(-52, 0, easeInOutCubic((p - 0.29) / 0.14)) };
    }
    if (step === 2) {
      if (p2 >= 0.18 && p2 < 0.33) {
        const t = easeOutCubic((p2 - 0.18) / 0.15);
        return { x: lerp(0, -COL_STEP * 0.78, t), y: lerp(0, -54, t) };
      }
      if (p2 >= 0.33 && p2 < 0.52) {
        const t = easeInOutCubic((p2 - 0.33) / 0.19);
        return { x: lerp(-COL_STEP * 0.78, 0, t), y: lerp(-54, 0, t) };
      }
    }
    if (step === 3.5) {
      if (p35 >= 0.18 && p35 < 0.33) {
        const t = easeOutCubic((p35 - 0.18) / 0.15);
        return { x: lerp(0, -COL_STEP * 1.78, t), y: lerp(0, -54, t) };
      }
      if (p35 >= 0.33 && p35 < 0.52) {
        const t = easeInOutCubic((p35 - 0.33) / 0.19);
        return { x: lerp(-COL_STEP * 1.78, 0, t), y: lerp(-54, 0, t) };
      }
    }
    return { x: 0, y: 0 };
  }, [step, p, p2, p35, COL_STEP]);

  const b1Offset = useMemo(() => {
    if (step === 4 || step === 6) {
      if (step46P >= 0.18 && step46P < 0.33) {
        const t = easeOutCubic((step46P - 0.18) / 0.15);
        return { x: lerp(0, COL_STEP * 0.78, t), y: lerp(0, -54, t) };
      }
      if (step46P >= 0.33 && step46P < 0.52) {
        const t = easeInOutCubic((step46P - 0.33) / 0.19);
        return { x: lerp(COL_STEP * 0.78, 0, t), y: lerp(-54, 0, t) };
      }
    }
    if (step === 7) {
      if (p7 >= 0.22 && p7 < 0.34) return { x: 0, y: lerp(0, -52, easeOutCubic((p7 - 0.22) / 0.12)) };
      if (p7 >= 0.34 && p7 < 0.48) return { x: 0, y: lerp(-52, 0, easeInOutCubic((p7 - 0.34) / 0.14)) };
    }
    if (step === 7.5) {
      if (p75 >= 0.18 && p75 < 0.33) {
        const t = easeOutCubic((p75 - 0.18) / 0.15);
        return { x: lerp(0, -COL_STEP * 0.78, t), y: lerp(0, -54, t) };
      }
      if (p75 >= 0.33 && p75 < 0.52) {
        const t = easeInOutCubic((p75 - 0.33) / 0.19);
        return { x: lerp(-COL_STEP * 0.78, 0, t), y: lerp(-54, 0, t) };
      }
    }
    return { x: 0, y: 0 };
  }, [step, step46P, p7, p75, COL_STEP]);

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

  const a2Offset = useMemo(() => {
    if (step === 3.5) {
      if (p35 >= 0.33 && p35 < 0.42) {
        const t = easeOutCubic((p35 - 0.33) / 0.09);
        return { x: lerp(0, -7, t), y: lerp(0, -12, t) };
      }
      if (p35 >= 0.42 && p35 < 0.52) {
        const t = easeInOutCubic((p35 - 0.42) / 0.1);
        return { x: lerp(-7, 0, t), y: lerp(-12, 0, t) };
      }
    }
    if (step === 7.5) {
      if (p75 >= 0.33 && p75 < 0.42) {
        const t = easeOutCubic((p75 - 0.33) / 0.09);
        return { x: lerp(0, -7, t), y: lerp(0, -12, t) };
      }
      if (p75 >= 0.42 && p75 < 0.52) {
        const t = easeInOutCubic((p75 - 0.42) / 0.1);
        return { x: lerp(-7, 0, t), y: lerp(-12, 0, t) };
      }
    }
    return { x: 0, y: 0 };
  }, [step, p35, p75]);

  // === 1F BLUE CARRY1 (above tensCol, y=carry1TargetY) ===
  const carry1Anim = useMemo(() => {
    if (math.carry1 === 0 || step === 0) return null;
    const targetX = COL_X[tensCol];
    const targetY = carry1TargetY;
    if (step === 1) {
      if (p < 0.34) return null;
      if (p < 0.54) {
        const t = easeOutCubic((p - 0.34) / 0.2);
        return { x: lerp(COL_X[onesCol], COL_X[onesCol] - 16, t), y: lerp(126, 86, t), scale: lerp(0.5, 1.15, t) };
      }
      if (p < 0.86) {
        const t = easeInOutCubic((p - 0.54) / 0.32);
        const arcLift = Math.sin(t * Math.PI) * 18;
        return { x: lerp(COL_X[onesCol] - 16, targetX, t), y: lerp(86, targetY, t) - arcLift, scale: lerp(1.15, 1.0, t) };
      }
      const settleT = clamp01((p - 0.86) / 0.14);
      return { x: targetX, y: targetY, scale: 1 + Math.sin(settleT * Math.PI) * 0.22 };
    }
    return { x: targetX, y: targetY, scale: 1 };
  }, [math.carry1, step, p, COL_X, onesCol, tensCol, carry1TargetY]);

  // === 1F BLUE HUNDREDS CARRY1H (when hasHundredsA & tensWithCarry >= 10, lifts in Step 3 to hundCol) ===
  const carry1HAnim = useMemo(() => {
    if (math.carry1H === 0 || step < 3) return null;
    const targetX = COL_X[hundCol];
    const targetY = carry1TargetY;
    if (step === 3) {
      if (p3 < s3Carry1HStart) return null;
      if (p3 < 0.86) {
        const t = easeInOutCubic((p3 - s3Carry1HStart) / (0.86 - s3Carry1HStart));
        return {
          x: targetX - Math.sin(t * Math.PI) * 20,
          y: lerp(286, targetY, t),
          scale: lerp(1.1, 1.0, t),
        };
      }
      return { x: targetX, y: targetY, scale: 1 };
    }
    return { x: targetX, y: targetY, scale: 1 };
  }, [math.carry1H, step, p3, COL_X, hundCol, s3Carry1HStart, carry1TargetY]);

  const carry1HCopyDrop = useMemo(() => {
    if (math.carry1H === 0 || step !== 3.5) return null;
    if (p35 < 0.64 || p35 >= 0.82) return null;
    const t = easeInOutCubic((p35 - 0.64) / 0.18);
    return {
      x: COL_X[hundCol],
      y: lerp(carry1TargetY, 280, t),
      scale: lerp(1.05, 0.55, t),
      opacity: p35 > 0.77 ? clamp01(1 - (p35 - 0.77) / 0.05) : 1,
    };
  }, [math.carry1H, step, p35, COL_X, hundCol, carry1TargetY]);

  const carry1CopyDrop = useMemo(() => {
    if (math.carry1 === 0 || step !== 3) return null;
    const dropEnd = s3PullEnd + 0.06;
    if (p3 < s3PullStart || p3 >= dropEnd) return null;
    if (p3 < s3PullEnd) return { x: COL_X[tensCol], y: jollaStep3.fetchPullY, scale: 1.05, opacity: 1 };
    const t = clamp01((p3 - s3PullEnd) / 0.06);
    return { x: COL_X[tensCol], y: lerp(256, 280, t), scale: lerp(1.05, 0.5, t), opacity: 1 - t };
  }, [math.carry1, step, p3, jollaStep3.fetchPullY, COL_X, tensCol, s3PullStart, s3PullEnd]);

  const ones1Anim = useMemo(() => {
    if (step === 0) return null;
    if (step >= 2) return { x: COL_X[onesCol], y: 286, scale: 1 };
    if (p < 0.34) return null;
    if (p < 0.54) {
      const t = easeOutCubic((p - 0.34) / 0.2);
      return { x: lerp(COL_X[onesCol], COL_X[onesCol] + 16, t), y: lerp(126, 94, t), scale: lerp(0.5, 1.12, t) };
    }
    if (p < 0.86) {
      const t = easeInOutCubic((p - 0.54) / 0.32);
      const detourRight = Math.sin(t * Math.PI) * 40;
      return { x: lerp(COL_X[onesCol] + 16, COL_X[onesCol], t) + detourRight, y: lerp(94, 286, t), scale: lerp(1.12, 1.0, t) };
    }
    const settleT = clamp01((p - 0.86) / 0.14);
    return { x: COL_X[onesCol], y: 286, scale: 1 + Math.sin(settleT * Math.PI) * 0.2 };
  }, [step, p, COL_X, onesCol]);

  // Step 2 rawTensProd (lands at tensCol, and hundCol if 2 digits!)
  const rawTensAnim = useMemo(() => {
    if (step === 2) {
      if (p2 < 0.36) return null;
      if (p2 < 0.56) {
        const t = easeOutCubic((p2 - 0.36) / 0.2);
        return { x: COL_X[tensCol], y: lerp(126, 86, t), scaleX: lerp(0.45, 1.16, t), scaleY: lerp(0.45, 1.16, t) };
      }
      if (p2 < 0.86) {
        const t = (p2 - 0.56) / 0.3;
        const grav = t * t;
        return { x: COL_X[tensCol], y: lerp(86, 286, grav), scaleX: 1, scaleY: lerp(1.06, 0.94, grav) };
      }
      const impactT = clamp01((p2 - 0.86) / 0.14);
      const squash = impactT < 0.45 ? lerp(0.76, 1.08, impactT / 0.45) : lerp(1.08, 1, (impactT - 0.45) / 0.55);
      return { x: COL_X[tensCol], y: 286, scaleX: impactT < 0.45 ? 1.2 : 1, scaleY: squash };
    }
    if (step === 3 && math.carry1 > 0 && p3 < s3MorphAt) {
      if (!skipStep3Mistake && p3 >= 0.06 && p3 < 0.16) {
        const bt = (p3 - 0.06) / 0.1;
        const squashed = bt < 0.35 ? lerp(1, 0.7, bt / 0.35) : lerp(0.7, 1, (bt - 0.35) / 0.65);
        return { x: COL_X[tensCol], y: 286, scaleX: bt < 0.35 ? 1.2 : 1, scaleY: squashed };
      }
      return { x: COL_X[tensCol], y: 286, scaleX: 1, scaleY: 1 };
    }
    return null;
  }, [step, p2, p3, math.carry1, COL_X, tensCol, skipStep3Mistake, s3MorphAt]);

  // Step 3.5 rawHundProd (for 3-digit numA, lands at hundCol and thouCol if 2 digits!)
  const rawHundAnim = useMemo(() => {
    if (step !== 3.5) return null;
    const hideAt = math.carry1H > 0 ? 0.8 : 0.74;
    if (p35 >= hideAt) return null;
    if (p35 < 0.34) return null;
    if (p35 < 0.52) {
      const t = easeOutCubic((p35 - 0.34) / 0.18);
      return { x: COL_X[hundCol], y: lerp(126, 86, t), scale: lerp(0.45, 1.14, t) };
    }
    if (p35 < 0.68) {
      const t = easeInOutCubic((p35 - 0.52) / 0.16);
      return { x: COL_X[hundCol], y: lerp(86, 286, t), scale: lerp(1.14, 1.0, t) };
    }
    return { x: COL_X[hundCol], y: 286, scale: 1 };
  }, [step, p35, math.carry1H, COL_X, hundCol]);

  const floor1MorphScale = useMemo(() => {
    if (step === 3 && math.carry1 > 0) {
      if (p3 < s3MorphAt) return 0;
      const t = clamp01((p3 - s3MorphAt) / 0.16);
      return 1 + Math.sin(t * Math.PI) * 0.24;
    }
    if (step === 3.5) {
      const revealAt = math.carry1H > 0 ? 0.8 : 0.74;
      if (p35 < revealAt) return 0;
      const t = clamp01((p35 - revealAt) / 0.14);
      return 1 + Math.sin(t * Math.PI) * 0.24;
    }
    return 1;
  }, [step, math.carry1, math.carry1H, p3, p35, s3MorphAt]);

  // === STEP 4 WRONG prod2Ones BURSTING FROM HIT a0 ABOVE PROBLEM (y=86) ===
  const step4WrongAnim = useMemo(() => {
    if (step !== 4) return null;
    if (p4 < 0.34) return null;
    const str = String(math.prod2Ones);
    return str.split('').map((ch, i) => {
      const targetColIdx = math.colCount - str.length + i;
      const targetX = COL_X[targetColIdx];
      const peakX = str.length === 1 ? COL_X[onesCol] : i === 0 ? COL_X[onesCol] - 16 : COL_X[onesCol] + 16;
      if (p4 < 0.56) {
        const t = easeOutCubic((p4 - 0.34) / 0.22);
        return { char: ch, x: lerp(COL_X[onesCol], peakX, t), y: lerp(126, 86, t), scale: lerp(0.45, 1.15, t) };
      }
      if (p4 < 0.86) {
        const t = easeInOutCubic((p4 - 0.56) / 0.3);
        return { char: ch, x: lerp(peakX, targetX, t), y: lerp(86, 346, t), scale: lerp(1.15, 1.0, t) };
      }
      const settleT = clamp01((p4 - 0.86) / 0.14);
      return { char: ch, x: targetX, y: 346, scale: 1 + Math.sin(settleT * Math.PI) * 0.16 };
    });
  }, [step, p4, math.prod2Ones, math.colCount, COL_X, onesCol]);

  // === STEP 5 0-BRICK SLAM & SHATTERING SHARDS ===
  const step5BrickY = useMemo(() => {
    if (step === 6 && skipFloor2ShiftTrap) {
      if (p6 < 0.18) {
        const t = p6 / 0.18;
        return lerp(224, 333, t * t);
      }
      return 333;
    }
    if (step !== 5) return 333;
    if (p5 < 0.38) {
      const t = p5 / 0.38;
      return lerp(224, 333, t * t);
    }
    return 333;
  }, [step, p5, p6, skipFloor2ShiftTrap]);

  const step5BrickScale = useMemo(() => {
    if (step === 6 && skipFloor2ShiftTrap) {
      if (p6 >= 0.18 && p6 < 0.3) {
        const t = (p6 - 0.18) / 0.12;
        return { x: lerp(1.22, 1, t), y: lerp(0.76, 1, t) };
      }
      return { x: 1, y: 1 };
    }
    if (step !== 5) return { x: 1, y: 1 };
    if (p5 >= 0.38 && p5 < 0.52) {
      const t = (p5 - 0.38) / 0.14;
      return { x: lerp(1.22, 1, t), y: lerp(0.76, 1, t) };
    }
    return { x: 1, y: 1 };
  }, [step, p5, p6, skipFloor2ShiftTrap]);

  const step5Shards = useMemo(() => {
    if (step !== 5 || p5 < 0.38 || p5 > 0.86) return [];
    const t = clamp01((p5 - 0.38) / 0.48);
    const seeds = [
      { ox: COL_X[tensCol], oy: 334, vx: -68, vy: -52, rot: -220 },
      { ox: COL_X[tensCol], oy: 334, vx: -42, vy: -84, rot: 180 },
      { ox: COL_X[tensCol], oy: 334, vx: -20, vy: 28, rot: -140 },
      { ox: COL_X[tensCol], oy: 334, vx: -78, vy: 12, rot: 260 },
      { ox: COL_X[tensCol], oy: 334, vx: 18, vy: -74, rot: -190 },
      { ox: COL_X[onesCol], oy: 334, vx: 58, vy: -64, rot: 210 },
      { ox: COL_X[onesCol], oy: 334, vx: 72, vy: -18, rot: -260 },
      { ox: COL_X[onesCol], oy: 334, vx: 44, vy: 34, rot: 170 },
      { ox: COL_X[onesCol], oy: 334, vx: -36, vy: -68, rot: -150 },
      { ox: COL_X[onesCol], oy: 334, vx: 16, vy: -90, rot: 240 },
    ];
    return seeds.map((s, idx) => ({
      id: idx,
      x: s.ox + s.vx * t,
      y: s.oy + s.vy * t + 75 * t * t,
      rot: s.rot * t,
      opacity: clamp01(1 - t * 1.15),
    }));
  }, [step, p5, COL_X, tensCol, onesCol]);

  // === STEP 6 PROPER 2F ONES2 + RED CARRY2 IN HUNDREDS (stacked above 1F carries at y=carry2TargetY) ===
  const carry2Anim = useMemo(() => {
    if (math.carry2 === 0 || step < 6) return null;
    const targetX = COL_X[hundCol];
    const targetY = carry2TargetY;
    if (step === 6) {
      if (p6 < 0.34) return null;
      if (p6 < 0.54) {
        const t = easeOutCubic((p6 - 0.34) / 0.2);
        return { x: lerp(COL_X[onesCol], COL_X[onesCol] - 16, t), y: lerp(126, 84, t), scale: lerp(0.5, 1.14, t) };
      }
      if (p6 < 0.86) {
        const t = easeInOutCubic((p6 - 0.54) / 0.32);
        const arcLift = Math.sin(t * Math.PI) * 16;
        return { x: lerp(COL_X[onesCol] - 16, targetX, t), y: lerp(84, targetY, t) - arcLift, scale: lerp(1.14, 1.0, t) };
      }
      const settleT = clamp01((p6 - 0.86) / 0.14);
      return { x: targetX, y: targetY, scale: 1 + Math.sin(settleT * Math.PI) * 0.2 };
    }
    return { x: targetX, y: targetY, scale: 1 };
  }, [math.carry2, step, p6, COL_X, onesCol, hundCol, carry2TargetY]);

  const ones2Anim = useMemo(() => {
    if (step < 6) return null;
    if (step >= 7) return { x: COL_X[tensCol], y: 346, scale: 1 };
    if (p6 < 0.34) return null;
    if (p6 < 0.54) {
      const t = easeOutCubic((p6 - 0.34) / 0.2);
      return { x: lerp(COL_X[onesCol], COL_X[onesCol] + 16, t), y: lerp(126, 88, t), scale: lerp(0.5, 1.14, t) };
    }
    if (p6 < 0.86) {
      const t = easeInOutCubic((p6 - 0.54) / 0.32);
      const curveX = Math.sin(t * Math.PI) * 24;
      return { x: lerp(COL_X[onesCol] + 16, COL_X[tensCol], t) + curveX, y: lerp(88, 346, t), scale: lerp(1.14, 1.0, t) };
    }
    const settleT = clamp01((p6 - 0.86) / 0.14);
    return { x: COL_X[tensCol], y: 346, scale: 1 + Math.sin(settleT * Math.PI) * 0.18 };
  }, [step, p6, COL_X, onesCol, tensCol]);

  // === STEP 7 rawTens2 (lands at hundCol and thouCol if 2 digits!) ===
  const rawTens2Anim = useMemo(() => {
    if (step !== 7) return null;
    if (math.carry2 === 0 && p7 >= 0.72) return null;
    if (math.carry2 > 0 && p7 >= 0.8) return null;
    if (p7 < 0.36) return null;
    if (p7 < 0.52) {
      const t = easeOutCubic((p7 - 0.36) / 0.16);
      return { x: lerp(COL_X[tensCol], COL_X[hundCol] + 28, t), y: lerp(126, 86, t), scale: lerp(0.45, 1.14, t) };
    }
    if (p7 < 0.68) {
      const t = easeInOutCubic((p7 - 0.52) / 0.16);
      return { x: lerp(COL_X[hundCol] + 28, COL_X[hundCol], t), y: lerp(86, 346, t), scale: lerp(1.14, 1.0, t) };
    }
    return { x: COL_X[hundCol], y: 346, scale: 1 };
  }, [step, p7, math.carry2, COL_X, tensCol, hundCol]);

  const carry2CopyDrop = useMemo(() => {
    if (math.carry2 === 0 || step !== 7) return null;
    if (p7 < 0.6 || p7 >= 0.82) return null;
    const t = easeInOutCubic((p7 - 0.6) / 0.22);
    return {
      x: COL_X[hundCol],
      y: lerp(carry2TargetY, 340, t),
      scale: lerp(1.05, 0.55, t),
      opacity: p7 > 0.76 ? clamp01(1 - (p7 - 0.76) / 0.06) : 1,
    };
  }, [math.carry2, step, p7, COL_X, hundCol, carry2TargetY]);

  // === 2F RED THOUSANDS CARRY2H (lifts in Step 7 to thouCol, stacked above 1F carries at y=carry2TargetY) ===
  const carry2HAnim = useMemo(() => {
    if (math.carry2H === 0 || step < 7) return null;
    const targetX = COL_X[thouCol];
    const targetY = carry2TargetY;
    if (step === 7) {
      if (p7 < 0.78) return null;
      if (p7 < 0.96) {
        const t = easeInOutCubic((p7 - 0.78) / 0.18);
        return {
          x: targetX - Math.sin(t * Math.PI) * 18,
          y: lerp(346, targetY, t),
          scale: lerp(1.1, 1.0, t),
        };
      }
      return { x: targetX, y: targetY, scale: 1 };
    }
    return { x: targetX, y: targetY, scale: 1 };
  }, [math.carry2H, step, p7, COL_X, thouCol, carry2TargetY]);

  const carry2HCopyDrop = useMemo(() => {
    if (math.carry2H === 0 || step !== 7.5) return null;
    if (p75 < 0.64 || p75 >= 0.82) return null;
    const t = easeInOutCubic((p75 - 0.64) / 0.18);
    return {
      x: COL_X[thouCol],
      y: lerp(carry2TargetY, 340, t),
      scale: lerp(1.05, 0.55, t),
      opacity: p75 > 0.77 ? clamp01(1 - (p75 - 0.77) / 0.05) : 1,
    };
  }, [math.carry2H, step, p75, COL_X, thouCol, carry2TargetY]);

  // === STEP 7.5 rawHund2 (for 3-digit numA, lands at thouCol and left if 2 digits) ===
  const rawHund2Anim = useMemo(() => {
    if (step !== 7.5) return null;
    const hideAt = math.carry2H > 0 ? 0.8 : 0.74;
    if (p75 >= hideAt) return null;
    if (p75 < 0.34) return null;
    if (p75 < 0.52) {
      const t = easeOutCubic((p75 - 0.34) / 0.18);
      return { x: COL_X[thouCol], y: lerp(126, 86, t), scale: lerp(0.45, 1.14, t) };
    }
    if (p75 < 0.68) {
      const t = easeInOutCubic((p75 - 0.52) / 0.16);
      return { x: COL_X[thouCol], y: lerp(86, 346, t), scale: lerp(1.14, 1.0, t) };
    }
    return { x: COL_X[thouCol], y: 346, scale: 1 };
  }, [step, p75, math.carry2H, COL_X, thouCol]);

  const floor2TensMorphScale = useMemo(() => {
    if (step === 7) {
      const revealAt = math.carry2 > 0 ? 0.8 : 0.72;
      if (p7 < revealAt) return 0;
      const t = clamp01((p7 - revealAt) / 0.14);
      return 1 + Math.sin(t * Math.PI) * 0.24;
    }
    if (step === 7.5) {
      const revealAt = math.carry2H > 0 ? 0.8 : 0.74;
      if (p75 < revealAt) return 0;
      const t = clamp01((p75 - revealAt) / 0.14);
      return 1 + Math.sin(t * Math.PI) * 0.24;
    }
    return 1;
  }, [step, p7, p75, math.carry2, math.carry2H]);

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
  }, [step, p9, step9Seg, math.totalColsRtl, math.addCols, COL_X]);

  // Jollaman transform across Steps 0~9
  const jollaTransform = useMemo(() => {
    switch (step) {
      case 0:
        return { x: COL_X[onesCol], y: 334, rotate: 0, scaleX: 0.84, scaleY: 0.64 };
      case 1:
        return {
          x: COL_X[onesCol],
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
      case 3.5:
        return {
          x: jollaStep35.x,
          y: jollaStep35.y,
          rotate: jollaStep35.rotate,
          scaleX: isChampion ? 0.76 : 0.72,
          scaleY: isChampion ? 0.76 : 0.72,
        };
      case 4:
      case 6:
        return { x: jollaStep46.x, y: jollaStep46.y, rotate: jollaStep46.rotate, scaleX: 0.7, scaleY: 0.7 };
      case 5: {
        const hop = p5 >= 0.38 && p5 < 0.56 ? Math.sin(((p5 - 0.38) / 0.18) * Math.PI) * 14 : 0;
        return { x: step46IdleX, y: 304 - hop, rotate: p5 >= 0.38 && p5 < 0.56 ? -10 : 0, scaleX: 0.7, scaleY: 0.7 };
      }
      case 7:
        return { x: jollaStep7.x, y: jollaStep7.y, rotate: 0, scaleX: 0.7, scaleY: 0.7 };
      case 7.5:
        return { x: jollaStep75.x, y: jollaStep75.y, rotate: jollaStep75.rotate, scaleX: 0.7, scaleY: 0.7 };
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
  }, [step, isChampion, jollaStep1Y, jollaStep2, jollaStep3, jollaStep35, jollaStep46, p5, jollaStep7, jollaStep75, jollaStep9, p, COL_X, onesCol, step46IdleX]);

  const showRedSiren = step === 5 || (step === 3 && !skipStep3Mistake && math.carry1 > 0 && p3 < 0.56);
  const showStep3BonkArm = step === 3 && !skipStep3Mistake && math.carry1 > 0 && jollaStep3.bonkExt > 0.02;
  const showStep3FetchArm = step === 3 && math.carry1 > 0 && jollaStep3.fetchReach > 0.02;
  const showStep35FetchArm = step === 3.5 && math.carry1H > 0 && jollaStep35.fetchReach > 0.02;
  const showStep75FetchArm = step === 7.5 && math.carry2H > 0 && jollaStep75.fetchReach > 0.02;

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
    const p2x = COL_X[tensCol];
    const p2y = 248;
    const q0x = lerp(p0x, cpx, t);
    const q0y = lerp(p0y, cpy, t);
    const q1x = lerp(cpx, p2x, t);
    const q1y = lerp(cpy, p2y, t);
    return { p0x, p0y, cpx: q0x, cpy: q0y, endX: lerp(q0x, q1x, t), endY: lerp(q0y, q1y, t) };
  }, [jollaStep3.bonkExt, step3ShoulderX, step3ShoulderY, COL_X, tensCol]);

  const fetchTargetX = COL_X[tensCol] + 2;
  const fetchTargetY = p3 < s3PullStart ? carry1TargetY : jollaStep3.fetchPullY;
  const fetchEndX = lerp(step3ShoulderX, fetchTargetX, jollaStep3.fetchReach);
  const fetchEndY = lerp(step3ShoulderY, fetchTargetY, jollaStep3.fetchReach);

  const fetch35EndX = lerp(step3ShoulderX, COL_X[hundCol] + 2, jollaStep35.fetchReach);
  const fetch35EndY = lerp(step3ShoulderY, p35 < 0.64 ? carry1TargetY : jollaStep35.fetchPullY, jollaStep35.fetchReach);

  const fetch75EndX = lerp(step3ShoulderX, COL_X[thouCol] + 2, jollaStep75.fetchReach);
  const fetch75EndY = lerp(step3ShoulderY, p75 < 0.64 ? carry2TargetY : jollaStep75.fetchPullY, jollaStep75.fetchReach);

  return (
    <div
      onPointerDown={() => {
        if (effectiveSound) cartoonAudio.unlock();
      }}
      className={
        bareStage || previewMode
          ? 'w-full h-full flex items-center justify-center'
          : isModal
          ? 'w-full flex flex-col items-center'
          : 'max-w-[440px] mx-auto px-3 py-4 space-y-3'
      }
    >
      {/* Top Header (standalone editor only) */}
      {!isModal && !previewMode && !bareStage && (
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
        className={
          bareStage || previewMode
            ? 'w-full h-full flex items-center justify-center'
            : isModal
            ? 'w-full flex flex-col items-center gap-1.5'
            : 'flex flex-col items-center gap-2.5'
        }
        style={
          isModal && !previewMode && !bareStage
            ? { width: 'min(390px, calc((100dvh - 88px) * 0.75), calc(100vw - 20px))' }
            : undefined
        }
      >
        {/* Slim Tier Presets + Inline Inputs (standalone non-modal only) */}
        {!isModal && !previewMode && !bareStage && !lockedLessonTitle && (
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
                max={999}
                aria-label="위의 수"
                value={numA}
                onChange={(e) => {
                  const parsed = Number(e.target.value);
                  if (!Number.isNaN(parsed)) setNumA(clampMulOperands(parsed, numB).a);
                }}
                className="w-12 h-7 px-1 text-center border-2 border-slate-900 font-mono-num font-bold text-xs bg-white"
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
          role={previewMode || bareStage ? undefined : 'button'}
          tabIndex={previewMode || bareStage ? undefined : 0}
          aria-label={
            previewMode || bareStage
              ? undefined
              : isPlaying
              ? '화면 눌러 일시정지'
              : '화면 눌러 재생'
          }
          onClick={previewMode || bareStage ? undefined : handleToggleStagePlay}
          onKeyDown={
            previewMode || bareStage
              ? undefined
              : (e) => {
                  if (e.key === ' ' || e.key === 'Enter') {
                    e.preventDefault();
                    handleToggleStagePlay();
                  }
                }
          }
          className={
            previewMode || bareStage
              ? 'relative w-full max-h-full aspect-[3/4] overflow-hidden bg-sky-300'
              : 'relative w-full max-w-[390px] aspect-[3/4] border-2 border-slate-900 overflow-hidden shadow-[4px_4px_0px_#141B29] bg-sky-300 cursor-pointer touch-manipulation focus:outline-none'
          }
        >
          {!isPlaying && !previewMode && !bareStage && (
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

            {!bareStage && (
              <g>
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
              </g>
            )}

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
            {colLabels.map((label, idx) => (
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
                      : idx === onesCol
                      ? BLUE_1F
                      : idx === tensCol && step >= 4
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
                  <path d={`M ${COL_X[onesCol] - 16} 86 Q ${(COL_X[onesCol] + COL_X[tensCol]) / 2} 64 ${COL_X[tensCol] + 2} ${carry1TargetY}`} fill="none" stroke={BLUE_1F} strokeWidth="2" strokeDasharray="3 3" />
                )}
                <path d={`M ${COL_X[onesCol] + 16} 94 Q ${COL_X[onesCol] + 52} 190 ${COL_X[onesCol] + 4} 274`} fill="none" stroke={BLUE_1F} strokeWidth="2" strokeDasharray="3 3" />
              </g>
            )}

            {step === 2 && p2 >= 0.48 && p2 < 0.88 && (
              <line x1={COL_X[tensCol]} y1="92" x2={COL_X[tensCol]} y2="266" stroke={BLUE_1F} strokeWidth="2" strokeDasharray="4 3" opacity="0.55" />
            )}

            {step === 3 && math.carry1 > 0 && p3 >= s3ReachStart + 0.02 && p3 < s3MorphAt + 0.02 && (
              <line x1={COL_X[tensCol]} y1={carry1TargetY + 14} x2={COL_X[tensCol]} y2="254" stroke={BLUE_1F} strokeWidth="2.4" strokeDasharray="4 3" opacity="0.7" />
            )}

            {step === 3.5 && math.carry1H > 0 && p35 >= 0.56 && p35 < 0.82 && (
              <line x1={COL_X[hundCol]} y1={carry1TargetY + 14} x2={COL_X[hundCol]} y2="254" stroke={BLUE_1F} strokeWidth="2.4" strokeDasharray="4 3" opacity="0.7" />
            )}

            {step === 7 && math.carry2 > 0 && p7 >= 0.58 && p7 < 0.82 && (
              <line x1={COL_X[hundCol]} y1={carry2TargetY + 14} x2={COL_X[hundCol]} y2="328" stroke={RED_2F} strokeWidth="2.4" strokeDasharray="4 3" opacity="0.75" />
            )}

            {step === 7.5 && math.carry2H > 0 && p75 >= 0.56 && p75 < 0.82 && (
              <line x1={COL_X[thouCol]} y1={carry2TargetY + 14} x2={COL_X[thouCol]} y2="328" stroke={RED_2F} strokeWidth="2.4" strokeDasharray="4 3" opacity="0.75" />
            )}

            {/* TOP NUMBER (numA) at y=138 */}
            {math.digitsA.map((d, idx) => {
              if (d === null) return null;
              const dx = idx === onesCol ? a0Offset.x : idx === tensCol ? a1Offset.x : idx === hundCol ? a2Offset.x : 0;
              const dy = idx === onesCol ? a0Offset.y : idx === tensCol ? a1Offset.y : idx === hundCol ? a2Offset.y : 0;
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
                <line x1={COL_X[onesCol]} y1="170" x2={COL_X[onesCol]} y2="148" stroke={BLUE_1F} strokeWidth="3.2" strokeLinecap="round" opacity="0.45" />
                <polygon points={`${COL_X[onesCol] - 6},153 ${COL_X[onesCol]},142 ${COL_X[onesCol] + 6},153`} fill={BLUE_1F} opacity="0.45" />
                <line x1={COL_X[onesCol]} y1="170" x2={COL_X[tensCol] + 5} y2="148" stroke={BLUE_1F} strokeWidth="3.8" strokeLinecap="round" />
                <polygon points={`${COL_X[tensCol] + 1},155 ${COL_X[tensCol]},143 ${COL_X[tensCol] + 11},147`} fill={BLUE_1F} />
              </g>
            )}

            {step === 3.5 && (
              <g opacity={p35 >= 0.16 ? 1 : 0.45}>
                <line x1={COL_X[onesCol]} y1="170" x2={COL_X[tensCol] + 5} y2="148" stroke={BLUE_1F} strokeWidth="3" strokeLinecap="round" opacity="0.35" />
                <line x1={COL_X[onesCol]} y1="170" x2={COL_X[hundCol] + 6} y2="148" stroke={BLUE_1F} strokeWidth="3.8" strokeLinecap="round" />
                <polygon points={`${COL_X[hundCol] + 2},155 ${COL_X[hundCol]},143 ${COL_X[hundCol] + 12},147`} fill={BLUE_1F} />
              </g>
            )}

            {(step === 4 || step === 6) && (
              <g opacity={step46P >= 0.16 ? 1 : 0.45}>
                <line x1={COL_X[tensCol]} y1="170" x2={COL_X[onesCol] - 5} y2="148" stroke={RED_2F} strokeWidth="3.8" strokeLinecap="round" />
                <polygon points={`${COL_X[onesCol] - 11},147 ${COL_X[onesCol]},143 ${COL_X[onesCol] - 1},155`} fill={RED_2F} />
              </g>
            )}

            {step === 7 && (
              <g>
                <line x1={COL_X[tensCol]} y1="170" x2={COL_X[onesCol] - 5} y2="148" stroke={RED_2F} strokeWidth="3.2" strokeLinecap="round" opacity="0.45" />
                <polygon points={`${COL_X[onesCol] - 11},147 ${COL_X[onesCol]},143 ${COL_X[onesCol] - 1},155`} fill={RED_2F} opacity="0.45" />
                <line x1={COL_X[tensCol]} y1="170" x2={COL_X[tensCol]} y2="148" stroke={RED_2F} strokeWidth="3.8" strokeLinecap="round" />
                <polygon points={`${COL_X[tensCol] - 6},153 ${COL_X[tensCol]},142 ${COL_X[tensCol] + 6},153`} fill={RED_2F} />
              </g>
            )}

            {step === 7.5 && (
              <g opacity={p75 >= 0.16 ? 1 : 0.45}>
                <line x1={COL_X[tensCol]} y1="170" x2={COL_X[tensCol]} y2="148" stroke={RED_2F} strokeWidth="3" strokeLinecap="round" opacity="0.35" />
                <line x1={COL_X[tensCol]} y1="170" x2={COL_X[hundCol] + 5} y2="148" stroke={RED_2F} strokeWidth="3.8" strokeLinecap="round" />
                <polygon points={`${COL_X[hundCol] + 1},155 ${COL_X[hundCol]},143 ${COL_X[hundCol] + 11},147`} fill={RED_2F} />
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
              const isB0 = idx === onesCol;
              const isB1 = idx === tensCol;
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
              const carry1Used = (step === 3 && p3 >= s3MorphAt) || step >= 3.5;
              const slashT =
                step === 3 && p3 >= s3MorphAt
                  ? clamp01((p3 - s3MorphAt) / 0.16)
                  : step >= 3.5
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

            {/* === 1F BLUE HUNDREDS CARRY1H WITH USED SLASH '/' IN STEP 3.5+ === */}
            {carry1HAnim && (() => {
              const carry1HUsed = (step === 3.5 && p35 >= 0.8) || step >= 4;
              const slashT =
                step === 3.5 && p35 >= 0.8
                  ? clamp01((p35 - 0.8) / 0.14)
                  : step >= 4
                  ? 1
                  : 0;
              return (
                <g
                  opacity={carry1HUsed ? 0.58 : 1}
                  transform={`translate(${carry1HAnim.x}, ${carry1HAnim.y}) scale(${carry1HAnim.scale})`}
                >
                  <circle
                    cx="0"
                    cy="0"
                    r="11.5"
                    fill={carry1HUsed ? '#F1F5F9' : '#DBEAFE'}
                    stroke={carry1HUsed ? '#64748B' : BLUE_1F}
                    strokeWidth="2.3"
                  />
                  <text
                    x="0"
                    y="4.5"
                    textAnchor="middle"
                    className="font-mono-num font-bold"
                    fontSize="13.5"
                    fill={carry1HUsed ? '#475569' : BLUE_1F}
                  >
                    {math.carry1H}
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

            {carry1HCopyDrop && (
              <g
                opacity={carry1HCopyDrop.opacity}
                transform={`translate(${carry1HCopyDrop.x}, ${carry1HCopyDrop.y}) scale(${carry1HCopyDrop.scale})`}
              >
                <circle cx="0" cy="0" r="11.5" fill={BLUE_1F} stroke="#FFFFFF" strokeWidth="2.2" />
                <text x="0" y="4.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="12.5" fill="#FFFFFF">
                  +{math.carry1H}
                </text>
              </g>
            )}

            {/* 1F ONES1 */}
            {(step === 1 || step === 2 || (step === 3 && math.carry1 > 0 && p3 < s3MorphAt)) && ones1Anim && (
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

            {/* 1F RAW TENS PROD (handles 1-digit AND 2-digit spilling into hundCol) */}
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

            {/* 1F RAW HUNDREDS PROD in Step 3.5 */}
            {rawHundAnim && (
              <g transform={`translate(${rawHundAnim.x}, ${rawHundAnim.y}) scale(${rawHundAnim.scale})`}>
                {digitsRawHund.map((digitChar, i) => {
                  const idxFromRight = digitsRawHund.length - 1 - i;
                  return (
                    <text
                      key={`brawh-${i}`}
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

            {/* MID-ZERO TRAP CALLOUT in Step 3 for 304×26 */}
            {step === 3 && isMidZeroTrap && p3 < 0.48 && (
              <g transform={`translate(${COL_X[tensCol] - 58}, 224)`}>
                <rect x="0" y="0" width="116" height="24" rx="6" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2" />
                <text x="58" y="15.5" textAnchor="middle" className="font-game" fontSize="10" fill="#B91C1C">
                  {globalEnglish ? `Keep carry ${math.carry1}!` : `0이라서 올림 ${math.carry1} 지울 뻔!!`}
                </text>
              </g>
            )}

            {/* 1F COMPLETE FLOOR 1 (progressive across Step 3 -> Step 3.5 -> Step 4+) */}
            {((step === 3 && (math.carry1 === 0 || p3 >= s3MorphAt)) || step >= 3.5) && (
              <g>
                {math.digitsF1.map((d, idx) => {
                  if (d === null) return null;
                  if (math.hasHundredsA) {
                    if (step === 3 && idx < tensCol) return null;
                    if (step === 3.5 && idx < tensCol) {
                      const reveal35At = math.carry1H > 0 ? 0.8 : 0.74;
                      if (p35 < reveal35At) return null;
                    }
                  }
                  const morphNow =
                    ((step === 3 && idx < onesCol) || (step === 3.5 && idx < tensCol)) &&
                    floor1MorphScale !== 1;
                  return (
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
                        morphNow
                          ? {
                              transform: `scale(${floor1MorphScale})`,
                              transformOrigin: `${COL_X[idx]}px 274px`,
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

            {/* === 2F RED CARRY2 WITH USED SLASH '/' IN STEP 7+ === */}
            {carry2Anim && (() => {
              const carry2Used = (step === 7 && p7 >= 0.8) || step >= 7.5;
              const slashT =
                step === 7 && p7 >= 0.8
                  ? clamp01((p7 - 0.8) / 0.14)
                  : step >= 7.5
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
                    r="10.5"
                    fill={carry2Used ? '#F1F5F9' : '#FEE2E2'}
                    stroke={carry2Used ? '#64748B' : RED_2F}
                    strokeWidth="2.1"
                  />
                  <text
                    x="0"
                    y="4"
                    textAnchor="middle"
                    className="font-mono-num font-bold"
                    fontSize="12.5"
                    fill={carry2Used ? '#475569' : RED_2F}
                  >
                    {math.carry2}
                  </text>
                  {slashT > 0 && (
                    <line
                      x1="-8.5"
                      y1="8.5"
                      x2={lerp(-8.5, 8.5, slashT)}
                      y2={lerp(8.5, -8.5, slashT)}
                      stroke="#64748B"
                      strokeWidth="2.4"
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
                <circle cx="0" cy="0" r="10.5" fill={RED_2F} stroke="#FFFFFF" strokeWidth="2.1" />
                <text x="0" y="4" textAnchor="middle" className="font-mono-num font-bold" fontSize="11.5" fill="#FFFFFF">
                  +{math.carry2}
                </text>
              </g>
            )}

            {/* === 2F RED THOUSANDS CARRY2H WITH USED SLASH '/' IN STEP 7.5+ === */}
            {carry2HAnim && (() => {
              const carry2HUsed = (step === 7.5 && p75 >= 0.8) || step >= 8;
              const slashT =
                step === 7.5 && p75 >= 0.8
                  ? clamp01((p75 - 0.8) / 0.14)
                  : step >= 8
                  ? 1
                  : 0;
              return (
                <g
                  opacity={carry2HUsed ? 0.58 : 1}
                  transform={`translate(${carry2HAnim.x}, ${carry2HAnim.y}) scale(${carry2HAnim.scale})`}
                >
                  <circle
                    cx="0"
                    cy="0"
                    r="10.5"
                    fill={carry2HUsed ? '#F1F5F9' : '#FEE2E2'}
                    stroke={carry2HUsed ? '#64748B' : RED_2F}
                    strokeWidth="2.1"
                  />
                  <text
                    x="0"
                    y="4"
                    textAnchor="middle"
                    className="font-mono-num font-bold"
                    fontSize="12.5"
                    fill={carry2HUsed ? '#475569' : RED_2F}
                  >
                    {math.carry2H}
                  </text>
                  {slashT > 0 && (
                    <line
                      x1="-8.5"
                      y1="8.5"
                      x2={lerp(-8.5, 8.5, slashT)}
                      y2={lerp(8.5, -8.5, slashT)}
                      stroke="#64748B"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  )}
                </g>
              );
            })()}

            {carry2HCopyDrop && (
              <g
                opacity={carry2HCopyDrop.opacity}
                transform={`translate(${carry2HCopyDrop.x}, ${carry2HCopyDrop.y}) scale(${carry2HCopyDrop.scale})`}
              >
                <circle cx="0" cy="0" r="11" fill={RED_2F} stroke="#FFFFFF" strokeWidth="2.2" />
                <text x="0" y="4" textAnchor="middle" className="font-mono-num font-bold" fontSize="12" fill="#FFFFFF">
                  +{math.carry2H}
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
                    {splitDigitsRightAligned(math.prod2Ones, math.colCount).map((d, idx) =>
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

                {/* RED 0-BRICK AT COL_X[onesCol] */}
                {step >= 5 && (
                  <g
                    transform={`translate(${COL_X[onesCol]}, ${
                      step === 5 || (step === 6 && skipFloor2ShiftTrap) ? step5BrickY : 333
                    }) scale(${
                      step === 5 || (step === 6 && skipFloor2ShiftTrap) ? step5BrickScale.x : 1
                    }, ${
                      step === 5 || (step === 6 && skipFloor2ShiftTrap) ? step5BrickScale.y : 1
                    })`}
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

                {/* STEP 7 RAW TENS2 */}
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

                {/* STEP 7.5 RAW HUND2 */}
                {rawHund2Anim && (
                  <g transform={`translate(${rawHund2Anim.x}, ${rawHund2Anim.y}) scale(${rawHund2Anim.scale})`}>
                    {digitsRawHund2.map((digitChar, i) => (
                      <text
                        key={`brh2-${i}`}
                        x={-(digitsRawHund2.length - 1 - i) * COL_STEP}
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

                {/* 2F COMPLETE DIGITS (progressive across Step 7 -> Step 7.5 -> Step 8+) */}
                {step >= 7 &&
                  math.digitsF2Correct.map((d, idx) => {
                    if (idx >= onesCol || d === null) return null;
                    if (math.hasHundredsA) {
                      if (step === 7) {
                        if (idx < hundCol) return null;
                        if (idx === hundCol) {
                          const showHundNow = math.carry2 > 0 ? p7 >= 0.8 : p7 >= 0.72;
                          if (!showHundNow) return null;
                        }
                      } else if (step === 7.5 && idx < hundCol) {
                        const reveal75At = math.carry2H > 0 ? 0.8 : 0.74;
                        if (p75 < reveal75At) return null;
                      }
                    } else {
                      const isStep7Tens = step === 7 && idx < tensCol;
                      const showTensNow = math.carry2 > 0 ? p7 >= 0.8 : p7 >= 0.72;
                      if (isStep7Tens && !showTensNow) return null;
                    }
                    const morphNow =
                      ((step === 7 && idx < tensCol) || (step === 7.5 && idx < hundCol)) &&
                      floor2TensMorphScale !== 1;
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
                          morphNow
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

            {/* STEP 3 / 3.5 / 7.5 STRETCHY ARMS */}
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

            {showStep35FetchArm && (
              <g>
                <line
                  x1={step3ShoulderX}
                  y1={step3ShoulderY}
                  x2={fetch35EndX}
                  y2={fetch35EndY}
                  stroke={INK}
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <circle cx={fetch35EndX} cy={fetch35EndY} r="5.5" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
              </g>
            )}

            {showStep75FetchArm && (
              <g>
                <line
                  x1={step3ShoulderX}
                  y1={step3ShoulderY}
                  x2={fetch75EndX}
                  y2={fetch75EndY}
                  stroke={INK}
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <circle cx={fetch75EndX} cy={fetch75EndY} r="5.5" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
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
              {!(showStep3BonkArm || showStep3FetchArm || showStep35FetchArm || showStep75FetchArm) && (
                <line
                  x1="0"
                  y1="21"
                  x2={
                    (step === 1 && p < 0.2) || (step === 3 && p3 >= s3VictoryPoseAt) || step === 9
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
                      : step === 3 && p3 >= s3VictoryPoseAt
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
                x2={(step === 1 && p < 0.2) || (step === 3 && p3 >= s3VictoryPoseAt) || step === 9 ? 18 : isChampion ? 18 : 15}
                y2={step === 9 ? 6 : step === 1 && p < 0.2 ? -4 : step === 3 && p3 >= s3VictoryPoseAt ? 4 : isChampion ? 4 : 15}
                stroke={isChampion ? GOLD_SUM : INK}
                strokeWidth="3"
                strokeLinecap="round"
              />
              <line x1="0" y1="38" x2="-9" y2="54" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="3.2" strokeLinecap="round" />
              <line x1="0" y1="38" x2="9" y2="54" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="3.2" strokeLinecap="round" />
              <ellipse cx="-10" cy="56" rx="5.5" ry="3" fill={isChampion ? GOLD_SUM : '#7C3AED'} stroke={isChampion ? '#FFFFFF' : INK} strokeWidth="1.2" />
              <ellipse cx="10" cy="56" rx="5.5" ry="3" fill={isChampion ? GOLD_SUM : '#7C3AED'} stroke={isChampion ? '#FFFFFF' : INK} strokeWidth="1.2" />
            </g>

            {/* Bottom TIP Bar (hidden in bareStage shorts mode) */}
            {!bareStage && (
              <g transform="translate(12, 438)">
                <rect x="0" y="0" width="336" height="32" rx="6" fill="#0F172A" stroke="#334155" strokeWidth="1.6" />
                <text
                  x="168"
                  y="20"
                  textAnchor="middle"
                  className="font-game"
                  fontSize={activeMeta.tipBar.length > 44 ? '9.3' : activeMeta.tipBar.length > 38 ? '9.9' : '10.5'}
                  fill={GOLD_SUM}
                >
                  {activeMeta.tipBar}
                </text>
              </g>
            )}
          </svg>
        </div>

        {/* Single-row Compact Control Bar only (no step tiles below) */}
        {!previewMode && !bareStage && (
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
