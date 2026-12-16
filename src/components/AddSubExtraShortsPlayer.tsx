import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Gauge, Play, Volume2, VolumeX } from 'lucide-react';
import { cartoonAudio } from '../utils/cartoonAudioEngine';
import { ShortsCompactControlBar } from './ShortsCompactControlBar';

export type AddSubExtraLessonId =
  | 'add2_6plus4_make10'
  | 'sub2_10minus3_borrow'
  | 'add2_1_28plus15_vert'
  | 'sub2_1_43minus15_vert'
  | 'add3_467plus218_carry1'
  | 'add3_468plus275_carry_multi'
  | 'add3_567plus485_trap'
  | 'sub3_643minus217_borrow1'
  | 'sub3_532minus167_borrow_multi'
  | 'sub3_402minus158_zero_trap';

interface AddSubExtraShortsPlayerProps {
  lessonId: AddSubExtraLessonId;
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

interface AddLessonSpec {
  kind: 'add';
  headerTitle: string;
  ariaLabel: string;
  cols: readonly { label: string; x: number; color: string }[];
  topDigits: readonly (string | null)[];
  botDigits: readonly (string | null)[];
  ansDigits: readonly string[];
  partnerHighlight: number;
  needForTen: number;
  leftoverOnes: number;
  trapText?: string;
  showCarryOnTens?: boolean;
  hasMultiCarry?: boolean;
  hasThousandsSpill?: boolean;
  stepsMeta: StepMeta[];
}

interface SubLessonSpec {
  kind: 'sub';
  headerTitle: string;
  ariaLabel: string;
  cols: readonly { label: string; x: number; color: string }[];
  topDigits: readonly (string | null)[];
  botDigits: readonly (string | null)[];
  ansDigits: readonly string[];
  wrongTrapDigits: readonly { colIdx: number; text: string }[];
  signLabel: string;
  midRedOnes: string;
  hasSecondBorrow?: boolean;
  isZeroChainTrap?: boolean;
  stepsMeta: StepMeta[];
}

type ExtraLessonSpec = AddLessonSpec | SubLessonSpec;

const LESSON_SPECS: Record<AddSubExtraLessonId, ExtraLessonSpec> = {
  add2_6plus4_make10: {
    kind: 'add',
    headerTitle: '6 + 4 = 10 세로셈 (1-2-6-05 바이블)',
    ariaLabel: '6 + 4 = 10 세로셈 3:4 제이맨 쇼츠',
    cols: [
      { label: '십', x: 174, color: '#0F766E' },
      { label: '일', x: 224, color: BLUE_1F },
    ],
    topDigits: [null, '6'],
    botDigits: [null, '4'],
    ansDigits: ['1', '0'],
    partnerHighlight: 4,
    needForTen: 4,
    leftoverOnes: 0,
    trapText: '1 ❌',
    stepsMeta: [
      { step: 0, tipBar: '0단계 · 6 + 4' },
      { step: 1, tipBar: '1단계 · 큰 수 6 자물쇠 고정 · 4 블록 소환' },
      { step: 2, tipBar: '2단계 · 10 짝꿍수 4↔6 합체해 10 만들기' },
      { step: 3, tipBar: '3단계 · 일의 자리 0 꼭 쓰고 망치로 십의 자리 1 변신!' },
      { step: 4, tipBar: '4단계 · 6 + 4 = 10 완성!' },
    ],
  },
  sub2_10minus3_borrow: {
    kind: 'sub',
    headerTitle: '10 - 3 = 7 세로셈 (1-2-6-09 바이블)',
    ariaLabel: '10 - 3 = 7 세로셈 3:4 제이맨 쇼츠',
    cols: [
      { label: '십', x: 154, color: '#0F766E' },
      { label: '일', x: 202, color: BLUE_1F },
    ],
    topDigits: ['1', '0'],
    botDigits: [null, '3'],
    ansDigits: ['', '7'],
    wrongTrapDigits: [
      { colIdx: 0, text: '1' },
      { colIdx: 1, text: '3' },
    ],
    signLabel: '못 빼면 10 빌려!',
    midRedOnes: '7',
    stepsMeta: [
      { step: 0, tipBar: '0단계 · 10 - 3' },
      { step: 1, tipBar: '1단계 · 거꾸로 3-0=3 (13❌) 꿀밤! 못 빼면 10 빌려!' },
      { step: 2, tipBar: '2단계 · 십의 자리 1에 펀치(1→0) · 10 빌려오기' },
      { step: 3, tipBar: '3단계 · 파랑 ↓ 10-3=7, 빨강 ↑ +0' },
      { step: 4, tipBar: '4단계 · 앞자리 0 빼고 10 - 3 = 7 완성!' },
    ],
  },
  add2_1_28plus15_vert: {
    kind: 'add',
    headerTitle: '28 + 15 = 43 세로셈 (1-2-6-05 바이블)',
    ariaLabel: '28 + 15 = 43 세로셈 받아올림 3:4 제이맨 쇼츠',
    cols: [
      { label: '십', x: 174, color: '#0F766E' },
      { label: '일', x: 224, color: BLUE_1F },
    ],
    topDigits: ['2', '8'],
    botDigits: ['1', '5'],
    ansDigits: ['4', '3'],
    partnerHighlight: 2,
    needForTen: 2,
    leftoverOnes: 3,
    trapText: '33 ❌',
    showCarryOnTens: true,
    stepsMeta: [
      { step: 0, tipBar: '0단계 · 28 + 15' },
      { step: 1, tipBar: '1단계 · 일의 자리 큰 수 8 고정 · 5 블록 소환' },
      { step: 2, tipBar: '2단계 · 10 짝꿍수 2↔8 합체 · 10 만들고 3 남음!' },
      { step: 3, tipBar: '3단계 · 올림 1 잊은 33❌ 꿀밤! 1+2+1=4로 변신!' },
      { step: 4, tipBar: '4단계 · 28 + 15 = 43 완성!' },
    ],
  },
  sub2_1_43minus15_vert: {
    kind: 'sub',
    headerTitle: '43 - 15 = 28 세로셈 (1-2-6-09 바이블)',
    ariaLabel: '43 - 15 = 28 세로셈 받아내림 3:4 제이맨 쇼츠',
    cols: [
      { label: '십', x: 154, color: '#0F766E' },
      { label: '일', x: 202, color: BLUE_1F },
    ],
    topDigits: ['4', '3'],
    botDigits: ['1', '5'],
    ansDigits: ['2', '8'],
    wrongTrapDigits: [
      { colIdx: 0, text: '3' },
      { colIdx: 1, text: '2' },
    ],
    signLabel: '못 빼면 10 빌려!',
    midRedOnes: '5',
    stepsMeta: [
      { step: 0, tipBar: '0단계 · 43 - 15' },
      { step: 1, tipBar: '1단계 · 거꾸로 5-3=2 (32❌) 꿀밤! 못 빼면 10 빌려!' },
      { step: 2, tipBar: '2단계 · 십의 자리 4에 펀치(4→3) · 10 빌려오기' },
      { step: 3, tipBar: '3단계 · 파랑 ↓ 10-5=5, 빨강 ↑ +3' },
      { step: 4, tipBar: '4단계 · 일 8 · 십 3-1=2 → 28 완성!' },
    ],
  },
  add3_467plus218_carry1: {
    kind: 'add',
    headerTitle: '467 + 218 = 685 (1-2-6-05 바이블)',
    ariaLabel: '467 + 218 = 685 받아올림 세로셈 3:4 제이맨 쇼츠',
    cols: [
      { label: '백', x: 126, color: '#7C3AED' },
      { label: '십', x: 174, color: '#0F766E' },
      { label: '일', x: 222, color: BLUE_1F },
    ],
    topDigits: ['4', '6', '7'],
    botDigits: ['2', '1', '8'],
    ansDigits: ['6', '8', '5'],
    partnerHighlight: 3,
    needForTen: 3,
    leftoverOnes: 5,
    stepsMeta: [
      { step: 0, tipBar: '0단계 · 467 + 218' },
      { step: 1, tipBar: '1단계 · 일의 자리 7 자물쇠 고정 · 8 블록 소환' },
      { step: 2, tipBar: '2단계 · 10 짝꿍수 3↔7 합체 · 10 만들고 5 남음!' },
      { step: 3, tipBar: '3단계 · 망치로 올림 1 변신 → 십 1+6+1=8, 백 4+2=6!' },
      { step: 4, tipBar: '4단계 · 467 + 218 = 685 완성!' },
    ],
  },
  add3_468plus275_carry_multi: {
    kind: 'add',
    headerTitle: '468 + 275 = 743 (연속 받아올림)',
    ariaLabel: '468 + 275 = 743 연속 받아올림 3:4 제이맨 쇼츠',
    cols: [
      { label: '백', x: 126, color: '#7C3AED' },
      { label: '십', x: 174, color: '#0F766E' },
      { label: '일', x: 222, color: BLUE_1F },
    ],
    topDigits: ['4', '6', '8'],
    botDigits: ['2', '7', '5'],
    ansDigits: ['7', '4', '3'],
    partnerHighlight: 2,
    needForTen: 2,
    leftoverOnes: 3,
    hasMultiCarry: true,
    stepsMeta: [
      { step: 0, tipBar: '0단계 · 468 + 275' },
      { step: 1, tipBar: '1단계 · 일의 자리 8 자물쇠 고정 · 5 블록 소환' },
      { step: 2, tipBar: '2단계 · 10 짝꿍수 2↔8 합체 · 10과 3 분리!' },
      { step: 3, tipBar: '3단계 · 십 올림 1(1+6+7=14) → 백 올림 1(1+4+2=7)!' },
      { step: 4, tipBar: '4단계 · 468 + 275 = 743 완성!' },
    ],
  },
  add3_567plus485_trap: {
    kind: 'add',
    headerTitle: '567 + 485 = 1052 (천의 자리 돌파)',
    ariaLabel: '567 + 485 = 1052 함정 탈출 3:4 제이맨 쇼츠',
    cols: [
      { label: '천', x: 96, color: '#DC2626' },
      { label: '백', x: 138, color: '#7C3AED' },
      { label: '십', x: 180, color: '#0F766E' },
      { label: '일', x: 222, color: BLUE_1F },
    ],
    topDigits: [null, '5', '6', '7'],
    botDigits: [null, '4', '8', '5'],
    ansDigits: ['1', '0', '5', '2'],
    partnerHighlight: 3,
    needForTen: 3,
    leftoverOnes: 2,
    trapText: '942 ❌',
    hasMultiCarry: true,
    hasThousandsSpill: true,
    stepsMeta: [
      { step: 0, tipBar: '0단계 · 567 + 485' },
      { step: 1, tipBar: '1단계 · 일의 자리 7 자물쇠 고정 · 5 블록 소환' },
      { step: 2, tipBar: '2단계 · 10 짝꿍수 3↔7 합체 · 10과 2 분리!' },
      { step: 3, tipBar: '3단계 · 올림 까먹은 942❌ 꿀밤! 연쇄 올림 → 천의 자리 1!' },
      { step: 4, tipBar: '4단계 · 567 + 485 = 1052 완성!' },
    ],
  },
  sub3_643minus217_borrow1: {
    kind: 'sub',
    headerTitle: '643 - 217 = 426 (1-2-6-09 바이블)',
    ariaLabel: '643 - 217 = 426 세로셈 3:4 제이맨 쇼츠',
    cols: [
      { label: '백', x: 112, color: '#7C3AED' },
      { label: '십', x: 158, color: '#0F766E' },
      { label: '일', x: 204, color: BLUE_1F },
    ],
    topDigits: ['6', '4', '3'],
    botDigits: ['2', '1', '7'],
    ansDigits: ['4', '2', '6'],
    wrongTrapDigits: [
      { colIdx: 0, text: '4' },
      { colIdx: 1, text: '3' },
      { colIdx: 2, text: '4' },
    ],
    signLabel: '못 빼면 10 빌려!',
    midRedOnes: '3',
    stepsMeta: [
      { step: 0, tipBar: '0단계 · 643 - 217' },
      { step: 1, tipBar: '1단계 · 거꾸로 7-3=4 꿀밤! 못 빼면 10 빌려!' },
      { step: 2, tipBar: '2단계 · 십의 자리 4에 펀치(4→3) · 10 빌려오기' },
      { step: 3, tipBar: '3단계 · 파랑 ↓ 10-7=3, 빨강 ↑ +3' },
      { step: 4, tipBar: '4단계 · 일 6 · 십 3-1=2 · 백 6-2=4 → 426 완성!' },
    ],
  },
  sub3_532minus167_borrow_multi: {
    kind: 'sub',
    headerTitle: '532 - 167 = 365 (연속 받아내림)',
    ariaLabel: '532 - 167 = 365 연속 받아내림 3:4 제이맨 쇼츠',
    cols: [
      { label: '백', x: 112, color: '#7C3AED' },
      { label: '십', x: 158, color: '#0F766E' },
      { label: '일', x: 204, color: BLUE_1F },
    ],
    topDigits: ['5', '3', '2'],
    botDigits: ['1', '6', '7'],
    ansDigits: ['3', '6', '5'],
    wrongTrapDigits: [
      { colIdx: 0, text: '4' },
      { colIdx: 1, text: '3' },
      { colIdx: 2, text: '5' },
    ],
    signLabel: '못 빼면 10 빌려!',
    midRedOnes: '3',
    hasSecondBorrow: true,
    stepsMeta: [
      { step: 0, tipBar: '0단계 · 532 - 167' },
      { step: 1, tipBar: '1단계 · 거꾸로 빼기(7-2=5 ❌) 꿀밤! 못 빼면 10 빌려!' },
      { step: 2, tipBar: '2단계 · 십 3→2(일 10 빌림) & 백 5→4(십 10 또 빌림)!' },
      { step: 3, tipBar: '3단계 · 파랑 ↓ 10-7=3, 빨강 ↑ +2' },
      { step: 4, tipBar: '4단계 · 일 5 · 십 10-6+2=6 · 백 4-1=3 → 365!' },
    ],
  },
  sub3_402minus158_zero_trap: {
    kind: 'sub',
    headerTitle: '402 - 158 = 244 (0 연쇄 받아내림)',
    ariaLabel: '402 - 158 = 244 0 연쇄 받아내림 3:4 제이맨 쇼츠',
    cols: [
      { label: '백', x: 112, color: '#7C3AED' },
      { label: '십', x: 158, color: '#0F766E' },
      { label: '일', x: 204, color: BLUE_1F },
    ],
    topDigits: ['4', '0', '2'],
    botDigits: ['1', '5', '8'],
    ansDigits: ['2', '4', '4'],
    wrongTrapDigits: [
      { colIdx: 0, text: '2' },
      { colIdx: 1, text: '5' },
      { colIdx: 2, text: '4' },
    ],
    signLabel: '0은 10→9 빌려!',
    midRedOnes: '2',
    isZeroChainTrap: true,
    stepsMeta: [
      { step: 0, tipBar: '0단계 · 402 - 158' },
      { step: 1, tipBar: '1단계 · 십을 10 그대로 빼는 254❌ 꿀밤! 0은 10→9!' },
      { step: 2, tipBar: '2단계 · 백 4→3으로 십에 10 주고, 십 10→9로 일에 10!' },
      { step: 3, tipBar: '3단계 · 파랑 ↓ 10-8=2, 빨강 ↑ +2' },
      { step: 4, tipBar: '4단계 · 일 4 · 십 9-5=4 · 백 3-1=2 → 244 완성!' },
    ],
  },
};

export const AddSubExtraShortsPlayer: React.FC<AddSubExtraShortsPlayerProps> = ({
  lessonId,
  onClose,
  closeLabel = '카드로',
  isModal = false,
  previewMode = false,
  previewPaused = false,
}) => {
  const spec = LESSON_SPECS[lessonId];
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
      if (spec.kind === 'sub') {
        if (step === 1) return 5400;
        if (step === 2) return 4600;
        if (step === 3) return 4500;
        return previewMode ? 3600 : 5200;
      }
      if (step === 1) return 5400;
      if (step === 2) return 5000;
      if (step === 3) return 5400;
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
        if (spec.kind === 'add') {
          if (step === 1) {
            if (prog >= 0.04) fireOnce('a_s1_drop', 'whoosh', 0.04);
            if (prog >= 0.14) fireOnce('a_s1_grab', 'pop', 0.14);
            if (prog >= 0.49) fireOnce('a_s1_lock', 'thud', 0.49);
            if (prog >= 0.76) fireOnce('a_s1_puff', 'pop', 0.76);
          } else if (step === 2) {
            if (prog >= 0.1) fireOnce('a_s2_card', 'pop', 0.1);
            if (prog >= 0.24) fireOnce('a_s2_ding', 'ding', 0.24);
            if (prog >= 0.48) fireOnce('a_s2_climb', 'whoosh', 0.48);
            if (prog >= 0.84) fireOnce('a_s2_ten', 'coin', 0.84);
          } else if (step === 3) {
            if (prog >= 0.06) fireOnce('a_s3_ones', 'thud', 0.06);
            if (prog >= 0.36) fireOnce('a_s3_siren', 'siren', 0.36);
            if (prog >= 0.52) fireOnce('a_s3_hit', 'bonk', 0.52);
            if (prog >= 0.74) fireOnce('a_s3_morph', 'coin', 0.74);
          } else if (step === 4) {
            if (prog >= 0.08) fireOnce('a_s4_ding', 'ding', 0.08);
            if (prog >= 0.35) fireOnce('a_s4_win', 'fanfare', 0.35);
          }
        } else {
          if (step === 1) {
            if (prog >= 0.08) fireOnce('s_s1_trap', 'pop', 0.08);
            if (prog >= 0.24) fireOnce('s_s1_siren', 'siren', 0.24);
            if (prog >= 0.38) fireOnce('s_s1_bonk', 'bonk', 0.38);
            if (prog >= 0.64) fireOnce('s_s1_sign', 'whoosh', 0.64);
          } else if (step === 2) {
            if (prog >= 0.12) fireOnce('s_s2_jump', 'jump', 0.12);
            if (prog >= 0.3) fireOnce('s_s2_punch', 'bonk', 0.3);
            if (prog >= 0.48) fireOnce('s_s2_ten', 'coin', 0.48);
          } else if (step === 3) {
            if (prog >= 0.06) fireOnce('s_s3_blue', 'whoosh', 0.06);
            if (prog >= 0.35) fireOnce('s_s3_mid', 'pop', 0.35);
            if (prog >= 0.6) fireOnce('s_s3_red', 'ding', 0.6);
          } else if (step === 4) {
            if (prog >= 0.26) fireOnce('s_s4_ones', 'thud', 0.26);
            if (prog >= 0.56) fireOnce('s_s4_rest', 'coin', 0.56);
            if (prog >= 0.78) fireOnce('s_s4_win', 'fanfare', 0.78);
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
  }, [step, effectivePlaying, previewMode, slowMode, effectiveSound, lessonId, maxStep, spec.kind]);

  const p = animProgress;
  const isSirenOrFlashActive =
    spec.kind === 'add'
      ? (step === 2 && p >= 0.22 && p < 0.55) || (step === 3 && p >= 0.36 && p < 0.64)
      : (step === 1 && p >= 0.24 && p < 0.62) || (step === 4 && p < 0.5);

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

  const isChampion =
    step === 4 && p >= (spec.kind === 'add' ? 0.52 : 0.78);
  const showRedSirenNow =
    (spec.kind === 'add' && step === 3 && p >= 0.36 && p < 0.64) ||
    (spec.kind === 'sub' && step === 1 && p >= 0.24 && p < 0.62);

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

          <svg viewBox="0 0 360 480" className="w-full h-full block select-none" role="img" aria-label={spec.ariaLabel}>
            <defs>
              <linearGradient id="asx-34-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="72%" stopColor="#BAE6FD" />
                <stop offset="100%" stopColor="#E0F2FE" />
              </linearGradient>
              <linearGradient id="asx-34-night" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#0F172A" />
                <stop offset="100%" stopColor="#1E293B" />
              </linearGradient>
            </defs>

            <rect x="0" y="0" width="360" height="480" fill={isChampion ? 'url(#asx-34-night)' : 'url(#asx-34-sky)'} />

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

            <text x="332" y="26" textAnchor="end" className="font-mono-num font-bold" fontSize="10.5" fill={isChampion ? '#94A3B8' : '#0369A1'}>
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

            {/* Place-Value Rails */}
            {spec.cols.map((col) => (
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
                <text x={col.x} y="102" textAnchor="middle" className="font-game" fontSize="12" fill={isChampion ? '#FDE047' : col.color}>
                  {col.label}
                </text>
              </g>
            ))}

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

            {spec.kind === 'add'
              ? renderAddBibleScene(spec, step, p, isChampion, blinkOn)
              : renderSubBibleScene(spec, step, p, isChampion, blinkOn)}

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
// SHARED PROPS & JOLLAMAN SPRITE (Matching AddSubShortsPlayer 1-2-6-05/09 Bible)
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

function renderToyHammer(x: number, y: number, angleDeg: number, scale = 1) {
  return (
    <g transform={`translate(${x}, ${y}) rotate(${angleDeg}) scale(${scale})`}>
      <rect x="-2.5" y="-34" width="5" height="36" rx="2" fill="#FDE047" stroke={INK} strokeWidth="2" />
      <rect x="-14" y="-48" width="28" height="16" rx="4" fill="#EF4444" stroke={INK} strokeWidth="2.4" />
      <line x1="-8" y1="-48" x2="-8" y2="-32" stroke={GOLD_SUM} strokeWidth="3" />
      <line x1="8" y1="-48" x2="8" y2="-32" stroke={GOLD_SUM} strokeWidth="3" />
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

function renderJman(opts: {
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
  punchProgress?: number | null;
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
    hammerAngle = null,
    punchProgress = null,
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
      ) : hammerAngle !== null ? (
        <>
          <line x1="0" y1="21" x2="-15" y2="29" stroke={strokeCol} strokeWidth="3.2" strokeLinecap="round" />
          <line x1="0" y1="21" x2="14" y2="6" stroke={strokeCol} strokeWidth="3.2" strokeLinecap="round" />
          {renderToyHammer(14, 6, hammerAngle, 1.05)}
        </>
      ) : punchProgress !== null ? (
        <>
          <line x1="0" y1="21" x2="-15" y2="28" stroke={strokeCol} strokeWidth="3.2" strokeLinecap="round" />
          <line x1="0" y1="21" x2={lerp(10, 38, punchProgress)} y2={lerp(18, 8, punchProgress)} stroke={strokeCol} strokeWidth="3.4" strokeLinecap="round" />
          <circle cx={lerp(10, 38, punchProgress)} cy={lerp(18, 8, punchProgress)} r="7.8" fill="#EF4444" stroke={INK} strokeWidth="2.2" />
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
// 1-2-6-05 BIBLE ADDITION RENDERER (1-2-5-05 & 3-1-1-03/04/05)
// ============================================================================
function renderAddBibleScene(
  spec: AddLessonSpec,
  step: number,
  p: number,
  isChampion: boolean,
  blinkOn: boolean
) {
  const numCols = spec.cols.length;
  const onesIdx = numCols - 1;
  const tensIdx = numCols - 2;
  const onesX = spec.cols[onesIdx].x;
  const tensX = spec.cols[tensIdx].x;
  const hundredsX = numCols >= 3 ? spec.cols[numCols - 3].x : tensX;
  const leftSignX = spec.cols[0].x - 40;
  const sqX = onesX + 34;

  const botOnesVal = Number(spec.botDigits[onesIdx] ?? '4');
  const sqTotalYs = Array.from({ length: botOnesVal }, (_, i) => 176 + i * 10);
  const topNeed = spec.needForTen;

  let jx = 292;
  let jy = 336;
  let jrot = 0;
  let jScaleX = 0.74;
  let jArmsUp = false;
  let jPointLeft = false;
  let jCarryBlocks = false;
  let jHoldingSign = false;
  let jCarryPadlock = false;
  let jHammerAngle: number | null = null;
  let jSweat = false;
  let droppedSign: { x: number; y: number; rot: number; opacity: number } | null = null;
  let lockPos: { x: number; y: number; scale: number; rotate: number } | null = null;
  let bonkExt = 0;

  if (step === 0) {
    jy = 336 + Math.sin(p * Math.PI * 2) * 1.5;
    jHoldingSign = true;
    lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
  } else if (step === 1) {
    if (p < 0.1) {
      const t = easeOutCubic(p / 0.1);
      jrot = lerp(4, -6, Math.sin(t * Math.PI));
      droppedSign = {
        x: lerp(276, 180, t),
        y: lerp(344, 384, t) - Math.sin(t * Math.PI) * 18,
        rot: lerp(-10, -76, t),
        opacity: 1,
      };
      lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
    } else if (p < 0.24) {
      const t = easeInOutCubic((p - 0.1) / 0.14);
      const hopT = clamp01(t / 0.52);
      jx = lerp(292, 232, hopT);
      jy = 336 - Math.sin(hopT * Math.PI) * 15;
      droppedSign = { x: 180, y: 384, rot: -76, opacity: 1 };
      if (t < 0.52) {
        lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
      } else {
        const scoopT = (t - 0.52) / 0.48;
        jCarryPadlock = true;
        lockPos = { x: lerp(232, jx - 14, scoopT), y: lerp(382, jy + 4, scoopT), scale: 0.96, rotate: lerp(12, 0, scoopT) };
      }
    } else if (p < 0.56) {
      droppedSign = { x: 180, y: 384, rot: -76, opacity: clamp01(1 - (p - 0.28) / 0.14) };
      if (p < 0.45) {
        const t = easeOutCubic((p - 0.24) / 0.21);
        jx = lerp(232, onesX - 36, t);
        jy = lerp(336, 154, t) - Math.sin(t * Math.PI) * 18;
        jCarryPadlock = true;
        lockPos = { x: lerp(jx + 10, onesX + 18, clamp01(t * 1.2)), y: lerp(jy + 2, 134, clamp01(t * 1.2)), scale: 1, rotate: 0 };
      } else {
        const t = easeInOutCubic((p - 0.45) / 0.11);
        jx = lerp(onesX - 36, 114, t);
        jy = lerp(154, 338, t);
        lockPos = { x: onesX + 18, y: 134, scale: 1 + Math.sin(t * Math.PI) * 0.22, rotate: 0 };
      }
    } else {
      jx = 114;
      jy = 338;
      jArmsUp = p >= 0.86;
      lockPos = { x: onesX + 18, y: 134, scale: 1, rotate: 0 };
    }
  } else if (step === 2) {
    lockPos = p < 0.86 ? { x: onesX + 18, y: 134, scale: 0.94, rotate: 0 } : null;
    if (p < 0.36) {
      jx = 114;
      jy = 334;
      jPointLeft = p >= 0.12;
    } else if (p < 0.72) {
      const t = easeOutCubic((p - 0.36) / 0.36);
      jx = lerp(114, 294, t);
      jy = lerp(334, 160, t) - Math.sin(t * Math.PI) * 18;
      jCarryBlocks = true;
    } else if (p < 0.88) {
      jx = 294;
      jy = 160;
      jArmsUp = true;
    } else {
      const t = easeInOutCubic((p - 0.88) / 0.12);
      jx = lerp(294, 292, t);
      jy = lerp(160, 336, t);
      jArmsUp = true;
    }
  } else if (step === 3) {
    if (p < 0.34) {
      jx = 292;
      jy = 336;
    } else if (p < 0.48) {
      jx = 292;
      jy = 336;
      jSweat = true;
      jScaleX = -0.74;
      jHammerAngle = -20;
      if (spec.trapText && p >= 0.38) {
        const bt = (p - 0.38) / 0.1;
        bonkExt = bt < 0.5 ? bt * 2 : 1 - (bt - 0.5) * 2;
      }
    } else if (p < 0.62) {
      const t = easeOutCubic((p - 0.48) / 0.14);
      jx = lerp(292, tensX + 52, t);
      jy = lerp(336, 224, t) - Math.sin(t * Math.PI) * 16;
      jScaleX = -0.74;
      jHammerAngle = lerp(-20, -56, t);
    } else if (p < 0.78) {
      const t = (p - 0.62) / 0.16;
      jx = tensX + 52;
      jy = 224;
      jScaleX = -0.74;
      jHammerAngle = t < 0.35 ? lerp(-56, 62, t / 0.35) : lerp(62, 18, (t - 0.35) / 0.65);
    } else {
      const t = easeInOutCubic((p - 0.78) / 0.22);
      jx = lerp(tensX + 52, 292, t);
      jy = lerp(224, 336, t);
      jScaleX = t < 0.5 ? -0.74 : 0.74;
      jArmsUp = t > 0.55;
    }
  } else {
    const jumpLoop = Math.sin(p * Math.PI * 3);
    jy = 334 - Math.abs(jumpLoop) * 14;
    jArmsUp = true;
  }

  const cardStandT = step === 2 ? easeOutCubic(clamp01((p - 0.1) / 0.16)) : 0;
  const showBlocks = (step === 1 && p >= 0.76) || step === 2 || (step === 3 && p < 0.16);
  const blocksRevealT = step === 1 ? clamp01((p - 0.76) / 0.2) : 1;
  const climbT = step === 2 ? easeInOutCubic(clamp01((p - 0.46) / 0.26)) : step >= 3 ? 1 : 0;
  const loopDrawT = step === 2 ? clamp01((p - 0.7) / 0.16) : step === 3 && p < 0.16 ? 1 : 0;
  const showMergedTen = (step === 2 && p >= 0.85) || (step === 3 && p < 0.36);

  const onesSettled = (step === 3 && p >= 0.16) || step === 4;
  const showWrongTrap = Boolean(spec.trapText) && step === 3 && p >= 0.24 && p < 0.56;
  const wrongFlyT = step === 3 && p >= 0.44 ? easeOutCubic((p - 0.44) / 0.12) : 0;
  const carry1Visible =
    (numCols >= 3 || Boolean(spec.showCarryOnTens)) && ((step === 3 && p >= 0.66) || step === 4);
  const carry2Visible =
    spec.hasMultiCarry && numCols >= 3 && ((step === 3 && p >= 0.82) || step === 4);
  const tensSettled = (step === 3 && p >= 0.74) || step === 4;
  const restSettled = (step === 3 && p >= 0.86) || step === 4;

  return (
    <g>
      {step <= 2 && renderPartnerCardProp(cardStandT, step === 2 && p >= 0.2 ? spec.partnerHighlight : null, blinkOn)}

      {droppedSign && droppedSign.opacity > 0.02 && (
        <g opacity={droppedSign.opacity}>
          {renderSignboard(droppedSign.x, droppedSign.y, droppedSign.rot, 0.74, '큰 수는 고정!')}
        </g>
      )}

      {loopDrawT > 0 && (
        <ellipse
          cx={onesX + 16}
          cy="151"
          rx="27"
          ry="29"
          fill={loopDrawT >= 0.95 ? 'rgba(16, 185, 129, 0.14)' : 'none'}
          stroke="#EF4444"
          strokeWidth="2.8"
          strokeDasharray={180}
          strokeDashoffset={180 * (1 - loopDrawT)}
          strokeLinecap="round"
        />
      )}

      {/* Carry 1 Badges */}
      {carry1Visible && (
        <g transform={`translate(${tensX}, 122)`}>
          <circle cx="0" cy="0" r="11" fill="#FEF08A" stroke="#EA580C" strokeWidth="2.2" />
          <text x="0" y="4.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="14.5" fill="#DC2626">1</text>
        </g>
      )}
      {carry2Visible && (
        <g transform={`translate(${hundredsX}, 122)`}>
          <circle cx="0" cy="0" r="11" fill="#FEF08A" stroke="#EA580C" strokeWidth="2.2" />
          <text x="0" y="4.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="14.5" fill="#DC2626">1</text>
        </g>
      )}

      {/* Top Digits */}
      {spec.cols.map((col, idx) => {
        const d = spec.topDigits[idx];
        if (!d) return null;
        return (
          <text
            key={`top-${col.label}`}
            x={col.x}
            y="166"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="40"
            fill={isChampion ? '#FFFFFF' : INK}
            stroke={isChampion ? INK : '#FFFFFF'}
            strokeWidth="5.5"
            paintOrder="stroke"
          >
            {d}
          </text>
        );
      })}

      {/* Plus Operator */}
      <text x={leftSignX} y="220" textAnchor="middle" className="font-mono-num font-bold" fontSize="28" fill={isChampion ? '#CBD5E1' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">
        +
      </text>

      {/* Bottom Digits */}
      {spec.cols.map((col, idx) => {
        const d = spec.botDigits[idx];
        if (!d) return null;
        return (
          <text
            key={`bot-${col.label}`}
            x={col.x}
            y="222"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="40"
            fill={isChampion ? '#93C5FD' : BLUE_1F}
            stroke={isChampion ? INK : '#FFFFFF'}
            strokeWidth="5.5"
            paintOrder="stroke"
          >
            {d}
          </text>
        );
      })}

      {/* Unit Squares Beside Bottom Ones Digit */}
      {showBlocks &&
        sqTotalYs.map((startY, idx) => {
          const itemT = step === 1 ? easeOutCubic(clamp01((blocksRevealT - idx * 0.08) / 0.5)) : 1;
          const isClimb = idx < topNeed;
          const targetY = isClimb ? 136 + idx * 9.5 : startY;
          const curX = isClimb ? sqX + Math.sin(climbT * Math.PI) * 10 : sqX;
          const curY = isClimb ? lerp(startY, targetY, climbT) : startY;
          const inGroup = isClimb && step === 2 && p >= 0.72;
          return (
            <g key={idx} transform={`translate(${curX}, ${curY}) scale(${0.5 + itemT * 0.5})`} opacity={itemT}>
              <rect x="-4.4" y="-4.4" width="8.8" height="8.8" rx="1.8" fill={inGroup ? '#D1FAE5' : '#DBEAFE'} stroke={inGroup ? EMERALD : BLUE_1F} strokeWidth="1.6" />
            </g>
          );
        })}

      {/* Merged 10 Pill */}
      {showMergedTen && (
        <g transform={`translate(${onesX + 16}, 112)`}>
          <rect x="-20" y="-13" width="40" height="24" rx="11" fill="#FEF08A" stroke="#D97706" strokeWidth="2.2" />
          <text x="0" y="5" textAnchor="middle" className="font-mono-num font-bold" fontSize="16" fill="#B45309">10</text>
        </g>
      )}

      {/* Horizontal Bar */}
      <line x1={leftSignX - 10} y1="236" x2={onesX + 34} y2="236" stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6.5" strokeLinecap="round" />
      <line x1={leftSignX - 10} y1="236" x2={onesX + 34} y2="236" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="3.5" strokeLinecap="round" />

      {/* Wrong Trap Overlay */}
      {showWrongTrap && (
        <g transform={`translate(${tensX - wrongFlyT * 90}, ${288 - wrongFlyT * 85}) rotate(${-wrongFlyT * 36})`} opacity={1 - wrongFlyT}>
          <rect x="-56" y="-36" width="112" height="44" rx="8" fill={blinkOn ? 'rgba(239,68,68,0.22)' : 'rgba(239,68,68,0.08)'} stroke="#EF4444" strokeWidth="2.4" strokeDasharray="4 3" />
          <text x="0" y="-4" textAnchor="middle" className="font-mono-num font-bold" fontSize="34" fill="#DC2626" stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">
            {spec.trapText}
          </text>
        </g>
      )}

      {/* Hammer Impact Star */}
      {step === 3 && p >= 0.62 && p < 0.74 && (
        <g transform={`translate(${tensX + 8}, 250)`}>
          <polygon points="0,-18 6,-6 20,-10 9,1 19,11 5,7 0,19 -6,7 -20,11 -9,1 -19,-10 -6,-6" fill="#FEF08A" stroke="#EF4444" strokeWidth="2.2" />
        </g>
      )}

      {/* Settled Answer Digits */}
      {spec.cols.map((col, idx) => {
        const d = spec.ansDigits[idx];
        const isOnes = idx === onesIdx;
        const isTens = idx === tensIdx;
        const show = isOnes ? onesSettled : isTens ? tensSettled : restSettled;
        if (!show || !d) return null;
        return (
          <text
            key={`ans-${col.label}`}
            x={col.x}
            y="288"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="42"
            fill={isChampion ? GOLD_SUM : idx === 0 && spec.hasThousandsSpill ? '#DC2626' : EMERALD}
            stroke={isChampion ? INK : '#FFFFFF'}
            strokeWidth="5.5"
            paintOrder="stroke"
          >
            {d}
          </text>
        );
      })}

      {bonkExt > 0.02 && (
        <g>
          <path d={`M ${jx - 10} ${jy + 12} Q ${lerp(jx - 10, tensX + 10, bonkExt)} ${jy - 24} ${lerp(jx - 10, tensX, bonkExt)} ${lerp(jy + 12, 268, bonkExt)}`} fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx={lerp(jx - 10, tensX, bonkExt)} cy={lerp(jy + 12, 268, bonkExt)} r="7" fill="#FDE047" stroke={INK} strokeWidth="2.2" />
        </g>
      )}

      {isChampion && (
        <g>
          {[{ x: 68, y: 158 }, { x: 102, y: 242 }, { x: 298, y: 146 }, { x: 262, y: 262 }].map((sp, i) => (
            <polygon key={i} transform={`translate(${sp.x}, ${sp.y})`} points="0,-10 2.5,-2.5 10,0 2.5,2.5 0,10 -2.5,2.5 -10,0 -2.5,-2.5" fill={GOLD_SUM} />
          ))}
        </g>
      )}

      {renderJman({
        x: jx,
        y: jy,
        rotate: jrot,
        scaleX: jScaleX,
        scaleY: 0.74,
        isChampion,
        armsUp: jArmsUp,
        pointLeftPose: jPointLeft,
        carryBlocksPose: jCarryBlocks,
        holdingSignPose: jHoldingSign,
        signLabel: '큰 수는 고정!',
        carryPadlockPose: jCarryPadlock,
        hammerAngle: jHammerAngle,
        sweat: jSweat,
      })}
      {lockPos && renderGoldenPadlock(lockPos.x, lockPos.y, lockPos.scale, lockPos.rotate)}
    </g>
  );
}

// ============================================================================
// 1-2-6-09 BIBLE SUBTRACTION RENDERER (1-2-5-08/09 & 3-1-1-08/09/10)
// ============================================================================
function renderSubBibleScene(
  spec: SubLessonSpec,
  step: number,
  p: number,
  isChampion: boolean,
  blinkOn: boolean
) {
  const numCols = spec.cols.length;
  const onesIdx = numCols - 1;
  const tensIdx = numCols - 2;
  const hundredsIdx = numCols >= 3 ? numCols - 3 : 0;

  const onesX = spec.cols[onesIdx].x;
  const tensX = spec.cols[tensIdx].x;
  const hundredsX = spec.cols[hundredsIdx].x;
  const minusX = spec.cols[0].x - 42;

  const TOP_Y = 168;
  const BOT_Y = 224;
  const BAR_Y = 238;
  const ANS_Y = 288;
  const TEN_Y = 114;

  let jx = 288;
  let jy = 336;
  let jrot = 0;
  let jArmsUp = false;
  let jHoldingSign = false;
  let jPunchProgress: number | null = null;
  let jSweat = false;
  let bonkExt = 0;
  let droppedSign: { x: number; y: number; rot: number; opacity: number } | null = null;

  if (step === 0) {
    jy = 336 + Math.sin(p * Math.PI * 2) * 1.5;
  } else if (step === 1) {
    if (p < 0.24) {
      jSweat = p >= 0.08;
    } else if (p < 0.62) {
      jSweat = p < 0.44;
      if (p < 0.42) bonkExt = easeOutCubic(clamp01((p - 0.28) / 0.14));
      else if (p < 0.58) bonkExt = 1 - easeInOutCubic(clamp01((p - 0.44) / 0.14));
      jArmsUp = p >= 0.58;
    } else {
      const liftT = clamp01((p - 0.62) / 0.14);
      jy = 336 - Math.sin(liftT * Math.PI) * 10;
      jHoldingSign = true;
    }
  } else if (step === 2) {
    const punchTargetX = tensX - 44;
    if (p < 0.1) {
      const t = easeOutCubic(p / 0.1);
      droppedSign = {
        x: lerp(272, 180, t),
        y: lerp(344, 384, t) - Math.sin(t * Math.PI) * 18,
        rot: lerp(-10, -76, t),
        opacity: 1,
      };
    } else if (p < 0.26) {
      const t = easeOutCubic((p - 0.1) / 0.16);
      jx = lerp(288, punchTargetX, t);
      jy = lerp(336, 150, t) - Math.sin(t * Math.PI) * 18;
      jPunchProgress = 0;
      droppedSign = { x: 180, y: 384, rot: -76, opacity: clamp01(1 - (p - 0.14) / 0.12) };
    } else if (p < 0.48) {
      const t = (p - 0.26) / 0.22;
      jx = punchTargetX;
      jy = 150;
      jrot = t < 0.4 ? lerp(-8, 12, t / 0.4) : lerp(12, 0, (t - 0.4) / 0.6);
      jPunchProgress = t < 0.4 ? easeOutCubic(t / 0.4) : 1 - easeInOutCubic((t - 0.4) / 0.6);
    } else if (p < 0.78) {
      const t = easeInOutCubic((p - 0.48) / 0.3);
      jx = lerp(punchTargetX, 288, t);
      jy = lerp(150, 336, t);
      jArmsUp = t >= 0.65;
    } else {
      jArmsUp = true;
    }
  } else if (step === 4) {
    if (p < 0.78) {
      jArmsUp = p >= 0.28;
    } else {
      const jumpLoop = Math.sin(((p - 0.78) / 0.22) * Math.PI * 2);
      jy = 334 - Math.abs(jumpLoop) * 14;
      jArmsUp = true;
    }
  }

  const showWrongTrap = step === 1 && p >= 0.06 && p < 0.58;
  const wrongFlyT = step === 1 && p >= 0.4 ? clamp01((p - 0.4) / 0.18) : 0;
  const showBonkStar = step === 1 && p >= 0.38 && p < 0.49;

  const showTensHitStar = step === 2 && p >= 0.3 && p < 0.44;
  const tensSlashed = (step === 2 && p >= 0.34) || step >= 3;
  const showSecondPunch = (spec.hasSecondBorrow || spec.isZeroChainTrap) && ((step === 2 && p >= 0.6) || step >= 3);
  const showBorrowTen = (step === 2 && p >= 0.48) || step >= 3;
  const borrowSlideT = step === 2 ? easeInOutCubic(clamp01((p - 0.48) / 0.24)) : 1;
  const tenCurX = lerp(tensX, onesX, borrowSlideT);
  const tenCurY = lerp(126, TEN_Y, borrowSlideT) - Math.sin(borrowSlideT * Math.PI) * 14;

  const blueArrowDrawT = step === 3 ? clamp01((p - 0.04) / 0.24) : step === 4 ? 1 : 0;
  const showBlueMinusBadge = (step === 3 && p >= 0.2) || step === 4;
  const showResultRed = (step === 3 && p >= 0.34) || step === 4;
  const resultRedPopT = step === 3 ? easeOutCubic(clamp01((p - 0.34) / 0.12)) : 1;
  const redArrowDrawT = step === 3 ? clamp01((p - 0.6) / 0.24) : step === 4 ? 1 : 0;
  const showRedPlusBadge = (step === 3 && p >= 0.76) || step === 4;

  const blinkAddGroup = step === 4 && p < 0.44;
  const groupPulseScale = blinkAddGroup ? (blinkOn ? 1.15 : 1.0) : 1;
  const onesSettled = step === 4 && p >= 0.26;
  const restSettled = step === 4 && p >= 0.58;

  const sX = jx - 10;
  const sY = jy + 14;
  const bonkEndX = lerp(sX, onesX + 10, bonkExt);
  const bonkEndY = lerp(sY, ANS_Y - 14, bonkExt);
  const bonkCpx = lerp(sX, 250, bonkExt);
  const bonkCpy = lerp(sY, 290, bonkExt);

  const origTens = Number(spec.topDigits[tensIdx] ?? '1');
  const origHundreds = numCols >= 3 ? Number(spec.topDigits[hundredsIdx] ?? '5') : 0;

  return (
    <g>
      {droppedSign && droppedSign.opacity > 0.02 && (
        <g opacity={droppedSign.opacity}>
          {renderSignboard(droppedSign.x, droppedSign.y, droppedSign.rot, 0.78, spec.signLabel)}
        </g>
      )}

      {/* Top Hundreds Digit (when 3-digit) */}
      {numCols >= 3 && (
        <g>
          <text
            x={hundredsX}
            y={TOP_Y}
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="40"
            fill={showSecondPunch ? '#94A3B8' : isChampion ? '#FFFFFF' : INK}
            stroke={isChampion ? INK : '#FFFFFF'}
            strokeWidth="5.5"
            paintOrder="stroke"
          >
            {spec.topDigits[hundredsIdx]}
          </text>
          {showSecondPunch && (
            <>
              <line x1={hundredsX - 14} y1={TOP_Y - 4} x2={hundredsX + 14} y2={TOP_Y - 28} stroke="#EF4444" strokeWidth="3.4" strokeLinecap="round" />
              <text x={hundredsX} y="122" textAnchor="middle" className="font-mono-num font-bold" fontSize="18" fill={isChampion ? '#FCA5A5' : '#DC2626'} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="3.5" paintOrder="stroke">
                {origHundreds - 1}
              </text>
            </>
          )}
        </g>
      )}

      {/* Top Tens Digit (slashed) */}
      <text
        x={tensX}
        y={TOP_Y}
        textAnchor="middle"
        className="font-mono-num font-bold"
        fontSize="40"
        fill={tensSlashed ? '#94A3B8' : isChampion ? '#FFFFFF' : INK}
        stroke={isChampion ? INK : '#FFFFFF'}
        strokeWidth="5.5"
        paintOrder="stroke"
      >
        {spec.topDigits[tensIdx]}
      </text>
      {tensSlashed && (
        <g>
          <line x1={tensX - 14} y1={TOP_Y - 4} x2={tensX + 14} y2={TOP_Y - 28} stroke="#EF4444" strokeWidth="3.4" strokeLinecap="round" />
          {spec.isZeroChainTrap ? (
            <>
              <text x={tensX} y="124" textAnchor="middle" className="font-mono-num font-bold" fontSize="15" fill={showSecondPunch ? '#94A3B8' : '#DC2626'} stroke="#FFFFFF" strokeWidth="3" paintOrder="stroke">
                10
              </text>
              {showSecondPunch && (
                <>
                  <line x1={tensX - 10} y1="124" x2={tensX + 10} y2="112" stroke="#EF4444" strokeWidth="2.4" strokeLinecap="round" />
                  <text x={tensX} y="102" textAnchor="middle" className="font-mono-num font-bold" fontSize="18" fill={isChampion ? '#FCA5A5' : '#DC2626'} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="3.5" paintOrder="stroke">
                    9
                  </text>
                </>
              )}
            </>
          ) : (
            <>
              <text x={tensX} y="122" textAnchor="middle" className="font-mono-num font-bold" fontSize="18" fill={isChampion ? '#FCA5A5' : '#DC2626'} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="3.5" paintOrder="stroke">
                {Math.max(0, origTens - 1)}
              </text>
              {spec.hasSecondBorrow && showSecondPunch && (
                <g transform={`translate(${tensX}, 94)`}>
                  <rect x="-15" y="-10" width="30" height="19" rx="8" fill="#FEF08A" stroke="#D97706" strokeWidth="1.8" />
                  <text x="0" y="4" textAnchor="middle" className="font-mono-num font-bold" fontSize="12.5" fill="#B45309">10</text>
                </g>
              )}
            </>
          )}
        </g>
      )}

      {/* Top Ones Digit */}
      <g transform={`translate(${onesX}, ${TOP_Y}) scale(${blinkAddGroup ? groupPulseScale : 1})`}>
        {blinkAddGroup && <circle cx="0" cy="-14" r="22" fill="#FEF08A" opacity={blinkOn ? 0.85 : 0.35} />}
        <text
          x="0"
          y="0"
          textAnchor="middle"
          className="font-mono-num font-bold"
          fontSize="40"
          fill={blinkAddGroup && blinkOn ? '#D97706' : isChampion ? '#FFFFFF' : INK}
          stroke={isChampion ? INK : '#FFFFFF'}
          strokeWidth="5.5"
          paintOrder="stroke"
        >
          {spec.topDigits[onesIdx]}
        </text>
      </g>

      {/* Minus Operator */}
      <text x={minusX} y={BOT_Y - 4} textAnchor="middle" className="font-mono-num font-bold" fontSize="30" fill={isChampion ? '#CBD5E1' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">
        -
      </text>

      {/* Bottom Digits */}
      {spec.cols.map((col, idx) => {
        const d = spec.botDigits[idx];
        if (!d) return null;
        return (
          <text
            key={`bot-${col.label}`}
            x={col.x}
            y={BOT_Y}
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="40"
            fill={idx === onesIdx ? (isChampion ? '#93C5FD' : BLUE_1F) : isChampion ? '#CBD5E1' : INK}
            stroke={isChampion ? INK : '#FFFFFF'}
            strokeWidth="5.5"
            paintOrder="stroke"
          >
            {d}
          </text>
        );
      })}

      {/* Punch Burst */}
      {showTensHitStar && (
        <g transform={`translate(${tensX - 8}, 150)`}>
          <polygon points="0,-16 5,-5 17,-8 8,1 16,10 4,6 0,16 -5,6 -17,10 -8,1 -16,-8 -5,-5" fill="#FEF08A" stroke="#EF4444" strokeWidth="2.2" />
        </g>
      )}

      {/* Borrowed Yellow '10' Pill Above Ones */}
      {showBorrowTen && (
        <g transform={`translate(${tenCurX}, ${tenCurY})`}>
          <rect x="-19" y="-13" width="38" height="24" rx="11" fill={isChampion ? '#1E293B' : '#FEF08A'} stroke={isChampion ? GOLD_SUM : '#D97706'} strokeWidth="2.2" />
          <text x="0" y="4.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="15.5" fill={isChampion ? GOLD_SUM : '#B45309'}>10</text>
        </g>
      )}

      {/* Blue Downward Parabolic Arrow (10 -> botOnes) with '-' badge */}
      {blueArrowDrawT > 0 && (
        <g>
          <path
            d={`M ${onesX + 24} 108 C ${onesX + 132} 114, ${onesX + 132} 210, ${onesX + 24} 214`}
            fill="none"
            stroke={isChampion ? '#93C5FD' : BLUE_1F}
            strokeWidth="3.2"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray={blueArrowDrawT < 1 ? 100 : undefined}
            strokeDashoffset={blueArrowDrawT < 1 ? 100 * (1 - blueArrowDrawT) : undefined}
          />
          {blueArrowDrawT >= 0.92 && (
            <polygon points={`${onesX + 17},214 ${onesX + 29},208 ${onesX + 28},220`} fill={isChampion ? '#93C5FD' : BLUE_1F} />
          )}
        </g>
      )}
      {showBlueMinusBadge && (
        <g transform={`translate(${onesX + 105}, 152)`}>
          <circle cx="0" cy="0" r="11.5" fill={isChampion ? '#1E3A8A' : '#DBEAFE'} stroke={isChampion ? '#93C5FD' : BLUE_1F} strokeWidth="2.2" />
          <text x="0" y="5.5" textAnchor="middle" className="font-mono-num font-bold" fontSize="18" fill={isChampion ? '#FFFFFF' : '#1D4ED8'}>-</text>
        </g>
      )}

      {/* Red Intermediate Digit */}
      {showResultRed && (
        <g transform={`translate(${onesX + 64}, 198) scale(${(0.6 + resultRedPopT * 0.4) * (blinkAddGroup ? groupPulseScale : 1)})`}>
          {blinkAddGroup && <circle cx="0" cy="-8" r="18" fill="#FEF08A" opacity={blinkOn ? 0.85 : 0.35} />}
          <text
            x="0"
            y="0"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="24"
            fill={blinkAddGroup && blinkOn ? '#D97706' : isChampion ? '#FCA5A5' : '#DC2626'}
            stroke={isChampion ? INK : '#FFFFFF'}
            strokeWidth="4.5"
            paintOrder="stroke"
          >
            {spec.midRedOnes}
          </text>
        </g>
      )}

      {/* Red Upward Parabolic Arrow (midRed -> topOnes) with '+' badge */}
      {redArrowDrawT > 0 && (
        <g>
          <path
            d={`M ${onesX + 62} 176 Q ${onesX + 54} 142 ${onesX + 24} 156`}
            fill="none"
            stroke={isChampion ? '#FCA5A5' : '#DC2626'}
            strokeWidth="3"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray={redArrowDrawT < 1 ? 100 : undefined}
            strokeDashoffset={redArrowDrawT < 1 ? 100 * (1 - redArrowDrawT) : undefined}
          />
          {redArrowDrawT >= 0.9 && (
            <polygon points={`${onesX + 17},158 ${onesX + 26},149 ${onesX + 29},161`} fill={isChampion ? '#FCA5A5' : '#DC2626'} />
          )}
        </g>
      )}
      {showRedPlusBadge && (
        <g transform={`translate(${onesX + 50}, 145) scale(${blinkAddGroup ? groupPulseScale : 1})`}>
          {blinkAddGroup && <circle cx="0" cy="0" r="15" fill="#FEF08A" opacity={blinkOn ? 0.85 : 0.35} />}
          <circle cx="0" cy="0" r="10.5" fill={blinkAddGroup && blinkOn ? '#FEF08A' : isChampion ? '#7F1D1D' : '#FEE2E2'} stroke={blinkAddGroup && blinkOn ? '#D97706' : isChampion ? '#FCA5A5' : '#DC2626'} strokeWidth="2.2" />
          <text x="0" y="5" textAnchor="middle" className="font-mono-num font-bold" fontSize="16" fill={blinkAddGroup && blinkOn ? '#B45309' : isChampion ? '#FFFFFF' : '#DC2626'}>+</text>
        </g>
      )}

      {/* Horizontal Subtraction Bar */}
      <line x1={minusX - 12} y1={BAR_Y} x2={onesX + 36} y2={BAR_Y} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6.5" strokeLinecap="round" />
      <line x1={minusX - 12} y1={BAR_Y} x2={onesX + 36} y2={BAR_Y} stroke={isChampion ? GOLD_SUM : INK} strokeWidth="3.5" strokeLinecap="round" />

      {/* Deliberate Trap Wrong Answer Knocked Flying Away */}
      {showWrongTrap && (
        <g transform={`translate(${-easeInOutCubic(wrongFlyT) * 240}, ${-Math.sin(wrongFlyT * Math.PI) * 85 - wrongFlyT * 40}) rotate(${-wrongFlyT * 420})`} opacity={1 - wrongFlyT}>
          <rect x={spec.cols[0].x - 24} y={ANS_Y - 38} width={onesX - spec.cols[0].x + 48} height="44" rx="8" fill={blinkOn ? 'rgba(239,68,68,0.22)' : 'rgba(239,68,68,0.08)'} stroke="#EF4444" strokeWidth="2.4" strokeDasharray="4 3" />
          {spec.wrongTrapDigits.map((wd) => (
            <text
              key={`wrong-${wd.colIdx}`}
              x={spec.cols[wd.colIdx].x}
              y={ANS_Y}
              textAnchor="middle"
              className="font-mono-num font-bold"
              fontSize="42"
              fill="#DC2626"
              stroke="#FFFFFF"
              strokeWidth="5.5"
              paintOrder="stroke"
            >
              {wd.text}
            </text>
          ))}
        </g>
      )}

      {showBonkStar && (
        <g transform={`translate(${onesX + 4}, ${ANS_Y - 14})`}>
          <polygon points="0,-18 6,-6 19,-9 9,1 18,11 5,7 0,18 -6,7 -19,11 -9,1 -18,-9 -6,-6" fill="#FEF08A" stroke="#EF4444" strokeWidth="2.2" />
        </g>
      )}

      {/* Settled Final Answer Digits */}
      {spec.cols.map((col, idx) => {
        const d = spec.ansDigits[idx];
        const show = idx === onesIdx ? onesSettled : restSettled;
        if (!show || !d) return null;
        return (
          <text
            key={`ans-${col.label}`}
            x={col.x}
            y={ANS_Y}
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="42"
            fill={isChampion ? GOLD_SUM : EMERALD}
            stroke={isChampion ? INK : '#FFFFFF'}
            strokeWidth="5.5"
            paintOrder="stroke"
          >
            {d}
          </text>
        );
      })}

      {/* Stretchy 꿀밤 Fist */}
      {step === 1 && bonkExt > 0.02 && (
        <g>
          <path d={`M ${sX} ${sY} Q ${bonkCpx} ${bonkCpy} ${bonkEndX} ${bonkEndY}`} fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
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

      {renderJman({
        x: jx,
        y: jy,
        rotate: jrot,
        scaleX: 0.74,
        scaleY: 0.74,
        isChampion,
        armsUp: jArmsUp,
        holdingSignPose: jHoldingSign,
        signLabel: spec.signLabel,
        punchProgress: jPunchProgress,
        sweat: jSweat,
        hideLeftArm: step === 1 && bonkExt > 0.02,
      })}
    </g>
  );
}
