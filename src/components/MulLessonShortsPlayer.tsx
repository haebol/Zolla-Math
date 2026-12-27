import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Gauge,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { cartoonAudio } from '../utils/cartoonAudioEngine';
import { getMulLessonConfig, MulLessonId } from '../data/mulLessonConfigs';
import { MulBibleJollamanStudio } from './MulBibleJollamanStudio';
import { ShortsCompactControlBar } from './ShortsCompactControlBar';

interface MulLessonShortsPlayerProps {
  lessonId: MulLessonId;
  onClose: () => void;
  closeLabel?: string;
  isModal?: boolean;
  previewMode?: boolean;
  previewPaused?: boolean;
  bareStage?: boolean;
  externalPlaying?: boolean;
  externalSoundEnabled?: boolean;
  holdAtEnd?: boolean;
  onAnimationEnd?: () => void;
  replayToken?: number;
  globalEnglish?: boolean;
}

interface LessonStepMeta {
  step: number;
  shortTitle: string;
  tipBar: string;
}

const INK = '#141B29';
const BLUE_1F = '#2563EB';
const RED_2F = '#DC2626';
const GOLD_SUM = '#FACC15';

const COL_X = [90, 152, 214, 276] as const;
const COL_X_5 = [74, 126, 178, 230, 282] as const;

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * clamp01(t);
const easeOutCubic = (t: number) => 1 - Math.pow(1 - clamp01(t), 3);
const easeInOutCubic = (t: number) => {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};

export const MulLessonShortsPlayer: React.FC<MulLessonShortsPlayerProps> = ({
  lessonId,
  onClose,
  closeLabel = '목록',
  isModal = false,
  previewMode = false,
  previewPaused = false,
  bareStage = false,
  externalPlaying,
  externalSoundEnabled,
  holdAtEnd = false,
  onAnimationEnd,
  replayToken = 0,
  globalEnglish = false,
}) => {
  const config = getMulLessonConfig(lessonId);

  // Delegate 2-digit x 2-digit (1 ones-carry) directly to the locked Bible engine (16 × 12)
  if (lessonId === 'mul_2by2_ones_carry') {
    return (
      <MulBibleJollamanStudio
        initialNumA={16}
        initialNumB={12}
        lockedLessonTitle={config.title}
        onClose={onClose}
        closeLabel={closeLabel}
        isModal={isModal}
        previewMode={previewMode}
        previewPaused={previewPaused}
        bareStage={bareStage}
        externalPlaying={externalPlaying}
        externalSoundEnabled={externalSoundEnabled}
        holdAtEnd={holdAtEnd}
        onAnimationEnd={onAnimationEnd}
        replayToken={replayToken}
        globalEnglish={globalEnglish}
      />
    );
  }

  return (
    <SpecializedMulLessonCanvas
      lessonId={lessonId}
      onClose={onClose}
      closeLabel={closeLabel}
      isModal={isModal}
      previewMode={previewMode}
      previewPaused={previewPaused}
      bareStage={bareStage}
      externalPlaying={externalPlaying}
      externalSoundEnabled={externalSoundEnabled}
      holdAtEnd={holdAtEnd}
      onAnimationEnd={onAnimationEnd}
      replayToken={replayToken}
      globalEnglish={globalEnglish}
    />
  );
};

const SpecializedMulLessonCanvas: React.FC<MulLessonShortsPlayerProps> = ({
  lessonId,
  onClose,
  closeLabel = '목록',
  isModal = false,
  previewMode = false,
  previewPaused = false,
  bareStage = false,
  externalPlaying,
  externalSoundEnabled,
  holdAtEnd = false,
  onAnimationEnd,
  replayToken = 0,
  globalEnglish = false,
}) => {
  const config = getMulLessonConfig(lessonId);

  const [step, setStep] = useState<number>(previewMode ? 1 : 0);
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

  // Reset step when switching lessonId or triggering replayToken
  useEffect(() => {
    pendingSeekProgressRef.current = 0;
    animProgressRef.current = 0;
    lastAnimStepKeyRef.current = '';
    animAudioCueRef.current.clear();
    endedFiredRef.current = false;
    setStep(previewMode ? 1 : 0);
    setAnimProgress(0);
    setIsPlaying(true);
  }, [lessonId, previewMode, replayToken]);

  const stepsMeta = useMemo<LessonStepMeta[]>(() => {
    switch (lessonId) {
      case 'mul_3by1_no_carry':
        return [
          { step: 0, shortTitle: '문제 대기', tipBar: '0단계 · 123 × 3! 올림 없이 일→십→백 순서로 곱해요!' },
          { step: 1, shortTitle: '일 3×3', tipBar: '1단계 · 3×3=9! 일의 자리 9가 아래로 쑥!' },
          { step: 2, shortTitle: '십 3×2', tipBar: '2단계 · 3×2=6! 십의 자리 6이 아래로 쑥!' },
          { step: 3, shortTitle: '백 3×1!', tipBar: '3단계 · 3×1=3! 백의 자리까지 맞춰 369 완성!' },
        ];
      case 'mul_3by1_carry1':
        return [
          { step: 0, shortTitle: '문제 대기', tipBar: '0단계 · 216 × 3! 일의 자리에서 1번 받아올림 있어요!' },
          { step: 1, shortTitle: '일 6×3', tipBar: '1단계 · 6×3=18! 올림 1은 십의 자리 위로, 8은 아래로!' },
          { step: 2, shortTitle: '십 3×1', tipBar: '2단계 · 3×1=3이 십의 자리 아래로 쿵!!' },
          { step: 3, shortTitle: '꿀밤→사용✓', tipBar: '3단계 · 꿀밤! 올림 1 내려 3+1=4 합체 → 사용 완료 /!' },
          { step: 4, shortTitle: '백 3×2!', tipBar: '4단계 · 3×2=6! 백의 자리에 6 착지 → 648 완성!' },
        ];
      case 'mul_3by1_carry2':
        return [
          { step: 0, shortTitle: '문제 대기', tipBar: '0단계 · 368 × 4! 받아올림 2번 연속 도미노 도전!' },
          { step: 1, shortTitle: '일 8×4', tipBar: '1단계 · 8×4=32! 십의 올림 3 위로, 2 아래로!' },
          { step: 2, shortTitle: '십 4×6', tipBar: '2단계 · 4×6=24! 먼저 24가 솟구쳐 아래로 쿵!' },
          { step: 3, shortTitle: '24+3→27', tipBar: '3단계 · 꿀밤! 24+3=27 → 7 남고 2는 백의 올림! (3 /)' },
          { step: 4, shortTitle: '백 4×3', tipBar: '4단계 · 4×3=12! 백·천 자리로 12가 쿵!' },
          { step: 5, shortTitle: '올림+2→1472', tipBar: '5단계 · 백의 올림 2 바로 내려 12+2=14 → 1472 완성!' },
        ];
      case 'mul_tens_x_tens':
        return [
          { step: 0, shortTitle: '문제 대기', tipBar: '0단계 · 30 × 70! 뒤에 붙은 0이 몇 개인지 먼저 세어요!' },
          { step: 1, shortTitle: '0 두개 내림', tipBar: '1단계 · 제이맨이 점프해서 0 두 개를 직접 데려와요!' },
          { step: 2, shortTitle: '3×7→2100!', tipBar: '2단계 · 남은 3×7=21이 00 앞 천·백 자리에 착지 → 2100!' },
        ];
      case 'mul_2by2_x_tens':
        return [
          { step: 0, shortTitle: '문제 대기', tipBar: '0단계 · 24 × 30! 30의 0 하나 먼저 데려와 시작해요!' },
          { step: 1, shortTitle: '0 한개 내림', tipBar: '1단계 · 제이맨이 점프해서 0 한 개를 직접 데려와요!' },
          { step: 2, shortTitle: '십 3×4', tipBar: '2단계 · 3×4=12! 백의 올림 1 위로, 2는 0 옆 십의 자리로!' },
          { step: 3, shortTitle: '백 3×2', tipBar: '3단계 · 3×2=6이 백의 자리로 쿵!' },
          { step: 4, shortTitle: '6+1→720!', tipBar: '4단계 · 꿀밤! 백의 올림 1 합쳐 7 → 720 완성! (1 /)' },
        ];
      case 'mul_1by2_split':
        return [
          { step: 0, shortTitle: '문제 대기', tipBar: '0단계 · 4 × 13! 3×4 먼저 곱해 올리고, 1×4는 한 줄로 끝내요!' },
          { step: 1, shortTitle: '일 3×4', tipBar: '1단계 · 3×4=12! 올림 1은 십의 자리 위로, 2는 일의 자리 아래로!' },
          { step: 2, shortTitle: '십 1×4', tipBar: '2단계 · 십의 자리 1과 위 4가 만나 1×4=4가 십의 자리 아래로 쿵!!' },
          { step: 3, shortTitle: '꿀밤·4+1→52!', tipBar: '3단계 · 경광등+꿀밤! 올림 1 끌어내려 4+1=5 완성 → 한 줄 52!' },
        ];
      case 'mul_3by1_mid_zero':
        return [
          { step: 0, shortTitle: '문제 대기', tipBar: '0단계 · 304 × 5! 가운데 0이 있어도 올림 2가 살아남아요!' },
          { step: 1, shortTitle: '일 4×5', tipBar: '1단계 · 4×5=20! 일의 자리 0 착지, 십의 자리에 2 올림!' },
          { step: 2, shortTitle: '십 0×5', tipBar: '2단계 · 0×5=0이지만 잠깐! 위에 올린 2가 남아 있어요!' },
          { step: 3, shortTitle: '꿀밤→2 생존', tipBar: '3단계 · 꿀밤! 올림 2를 끌어내려 0+2=2 십의 자리 생존!' },
          { step: 4, shortTitle: '백 3×5!', tipBar: '4단계 · 3×5=15가 천·백 자리에 착지 → 1520 완성!' },
        ];
      case 'mul_2by1_carry_ones':
        return [
          { step: 0, shortTitle: '문제 대기', tipBar: '0단계 · 16 × 3! 3×6=18의 1을 어디에 써야 할까?' },
          { step: 1, shortTitle: '18 냅다 씀!', tipBar: '1단계 · 앗! 3×6=18에서 1을 십의 자리 아래에 냅다 써버렸다!' },
          { step: 2, shortTitle: '1 직접 올림!', tipBar: '2단계 · 삐용! 제이맨이 아래의 1을 직접 들고 점프해 십의 자리 위로 올림!' },
          { step: 3, shortTitle: '십 3×1=3', tipBar: '3단계 · 3×1=3이 십의 자리 아래로 쿵! 이제 위 올림 1과 합체!' },
          { step: 4, shortTitle: '꿀밤→48', tipBar: '4단계 · 꿀밤! 3+1=4 합체 → 48 완성! (올림 1 사용 ✓)' },
        ];
      case 'mul_2by1_double_carry':
        return [
          { step: 0, shortTitle: '문제 대기', tipBar: '0단계 · 58 × 4! 4×8=32의 3을 어디에 써야 할까?' },
          { step: 1, shortTitle: '32 냅다 씀!', tipBar: '1단계 · 앗! 4×8=32에서 3을 십의 자리 아래에 냅다 써버렸다!' },
          { step: 2, shortTitle: '3 직접 올림!', tipBar: '2단계 · 삐용! 제이맨이 아래의 3을 직접 들고 점프해 십의 자리 위로 올림!' },
          { step: 3, shortTitle: '십 4×5=20', tipBar: '3단계 · 4×5=20이 백·십 자리 아래로 쿵! 이제 위 올림 3과 합체!' },
          { step: 4, shortTitle: '꿀밤→232', tipBar: '4단계 · 꿀밤! 20+3=23 합체 → 232 완성! (올림 3 사용 ✓)' },
        ];
      case 'mul_3by_tens_zeros':
        return [
          { step: 0, shortTitle: '문제 대기', tipBar: '0단계 · 240 × 30! 뒤에 붙은 0 두 개를 먼저 일·십 자리에 깔아요!' },
          { step: 1, shortTitle: '0 두개 내림', tipBar: '1단계 · 제이맨이 점프해서 0 두 개를 일·십 자리에 나란히 내려놔요!' },
          { step: 2, shortTitle: '백 3×4=12', tipBar: '2단계 · 남은 24×3! 3×4=12 → 천의 올림 1 위로, 2는 백의 자리로!' },
          { step: 3, shortTitle: '천 3×2=6', tipBar: '3단계 · 3×2=6이 천의 자리로 쿵! 이제 위 올림 1과 합체!' },
          { step: 4, shortTitle: '6+1→7200!', tipBar: '4단계 · 6만 쓰면 6200 ❌! 경광등+꿀밤! 올림 1 합쳐 7200 완성!' },
        ];
      case 'mul_3by_tens_143x20':
        return [
          { step: 0, shortTitle: '문제 대기', tipBar: '0단계 · 143 × 20! 먼저 제이맨이 계산을 시작해 볼까요?' },
          { step: 1, shortTitle: '2×3=6 실수!', tipBar: '1단계(경보) · 앗! 0을 먼저 안 내리고 2×3=6을 일의 자리에 써버렸다! 삐용!' },
          { step: 2, shortTitle: '0 한개 내림', tipBar: '2단계 · 제이맨이 점프해서 0 한 개를 일의 자리에 직접 내려놔요!' },
          { step: 3, shortTitle: '십 2×3=6', tipBar: '3단계 · 남은 143×2! 2×3=6이 0 벽돌 옆 십의 자리에 착지!' },
          { step: 4, shortTitle: '백 2×4=8', tipBar: '4단계 · 십의 자리 4와 곱한 2×4=8이 백의 자리에 착지 → 일의 자리로!' },
          { step: 5, shortTitle: '천 2×1→2860!', tipBar: '5단계 · 2×1=2가 천의 자리에 착지 → 2860 완성!!' },
        ];
      case 'mul_3by2_shift_trap':
        return [
          { step: 0, shortTitle: '문제 대기', tipBar: '0단계 · 213 × 24! 1층 852 완성, 이제 빨간 2층을 쓸 차례인데…' },
          { step: 1, shortTitle: '2층 실수!', tipBar: '1단계(경고) · 앗! 2층 426을 한 칸 안 밀고 일의 자리 끝에 맞춰 1278 ❌!!' },
          { step: 2, shortTitle: '경광등·0쿵!', tipBar: '2단계(경보) · 삐용! ×20이니까 일의 자리에 빨간 0 벽돌 추락! 오답 산산조각!' },
          { step: 3, shortTitle: '밀어 4260!', tipBar: '3단계(빨강) · 0 벽돌 왼쪽 천·백·십 자리에 4, 2, 6 착지 → 4260 ⭕!' },
          { step: 4, shortTitle: '합체 5112!', tipBar: '4단계(금빛) · 852 + 4260 (십·백 올림 포함) = 정답 5112 완성!!' },
        ];
      case 'mul_3by_bonus_zero_trap':
        return [
          { step: 0, shortTitle: '문제 대기', tipBar: '0단계 · 250 × 40! 원래 0 두 개만 보고 1000이라 쓰면 큰일나요!' },
          { step: 1, shortTitle: '0 두개 내림', tipBar: '1단계 · 먼저 250과 40의 끝 0 두 개를 일·십 자리에 깔아 둬요!' },
          { step: 2, shortTitle: '경광등! 1000?!', tipBar: '2단계(경보) · 1000이라 쓰면 경광등! 알맹이 25×4를 다시 확인해야 해!' },
          { step: 3, shortTitle: '25×4=100!', tipBar: '3단계(경보) · 삐용! 1000 산산조각! 알맹이 25×4=100에서 0 두 개 더 탄생!' },
          { step: 4, shortTitle: '0이 4개=10000!', tipBar: '4단계(금빛) · 25×4=100 뒤에 0 두 개 붙여 총 0이 4개! 정답 10000!!' },
        ];
      default:
        return [];
    }
  }, [lessonId]);

  const maxStep = stepsMeta.length - 1;
  const activeMeta = stepsMeta[step] ?? stepsMeta[0];

  // Unlock audio on interaction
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

    const is2by1CarryTrap =
      lessonId === 'mul_2by1_carry_ones' || lessonId === 'mul_2by1_double_carry';

    const is41ZerosLesson =
      lessonId === 'mul_3by_tens_zeros' || lessonId === 'mul_3by_bonus_zero_trap';

    const isCarryMergeStep =
      (lessonId === 'mul_3by1_carry1' && step === 3) ||
      (lessonId === 'mul_3by1_carry2' && (step === 3 || step === 5)) ||
      (lessonId === 'mul_2by2_x_tens' && step === 4) ||
      (lessonId === 'mul_3by_tens_zeros' && step === 4) ||
      (lessonId === 'mul_1by2_split' && step === 3) ||
      (lessonId === 'mul_3by1_mid_zero' && step === 3) ||
      (is2by1CarryTrap && step === 4);

    const isFirstCarryBonkStep =
      (lessonId === 'mul_3by1_carry1' && step === 3) ||
      (lessonId === 'mul_3by1_carry2' && step === 3) ||
      (lessonId === 'mul_1by2_split' && step === 3) ||
      (lessonId === 'mul_3by1_mid_zero' && step === 3) ||
      (is2by1CarryTrap && step === 4);

    const isFinalStep = step === maxStep;
    const baseMs =
      step === 0
        ? 1400
        : (lessonId === 'mul_tens_x_tens' || is41ZerosLesson) && step === 1
        ? 4200
        : lessonId === 'mul_3by2_shift_trap' && step === 4
        ? 4600
        : lessonId === 'mul_3by_tens_143x20' && step === 1
        ? 3600
        : lessonId === 'mul_3by_bonus_zero_trap' && step === 3
        ? 3800
        : is2by1CarryTrap && step === 2
        ? 3600
        : isCarryMergeStep
        ? 3300
        : isFinalStep
        ? 3800
        : 3200;
    const durationMs = previewMode
      ? baseMs * 0.72
      : slowMode
      ? baseMs * 1.8
      : baseMs;
    const baseHoldMs = previewMode
      ? 120
      : step === 0
      ? 200
      : isFinalStep
      ? slowMode
        ? 1400
        : 800
      : slowMode
      ? 900
      : 450;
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
          if (prog >= 0.02) fireOnce('m_idle_boing', 'boing', 0.02);
        } else if (lessonId === 'mul_tens_x_tens') {
          if (step === 1) {
            if (prog >= 0.04) fireOnce('t_s1_j1', 'jump', 0.04);
            if (prog >= 0.16) fireOnce('t_s1_g1', 'pop', 0.16);
            if (prog >= 0.42) fireOnce('t_s1_z1', 'thud', 0.42);
            if (prog >= 0.48) fireOnce('t_s1_j2', 'jump', 0.48);
            if (prog >= 0.62) fireOnce('t_s1_g2', 'pop', 0.62);
            if (prog >= 0.86) fireOnce('t_s1_z2', 'thud', 0.86);
          } else if (step === 2) {
            if (prog >= 0.14) fireOnce('t_s2_j', 'jump', 0.14);
            if (prog >= 0.3) fireOnce('t_s2_hit', 'bonk', 0.3);
            if (prog >= 0.46) fireOnce('t_s2_pop', 'pop', 0.46);
            if (prog >= 0.74) fireOnce('t_s2_land', 'ding', 0.74);
            if (prog >= 0.78) fireOnce('t_s2_win', 'fanfare', 0.78);
          }
        } else if (lessonId === 'mul_2by2_x_tens') {
          if (step === 1) {
            if (prog >= 0.04) fireOnce('zt_s1_j', 'jump', 0.04);
            if (prog >= 0.24) fireOnce('zt_s1_hit', 'pop', 0.24);
            if (prog >= 0.7) fireOnce('zt_s1_thud', 'thud', 0.7);
          } else if (step === 2) {
            if (prog >= 0.04) fireOnce('zt_s2_j', 'jump', 0.04);
            if (prog >= 0.18) fireOnce('zt_s2_hit', 'bonk', 0.18);
            if (prog >= 0.34) fireOnce('zt_s2_pop', 'pop', 0.34);
            if (prog >= 0.56) fireOnce('zt_s2_fly', 'whoosh', 0.56);
            if (prog >= 0.84) fireOnce('zt_s2_land', 'ding', 0.84);
          } else if (step === 3) {
            if (prog >= 0.06) fireOnce('zt_s3_j', 'jump', 0.06);
            if (prog >= 0.2) fireOnce('zt_s3_hit', 'bonk', 0.2);
            if (prog >= 0.34) fireOnce('zt_s3_pop', 'pop', 0.34);
            if (prog >= 0.84) fireOnce('zt_s3_thud', 'thud', 0.84);
          } else if (step === 4) {
            if (prog >= 0.03) fireOnce('zt_s4_reach', 'whoosh', 0.03);
            if (prog >= 0.05) fireOnce('zt_s4_siren', 'siren', 0.05);
            if (prog >= 0.08) fireOnce('zt_s4_bonk', 'bonk', 0.08);
            if (prog >= 0.22) fireOnce('zt_s4_pull', 'whoosh', 0.22);
            if (prog >= 0.48) fireOnce('zt_s4_ding', 'ding', 0.48);
            if (prog >= 0.74) fireOnce('zt_s4_win', 'fanfare', 0.74);
          }
        } else if (lessonId === 'mul_1by2_split') {
          if (step === 1) {
            if (prog >= 0.03) fireOnce('s12_s1_j', 'jump', 0.03);
            if (prog >= 0.18) fireOnce('s12_s1_hit', 'bonk', 0.18);
            if (prog >= 0.34) fireOnce('s12_s1_pop', 'pop', 0.34);
            if (prog >= 0.85) fireOnce('s12_s1_land', 'ding', 0.85);
          } else if (step === 2) {
            if (prog >= 0.03) fireOnce('s12_s2_j', 'jump', 0.03);
            if (prog >= 0.18) fireOnce('s12_s2_hit', 'bonk', 0.18);
            if (prog >= 0.34) fireOnce('s12_s2_pop', 'pop', 0.34);
            if (prog >= 0.56) fireOnce('s12_s2_fly', 'whoosh', 0.56);
            if (prog >= 0.85) fireOnce('s12_s2_thud', 'thud', 0.85);
          } else if (step === 3) {
            if (prog >= 0.03) fireOnce('s12_s3_reach', 'whoosh', 0.03);
            if (prog >= 0.05) fireOnce('s12_s3_siren', 'siren', 0.05);
            if (prog >= 0.08) fireOnce('s12_s3_bonk', 'bonk', 0.08);
            if (prog >= 0.22) fireOnce('s12_s3_pull', 'whoosh', 0.22);
            if (prog >= 0.48) fireOnce('s12_s3_ding', 'ding', 0.48);
            if (prog >= 0.74) fireOnce('s12_s3_win', 'fanfare', 0.74);
          }
        } else if (is2by1CarryTrap) {
          if (step === 1) {
            if (prog >= 0.03) fireOnce('c21_s1_j', 'jump', 0.03);
            if (prog >= 0.18) fireOnce('c21_s1_hit', 'bonk', 0.18);
            if (prog >= 0.33) fireOnce('c21_s1_pop', 'pop', 0.33);
            if (prog >= 0.56) fireOnce('c21_s1_fly', 'whoosh', 0.56);
            if (prog >= 0.85) fireOnce('c21_s1_oops', 'boing', 0.85);
          } else if (step === 2) {
            if (prog >= 0.03) fireOnce('c21_s2_siren', 'siren', 0.03);
            if (prog >= 0.1) fireOnce('c21_s2_hop', 'jump', 0.1);
            if (prog >= 0.24) fireOnce('c21_s2_grab', 'pop', 0.24);
            if (prog >= 0.36) fireOnce('c21_s2_lift', 'whoosh', 0.36);
            if (prog >= 0.68) fireOnce('c21_s2_place', 'ding', 0.68);
          } else if (step === 3) {
            if (prog >= 0.03) fireOnce('c21_s3_j', 'jump', 0.03);
            if (prog >= 0.18) fireOnce('c21_s3_hit', 'bonk', 0.18);
            if (prog >= 0.33) fireOnce('c21_s3_pop', 'pop', 0.33);
            if (prog >= 0.56) fireOnce('c21_s3_fly', 'whoosh', 0.56);
            if (prog >= 0.84) fireOnce('c21_s3_thud', 'thud', 0.84);
          } else if (step === 4) {
            if (prog >= 0.03) fireOnce('c21_s4_reach', 'whoosh', 0.03);
            if (prog >= 0.08) fireOnce('c21_s4_bonk', 'bonk', 0.08);
            if (prog >= 0.22) fireOnce('c21_s4_pull', 'whoosh', 0.22);
            if (prog >= 0.48) fireOnce('c21_s4_ding', 'ding', 0.48);
            if (prog >= 0.74) fireOnce('c21_s4_win', 'fanfare', 0.74);
          }
        } else if (lessonId === 'mul_3by_tens_zeros') {
          if (step === 1) {
            if (prog >= 0.04) fireOnce('z41_s1_j1', 'jump', 0.04);
            if (prog >= 0.16) fireOnce('z41_s1_g1', 'pop', 0.16);
            if (prog >= 0.42) fireOnce('z41_s1_z1', 'thud', 0.42);
            if (prog >= 0.48) fireOnce('z41_s1_j2', 'jump', 0.48);
            if (prog >= 0.62) fireOnce('z41_s1_g2', 'pop', 0.62);
            if (prog >= 0.86) fireOnce('z41_s1_z2', 'thud', 0.86);
          } else if (step === 2) {
            if (prog >= 0.04) fireOnce('z41_s2_j', 'jump', 0.04);
            if (prog >= 0.18) fireOnce('z41_s2_hit', 'bonk', 0.18);
            if (prog >= 0.34) fireOnce('z41_s2_pop', 'pop', 0.34);
            if (prog >= 0.56) fireOnce('z41_s2_fly', 'whoosh', 0.56);
            if (prog >= 0.84) fireOnce('z41_s2_land', 'ding', 0.84);
          } else if (step === 3) {
            if (prog >= 0.06) fireOnce('z41_s3_j', 'jump', 0.06);
            if (prog >= 0.2) fireOnce('z41_s3_hit', 'bonk', 0.2);
            if (prog >= 0.34) fireOnce('z41_s3_pop', 'pop', 0.34);
            if (prog >= 0.84) fireOnce('z41_s3_thud', 'thud', 0.84);
          } else if (step === 4) {
            if (prog >= 0.03) fireOnce('z41_s4_reach', 'whoosh', 0.03);
            if (prog >= 0.05) fireOnce('z41_s4_siren', 'siren', 0.05);
            if (prog >= 0.08) fireOnce('z41_s4_bonk', 'bonk', 0.08);
            if (prog >= 0.22) fireOnce('z41_s4_pull', 'whoosh', 0.22);
            if (prog >= 0.48) fireOnce('z41_s4_ding', 'ding', 0.48);
            if (prog >= 0.74) fireOnce('z41_s4_win', 'fanfare', 0.74);
          }
        } else if (lessonId === 'mul_3by_tens_143x20') {
          if (step === 1) {
            if (prog >= 0.04) fireOnce('m143_s1_j', 'jump', 0.04);
            if (prog >= 0.18) fireOnce('m143_s1_hit', 'bonk', 0.18);
            if (prog >= 0.32) fireOnce('m143_s1_pop', 'pop', 0.32);
            if (prog >= 0.5) fireOnce('m143_s1_fly', 'whoosh', 0.5);
            if (prog >= 0.68) fireOnce('m143_s1_oops', 'boing', 0.68);
            if (prog >= 0.7) fireOnce('m143_s1_siren', 'siren', 0.7);
          } else if (step === 2) {
            if (prog >= 0.04) fireOnce('m143_s2_j', 'jump', 0.04);
            if (prog >= 0.24) fireOnce('m143_s2_pop', 'pop', 0.24);
            if (prog >= 0.7) fireOnce('m143_s2_shat', 'shatter', 0.7);
            if (prog >= 0.72) fireOnce('m143_s2_thud', 'thud', 0.72);
          } else if (step >= 3 && step <= 5) {
            if (prog >= 0.04) fireOnce(`m143_s${step}_j`, 'jump', 0.04);
            if (prog >= 0.18) fireOnce(`m143_s${step}_hit`, 'bonk', 0.18);
            if (prog >= 0.34) fireOnce(`m143_s${step}_pop`, 'pop', 0.34);
            if (prog >= 0.56) fireOnce(`m143_s${step}_fly`, 'whoosh', 0.56);
            if (prog >= 0.84) fireOnce(`m143_s${step}_land`, 'ding', 0.84);
            if (step === 5 && prog >= 0.76) fireOnce('m143_s5_win', 'fanfare', 0.76);
          }
        } else if (lessonId === 'mul_3by2_shift_trap') {
          if (step === 1) {
            if (prog >= 0.03) fireOnce('sh41_s1_j', 'jump', 0.03);
            if (prog >= 0.18) fireOnce('sh41_s1_hit', 'bonk', 0.18);
            if (prog >= 0.34) fireOnce('sh41_s1_pop', 'pop', 0.34);
            if (prog >= 0.85) fireOnce('sh41_s1_oops', 'boing', 0.85);
          } else if (step === 2) {
            if (prog >= 0.02) fireOnce('sh41_s2_siren', 'siren', 0.02);
            if (prog >= 0.37) fireOnce('sh41_s2_thud', 'thud', 0.37);
            if (prog >= 0.41) fireOnce('sh41_s2_shat', 'shatter', 0.41);
          } else if (step === 3) {
            if (prog >= 0.03) fireOnce('sh41_s3_j', 'jump', 0.03);
            if (prog >= 0.18) fireOnce('sh41_s3_hit', 'bonk', 0.18);
            if (prog >= 0.34) fireOnce('sh41_s3_pop', 'pop', 0.34);
            if (prog >= 0.56) fireOnce('sh41_s3_fly', 'whoosh', 0.56);
            if (prog >= 0.84) fireOnce('sh41_s3_land', 'ding', 0.84);
          } else if (step === 4) {
            if (prog >= 0.06) fireOnce('sh41_s4_spin', 'whoosh', 0.06);
            if (prog >= 0.24) fireOnce('sh41_s4_drop', 'pop', 0.24);
            if (prog >= 0.36) fireOnce('sh41_s4_c1', 'coin', 0.36);
            if (prog >= 0.5) fireOnce('sh41_s4_c2', 'coin', 0.5);
            if (prog >= 0.65) fireOnce('sh41_s4_c3', 'coin', 0.65);
            if (prog >= 0.78) fireOnce('sh41_s4_c4', 'coin', 0.78);
            if (prog >= 0.84) fireOnce('sh41_s4_win', 'fanfare', 0.84);
          }
        } else if (lessonId === 'mul_3by_bonus_zero_trap') {
          if (step === 1) {
            if (prog >= 0.04) fireOnce('bz41_s1_j1', 'jump', 0.04);
            if (prog >= 0.16) fireOnce('bz41_s1_g1', 'pop', 0.16);
            if (prog >= 0.42) fireOnce('bz41_s1_z1', 'thud', 0.42);
            if (prog >= 0.48) fireOnce('bz41_s1_j2', 'jump', 0.48);
            if (prog >= 0.62) fireOnce('bz41_s1_g2', 'pop', 0.62);
            if (prog >= 0.86) fireOnce('bz41_s1_z2', 'thud', 0.86);
          } else if (step === 2) {
            if (prog >= 0.1) fireOnce('bz41_s2_pop', 'pop', 0.1);
            if (prog >= 0.45) fireOnce('bz41_s2_siren', 'siren', 0.45);
            if (prog >= 0.55) fireOnce('bz41_s2_oops', 'boing', 0.55);
          } else if (step === 3) {
            if (prog >= 0.22) fireOnce('bz41_s3_shat', 'shatter', 0.22);
            if (prog >= 0.36) fireOnce('bz41_s3_j1', 'jump', 0.36);
            if (prog >= 0.45) fireOnce('bz41_s3_hit1', 'bonk', 0.45);
            if (prog >= 0.58) fireOnce('bz41_s3_j2', 'jump', 0.58);
            if (prog >= 0.67) fireOnce('bz41_s3_hit2', 'pop', 0.67);
            if (prog >= 0.82) fireOnce('bz41_s3_land', 'ding', 0.82);
          } else if (step === 4) {
            if (prog >= 0.18) fireOnce('bz41_s4_coin', 'coin', 0.18);
            if (prog >= 0.68) fireOnce('bz41_s4_win', 'fanfare', 0.68);
          }
        } else {
          if (isCarryMergeStep) {
            if (isFirstCarryBonkStep) {
              if (prog >= 0.03) fireOnce(`m3_reach_${step}`, 'whoosh', 0.03);
              if (prog >= 0.05) fireOnce(`m3_siren_${step}`, 'siren', 0.05);
              if (prog >= 0.08) fireOnce(`m3_bonk_${step}`, 'bonk', 0.08);
              if (prog >= 0.22) fireOnce(`m3_pull_${step}`, 'whoosh', 0.22);
              if (prog >= 0.48) fireOnce(`m3_ding_${step}`, 'ding', 0.48);
              if (lessonId === 'mul_3by1_carry2' && step === 3 && prog >= 0.6) {
                fireOnce('m3_upcarry2', 'pop', 0.6);
              }
            } else {
              // 2nd carry (368×4 Step 5): learned already — smoothly fetch & add without bonk or siren!
              if (prog >= 0.04) fireOnce(`m3_reach_${step}`, 'whoosh', 0.04);
              if (prog >= 0.18) fireOnce(`m3_pull_${step}`, 'whoosh', 0.18);
              if (prog >= 0.42) fireOnce(`m3_ding_${step}`, 'ding', 0.42);
            }
            if (isFinalStep && prog >= 0.74) fireOnce('m3_win', 'fanfare', 0.74);
          } else {
            if (prog >= 0.03) fireOnce(`m3_j_${step}`, 'jump', 0.03);
            if (prog >= 0.18) fireOnce(`m3_h1_${step}`, 'bonk', 0.18);
            if (prog >= 0.33) fireOnce(`m3_h2_${step}`, 'pop', 0.33);
            if (prog >= 0.56) fireOnce(`m3_fly_${step}`, 'whoosh', 0.56);
            if (prog >= 0.84) {
              const isDropThud =
                (lessonId === 'mul_3by1_carry1' && step === 2) ||
                (lessonId === 'mul_3by1_carry2' && (step === 2 || step === 4)) ||
                (lessonId === 'mul_3by1_mid_zero' && step === 2);
              fireOnce(`m3_land_${step}`, isDropThud ? 'thud' : 'ding', 0.84);
            }
            if (isFinalStep && prog >= 0.78) fireOnce('m3_win', 'fanfare', 0.78);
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
  }, [step, effectivePlaying, previewMode, slowMode, effectiveSound, lessonId, maxStep, holdAtEnd, replayToken]);

  const is2by1CarryTrapLesson =
    lessonId === 'mul_2by1_carry_ones' || lessonId === 'mul_2by1_double_carry';

  const hasSirenOrHaloThisStep =
    ((lessonId === 'mul_3by1_carry1' ||
      lessonId === 'mul_3by1_carry2' ||
      lessonId === 'mul_1by2_split' ||
      lessonId === 'mul_3by1_mid_zero') &&
      step === 3) ||
    ((lessonId === 'mul_2by2_x_tens' || lessonId === 'mul_3by_tens_zeros') && step === 4) ||
    (lessonId === 'mul_3by2_shift_trap' && (step === 2 || step === 4)) ||
    (lessonId === 'mul_3by_tens_143x20' && step === 1) ||
    (lessonId === 'mul_3by_bonus_zero_trap' && step === 2) ||
    (is2by1CarryTrapLesson && step === 2);

  useEffect(() => {
    if (!hasSirenOrHaloThisStep) {
      setBlinkOn(true);
      return;
    }
    const id = window.setInterval(() => setBlinkOn((v) => !v), 320);
    return () => window.clearInterval(id);
  }, [hasSirenOrHaloThisStep]);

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

  const isChampion =
    step === maxStep &&
    ((lessonId === 'mul_tens_x_tens' && animProgress >= 0.78) ||
      ((lessonId === 'mul_2by2_x_tens' || lessonId === 'mul_3by_tens_zeros') && animProgress >= 0.74) ||
      (lessonId === 'mul_3by_tens_143x20' && animProgress >= 0.76) ||
      (lessonId === 'mul_3by2_shift_trap' && animProgress >= 0.84) ||
      (lessonId === 'mul_3by_bonus_zero_trap' && animProgress >= 0.68) ||
      (lessonId === 'mul_3by1_carry2' && animProgress >= 0.74) ||
      (lessonId === 'mul_1by2_split' && animProgress >= 0.74) ||
      (is2by1CarryTrapLesson && animProgress >= 0.74) ||
      ((lessonId === 'mul_3by1_no_carry' ||
        lessonId === 'mul_3by1_carry1' ||
        lessonId === 'mul_3by1_mid_zero') &&
        animProgress >= 0.78));

  const p = animProgress;
  const showRedSirenNow =
    ((((lessonId === 'mul_3by1_carry1' ||
      lessonId === 'mul_3by1_carry2' ||
      lessonId === 'mul_1by2_split' ||
      lessonId === 'mul_3by1_mid_zero') &&
      step === 3) ||
      ((lessonId === 'mul_2by2_x_tens' || lessonId === 'mul_3by_tens_zeros') && step === 4)) &&
      p < 0.56) ||
    (lessonId === 'mul_3by2_shift_trap' && step === 2) ||
    (lessonId === 'mul_3by_tens_143x20' && step === 1 && p >= 0.68) ||
    (lessonId === 'mul_3by_bonus_zero_trap' && step === 2 && p >= 0.45) ||
    (is2by1CarryTrapLesson && step === 2 && p < 0.72);

  // =========================================================================
  // RENDER STAGE BY LESSON FAMILY
  // =========================================================================
  const renderSceneSvg = () => {
    if (lessonId === 'mul_tens_x_tens') {
      return renderTensXTensScene(step, p, isChampion);
    }
    if (lessonId === 'mul_2by2_x_tens') {
      return render2by2XTensScene(step, p, isChampion);
    }
    if (lessonId === 'mul_3by_tens_zeros') {
      return render3byTensZerosScene(step, p, isChampion);
    }
    if (lessonId === 'mul_3by_tens_143x20') {
      return render3byTens143x20Scene(step, p, isChampion);
    }
    if (lessonId === 'mul_3by2_shift_trap') {
      return render3by2ShiftTrapScene(step, p, isChampion, blinkOn, globalEnglish);
    }
    if (lessonId === 'mul_3by_bonus_zero_trap') {
      return render3byBonusZeroTrapScene(step, p, isChampion, globalEnglish);
    }
    if (lessonId === 'mul_1by2_split') {
      return render1by2SplitScene(step, p, isChampion);
    }
    if (lessonId === 'mul_3by1_mid_zero') {
      return render3by1MidZeroScene(step, p, isChampion);
    }
    if (lessonId === 'mul_2by1_carry_ones') {
      return render2by1CarryTrapScene(16, 3, step, p, isChampion);
    }
    if (lessonId === 'mul_2by1_double_carry') {
      return render2by1CarryTrapScene(58, 4, step, p, isChampion);
    }
    return render3by1Scene(lessonId, step, p, isChampion);
  };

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

      {/* Single-Column 3:4 Lesson Shorts Stage — Tap anywhere to toggle Play/Pause */}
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
            aria-label={`${config.problemLabel} 3:4 제이맨 곱셈 쇼츠`}
          >
            <defs>
              <linearGradient id="jlesson-34-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="72%" stopColor="#BAE6FD" />
                <stop offset="100%" stopColor="#E0F2FE" />
              </linearGradient>
              <linearGradient id="jlesson-34-night" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0F172A" />
                <stop offset="100%" stopColor="#1E293B" />
              </linearGradient>
            </defs>

            <rect
              x="0"
              y="0"
              width="360"
              height="480"
              fill={isChampion ? 'url(#jlesson-34-night)' : 'url(#jlesson-34-sky)'}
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
            {(lessonId === 'mul_3by_bonus_zero_trap'
              ? globalEnglish
                ? (['10K', '1K', 'H', 'T', 'O'] as const)
                : (['만', '천', '백', '십', '일'] as const)
              : globalEnglish
              ? (['1K', 'H', 'T', 'O'] as const)
              : (['천', '백', '십', '일'] as const)
            ).map((label, idx, arr) => {
              const colXArr = arr.length === 5 ? COL_X_5 : COL_X;
              const isOnesIdx = idx === arr.length - 1;
              return (
                <g key={label}>
                  <line
                    x1={colXArr[idx]}
                    y1="52"
                    x2={colXArr[idx]}
                    y2="424"
                    stroke={isChampion ? 'rgba(250,204,21,0.16)' : 'rgba(255,255,255,0.52)'}
                    strokeWidth="1.4"
                    strokeDasharray="4 4"
                  />
                  <text
                    x={colXArr[idx]}
                    y="44"
                    textAnchor="middle"
                    className="font-game"
                    fontSize="11"
                    fill={isChampion ? '#FDE047' : isOnesIdx ? BLUE_1F : '#334155'}
                  >
                    {label}
                  </text>
                </g>
              );
            })}

            {showRedSirenNow && (() => {
              const spinRad = p * Math.PI * 10;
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

            {renderSceneSvg()}

            {/* Bottom TIP Bar (hidden in bareStage shorts mode) */}
            {!bareStage && (
              <g transform="translate(12, 438)">
                <rect x="0" y="0" width="336" height="32" rx="6" fill="#0F172A" stroke="#334155" strokeWidth="1.6" />
                <text
                  x="168"
                  y="20"
                  textAnchor="middle"
                  className="font-game"
                  fontSize={activeMeta.tipBar.length > 44 ? '9.2' : activeMeta.tipBar.length > 38 ? '9.8' : '10.5'}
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

// ============================================================================
// SHARED JOLLAMAN SPRITE HELPER
// ============================================================================
function renderJollaman(
  x: number,
  y: number,
  rotate: number,
  scaleX: number,
  scaleY: number,
  isChampion: boolean,
  leftArmUp: boolean,
  hideLeftArm: boolean
) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scaleX}, ${scaleY})`}>
      {isChampion && (
        <path d="M -14 22 Q 0 13 14 22 L 20 38 L -20 38 Z" fill="#EF4444" stroke={INK} strokeWidth="2" />
      )}
      {!isChampion && (
        <path d="M -13 -5 L -22 -9 M -13 -3 L -21 -1" stroke="#7C3AED" strokeWidth="2.8" strokeLinecap="round" />
      )}
      <circle cx="0" cy="0" r="14" fill="#FFFFFF" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="2.8" />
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
      <line x1="0" y1="14" x2="0" y2="38" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="4" strokeLinecap="round" />
      {!hideLeftArm && (
        <line
          x1="0"
          y1="21"
          x2={leftArmUp ? -18 : isChampion ? -16 : -14}
          y2={leftArmUp ? 4 : isChampion ? 10 : 28}
          stroke={isChampion ? GOLD_SUM : INK}
          strokeWidth="3"
          strokeLinecap="round"
        />
      )}
      <line
        x1="0"
        y1="21"
        x2={leftArmUp ? 18 : isChampion ? 18 : 15}
        y2={leftArmUp ? 4 : isChampion ? 4 : 15}
        stroke={isChampion ? GOLD_SUM : INK}
        strokeWidth="3"
        strokeLinecap="round"
      />
      <line x1="0" y1="38" x2="-9" y2="54" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="3.2" strokeLinecap="round" />
      <line x1="0" y1="38" x2="9" y2="54" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="3.2" strokeLinecap="round" />
      <ellipse cx="-10" cy="56" rx="5.5" ry="3" fill={isChampion ? GOLD_SUM : '#7C3AED'} stroke={isChampion ? '#FFFFFF' : INK} strokeWidth="1.2" />
      <ellipse cx="10" cy="56" rx="5.5" ry="3" fill={isChampion ? GOLD_SUM : '#7C3AED'} stroke={isChampion ? '#FFFFFF' : INK} strokeWidth="1.2" />
    </g>
  );
}

function renderSlashCarry(
  x: number,
  y: number,
  scale: number,
  digit: number,
  used: boolean,
  slashT: number
) {
  return (
    <g opacity={used ? 0.58 : 1} transform={`translate(${x}, ${y}) scale(${scale})`}>
      <circle
        cx="0"
        cy="0"
        r="11.5"
        fill={used ? '#F1F5F9' : '#DBEAFE'}
        stroke={used ? '#64748B' : BLUE_1F}
        strokeWidth="2.3"
      />
      <text
        x="0"
        y="4.5"
        textAnchor="middle"
        className="font-mono-num font-bold"
        fontSize="13.5"
        fill={used ? '#475569' : BLUE_1F}
      >
        {digit}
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
}

// ============================================================================
// SCENE 1: 몇십 × 몇십 (30 × 70 = 2100) — "제이맨이 0 두 개를 직접 데려온다!"
// ============================================================================
function renderTensXTensScene(step: number, p: number, isChampion: boolean) {
  const zero1Taken = (step === 1 && p >= 0.16) || step >= 2;
  const zero2Taken = (step === 1 && p >= 0.62) || step >= 2;

  // Jollaman
  let jx: number = COL_X[3];
  let jy = 334;
  let jrot = 0;
  let jScaleX = 0.76;
  let jScaleY = 0.76;

  if (step === 0) {
    jy = 336;
    jScaleX = 0.84;
    jScaleY = 0.64;
  } else if (step === 1) {
    if (p < 0.14) {
      jy = lerp(334, 218, easeOutCubic(p / 0.14));
    } else if (p < 0.2) {
      jy = 218;
    } else if (p < 0.44) {
      jy = lerp(218, 334, easeInOutCubic((p - 0.2) / 0.24));
    } else if (p < 0.48) {
      jy = 334;
    } else if (p < 0.6) {
      jy = lerp(334, 152, easeOutCubic((p - 0.48) / 0.12));
    } else if (p < 0.64) {
      jy = 152;
    } else if (p < 0.9) {
      const t = easeInOutCubic((p - 0.64) / 0.26);
      jx = lerp(COL_X[3], COL_X[2], t);
      jy = lerp(152, 334, t) - Math.sin(t * Math.PI) * 18;
    } else {
      jx = COL_X[2];
      jy = 334;
    }
  } else if (step === 2) {
    if (p < 0.16) {
      const t = easeOutCubic(p / 0.16);
      jx = COL_X[2];
      jy = 334 - Math.sin(t * Math.PI) * 10;
    } else if (p < 0.32) {
      jx = COL_X[2];
      jy = lerp(334, 224, easeOutCubic((p - 0.16) / 0.16));
    } else if (p < 0.48) {
      jx = COL_X[2];
      jy = lerp(224, 334, easeInOutCubic((p - 0.32) / 0.16));
    } else {
      jx = COL_X[2];
      jy = p >= 0.78 ? 328 - Math.sin(clamp01((p - 0.78) / 0.22) * Math.PI) * 10 : 334;
    }
  }

  // Bottom '7' recoil in Step 2
  let b1Y = 204;
  if (step === 2) {
    if (p >= 0.3 && p < 0.42) b1Y = lerp(204, 154, easeOutCubic((p - 0.3) / 0.12));
    else if (p >= 0.42 && p < 0.56) b1Y = lerp(154, 204, easeInOutCubic((p - 0.42) / 0.14));
  }

  // Top '3' recoil in Step 2
  let a1Y = 138;
  if (step === 2) {
    if (p >= 0.4 && p < 0.48) a1Y = lerp(138, 124, easeOutCubic((p - 0.4) / 0.08));
    else if (p >= 0.48 && p < 0.58) a1Y = lerp(124, 138, easeInOutCubic((p - 0.48) / 0.1));
  }

  // Top & Bottom '0' wiggle when grabbed by Jollaman
  let b0Y = 204;
  if (step === 1 && p >= 0.14 && p < 0.22) {
    b0Y = lerp(204, 196, Math.sin(((p - 0.14) / 0.08) * Math.PI));
  }
  let a0Y = 138;
  if (step === 1 && p >= 0.6 && p < 0.68) {
    a0Y = lerp(138, 130, Math.sin(((p - 0.6) / 0.08) * Math.PI));
  }

  // Zero brick 1 carried directly by Jollaman (bottom '0' 276,190 -> 276,274)
  const z1Pos =
    step === 1 && p >= 0.16 && p < 0.2
      ? { x: COL_X[3], y: 190, scale: 1 }
      : step === 1 && p >= 0.2 && p < 0.44
      ? { x: COL_X[3], y: lerp(190, 274, easeInOutCubic((p - 0.2) / 0.24)), scale: 1 }
      : (step === 1 && p >= 0.44) || step >= 2
      ? { x: COL_X[3], y: 274, scale: 1 }
      : null;

  // Zero brick 2 carried directly by Jollaman in arc (top '0' 276,124 -> 214,274)
  const z2Pos =
    step === 1 && p >= 0.62 && p < 0.64
      ? { x: COL_X[3], y: 124, scale: 1 }
      : step === 1 && p >= 0.64 && p < 0.9
      ? (() => {
          const t = easeInOutCubic((p - 0.64) / 0.26);
          return {
            x: lerp(COL_X[3], COL_X[2], t),
            y: lerp(124, 274, t) - Math.sin(t * Math.PI) * 18,
            scale: 1,
          };
        })()
      : (step === 1 && p >= 0.9) || step >= 2
      ? { x: COL_X[2], y: 274, scale: 1 }
      : null;

  // '21' burst in Step 2: from top '3' (214, 126) -> above (146, 86) -> 천·백 (COL_X[0], COL_X[1], y=286)
  let twoOnePos: { x: number; y: number; scale: number } | null = null;
  if (step === 2 && p >= 0.44) {
    if (p < 0.6) {
      const t = easeOutCubic((p - 0.44) / 0.16);
      twoOnePos = { x: lerp(COL_X[2], COL_X[1], t), y: lerp(126, 86, t), scale: lerp(0.5, 1.15, t) };
    } else if (p < 0.78) {
      const t = easeInOutCubic((p - 0.6) / 0.18);
      twoOnePos = { x: COL_X[1], y: lerp(86, 286, t), scale: lerp(1.15, 1.0, t) };
    } else {
      const st = clamp01((p - 0.78) / 0.14);
      twoOnePos = { x: COL_X[1], y: 286, scale: 1 + Math.sin(st * Math.PI) * 0.2 };
    }
  }

  const carryingZeros =
    step === 1 && ((p >= 0.08 && p < 0.44) || (p >= 0.54 && p < 0.9));

  return (
    <g>
      {/* Top 3 0 */}
      <text x={COL_X[2]} y={a1Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={INK} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">
        3
      </text>
      <text x={COL_X[3]} y={a0Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={zero2Taken ? '#94A3B8' : RED_2F} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">
        0
      </text>
      {step === 0 && (
        <circle cx={COL_X[3]} cy="124" r="22" fill="none" stroke={RED_2F} strokeWidth="2.2" strokeDasharray="4 3" />
      )}

      {/* × 7 0 */}
      <text x="36" y="202" textAnchor="middle" className="font-mono-num font-bold" fontSize="28" fill="#1E293B" stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">
        ×
      </text>
      <text x={COL_X[2]} y={b1Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={step === 2 ? BLUE_1F : INK} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">
        7
      </text>
      <text x={COL_X[3]} y={b0Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={zero1Taken ? '#94A3B8' : RED_2F} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">
        0
      </text>
      {step === 0 && (
        <circle cx={COL_X[3]} cy="190" r="22" fill="none" stroke={RED_2F} strokeWidth="2.2" strokeDasharray="4 3" />
      )}

      {/* V connector in Step 2 */}
      {step === 2 && (
        <g>
          <line x1={COL_X[2]} y1="170" x2={COL_X[2]} y2="148" stroke={BLUE_1F} strokeWidth="3.8" strokeLinecap="round" />
          <polygon points={`${COL_X[2] - 6},153 ${COL_X[2]},142 ${COL_X[2] + 6},153`} fill={BLUE_1F} />
        </g>
      )}

      {/* Horizontal Bar */}
      <line x1="22" y1="218" x2="314" y2="218" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
      <line x1="22" y1="218" x2="314" y2="218" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />

      {/* 0 Brick 1 & 2 */}
      {z1Pos && (
        <g transform={`translate(${z1Pos.x}, ${z1Pos.y}) scale(${z1Pos.scale})`}>
          {isChampion ? (
            <text x="0" y="12" textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={GOLD_SUM} stroke={INK} strokeWidth="5.5" paintOrder="stroke">
              0
            </text>
          ) : (
            <>
              <rect x="-21" y="-16" width="42" height="32" rx="5" fill="#FEE2E2" stroke={RED_2F} strokeWidth="2.8" />
              <text x="0" y="9" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill={RED_2F}>0</text>
            </>
          )}
        </g>
      )}
      {z2Pos && (
        <g transform={`translate(${z2Pos.x}, ${z2Pos.y}) scale(${z2Pos.scale})`}>
          {isChampion ? (
            <text x="0" y="12" textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={GOLD_SUM} stroke={INK} strokeWidth="5.5" paintOrder="stroke">
              0
            </text>
          ) : (
            <>
              <rect x="-21" y="-16" width="42" height="32" rx="5" fill="#FEE2E2" stroke={RED_2F} strokeWidth="2.8" />
              <text x="0" y="9" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill={RED_2F}>0</text>
            </>
          )}
        </g>
      )}

      {/* '21' Digits (천=2, 백=1) */}
      {twoOnePos && (
        <g transform={`translate(${twoOnePos.x}, ${twoOnePos.y}) scale(${twoOnePos.scale})`}>
          <text
            x="-62"
            y="0"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize={isChampion ? '42' : '38'}
            fill={isChampion ? GOLD_SUM : BLUE_1F}
            stroke={isChampion ? INK : '#FFFFFF'}
            strokeWidth="5.5"
            paintOrder="stroke"
          >
            2
          </text>
          <text
            x="0"
            y="0"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize={isChampion ? '42' : '38'}
            fill={isChampion ? GOLD_SUM : BLUE_1F}
            stroke={isChampion ? INK : '#FFFFFF'}
            strokeWidth="5.5"
            paintOrder="stroke"
          >
            1
          </text>
        </g>
      )}

      {renderJollaman(jx, jy, jrot, jScaleX, jScaleY, isChampion, isChampion || carryingZeros, false)}
    </g>
  );
}

// ============================================================================
// SCENE 2: 몇십몇 × 몇십 (24 × 30 = 720) — "제이맨이 0 한 개를 직접 데려온다!"
// ============================================================================
function render2by2XTensScene(step: number, p: number, isChampion: boolean) {
  const zeroTaken = (step === 1 && p >= 0.24) || step >= 2;

  // Jollaman
  let jx: number = COL_X[3];
  let jy = 334;
  let jrot = 0;
  let jScaleX = 0.74;
  let jScaleY = 0.74;
  let bonkExt = 0;
  let fetchReach = 0;
  let fetchPullY = 76;

  if (step === 0) {
    jy = 336;
    jScaleX = 0.84;
    jScaleY = 0.64;
  } else if (step === 1) {
    if (p < 0.22) jy = lerp(334, 218, easeOutCubic(p / 0.22));
    else if (p < 0.32) jy = 218;
    else if (p < 0.72) jy = lerp(218, 334, easeInOutCubic((p - 0.32) / 0.4));
    else jy = 334;
  } else if (step === 2) {
    jx = 124;
    jy = 332;
    if (p < 0.18) {
      const t = easeOutCubic(p / 0.18);
      jx = lerp(124, 198, t);
      jy = lerp(332, 222, t);
      jrot = lerp(0, 26, t);
    } else if (p < 0.4) {
      const t = easeInOutCubic((p - 0.18) / 0.22);
      jx = lerp(198, 124, t);
      jy = lerp(222, 332, t);
      jrot = lerp(26, 0, t);
    }
  } else if (step === 3) {
    if (p < 0.12) {
      const t = easeOutCubic(p / 0.12);
      jx = lerp(124, COL_X[2], t);
      jy = lerp(332, 324, t) - Math.sin(t * Math.PI) * 12;
    } else if (p < 0.26) {
      jx = COL_X[2];
      jy = lerp(324, 224, easeOutCubic((p - 0.12) / 0.14));
    } else if (p < 0.44) {
      const t = easeInOutCubic((p - 0.26) / 0.18);
      jx = lerp(COL_X[2], 246, t);
      jy = lerp(224, 324, t);
    } else {
      jx = 246;
      jy = 324;
    }
  } else if (step === 4) {
    jx = 246;
    jy = 324;
    if (p < 0.04) {
      jx = lerp(246, 250, easeOutCubic(p / 0.04));
      jrot = lerp(0, 8, easeOutCubic(p / 0.04));
    } else if (p < 0.14) {
      const t = (p - 0.04) / 0.1;
      jx = t < 0.35 ? lerp(250, 242, t / 0.35) : lerp(242, 246, (t - 0.35) / 0.65);
      jrot = t < 0.35 ? lerp(8, -10, t / 0.35) : lerp(-10, 0, (t - 0.35) / 0.65);
    } else if (p >= 0.22 && p < 0.44) {
      const t = (p - 0.22) / 0.22;
      jx = lerp(246, 251, Math.sin(t * Math.PI));
      jrot = lerp(0, 11, Math.sin(t * Math.PI));
    } else if (p >= 0.74) {
      const t = clamp01((p - 0.74) / 0.26);
      jy = 324 - Math.sin(t * Math.PI) * 10;
    }

    if (p >= 0.02 && p < 0.08) bonkExt = easeOutCubic((p - 0.02) / 0.06);
    else if (p >= 0.08 && p < 0.15) bonkExt = 1 - easeInOutCubic((p - 0.08) / 0.07);

    if (p >= 0.16 && p < 0.24) fetchReach = easeOutCubic((p - 0.16) / 0.08);
    else if (p >= 0.24 && p < 0.44) fetchReach = 1;
    else if (p >= 0.44 && p < 0.52) fetchReach = 1 - easeInOutCubic((p - 0.44) / 0.08);

    fetchPullY =
      p < 0.24 ? 76 : p < 0.44 ? lerp(76, 256, easeInOutCubic((p - 0.24) / 0.2)) : lerp(256, 276, easeOutCubic((p - 0.44) / 0.06));
  }

  // Digit offsets
  let b0Y = 204;
  if (step === 1 && p >= 0.22 && p < 0.32) {
    b0Y = lerp(204, 196, Math.sin(((p - 0.22) / 0.1) * Math.PI));
  }
  let b1X: number = COL_X[2];
  let b1Y = 204;
  if (step === 2 && p >= 0.18 && p < 0.52) {
    if (p < 0.33) {
      const t = easeOutCubic((p - 0.18) / 0.15);
      b1X = lerp(COL_X[2], COL_X[2] + 48, t);
      b1Y = lerp(204, 150, t);
    } else {
      const t = easeInOutCubic((p - 0.33) / 0.19);
      b1X = lerp(COL_X[2] + 48, COL_X[2], t);
      b1Y = lerp(150, 204, t);
    }
  } else if (step === 3 && p >= 0.22 && p < 0.48) {
    b1Y = p < 0.34 ? lerp(204, 152, easeOutCubic((p - 0.22) / 0.12)) : lerp(152, 204, easeInOutCubic((p - 0.34) / 0.14));
  }

  let a0Y = 138;
  if (step === 2 && p >= 0.33 && p < 0.52) {
    a0Y = p < 0.42 ? lerp(138, 126, easeOutCubic((p - 0.33) / 0.09)) : lerp(126, 138, easeInOutCubic((p - 0.42) / 0.1));
  }
  let a1Y = 138;
  if (step === 3 && p >= 0.32 && p < 0.5) {
    a1Y = p < 0.4 ? lerp(138, 124, easeOutCubic((p - 0.32) / 0.08)) : lerp(124, 138, easeInOutCubic((p - 0.4) / 0.1));
  }

  // Zero brick carried directly down by Jollaman (step 1: 276,190 -> 276,274)
  const zeroPos =
    step === 1 && p >= 0.24 && p < 0.32
      ? { x: COL_X[3], y: 190 }
      : step === 1 && p >= 0.32 && p < 0.72
      ? { x: COL_X[3], y: lerp(190, 274, easeInOutCubic((p - 0.32) / 0.4)) }
      : (step === 1 && p >= 0.72) || step >= 2
      ? { x: COL_X[3], y: 274 }
      : null;

  // Carry '1' (above 백 COL_X[1]=152, y=76)
  let carry1Pos: { x: number; y: number; scale: number } | null = null;
  if (step === 2 && p >= 0.34) {
    if (p < 0.54) {
      const t = easeOutCubic((p - 0.34) / 0.2);
      carry1Pos = { x: lerp(COL_X[3], COL_X[3] - 16, t), y: lerp(126, 84, t), scale: lerp(0.5, 1.14, t) };
    } else if (p < 0.86) {
      const t = easeInOutCubic((p - 0.54) / 0.32);
      carry1Pos = { x: lerp(COL_X[3] - 16, COL_X[1], t), y: lerp(84, 76, t) - Math.sin(t * Math.PI) * 20, scale: lerp(1.14, 1.0, t) };
    } else {
      carry1Pos = { x: COL_X[1], y: 76, scale: 1 };
    }
  } else if (step >= 3) {
    carry1Pos = { x: COL_X[1], y: 76, scale: 1 };
  }

  // Tens digit '2' (step 2: from 4 (276,126) -> above -> 214,286)
  let twoPos: { x: number; y: number; scale: number } | null = null;
  if (step === 2 && p >= 0.34) {
    if (p < 0.54) {
      const t = easeOutCubic((p - 0.34) / 0.2);
      twoPos = { x: lerp(COL_X[3], COL_X[3] + 16, t), y: lerp(126, 88, t), scale: lerp(0.5, 1.14, t) };
    } else if (p < 0.86) {
      const t = easeInOutCubic((p - 0.54) / 0.32);
      twoPos = { x: lerp(COL_X[3] + 16, COL_X[2], t) + Math.sin(t * Math.PI) * 24, y: lerp(88, 286, t), scale: lerp(1.14, 1.0, t) };
    } else {
      twoPos = { x: COL_X[2], y: 286, scale: 1 };
    }
  } else if (step >= 3) {
    twoPos = { x: COL_X[2], y: 286, scale: 1 };
  }

  // Hundreds digit '6' (step 3 -> step 4 before merge) -> merges into '7' at step 4 p >= 0.48
  let sixPos: { x: number; y: number; scaleX: number; scaleY: number } | null = null;
  if (step === 3 && p >= 0.36) {
    if (p < 0.54) {
      const t = easeOutCubic((p - 0.36) / 0.18);
      sixPos = { x: lerp(COL_X[2], 182, t), y: lerp(126, 86, t), scaleX: lerp(0.5, 1.15, t), scaleY: lerp(0.5, 1.15, t) };
    } else if (p < 0.84) {
      const t = (p - 0.54) / 0.3;
      sixPos = { x: lerp(182, COL_X[1], easeInOutCubic(t)), y: lerp(86, 286, t * t), scaleX: 1, scaleY: 1 };
    } else {
      sixPos = { x: COL_X[1], y: 286, scaleX: 1, scaleY: 1 };
    }
  } else if (step === 4 && p < 0.48) {
    if (p >= 0.06 && p < 0.16) {
      const bt = (p - 0.06) / 0.1;
      sixPos = {
        x: COL_X[1],
        y: 286,
        scaleX: bt < 0.35 ? 1.2 : 1,
        scaleY: bt < 0.35 ? lerp(1, 0.72, bt / 0.35) : lerp(0.72, 1, (bt - 0.35) / 0.65),
      };
    } else {
      sixPos = { x: COL_X[1], y: 286, scaleX: 1, scaleY: 1 };
    }
  }

  const showSeven = step === 4 && p >= 0.48;
  const carry1Used = step === 4 && p >= 0.48;
  const carry1SlashT = step === 4 && p >= 0.48 ? clamp01((p - 0.48) / 0.16) : 0;

  // Step 4 stretchy arms from jx-4, jy+14
  const sX = jx - 4;
  const sY = jy + 14;
  const bonkCurve = (() => {
    const t = bonkExt;
    const cpx = 200;
    const cpy = 204;
    const endTx = COL_X[1];
    const endTy = 248;
    const q0x = lerp(sX, cpx, t);
    const q0y = lerp(sY, cpy, t);
    const q1x = lerp(cpx, endTx, t);
    const q1y = lerp(cpy, endTy, t);
    return { p0x: sX, p0y: sY, cpx: q0x, cpy: q0y, endX: lerp(q0x, q1x, t), endY: lerp(q0y, q1y, t) };
  })();

  const fetchEndX = lerp(sX, COL_X[1] + 2, fetchReach);
  const fetchEndY = lerp(sY, p < 0.24 ? 76 : fetchPullY, fetchReach);

  return (
    <g>
      {/* Top 2 4 */}
      <text x={COL_X[2]} y={a1Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={INK} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">
        2
      </text>
      <text x={COL_X[3]} y={a0Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={INK} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">
        4
      </text>

      {/* × 3 0 */}
      <text x="36" y="202" textAnchor="middle" className="font-mono-num font-bold" fontSize="28" fill="#1E293B" stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">
        ×
      </text>
      <text x={b1X} y={b1Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={step >= 2 ? BLUE_1F : INK} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">
        3
      </text>
      <text x={COL_X[3]} y={b0Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={zeroTaken ? '#94A3B8' : RED_2F} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">
        0
      </text>
      {step === 0 && (
        <circle cx={COL_X[3]} cy="190" r="22" fill="none" stroke={RED_2F} strokeWidth="2.2" strokeDasharray="4 3" />
      )}

      {/* V connectors */}
      {step === 2 && (
        <g>
          <line x1={COL_X[2]} y1="170" x2={COL_X[3] - 5} y2="148" stroke={BLUE_1F} strokeWidth="3.8" strokeLinecap="round" />
          <polygon points={`${COL_X[3] - 11},147 ${COL_X[3]},143 ${COL_X[3] - 1},155`} fill={BLUE_1F} />
        </g>
      )}
      {step === 3 && (
        <g>
          <line x1={COL_X[2]} y1="170" x2={COL_X[2]} y2="148" stroke={BLUE_1F} strokeWidth="3.8" strokeLinecap="round" />
          <polygon points={`${COL_X[2] - 6},153 ${COL_X[2]},142 ${COL_X[2] + 6},153`} fill={BLUE_1F} />
        </g>
      )}

      {/* Horizontal Bar */}
      <line x1="22" y1="218" x2="314" y2="218" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
      <line x1="22" y1="218" x2="314" y2="218" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />

      {/* Carry '1' */}
      {carry1Pos && renderSlashCarry(carry1Pos.x, carry1Pos.y, carry1Pos.scale, 1, carry1Used, carry1SlashT)}

      {/* Pull down '+1' */}
      {step === 4 && p >= 0.24 && p < 0.5 && (
        <g transform={`translate(${COL_X[1]}, ${fetchPullY})`} opacity={p >= 0.44 ? 1 - clamp01((p - 0.44) / 0.06) : 1}>
          <circle cx="0" cy="0" r="11.5" fill={BLUE_1F} stroke="#FFFFFF" strokeWidth="2.2" />
          <text x="0" y="4.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="12.5" fill="#FFFFFF">+1</text>
        </g>
      )}

      {/* 0 Brick */}
      {zeroPos && (
        <g transform={`translate(${zeroPos.x}, ${zeroPos.y})`}>
          {isChampion ? (
            <text x="0" y="12" textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={GOLD_SUM} stroke={INK} strokeWidth="5.5" paintOrder="stroke">
              0
            </text>
          ) : (
            <>
              <rect x="-21" y="-16" width="42" height="32" rx="5" fill="#FEE2E2" stroke={RED_2F} strokeWidth="2.8" />
              <text x="0" y="9" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill={RED_2F}>0</text>
            </>
          )}
        </g>
      )}

      {/* '2' */}
      {twoPos && (
        <g transform={`translate(${twoPos.x}, ${twoPos.y}) scale(${twoPos.scale})`}>
          <text x="0" y="0" textAnchor="middle" className="font-mono-num font-bold" fontSize={isChampion ? '42' : '36'} fill={isChampion ? GOLD_SUM : BLUE_1F} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5.5" paintOrder="stroke">
            2
          </text>
        </g>
      )}

      {/* '6' or '7' */}
      {sixPos && (
        <g transform={`translate(${sixPos.x}, ${sixPos.y}) scale(${sixPos.scaleX}, ${sixPos.scaleY})`}>
          <text x="0" y="0" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={BLUE_1F} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">
            6
          </text>
        </g>
      )}
      {showSeven && (
        <text
          x={COL_X[1]}
          y="286"
          textAnchor="middle"
          className="font-mono-num font-bold"
          fontSize={isChampion ? '42' : '36'}
          fill={isChampion ? GOLD_SUM : BLUE_1F}
          stroke={isChampion ? INK : '#FFFFFF'}
          strokeWidth="5.5"
          paintOrder="stroke"
          style={{
            transform: `scale(${1 + Math.sin(clamp01((p - 0.48) / 0.16) * Math.PI) * 0.24})`,
            transformOrigin: `${COL_X[1]}px 274px`,
          }}
        >
          7
        </text>
      )}

      {/* Stretchy arms in Step 4 */}
      {step === 4 && bonkExt > 0.02 && (
        <g>
          <path d={`M ${bonkCurve.p0x} ${bonkCurve.p0y} Q ${bonkCurve.cpx} ${bonkCurve.cpy} ${bonkCurve.endX} ${bonkCurve.endY}`} fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx={bonkCurve.endX} cy={bonkCurve.endY} r="6.5" fill="#FDE047" stroke={INK} strokeWidth="2.2" />
        </g>
      )}
      {step === 4 && fetchReach > 0.02 && (
        <g>
          <line x1={sX} y1={sY} x2={fetchEndX} y2={fetchEndY} stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          <circle cx={fetchEndX} cy={fetchEndY} r="5.5" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
        </g>
      )}

      {renderJollaman(
        jx,
        jy,
        jrot,
        jScaleX,
        jScaleY,
        isChampion,
        isChampion || (step === 1 && p >= 0.1 && p < 0.72),
        step === 4 && (bonkExt > 0.02 || fetchReach > 0.02)
      )}
    </g>
  );
}

// ============================================================================
// SCENE 3: 세 자리 × 한 자리 (123×3 무올림, 216×3 올림 1번, 368×4 올림 2번)
// ============================================================================
function render3by1Scene(
  lessonId: MulLessonId,
  step: number,
  p: number,
  isChampion: boolean
) {
  const isNoCarry = lessonId === 'mul_3by1_no_carry';
  const isCarry1 = lessonId === 'mul_3by1_carry1';
  const isCarry2 = lessonId === 'mul_3by1_carry2';

  const topDigits = isNoCarry ? [1, 2, 3] : isCarry1 ? [2, 1, 6] : [3, 6, 8];
  const mult = isCarry2 ? 4 : 3;

  // Step roles:
  // isNoCarry: 0 idle, 1 ones (3x3=9), 2 tens (2x3=6), 3 hundreds (1x3=3 -> 369)
  // isCarry1:  0 idle, 1 ones (6x3=18), 2 tens (1x3=3), 3 merge (3+1=4 -> 1/), 4 hundreds (2x3=6 -> 648)
  // isCarry2:  0 idle, 1 ones (8x4=32), 2 tens (6x4=24), 3 merge (24+3=27 -> 7 stays, 2 flies up, 3/), 4 hundreds (3x4=12), 5 merge (12+2=14 -> 1472, 2/)

  const isHitOnes = step === 1;
  const isHitTens = step === 2;
  const isMergeTens = (isCarry1 || isCarry2) && step === 3;
  const isHitHundreds = (isNoCarry && step === 3) || (isCarry1 && step === 4) || (isCarry2 && step === 4);
  const isMergeHundreds = isCarry2 && step === 5;

  // Jollaman physics
  let jx: number = COL_X[3];
  let jy = 334;
  let jrot = 0;
  let jScaleX = 0.74;
  let jScaleY = 0.74;
  let bonkExt = 0;
  let fetchReach = 0;
  let fetchPullY = 76;
  let armTargetCol = 2; // 2=십 (COL_X[2]=214), 1=백 (COL_X[1]=152)

  if (step === 0) {
    jy = 336;
    jScaleX = 0.84;
    jScaleY = 0.64;
  } else if (isHitOnes) {
    if (p < 0.17) jy = lerp(334, 224, easeOutCubic(p / 0.17));
    else if (p < 0.34) jy = lerp(224, 332, easeInOutCubic((p - 0.17) / 0.17));
    else jy = 332;
  } else if (isHitTens) {
    jx = 316;
    jy = 318;
    if (p < 0.18) {
      const t = easeOutCubic(p / 0.18);
      jx = lerp(316, 286, t);
      jy = lerp(318, 220, t);
      jrot = lerp(0, -26, t);
    } else if (p < 0.4) {
      const t = easeInOutCubic((p - 0.18) / 0.22);
      jx = lerp(286, 316, t);
      jy = lerp(220, 318, t);
      jrot = lerp(-26, 0, t);
    }
  } else if (isHitHundreds) {
    jx = 316;
    jy = 318;
    if (p < 0.18) {
      const t = easeOutCubic(p / 0.18);
      jx = lerp(316, 284, t);
      jy = lerp(318, 218, t);
      jrot = lerp(0, -32, t);
    } else if (p < 0.4) {
      const t = easeInOutCubic((p - 0.18) / 0.22);
      jx = lerp(284, 316, t);
      jy = lerp(218, 318, t);
      jrot = lerp(-32, 0, t);
    } else if (isChampion) {
      jy = 318 - Math.sin(clamp01((p - 0.78) / 0.22) * Math.PI) * 10;
    }
  } else if (isMergeTens || isMergeHundreds) {
    armTargetCol = isMergeHundreds ? 1 : 2;
    const baseJx = isMergeHundreds ? 236 : 316;
    jx = baseJx;
    jy = 318;

    if (isMergeHundreds) {
      // 2nd carry (368×4 Step 5): no bonk! Smoothly reach up and pull carry +2 down directly
      if (p >= 0.14 && p < 0.38) {
        const t = (p - 0.14) / 0.24;
        jx = lerp(baseJx, baseJx + 5, Math.sin(t * Math.PI));
        jrot = lerp(0, 10, Math.sin(t * Math.PI));
      } else if (isChampion) {
        jy = 318 - Math.sin(clamp01((p - 0.74) / 0.26) * Math.PI) * 10;
      }

      if (p >= 0.04 && p < 0.14) fetchReach = easeOutCubic((p - 0.04) / 0.1);
      else if (p >= 0.14 && p < 0.38) fetchReach = 1;
      else if (p >= 0.38 && p < 0.46) fetchReach = 1 - easeInOutCubic((p - 0.38) / 0.08);

      fetchPullY =
        p < 0.14
          ? 76
          : p < 0.38
          ? lerp(76, 256, easeInOutCubic((p - 0.14) / 0.24))
          : lerp(256, 276, easeOutCubic((p - 0.38) / 0.06));
    } else {
      if (p < 0.04) {
        jx = lerp(baseJx, baseJx + 4, easeOutCubic(p / 0.04));
        jrot = lerp(0, 8, easeOutCubic(p / 0.04));
      } else if (p < 0.14) {
        const t = (p - 0.04) / 0.1;
        jx = t < 0.35 ? lerp(baseJx + 4, baseJx - 4, t / 0.35) : lerp(baseJx - 4, baseJx, (t - 0.35) / 0.65);
        jrot = t < 0.35 ? lerp(8, -10, t / 0.35) : lerp(-10, 0, (t - 0.35) / 0.65);
      } else if (p >= 0.22 && p < 0.44) {
        const t = (p - 0.22) / 0.22;
        jx = lerp(baseJx, baseJx + 5, Math.sin(t * Math.PI));
        jrot = lerp(0, 11, Math.sin(t * Math.PI));
      }

      if (p >= 0.02 && p < 0.08) bonkExt = easeOutCubic((p - 0.02) / 0.06);
      else if (p >= 0.08 && p < 0.15) bonkExt = 1 - easeInOutCubic((p - 0.08) / 0.07);

      if (p >= 0.16 && p < 0.24) fetchReach = easeOutCubic((p - 0.16) / 0.08);
      else if (p >= 0.24 && p < 0.44) fetchReach = 1;
      else if (p >= 0.44 && p < 0.52) fetchReach = 1 - easeInOutCubic((p - 0.44) / 0.08);

      fetchPullY =
        p < 0.24 ? 76 : p < 0.44 ? lerp(76, 256, easeInOutCubic((p - 0.24) / 0.2)) : lerp(256, 276, easeOutCubic((p - 0.44) / 0.06));
    }
  }

  // Bottom multiplier recoil
  let b0X: number = COL_X[3];
  let b0Y = 204;
  if (isHitOnes) {
    if (p >= 0.17 && p < 0.29) b0Y = lerp(204, 152, easeOutCubic((p - 0.17) / 0.12));
    else if (p >= 0.29 && p < 0.43) b0Y = lerp(152, 204, easeInOutCubic((p - 0.29) / 0.14));
  } else if (isHitTens) {
    if (p >= 0.18 && p < 0.33) {
      const t = easeOutCubic((p - 0.18) / 0.15);
      b0X = lerp(COL_X[3], COL_X[3] - 48, t);
      b0Y = lerp(204, 150, t);
    } else if (p >= 0.33 && p < 0.52) {
      const t = easeInOutCubic((p - 0.33) / 0.19);
      b0X = lerp(COL_X[3] - 48, COL_X[3], t);
      b0Y = lerp(150, 204, t);
    }
  } else if (isHitHundreds) {
    if (p >= 0.18 && p < 0.33) {
      const t = easeOutCubic((p - 0.18) / 0.15);
      b0X = lerp(COL_X[3], COL_X[3] - 110, t);
      b0Y = lerp(204, 150, t);
    } else if (p >= 0.33 && p < 0.52) {
      const t = easeInOutCubic((p - 0.33) / 0.19);
      b0X = lerp(COL_X[3] - 110, COL_X[3], t);
      b0Y = lerp(150, 204, t);
    }
  }

  // Top digit recoils
  let a0Y = 138;
  let a1Y = 138;
  let a2Y = 138;
  if (isHitOnes && p >= 0.29 && p < 0.46) {
    a0Y = p < 0.37 ? lerp(138, 124, easeOutCubic((p - 0.29) / 0.08)) : lerp(124, 138, easeInOutCubic((p - 0.37) / 0.09));
  }
  if (isHitTens && p >= 0.33 && p < 0.52) {
    a1Y = p < 0.42 ? lerp(138, 124, easeOutCubic((p - 0.33) / 0.09)) : lerp(124, 138, easeInOutCubic((p - 0.42) / 0.1));
  }
  if (isHitHundreds && p >= 0.33 && p < 0.52) {
    a2Y = p < 0.42 ? lerp(138, 124, easeOutCubic((p - 0.33) / 0.09)) : lerp(124, 138, easeInOutCubic((p - 0.42) / 0.1));
  }

  // Ones result digit (9, 8, 2) + Carry1 (0, 1, 3)
  const prod1 = topDigits[2] * mult;
  const carry1 = Math.floor(prod1 / 10);
  const onesDigit = prod1 % 10;

  let onesPos: { x: number; y: number; scale: number } | null = null;
  if (step === 1 && p >= 0.34) {
    if (p < 0.54) {
      const t = easeOutCubic((p - 0.34) / 0.2);
      onesPos = { x: lerp(COL_X[3], COL_X[3] + 16, t), y: lerp(126, 90, t), scale: lerp(0.5, 1.12, t) };
    } else if (p < 0.86) {
      const t = easeInOutCubic((p - 0.54) / 0.32);
      onesPos = { x: lerp(COL_X[3] + 16, COL_X[3], t) + Math.sin(t * Math.PI) * 38, y: lerp(90, 286, t), scale: lerp(1.12, 1.0, t) };
    } else {
      onesPos = { x: COL_X[3], y: 286, scale: 1 };
    }
  } else if (step >= 2) {
    onesPos = { x: COL_X[3], y: 286, scale: 1 };
  }

  let carry1Pos: { x: number; y: number; scale: number } | null = null;
  if (carry1 > 0) {
    if (step === 1 && p >= 0.34) {
      if (p < 0.54) {
        const t = easeOutCubic((p - 0.34) / 0.2);
        carry1Pos = { x: lerp(COL_X[3], COL_X[3] - 16, t), y: lerp(126, 86, t), scale: lerp(0.5, 1.14, t) };
      } else if (p < 0.86) {
        const t = easeInOutCubic((p - 0.54) / 0.32);
        carry1Pos = { x: lerp(COL_X[3] - 16, COL_X[2], t), y: lerp(86, 76, t) - Math.sin(t * Math.PI) * 18, scale: lerp(1.14, 1.0, t) };
      } else {
        carry1Pos = { x: COL_X[2], y: 76, scale: 1 };
      }
    } else if (step >= 2) {
      carry1Pos = { x: COL_X[2], y: 76, scale: 1 };
    }
  }

  const carry1Used = (step === 3 && (isCarry1 || isCarry2) && p >= 0.48) || step >= 4;
  const carry1SlashT =
    step === 3 && (isCarry1 || isCarry2) && p >= 0.48
      ? clamp01((p - 0.48) / 0.16)
      : step >= 4
      ? 1
      : 0;

  // Tens product & Carry2 (for 368×4: 6×4=24 -> +3=27 -> 7 at 십, 2 flies up to 백 carry!)
  const rawTens = topDigits[1] * mult;
  const tensFinalSum = rawTens + carry1;
  const carry2 = isCarry2 ? Math.floor(tensFinalSum / 10) : 0; // 2 for 368×4
  const tensDigit = tensFinalSum % 10;

  let rawTensAnim: { x: number; y: number; scaleX: number; scaleY: number } | null = null;
  if (isHitTens && p >= 0.36) {
    if (p < 0.56) {
      const t = easeOutCubic((p - 0.36) / 0.2);
      rawTensAnim = { x: COL_X[2], y: lerp(126, 86, t), scaleX: lerp(0.45, 1.15, t), scaleY: lerp(0.45, 1.15, t) };
    } else if (p < 0.86) {
      const t = (p - 0.56) / 0.3;
      rawTensAnim = { x: COL_X[2], y: lerp(86, 286, t * t), scaleX: 1, scaleY: 1 };
    } else {
      rawTensAnim = { x: COL_X[2], y: 286, scaleX: 1, scaleY: 1 };
    }
  } else if (isMergeTens && p < 0.48) {
    if (p >= 0.06 && p < 0.16) {
      const bt = (p - 0.06) / 0.1;
      rawTensAnim = {
        x: COL_X[2],
        y: 286,
        scaleX: bt < 0.35 ? 1.2 : 1,
        scaleY: bt < 0.35 ? lerp(1, 0.7, bt / 0.35) : lerp(0.7, 1, (bt - 0.35) / 0.65),
      };
    } else {
      rawTensAnim = { x: COL_X[2], y: 286, scaleX: 1, scaleY: 1 };
    }
  }

  const showTensSettled =
    (isNoCarry && step >= 3) ||
    ((isCarry1 || isCarry2) && ((step === 3 && p >= 0.48) || step >= 4));

  // Carry2 lift-off in 368×4 Step 3 (0.52..0.88: from COL_X[1]=152, y=286 -> COL_X[1]=152, y=76!)
  let carry2Pos: { x: number; y: number; scale: number } | null = null;
  if (isCarry2 && carry2 > 0) {
    if (step === 3 && p >= 0.52) {
      if (p < 0.86) {
        const t = easeInOutCubic((p - 0.52) / 0.34);
        carry2Pos = {
          x: COL_X[1] - Math.sin(t * Math.PI) * 24,
          y: lerp(286, 76, t),
          scale: lerp(1.1, 1.0, t),
        };
      } else {
        carry2Pos = { x: COL_X[1], y: 76, scale: 1 };
      }
    } else if (step >= 4) {
      carry2Pos = { x: COL_X[1], y: 76, scale: 1 };
    }
  }
  const carry2Used = isCarry2 && step === 5 && p >= 0.42;
  const carry2SlashT = isCarry2 && step === 5 && p >= 0.42 ? clamp01((p - 0.42) / 0.16) : 0;

  // Hundreds product (1×3=3, 2×3=6, 3×4=12 -> +2=14)
  const rawHundreds = topDigits[0] * mult;
  const finalHundreds = rawHundreds + carry2;
  const rawHundredsStr = String(rawHundreds);
  const finalHundredsStr = String(finalHundreds);

  let rawHundredsAnim: { x: number; y: number; scaleX: number; scaleY: number } | null = null;
  if (isHitHundreds && p >= 0.36) {
    if (p < 0.56) {
      const t = easeOutCubic((p - 0.36) / 0.2);
      rawHundredsAnim = { x: COL_X[1], y: lerp(126, 86, t), scaleX: lerp(0.45, 1.15, t), scaleY: lerp(0.45, 1.15, t) };
    } else if (p < 0.86) {
      const t = (p - 0.56) / 0.3;
      rawHundredsAnim = { x: COL_X[1], y: lerp(86, 286, t * t), scaleX: 1, scaleY: 1 };
    } else {
      rawHundredsAnim = { x: COL_X[1], y: 286, scaleX: 1, scaleY: 1 };
    }
  } else if (isMergeHundreds && p < 0.42) {
    rawHundredsAnim = { x: COL_X[1], y: 286, scaleX: 1, scaleY: 1 };
  }

  const showHundredsSettled = isCarry2 && step === 5 && p >= 0.42;

  // Stretchy arm math for Step 3 / Step 5
  const sX = jx - 4;
  const sY = jy + 14;
  const targetColX = COL_X[armTargetCol];
  const bonkCurve = (() => {
    const t = bonkExt;
    const cpx = targetColX + 52;
    const cpy = 204;
    const q0x = lerp(sX, cpx, t);
    const q0y = lerp(sY, cpy, t);
    const q1x = lerp(cpx, targetColX, t);
    const q1y = lerp(cpy, 248, t);
    return { p0x: sX, p0y: sY, cpx: q0x, cpy: q0y, endX: lerp(q0x, q1x, t), endY: lerp(q0y, q1y, t) };
  })();
  const fetchEndX = lerp(sX, targetColX + 2, fetchReach);
  const fetchEndY = lerp(sY, isMergeHundreds ? (p < 0.14 ? 76 : fetchPullY) : (p < 0.24 ? 76 : fetchPullY), fetchReach);

  return (
    <g>
      {/* Top 3 digits (백, 십, 일) */}
      <text x={COL_X[1]} y={a2Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={INK} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">
        {topDigits[0]}
      </text>
      <text x={COL_X[2]} y={a1Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={INK} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">
        {topDigits[1]}
      </text>
      <text x={COL_X[3]} y={a0Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={INK} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">
        {topDigits[2]}
      </text>

      {/* × mult */}
      <text x="36" y="202" textAnchor="middle" className="font-mono-num font-bold" fontSize="28" fill="#1E293B" stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">
        ×
      </text>
      <text x={b0X} y={b0Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={BLUE_1F} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">
        {mult}
      </text>

      {/* V Connectors */}
      {isHitTens && (
        <g opacity={p >= 0.16 ? 1 : 0.45}>
          <line x1={COL_X[3]} y1="170" x2={COL_X[3]} y2="148" stroke={BLUE_1F} strokeWidth="3.2" strokeLinecap="round" opacity="0.45" />
          <line x1={COL_X[3]} y1="170" x2={COL_X[2] + 5} y2="148" stroke={BLUE_1F} strokeWidth="3.8" strokeLinecap="round" />
          <polygon points={`${COL_X[2] + 1},155 ${COL_X[2]},143 ${COL_X[2] + 11},147`} fill={BLUE_1F} />
        </g>
      )}
      {isHitHundreds && (
        <g opacity={p >= 0.16 ? 1 : 0.45}>
          <line x1={COL_X[3]} y1="170" x2={COL_X[2] + 5} y2="148" stroke={BLUE_1F} strokeWidth="3" strokeLinecap="round" opacity="0.35" />
          <line x1={COL_X[3]} y1="170" x2={COL_X[1] + 6} y2="148" stroke={BLUE_1F} strokeWidth="3.8" strokeLinecap="round" />
          <polygon points={`${COL_X[1] + 2},155 ${COL_X[1]},143 ${COL_X[1] + 12},147`} fill={BLUE_1F} />
        </g>
      )}

      {/* Horizontal Bar */}
      <line x1="22" y1="218" x2="314" y2="218" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
      <line x1="22" y1="218" x2="314" y2="218" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />

      {/* Carry 1 (at COL_X[2]=214, y=76) */}
      {carry1Pos && renderSlashCarry(carry1Pos.x, carry1Pos.y, carry1Pos.scale, carry1, carry1Used, carry1SlashT)}

      {/* Carry 2 (at COL_X[1]=152, y=76 for 368×4) */}
      {carry2Pos && renderSlashCarry(carry2Pos.x, carry2Pos.y, carry2Pos.scale, carry2, carry2Used, carry2SlashT)}

      {/* Pull down copy during merge */}
      {isMergeTens && p >= 0.24 && p < 0.5 && (
        <g transform={`translate(${targetColX}, ${fetchPullY})`} opacity={p >= 0.44 ? 1 - clamp01((p - 0.44) / 0.06) : 1}>
          <circle cx="0" cy="0" r="11.5" fill={BLUE_1F} stroke="#FFFFFF" strokeWidth="2.2" />
          <text x="0" y="4.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="12.5" fill="#FFFFFF">
            +{carry1}
          </text>
        </g>
      )}
      {isMergeHundreds && p >= 0.14 && p < 0.44 && (
        <g transform={`translate(${targetColX}, ${fetchPullY})`} opacity={p >= 0.38 ? 1 - clamp01((p - 0.38) / 0.06) : 1}>
          <circle cx="0" cy="0" r="11.5" fill={BLUE_1F} stroke="#FFFFFF" strokeWidth="2.2" />
          <text x="0" y="4.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="12.5" fill="#FFFFFF">
            +{carry2}
          </text>
        </g>
      )}

      {/* Ones Digit */}
      {onesPos && (
        <g transform={`translate(${onesPos.x}, ${onesPos.y}) scale(${onesPos.scale})`}>
          <text x="0" y="0" textAnchor="middle" className="font-mono-num font-bold" fontSize={isChampion ? '40' : '36'} fill={isChampion ? GOLD_SUM : BLUE_1F} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5.5" paintOrder="stroke">
            {onesDigit}
          </text>
        </g>
      )}

      {/* Raw Tens Product */}
      {rawTensAnim && (
        <g transform={`translate(${rawTensAnim.x}, ${rawTensAnim.y}) scale(${rawTensAnim.scaleX}, ${rawTensAnim.scaleY})`}>
          {String(rawTens)
            .split('')
            .map((ch, i, arr) => (
              <text
                key={`r3t-${i}`}
                x={-(arr.length - 1 - i) * 62}
                y="0"
                textAnchor="middle"
                className="font-mono-num font-bold"
                fontSize="36"
                fill={BLUE_1F}
                stroke="#FFFFFF"
                strokeWidth="5"
                paintOrder="stroke"
              >
                {ch}
              </text>
            ))}
        </g>
      )}

      {/* Settled Tens Digit */}
      {showTensSettled && (
        <text
          x={COL_X[2]}
          y="286"
          textAnchor="middle"
          className="font-mono-num font-bold"
          fontSize={isChampion ? '40' : '36'}
          fill={isChampion ? GOLD_SUM : BLUE_1F}
          stroke={isChampion ? INK : '#FFFFFF'}
          strokeWidth="5.5"
          paintOrder="stroke"
          style={
            isMergeTens && p >= 0.48
              ? {
                  transform: `scale(${1 + Math.sin(clamp01((p - 0.48) / 0.16) * Math.PI) * 0.24})`,
                  transformOrigin: `${COL_X[2]}px 274px`,
                }
              : undefined
          }
        >
          {tensDigit}
        </text>
      )}

      {/* Raw Hundreds Product */}
      {rawHundredsAnim && (
        <g transform={`translate(${rawHundredsAnim.x}, ${rawHundredsAnim.y}) scale(${rawHundredsAnim.scaleX}, ${rawHundredsAnim.scaleY})`}>
          {rawHundredsStr.split('').map((ch, i) => (
            <text
              key={`r3h-${i}`}
              x={-(rawHundredsStr.length - 1 - i) * 62}
              y="0"
              textAnchor="middle"
              className="font-mono-num font-bold"
              fontSize={isChampion && !isCarry2 ? '40' : '36'}
              fill={isChampion && !isCarry2 ? GOLD_SUM : BLUE_1F}
              stroke={isChampion && !isCarry2 ? INK : '#FFFFFF'}
              strokeWidth="5.5"
              paintOrder="stroke"
            >
              {ch}
            </text>
          ))}
        </g>
      )}

      {/* Settled Hundreds+Thousands Digits for 368×4 Step 5 */}
      {showHundredsSettled && (
        <g>
          {finalHundredsStr.split('').map((ch, i) => {
            const colIdx = 1 - (finalHundredsStr.length - 1 - i);
            return (
              <text
                key={`f3h-${i}`}
                x={COL_X[colIdx]}
                y="286"
                textAnchor="middle"
                className="font-mono-num font-bold"
                fontSize={isChampion ? '40' : '36'}
                fill={isChampion ? GOLD_SUM : BLUE_1F}
                stroke={isChampion ? INK : '#FFFFFF'}
                strokeWidth="5.5"
                paintOrder="stroke"
                style={{
                  transform: `scale(${1 + Math.sin(clamp01((p - 0.42) / 0.16) * Math.PI) * 0.22})`,
                  transformOrigin: `${COL_X[colIdx]}px 274px`,
                }}
              >
                {ch}
              </text>
            );
          })}
        </g>
      )}

      {/* Stretchy arms during merge */}
      {(isMergeTens || isMergeHundreds) && bonkExt > 0.02 && (
        <g>
          <path d={`M ${bonkCurve.p0x} ${bonkCurve.p0y} Q ${bonkCurve.cpx} ${bonkCurve.cpy} ${bonkCurve.endX} ${bonkCurve.endY}`} fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx={bonkCurve.endX} cy={bonkCurve.endY} r="6.5" fill="#FDE047" stroke={INK} strokeWidth="2.2" />
        </g>
      )}
      {(isMergeTens || isMergeHundreds) && fetchReach > 0.02 && (
        <g>
          <line x1={sX} y1={sY} x2={fetchEndX} y2={fetchEndY} stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          <circle cx={fetchEndX} cy={fetchEndY} r="5.5" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
        </g>
      )}

      {renderJollaman(
        jx,
        jy,
        jrot,
        jScaleX,
        jScaleY,
        isChampion,
        isChampion,
        (isMergeTens || isMergeHundreds) && (bonkExt > 0.02 || fetchReach > 0.02)
      )}
    </g>
  );
}

// ============================================================================
// SCENE 4: 몇 × 몇십몇 (4 × 13 = 52) — 1행 세로셈! "3×4=12(올림1) → 1×4=4 + 올림1 → 52!"
// ============================================================================
function render1by2SplitScene(step: number, p: number, isChampion: boolean) {
  const isHitOnes = step === 1;
  const isHitTens = step === 2;
  const isMergeTens = step === 3;

  let jx: number = COL_X[3];
  let jy = 334;
  let jrot = 0;
  let jScaleX = 0.74;
  let jScaleY = 0.74;
  let bonkExt = 0;
  let fetchReach = 0;
  let fetchPullY = 76;

  if (step === 0) {
    jy = 336;
    jScaleX = 0.84;
    jScaleY = 0.64;
  } else if (isHitOnes) {
    if (p < 0.17) jy = lerp(334, 224, easeOutCubic(p / 0.17));
    else if (p < 0.34) jy = lerp(224, 332, easeInOutCubic((p - 0.17) / 0.17));
    else jy = 332;
  } else if (isHitTens) {
    jx = 136;
    jy = 324;
    if (p < 0.18) {
      const t = easeOutCubic(p / 0.18);
      jx = lerp(136, 206, t);
      jy = lerp(324, 222, t);
      jrot = lerp(0, 26, t);
    } else if (p < 0.4) {
      const t = easeInOutCubic((p - 0.18) / 0.22);
      jx = lerp(206, 136, t);
      jy = lerp(222, 324, t);
      jrot = lerp(26, 0, t);
    } else if (p >= 0.62) {
      const t = easeInOutCubic(clamp01((p - 0.62) / 0.26));
      jx = lerp(136, 316, t);
      jy = lerp(324, 318, t) - Math.sin(t * Math.PI) * 14;
    }
  } else if (isMergeTens) {
    jx = 316;
    jy = 318;
    if (p < 0.04) {
      jx = lerp(316, 320, easeOutCubic(p / 0.04));
      jrot = lerp(0, 8, easeOutCubic(p / 0.04));
    } else if (p < 0.14) {
      const t = (p - 0.04) / 0.1;
      jx = t < 0.35 ? lerp(320, 312, t / 0.35) : lerp(312, 316, (t - 0.35) / 0.65);
      jrot = t < 0.35 ? lerp(8, -10, t / 0.35) : lerp(-10, 0, (t - 0.35) / 0.65);
    } else if (p >= 0.22 && p < 0.44) {
      const t = (p - 0.22) / 0.22;
      jx = lerp(316, 321, Math.sin(t * Math.PI));
      jrot = lerp(0, 11, Math.sin(t * Math.PI));
    } else if (isChampion) {
      jy = 318 - Math.sin(clamp01((p - 0.74) / 0.26) * Math.PI) * 10;
    }

    if (p >= 0.02 && p < 0.08) bonkExt = easeOutCubic((p - 0.02) / 0.06);
    else if (p >= 0.08 && p < 0.15) bonkExt = 1 - easeInOutCubic((p - 0.08) / 0.07);

    if (p >= 0.16 && p < 0.24) fetchReach = easeOutCubic((p - 0.16) / 0.08);
    else if (p >= 0.24 && p < 0.44) fetchReach = 1;
    else if (p >= 0.44 && p < 0.52) fetchReach = 1 - easeInOutCubic((p - 0.44) / 0.08);

    fetchPullY =
      p < 0.24
        ? 76
        : p < 0.44
        ? lerp(76, 256, easeInOutCubic((p - 0.24) / 0.2))
        : lerp(256, 276, easeOutCubic((p - 0.44) / 0.06));
  }

  let b0Y = 204;
  let b1X: number = COL_X[2];
  let b1Y = 204;
  if (isHitOnes && p >= 0.17 && p < 0.43) {
    b0Y = p < 0.29 ? lerp(204, 152, easeOutCubic((p - 0.17) / 0.12)) : lerp(152, 204, easeInOutCubic((p - 0.29) / 0.14));
  }
  if (isHitTens && p >= 0.18 && p < 0.52) {
    if (p < 0.33) {
      const t = easeOutCubic((p - 0.18) / 0.15);
      b1X = lerp(COL_X[2], COL_X[2] + 48, t);
      b1Y = lerp(204, 150, t);
    } else {
      const t = easeInOutCubic((p - 0.33) / 0.19);
      b1X = lerp(COL_X[2] + 48, COL_X[2], t);
      b1Y = lerp(150, 204, t);
    }
  }

  let a0X: number = COL_X[3];
  let a0Y = 138;
  if (isHitOnes && p >= 0.29 && p < 0.46) {
    a0Y = p < 0.37 ? lerp(138, 124, easeOutCubic((p - 0.29) / 0.08)) : lerp(124, 138, easeInOutCubic((p - 0.37) / 0.09));
  } else if (isHitTens && p >= 0.33 && p < 0.52) {
    if (p < 0.42) {
      const t = easeOutCubic((p - 0.33) / 0.09);
      a0X = lerp(COL_X[3], COL_X[3] + 7, t);
      a0Y = lerp(138, 126, t);
    } else {
      const t = easeInOutCubic((p - 0.42) / 0.1);
      a0X = lerp(COL_X[3] + 7, COL_X[3], t);
      a0Y = lerp(126, 138, t);
    }
  }

  // Ones digit '2' (from 3×4=12) at (COL_X[3], 286)
  let onesPos: { x: number; y: number; scale: number } | null = null;
  if (isHitOnes && p >= 0.34) {
    if (p < 0.54) {
      const t = easeOutCubic((p - 0.34) / 0.2);
      onesPos = { x: lerp(COL_X[3], COL_X[3] + 16, t), y: lerp(126, 90, t), scale: lerp(0.5, 1.12, t) };
    } else if (p < 0.86) {
      const t = easeInOutCubic((p - 0.54) / 0.32);
      onesPos = {
        x: lerp(COL_X[3] + 16, COL_X[3], t) + Math.sin(t * Math.PI) * 34,
        y: lerp(90, 286, t),
        scale: lerp(1.12, 1.0, t),
      };
    } else {
      onesPos = { x: COL_X[3], y: 286, scale: 1 };
    }
  } else if (step >= 2) {
    onesPos = { x: COL_X[3], y: 286, scale: 1 };
  }

  // Carry '1' (above 십 COL_X[2]=214, y=76)
  let carry1Pos: { x: number; y: number; scale: number } | null = null;
  if (isHitOnes && p >= 0.34) {
    if (p < 0.54) {
      const t = easeOutCubic((p - 0.34) / 0.2);
      carry1Pos = { x: lerp(COL_X[3], COL_X[3] - 16, t), y: lerp(126, 86, t), scale: lerp(0.5, 1.14, t) };
    } else if (p < 0.86) {
      const t = easeInOutCubic((p - 0.54) / 0.32);
      carry1Pos = {
        x: lerp(COL_X[3] - 16, COL_X[2], t),
        y: lerp(86, 76, t) - Math.sin(t * Math.PI) * 18,
        scale: lerp(1.14, 1.0, t),
      };
    } else {
      carry1Pos = { x: COL_X[2], y: 76, scale: 1 };
    }
  } else if (step >= 2) {
    carry1Pos = { x: COL_X[2], y: 76, scale: 1 };
  }

  const carry1Used = isMergeTens && p >= 0.48;
  const carry1SlashT = isMergeTens && p >= 0.48 ? clamp01((p - 0.48) / 0.16) : 0;

  // Raw tens product '4' (from 1×4=4) dropping to (COL_X[2], 286)
  let rawTensAnim: { x: number; y: number; scaleX: number; scaleY: number } | null = null;
  if (isHitTens && p >= 0.36) {
    if (p < 0.56) {
      const t = easeOutCubic((p - 0.36) / 0.2);
      rawTensAnim = { x: lerp(COL_X[3], COL_X[2] + 24, t), y: lerp(126, 86, t), scaleX: lerp(0.45, 1.15, t), scaleY: lerp(0.45, 1.15, t) };
    } else if (p < 0.86) {
      const t = (p - 0.56) / 0.3;
      rawTensAnim = { x: lerp(COL_X[2] + 24, COL_X[2], easeOutCubic(t)), y: lerp(86, 286, t * t), scaleX: 1, scaleY: 1 };
    } else {
      rawTensAnim = { x: COL_X[2], y: 286, scaleX: 1, scaleY: 1 };
    }
  } else if (isMergeTens && p < 0.48) {
    if (p >= 0.06 && p < 0.16) {
      const bt = (p - 0.06) / 0.1;
      rawTensAnim = {
        x: COL_X[2],
        y: 286,
        scaleX: bt < 0.35 ? 1.2 : 1,
        scaleY: bt < 0.35 ? lerp(1, 0.7, bt / 0.35) : lerp(0.7, 1, (bt - 0.35) / 0.65),
      };
    } else {
      rawTensAnim = { x: COL_X[2], y: 286, scaleX: 1, scaleY: 1 };
    }
  }

  const showTensSettled = isMergeTens && p >= 0.48;

  // Stretchy arms for Step 3 bonk & +1 pull
  const sX = jx - 4;
  const sY = jy + 14;
  const targetColX = COL_X[2];
  const bonkCurve = (() => {
    const t = bonkExt;
    const cpx = targetColX + 52;
    const cpy = 204;
    const q0x = lerp(sX, cpx, t);
    const q0y = lerp(sY, cpy, t);
    const q1x = lerp(cpx, targetColX, t);
    const q1y = lerp(cpy, 248, t);
    return { p0x: sX, p0y: sY, cpx: q0x, cpy: q0y, endX: lerp(q0x, q1x, t), endY: lerp(q0y, q1y, t) };
  })();
  const fetchEndX = lerp(sX, targetColX + 2, fetchReach);
  const fetchEndY = lerp(sY, p < 0.24 ? 76 : fetchPullY, fetchReach);

  return (
    <g>
      {/* Top 4 */}
      <text x={a0X} y={a0Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={INK} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">
        4
      </text>

      {/* × 1 3 */}
      <text x="36" y="202" textAnchor="middle" className="font-mono-num font-bold" fontSize="28" fill="#1E293B" stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">
        ×
      </text>
      <text x={b1X} y={b1Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={step >= 2 ? BLUE_1F : INK} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">
        1
      </text>
      <text x={COL_X[3]} y={b0Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={step >= 1 ? BLUE_1F : INK} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">
        3
      </text>

      {/* V Connectors */}
      {isHitOnes && (
        <g>
          <line x1={COL_X[3]} y1="170" x2={COL_X[3]} y2="148" stroke={BLUE_1F} strokeWidth="3.8" strokeLinecap="round" />
          <polygon points={`${COL_X[3] - 6},153 ${COL_X[3]},142 ${COL_X[3] + 6},153`} fill={BLUE_1F} />
        </g>
      )}
      {isHitTens && (
        <g opacity={p >= 0.16 ? 1 : 0.45}>
          <line x1={COL_X[3]} y1="170" x2={COL_X[3]} y2="148" stroke={BLUE_1F} strokeWidth="3" strokeLinecap="round" opacity="0.35" />
          <line x1={COL_X[2]} y1="170" x2={COL_X[3] - 5} y2="148" stroke={BLUE_1F} strokeWidth="3.8" strokeLinecap="round" />
          <polygon points={`${COL_X[3] - 11},147 ${COL_X[3]},143 ${COL_X[3] - 1},155`} fill={BLUE_1F} />
        </g>
      )}

      {/* Horizontal Bar */}
      <line x1="22" y1="218" x2="314" y2="218" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
      <line x1="22" y1="218" x2="314" y2="218" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />

      {/* Carry 1 (at COL_X[2]=214, y=76) */}
      {carry1Pos && renderSlashCarry(carry1Pos.x, carry1Pos.y, carry1Pos.scale, 1, carry1Used, carry1SlashT)}

      {/* Pull down +1 copy during merge */}
      {isMergeTens && p >= 0.24 && p < 0.5 && (
        <g transform={`translate(${targetColX}, ${fetchPullY})`} opacity={p >= 0.44 ? 1 - clamp01((p - 0.44) / 0.06) : 1}>
          <circle cx="0" cy="0" r="11.5" fill={BLUE_1F} stroke="#FFFFFF" strokeWidth="2.2" />
          <text x="0" y="4.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="12.5" fill="#FFFFFF">
            +1
          </text>
        </g>
      )}

      {/* Ones Digit '2' */}
      {onesPos && (
        <g transform={`translate(${onesPos.x}, ${onesPos.y}) scale(${onesPos.scale})`}>
          <text
            x="0"
            y="0"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize={isChampion ? '40' : '36'}
            fill={isChampion ? GOLD_SUM : BLUE_1F}
            stroke={isChampion ? INK : '#FFFFFF'}
            strokeWidth="5.5"
            paintOrder="stroke"
          >
            2
          </text>
        </g>
      )}

      {/* Raw Tens Product '4' before +1 merge */}
      {rawTensAnim && (
        <g transform={`translate(${rawTensAnim.x}, ${rawTensAnim.y}) scale(${rawTensAnim.scaleX}, ${rawTensAnim.scaleY})`}>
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
            4
          </text>
        </g>
      )}

      {/* Settled Tens Digit '5' (4 + 1 = 5) */}
      {showTensSettled && (
        <text
          x={COL_X[2]}
          y="286"
          textAnchor="middle"
          className="font-mono-num font-bold"
          fontSize={isChampion ? '40' : '36'}
          fill={isChampion ? GOLD_SUM : BLUE_1F}
          stroke={isChampion ? INK : '#FFFFFF'}
          strokeWidth="5.5"
          paintOrder="stroke"
          style={{
            transform: `scale(${1 + Math.sin(clamp01((p - 0.48) / 0.16) * Math.PI) * 0.24})`,
            transformOrigin: `${COL_X[2]}px 274px`,
          }}
        >
          5
        </text>
      )}

      {/* Stretchy arms during Step 3 merge */}
      {isMergeTens && bonkExt > 0.02 && (
        <g>
          <path d={`M ${bonkCurve.p0x} ${bonkCurve.p0y} Q ${bonkCurve.cpx} ${bonkCurve.cpy} ${bonkCurve.endX} ${bonkCurve.endY}`} fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx={bonkCurve.endX} cy={bonkCurve.endY} r="6.5" fill="#FDE047" stroke={INK} strokeWidth="2.2" />
        </g>
      )}
      {isMergeTens && fetchReach > 0.02 && (
        <g>
          <line x1={sX} y1={sY} x2={fetchEndX} y2={fetchEndY} stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          <circle cx={fetchEndX} cy={fetchEndY} r="5.5" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
        </g>
      )}

      {renderJollaman(
        jx,
        jy,
        jrot,
        jScaleX,
        jScaleY,
        isChampion,
        isChampion,
        isMergeTens && (bonkExt > 0.02 || fetchReach > 0.02)
      )}
    </g>
  );
}

// ============================================================================
// SCENE 5: 가운데 0이 있는 세×한 (304 × 5 = 1520) — "0×5=0이어도 올림 2 생존!"
// ============================================================================
function render3by1MidZeroScene(step: number, p: number, isChampion: boolean) {
  const isHitOnes = step === 1;
  const isHitTens = step === 2;
  const isMergeTens = step === 3;
  const isHitHundreds = step === 4;

  let jx: number = COL_X[3];
  let jy = 334;
  let jrot = 0;
  let jScaleX = 0.74;
  let jScaleY = 0.74;
  let bonkExt = 0;
  let fetchReach = 0;
  let fetchPullY = 76;

  if (step === 0) {
    jy = 336;
    jScaleX = 0.84;
    jScaleY = 0.64;
  } else if (isHitOnes) {
    if (p < 0.17) jy = lerp(334, 224, easeOutCubic(p / 0.17));
    else if (p < 0.34) jy = lerp(224, 332, easeInOutCubic((p - 0.17) / 0.17));
    else jy = 332;
  } else if (isHitTens) {
    jx = 316;
    jy = 318;
    if (p < 0.18) {
      const t = easeOutCubic(p / 0.18);
      jx = lerp(316, 286, t);
      jy = lerp(318, 220, t);
      jrot = lerp(0, -26, t);
    } else if (p < 0.4) {
      const t = easeInOutCubic((p - 0.18) / 0.22);
      jx = lerp(286, 316, t);
      jy = lerp(220, 318, t);
      jrot = lerp(-26, 0, t);
    }
  } else if (isMergeTens) {
    jx = 316;
    jy = 318;
    if (p < 0.04) {
      jx = lerp(316, 320, easeOutCubic(p / 0.04));
      jrot = lerp(0, 8, easeOutCubic(p / 0.04));
    } else if (p < 0.14) {
      const t = (p - 0.04) / 0.1;
      jx = t < 0.35 ? lerp(320, 312, t / 0.35) : lerp(312, 316, (t - 0.35) / 0.65);
      jrot = t < 0.35 ? lerp(8, -10, t / 0.35) : lerp(-10, 0, (t - 0.35) / 0.65);
    } else if (p >= 0.22 && p < 0.44) {
      const t = (p - 0.22) / 0.22;
      jx = lerp(316, 321, Math.sin(t * Math.PI));
      jrot = lerp(0, 11, Math.sin(t * Math.PI));
    }

    if (p >= 0.02 && p < 0.08) bonkExt = easeOutCubic((p - 0.02) / 0.06);
    else if (p >= 0.08 && p < 0.15) bonkExt = 1 - easeInOutCubic((p - 0.08) / 0.07);

    if (p >= 0.16 && p < 0.24) fetchReach = easeOutCubic((p - 0.16) / 0.08);
    else if (p >= 0.24 && p < 0.44) fetchReach = 1;
    else if (p >= 0.44 && p < 0.52) fetchReach = 1 - easeInOutCubic((p - 0.44) / 0.08);

    fetchPullY =
      p < 0.24 ? 76 : p < 0.44 ? lerp(76, 256, easeInOutCubic((p - 0.24) / 0.2)) : lerp(256, 276, easeOutCubic((p - 0.44) / 0.06));
  } else if (isHitHundreds) {
    jx = 316;
    jy = 318;
    if (p < 0.18) {
      const t = easeOutCubic(p / 0.18);
      jx = lerp(316, 284, t);
      jy = lerp(318, 218, t);
      jrot = lerp(0, -32, t);
    } else if (p < 0.4) {
      const t = easeInOutCubic((p - 0.18) / 0.22);
      jx = lerp(284, 316, t);
      jy = lerp(218, 318, t);
      jrot = lerp(-32, 0, t);
    } else if (isChampion) {
      jy = 318 - Math.sin(clamp01((p - 0.78) / 0.22) * Math.PI) * 10;
    }
  }

  let b0X: number = COL_X[3];
  let b0Y = 204;
  if (isHitOnes) {
    if (p >= 0.17 && p < 0.29) b0Y = lerp(204, 152, easeOutCubic((p - 0.17) / 0.12));
    else if (p >= 0.29 && p < 0.43) b0Y = lerp(152, 204, easeInOutCubic((p - 0.29) / 0.14));
  } else if (isHitTens) {
    if (p >= 0.18 && p < 0.33) {
      const t = easeOutCubic((p - 0.18) / 0.15);
      b0X = lerp(COL_X[3], COL_X[3] - 48, t);
      b0Y = lerp(204, 150, t);
    } else if (p >= 0.33 && p < 0.52) {
      const t = easeInOutCubic((p - 0.33) / 0.19);
      b0X = lerp(COL_X[3] - 48, COL_X[3], t);
      b0Y = lerp(150, 204, t);
    }
  } else if (isHitHundreds) {
    if (p >= 0.18 && p < 0.33) {
      const t = easeOutCubic((p - 0.18) / 0.15);
      b0X = lerp(COL_X[3], COL_X[3] - 110, t);
      b0Y = lerp(204, 150, t);
    } else if (p >= 0.33 && p < 0.52) {
      const t = easeInOutCubic((p - 0.33) / 0.19);
      b0X = lerp(COL_X[3] - 110, COL_X[3], t);
      b0Y = lerp(150, 204, t);
    }
  }

  let a0Y = 138;
  let a1Y = 138;
  let a2Y = 138;
  if (isHitOnes && p >= 0.29 && p < 0.46) {
    a0Y = p < 0.37 ? lerp(138, 124, easeOutCubic((p - 0.29) / 0.08)) : lerp(124, 138, easeInOutCubic((p - 0.37) / 0.09));
  }
  if (isHitTens && p >= 0.33 && p < 0.52) {
    a1Y = p < 0.42 ? lerp(138, 124, easeOutCubic((p - 0.33) / 0.09)) : lerp(124, 138, easeInOutCubic((p - 0.42) / 0.1));
  }
  if (isHitHundreds && p >= 0.33 && p < 0.52) {
    a2Y = p < 0.42 ? lerp(138, 124, easeOutCubic((p - 0.33) / 0.09)) : lerp(124, 138, easeInOutCubic((p - 0.42) / 0.1));
  }

  // Ones digit '0' (from 4×5=20)
  let onesPos: { x: number; y: number; scale: number } | null = null;
  if (isHitOnes && p >= 0.34) {
    if (p < 0.54) {
      const t = easeOutCubic((p - 0.34) / 0.2);
      onesPos = { x: lerp(COL_X[3], COL_X[3] + 16, t), y: lerp(126, 90, t), scale: lerp(0.5, 1.12, t) };
    } else if (p < 0.86) {
      const t = easeInOutCubic((p - 0.54) / 0.32);
      onesPos = { x: lerp(COL_X[3] + 16, COL_X[3], t) + Math.sin(t * Math.PI) * 34, y: lerp(90, 286, t), scale: lerp(1.12, 1.0, t) };
    } else {
      onesPos = { x: COL_X[3], y: 286, scale: 1 };
    }
  } else if (step >= 2) {
    onesPos = { x: COL_X[3], y: 286, scale: 1 };
  }

  // Carry '2' (above 십 COL_X[2]=214, y=76)
  let carryPos: { x: number; y: number; scale: number } | null = null;
  if (isHitOnes && p >= 0.34) {
    if (p < 0.54) {
      const t = easeOutCubic((p - 0.34) / 0.2);
      carryPos = { x: lerp(COL_X[3], COL_X[3] - 16, t), y: lerp(126, 86, t), scale: lerp(0.5, 1.14, t) };
    } else if (p < 0.86) {
      const t = easeInOutCubic((p - 0.54) / 0.32);
      carryPos = { x: lerp(COL_X[3] - 16, COL_X[2], t), y: lerp(86, 76, t) - Math.sin(t * Math.PI) * 18, scale: lerp(1.14, 1.0, t) };
    } else {
      carryPos = { x: COL_X[2], y: 76, scale: 1 };
    }
  } else if (step >= 2) {
    carryPos = { x: COL_X[2], y: 76, scale: 1 };
  }

  const carryUsed = (isMergeTens && p >= 0.48) || step >= 4;
  const carrySlashT = isMergeTens && p >= 0.48 ? clamp01((p - 0.48) / 0.16) : step >= 4 ? 1 : 0;

  // Raw tens '0' (step 2 -> step 3 before merge)
  let rawTensAnim: { x: number; y: number; scaleX: number; scaleY: number } | null = null;
  if (isHitTens && p >= 0.36) {
    if (p < 0.56) {
      const t = easeOutCubic((p - 0.36) / 0.2);
      rawTensAnim = { x: COL_X[2], y: lerp(126, 86, t), scaleX: lerp(0.45, 1.15, t), scaleY: lerp(0.45, 1.15, t) };
    } else if (p < 0.86) {
      const t = (p - 0.56) / 0.3;
      rawTensAnim = { x: COL_X[2], y: lerp(86, 286, t * t), scaleX: 1, scaleY: 1 };
    } else {
      rawTensAnim = { x: COL_X[2], y: 286, scaleX: 1, scaleY: 1 };
    }
  } else if (isMergeTens && p < 0.48) {
    if (p >= 0.06 && p < 0.16) {
      const bt = (p - 0.06) / 0.1;
      rawTensAnim = {
        x: COL_X[2],
        y: 286,
        scaleX: bt < 0.35 ? 1.2 : 1,
        scaleY: bt < 0.35 ? lerp(1, 0.7, bt / 0.35) : lerp(0.7, 1, (bt - 0.35) / 0.65),
      };
    } else {
      rawTensAnim = { x: COL_X[2], y: 286, scaleX: 1, scaleY: 1 };
    }
  }

  const showTensSettled = (isMergeTens && p >= 0.48) || step >= 4;

  // Hundreds 3×5 = 15 (placed at COL_X[0]=90 '1' and COL_X[1]=152 '5')
  let hundredsAnim: { x: number; y: number; scale: number } | null = null;
  if (isHitHundreds && p >= 0.36) {
    if (p < 0.56) {
      const t = easeOutCubic((p - 0.36) / 0.2);
      hundredsAnim = { x: COL_X[1], y: lerp(126, 86, t), scale: lerp(0.45, 1.15, t) };
    } else if (p < 0.86) {
      const t = (p - 0.56) / 0.3;
      hundredsAnim = { x: COL_X[1], y: lerp(86, 286, t * t), scale: 1 };
    } else {
      hundredsAnim = { x: COL_X[1], y: 286, scale: 1 };
    }
  }

  const sX = jx - 4;
  const sY = jy + 14;
  const targetColX = COL_X[2];
  const bonkCurve = (() => {
    const t = bonkExt;
    const cpx = targetColX + 52;
    const cpy = 204;
    const q0x = lerp(sX, cpx, t);
    const q0y = lerp(sY, cpy, t);
    const q1x = lerp(cpx, targetColX, t);
    const q1y = lerp(cpy, 248, t);
    return { p0x: sX, p0y: sY, cpx: q0x, cpy: q0y, endX: lerp(q0x, q1x, t), endY: lerp(q0y, q1y, t) };
  })();
  const fetchEndX = lerp(sX, targetColX + 2, fetchReach);
  const fetchEndY = lerp(sY, p < 0.24 ? 76 : fetchPullY, fetchReach);

  return (
    <g>
      {/* Top 3 0 4 */}
      <text x={COL_X[1]} y={a2Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={INK} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">
        3
      </text>
      <text x={COL_X[2]} y={a1Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={isHitTens ? RED_2F : INK} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">
        0
      </text>
      <text x={COL_X[3]} y={a0Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={INK} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">
        4
      </text>

      {/* × 5 */}
      <text x="36" y="202" textAnchor="middle" className="font-mono-num font-bold" fontSize="28" fill="#1E293B" stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">
        ×
      </text>
      <text x={b0X} y={b0Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={BLUE_1F} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">
        5
      </text>

      {/* V Connectors */}
      {isHitTens && (
        <g opacity={p >= 0.16 ? 1 : 0.45}>
          <line x1={COL_X[3]} y1="170" x2={COL_X[2] + 5} y2="148" stroke={BLUE_1F} strokeWidth="3.8" strokeLinecap="round" />
          <polygon points={`${COL_X[2] + 1},155 ${COL_X[2]},143 ${COL_X[2] + 11},147`} fill={BLUE_1F} />
        </g>
      )}
      {isHitHundreds && (
        <g opacity={p >= 0.16 ? 1 : 0.45}>
          <line x1={COL_X[3]} y1="170" x2={COL_X[1] + 6} y2="148" stroke={BLUE_1F} strokeWidth="3.8" strokeLinecap="round" />
          <polygon points={`${COL_X[1] + 2},155 ${COL_X[1]},143 ${COL_X[1] + 12},147`} fill={BLUE_1F} />
        </g>
      )}

      {/* Horizontal Bar */}
      <line x1="22" y1="218" x2="314" y2="218" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
      <line x1="22" y1="218" x2="314" y2="218" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />

      {/* Carry '2' at COL_X[2], y=76 */}
      {carryPos && renderSlashCarry(carryPos.x, carryPos.y, carryPos.scale, 2, carryUsed, carrySlashT)}

      {/* Pull down '+2' */}
      {isMergeTens && p >= 0.24 && p < 0.5 && (
        <g transform={`translate(${targetColX}, ${fetchPullY})`} opacity={p >= 0.44 ? 1 - clamp01((p - 0.44) / 0.06) : 1}>
          <circle cx="0" cy="0" r="11.5" fill={BLUE_1F} stroke="#FFFFFF" strokeWidth="2.2" />
          <text x="0" y="4.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="12.5" fill="#FFFFFF">
            +2
          </text>
        </g>
      )}

      {/* Ones '0' */}
      {onesPos && (
        <g transform={`translate(${onesPos.x}, ${onesPos.y}) scale(${onesPos.scale})`}>
          <text x="0" y="0" textAnchor="middle" className="font-mono-num font-bold" fontSize={isChampion ? '40' : '36'} fill={isChampion ? GOLD_SUM : BLUE_1F} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5.5" paintOrder="stroke">
            0
          </text>
        </g>
      )}

      {/* Raw Tens '0' */}
      {rawTensAnim && (
        <g transform={`translate(${rawTensAnim.x}, ${rawTensAnim.y}) scale(${rawTensAnim.scaleX}, ${rawTensAnim.scaleY})`}>
          <text x="0" y="0" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={BLUE_1F} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">
            0
          </text>
        </g>
      )}

      {/* Settled Tens '2' */}
      {showTensSettled && (
        <text
          x={COL_X[2]}
          y="286"
          textAnchor="middle"
          className="font-mono-num font-bold"
          fontSize={isChampion ? '40' : '36'}
          fill={isChampion ? GOLD_SUM : BLUE_1F}
          stroke={isChampion ? INK : '#FFFFFF'}
          strokeWidth="5.5"
          paintOrder="stroke"
          style={
            isMergeTens && p >= 0.48
              ? {
                  transform: `scale(${1 + Math.sin(clamp01((p - 0.48) / 0.16) * Math.PI) * 0.24})`,
                  transformOrigin: `${COL_X[2]}px 274px`,
                }
              : undefined
          }
        >
          2
        </text>
      )}

      {/* Hundreds+Thousands '15' */}
      {hundredsAnim && (
        <g transform={`translate(${hundredsAnim.x}, ${hundredsAnim.y}) scale(${hundredsAnim.scale})`}>
          <text x="-62" y="0" textAnchor="middle" className="font-mono-num font-bold" fontSize={isChampion ? '40' : '36'} fill={isChampion ? GOLD_SUM : BLUE_1F} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5.5" paintOrder="stroke">
            1
          </text>
          <text x="0" y="0" textAnchor="middle" className="font-mono-num font-bold" fontSize={isChampion ? '40' : '36'} fill={isChampion ? GOLD_SUM : BLUE_1F} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5.5" paintOrder="stroke">
            5
          </text>
        </g>
      )}

      {/* Stretchy arms during merge */}
      {isMergeTens && bonkExt > 0.02 && (
        <g>
          <path d={`M ${bonkCurve.p0x} ${bonkCurve.p0y} Q ${bonkCurve.cpx} ${bonkCurve.cpy} ${bonkCurve.endX} ${bonkCurve.endY}`} fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx={bonkCurve.endX} cy={bonkCurve.endY} r="6.5" fill="#FDE047" stroke={INK} strokeWidth="2.2" />
        </g>
      )}
      {isMergeTens && fetchReach > 0.02 && (
        <g>
          <line x1={sX} y1={sY} x2={fetchEndX} y2={fetchEndY} stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          <circle cx={fetchEndX} cy={fetchEndY} r="5.5" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
        </g>
      )}

      {renderJollaman(
        jx,
        jy,
        jrot,
        jScaleX,
        jScaleY,
        isChampion,
        isChampion,
        isMergeTens && (bonkExt > 0.02 || fetchReach > 0.02)
      )}
    </g>
  );
}

// ============================================================================
// SCENE 6: 3-1-4 4차시(16×3) · 5차시(58×4) 두×한 일의 자리 올림 & 제이맨 직접 올림!
// ============================================================================
function render2by1CarryTrapScene(
  numA: number,
  numB: number,
  step: number,
  p: number,
  isChampion: boolean
) {
  const a1 = Math.floor(numA / 10);
  const a0 = numA % 10;
  const b0 = numB;

  const onesProd = a0 * b0;
  const carry = Math.floor(onesProd / 10);
  const ones = onesProd % 10;

  const rawTens = a1 * b0;
  const digitsRawTens = String(rawTens).split('');

  const floor1 = numA * b0;
  const digitsFloor1 = String(floor1).split(''); // e.g. ['4','8'] or ['2','3','2']
  const settledPrefixDigits = digitsFloor1.slice(0, digitsFloor1.length - 1); // ['4'] or ['2','3']

  const isWrongWriteStep = step === 1;
  const isCarryUpStep = step === 2;
  const isHitTensStep = step === 3;
  const isMergeStep = step === 4;

  // Jollaman transform
  let jx: number = COL_X[3];
  let jy = 334;
  let jrot = 0;
  let jScaleX = 0.74;
  let jScaleY = 0.74;
  let bonkExt = 0;
  let fetchReach = 0;
  let fetchPullY = 76;
  let carryingUpArms = false;

  if (step === 0) {
    jy = 336;
    jScaleX = 0.84;
    jScaleY = 0.64;
  } else if (isWrongWriteStep) {
    if (p < 0.17) {
      jy = lerp(334, 224, easeOutCubic(p / 0.17));
    } else if (p < 0.34) {
      jy = lerp(224, 332, easeInOutCubic((p - 0.17) / 0.17));
    } else if (p >= 0.85) {
      const oopsT = (p - 0.85) / 0.15;
      jrot = Math.sin(oopsT * Math.PI * 3) * 8;
      jy = 332;
    } else {
      jy = 332;
    }
  } else if (isCarryUpStep) {
    if (p < 0.18) {
      const t = easeOutCubic(p / 0.18);
      jx = lerp(COL_X[3], COL_X[2], t);
      jy = 332 - Math.sin(t * Math.PI) * 16;
    } else if (p < 0.3) {
      const t = (p - 0.18) / 0.12;
      jx = COL_X[2];
      jy = 332 + Math.sin(t * Math.PI) * 6;
      carryingUpArms = true;
    } else if (p < 0.68) {
      const t = easeInOutCubic((p - 0.3) / 0.38);
      jx = COL_X[2];
      jy = lerp(332, 104, t);
      carryingUpArms = true;
    } else if (p < 0.92) {
      const t = easeInOutCubic((p - 0.68) / 0.24);
      jx = lerp(COL_X[2], 316, t);
      jy = lerp(104, 318, t);
      carryingUpArms = t < 0.4;
    } else {
      jx = 316;
      jy = 318;
    }
  } else if (isHitTensStep) {
    jx = 316;
    jy = 318;
    if (p < 0.18) {
      const t = easeOutCubic(p / 0.18);
      jx = lerp(316, 286, t);
      jy = lerp(318, 220, t);
      jrot = lerp(0, -26, t);
    } else if (p < 0.4) {
      const t = easeInOutCubic((p - 0.18) / 0.22);
      jx = lerp(286, 316, t);
      jy = lerp(220, 318, t);
      jrot = lerp(-26, 0, t);
    }
  } else if (isMergeStep) {
    jx = 316;
    jy = 318;
    if (p < 0.04) {
      jx = lerp(316, 320, easeOutCubic(p / 0.04));
      jrot = lerp(0, 8, easeOutCubic(p / 0.04));
    } else if (p < 0.14) {
      const t = (p - 0.04) / 0.1;
      jx = t < 0.35 ? lerp(320, 312, t / 0.35) : lerp(312, 316, (t - 0.35) / 0.65);
      jrot = t < 0.35 ? lerp(8, -10, t / 0.35) : lerp(-10, 0, (t - 0.35) / 0.65);
    } else if (p >= 0.22 && p < 0.44) {
      const t = (p - 0.22) / 0.22;
      jx = lerp(316, 321, Math.sin(t * Math.PI));
      jrot = lerp(0, 11, Math.sin(t * Math.PI));
    } else if (isChampion) {
      jy = 318 - Math.sin(clamp01((p - 0.74) / 0.26) * Math.PI) * 10;
    }

    if (p >= 0.02 && p < 0.08) bonkExt = easeOutCubic((p - 0.02) / 0.06);
    else if (p >= 0.08 && p < 0.15) bonkExt = 1 - easeInOutCubic((p - 0.08) / 0.07);

    if (p >= 0.16 && p < 0.24) fetchReach = easeOutCubic((p - 0.16) / 0.08);
    else if (p >= 0.24 && p < 0.44) fetchReach = 1;
    else if (p >= 0.44 && p < 0.52) fetchReach = 1 - easeInOutCubic((p - 0.44) / 0.08);

    fetchPullY =
      p < 0.24
        ? 76
        : p < 0.44
        ? lerp(76, 256, easeInOutCubic((p - 0.24) / 0.2))
        : lerp(256, 276, easeOutCubic((p - 0.44) / 0.06));
  }

  // Multiplier b0 recoil
  let b0X: number = COL_X[3];
  let b0Y = 204;
  if (isWrongWriteStep && p >= 0.17 && p < 0.43) {
    b0Y =
      p < 0.29
        ? lerp(204, 152, easeOutCubic((p - 0.17) / 0.12))
        : lerp(152, 204, easeInOutCubic((p - 0.29) / 0.14));
  } else if (isHitTensStep && p >= 0.18 && p < 0.52) {
    if (p < 0.33) {
      const t = easeOutCubic((p - 0.18) / 0.15);
      b0X = lerp(COL_X[3], COL_X[3] - 48, t);
      b0Y = lerp(204, 150, t);
    } else {
      const t = easeInOutCubic((p - 0.33) / 0.19);
      b0X = lerp(COL_X[3] - 48, COL_X[3], t);
      b0Y = lerp(150, 204, t);
    }
  }

  // Top digits a1 (COL_X[2]) & a0 (COL_X[3]) recoil
  let a0Y = 138;
  let a1X: number = COL_X[2];
  let a1Y = 138;
  if (isWrongWriteStep && p >= 0.29 && p < 0.46) {
    a0Y =
      p < 0.37
        ? lerp(138, 124, easeOutCubic((p - 0.29) / 0.08))
        : lerp(124, 138, easeInOutCubic((p - 0.37) / 0.09));
  } else if (isHitTensStep && p >= 0.33 && p < 0.52) {
    if (p < 0.42) {
      const t = easeOutCubic((p - 0.33) / 0.09);
      a1X = lerp(COL_X[2], COL_X[2] - 7, t);
      a1Y = lerp(138, 126, t);
    } else {
      const t = easeInOutCubic((p - 0.42) / 0.1);
      a1X = lerp(COL_X[2] - 7, COL_X[2], t);
      a1Y = lerp(126, 138, t);
    }
  }

  // Step 1: onesProd (e.g. '18' or '32') drops straight below the line into [COL_X[2], COL_X[3]]
  let wrongPairPos: { x: number; y: number; scale: number } | null = null;
  if (isWrongWriteStep && p >= 0.34) {
    if (p < 0.54) {
      const t = easeOutCubic((p - 0.34) / 0.2);
      wrongPairPos = {
        x: lerp(COL_X[3], COL_X[3] - 18, t),
        y: lerp(126, 88, t),
        scale: lerp(0.5, 1.15, t),
      };
    } else if (p < 0.85) {
      const t = easeInOutCubic((p - 0.54) / 0.31);
      wrongPairPos = {
        x: lerp(COL_X[3] - 18, COL_X[3], t),
        y: lerp(88, 286, t),
        scale: lerp(1.15, 1.0, t),
      };
    } else {
      wrongPairPos = { x: COL_X[3], y: 286, scale: 1 };
    }
  }

  // Permanent ones digit (at COL_X[3], y=286) from Step 2 onward
  const showSettledOnes = step >= 2;

  // Step 2: Wrong carry digit at (COL_X[2], 286) lifted directly by Jollaman up to (COL_X[2], 76)
  let liftedCarryState: {
    x: number;
    y: number;
    scale: number;
    asOrb: boolean;
  } | null = null;

  if (isCarryUpStep) {
    if (p < 0.24) {
      const wiggle = p >= 0.14 ? Math.sin(((p - 0.14) / 0.1) * Math.PI * 2) * 3 : 0;
      liftedCarryState = { x: COL_X[2] + wiggle, y: 286, scale: 1, asOrb: false };
    } else if (p < 0.3) {
      const t = (p - 0.24) / 0.06;
      liftedCarryState = { x: COL_X[2], y: lerp(274, 304, t), scale: lerp(1, 1.08, t), asOrb: true };
    } else if (p < 0.68) {
      liftedCarryState = { x: COL_X[2], y: jy - 28, scale: 1.08, asOrb: true };
    } else {
      const settleT = clamp01((p - 0.68) / 0.16);
      liftedCarryState = {
        x: COL_X[2],
        y: 76,
        scale: 1 + Math.sin(settleT * Math.PI) * 0.22,
        asOrb: true,
      };
    }
  }

  // Carry orb at (COL_X[2], 76) for Step 3+ (with '/' slash in Step 4 >= 0.48)
  const carryOrbSettled = step >= 3;
  const carryUsed = isMergeStep && p >= 0.48;
  const carrySlashT = isMergeStep && p >= 0.48 ? clamp01((p - 0.48) / 0.16) : 0;

  // Step 3: rawTens (e.g. '3' or '20') dropping to y=286 (right-aligned to COL_X[2])
  let rawTensAnim: { x: number; y: number; scaleX: number; scaleY: number } | null = null;
  if (isHitTensStep && p >= 0.36) {
    if (p < 0.56) {
      const t = easeOutCubic((p - 0.36) / 0.2);
      rawTensAnim = {
        x: lerp(COL_X[2], COL_X[2] + 18, t),
        y: lerp(126, 86, t),
        scaleX: lerp(0.45, 1.15, t),
        scaleY: lerp(0.45, 1.15, t),
      };
    } else if (p < 0.86) {
      const t = (p - 0.56) / 0.3;
      rawTensAnim = {
        x: lerp(COL_X[2] + 18, COL_X[2], easeOutCubic(t)),
        y: lerp(86, 286, t * t),
        scaleX: 1,
        scaleY: 1,
      };
    } else {
      rawTensAnim = { x: COL_X[2], y: 286, scaleX: 1, scaleY: 1 };
    }
  } else if (isMergeStep && p < 0.48) {
    if (p >= 0.06 && p < 0.16) {
      const bt = (p - 0.06) / 0.1;
      rawTensAnim = {
        x: COL_X[2],
        y: 286,
        scaleX: bt < 0.35 ? 1.2 : 1,
        scaleY: bt < 0.35 ? lerp(1, 0.7, bt / 0.35) : lerp(0.7, 1, (bt - 0.35) / 0.65),
      };
    } else {
      rawTensAnim = { x: COL_X[2], y: 286, scaleX: 1, scaleY: 1 };
    }
  }

  const showSettledTensPrefix = isMergeStep && p >= 0.48;

  // Stretchy arms in Step 4
  const sX = jx - 4;
  const sY = jy + 14;
  const targetColX = COL_X[2];
  const bonkCurve = (() => {
    const t = bonkExt;
    const cpx = targetColX + 52;
    const cpy = 204;
    const q0x = lerp(sX, cpx, t);
    const q0y = lerp(sY, cpy, t);
    const q1x = lerp(cpx, targetColX, t);
    const q1y = lerp(cpy, 248, t);
    return { p0x: sX, p0y: sY, cpx: q0x, cpy: q0y, endX: lerp(q0x, q1x, t), endY: lerp(q0y, q1y, t) };
  })();
  const fetchEndX = lerp(sX, targetColX + 2, fetchReach);
  const fetchEndY = lerp(sY, p < 0.24 ? 76 : fetchPullY, fetchReach);

  return (
    <g>
      {/* Top 2-digit number (a1 at COL_X[2], a0 at COL_X[3]) */}
      <text
        x={a1X}
        y={a1Y}
        textAnchor="middle"
        className="font-mono-num font-bold"
        fontSize="42"
        fill={INK}
        stroke="#FFFFFF"
        strokeWidth="5.5"
        paintOrder="stroke"
      >
        {a1}
      </text>
      <text
        x={COL_X[3]}
        y={a0Y}
        textAnchor="middle"
        className="font-mono-num font-bold"
        fontSize="42"
        fill={INK}
        stroke="#FFFFFF"
        strokeWidth="5.5"
        paintOrder="stroke"
      >
        {a0}
      </text>

      {/* × b0 */}
      <text
        x="36"
        y="202"
        textAnchor="middle"
        className="font-mono-num font-bold"
        fontSize="28"
        fill="#1E293B"
        stroke="#FFFFFF"
        strokeWidth="4.5"
        paintOrder="stroke"
      >
        ×
      </text>
      <text
        x={b0X}
        y={b0Y}
        textAnchor="middle"
        className="font-mono-num font-bold"
        fontSize="42"
        fill={step >= 1 ? BLUE_1F : INK}
        stroke="#FFFFFF"
        strokeWidth="5.5"
        paintOrder="stroke"
      >
        {b0}
      </text>

      {/* Connectors */}
      {isWrongWriteStep && (
        <g>
          <line x1={COL_X[3]} y1="170" x2={COL_X[3]} y2="148" stroke={RED_2F} strokeWidth="3.8" strokeLinecap="round" />
          <polygon points={`${COL_X[3] - 6},153 ${COL_X[3]},142 ${COL_X[3] + 6},153`} fill={RED_2F} />
        </g>
      )}
      {isHitTensStep && (
        <g opacity={p >= 0.16 ? 1 : 0.45}>
          <line x1={COL_X[3]} y1="170" x2={COL_X[3]} y2="148" stroke={BLUE_1F} strokeWidth="3" strokeLinecap="round" opacity="0.35" />
          <line x1={COL_X[3]} y1="170" x2={COL_X[2] + 5} y2="148" stroke={BLUE_1F} strokeWidth="3.8" strokeLinecap="round" />
          <polygon points={`${COL_X[2] + 1},155 ${COL_X[2]},143 ${COL_X[2] + 11},147`} fill={BLUE_1F} />
        </g>
      )}

      {/* Dashed lift track guide during Step 2 */}
      {isCarryUpStep && p >= 0.24 && p < 0.72 && (
        <g opacity="0.65">
          <line x1={COL_X[2]} y1="260" x2={COL_X[2]} y2="94" stroke={BLUE_1F} strokeWidth="2.4" strokeDasharray="4 3" />
          <polygon points={`${COL_X[2] - 6},99 ${COL_X[2]},88 ${COL_X[2] + 6},99`} fill={BLUE_1F} />
        </g>
      )}

      {/* Horizontal Bar */}
      <line x1="22" y1="218" x2="314" y2="218" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
      <line x1="22" y1="218" x2="314" y2="218" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />

      {/* Step 1: Wrong full onesProd written directly below */}
      {wrongPairPos && (
        <g transform={`translate(${wrongPairPos.x}, ${wrongPairPos.y}) scale(${wrongPairPos.scale})`}>
          {p >= 0.85 && (
            <rect
              x={-62 - 21}
              y="-34"
              width="42"
              height="44"
              rx="6"
              fill="rgba(239,68,68,0.14)"
              stroke="#EF4444"
              strokeWidth="2.4"
              strokeDasharray="4 3"
            />
          )}
          <text
            x={-62}
            y="0"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="36"
            fill={p >= 0.85 ? RED_2F : BLUE_1F}
            stroke="#FFFFFF"
            strokeWidth="5"
            paintOrder="stroke"
          >
            {carry}
          </text>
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
            {ones}
          </text>
        </g>
      )}

      {/* Settled ones digit at COL_X[3] from Step 2 onward */}
      {showSettledOnes && (
        <text
          x={COL_X[3]}
          y="286"
          textAnchor="middle"
          className="font-mono-num font-bold"
          fontSize={isChampion ? '40' : '36'}
          fill={isChampion ? GOLD_SUM : BLUE_1F}
          stroke={isChampion ? INK : '#FFFFFF'}
          strokeWidth="5.5"
          paintOrder="stroke"
        >
          {ones}
        </text>
      )}

      {/* Step 2: Carry digit before lift OR as orb carried by Jollaman */}
      {liftedCarryState &&
        (liftedCarryState.asOrb ? (
          renderSlashCarry(liftedCarryState.x, liftedCarryState.y, liftedCarryState.scale, carry, false, 0)
        ) : (
          <g transform={`translate(${liftedCarryState.x}, ${liftedCarryState.y})`}>
            <rect
              x="-21"
              y="-34"
              width="42"
              height="44"
              rx="6"
              fill="rgba(239,68,68,0.16)"
              stroke="#EF4444"
              strokeWidth="2.4"
              strokeDasharray="4 3"
            />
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
              {carry}
            </text>
          </g>
        ))}

      {/* Step 3+: Carry orb settled at (COL_X[2], 76) */}
      {carryOrbSettled && renderSlashCarry(COL_X[2], 76, 1, carry, carryUsed, carrySlashT)}

      {/* Step 4: Pull down '+carry' badge */}
      {isMergeStep && p >= 0.24 && p < 0.5 && (
        <g transform={`translate(${targetColX}, ${fetchPullY})`} opacity={p >= 0.44 ? 1 - clamp01((p - 0.44) / 0.06) : 1}>
          <circle cx="0" cy="0" r="11.5" fill={BLUE_1F} stroke="#FFFFFF" strokeWidth="2.2" />
          <text x="0" y="4.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="12.5" fill="#FFFFFF">
            +{carry}
          </text>
        </g>
      )}

      {/* Step 3 & early Step 4: Raw tens product (e.g. '3' or '20') before merging carry */}
      {rawTensAnim && (
        <g transform={`translate(${rawTensAnim.x}, ${rawTensAnim.y}) scale(${rawTensAnim.scaleX}, ${rawTensAnim.scaleY})`}>
          {digitsRawTens.map((digitChar, i) => {
            const idxFromRight = digitsRawTens.length - 1 - i;
            return (
              <text
                key={`c21raw-${i}`}
                x={-idxFromRight * 62}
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

      {/* Step 4 >= 0.48: Final merged tens (+ hundreds) prefix (e.g. '4' or '2','3') */}
      {showSettledTensPrefix &&
        settledPrefixDigits.map((digitChar, i) => {
          const colIdx = 2 - (settledPrefixDigits.length - 1 - i);
          return (
            <text
              key={`c21fin-${i}`}
              x={COL_X[colIdx]}
              y="286"
              textAnchor="middle"
              className="font-mono-num font-bold"
              fontSize={isChampion ? '40' : '36'}
              fill={isChampion ? GOLD_SUM : BLUE_1F}
              stroke={isChampion ? INK : '#FFFFFF'}
              strokeWidth="5.5"
              paintOrder="stroke"
              style={{
                transform: `scale(${1 + Math.sin(clamp01((p - 0.48) / 0.16) * Math.PI) * 0.24})`,
                transformOrigin: `${COL_X[colIdx]}px 274px`,
              }}
            >
              {digitChar}
            </text>
          );
        })}

      {/* Step 4: Stretchy bonk + fetch arms */}
      {isMergeStep && bonkExt > 0.02 && (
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
      {isMergeStep && fetchReach > 0.02 && (
        <g>
          <line x1={sX} y1={sY} x2={fetchEndX} y2={fetchEndY} stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          <circle cx={fetchEndX} cy={fetchEndY} r="5.5" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
        </g>
      )}

      {renderJollaman(
        jx,
        jy,
        jrot,
        jScaleX,
        jScaleY,
        isChampion,
        isChampion || carryingUpArms,
        isMergeStep && (bonkExt > 0.02 || fetchReach > 0.02)
      )}
    </g>
  );
}

// ============================================================================
// SCENE 7: 4-1-3 2차시 (240 × 30 = 7200) — "0 두 개 먼저 깔고 24×3=72!"
// ============================================================================
function render3byTensZerosScene(step: number, p: number, isChampion: boolean) {
  const zero1Taken = (step === 1 && p >= 0.16) || step >= 2;
  const zero2Taken = (step === 1 && p >= 0.62) || step >= 2;

  let jx: number = COL_X[3];
  let jy = 334;
  let jrot = 0;
  let jScaleX = 0.74;
  let jScaleY = 0.74;
  let bonkExt = 0;
  let fetchReach = 0;
  let fetchPullY = 76;

  if (step === 0) {
    jy = 336;
    jScaleX = 0.84;
    jScaleY = 0.64;
  } else if (step === 1) {
    if (p < 0.14) {
      jy = lerp(334, 218, easeOutCubic(p / 0.14));
    } else if (p < 0.2) {
      jy = 218;
    } else if (p < 0.44) {
      jy = lerp(218, 334, easeInOutCubic((p - 0.2) / 0.24));
    } else if (p < 0.48) {
      jy = 334;
    } else if (p < 0.6) {
      jy = lerp(334, 152, easeOutCubic((p - 0.48) / 0.12));
    } else if (p < 0.64) {
      jy = 152;
    } else if (p < 0.9) {
      const t = easeInOutCubic((p - 0.64) / 0.26);
      jx = lerp(COL_X[3], COL_X[2], t);
      jy = lerp(152, 334, t) - Math.sin(t * Math.PI) * 18;
    } else {
      jx = COL_X[2];
      jy = 334;
    }
  } else if (step === 2) {
    // 3×4: 십의 자리 아래(COL_X[2])에서 수직 점프 -> 착지 시 일의 자리(COL_X[3])로 착지!
    jx = COL_X[2];
    jy = 332;
    if (p < 0.18) {
      const t = easeOutCubic(p / 0.18);
      jx = COL_X[2];
      jy = lerp(332, 222, t);
      jrot = 0;
    } else if (p < 0.4) {
      const t = easeInOutCubic((p - 0.18) / 0.22);
      jx = lerp(COL_X[2], COL_X[3], t);
      jy = lerp(222, 332, t);
      jrot = 0;
    } else {
      jx = COL_X[3];
      jy = 332;
    }
  } else if (step === 3) {
    // 3×2: 일의 자리(COL_X[3])에서 바로 사선 점프! (지그재그 없음)
    jx = COL_X[3];
    jy = 332;
    if (p < 0.18) {
      const t = easeOutCubic(p / 0.18);
      jx = lerp(COL_X[3], COL_X[2] + 6, t);
      jy = lerp(332, 222, t);
      jrot = lerp(0, -24, t);
    } else if (p < 0.4) {
      const t = easeInOutCubic((p - 0.18) / 0.22);
      jx = lerp(COL_X[2] + 6, COL_X[3], t);
      jy = lerp(222, 332, t);
      jrot = lerp(-24, 0, t);
    } else {
      jx = COL_X[3];
      jy = 332;
    }
  } else if (step === 4) {
    jx = COL_X[3];
    jy = 332;
    if (p < 0.04) {
      jx = lerp(COL_X[3], COL_X[3] + 4, easeOutCubic(p / 0.04));
      jrot = lerp(0, 8, easeOutCubic(p / 0.04));
    } else if (p < 0.14) {
      const t = (p - 0.04) / 0.1;
      jx = t < 0.35 ? lerp(COL_X[3] + 4, COL_X[3] - 4, t / 0.35) : lerp(COL_X[3] - 4, COL_X[3], (t - 0.35) / 0.65);
      jrot = t < 0.35 ? lerp(8, -10, t / 0.35) : lerp(-10, 0, (t - 0.35) / 0.65);
    } else if (p >= 0.22 && p < 0.44) {
      const t = (p - 0.22) / 0.22;
      jx = lerp(COL_X[3], COL_X[3] + 5, Math.sin(t * Math.PI));
      jrot = lerp(0, 11, Math.sin(t * Math.PI));
    } else if (p >= 0.74) {
      const t = clamp01((p - 0.74) / 0.26);
      jy = 332 - Math.sin(t * Math.PI) * 10;
    }

    if (p >= 0.02 && p < 0.08) bonkExt = easeOutCubic((p - 0.02) / 0.06);
    else if (p >= 0.08 && p < 0.15) bonkExt = 1 - easeInOutCubic((p - 0.08) / 0.07);

    if (p >= 0.16 && p < 0.24) fetchReach = easeOutCubic((p - 0.16) / 0.08);
    else if (p >= 0.24 && p < 0.44) fetchReach = 1;
    else if (p >= 0.44 && p < 0.52) fetchReach = 1 - easeInOutCubic((p - 0.44) / 0.08);

    fetchPullY =
      p < 0.24 ? 76 : p < 0.44 ? lerp(76, 256, easeInOutCubic((p - 0.24) / 0.2)) : lerp(256, 276, easeOutCubic((p - 0.44) / 0.06));
  }

  let b0Y = 204;
  if (step === 1 && p >= 0.14 && p < 0.22) {
    b0Y = lerp(204, 196, Math.sin(((p - 0.14) / 0.08) * Math.PI));
  }
  let a0Y = 138;
  if (step === 1 && p >= 0.6 && p < 0.68) {
    a0Y = lerp(138, 130, Math.sin(((p - 0.6) / 0.08) * Math.PI));
  }

  let b1X: number = COL_X[2];
  let b1Y = 204;
  if (step === 2 && p >= 0.18 && p < 0.52) {
    b1Y = p < 0.33 ? lerp(204, 152, easeOutCubic((p - 0.18) / 0.15)) : lerp(152, 204, easeInOutCubic((p - 0.33) / 0.19));
  } else if (step === 3 && p >= 0.18 && p < 0.48) {
    if (p < 0.33) {
      const t = easeOutCubic((p - 0.18) / 0.15);
      b1X = lerp(COL_X[2], COL_X[1] + 10, t);
      b1Y = lerp(204, 150, t);
    } else {
      const t = easeInOutCubic((p - 0.33) / 0.15);
      b1X = lerp(COL_X[1] + 10, COL_X[2], t);
      b1Y = lerp(150, 204, t);
    }
  }

  let a1Y = 138;
  if (step === 2 && p >= 0.33 && p < 0.52) {
    a1Y = p < 0.42 ? lerp(138, 126, easeOutCubic((p - 0.33) / 0.09)) : lerp(126, 138, easeInOutCubic((p - 0.42) / 0.1));
  }
  let a2Y = 138;
  if (step === 3 && p >= 0.33 && p < 0.52) {
    a2Y = p < 0.42 ? lerp(138, 124, easeOutCubic((p - 0.33) / 0.09)) : lerp(124, 138, easeInOutCubic((p - 0.42) / 0.1));
  }

  const z1Pos =
    step === 1 && p >= 0.16 && p < 0.2
      ? { x: COL_X[3], y: 190 }
      : step === 1 && p >= 0.2 && p < 0.44
      ? { x: COL_X[3], y: lerp(190, 274, easeInOutCubic((p - 0.2) / 0.24)) }
      : (step === 1 && p >= 0.44) || step >= 2
      ? { x: COL_X[3], y: 274 }
      : null;

  const z2Pos =
    step === 1 && p >= 0.62 && p < 0.64
      ? { x: COL_X[3], y: 124 }
      : step === 1 && p >= 0.64 && p < 0.9
      ? (() => {
          const t = easeInOutCubic((p - 0.64) / 0.26);
          return {
            x: lerp(COL_X[3], COL_X[2], t),
            y: lerp(124, 274, t) - Math.sin(t * Math.PI) * 18,
          };
        })()
      : (step === 1 && p >= 0.9) || step >= 2
      ? { x: COL_X[2], y: 274 }
      : null;

  // Carry '1' above 천 COL_X[0]=90, y=76
  let carry1Pos: { x: number; y: number; scale: number } | null = null;
  if (step === 2 && p >= 0.34) {
    if (p < 0.54) {
      const t = easeOutCubic((p - 0.34) / 0.2);
      carry1Pos = { x: lerp(COL_X[2], COL_X[2] - 18, t), y: lerp(126, 84, t), scale: lerp(0.5, 1.14, t) };
    } else if (p < 0.86) {
      const t = easeInOutCubic((p - 0.54) / 0.32);
      carry1Pos = {
        x: lerp(COL_X[2] - 18, COL_X[0], t),
        y: lerp(84, 76, t) - Math.sin(t * Math.PI) * 20,
        scale: lerp(1.14, 1.0, t),
      };
    } else {
      carry1Pos = { x: COL_X[0], y: 76, scale: 1 };
    }
  } else if (step >= 3) {
    carry1Pos = { x: COL_X[0], y: 76, scale: 1 };
  }

  // '2' lands at 백 COL_X[1]=152, y=286 in Step 2
  let twoPos: { x: number; y: number; scale: number } | null = null;
  if (step === 2 && p >= 0.34) {
    if (p < 0.54) {
      const t = easeOutCubic((p - 0.34) / 0.2);
      twoPos = { x: lerp(COL_X[2], COL_X[2] + 12, t), y: lerp(126, 88, t), scale: lerp(0.5, 1.14, t) };
    } else if (p < 0.86) {
      const t = easeInOutCubic((p - 0.54) / 0.32);
      twoPos = {
        x: lerp(COL_X[2] + 12, COL_X[1], t) + Math.sin(t * Math.PI) * 18,
        y: lerp(88, 286, t),
        scale: lerp(1.14, 1.0, t),
      };
    } else {
      twoPos = { x: COL_X[1], y: 286, scale: 1 };
    }
  } else if (step >= 3) {
    twoPos = { x: COL_X[1], y: 286, scale: 1 };
  }

  // '6' lands at 천 COL_X[0]=90, y=286 in Step 3 -> merges with +1 into '7' at Step 4 p >= 0.48
  let sixPos: { x: number; y: number; scaleX: number; scaleY: number } | null = null;
  if (step === 3 && p >= 0.36) {
    if (p < 0.54) {
      const t = easeOutCubic((p - 0.36) / 0.18);
      sixPos = { x: lerp(COL_X[1], 118, t), y: lerp(126, 86, t), scaleX: lerp(0.5, 1.15, t), scaleY: lerp(0.5, 1.15, t) };
    } else if (p < 0.84) {
      const t = (p - 0.54) / 0.3;
      sixPos = { x: lerp(118, COL_X[0], easeInOutCubic(t)), y: lerp(86, 286, t * t), scaleX: 1, scaleY: 1 };
    } else {
      sixPos = { x: COL_X[0], y: 286, scaleX: 1, scaleY: 1 };
    }
  } else if (step === 4 && p < 0.48) {
    if (p >= 0.06 && p < 0.16) {
      const bt = (p - 0.06) / 0.1;
      sixPos = {
        x: COL_X[0],
        y: 286,
        scaleX: bt < 0.35 ? 1.2 : 1,
        scaleY: bt < 0.35 ? lerp(1, 0.72, bt / 0.35) : lerp(0.72, 1, (bt - 0.35) / 0.65),
      };
    } else {
      sixPos = { x: COL_X[0], y: 286, scaleX: 1, scaleY: 1 };
    }
  }

  const showSeven = step === 4 && p >= 0.48;
  const carry1Used = step === 4 && p >= 0.48;
  const carry1SlashT = step === 4 && p >= 0.48 ? clamp01((p - 0.48) / 0.16) : 0;

  const sX = jx - 4;
  const sY = jy + 14;
  const bonkCurve = (() => {
    const t = bonkExt;
    const cpx = 182;
    const cpy = 192;
    const endTx = COL_X[0];
    const endTy = 248;
    const q0x = lerp(sX, cpx, t);
    const q0y = lerp(sY, cpy, t);
    const q1x = lerp(cpx, endTx, t);
    const q1y = lerp(cpy, endTy, t);
    return { p0x: sX, p0y: sY, cpx: q0x, cpy: q0y, endX: lerp(q0x, q1x, t), endY: lerp(q0y, q1y, t) };
  })();

  const fetchEndX = lerp(sX, COL_X[0] + 2, fetchReach);
  const fetchEndY = lerp(sY, p < 0.24 ? 76 : fetchPullY, fetchReach);
  const carryingZeros = step === 1 && ((p >= 0.08 && p < 0.44) || (p >= 0.54 && p < 0.9));

  return (
    <g>
      {/* Top 2 4 0 */}
      <text x={COL_X[1]} y={a2Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={INK} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">
        2
      </text>
      <text x={COL_X[2]} y={a1Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={INK} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">
        4
      </text>
      <text x={COL_X[3]} y={a0Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={zero2Taken ? '#94A3B8' : RED_2F} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">
        0
      </text>
      {step === 0 && (
        <circle cx={COL_X[3]} cy="124" r="22" fill="none" stroke={RED_2F} strokeWidth="2.2" strokeDasharray="4 3" />
      )}

      {/* × 3 0 */}
      <text x="36" y="202" textAnchor="middle" className="font-mono-num font-bold" fontSize="28" fill="#1E293B" stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">
        ×
      </text>
      <text x={b1X} y={b1Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={step >= 2 ? BLUE_1F : INK} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">
        3
      </text>
      <text x={COL_X[3]} y={b0Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={zero1Taken ? '#94A3B8' : RED_2F} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">
        0
      </text>
      {step === 0 && (
        <circle cx={COL_X[3]} cy="190" r="22" fill="none" stroke={RED_2F} strokeWidth="2.2" strokeDasharray="4 3" />
      )}

      {/* V connectors */}
      {step === 2 && (
        <g>
          <line x1={COL_X[2]} y1="170" x2={COL_X[2]} y2="148" stroke={BLUE_1F} strokeWidth="3.8" strokeLinecap="round" />
          <polygon points={`${COL_X[2] - 6},153 ${COL_X[2]},142 ${COL_X[2] + 6},153`} fill={BLUE_1F} />
        </g>
      )}
      {step === 3 && (
        <g>
          <line x1={COL_X[2]} y1="170" x2={COL_X[1] + 5} y2="148" stroke={BLUE_1F} strokeWidth="3.8" strokeLinecap="round" />
          <polygon points={`${COL_X[1] + 1},155 ${COL_X[1]},143 ${COL_X[1] + 11},147`} fill={BLUE_1F} />
        </g>
      )}

      {/* Horizontal Bar */}
      <line x1="22" y1="218" x2="314" y2="218" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
      <line x1="22" y1="218" x2="314" y2="218" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />

      {/* Carry '1' above 천 */}
      {carry1Pos && renderSlashCarry(carry1Pos.x, carry1Pos.y, carry1Pos.scale, 1, carry1Used, carry1SlashT)}

      {/* Pull down '+1' */}
      {step === 4 && p >= 0.24 && p < 0.5 && (
        <g transform={`translate(${COL_X[0]}, ${fetchPullY})`} opacity={p >= 0.44 ? 1 - clamp01((p - 0.44) / 0.06) : 1}>
          <circle cx="0" cy="0" r="11.5" fill={BLUE_1F} stroke="#FFFFFF" strokeWidth="2.2" />
          <text x="0" y="4.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="12.5" fill="#FFFFFF">+1</text>
        </g>
      )}

      {/* Zero Bricks */}
      {z1Pos && (
        <g transform={`translate(${z1Pos.x}, ${z1Pos.y})`}>
          {isChampion ? (
            <text x="0" y="12" textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={GOLD_SUM} stroke={INK} strokeWidth="5.5" paintOrder="stroke">0</text>
          ) : (
            <>
              <rect x="-21" y="-16" width="42" height="32" rx="5" fill="#FEE2E2" stroke={RED_2F} strokeWidth="2.8" />
              <text x="0" y="9" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill={RED_2F}>0</text>
            </>
          )}
        </g>
      )}
      {z2Pos && (
        <g transform={`translate(${z2Pos.x}, ${z2Pos.y})`}>
          {isChampion ? (
            <text x="0" y="12" textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={GOLD_SUM} stroke={INK} strokeWidth="5.5" paintOrder="stroke">0</text>
          ) : (
            <>
              <rect x="-21" y="-16" width="42" height="32" rx="5" fill="#FEE2E2" stroke={RED_2F} strokeWidth="2.8" />
              <text x="0" y="9" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill={RED_2F}>0</text>
            </>
          )}
        </g>
      )}

      {/* '2' at 백 */}
      {twoPos && (
        <g transform={`translate(${twoPos.x}, ${twoPos.y}) scale(${twoPos.scale})`}>
          <text x="0" y="0" textAnchor="middle" className="font-mono-num font-bold" fontSize={isChampion ? '42' : '36'} fill={isChampion ? GOLD_SUM : BLUE_1F} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5.5" paintOrder="stroke">
            2
          </text>
        </g>
      )}

      {/* '6' -> '7' at 천 */}
      {sixPos && (
        <g transform={`translate(${sixPos.x}, ${sixPos.y}) scale(${sixPos.scaleX}, ${sixPos.scaleY})`}>
          <text
            x="0"
            y="0"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="36"
            fill={step === 4 && p < 0.22 ? RED_2F : BLUE_1F}
            stroke="#FFFFFF"
            strokeWidth="5"
            paintOrder="stroke"
          >
            6
          </text>
        </g>
      )}
      {step === 4 && p < 0.24 && (
        <g transform={`translate(${COL_X[0] - 42}, 226)`}>
          <rect x="0" y="0" width="84" height="22" rx="6" fill="#FEE2E2" stroke={RED_2F} strokeWidth="2" />
          <text x="42" y="14.5" textAnchor="middle" className="font-game" fontSize="10" fill="#B91C1C">
            6200?! ❌
          </text>
        </g>
      )}
      {showSeven && (
        <text
          x={COL_X[0]}
          y="286"
          textAnchor="middle"
          className="font-mono-num font-bold"
          fontSize={isChampion ? '42' : '36'}
          fill={isChampion ? GOLD_SUM : BLUE_1F}
          stroke={isChampion ? INK : '#FFFFFF'}
          strokeWidth="5.5"
          paintOrder="stroke"
          style={{
            transform: `scale(${1 + Math.sin(clamp01((p - 0.48) / 0.16) * Math.PI) * 0.24})`,
            transformOrigin: `${COL_X[0]}px 274px`,
          }}
        >
          7
        </text>
      )}

      {/* Stretchy arms in Step 4 */}
      {step === 4 && bonkExt > 0.02 && (
        <g>
          <path d={`M ${bonkCurve.p0x} ${bonkCurve.p0y} Q ${bonkCurve.cpx} ${bonkCurve.cpy} ${bonkCurve.endX} ${bonkCurve.endY}`} fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx={bonkCurve.endX} cy={bonkCurve.endY} r="6.5" fill="#FDE047" stroke={INK} strokeWidth="2.2" />
        </g>
      )}
      {step === 4 && fetchReach > 0.02 && (
        <g>
          <line x1={sX} y1={sY} x2={fetchEndX} y2={fetchEndY} stroke={INK} strokeWidth="3.2" strokeLinecap="round" />
          <circle cx={fetchEndX} cy={fetchEndY} r="5.5" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
        </g>
      )}

      {renderJollaman(
        jx,
        jy,
        jrot,
        jScaleX,
        jScaleY,
        isChampion,
        isChampion || carryingZeros,
        step === 4 && (bonkExt > 0.02 || fetchReach > 0.02)
      )}
    </g>
  );
}

// ============================================================================
// SCENE 8: 4-1-3 5차시 (213 × 24 = 5112) — [오답 1위] 둘째 줄 한 칸 밀기 함정!
// ============================================================================
function render3by2ShiftTrapScene(
  step: number,
  p: number,
  isChampion: boolean,
  blinkOn: boolean,
  globalEnglish = false
) {
  // 1F: 213 × 4 = 852 (shown cleanly at [백=152, 십=214, 일=276])
  // Step 1: Wrong 2F '426' drops unshifted into [백, 십, 일] -> "= 1278 ❌" alarm!
  // Step 2: Siren + Red 0-brick slams onto 일(276) shattering wrong '426'
  // Step 3: Proper 2F '4 2 6' shifts left into [천=90, 백=152, 십=214] -> 4260!
  // Step 4: Gold '+' + RTL sum 852 + 4260 = 5112 (with gold +1 carries in 백 & 천)

  let jx = 124;
  let jy = 304;
  let jrot = 0;
  let jScaleX = 0.7;
  let jScaleY = 0.7;

  if (step === 0) {
    jy = 306;
    jScaleX = 0.76;
    jScaleY = 0.64;
  } else if (step === 1) {
    const hitX = COL_X[2] - 14;
    if (p < 0.18) {
      const t = easeOutCubic(p / 0.18);
      jx = lerp(124, hitX, t);
      jy = lerp(304, 222, t);
      jrot = lerp(0, 26, t);
    } else if (p < 0.4) {
      const t = easeInOutCubic((p - 0.18) / 0.22);
      jx = lerp(hitX, 124, t);
      jy = lerp(222, 304, t);
      jrot = lerp(26, 0, t);
    }
  } else if (step === 2) {
    if (p < 0.56) {
      const hop = p >= 0.38 ? Math.sin(((p - 0.38) / 0.18) * Math.PI) * 14 : 0;
      jy = 304 - hop;
      jrot = p >= 0.38 ? -10 : 0;
    } else {
      // 0 벽돌 착지 후 일의 자리 오른쪽(312)으로 이동해 Step 3 사선 점프 준비
      const t = clamp01((p - 0.56) / 0.32);
      jx = lerp(124, 312, easeInOutCubic(t));
      jy = 304 - Math.sin(t * Math.PI) * 18;
      jrot = 0;
    }
  } else if (step === 3) {
    // 일의 자리 오른쪽(312)에서 사선 위로 점프해 4260을 왼쪽으로 밀어 올림!
    const hitX = COL_X[2] + 10;
    jx = 312;
    if (p < 0.18) {
      const t = easeOutCubic(p / 0.18);
      jx = lerp(312, hitX, t);
      jy = lerp(304, 222, t);
      jrot = lerp(0, -24, t);
    } else if (p < 0.4) {
      const t = easeInOutCubic((p - 0.18) / 0.22);
      jx = lerp(hitX, 312, t);
      jy = lerp(222, 304, t);
      jrot = lerp(-24, 0, t);
    }
  } else if (step === 4) {
    if (p < 0.22) {
      jx = 318;
      jy = 386;
      jScaleX = 0.64;
      jScaleY = 0.64;
    } else if (p >= 0.84) {
      jx = 324;
      jy = 374 - Math.sin(clamp01((p - 0.84) / 0.16) * Math.PI) * 10;
      jScaleX = 0.74;
      jScaleY = 0.74;
    } else {
      const marchP = clamp01((p - 0.22) / 0.62);
      const colIdx = Math.max(0, 3 - Math.min(3, Math.floor(marchP * 4)));
      jx = COL_X[colIdx] + 26;
      jy = 388;
      jScaleX = 0.62;
      jScaleY = 0.62;
    }
  }

  let b1X: number = COL_X[2];
  let b1Y = 204;
  if (step === 1 && p >= 0.18 && p < 0.5) {
    b1Y = p < 0.32 ? lerp(204, 152, easeOutCubic((p - 0.18) / 0.14)) : lerp(152, 204, easeInOutCubic((p - 0.32) / 0.18));
  } else if (step === 3 && p >= 0.18 && p < 0.5) {
    if (p < 0.32) {
      const t = easeOutCubic((p - 0.18) / 0.14);
      b1X = lerp(COL_X[2], COL_X[2] - 26, t);
      b1Y = lerp(204, 152, t);
    } else {
      const t = easeInOutCubic((p - 0.32) / 0.18);
      b1X = lerp(COL_X[2] - 26, COL_X[2], t);
      b1Y = lerp(152, 204, t);
    }
  }

  const wrong426Pos =
    step === 1 && p >= 0.36
      ? p < 0.56
        ? { y: lerp(126, 88, easeOutCubic((p - 0.36) / 0.2)), scale: lerp(0.5, 1.14, (p - 0.36) / 0.2) }
        : p < 0.84
        ? { y: lerp(88, 346, easeInOutCubic((p - 0.56) / 0.28)), scale: 1 }
        : { y: 346, scale: 1 }
      : step === 2 && p < 0.38
      ? { y: 346, scale: 1 }
      : null;

  const brickY = step === 2 && p < 0.38 ? lerp(224, 333, Math.pow(p / 0.38, 2)) : 333;
  const brickScale =
    step === 2 && p >= 0.38 && p < 0.52
      ? { x: lerp(1.22, 1, (p - 0.38) / 0.14), y: lerp(0.76, 1, (p - 0.38) / 0.14) }
      : { x: 1, y: 1 };

  const shards =
    step === 2 && p >= 0.38 && p <= 0.86
      ? (() => {
          const t = clamp01((p - 0.38) / 0.48);
          return [
            { ox: COL_X[1], vx: -52, vy: -64, rot: -200 },
            { ox: COL_X[2], vx: -36, vy: -82, rot: 180 },
            { ox: COL_X[2], vx: 22, vy: -70, rot: -160 },
            { ox: COL_X[3], vx: 58, vy: -56, rot: 210 },
            { ox: COL_X[3], vx: 42, vy: 28, rot: -220 },
            { ox: COL_X[3], vx: -28, vy: -52, rot: 240 },
          ].map((s, idx) => ({
            id: idx,
            x: s.ox + s.vx * t,
            y: 334 + s.vy * t + 75 * t * t,
            rot: s.rot * t,
            opacity: clamp01(1 - t * 1.15),
          }));
        })()
      : [];

  const right426Pos =
    step === 3 && p >= 0.36
      ? p < 0.56
        ? { y: lerp(126, 88, easeOutCubic((p - 0.36) / 0.2)), scale: lerp(0.5, 1.14, (p - 0.36) / 0.2) }
        : p < 0.84
        ? { y: lerp(88, 346, easeInOutCubic((p - 0.56) / 0.28)), scale: 1 }
        : { y: 346, scale: 1 }
      : step >= 4
      ? { y: 346, scale: 1 }
      : null;

  // Step 4 Gold Sum: 852 + 4260 = 5112
  const xSignRot = step === 4 && p < 0.22 ? lerp(0, 45, easeInOutCubic(p / 0.22)) : 0;
  const plusY = step === 4 ? (p < 0.14 ? 192 : p < 0.24 ? lerp(192, 333, (p - 0.14) / 0.1) : 333) : 192;
  const bar2EndX = step === 4 ? (p < 0.16 ? 22 : p < 0.26 ? lerp(22, 314, (p - 0.16) / 0.1) : 314) : 22;

  const ansDigits: Array<{ col: number; d: string; revealAt: number }> = [
    { col: 3, d: '2', revealAt: 0.28 },
    { col: 2, d: '1', revealAt: 0.44 },
    { col: 1, d: '1', revealAt: 0.6 },
    { col: 0, d: '5', revealAt: 0.76 },
  ];

  return (
    <g>
      {/* Top 2 1 3 */}
      <text x={COL_X[1]} y="138" textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={INK} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">2</text>
      <text x={COL_X[2]} y="138" textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={INK} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">1</text>
      <text x={COL_X[3]} y="138" textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={INK} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">3</text>

      {/* × 2 4 */}
      <g transform={`translate(36, 192) rotate(${xSignRot})`}>
        <text x="0" y="10" textAnchor="middle" className="font-mono-num font-bold" fontSize="28" fill="#1E293B" stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">×</text>
      </g>
      <text x={b1X} y={b1Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={RED_2F} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">2</text>
      <text x={COL_X[3]} y="204" textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={BLUE_1F} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">4</text>

      {/* V Connector */}
      {(step === 1 || step === 3) && (
        <g opacity={p >= 0.16 ? 1 : 0.45}>
          <line x1={COL_X[2]} y1="170" x2={COL_X[2]} y2="148" stroke={RED_2F} strokeWidth="3.5" strokeLinecap="round" />
          <line x1={COL_X[2]} y1="170" x2={COL_X[3] - 6} y2="148" stroke={RED_2F} strokeWidth="3" strokeLinecap="round" opacity="0.45" />
          <line x1={COL_X[2]} y1="170" x2={COL_X[1] + 6} y2="148" stroke={RED_2F} strokeWidth="3" strokeLinecap="round" opacity="0.45" />
        </g>
      )}

      {/* Horizontal Bar 1 */}
      <line x1="22" y1="218" x2="314" y2="218" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
      <line x1="22" y1="218" x2="314" y2="218" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />

      {/* 1F Blue 8 5 2 */}
      <text x={COL_X[1]} y="286" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={BLUE_1F} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">8</text>
      <text x={COL_X[2]} y="286" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={BLUE_1F} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">5</text>
      <text x={COL_X[3]} y="286" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={BLUE_1F} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">2</text>

      {/* Step 1: Wrong unshifted '4 2 6' at [백, 십, 일] */}
      {wrong426Pos && (
        <g transform={`translate(0, ${wrong426Pos.y})`}>
          {step === 1 && p >= 0.84 && (
            <g>
              <rect
                x={COL_X[1] - 28}
                y="-34"
                width="180"
                height="44"
                rx="6"
                fill="rgba(239,68,68,0.14)"
                stroke="#EF4444"
                strokeWidth="2.4"
                strokeDasharray="4 3"
              />
              <rect x="92" y="18" width="176" height="24" rx="5" fill="#FEE2E2" stroke={RED_2F} strokeWidth="2" />
              <text x="180" y="34" textAnchor="middle" className="font-game" fontSize="11" fill={RED_2F}>
                {globalEnglish ? '852+426 = 1278 ❌ Missing 0!' : '852+426 = 1278 ❌ 안 밀면 땡!'}
              </text>
            </g>
          )}
          <g transform={`scale(1, ${wrong426Pos.scale})`}>
            <text x={COL_X[1]} y="0" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={RED_2F} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">4</text>
            <text x={COL_X[2]} y="0" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={RED_2F} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">2</text>
            <text x={COL_X[3]} y="0" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={RED_2F} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">6</text>
          </g>
        </g>
      )}

      {/* Shatter shards */}
      {shards.map((s) => (
        <polygon
          key={`sh41-${s.id}`}
          points="-6,-4 5,-6 7,4 -4,6"
          fill={RED_2F}
          stroke="#FFFFFF"
          strokeWidth="1.2"
          opacity={s.opacity}
          transform={`translate(${s.x}, ${s.y}) rotate(${s.rot})`}
        />
      ))}

      {/* Red 0-Brick at 일(276) */}
      {step >= 2 && (
        <g transform={`translate(${COL_X[3]}, ${step === 2 ? brickY : 333}) scale(${brickScale.x}, ${brickScale.y})`}>
          <rect x="-22" y="-16" width="44" height="32" rx="5" fill="#FEE2E2" stroke={RED_2F} strokeWidth="2.8" />
          <text x="0" y="9" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill={RED_2F}>0</text>
        </g>
      )}

      {/* Step 3+: Proper shifted '4 2 6' at [천, 백, 십] */}
      {right426Pos && (
        <g transform={`translate(0, ${right426Pos.y})`}>
          <text x={COL_X[0]} y="0" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={RED_2F} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">4</text>
          <text x={COL_X[1]} y="0" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={RED_2F} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">2</text>
          <text x={COL_X[2]} y="0" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={RED_2F} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">6</text>
        </g>
      )}

      {/* Step 4 Gold '+' + Bar 2 + Carries + Total 5112 */}
      {step === 4 && (
        <g>
          {p >= 0.22 && (
            <circle cx="36" cy="333" r={blinkOn ? 20 : 17} fill="rgba(250, 204, 21, 0.28)" stroke={GOLD_SUM} strokeWidth="2" />
          )}
          {p >= 0.14 && (
            <text
              x="36"
              y={plusY + 12}
              textAnchor="middle"
              className="font-mono-num font-bold"
              fontSize="34"
              fill={INK}
              stroke={blinkOn ? GOLD_SUM : '#FDE047'}
              strokeWidth="6"
              paintOrder="stroke"
            >
              +
            </text>
          )}
          {bar2EndX > 24 && (
            <>
              <line x1="22" y1="364" x2={bar2EndX} y2="364" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
              <line x1="22" y1="364" x2={bar2EndX} y2="364" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
            </>
          )}
          {p >= 0.48 && (
            <g transform={`translate(${COL_X[1]}, 240)`} opacity={p >= 0.6 ? 0.62 : 1}>
              <circle cx="0" cy="0" r="11" fill="#FEF08A" stroke="#D97706" strokeWidth="2.2" />
              <text x="0" y="4" textAnchor="middle" className="font-mono-num font-bold" fontSize="12.5" fill="#92400E">1</text>
              {p >= 0.6 && <line x1="-9" y1="9" x2="9" y2="-9" stroke="#92400E" strokeWidth="2.4" strokeLinecap="round" />}
            </g>
          )}
          {p >= 0.64 && (
            <g transform={`translate(${COL_X[0]}, 240)`} opacity={p >= 0.76 ? 0.62 : 1}>
              <circle cx="0" cy="0" r="11" fill="#FEF08A" stroke="#D97706" strokeWidth="2.2" />
              <text x="0" y="4" textAnchor="middle" className="font-mono-num font-bold" fontSize="12.5" fill="#92400E">1</text>
              {p >= 0.76 && <line x1="-9" y1="9" x2="9" y2="-9" stroke="#92400E" strokeWidth="2.4" strokeLinecap="round" />}
            </g>
          )}
          {ansDigits.map((item) => {
            if (p < item.revealAt) return null;
            const popT = clamp01((p - item.revealAt) / 0.1);
            const popScale = 1 + Math.sin(popT * Math.PI) * 0.25;
            return (
              <text
                key={`shans-${item.col}`}
                x={COL_X[item.col]}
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
                  transformOrigin: `${COL_X[item.col]}px 402px`,
                }}
              >
                {item.d}
              </text>
            );
          })}
        </g>
      )}

      {renderJollaman(jx, jy, jrot, jScaleX, jScaleY, isChampion, isChampion, false)}
    </g>
  );
}

// ============================================================================
// SCENE 9: 4-1-3 6차시 (250 × 40 = 10000) — [함정] 0이 2개가 아니라 4개!! (5열 만~일)
// ============================================================================
function render3byBonusZeroTrapScene(
  step: number,
  p: number,
  isChampion: boolean,
  globalEnglish = false
) {
  // 5 columns: COL_X_5 = [74(만), 126(천), 178(백), 230(십), 282(일)]
  const zero1Taken = (step === 1 && p >= 0.16) || step >= 2;
  const zero2Taken = (step === 1 && p >= 0.62) || step >= 2;

  let jx: number = COL_X_5[4];
  let jy = 334;
  let jrot = 0;
  let jScaleX = 0.72;
  let jScaleY = 0.72;

  if (step === 0) {
    jy = 336;
    jScaleX = 0.82;
    jScaleY = 0.62;
  } else if (step === 1) {
    if (p < 0.14) {
      jy = lerp(334, 218, easeOutCubic(p / 0.14));
    } else if (p < 0.2) {
      jy = 218;
    } else if (p < 0.44) {
      jy = lerp(218, 334, easeInOutCubic((p - 0.2) / 0.24));
    } else if (p < 0.48) {
      jy = 334;
    } else if (p < 0.6) {
      jy = lerp(334, 152, easeOutCubic((p - 0.48) / 0.12));
    } else if (p < 0.64) {
      jy = 152;
    } else if (p < 0.9) {
      const t = easeInOutCubic((p - 0.64) / 0.26);
      jx = lerp(COL_X_5[4], COL_X_5[3], t);
      jy = lerp(152, 334, t) - Math.sin(t * Math.PI) * 18;
    } else {
      jx = COL_X_5[3];
      jy = 334;
    }
  } else if (step === 2) {
    jx = COL_X_5[3];
    jy = 334;
    jrot = p >= 0.55 ? Math.sin(((p - 0.55) / 0.45) * Math.PI * 3) * 8 : 0;
  } else if (step === 3) {
    // 4×5: 십의 자리 아래(COL_X_5[3])에서 수직 점프 -> 일의 자리(COL_X_5[4]) 착지
    // 4×2: 일의 자리(COL_X_5[4])에서 사선 점프 -> 일의 자리 오른쪽(316) 착지
    if (p < 0.36) {
      jx = COL_X_5[3];
      jy = 334;
    } else if (p < 0.46) {
      const t = easeOutCubic((p - 0.36) / 0.1);
      jx = COL_X_5[3];
      jy = lerp(334, 222, t);
      jrot = 0;
    } else if (p < 0.58) {
      const t = easeInOutCubic((p - 0.46) / 0.12);
      jx = lerp(COL_X_5[3], COL_X_5[4], t);
      jy = lerp(222, 334, t);
      jrot = 0;
    } else if (p < 0.68) {
      const t = easeOutCubic((p - 0.58) / 0.1);
      jx = lerp(COL_X_5[4], COL_X_5[3] + 6, t);
      jy = lerp(334, 222, t);
      jrot = lerp(0, -24, t);
    } else if (p < 0.8) {
      const t = easeInOutCubic((p - 0.68) / 0.12);
      jx = lerp(COL_X_5[3] + 6, 316, t);
      jy = lerp(222, 334, t);
      jrot = lerp(-24, 0, t);
    } else {
      jx = 316;
      jy = 334;
    }
  } else if (step === 4) {
    jx = 316;
    jy = p >= 0.68 ? 334 - Math.sin(clamp01((p - 0.68) / 0.32) * Math.PI) * 10 : 334;
  }

  let b0Y = 204;
  if (step === 1 && p >= 0.14 && p < 0.22) b0Y = lerp(204, 196, Math.sin(((p - 0.14) / 0.08) * Math.PI));
  let a0Y = 138;
  if (step === 1 && p >= 0.6 && p < 0.68) a0Y = lerp(138, 130, Math.sin(((p - 0.6) / 0.08) * Math.PI));

  let b1X: number = COL_X_5[3];
  let b1Y = 204;
  if (step === 3 && p >= 0.45 && p < 0.58) {
    b1Y = p < 0.51 ? lerp(204, 156, easeOutCubic((p - 0.45) / 0.06)) : lerp(156, 204, easeInOutCubic((p - 0.51) / 0.07));
  } else if (step === 3 && p >= 0.67 && p < 0.8) {
    if (p < 0.73) {
      const t = easeOutCubic((p - 0.67) / 0.06);
      b1X = lerp(COL_X_5[3], COL_X_5[2] + 10, t);
      b1Y = lerp(204, 152, t);
    } else {
      const t = easeInOutCubic((p - 0.73) / 0.07);
      b1X = lerp(COL_X_5[2] + 10, COL_X_5[3], t);
      b1Y = lerp(152, 204, t);
    }
  }
  let a1Y = 138;
  if (step === 3 && p >= 0.49 && p < 0.58) {
    a1Y = p < 0.53 ? lerp(138, 128, easeOutCubic((p - 0.49) / 0.04)) : lerp(128, 138, easeInOutCubic((p - 0.53) / 0.05));
  }
  let a2Y = 138;
  if (step === 3 && p >= 0.71 && p < 0.8) {
    a2Y = p < 0.75 ? lerp(138, 126, easeOutCubic((p - 0.71) / 0.04)) : lerp(126, 138, easeInOutCubic((p - 0.75) / 0.05));
  }

  const z1Pos =
    step === 1 && p >= 0.16 && p < 0.2
      ? { x: COL_X_5[4], y: 190 }
      : step === 1 && p >= 0.2 && p < 0.44
      ? { x: COL_X_5[4], y: lerp(190, 274, easeInOutCubic((p - 0.2) / 0.24)) }
      : (step === 1 && p >= 0.44) || step >= 2
      ? { x: COL_X_5[4], y: 274 }
      : null;

  const z2Pos =
    step === 1 && p >= 0.62 && p < 0.64
      ? { x: COL_X_5[4], y: 124 }
      : step === 1 && p >= 0.64 && p < 0.9
      ? (() => {
          const t = easeInOutCubic((p - 0.64) / 0.26);
          return {
            x: lerp(COL_X_5[4], COL_X_5[3], t),
            y: lerp(124, 274, t) - Math.sin(t * Math.PI) * 18,
          };
        })()
      : (step === 1 && p >= 0.9) || step >= 2
      ? { x: COL_X_5[3], y: 274 }
      : null;

  // Step 2: Wrong '1 0' next to '0 0' -> '1 0 0 0' (3 zeros!)
  const showWrong10 = (step === 2 && p >= 0.14) || (step === 3 && p < 0.24);
  const wrong10Scale = step === 2 && p >= 0.14 && p < 0.34 ? lerp(0.5, 1, easeOutCubic((p - 0.14) / 0.2)) : 1;

  // Shards when wrong '1 0' shatters in Step 3
  const shards =
    step === 3 && p >= 0.22 && p <= 0.66
      ? (() => {
          const t = clamp01((p - 0.22) / 0.44);
          return [
            { ox: COL_X_5[1], vx: -46, vy: -58, rot: -180 },
            { ox: COL_X_5[1], vx: 18, vy: -74, rot: 220 },
            { ox: COL_X_5[2], vx: 38, vy: -54, rot: -200 },
            { ox: COL_X_5[2], vx: -28, vy: 28, rot: 170 },
          ].map((s, idx) => ({
            id: idx,
            x: s.ox + s.vx * t,
            y: 278 + s.vy * t + 70 * t * t,
            rot: s.rot * t,
            opacity: clamp01(1 - t * 1.15),
          }));
        })()
      : [];

  // Step 3 >= 0.72 & Step 4: '1 0 0' in [만(0), 천(1), 백(2)]!
  const show100 = (step === 3 && p >= 0.72) || step >= 4;
  const prod100Y =
    step === 3 && p >= 0.72 && p < 0.86
      ? lerp(110, 286, easeInOutCubic((p - 0.72) / 0.14))
      : 286;

  const carryingZeros = step === 1 && ((p >= 0.08 && p < 0.44) || (p >= 0.54 && p < 0.9));

  return (
    <g>
      {/* Top 2 5 0 */}
      <text x={COL_X_5[2]} y={a2Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="40" fill={INK} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">2</text>
      <text x={COL_X_5[3]} y={a1Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="40" fill={INK} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">5</text>
      <text x={COL_X_5[4]} y={a0Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="40" fill={zero2Taken ? '#94A3B8' : RED_2F} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">0</text>
      {step === 0 && (
        <circle cx={COL_X_5[4]} cy="124" r="20" fill="none" stroke={RED_2F} strokeWidth="2.2" strokeDasharray="4 3" />
      )}

      {/* × 4 0 */}
      <text x="34" y="202" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill="#1E293B" stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">×</text>
      <text x={b1X} y={b1Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="40" fill={step >= 3 ? BLUE_1F : INK} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">4</text>
      <text x={COL_X_5[4]} y={b0Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="40" fill={zero1Taken ? '#94A3B8' : RED_2F} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">0</text>
      {step === 0 && (
        <circle cx={COL_X_5[4]} cy="190" r="20" fill="none" stroke={RED_2F} strokeWidth="2.2" strokeDasharray="4 3" />
      )}

      {/* 25 × 4 arrow in Step 3 */}
      {step === 3 && p >= 0.44 && (
        <g>
          <line x1={COL_X_5[3]} y1="170" x2={COL_X_5[3]} y2="148" stroke={BLUE_1F} strokeWidth="3.5" strokeLinecap="round" />
          <line x1={COL_X_5[3]} y1="170" x2={COL_X_5[2] + 5} y2="148" stroke={BLUE_1F} strokeWidth="3.5" strokeLinecap="round" />
        </g>
      )}

      {/* Horizontal Bar */}
      <line x1="22" y1="218" x2="314" y2="218" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
      <line x1="22" y1="218" x2="314" y2="218" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />

      {/* Two Original Zero Bricks at [십=230, 일=282] */}
      {z1Pos && (
        <g transform={`translate(${z1Pos.x}, ${z1Pos.y})`}>
          {isChampion ? (
            <>
              <rect x="-19" y="-15" width="38" height="30" rx="5" fill="rgba(239, 68, 68, 0.22)" stroke="#FCA5A5" strokeWidth="2.2" />
              <text x="0" y="9" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill="#FEF08A">0</text>
            </>
          ) : (
            <>
              <rect x="-19" y="-15" width="38" height="30" rx="5" fill="#FEE2E2" stroke={RED_2F} strokeWidth="2.6" />
              <text x="0" y="8" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={RED_2F}>0</text>
            </>
          )}
        </g>
      )}
      {z2Pos && (
        <g transform={`translate(${z2Pos.x}, ${z2Pos.y})`}>
          {isChampion ? (
            <>
              <rect x="-19" y="-15" width="38" height="30" rx="5" fill="rgba(239, 68, 68, 0.22)" stroke="#FCA5A5" strokeWidth="2.2" />
              <text x="0" y="9" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill="#FEF08A">0</text>
            </>
          ) : (
            <>
              <rect x="-19" y="-15" width="38" height="30" rx="5" fill="#FEE2E2" stroke={RED_2F} strokeWidth="2.6" />
              <text x="0" y="8" textAnchor="middle" className="font-mono-num font-bold" fontSize="24" fill={RED_2F}>0</text>
            </>
          )}
        </g>
      )}

      {/* Step 2 Trap: Wrong '1 0' at [천, 백] */}
      {showWrong10 && (
        <g transform={`translate(0, 286) scale(1, ${wrong10Scale})`}>
          <text x={COL_X_5[1]} y="0" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={RED_2F} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">1</text>
          <text x={COL_X_5[2]} y="0" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={RED_2F} stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">0</text>
        </g>
      )}

      {/* Shatter Shards */}
      {shards.map((s) => (
        <polygon
          key={`bzsh-${s.id}`}
          points="-6,-4 5,-6 7,4 -4,6"
          fill={RED_2F}
          stroke="#FFFFFF"
          strokeWidth="1.2"
          opacity={s.opacity}
          transform={`translate(${s.x}, ${s.y}) rotate(${s.rot})`}
        />
      ))}

      {/* Step 3~4 Correct '1 0 0' from 25×4=100 at [만, 천, 백] */}
      {show100 && (
        <g>
          <text
            x={COL_X_5[0]}
            y={prod100Y}
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize={isChampion ? '40' : '36'}
            fill={isChampion ? GOLD_SUM : BLUE_1F}
            stroke={isChampion ? INK : '#FFFFFF'}
            strokeWidth="5.5"
            paintOrder="stroke"
          >
            1
          </text>
          <text
            x={COL_X_5[1]}
            y={prod100Y}
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize={isChampion ? '40' : '36'}
            fill={isChampion ? GOLD_SUM : BLUE_1F}
            stroke={isChampion ? INK : '#FFFFFF'}
            strokeWidth="5.5"
            paintOrder="stroke"
          >
            0
          </text>
          <text
            x={COL_X_5[2]}
            y={prod100Y}
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize={isChampion ? '40' : '36'}
            fill={isChampion ? GOLD_SUM : BLUE_1F}
            stroke={isChampion ? INK : '#FFFFFF'}
            strokeWidth="5.5"
            paintOrder="stroke"
          >
            0
          </text>
        </g>
      )}

      {isChampion && (
        <g>
          <path d={`M ${COL_X_5[0] - 14} 298 L ${COL_X_5[0] - 14} 304 L ${COL_X_5[2] + 14} 304 L ${COL_X_5[2] + 14} 298`} fill="none" stroke={GOLD_SUM} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="86" y="309" width="80" height="19" rx="4" fill="#0F172A" stroke={GOLD_SUM} strokeWidth="1.6" />
          <text x="126" y="322" textAnchor="middle" className="font-game" fontSize="9.8" fill={GOLD_SUM}>
            25×4=100
          </text>
          <path d={`M ${COL_X_5[3] - 16} 298 L ${COL_X_5[3] - 16} 304 L ${COL_X_5[4] + 16} 304 L ${COL_X_5[4] + 16} 298`} fill="none" stroke="#FCA5A5" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="223" y="309" width="66" height="19" rx="4" fill="#0F172A" stroke="#FCA5A5" strokeWidth="1.6" />
          <text x="256" y="322" textAnchor="middle" className="font-game" fontSize="9.8" fill="#FCA5A5">
            {globalEnglish ? '0s kept' : '원래 00'}
          </text>
        </g>
      )}

      {renderJollaman(jx, jy, jrot, jScaleX, jScaleY, isChampion, isChampion || carryingZeros, false)}
    </g>
  );
}

// ============================================================================
// SCENE 10: 4-1-3 1차시 (143 × 20 = 2860) — "2×3=6 실수+경광등 후 0 내리고 2860!"
// ============================================================================
function render3byTens143x20Scene(step: number, p: number, isChampion: boolean) {
  const zeroTaken = (step === 2 && p >= 0.24) || step >= 3;

  let jx: number = COL_X[2];
  let jy = 334;
  let jrot = 0;
  let jScaleX = 0.74;
  let jScaleY = 0.74;

  if (step === 0) {
    jx = COL_X[2];
    jy = 336;
    jScaleX = 0.84;
    jScaleY = 0.64;
  } else if (step === 1) {
    // 오류: 위로 점프 후 2×3=6을 일의 자리(COL_X[3]) 답변에 쓰는 실수 + 경광등
    if (p < 0.16) {
      const t = easeOutCubic(p / 0.16);
      jx = lerp(COL_X[2], COL_X[3] - 12, t);
      jy = lerp(332, 222, t);
      jrot = lerp(0, 22, t);
    } else if (p < 0.36) {
      const t = easeInOutCubic((p - 0.16) / 0.2);
      jx = lerp(COL_X[3] - 12, COL_X[3], t);
      jy = lerp(222, 334, t);
      jrot = lerp(22, 0, t);
    } else if (p >= 0.68) {
      jx = COL_X[3];
      jy = 334;
      jrot = Math.sin(((p - 0.68) / 0.32) * Math.PI * 3) * 8;
    } else {
      jx = COL_X[3];
      jy = 334;
    }
  } else if (step === 2) {
    // 기존 0 카드 내리기 유지
    jx = COL_X[3];
    if (p < 0.22) jy = lerp(334, 218, easeOutCubic(p / 0.22));
    else if (p < 0.32) jy = 218;
    else if (p < 0.72) jy = lerp(218, 334, easeInOutCubic((p - 0.32) / 0.4));
    else jy = 334;
  } else if (step === 3) {
    // 2 × 3 = 6
    jx = COL_X[2];
    jy = 332;
    if (p < 0.18) {
      const t = easeOutCubic(p / 0.18);
      jx = lerp(COL_X[3], COL_X[3] - 12, t);
      jy = lerp(334, 222, t);
      jrot = lerp(0, 18, t);
    } else if (p < 0.4) {
      const t = easeInOutCubic((p - 0.18) / 0.22);
      jx = lerp(COL_X[3] - 12, COL_X[2], t);
      jy = lerp(222, 332, t);
      jrot = lerp(18, 0, t);
    }
  } else if (step === 4) {
    // 2 × 4 = 8 후 일의 자리(COL_X[3])로 내려오기! (다음 점프 사선 방향 자연스럽게)
    jx = COL_X[2];
    jy = 332;
    if (p < 0.18) {
      const t = easeOutCubic(p / 0.18);
      jx = COL_X[2];
      jy = lerp(332, 222, t);
    } else if (p < 0.4) {
      const t = easeInOutCubic((p - 0.18) / 0.22);
      jx = lerp(COL_X[2], COL_X[3], t);
      jy = lerp(222, 332, t);
    } else {
      jx = COL_X[3];
      jy = 332;
    }
  } else if (step === 5) {
    // 2 × 1 = 2: 일의 자리(COL_X[3])에서 자연스러운 사선 점프 -> 2에 쿵 -> 백/천 착지
    jx = COL_X[3];
    jy = 332;
    if (p < 0.18) {
      const t = easeOutCubic(p / 0.18);
      jx = lerp(COL_X[3], COL_X[2] + 6, t);
      jy = lerp(332, 222, t);
      jrot = lerp(0, -24, t);
    } else if (p < 0.4) {
      const t = easeInOutCubic((p - 0.18) / 0.22);
      jx = lerp(COL_X[2] + 6, COL_X[1], t);
      jy = lerp(222, 332, t);
      jrot = lerp(-24, 0, t);
    } else if (p >= 0.76) {
      const t = clamp01((p - 0.76) / 0.24);
      jx = COL_X[1];
      jy = 332 - Math.sin(t * Math.PI) * 10;
    } else {
      jx = COL_X[1];
      jy = 332;
    }
  }

  // Digit offsets
  let b0Y = 204;
  if (step === 2 && p >= 0.22 && p < 0.32) {
    b0Y = lerp(204, 196, Math.sin(((p - 0.22) / 0.1) * Math.PI));
  }
  let b1X: number = COL_X[2];
  let b1Y = 204;
  if ((step === 1 || step === 3) && p >= 0.18 && p < 0.5) {
    if (p < 0.33) {
      const t = easeOutCubic((p - 0.18) / 0.15);
      b1X = lerp(COL_X[2], COL_X[3] - 12, t);
      b1Y = lerp(204, 150, t);
    } else {
      const t = easeInOutCubic((p - 0.33) / 0.17);
      b1X = lerp(COL_X[3] - 12, COL_X[2], t);
      b1Y = lerp(150, 204, t);
    }
  } else if (step === 4 && p >= 0.18 && p < 0.5) {
    b1Y = p < 0.33 ? lerp(204, 152, easeOutCubic((p - 0.18) / 0.15)) : lerp(152, 204, easeInOutCubic((p - 0.33) / 0.17));
  } else if (step === 5 && p >= 0.18 && p < 0.5) {
    if (p < 0.33) {
      const t = easeOutCubic((p - 0.18) / 0.15);
      b1X = lerp(COL_X[2], COL_X[1] + 10, t);
      b1Y = lerp(204, 150, t);
    } else {
      const t = easeInOutCubic((p - 0.33) / 0.17);
      b1X = lerp(COL_X[1] + 10, COL_X[2], t);
      b1Y = lerp(150, 204, t);
    }
  }

  let a0Y = 138;
  if ((step === 1 || step === 3) && p >= 0.33 && p < 0.52) {
    a0Y = p < 0.42 ? lerp(138, 126, easeOutCubic((p - 0.33) / 0.09)) : lerp(126, 138, easeInOutCubic((p - 0.42) / 0.1));
  }
  let a1Y = 138;
  if (step === 4 && p >= 0.33 && p < 0.52) {
    a1Y = p < 0.42 ? lerp(138, 126, easeOutCubic((p - 0.33) / 0.09)) : lerp(126, 138, easeInOutCubic((p - 0.42) / 0.1));
  }
  let a2Y = 138;
  if (step === 5 && p >= 0.33 && p < 0.52) {
    a2Y = p < 0.42 ? lerp(138, 126, easeOutCubic((p - 0.33) / 0.09)) : lerp(126, 138, easeInOutCubic((p - 0.42) / 0.1));
  }

  // Step 1 mistake: wrong '6' in 일의 자리 (COL_X[3], y=286), shattered when 0 slams in Step 2!
  const wrongSixPos =
    step === 1 && p >= 0.32
      ? p < 0.48
        ? { x: COL_X[3], y: lerp(126, 86, easeOutCubic((p - 0.32) / 0.16)), scale: lerp(0.5, 1.15, (p - 0.32) / 0.16) }
        : p < 0.68
        ? { x: COL_X[3], y: lerp(86, 286, easeInOutCubic((p - 0.48) / 0.2)), scale: lerp(1.15, 1.0, (p - 0.48) / 0.2) }
        : { x: COL_X[3], y: 286, scale: 1 }
      : step === 2 && p < 0.7
      ? { x: COL_X[3], y: 286, scale: 1 }
      : null;

  const wrongSixShards =
    step === 2 && p >= 0.7 && p <= 0.98
      ? (() => {
          const t = clamp01((p - 0.7) / 0.28);
          return [
            { vx: -42, vy: -52, rot: -180 },
            { vx: 38, vy: -64, rot: 210 },
            { vx: -26, vy: 28, rot: -140 },
            { vx: 34, vy: 22, rot: 170 },
          ].map((s, idx) => ({
            id: idx,
            x: COL_X[3] + s.vx * t,
            y: 282 + s.vy * t + 68 * t * t,
            rot: s.rot * t,
            opacity: clamp01(1 - t * 1.15),
          }));
        })()
      : [];

  const zeroPos =
    step === 2 && p >= 0.24 && p < 0.32
      ? { x: COL_X[3], y: 190 }
      : step === 2 && p >= 0.32 && p < 0.72
      ? { x: COL_X[3], y: lerp(190, 274, easeInOutCubic((p - 0.32) / 0.4)) }
      : (step === 2 && p >= 0.72) || step >= 3
      ? { x: COL_X[3], y: 274 }
      : null;

  const makeDropDigit = (
    activeStep: number,
    srcX: number,
    destX: number
  ): { x: number; y: number; scale: number } | null => {
    if (step > activeStep) return { x: destX, y: 286, scale: 1 };
    if (step === activeStep && p >= 0.34) {
      if (p < 0.54) {
        const t = easeOutCubic((p - 0.34) / 0.2);
        return { x: lerp(srcX, (srcX + destX) / 2, t), y: lerp(126, 86, t), scale: lerp(0.5, 1.15, t) };
      }
      if (p < 0.84) {
        const t = easeInOutCubic((p - 0.54) / 0.3);
        return { x: lerp((srcX + destX) / 2, destX, t), y: lerp(86, 286, t), scale: lerp(1.15, 1.0, t) };
      }
      return { x: destX, y: 286, scale: 1 };
    }
    return null;
  };

  const sixPos = makeDropDigit(3, COL_X[3], COL_X[2]);
  const eightPos = makeDropDigit(4, COL_X[2], COL_X[1]);
  const twoPos = makeDropDigit(5, COL_X[1], COL_X[0]);

  return (
    <g>
      {/* Top 1 4 3 */}
      <text x={COL_X[1]} y={a2Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={INK} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">
        1
      </text>
      <text x={COL_X[2]} y={a1Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={INK} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">
        4
      </text>
      <text x={COL_X[3]} y={a0Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={INK} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">
        3
      </text>

      {/* × 2 0 */}
      <text x="36" y="202" textAnchor="middle" className="font-mono-num font-bold" fontSize="28" fill="#1E293B" stroke="#FFFFFF" strokeWidth="4.5" paintOrder="stroke">
        ×
      </text>
      <text x={b1X} y={b1Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={step >= 3 ? BLUE_1F : step === 1 ? RED_2F : INK} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">
        2
      </text>
      <text x={COL_X[3]} y={b0Y} textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={zeroTaken ? '#94A3B8' : RED_2F} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">
        0
      </text>

      {/* V connectors */}
      {(step === 1 || step === 3) && (
        <g>
          <line x1={COL_X[2]} y1="170" x2={COL_X[3] - 5} y2="148" stroke={step === 1 ? RED_2F : BLUE_1F} strokeWidth="3.8" strokeLinecap="round" />
          <polygon points={`${COL_X[3] - 11},147 ${COL_X[3]},143 ${COL_X[3] - 1},155`} fill={step === 1 ? RED_2F : BLUE_1F} />
        </g>
      )}
      {step === 4 && (
        <g>
          <line x1={COL_X[2]} y1="170" x2={COL_X[2]} y2="148" stroke={BLUE_1F} strokeWidth="3.8" strokeLinecap="round" />
          <polygon points={`${COL_X[2] - 6},153 ${COL_X[2]},142 ${COL_X[2] + 6},153`} fill={BLUE_1F} />
        </g>
      )}
      {step === 5 && (
        <g>
          <line x1={COL_X[2]} y1="170" x2={COL_X[1] + 5} y2="148" stroke={BLUE_1F} strokeWidth="3.8" strokeLinecap="round" />
          <polygon points={`${COL_X[1] + 1},155 ${COL_X[1]},143 ${COL_X[1] + 11},147`} fill={BLUE_1F} />
        </g>
      )}

      {/* Horizontal Bar */}
      <line x1="22" y1="218" x2="314" y2="218" stroke="#FFFFFF" strokeWidth="7" strokeLinecap="round" />
      <line x1="22" y1="218" x2="314" y2="218" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />

      {/* Step 1 Wrong 6 in 일의 자리 */}
      {wrongSixPos && (
        <g>
          {((step === 1 && p >= 0.68) || (step === 2 && p < 0.7)) && (
            <g>
              <rect
                x={COL_X[3] - 24}
                y="252"
                width="48"
                height="44"
                rx="6"
                fill="rgba(239,68,68,0.14)"
                stroke="#EF4444"
                strokeWidth="2.4"
                strokeDasharray="4 3"
              />
            </g>
          )}
          <g transform={`translate(${wrongSixPos.x}, ${wrongSixPos.y}) scale(${wrongSixPos.scale})`}>
            <text x="0" y="0" textAnchor="middle" className="font-mono-num font-bold" fontSize="36" fill={RED_2F} stroke="#FFFFFF" strokeWidth="5.5" paintOrder="stroke">
              6
            </text>
          </g>
        </g>
      )}

      {/* Shatter Shards */}
      {wrongSixShards.map((s) => (
        <polygon
          key={`sh143-${s.id}`}
          points="-6,-4 5,-6 7,4 -4,6"
          fill={RED_2F}
          stroke="#FFFFFF"
          strokeWidth="1.2"
          opacity={s.opacity}
          transform={`translate(${s.x}, ${s.y}) rotate(${s.rot})`}
        />
      ))}

      {/* 0 Brick */}
      {zeroPos && (
        <g transform={`translate(${zeroPos.x}, ${zeroPos.y})`}>
          {isChampion ? (
            <text x="0" y="12" textAnchor="middle" className="font-mono-num font-bold" fontSize="42" fill={GOLD_SUM} stroke={INK} strokeWidth="5.5" paintOrder="stroke">
              0
            </text>
          ) : (
            <>
              <rect x="-21" y="-16" width="42" height="32" rx="5" fill="#FEE2E2" stroke={RED_2F} strokeWidth="2.8" />
              <text x="0" y="9" textAnchor="middle" className="font-mono-num font-bold" fontSize="26" fill={RED_2F}>0</text>
            </>
          )}
        </g>
      )}

      {/* 6, 8, 2 */}
      {sixPos && (
        <g transform={`translate(${sixPos.x}, ${sixPos.y}) scale(${sixPos.scale})`}>
          <text x="0" y="0" textAnchor="middle" className="font-mono-num font-bold" fontSize={isChampion ? '42' : '36'} fill={isChampion ? GOLD_SUM : BLUE_1F} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5.5" paintOrder="stroke">
            6
          </text>
        </g>
      )}
      {eightPos && (
        <g transform={`translate(${eightPos.x}, ${eightPos.y}) scale(${eightPos.scale})`}>
          <text x="0" y="0" textAnchor="middle" className="font-mono-num font-bold" fontSize={isChampion ? '42' : '36'} fill={isChampion ? GOLD_SUM : BLUE_1F} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5.5" paintOrder="stroke">
            8
          </text>
        </g>
      )}
      {twoPos && (
        <g transform={`translate(${twoPos.x}, ${twoPos.y}) scale(${twoPos.scale})`}>
          <text x="0" y="0" textAnchor="middle" className="font-mono-num font-bold" fontSize={isChampion ? '42' : '36'} fill={isChampion ? GOLD_SUM : BLUE_1F} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5.5" paintOrder="stroke">
            2
          </text>
        </g>
      )}

      {renderJollaman(
        jx,
        jy,
        jrot,
        jScaleX,
        jScaleY,
        isChampion,
        isChampion || (step === 2 && p >= 0.1 && p < 0.72),
        false
      )}
    </g>
  );
}
