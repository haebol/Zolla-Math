import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Gauge, Play, Volume2, VolumeX } from 'lucide-react';
import { cartoonAudio } from '../utils/cartoonAudioEngine';
import { ShortsCompactControlBar } from './ShortsCompactControlBar';

export type AddSubLessonId =
  | 'add1_23plus4_align'
  | 'add1_32plus45_vert'
  | 'add1_8plus5_horiz'
  | 'add1_7plus4_carry'
  | 'add2_27plus5_carry'
  | 'sub1_13minus5_horiz'
  | 'sub1_13minus5_borrow'
  | 'sub2_23minus7_borrow'
  | 'sub1_47minus3_align'
  | 'sub1_69minus24_vert'
  | 'sub1_46minus42_zero';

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
const SQ5_YS = [180, 191, 202, 213, 224] as const;
const SQ2_TOP_YS = [142, 158] as const;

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

  const isAlignAddLesson = lessonId === 'add1_23plus4_align';
  const isVertTwoAddLesson = lessonId === 'add1_32plus45_vert';
  const isCarryForgetLesson = lessonId === 'add2_27plus5_carry';
  const isHorizLesson = lessonId === 'add1_8plus5_horiz';
  const isHorizSubLesson = lessonId === 'sub1_13minus5_horiz';
  const isBorrowLesson = lessonId === 'sub1_13minus5_borrow';
  const isBorrow2Lesson = lessonId === 'sub2_23minus7_borrow';
  const isAlignSubLesson = lessonId === 'sub1_47minus3_align';
  const isVertTwoSubLesson = lessonId === 'sub1_69minus24_vert';
  const isZeroRemainSubLesson = lessonId === 'sub1_46minus42_zero';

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
        : isHorizSubLesson
        ? [
            {
              step: 0,
              shortTitle: '문제 대기',
              tipBar: '0단계 · 13 - 5',
            },
            {
              step: 1,
              shortTitle: '꿀밤 · 3 일치 ㅅ 가르기',
              tipBar: '1단계 · 거꾸로 빼면 꿀밤! 13의 3에 맞춰 5를 3·2로 가르기',
            },
            {
              step: 2,
              shortTitle: '3 들고 가 13 - 3 = 10',
              tipBar: '2단계 · 제이맨이 3을 옮겨 13 - 3 = 10!',
            },
            {
              step: 3,
              shortTitle: '2 들고 가 10 - 2 = 8',
              tipBar: '3단계 · 제이맨이 2를 옮겨 10 - 2 = 8!',
            },
            {
              step: 4,
              shortTitle: '8 옮겨 13 - 5 = 8 완성',
              tipBar: '4단계 · 제이맨이 8을 답 칸으로 옮겨 완성!',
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
              shortTitle: '5-3=2 꿀밤 · 10 빌려 팻말',
              tipBar: '1단계 · 아래서 빼면 꿀밤! 못 빼면 10 빌려!',
            },
            {
              step: 2,
              shortTitle: '뿅망치 · 10 빌려오기',
              tipBar: '2단계 · 십의 자리 1에서 10 빌려오기',
            },
            {
              step: 3,
              shortTitle: '10 - 5 = 5, 5 + 3',
              tipBar: '3단계 · 파랑 ↓ 10-5=5, 빨강 ↑ +3',
            },
            {
              step: 4,
              shortTitle: '5 + 3 = 8 완성',
              tipBar: '4단계 · 5와 3 더해 8 완성!',
            },
          ]
        : isBorrow2Lesson
        ? [
            {
              step: 0,
              shortTitle: '문제 대기',
              tipBar: '0단계 · 23 - 7',
            },
            {
              step: 1,
              shortTitle: '7-3=4 꿀밤 · 10 빌려 팻말',
              tipBar: '1단계 · 아래서 빼면 꿀밤! 못 빼면 10 빌려!',
            },
            {
              step: 2,
              shortTitle: '받아내림 펀치 2→1',
              tipBar: '2단계 · 십의 자리 2에 펀치! 1 남고 10 빌려오기',
            },
            {
              step: 3,
              shortTitle: '10 - 7 = 3, 3 + 3',
              tipBar: '3단계 · 파랑 ↓ 10-7=3, 빨강 ↑ +3',
            },
            {
              step: 4,
              shortTitle: '6과 1 내려 16 완성',
              tipBar: '4단계 · 일의 자리 6과 십의 자리 1로 16 완성!',
            },
          ]
        : isAlignAddLesson
        ? [
            {
              step: 0,
              shortTitle: '문제 대기',
              tipBar: '0단계 · 23 + 4',
            },
            {
              step: 1,
              shortTitle: '자리 맞춤 함정 63 ❌ 꿀밤!',
              tipBar: '1단계 · 4를 2 아래 쓰면 63 ❌! 경광등+꿀밤!',
            },
            {
              step: 2,
              shortTitle: '3 자물쇠 · 4 오른쪽 이동',
              tipBar: '2단계 · 일의 자리 3 고정하고 4를 오른쪽 끝 맞춤!',
            },
            {
              step: 3,
              shortTitle: '3+4=7 · 2 내려 27',
              tipBar: '3단계 · 일의 자리 3+4=7, 십의 자리 2 → 27!',
            },
            {
              step: 4,
              shortTitle: '27 완성',
              tipBar: '4단계 · 23 + 4 = 27 완성!',
            },
          ]
        : isVertTwoAddLesson
        ? [
            {
              step: 0,
              shortTitle: '문제 대기',
              tipBar: '0단계 · 32 + 45',
            },
            {
              step: 1,
              shortTitle: '일의 자리 자물쇠 · 블록 소환',
              tipBar: '1단계 · 일의 자리부터! 2와 5를 블록으로 확인!',
            },
            {
              step: 2,
              shortTitle: '일의 자리 2 + 5 = 7',
              tipBar: '2단계 · 일의 자리 2 + 5 = 7 합체!',
            },
            {
              step: 3,
              shortTitle: '십의 자리 3 + 4 = 7 → 77',
              tipBar: '3단계 · 십의 자리 3 + 4 = 7 내려 77!',
            },
            {
              step: 4,
              shortTitle: '77 완성',
              tipBar: '4단계 · 32 + 45 = 77 완성!',
            },
          ]
        : isAlignSubLesson
        ? [
            {
              step: 0,
              shortTitle: '문제 대기',
              tipBar: '0단계 · 47 - 3',
            },
            {
              step: 1,
              shortTitle: '자리 맞춤 함정 17 ❌ 꿀밤!',
              tipBar: '1단계 · 3을 4 아래 쓰면 17 ❌! 경광등+꿀밤!',
            },
            {
              step: 2,
              shortTitle: '7 자물쇠 · 3 오른쪽 이동',
              tipBar: '2단계 · 일의 자리 7 고정하고 3을 오른쪽 끝 맞춤!',
            },
            {
              step: 3,
              shortTitle: '7 - 3 = 4 · 4 내려 44',
              tipBar: '3단계 · 일의 자리 7-3=4, 십의 자리 4 → 44!',
            },
            {
              step: 4,
              shortTitle: '44 완성',
              tipBar: '4단계 · 47 - 3 = 44 완성!',
            },
          ]
        : isVertTwoSubLesson
        ? [
            {
              step: 0,
              shortTitle: '문제 대기',
              tipBar: '0단계 · 69 - 24',
            },
            {
              step: 1,
              shortTitle: '앞자리 먼저 ❌ 꿀밤 · 팻말',
              tipBar: '1단계 · 십의 자리부터 빼면 꿀밤! 일의 자리부터!',
            },
            {
              step: 2,
              shortTitle: '7→9 자물쇠 · 9 - 4 = 5',
              tipBar: '2단계 · 일의 자리 자물쇠 고정! 9 - 4 = 5 완성!',
            },
            {
              step: 3,
              shortTitle: '십의 자리 6 - 2 = 4 → 45',
              tipBar: '3단계 · 십의 자리 6 - 2 = 4 내려 45 완성!',
            },
            {
              step: 4,
              shortTitle: '45 완성',
              tipBar: '4단계 · 69 - 24 = 45 완성!',
            },
          ]
        : isZeroRemainSubLesson
        ? [
            {
              step: 0,
              shortTitle: '문제 대기',
              tipBar: '0단계 · 46 - 42',
            },
            {
              step: 1,
              shortTitle: '04 ❌ 꿀밤 · 앞자리 0 지워!',
              tipBar: '1단계 · 맨 앞 0 써서 04 ❌! 경광등+꿀밤!',
            },
            {
              step: 2,
              shortTitle: '앞자리 0 투명 삭제 · 일 자물쇠',
              tipBar: '2단계 · 4-4=0은 투명인간! 일의 자리 6-2=4 고정!',
            },
            {
              step: 3,
              shortTitle: '깔끔한 정답 4 완성!',
              tipBar: '3단계 · 04가 아니라 그냥 4! (46 - 40 = 6)',
            },
            {
              step: 4,
              shortTitle: '4 완성',
              tipBar: '4단계 · 46 - 42 = 4 완성!',
            },
          ]
        : isCarryForgetLesson
        ? [
            {
              step: 0,
              shortTitle: '문제 대기',
              tipBar: '0단계 · 27 + 5',
            },
            {
              step: 1,
              shortTitle: '7 자물쇠 · 5 블록화',
              tipBar: '1단계 · 큰 수 7 고정하고 5를 낱개 블록으로!',
            },
            {
              step: 2,
              shortTitle: '짝꿍수 3↔7 · 10 묶기',
              tipBar: '2단계 · 7 + 3 = 10 만들고 남은 2는 일의 자리!',
            },
            {
              step: 3,
              shortTitle: '10→올림 1 · 22 ❌ 꿀밤!',
              tipBar: '3단계 · 망치로 올림 1 변신! 1 까먹고 22 쓰면 꿀밤!',
            },
            {
              step: 4,
              shortTitle: '1 + 2 = 3 → 32 완성',
              tipBar: '4단계 · 올림 1 꼭 데려와 1+2=3 → 32 완성!',
            },
          ]
        : [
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
              shortTitle: '짝꿍수 · 2블록 합체',
              tipBar: '2단계 · 10 짝꿍수',
            },
            {
              step: 3,
              shortTitle: '10묶음 변신',
              tipBar: '3단계 · 10을 1묶음으로',
            },
            {
              step: 4,
              shortTitle: '13 완성',
              tipBar: '4단계 · 13 완성',
            },
          ],
    [
      isHorizLesson,
      isHorizSubLesson,
      isBorrowLesson,
      isBorrow2Lesson,
      isAlignAddLesson,
      isVertTwoAddLesson,
      isAlignSubLesson,
      isVertTwoSubLesson,
      isZeroRemainSubLesson,
      isCarryForgetLesson,
    ]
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
        ? 4200
        : step === 3
        ? 4600
        : 5400
      : isHorizSubLesson
      ? step === 0
        ? 1600
        : step === 1
        ? 6000
        : step === 2
        ? 4800
        : step === 3
        ? 4800
        : 5000
      : isBorrowLesson || isBorrow2Lesson
      ? step === 0
        ? 1600
        : step === 1
        ? 6200
        : step === 2
        ? 4400
        : step === 3
        ? 5600
        : 4600
      : isAlignAddLesson ||
        isVertTwoAddLesson ||
        isAlignSubLesson ||
        isVertTwoSubLesson ||
        isZeroRemainSubLesson
      ? step === 0
        ? 1600
        : step === 1
        ? 5800
        : step === 2
        ? 4400
        : step === 3
        ? 4400
        : 3400
      : isCarryForgetLesson
      ? step === 0
        ? 1700
        : step === 1
        ? 5200
        : step === 2
        ? 4400
        : step === 3
        ? 6200
        : 4200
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
            if (prog >= 0.02) fireOnce('ah_s1_sign', 'whoosh', 0.02);
            if (prog >= 0.16) fireOnce('ah_s1_pick', 'pop', 0.16);
            if (prog >= 0.22) fireOnce('ah_s1_leap', 'jump', 0.22);
            if (prog >= 0.48) fireOnce('ah_s1_lock', 'thud', 0.48);
            if (prog >= 0.5) fireOnce('ah_s1_ding', 'ding', 0.5);
            if (prog >= 0.76) fireOnce('ah_s1_puff', 'pop', 0.76);
          } else if (step === 2) {
            if (prog >= 0.1) fireOnce('ah_s2_card', 'whoosh', 0.1);
            if (prog >= 0.24) fireOnce('ah_s2_match', 'ding', 0.24);
            if (prog >= 0.46) fireOnce('ah_s2_split', 'chop', 0.46);
            if (prog >= 0.74) fireOnce('ah_s2_pop', 'pop', 0.74);
          } else if (step === 3) {
            if (prog >= 0.06) fireOnce('ah_s3_leap', 'jump', 0.06);
            if (prog >= 0.18) fireOnce('ah_s3_pull', 'whoosh', 0.18);
            if (prog >= 0.54) fireOnce('ah_s3_ten', 'coin', 0.54);
          } else if (step === 4) {
            if (prog >= 0.06) fireOnce('ah_s4_fade', 'pop', 0.06);
            if (prog >= 0.16) fireOnce('ah_s4_gold', 'ding', 0.16);
            if (prog >= 0.3) fireOnce('ah_s4_j10', 'jump', 0.3);
            if (prog >= 0.38) fireOnce('ah_s4_m10', 'whoosh', 0.38);
            if (prog >= 0.54) fireOnce('ah_s4_j3', 'pop', 0.54);
            if (prog >= 0.64) fireOnce('ah_s4_m3', 'whoosh', 0.64);
            if (prog >= 0.78) fireOnce('ah_s4_coin', 'coin', 0.78);
            if (prog >= 0.84) fireOnce('ah_s4_win', 'fanfare', 0.84);
          }
        } else if (isHorizSubLesson) {
          if (step === 0) {
            if (prog >= 0.04) fireOnce('sh_s0_boing', 'boing', 0.04);
          } else if (step === 1) {
            if (prog >= 0.05) fireOnce('sh_s1_wrong2', 'thud', 0.05);
            if (prog >= 0.22) fireOnce('sh_s1_siren', 'siren', 0.22);
            if (prog >= 0.33) fireOnce('sh_s1_bonk', 'bonk', 0.33);
            if (prog >= 0.5) fireOnce('sh_s1_leap', 'jump', 0.5);
            if (prog >= 0.58) fireOnce('sh_s1_match3', 'ding', 0.58);
            if (prog >= 0.7) fireOnce('sh_s1_split', 'chop', 0.7);
            if (prog >= 0.8) fireOnce('sh_s1_pop', 'pop', 0.8);
          } else if (step === 2) {
            if (prog >= 0.04) fireOnce('sh_s2_jump', 'jump', 0.04);
            if (prog >= 0.16) fireOnce('sh_s2_carry3', 'whoosh', 0.16);
            if (prog >= 0.42) fireOnce('sh_s2_snap3', 'pop', 0.42);
            if (prog >= 0.58) fireOnce('sh_s2_ten', 'coin', 0.58);
          } else if (step === 3) {
            if (prog >= 0.04) fireOnce('sh_s3_jump', 'jump', 0.04);
            if (prog >= 0.18) fireOnce('sh_s3_carry2', 'whoosh', 0.18);
            if (prog >= 0.48) fireOnce('sh_s3_blink', 'ding', 0.48);
            if (prog >= 0.7) fireOnce('sh_s3_eight', 'coin', 0.7);
          } else if (step === 4) {
            if (prog >= 0.04) fireOnce('sh_s4_jump', 'jump', 0.04);
            if (prog >= 0.16) fireOnce('sh_s4_carry', 'whoosh', 0.16);
            if (prog >= 0.38) fireOnce('sh_s4_coin', 'coin', 0.38);
            if (prog >= 0.72) fireOnce('sh_s4_win', 'fanfare', 0.72);
          }
        } else if (isBorrowLesson || isBorrow2Lesson) {
          if (step === 0) {
            if (prog >= 0.04) fireOnce('sb_s0_boing', 'boing', 0.04);
          } else if (step === 1) {
            if (prog >= 0.06) fireOnce('sb_s1_wrong2', 'thud', 0.06);
            if (prog >= 0.24) fireOnce('sb_s1_siren', 'siren', 0.24);
            if (prog >= 0.4) fireOnce('sb_s1_bonk', 'bonk', 0.4);
            if (prog >= 0.64) fireOnce('sb_s1_sign', 'whoosh', 0.64);
          } else if (step === 2) {
            if (prog >= 0.03) fireOnce('sb_s2_drop', 'whoosh', 0.03);
            if (prog >= 0.08) fireOnce('sb_s2_leap', 'jump', 0.08);
            if (prog >= 0.28) fireOnce('sb_s2_hammer', 'bonk', 0.28);
            if (prog >= 0.48) fireOnce('sb_s2_slide', 'whoosh', 0.48);
            if (prog >= 0.68) fireOnce('sb_s2_ten', 'pop', 0.68);
          } else if (step === 3) {
            if (prog >= 0.05) fireOnce('sb_s3_blue', 'whoosh', 0.05);
            if (prog >= 0.34) fireOnce('sb_s3_five', 'pop', 0.34);
            if (prog >= 0.6) fireOnce('sb_s3_red', 'whoosh', 0.6);
            if (prog >= 0.78) fireOnce('sb_s3_plus', 'ding', 0.78);
          } else if (step === 4) {
            if (prog >= 0.06) fireOnce('sb_s4_ding', 'ding', 0.06);
            if (prog >= 0.28) fireOnce('sb_s4_coin', 'coin', 0.28);
            if (isBorrow2Lesson && prog >= 0.48) fireOnce('sb_s4_tens', 'pop', 0.48);
            if (prog >= (isBorrow2Lesson ? 0.78 : 0.64)) fireOnce('sb_s4_win', 'fanfare', isBorrow2Lesson ? 0.78 : 0.64);
          }
        } else if (isAlignAddLesson) {
          if (step === 0) {
            if (prog >= 0.04) fireOnce('aa_s0_boing', 'boing', 0.04);
          } else if (step === 1) {
            if (prog >= 0.04) fireOnce('aa_s1_sign', 'whoosh', 0.04);
            if (prog >= 0.16) fireOnce('aa_s1_trap', 'thud', 0.16);
            if (prog >= 0.34) fireOnce('aa_s1_siren', 'siren', 0.34);
            if (prog >= 0.56) fireOnce('aa_s1_bonk', 'bonk', 0.56);
          } else if (step === 2) {
            if (prog >= 0.06) fireOnce('aa_s2_pick', 'pop', 0.06);
            if (prog >= 0.28) fireOnce('aa_s2_lock', 'thud', 0.28);
            if (prog >= 0.48) fireOnce('aa_s2_move4', 'whoosh', 0.48);
            if (prog >= 0.74) fireOnce('aa_s2_sq', 'pop', 0.74);
          } else if (step === 3) {
            if (prog >= 0.18) fireOnce('aa_s3_ones', 'ding', 0.18);
            if (prog >= 0.58) fireOnce('aa_s3_tens', 'coin', 0.58);
          } else if (step === 4) {
            if (prog >= 0.12) fireOnce('aa_s4_ding', 'ding', 0.12);
            if (prog >= 0.38) fireOnce('aa_s4_win', 'fanfare', 0.38);
          }
        } else if (isVertTwoAddLesson) {
          if (step === 0) {
            if (prog >= 0.04) fireOnce('va_s0_boing', 'boing', 0.04);
          } else if (step === 1) {
            if (prog >= 0.04) fireOnce('va_s1_sign', 'whoosh', 0.04);
            if (prog >= 0.2) fireOnce('va_s1_pick', 'pop', 0.2);
            if (prog >= 0.48) fireOnce('va_s1_lock', 'thud', 0.48);
            if (prog >= 0.76) fireOnce('va_s1_sq', 'pop', 0.76);
          } else if (step === 2) {
            if (prog >= 0.12) fireOnce('va_s2_jump', 'jump', 0.12);
            if (prog >= 0.58) fireOnce('va_s2_ones', 'coin', 0.58);
          } else if (step === 3) {
            if (prog >= 0.16) fireOnce('va_s3_hop', 'jump', 0.16);
            if (prog >= 0.62) fireOnce('va_s3_tens', 'coin', 0.62);
          } else if (step === 4) {
            if (prog >= 0.1) fireOnce('va_s4_ding', 'ding', 0.1);
            if (prog >= 0.36) fireOnce('va_s4_win', 'fanfare', 0.36);
          }
        } else if (isAlignSubLesson || isVertTwoSubLesson || isZeroRemainSubLesson) {
          if (step === 0) {
            if (prog >= 0.04) fireOnce('sub1_s0_boing', 'boing', 0.04);
          } else if (step === 1) {
            if (prog >= 0.08) fireOnce('sub1_s1_trap', 'thud', 0.08);
            if (prog >= 0.26) fireOnce('sub1_s1_siren', 'siren', 0.26);
            if (prog >= 0.44) fireOnce('sub1_s1_bonk', 'bonk', 0.44);
            if (prog >= 0.66) fireOnce('sub1_s1_sign', 'whoosh', 0.66);
          } else if (step === 2) {
            if (prog >= 0.06) fireOnce('sub1_s2_pick', 'pop', 0.06);
            if (prog >= 0.32) fireOnce('sub1_s2_lock', 'thud', 0.32);
            if (prog >= 0.62) fireOnce('sub1_s2_ones', 'coin', 0.62);
          } else if (step === 3) {
            if (prog >= 0.18) fireOnce('sub1_s3_ding', 'ding', 0.18);
            if (prog >= 0.58) fireOnce('sub1_s3_tens', 'coin', 0.58);
          } else if (step === 4) {
            if (prog >= 0.12) fireOnce('sub1_s4_ding', 'ding', 0.12);
            if (prog >= 0.38) fireOnce('sub1_s4_win', 'fanfare', 0.38);
          }
        } else if (isCarryForgetLesson) {
          if (step === 0) {
            if (prog >= 0.04) fireOnce('cf_s0_boing', 'boing', 0.04);
          } else if (step === 1) {
            if (prog >= 0.04) fireOnce('cf_s1_sign', 'whoosh', 0.04);
            if (prog >= 0.18) fireOnce('cf_s1_pick', 'pop', 0.18);
            if (prog >= 0.48) fireOnce('cf_s1_lock', 'thud', 0.48);
            if (prog >= 0.76) fireOnce('cf_s1_puff', 'pop', 0.76);
          } else if (step === 2) {
            if (prog >= 0.12) fireOnce('cf_s2_card', 'whoosh', 0.12);
            if (prog >= 0.26) fireOnce('cf_s2_match', 'ding', 0.26);
            if (prog >= 0.48) fireOnce('cf_s2_fly', 'whoosh', 0.48);
            if (prog >= 0.86) fireOnce('cf_s2_ten', 'pop', 0.86);
          } else if (step === 3) {
            if (prog >= 0.05) fireOnce('cf_s3_ones', 'thud', 0.05);
            if (prog >= 0.22) fireOnce('cf_s3_hit', 'bonk', 0.22);
            if (prog >= 0.38) fireOnce('cf_s3_carry', 'pop', 0.38);
            if (prog >= 0.56) fireOnce('cf_s3_siren', 'siren', 0.56);
            if (prog >= 0.76) fireOnce('cf_s3_bonk', 'bonk', 0.76);
          } else if (step === 4) {
            if (prog >= 0.08) fireOnce('cf_s4_pull', 'jump', 0.08);
            if (prog >= 0.34) fireOnce('cf_s4_coin', 'coin', 0.34);
            if (prog >= 0.58) fireOnce('cf_s4_win', 'fanfare', 0.58);
          }
        } else {
          if (step === 0) {
            if (prog >= 0.04) fireOnce('as_s0_boing', 'boing', 0.04);
          } else if (step === 1) {
            if (prog >= 0.02) fireOnce('as_s1_sign', 'whoosh', 0.02);
            if (prog >= 0.16) fireOnce('as_s1_pick', 'pop', 0.16);
            if (prog >= 0.22) fireOnce('as_s1_leap', 'jump', 0.22);
            if (prog >= 0.48) fireOnce('as_s1_lock', 'thud', 0.48);
            if (prog >= 0.5) fireOnce('as_s1_ding', 'ding', 0.5);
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
  }, [
    step,
    effectivePlaying,
    previewMode,
    slowMode,
    effectiveSound,
    lessonId,
    maxStep,
    isHorizLesson,
    isHorizSubLesson,
    isBorrowLesson,
    isBorrow2Lesson,
    isAlignAddLesson,
    isVertTwoAddLesson,
    isAlignSubLesson,
    isVertTwoSubLesson,
    isZeroRemainSubLesson,
    isCarryForgetLesson,
  ]);

  const p = animProgress;
  const isSirenOrFlashActive = isHorizLesson
    ? (step === 2 && p >= 0.22 && p < 0.72) || (step === 4 && p >= 0.16 && p < 0.32)
    : isHorizSubLesson
    ? (step === 1 && p >= 0.22 && p < 0.48) || (step === 3 && p >= 0.48 && p < 0.7)
    : isBorrowLesson || isBorrow2Lesson
    ? (step === 1 && p >= 0.24 && p < 0.62) || (step === 4 && p < 0.56)
    : isAlignAddLesson
    ? step === 1 && p >= 0.32 && p < 0.68
    : isAlignSubLesson || isVertTwoSubLesson || isZeroRemainSubLesson
    ? step === 1 && p >= 0.26 && p < 0.64
    : isVertTwoAddLesson
    ? false
    : isCarryForgetLesson
    ? (step === 2 && p >= 0.24 && p < 0.54) || (step === 3 && p >= 0.54 && p < 0.88)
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

  const isChampion =
    step === 4 &&
    p >=
      (isHorizLesson
        ? 0.84
        : isHorizSubLesson
        ? 0.72
        : isBorrowLesson
        ? 0.64
        : isBorrow2Lesson
        ? 0.78
        : isAlignAddLesson ||
          isVertTwoAddLesson ||
          isAlignSubLesson ||
          isVertTwoSubLesson ||
          isZeroRemainSubLesson
        ? 0.38
        : isCarryForgetLesson
        ? 0.58
        : 0.32);
  const showRedSirenNow =
    (isHorizSubLesson && step === 1 && p >= 0.22 && p < 0.48) ||
    ((isBorrowLesson || isBorrow2Lesson) && step === 1 && p >= 0.24 && p < 0.62) ||
    (isAlignAddLesson && step === 1 && p >= 0.32 && p < 0.68) ||
    ((isAlignSubLesson || isVertTwoSubLesson || isZeroRemainSubLesson) &&
      step === 1 &&
      p >= 0.26 &&
      p < 0.64) ||
    (isCarryForgetLesson && step === 3 && p >= 0.54 && p < 0.86) ||
    (!isHorizLesson &&
      !isHorizSubLesson &&
      !isBorrowLesson &&
      !isBorrow2Lesson &&
      !isAlignAddLesson &&
      !isVertTwoAddLesson &&
      !isAlignSubLesson &&
      !isVertTwoSubLesson &&
      !isZeroRemainSubLesson &&
      !isCarryForgetLesson &&
      step === 3 &&
      p >= 0.41 &&
      p < 0.74);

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
                : isHorizSubLesson
                ? '13 - 5 = 8 받아내림 가로셈'
                : isBorrowLesson
                ? '13 - 5 = 8 받아내림 세로셈'
                : isBorrow2Lesson
                ? '23 - 7 = 16 받아내림 펀치 세로셈'
                : isAlignAddLesson
                ? '23 + 4 = 27 세로셈 자리 맞춤'
                : isVertTwoAddLesson
                ? '32 + 45 = 77 두 자리 수 세로셈'
                : isAlignSubLesson
                ? '47 - 3 = 44 뺄셈 자리 맞춤'
                : isVertTwoSubLesson
                ? '69 - 24 = 45 두 자리 수 뺄셈 세로셈'
                : isZeroRemainSubLesson
                ? '46 - 42 = 4 앞자리 0 지우기'
                : isCarryForgetLesson
                ? '27 + 5 = 32 받아올림 까먹음 주의'
                : '8 + 5 = 13 받아올림 세로셈'}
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
                : isHorizSubLesson
                ? '13 - 5 = 8 받아내림 가로셈 3:4 제이맨 쇼츠'
                : isBorrowLesson
                ? '13 - 5 = 8 받아내림 세로셈 3:4 제이맨 쇼츠'
                : isBorrow2Lesson
                ? '23 - 7 = 16 받아내림 펀치 세로셈 3:4 제이맨 쇼츠'
                : isAlignAddLesson
                ? '23 + 4 = 27 세로셈 자리 맞춤 3:4 제이맨 쇼츠'
                : isVertTwoAddLesson
                ? '32 + 45 = 77 두 자리 수 세로셈 3:4 제이맨 쇼츠'
                : isAlignSubLesson
                ? '47 - 3 = 44 뺄셈 자리 맞춤 3:4 제이맨 쇼츠'
                : isVertTwoSubLesson
                ? '69 - 24 = 45 두 자리 수 뺄셈 세로셈 3:4 제이맨 쇼츠'
                : isZeroRemainSubLesson
                ? '46 - 42 = 4 앞자리 0 지우기 3:4 제이맨 쇼츠'
                : isCarryForgetLesson
                ? '27 + 5 = 32 받아올림 까먹음 주의 3:4 제이맨 쇼츠'
                : '8 + 5 = 13 받아올림 세로셈 3:4 제이맨 쇼츠'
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

            {/* Place-Value Rails (vertical lessons) */}
            {!isHorizLesson &&
              !isHorizSubLesson &&
              (
                [
                  { label: '십', x: isBorrowLesson || isBorrow2Lesson ? 154 : COL_TENS_X, isOnes: false },
                  { label: '일', x: isBorrowLesson || isBorrow2Lesson ? 202 : COL_ONES_X, isOnes: true },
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
              : isHorizSubLesson
              ? renderHorizSubScene(step, p, isChampion, blinkOn)
              : isBorrowLesson
              ? renderBorrowSubScene(step, p, isChampion, blinkOn)
              : isBorrow2Lesson
              ? renderBorrowSub2Scene(step, p, isChampion, blinkOn)
              : isAlignAddLesson
              ? renderAlign23Plus4Scene(step, p, isChampion, blinkOn)
              : isVertTwoAddLesson
              ? renderVert32Plus45Scene(step, p, isChampion, blinkOn)
              : isAlignSubLesson
              ? renderAlign47Minus3Scene(step, p, isChampion, blinkOn)
              : isVertTwoSubLesson
              ? renderVert69Minus24Scene(step, p, isChampion, blinkOn)
              : isZeroRemainSubLesson
              ? renderZero46Minus42Scene(step, p, isChampion, blinkOn)
              : isCarryForgetLesson
              ? renderCarry27Plus5Scene(step, p, isChampion, blinkOn)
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
                fontSize={
                  activeMeta.tipBar.length > 34
                    ? '8.8'
                    : activeMeta.tipBar.length > 30
                    ? '9.4'
                    : '10.2'
                }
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
  const w = Math.max(96, label.length * 11.8 + 22);
  return (
    <g transform={`translate(${x}, ${y}) rotate(${rotate}) scale(${scale})`}>
      <line x1="0" y1="0" x2="0" y2="-32" stroke="#92400E" strokeWidth="3.4" strokeLinecap="round" />
      <rect x={-w / 2 + 1.5} y="-62" width={w} height="32" rx="5.5" fill={INK} />
      <rect
        x={-w / 2 - 1}
        y="-64"
        width={w}
        height="32"
        rx="5.5"
        fill="#FEF08A"
        stroke={INK}
        strokeWidth="2.2"
      />
      <text x="-1" y="-42.5" textAnchor="middle" className="font-game" fontSize="13.8" fill={INK}>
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
          {!hideLeftArm && (
            <line x1="0" y1="21" x2="-20" y2="12" stroke={strokeCol} strokeWidth="3.2" strokeLinecap="round" />
          )}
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
          {renderBigNumberSignboard(-19, 12, -10, 1.12, signLabel)}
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
          <line
            x1="0"
            y1="21"
            x2={lerp(10, 38, punchProgress)}
            y2={lerp(18, 8, punchProgress)}
            stroke={strokeCol}
            strokeWidth="3.4"
            strokeLinecap="round"
          />
          <circle
            cx={lerp(10, 38, punchProgress)}
            cy={lerp(18, 8, punchProgress)}
            r="7.8"
            fill="#EF4444"
            stroke={INK}
            strokeWidth="2.2"
          />
          <circle
            cx={lerp(10, 38, punchProgress) - 2}
            cy={lerp(18, 8, punchProgress) - 2.2}
            r="2.2"
            fill="#FCA5A5"
          />
        </>
      ) : (
        <>
          {!hideLeftArm && (
            <line
              x1="0"
              y1="21"
              x2={armsUp ? -18 : -15}
              y2={armsUp ? 2 : 28}
              stroke={strokeCol}
              strokeWidth="3.2"
              strokeLinecap="round"
            />
          )}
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
// MAIN 5-STEP VERTICAL CARRY RENDERER (8 + 5 = 13, UNIFIED WITH 04)
// ============================================================================
function renderCarryAddScene(
  step: number,
  p: number,
  isChampion: boolean,
  blinkOn: boolean
) {
  // --------------------------------------------------------------------------
  // 1. J-man Acting & Golden Padlock Lock-In on Top Digit '8' (8 & 5 ALWAYS stay visible)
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

  // Golden padlock world position (ground -> J-man hand -> left-side hesitation -> locked onto 8)
  let lockPos: { x: number; y: number; scale: number; rotate: number } | null = null;

  if (step === 0) {
    jx = 286;
    jy = 336 + Math.sin(p * Math.PI * 2) * 1.5;
    jHoldingSign = true;
    lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
  } else if (step === 1) {
    if (p < 0.1) {
      // Drop "큰 수는 고정!" signboard onto the middle ground (x = 180)
      const t = easeOutCubic(p / 0.1);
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
    } else if (p < 0.22) {
      // Immediately hop over to the padlock on the ground and scoop it right up (no pause!)
      const t = easeInOutCubic((p - 0.1) / 0.12);
      const hopT = clamp01(t / 0.52);
      jx = lerp(286, 232, hopT);
      jy = 336 - Math.sin(hopT * Math.PI) * 15;
      droppedSign = { x: 180, y: 384, rot: -76, opacity: 1 };
      if (t < 0.52) {
        lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
      } else {
        const scoopT = (t - 0.52) / 0.48;
        jCarryPadlock = true;
        lockPos = {
          x: lerp(232, jx - 14, scoopT),
          y: lerp(382, jy + 4, scoopT),
          scale: 0.95,
          rotate: lerp(12, 0, scoopT),
        };
      }
    } else if (p < 0.43) {
      // Leap ONCE straight to the LEFT side of 8 & 5, then briefly hesitate between 5 and 8
      droppedSign = {
        x: 180,
        y: 384,
        rot: -76,
        opacity: clamp01(1 - (p - 0.28) / 0.14),
      };
      jCarryPadlock = true;
      if (p < 0.31) {
        const t = easeOutCubic((p - 0.22) / 0.09);
        jx = lerp(232, 166, t);
        jy = lerp(336, 180, t) - Math.sin(t * Math.PI) * 20;
        jrot = lerp(0, 6, t);
      } else {
        const h = (p - 0.31) / 0.12;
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
      // Lock Golden Padlock directly onto 8 -> land straight at (114, 338) for Step 2!
      if (p < 0.49) {
        const t = easeInOutCubic((p - 0.43) / 0.06);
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
      // Breathing pause at Step 2 start spot (114, 338) before 5 squares spawn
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
  // 2. Soft Comic Puff Beside Intact '5' -> 5 Vertical Dot-Free Squares Right Beside '5'
  // --------------------------------------------------------------------------
  const showFivePuff = step === 1 && p >= 0.75 && p < 0.88;
  const blocksRevealT =
    step === 1 ? clamp01((p - 0.78) / 0.18) : step >= 2 ? 1 : 0;

  const showTopTwoSquares =
    (step === 1 && p >= 0.78) || step === 2 || (step === 3 && p < 0.14);

  const showLeftoverThreeBlocks =
    (step === 1 && p >= 0.78) ||
    step === 2 ||
    (step === 3 && p < 0.14);

  // --------------------------------------------------------------------------
  // 3. '10 짝꿍수' Card (flat ______ -> upright on bottom-left ground, highlights 2 ↔ 8)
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
  // 4. Top 2 Vertical Squares Climb Right Beside '8' -> Red Grouping Circle -> '10' Above Circle
  // --------------------------------------------------------------------------
  const twoBlockPositions: { x: number; y: number }[] = [0, 1].map((idx) => {
    const startY = SQ5_YS[idx];
    const targetY = SQ2_TOP_YS[idx];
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

  // Small '2' cue beside the 2 squares while moving/combining -> erased once '10' pops (p >= 0.86)
  const showMiniTwoLabel = step === 2 && p >= 0.44 && p < 0.86;

  // Grouping circle around '8' + 2 squares next to '8' (draws p: 0.70 -> 0.86)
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

  // Leftover 3 squares stay beside 5 during Step 1 & Step 2, then drop to [일] at start of Step 3
  const leftoverThreePositions: { x: number; y: number }[] = [2, 3, 4].map((sqIdx, k) => {
    const startY = SQ5_YS[sqIdx];
    if (step <= 2) return { x: SQ_X, y: startY };
    if (step === 3 && p < 0.14) {
      const dropT = easeInOutCubic(p / 0.14);
      return {
        x: lerp(SQ_X, COL_ONES_X + (k - 1) * 6, dropT),
        y: lerp(startY, 272, dropT),
      };
    }
    return { x: COL_ONES_X, y: 272 };
  });

  // --------------------------------------------------------------------------
  // 5. Step 3: Settled '3' -> Pause -> '10' Enters [십] -> 103 Siren -> Right-to-Left Hammer Hit -> In-Place '1'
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
      {(step <= 2) && renderPartnerCardProp(cardStandT, cardHighlight ? 2 : null, blinkOn)}

      {/* Discarded "큰 수는 고정!" signboard lying on ground in Step 1 */}
      {droppedSign && droppedSign.opacity > 0.02 && (
        <g opacity={droppedSign.opacity}>
          {renderBigNumberSignboard(droppedSign.x, droppedSign.y, droppedSign.rot, 0.72)}
        </g>
      )}

      {/* Grouping Circle Enclosing '8' + 2 Squares Next to '8' */}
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

      {/* Top Digit: 8 (ALWAYS visible!) */}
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
        8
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

      {/* Bottom Digit: 5 (ALWAYS visible!) */}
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

      {/* Soft Comic Puff Right Beside '5' When 5 Squares Spawn (No Text) */}
      {showFivePuff && (() => {
        const pt = (p - 0.75) / 0.13;
        return (
          <g transform={`translate(${SQ_X + 6}, 202) scale(${0.65 + pt * 0.45})`} opacity={1 - pt}>
            <circle cx="-12" cy="-3" r="9" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.4" />
            <circle cx="0" cy="-9" r="10.5" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.4" />
            <circle cx="12" cy="-3" r="9" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.4" />
          </g>
        );
      })()}

      {/* Top 2 Vertical Squares (Start beside 5 -> Climb beside 8) */}
      {showTopTwoSquares &&
        twoBlockPositions.map((pos, idx) => {
          const itemT = step === 1 ? easeOutCubic(clamp01((blocksRevealT - idx * 0.12) / 0.5)) : 1;
          const sqSize = 9.5;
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
                rx="2"
                fill={inGroup ? '#D1FAE5' : '#DBEAFE'}
                stroke={inGroup ? EMERALD : BLUE_1F}
                strokeWidth="1.8"
              />
            </g>
          );
        })}

      {/* Small '2' Cue Beside the 2 Squares -> Erased Right After '10' Appears */}
      {showMiniTwoLabel && (
        <text
          x={(twoBlockPositions[0].x + twoBlockPositions[1].x) / 2 + 15}
          y={(twoBlockPositions[0].y + twoBlockPositions[1].y) / 2 + 4}
          textAnchor="start"
          className="font-mono-num font-bold"
          fontSize="13.5"
          fill="#DC2626"
          stroke="#FFFFFF"
          strokeWidth="3.5"
          paintOrder="stroke"
        >
          2
        </text>
      )}

      {/* Remaining 3 Vertical Square Blocks Below Beside '5' */}
      {showLeftoverThreeBlocks &&
        leftoverThreePositions.map((pos, k) => {
          const itemT = step === 1 ? easeOutCubic(clamp01((blocksRevealT - (k + 2) * 0.12) / 0.5)) : 1;
          const sqSize = 9.5;
          const glowSolo = step === 2 && p >= 0.86;
          return (
            <g
              key={k}
              transform={`translate(${pos.x}, ${pos.y}) scale(${
                glowSolo ? 1.15 : 0.5 + itemT * 0.5
              })`}
              opacity={itemT}
            >
              {glowSolo && (
                <circle
                  cx="0"
                  cy="0"
                  r="9.5"
                  fill="#FEF08A"
                  opacity={blinkOn ? 0.85 : 0.45}
                />
              )}
              <rect
                x={-sqSize / 2}
                y={-sqSize / 2}
                width={sqSize}
                height={sqSize}
                rx="2"
                fill={glowSolo ? '#FEF08A' : '#DBEAFE'}
                stroke={glowSolo ? '#D97706' : BLUE_1F}
                strokeWidth="1.8"
              />
            </g>
          );
        })}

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

      {/* Settled Ones Answer Digit '3' */}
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
          3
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
    if (p < 0.1) {
      // Drop "큰 수는 고정!" signboard onto the middle ground (x = 180)
      const t = easeOutCubic(p / 0.1);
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
    } else if (p < 0.22) {
      // Immediately hop over to the padlock on the ground and scoop it right up (no pause!)
      const t = easeInOutCubic((p - 0.1) / 0.12);
      const hopT = clamp01(t / 0.52);
      jx = lerp(286, 232, hopT);
      jy = 336 - Math.sin(hopT * Math.PI) * 15;
      droppedSign = { x: 180, y: 384, rot: -76, opacity: 1 };
      if (t < 0.52) {
        lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
      } else {
        const scoopT = (t - 0.52) / 0.48;
        jCarryPadlock = true;
        lockPos = {
          x: lerp(232, jx - 14, scoopT),
          y: lerp(382, jy + 4, scoopT),
          scale: 0.95,
          rotate: lerp(12, 0, scoopT),
        };
      }
    } else if (p < 0.43) {
      // Leap once straight to LEFT side of '8', briefly compare 8 vs 5
      droppedSign = {
        x: 180,
        y: 384,
        rot: -76,
        opacity: clamp01(1 - (p - 0.28) / 0.14),
      };
      jCarryPadlock = true;
      if (p < 0.31) {
        const t = easeOutCubic((p - 0.22) / 0.09);
        jx = lerp(232, 54, t);
        jy = lerp(336, 128, t) - Math.sin(t * Math.PI) * 22;
        jrot = lerp(0, 8, t);
      } else {
        const h = (p - 0.31) / 0.12;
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
      if (p < 0.49) {
        const t = easeInOutCubic((p - 0.43) / 0.06);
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
    if (p < 0.78) {
      // Skip jumping in Step 2: stand calmly by 10-partner card while 5 splits via 'ㅅ'
      jx = 114;
      jy = 336;
      jPointLeft = p >= 0.1 && p < 0.46;
    } else {
      // Short ground step on the grass to (128, 336) under the 2 squares (ready for Step 3 jump!)
      const t = easeInOutCubic((p - 0.78) / 0.22);
      jx = lerp(114, 128, t);
      jy = 336;
    }
  } else if (step === 3) {
    lockPos = p < 0.54 ? { x: X8 - 22, y: 112, scale: 0.94, rotate: 0 } : null;
    if (p < 0.16) {
      // Now jump up to grab the 2 squares below '2' at (128, 230)!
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
    if (p < 0.3) {
      jx = 286;
      jy = 336;
    } else if (p < 0.38) {
      // Leap to '10' at (94, 214)
      const t = easeOutCubic((p - 0.3) / 0.08);
      jx = lerp(286, X8, t);
      jy = lerp(336, 234, t) - Math.sin(t * Math.PI) * 16;
      jCarryBlocks = true;
    } else if (p < 0.54) {
      // Carry '10' directly up-right into the Answer Slot!
      const t = easeInOutCubic((p - 0.38) / 0.16);
      jx = lerp(X8, X_ANS, t);
      jy = lerp(234, EQ_Y + 6, t) - Math.sin(t * Math.PI) * 14;
      jCarryBlocks = true;
    } else if (p < 0.64) {
      // Swoop down to '3' at (240, 206)
      const t = easeOutCubic((p - 0.54) / 0.1);
      jx = lerp(X_ANS, X_SPLIT_R, t);
      jy = lerp(EQ_Y + 6, Y_SPLIT_NUM + 16, t) - Math.sin(t * Math.PI) * 8;
      jCarryBlocks = true;
    } else if (p < 0.78) {
      // Carry '3' directly up-right into the Answer Slot to combine with '10'!
      const t = easeInOutCubic((p - 0.64) / 0.14);
      jx = lerp(X_SPLIT_R, X_ANS, t);
      jy = lerp(Y_SPLIT_NUM + 16, EQ_Y + 16, t) - Math.sin(t * Math.PI) * 10;
      jCarryBlocks = true;
    } else if (p < 0.86) {
      // Land back down on the right grass
      const t = easeInOutCubic((p - 0.78) / 0.08);
      jx = lerp(X_ANS, 286, t);
      jy = lerp(EQ_Y + 16, 336, t);
      jArmsUp = true;
    } else {
      const jumpLoop = Math.sin(((p - 0.86) / 0.14) * Math.PI * 2);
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
  const groupLoopT = step === 3 ? clamp01((p - 0.4) / 0.14) : step === 4 && p < 0.18 ? 1 : 0;
  const showTenBadge = (step === 3 && p >= 0.54) || (step === 4 && p < 0.78);
  const tenPopBurst = step === 3 && p >= 0.54 && p < 0.66;

  // Step 4 Beat 1 (p: 0.04 -> 0.16): squares disappear first (+ loop/split-2 fade out cleanly)
  const squaresFadeStep4 = step === 4 ? clamp01(1 - (p - 0.04) / 0.12) : 1;
  const auxFadeStep4 = step === 4 ? clamp01(1 - (p - 0.06) / 0.12) : 1;

  // Step 4 Beat 2 (p: 0.16 -> 0.32): ONLY 10 and 3 sparkle gold!
  const goldSparkleNow = step === 4 && p >= 0.16 && p < 0.32;
  const isGoldPhase = step === 4 && p >= 0.16;

  // Step 4 Beat 3 (p: 0.38 -> 0.78): J-man carries golden 10 first (0.38->0.54), then 3 (0.64->0.78) to answer!
  const carryTenNow = step === 4 && p >= 0.38 && p < 0.54;
  const tenArrivedAns = step === 4 && p >= 0.54 && p < 0.78;
  const carryThreeNow = step === 4 && p >= 0.64 && p < 0.78;
  const ansSettled = step === 4 && p >= 0.78;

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
    (step === 1 && p >= 0.78) || step === 2 || step === 3 || (step === 4 && p < 0.16);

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
      {groupLoopT > 0 && auxFadeStep4 > 0.02 && (
        <ellipse
          cx={X8}
          cy="151"
          rx="28"
          ry="41"
          opacity={auxFadeStep4}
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
          {step === 4 && p < 0.86 && (
            <circle cx={X_ANS} cy={EQ_Y - 14} r="32" fill="#FEF08A" opacity="0.55" />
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

      {/* Gentler 'ㅅ' Split Symbol Under '5' (fades cleanly after Step 4 Beat 1) */}
      {splitDrawT > 0 && auxFadeStep4 > 0.02 && (
        <g opacity={auxFadeStep4}>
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

      {/* Split Digit '2' (fades with 'ㅅ' after Step 4 Beat 1) */}
      {showSplitDigits && auxFadeStep4 > 0.02 && (
        <g opacity={auxFadeStep4}>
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
        </g>
      )}

      {/* Split Digit '3' (carried NEXT by J-man into Answer Slot!) */}
      {showSplitDigits && !(step === 4 && p >= 0.78) && (() => {
        const moveX = carryThreeNow ? jx : X_SPLIT_R;
        const moveY = carryThreeNow ? jy - 16 : Y_SPLIT_NUM;
        const threeScale = goldSparkleNow ? (blinkOn ? 1.18 : 1.06) : 1;
        return (
          <g transform={`translate(${moveX}, ${moveY}) scale(${threeScale})`}>
            {goldSparkleNow && (
              <g>
                <circle
                  cx="0"
                  cy="-9"
                  r="19"
                  fill="#FEF08A"
                  opacity={blinkOn ? 0.85 : 0.42}
                />
                <polygon
                  transform="translate(-16, -20) scale(0.58)"
                  points="0,-10 2.5,-2.5 10,0 2.5,2.5 0,10 -2.5,2.5 -10,0 -2.5,-2.5"
                  fill={GOLD_SUM}
                  stroke="#B45309"
                  strokeWidth="1.4"
                />
                <polygon
                  transform="translate(17, -16) scale(0.5)"
                  points="0,-10 2.5,-2.5 10,0 2.5,2.5 0,10 -2.5,2.5 -10,0 -2.5,-2.5"
                  fill={GOLD_SUM}
                  stroke="#B45309"
                  strokeWidth="1.4"
                />
              </g>
            )}
            <text
              x="0"
              y="0"
              textAnchor="middle"
              className="font-mono-num font-bold"
              fontSize="26"
              fill={isGoldPhase ? (blinkOn || p >= 0.32 ? '#FACC15' : '#F59E0B') : BLUE_1F}
              stroke={isGoldPhase ? '#92400E' : '#FFFFFF'}
              strokeWidth={isGoldPhase ? '4' : '4.5'}
              paintOrder="stroke"
            >
              3
            </text>
          </g>
        );
      })()}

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

      {/* 5 Dot-Free Unit Squares (disappear FIRST in Step 4 Beat 1!) */}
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
          const sqSize = 10.5;
          const inGroup = isLeftTwo && ((step === 3 && p >= 0.42) || step >= 4);
          return (
            <g
              key={idx}
              transform={`translate(${posX}, ${posY}) scale(${(0.5 + itemT * 0.5) * squaresFadeStep4})`}
              opacity={itemT * squaresFadeStep4}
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

      {/* '10' Badge From 8 + 2 (carried FIRST by J-man into Answer Slot!) */}
      {showTenBadge && (() => {
        const popT = step === 3 ? easeOutCubic(clamp01((p - 0.54) / 0.12)) : 1;
        const moveX = carryTenNow ? jx : tenArrivedAns ? X_ANS : X8;
        const moveY = carryTenNow ? jy - 20 : tenArrivedAns ? EQ_Y - 14 : 214;
        const goldPulse = goldSparkleNow ? (blinkOn ? 1.15 : 1.04) : 1;
        return (
          <g
            transform={`translate(${moveX}, ${moveY}) scale(${(0.65 + popT * 0.35) * goldPulse})`}
          >
            {tenPopBurst && <circle cx="0" cy="0" r="24" fill="#FEF08A" opacity="0.45" />}
            {goldSparkleNow && (
              <g>
                <circle
                  cx="0"
                  cy="0"
                  r="25"
                  fill="#FEF08A"
                  opacity={blinkOn ? 0.85 : 0.4}
                />
                <polygon
                  transform="translate(-24, -15) scale(0.58)"
                  points="0,-10 2.5,-2.5 10,0 2.5,2.5 0,10 -2.5,2.5 -10,0 -2.5,-2.5"
                  fill={GOLD_SUM}
                  stroke="#B45309"
                  strokeWidth="1.4"
                />
                <polygon
                  transform="translate(24, 14) scale(0.5)"
                  points="0,-10 2.5,-2.5 10,0 2.5,2.5 0,10 -2.5,2.5 -10,0 -2.5,-2.5"
                  fill={GOLD_SUM}
                  stroke="#B45309"
                  strokeWidth="1.4"
                />
              </g>
            )}
            <rect
              x="-21"
              y="-14"
              width="42"
              height="26"
              rx="12"
              fill={isGoldPhase ? (blinkOn || p >= 0.32 ? '#FDE047' : '#FACC15') : '#FEF08A'}
              stroke={isGoldPhase ? '#B45309' : '#D97706'}
              strokeWidth={isGoldPhase ? '2.8' : '2.4'}
            />
            <text
              x="0"
              y="5"
              textAnchor="middle"
              className="font-mono-num font-bold"
              fontSize="17"
              fill={isGoldPhase ? '#92400E' : '#B45309'}
            >
              10
            </text>
          </g>
        );
      })()}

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
// VERTICAL BORROW SUBTRACTION RENDERER (1-2-6-08: 13 - 5 = 8)
// ============================================================================
function renderBorrowSubScene(
  step: number,
  p: number,
  isChampion: boolean,
  blinkOn: boolean
) {
  const BX_TENS = 154;
  const BX_ONES = 202;
  const BX_MINUS = 110;
  const TOP_Y = 168;
  const BOT_Y = 224;
  const BAR_Y = 238;
  const ANS_Y = 288;
  const TEN_Y = 114;

  // --------------------------------------------------------------------------
  // 1. J-man Acting & Stretchy 꿀밤 Arm
  // --------------------------------------------------------------------------
  let jx = 286;
  let jy = 336;
  let jrot = 0;
  const jScaleX = 0.74;
  const jScaleY = 0.74;
  let jArmsUp = false;
  let jHoldingSign = false;
  let jHammerAngle: number | null = null;
  let jSweat = false;
  let bonkExt = 0;

  let droppedSign: { x: number; y: number; rot: number; opacity: number } | null = null;

  if (step === 0) {
    // Problem ready (no signboard yet; lifted right after siren + 꿀밤!)
    jx = 286;
    jy = 336 + Math.sin(p * Math.PI * 2) * 1.5;
  } else if (step === 1) {
    if (p < 0.24) {
      // Mistake '2' appears (5 - 3 = 2) -> J-man panics!
      jx = 286;
      jy = 336;
      jSweat = p >= 0.08;
    } else if (p < 0.62) {
      // Siren + stretchy 꿀밤 arm knocks wrong '2' flying away!
      jx = 286;
      jy = 336;
      jSweat = p < 0.44;
      if (p < 0.42) {
        bonkExt = easeOutCubic(clamp01((p - 0.28) / 0.14));
      } else if (p < 0.58) {
        bonkExt = 1 - easeInOutCubic(clamp01((p - 0.44) / 0.14));
      }
      jArmsUp = p >= 0.58;
    } else {
      // Immediately AFTER siren + 꿀밤: J-man hoists up the "못 빼면 10 빌려!" signboard!
      const liftT = clamp01((p - 0.62) / 0.14);
      jx = 286;
      jy = 336 - Math.sin(liftT * Math.PI) * 10;
      jHoldingSign = true;
    }
  } else if (step === 2) {
    // Toss signboard to middle ground -> jump to left of [십] 1 -> toy hammer strike -> 10 moves to [일]
    if (p < 0.1) {
      const t = easeOutCubic(p / 0.1);
      jx = 286;
      jy = 336;
      jrot = lerp(4, -6, Math.sin(t * Math.PI));
      droppedSign = {
        x: lerp(272, 180, t),
        y: lerp(344, 384, t) - Math.sin(t * Math.PI) * 18,
        rot: lerp(-10, -76, t),
        opacity: 1,
      };
    } else if (p < 0.26) {
      const t = easeOutCubic((p - 0.1) / 0.16);
      jx = lerp(286, 112, t);
      jy = lerp(336, 152, t) - Math.sin(t * Math.PI) * 20;
      jrot = lerp(0, -10, t);
      jHammerAngle = lerp(-18, -56, t);
      droppedSign = {
        x: 180,
        y: 384,
        rot: -76,
        opacity: clamp01(1 - (p - 0.14) / 0.12),
      };
    } else if (p < 0.48) {
      const t = (p - 0.26) / 0.22;
      jx = 112;
      jy = 152;
      jrot = t < 0.35 ? lerp(-10, 14, t / 0.35) : lerp(14, 0, (t - 0.35) / 0.65);
      jHammerAngle = t < 0.35 ? lerp(-56, 62, t / 0.35) : lerp(62, 16, (t - 0.35) / 0.65);
    } else if (p < 0.78) {
      const t = easeInOutCubic((p - 0.48) / 0.3);
      jx = lerp(112, 286, t);
      jy = lerp(152, 336, t);
      jrot = 0;
      jHammerAngle = t < 0.4 ? lerp(16, 0, t / 0.4) : null;
      jArmsUp = t >= 0.65;
    } else {
      jx = 286;
      jy = 336;
      jArmsUp = true;
    }
  } else if (step === 3) {
    // Blue arrow -> red 5 -> Red arrow
    jx = 286;
    jy = 336;
  } else if (step === 4) {
    // 5, +, 3 blink while 8 lands -> Champion spotlight
    if (p < 0.64) {
      jx = 286;
      jy = 336;
      jArmsUp = p >= 0.28;
    } else {
      const jumpLoop = Math.sin(((p - 0.64) / 0.36) * Math.PI * 2);
      jx = 286;
      jy = 334 - Math.abs(jumpLoop) * 14;
      jArmsUp = true;
    }
  }

  // --------------------------------------------------------------------------
  // 2. Beat Visual Flags
  // --------------------------------------------------------------------------
  // Wrong '2' pops in [일] answer (0.06 -> 0.58) -> knocked flying off-screen!
  const showWrongTwo = step === 1 && p >= 0.06 && p < 0.58;
  const wrongTwoFlyT = step === 1 && p >= 0.4 ? clamp01((p - 0.4) / 0.18) : 0;
  const wrongTwoX = BX_ONES - easeInOutCubic(wrongTwoFlyT) * 260;
  const wrongTwoY = ANS_Y - Math.sin(wrongTwoFlyT * Math.PI) * 90 - wrongTwoFlyT * 45;
  const wrongTwoRot = -wrongTwoFlyT * 540;
  const showBonkStar = step === 1 && p >= 0.38 && p < 0.49;

  // Stretchy 꿀밤 arm path from J-man's left shoulder to [일] answer '2'
  const sX = jx - 10;
  const sY = jy + 14;
  const bonkCurve = (() => {
    const t = bonkExt;
    const cpx = 266;
    const cpy = 294;
    const endTx = BX_ONES + 12;
    const endTy = ANS_Y - 14;
    const q0x = lerp(sX, cpx, t);
    const q0y = lerp(sY, cpy, t);
    const q1x = lerp(cpx, endTx, t);
    const q1y = lerp(cpy, endTy, t);
    return {
      p0x: sX,
      p0y: sY,
      cpx: q0x,
      cpy: q0y,
      endX: lerp(q0x, q1x, t),
      endY: lerp(q0y, q1y, t),
    };
  })();

  // Hammer hits 1 -> slashed + 0 above -> 10 slides to [일] above 3
  const showTensHitStar = step === 2 && p >= 0.3 && p < 0.42;
  const tensSlashed = (step === 2 && p >= 0.34) || step >= 3;
  const showBorrowTen = (step === 2 && p >= 0.48) || step >= 3;
  const borrowSlideT = step === 2 ? easeInOutCubic(clamp01((p - 0.48) / 0.24)) : 1;
  const tenCurX = lerp(BX_TENS, BX_ONES, borrowSlideT);
  const tenCurY = lerp(126, TEN_Y, borrowSlideT) - Math.sin(borrowSlideT * Math.PI) * 14;

  // Blue downward parabolic arrow (10 -> 5) + '-' (pathLength={100} guarantees ZERO cutoff!)
  const blueArrowDrawT = step === 3 ? clamp01((p - 0.04) / 0.24) : step === 4 ? 1 : 0;
  const showBlueMinusBadge = (step === 3 && p >= 0.2) || step === 4;

  // Red '5' (10 - 5 = 5) next to/below the blue arrow
  const showResultFive = (step === 3 && p >= 0.34) || step === 4;
  const resultFivePopT = step === 3 ? easeOutCubic(clamp01((p - 0.34) / 0.12)) : 1;

  // Red upward parabolic arrow (result 5 -> 3) + '+'
  const redArrowDrawT = step === 3 ? clamp01((p - 0.6) / 0.24) : step === 4 ? 1 : 0;
  const showRedPlusBadge = (step === 3 && p >= 0.76) || step === 4;

  // 5, +, 3 blink together while emerald '8' settles into [일] answer
  const blinkAddGroup = step === 4 && p < 0.56;
  const groupPulseScale = blinkAddGroup ? (blinkOn ? 1.15 : 1.0) : 1;
  const ansSettled = step === 4 && p >= 0.28;
  const ansBurst = step === 4 && p >= 0.28 && p < 0.46;

  return (
    <g>
      {/* Discarded "못 빼면 10 빌려!" signboard dropped to middle ground */}
      {droppedSign && droppedSign.opacity > 0.02 && (
        <g opacity={droppedSign.opacity}>
          {renderBigNumberSignboard(
            droppedSign.x,
            droppedSign.y,
            droppedSign.rot,
            0.78,
            '못 빼면 10 빌려!'
          )}
        </g>
      )}

      {/* Top Tens Digit: 1 (crossed out after hammer strike -> small 0 above) */}
      <text
        x={BX_TENS}
        y={TOP_Y}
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
            x1={BX_TENS - 15}
            y1={TOP_Y - 4}
            x2={BX_TENS + 15}
            y2={TOP_Y - 30}
            stroke="#EF4444"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <text
            x={BX_TENS}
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

      {/* Top Ones Digit: 3 (blinks with red 5 & + in Step 4) */}
      <g transform={`translate(${BX_ONES}, ${TOP_Y}) scale(${blinkAddGroup ? groupPulseScale : 1})`}>
        {blinkAddGroup && (
          <circle
            cx="0"
            cy="-15"
            r="24"
            fill="#FEF08A"
            opacity={blinkOn ? 0.85 : 0.35}
          />
        )}
        <text
          x="0"
          y="0"
          textAnchor="middle"
          className="font-mono-num font-bold"
          fontSize="44"
          fill={
            blinkAddGroup && blinkOn
              ? '#D97706'
              : isChampion
              ? '#FFFFFF'
              : INK
          }
          stroke={isChampion ? INK : '#FFFFFF'}
          strokeWidth="6"
          paintOrder="stroke"
        >
          3
        </text>
      </g>

      {/* Minus Operator: '-' */}
      <text
        x={BX_MINUS}
        y={BOT_Y - 4}
        textAnchor="middle"
        className="font-mono-num font-bold"
        fontSize="32"
        fill={isChampion ? '#CBD5E1' : INK}
        stroke={isChampion ? INK : '#FFFFFF'}
        strokeWidth="5"
        paintOrder="stroke"
      >
        -
      </text>

      {/* Bottom Ones Digit: 5 */}
      <text
        x={BX_ONES}
        y={BOT_Y}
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

      {/* Hammer Impact Star on [십] 1 */}
      {showTensHitStar && (
        <g transform={`translate(${BX_TENS - 12}, 150)`}>
          <polygon
            points="0,-16 5,-5 17,-8 8,1 16,10 4,6 0,16 -5,6 -17,10 -8,1 -16,-8 -5,-5"
            fill="#FEF08A"
            stroke="#EF4444"
            strokeWidth="2.2"
          />
        </g>
      )}

      {/* Borrowed '10' Moving Into [일] Above '3' */}
      {showBorrowTen && (
        <g transform={`translate(${tenCurX}, ${tenCurY})`}>
          <rect
            x="-20"
            y="-14"
            width="40"
            height="25"
            rx="11"
            fill={isChampion ? '#1E293B' : '#FEF08A'}
            stroke={isChampion ? GOLD_SUM : '#D97706'}
            strokeWidth="2.2"
          />
          <text
            x="0"
            y="4.5"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="16.5"
            fill={isChampion ? GOLD_SUM : '#B45309'}
          >
            10
          </text>
        </g>
      )}

      {/* Blue Downward Parabolic Arrow From 10 Down to 5 (pathLength=100 -> complete curve!) */}
      {blueArrowDrawT > 0 && (
        <g>
          <path
            d="M 226 108 C 344 114, 344 210, 226 214"
            fill="none"
            stroke={isChampion ? '#93C5FD' : BLUE_1F}
            strokeWidth="3.2"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray={blueArrowDrawT < 1 ? 100 : undefined}
            strokeDashoffset={blueArrowDrawT < 1 ? 100 * (1 - blueArrowDrawT) : undefined}
          />
          {blueArrowDrawT >= 0.92 && (
            <polygon
              points="219,214 231,208 230,220"
              fill={isChampion ? '#93C5FD' : BLUE_1F}
            />
          )}
        </g>
      )}
      {showBlueMinusBadge && (
        <g transform="translate(314, 152)">
          <circle
            cx="0"
            cy="0"
            r="11.5"
            fill={isChampion ? '#1E3A8A' : '#DBEAFE'}
            stroke={isChampion ? '#93C5FD' : BLUE_1F}
            strokeWidth="2.2"
          />
          <text
            x="0"
            y="5.5"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="18"
            fill={isChampion ? '#FFFFFF' : '#1D4ED8'}
          >
            -
          </text>
        </g>
      )}

      {/* Result '5' (10 - 5 = 5) in RED! */}
      {showResultFive && (
        <g
          transform={`translate(266, 198) scale(${
            (0.6 + resultFivePopT * 0.4) * (blinkAddGroup ? groupPulseScale : 1)
          })`}
        >
          {blinkAddGroup && (
            <circle cx="0" cy="-8" r="18" fill="#FEF08A" opacity={blinkOn ? 0.85 : 0.35} />
          )}
          <text
            x="0"
            y="0"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="24"
            fill={
              blinkAddGroup && blinkOn
                ? '#D97706'
                : isChampion
                ? '#FCA5A5'
                : '#DC2626'
            }
            stroke={isChampion ? INK : '#FFFFFF'}
            strokeWidth="4.5"
            paintOrder="stroke"
          >
            5
          </text>
        </g>
      )}

      {/* Red Upward Parabolic Arrow From Result 5 Up to 3 */}
      {redArrowDrawT > 0 && (
        <g>
          <path
            d="M 264 176 Q 256 142 226 156"
            fill="none"
            stroke={isChampion ? '#FCA5A5' : '#DC2626'}
            strokeWidth="3"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray={redArrowDrawT < 1 ? 100 : undefined}
            strokeDashoffset={redArrowDrawT < 1 ? 100 * (1 - redArrowDrawT) : undefined}
          />
          {redArrowDrawT >= 0.9 && (
            <polygon
              points="219,158 228,149 231,161"
              fill={isChampion ? '#FCA5A5' : '#DC2626'}
            />
          )}
        </g>
      )}
      {showRedPlusBadge && (
        <g
          transform={`translate(252, 145) scale(${blinkAddGroup ? groupPulseScale : 1})`}
        >
          {blinkAddGroup && (
            <circle cx="0" cy="0" r="15" fill="#FEF08A" opacity={blinkOn ? 0.85 : 0.35} />
          )}
          <circle
            cx="0"
            cy="0"
            r="10.5"
            fill={blinkAddGroup && blinkOn ? '#FEF08A' : isChampion ? '#7F1D1D' : '#FEE2E2'}
            stroke={blinkAddGroup && blinkOn ? '#D97706' : isChampion ? '#FCA5A5' : '#DC2626'}
            strokeWidth="2.2"
          />
          <text
            x="0"
            y="5"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="16"
            fill={blinkAddGroup && blinkOn ? '#B45309' : isChampion ? '#FFFFFF' : '#DC2626'}
          >
            +
          </text>
        </g>
      )}

      {/* Horizontal Subtraction Bar */}
      <line
        x1="92"
        y1={BAR_Y}
        x2="244"
        y2={BAR_Y}
        stroke={isChampion ? INK : '#FFFFFF'}
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <line
        x1="92"
        y1={BAR_Y}
        x2="244"
        y2={BAR_Y}
        stroke={isChampion ? GOLD_SUM : INK}
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Deliberate Student Trap Wrong '2' -> Knocked Flying Away! */}
      {showWrongTwo && (
        <g transform={`translate(${wrongTwoX}, ${wrongTwoY}) rotate(${wrongTwoRot})`}>
          {step === 1 && p >= 0.24 && wrongTwoFlyT < 0.25 && (
            <rect
              x="-24"
              y="-38"
              width="48"
              height="44"
              rx="8"
              fill={blinkOn ? 'rgba(239, 68, 68, 0.24)' : 'rgba(239, 68, 68, 0.1)'}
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
            fontSize="46"
            fill="#DC2626"
            stroke="#FFFFFF"
            strokeWidth="6"
            paintOrder="stroke"
          >
            2
          </text>
        </g>
      )}

      {/* 꿀밤 Impact Star When Punching Wrong '2' */}
      {showBonkStar && (
        <g transform={`translate(${BX_ONES + 4}, ${ANS_Y - 14})`}>
          <polygon
            points="0,-18 6,-6 19,-9 9,1 18,11 5,7 0,18 -6,7 -19,11 -9,1 -18,-9 -6,-6"
            fill="#FEF08A"
            stroke="#EF4444"
            strokeWidth="2.2"
          />
        </g>
      )}

      {/* Settled Answer Digit '8' at [일] */}
      {ansSettled && (
        <g>
          {ansBurst && (
            <circle cx={BX_ONES} cy={ANS_Y - 16} r="28" fill="#FEF08A" opacity="0.55" />
          )}
          <text
            x={BX_ONES}
            y={ANS_Y}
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

      {/* Stretchy 꿀밤 Arm Punching Wrong '2' */}
      {step === 1 && bonkExt > 0.02 && (
        <g>
          <path
            d={`M ${bonkCurve.p0x} ${bonkCurve.p0y} Q ${bonkCurve.cpx} ${bonkCurve.cpy} ${bonkCurve.endX} ${bonkCurve.endY}`}
            fill="none"
            stroke={INK}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle
            cx={bonkCurve.endX}
            cy={bonkCurve.endY}
            r="7"
            fill="#FDE047"
            stroke={INK}
            strokeWidth="2.2"
          />
        </g>
      )}

      {/* Champion Sparkles */}
      {isChampion && (
        <g>
          {[
            { x: 64, y: 158 },
            { x: 96, y: 242 },
            { x: 304, y: 118 },
            { x: 268, y: 262 },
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
        holdingSignPose: jHoldingSign,
        signLabel: '못 빼면 10 빌려!',
        hammerAngle: jHammerAngle,
        sweat: jSweat,
        hideLeftArm: step === 1 && bonkExt > 0.02,
      })}
    </g>
  );
}

// ============================================================================
// HORIZONTAL MAKE-10 SUBTRACTION RENDERER (1-2-6-07: 13 - 5 = 8, 5 -> 3 & 2)
// ============================================================================
function renderHorizSubScene(
  step: number,
  p: number,
  isChampion: boolean,
  blinkOn: boolean
) {
  const X13 = 82;
  const X_MINUS = 136;
  const X5 = 180;
  const X_EQ = 228;
  const X_ANS = 282;
  const EQ_Y = 144;

  // Split '5' -> '3' (matches 13's ones digit 3!) & '2'
  const X_SPLIT_L = 138;
  const X_SPLIT_R = 224;
  const Y_SPLIT_NUM = 212;

  // --------------------------------------------------------------------------
  // 1. J-man Physical Movement & Stretchy 꿀밤 Arm
  // --------------------------------------------------------------------------
  let jx = 286;
  let jy = 336;
  const jrot = 0;
  const jScaleX = 0.74;
  const jScaleY = 0.74;
  let jArmsUp = false;
  let jPointLeft = false;
  let jCarryBlocks = false;
  let jSweat = false;
  let bonkExt = 0;

  if (step === 0) {
    jx = 286;
    jy = 336 + Math.sin(p * Math.PI * 2) * 1.5;
  } else if (step === 1) {
    if (p < 0.22) {
      // Mistake 2 pops in answer slot -> J-man sweats!
      jx = 286;
      jy = 336;
      jSweat = p >= 0.07;
    } else if (p < 0.48) {
      // Red siren + J-man stretchy 꿀밤 knocks wrong '2' away!
      jx = 286;
      jy = 336;
      jSweat = p < 0.35;
      if (p < 0.35) {
        bonkExt = easeOutCubic(clamp01((p - 0.24) / 0.11));
      } else {
        bonkExt = 1 - easeInOutCubic(clamp01((p - 0.35) / 0.13));
      }
      jArmsUp = p >= 0.44;
    } else if (p < 0.68) {
      // J-man leaps up beside 13 and points at the matching '3' inside 13!
      const hopT = easeOutCubic(clamp01((p - 0.48) / 0.12));
      jx = lerp(286, 128, hopT);
      jy = lerp(336, 186, hopT) - Math.sin(hopT * Math.PI) * 18;
      jPointLeft = p >= 0.56;
    } else if (p < 0.84) {
      // Step slightly right to watch '5' split into 3 and 2 via 'ㅅ'
      const t = easeInOutCubic((p - 0.68) / 0.14);
      jx = lerp(128, 172, t);
      jy = lerp(186, 266, t);
      jArmsUp = p >= 0.78;
    } else {
      // Land cleanly under '3' at (138, 336) ready for Step 2!
      const t = easeInOutCubic((p - 0.84) / 0.16);
      jx = lerp(172, X_SPLIT_L, t);
      jy = lerp(266, 336, t);
    }
  } else if (step === 2) {
    if (p < 0.16) {
      // Jump up to grab '3' under 5
      const t = easeOutCubic(p / 0.16);
      jx = X_SPLIT_L;
      jy = lerp(336, 226, t);
      jCarryBlocks = true;
    } else if (p < 0.42) {
      // Physically carry '3' over to 13's side!
      const t = easeInOutCubic((p - 0.16) / 0.26);
      jx = lerp(X_SPLIT_L, 108, t);
      jy = lerp(226, 182, t) - Math.sin(t * Math.PI) * 10;
      jCarryBlocks = true;
    } else if (p < 0.72) {
      // Step slightly left while red grouping loop unites 13 - 3 -> gold '10'!
      const t = easeOutCubic(clamp01((p - 0.42) / 0.16));
      jx = lerp(108, 46, t);
      jy = lerp(182, 198, t);
      jArmsUp = p >= 0.58;
    } else {
      // Hop cleanly across under '2' at (224, 336) ready for Step 3!
      const t = easeInOutCubic((p - 0.72) / 0.28);
      jx = lerp(46, X_SPLIT_R, t);
      jy = lerp(198, 336, t) - Math.sin(t * Math.PI) * 18;
    }
  } else if (step === 3) {
    if (p < 0.18) {
      // Jump up to grab '2' under 5
      const t = easeOutCubic(p / 0.18);
      jx = X_SPLIT_R;
      jy = lerp(336, 226, t);
      jCarryBlocks = true;
    } else if (p < 0.46) {
      // Physically carry '2' left over next to gold '10'!
      const t = easeInOutCubic((p - 0.18) / 0.28);
      jx = lerp(X_SPLIT_R, 158, t);
      jy = lerp(226, 240, t) - Math.sin(t * Math.PI) * 10;
      jCarryBlocks = true;
    } else if (p < 0.72) {
      // Step back to watch 10 - 2 flash and transform into gold '8'!
      const t = easeOutCubic(clamp01((p - 0.46) / 0.16));
      jx = lerp(158, 212, t);
      jy = lerp(240, 270, t);
      jArmsUp = p >= 0.7;
    } else {
      // Land beside gold '8' ready to scoop it in Step 4!
      const t = easeInOutCubic((p - 0.72) / 0.28);
      jx = lerp(212, 174, t);
      jy = lerp(270, 298, t);
      jArmsUp = true;
    }
  } else if (step === 4) {
    if (p < 0.16) {
      // Grab gold '8' at (128, 282)
      const t = easeOutCubic(p / 0.16);
      jx = lerp(174, 128, t);
      jy = lerp(298, 286, t) - Math.sin(t * Math.PI) * 10;
      jCarryBlocks = true;
    } else if (p < 0.38) {
      // Physically carry gold '8' up-right straight into Answer Slot [ ]!
      const t = easeInOutCubic((p - 0.16) / 0.22);
      jx = lerp(128, X_ANS, t);
      jy = lerp(286, EQ_Y + 14, t) - Math.sin(t * Math.PI) * 12;
      jCarryBlocks = true;
    } else if (p < 0.56) {
      // Land cleanly on right grass (286, 336) for bright calculation-complete hold!
      const t = easeInOutCubic((p - 0.38) / 0.18);
      jx = lerp(X_ANS, 286, t);
      jy = lerp(EQ_Y + 14, 336, t);
      jArmsUp = true;
    } else if (p < 0.72) {
      jx = 286;
      jy = 336;
      jArmsUp = true;
    } else {
      const jumpLoop = Math.sin(((p - 0.72) / 0.28) * Math.PI * 2);
      jx = 286;
      jy = 334 - Math.abs(jumpLoop) * 14;
      jArmsUp = true;
    }
  }

  // --------------------------------------------------------------------------
  // 2. Beat Visual Flags
  // --------------------------------------------------------------------------
  const showWrongTwo = step === 1 && p >= 0.05 && p < 0.47;
  const wrongTwoFlyT = step === 1 && p >= 0.33 ? clamp01((p - 0.33) / 0.14) : 0;
  const wrongTwoX = X_ANS - easeInOutCubic(wrongTwoFlyT) * 260;
  const wrongTwoY = EQ_Y - Math.sin(wrongTwoFlyT * Math.PI) * 85 - wrongTwoFlyT * 40;
  const wrongTwoRot = -wrongTwoFlyT * 540;
  const showBonkStar = step === 1 && p >= 0.31 && p < 0.42;

  const sX = jx - 10;
  const sY = jy + 14;
  const bonkCurve = (() => {
    const t = bonkExt;
    const cpx = 294;
    const cpy = 224;
    const endTx = X_ANS + 10;
    const endTy = EQ_Y - 10;
    const q0x = lerp(sX, cpx, t);
    const q0y = lerp(sY, cpy, t);
    const q1x = lerp(cpx, endTx, t);
    const q1y = lerp(cpy, endTy, t);
    return {
      p0x: sX,
      p0y: sY,
      cpx: q0x,
      cpy: q0y,
      endX: lerp(q0x, q1x, t),
      endY: lerp(q0y, q1y, t),
    };
  })();

  // Highlight matching '3' inside '13'
  const showThreeMatchGlow =
    (step === 1 && p >= 0.56) || (step === 2 && p < 0.58);

  // Gentler 'ㅅ' split under '5' -> 3 & 2
  const splitDrawT = step === 1 ? clamp01((p - 0.7) / 0.12) : step >= 2 ? 1 : 0;
  const showSplitThreeStatic = (step === 1 && p >= 0.8) || (step === 2 && p < 0.16);
  const showSplitThreeGhost = (step === 2 && p >= 0.16) || step >= 3;
  const showSplitTwoStatic = (step === 1 && p >= 0.8) || step === 2 || (step === 3 && p < 0.18);
  const showSplitTwoGhost = (step === 3 && p >= 0.18) || step >= 4;

  // Step 2: J-man carries '3' to 13's side -> 13 - 3 -> gold '10'
  const carryingThree = step === 2 && p >= 0.16 && p < 0.42;
  const settledThreeAt13 = (step === 2 && p >= 0.42) || step >= 3;
  const threePosX = carryingThree ? jx : 96;
  const threePosY = carryingThree ? jy - 24 : 186;
  const showRedLoop13Minus3 = (step === 2 && p >= 0.42) || step >= 3;
  const showTenPill = (step === 2 && p >= 0.58) || step >= 3;
  const tenPopT = step === 2 ? easeOutCubic(clamp01((p - 0.58) / 0.16)) : 1;

  // Step 3: J-man carries '2' beside '10' -> 10 - 2 -> gold '8'
  const carryingTwo = step === 3 && p >= 0.18 && p < 0.46;
  const settledTwoAt10 = (step === 3 && p >= 0.46) || step >= 4;
  const twoPosX = carryingTwo ? jx : 154;
  const twoPosY = carryingTwo ? jy - 24 : 238;
  const showTenMinusBadge = (step === 3 && p >= 0.46) || step >= 4;
  const blinkTenMinusTwo = step === 3 && p >= 0.48 && p < 0.7;
  const subPulseScale = blinkTenMinusTwo ? (blinkOn ? 1.14 : 1.0) : 1;

  // Gold '8' badge -> carried by J-man into Answer Slot [8]
  const showFloatingEight = (step === 3 && p >= 0.7) || (step === 4 && p < 0.38);
  const carryingEight = step === 4 && p >= 0.16 && p < 0.38;
  const eightPosX = carryingEight ? jx : 122;
  const eightPosY = carryingEight ? jy - 22 : 286;

  const ansSettled = step === 4 && p >= 0.38;
  const ansBurst = step === 4 && p >= 0.38 && p < 0.52;

  return (
    <g>
      {/* Top Horizontal Equation: 13 - 5 = [8] */}
      <text
        x={X13}
        y={EQ_Y}
        textAnchor="middle"
        className="font-mono-num font-bold"
        fontSize="44"
        fill={isChampion ? '#FFFFFF' : INK}
        stroke={isChampion ? INK : '#FFFFFF'}
        strokeWidth="6"
        paintOrder="stroke"
      >
        13
      </text>

      {/* Golden Ring Highlighting the Matching '3' inside '13' */}
      {showThreeMatchGlow && (
        <g transform={`translate(${X13 + 12}, ${EQ_Y - 15})`}>
          <circle
            cx="0"
            cy="0"
            r="17"
            fill="rgba(250, 204, 21, 0.25)"
            stroke="#D97706"
            strokeWidth="2.6"
            strokeDasharray="4 3"
          />
        </g>
      )}

      <text
        x={X_MINUS}
        y={EQ_Y - 2}
        textAnchor="middle"
        className="font-mono-num font-bold"
        fontSize="32"
        fill={isChampion ? '#CBD5E1' : INK}
        stroke={isChampion ? INK : '#FFFFFF'}
        strokeWidth="5"
        paintOrder="stroke"
      >
        -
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

      {/* Answer Slot -> Wrong 2 (knocked away) -> Settled Emerald 8 */}
      {!ansSettled && (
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
      )}

      {showWrongTwo && (
        <g transform={`translate(${wrongTwoX}, ${wrongTwoY}) rotate(${wrongTwoRot})`}>
          {step === 1 && p >= 0.22 && wrongTwoFlyT < 0.25 && (
            <rect
              x="-24"
              y="-38"
              width="48"
              height="44"
              rx="8"
              fill={blinkOn ? 'rgba(239, 68, 68, 0.24)' : 'rgba(239, 68, 68, 0.1)'}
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
            fill="#DC2626"
            stroke="#FFFFFF"
            strokeWidth="6"
            paintOrder="stroke"
          >
            2
          </text>
        </g>
      )}

      {showBonkStar && (
        <g transform={`translate(${X_ANS}, ${EQ_Y - 14})`}>
          <polygon
            points="0,-18 6,-6 19,-9 9,1 18,11 5,7 0,18 -6,7 -19,11 -9,1 -18,-9 -6,-6"
            fill="#FEF08A"
            stroke="#EF4444"
            strokeWidth="2.2"
          />
        </g>
      )}

      {ansSettled && (
        <g>
          {ansBurst && (
            <circle cx={X_ANS} cy={EQ_Y - 14} r="30" fill="#FEF08A" opacity="0.55" />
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
            8
          </text>
        </g>
      )}

      {/* Gentler 'ㅅ' Split Symbol Under '5' (3 & 2) */}
      {splitDrawT > 0 && (
        <g>
          <line
            x1={X5 - 6}
            y1="158"
            x2={lerp(X5 - 6, X_SPLIT_L + 6, splitDrawT)}
            y2={lerp(158, 190, splitDrawT)}
            stroke={isChampion ? '#FCA5A5' : '#DC2626'}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <line
            x1={X5 + 6}
            y1="158"
            x2={lerp(X5 + 6, X_SPLIT_R - 6, splitDrawT)}
            y2={lerp(158, 190, splitDrawT)}
            stroke={isChampion ? '#93C5FD' : BLUE_1F}
            strokeWidth="3.2"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* Split '3' under left branch (moves out when J-man picks it up!) */}
      {showSplitThreeStatic && (
        <g transform={`translate(${X_SPLIT_L}, ${Y_SPLIT_NUM})`}>
          <circle cx="0" cy="-9" r="15" fill="#FEF08A" opacity="0.7" />
          <text
            x="0"
            y="0"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="26"
            fill="#DC2626"
            stroke="#FFFFFF"
            strokeWidth="4.5"
            paintOrder="stroke"
          >
            3
          </text>
        </g>
      )}
      {showSplitThreeGhost && (
        <g transform={`translate(${X_SPLIT_L}, ${Y_SPLIT_NUM})`} opacity="0.35">
          <circle
            cx="0"
            cy="-9"
            r="13"
            fill="none"
            stroke={isChampion ? '#FCA5A5' : '#DC2626'}
            strokeWidth="1.8"
            strokeDasharray="3 3"
          />
          <text
            x="0"
            y="0"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="22"
            fill={isChampion ? '#FCA5A5' : '#DC2626'}
          >
            3
          </text>
        </g>
      )}

      {/* Split '2' under right branch (moves out when J-man picks it up!) */}
      {showSplitTwoStatic && (
        <g transform={`translate(${X_SPLIT_R}, ${Y_SPLIT_NUM})`}>
          <text
            x="0"
            y="0"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="26"
            fill={isChampion ? '#93C5FD' : BLUE_1F}
            stroke={isChampion ? INK : '#FFFFFF'}
            strokeWidth="4.5"
            paintOrder="stroke"
          >
            2
          </text>
        </g>
      )}
      {showSplitTwoGhost && (
        <g transform={`translate(${X_SPLIT_R}, ${Y_SPLIT_NUM})`} opacity="0.35">
          <circle
            cx="0"
            cy="-9"
            r="13"
            fill="none"
            stroke={isChampion ? '#93C5FD' : BLUE_1F}
            strokeWidth="1.8"
            strokeDasharray="3 3"
          />
          <text
            x="0"
            y="0"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="22"
            fill={isChampion ? '#93C5FD' : BLUE_1F}
          >
            2
          </text>
        </g>
      )}

      {/* Red Grouping Loop Uniting 13 and Carried '- 3' */}
      {showRedLoop13Minus3 && (
        <ellipse
          cx="88"
          cy="154"
          rx="34"
          ry="42"
          fill={isChampion ? 'rgba(220, 38, 38, 0.14)' : 'rgba(254, 226, 226, 0.38)'}
          stroke={isChampion ? '#FCA5A5' : '#DC2626'}
          strokeWidth="2.8"
          strokeDasharray="5 3"
        />
      )}

      {/* Carried / Settled '- 3' beside '13' */}
      {(carryingThree || settledThreeAt13) && (
        <g transform={`translate(${threePosX}, ${threePosY})`}>
          <rect
            x="-23"
            y="-18"
            width="46"
            height="24"
            rx="11"
            fill={isChampion ? '#7F1D1D' : '#FEE2E2'}
            stroke={isChampion ? '#FCA5A5' : '#DC2626'}
            strokeWidth="2.2"
          />
          <text
            x="0"
            y="0"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="18"
            fill={isChampion ? '#FFFFFF' : '#B91C1C'}
          >
            - 3
          </text>
        </g>
      )}

      {/* Gold '10' Pill Result of 13 - 3 = 10 */}
      {showTenPill && (
        <g
          transform={`translate(88, 232) scale(${
            (0.6 + tenPopT * 0.4) * (blinkTenMinusTwo ? subPulseScale : 1)
          })`}
        >
          {blinkTenMinusTwo && (
            <circle cx="0" cy="0" r="24" fill="#FEF08A" opacity={blinkOn ? 0.85 : 0.35} />
          )}
          <rect
            x="-22"
            y="-14"
            width="44"
            height="27"
            rx="12"
            fill={blinkTenMinusTwo && blinkOn ? '#FDE047' : isChampion ? '#1E293B' : '#FEF08A'}
            stroke={isChampion ? GOLD_SUM : '#D97706'}
            strokeWidth="2.4"
          />
          <text
            x="0"
            y="5.5"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="18"
            fill={isChampion ? GOLD_SUM : '#B45309'}
          >
            10
          </text>
        </g>
      )}

      {/* Blue '-' Badge Between 10 and Carried 2 */}
      {showTenMinusBadge && (
        <g transform={`translate(124, 232) scale(${blinkTenMinusTwo ? subPulseScale : 1})`}>
          {blinkTenMinusTwo && (
            <circle cx="0" cy="0" r="15" fill="#FEF08A" opacity={blinkOn ? 0.85 : 0.35} />
          )}
          <circle
            cx="0"
            cy="0"
            r="11"
            fill={blinkTenMinusTwo && blinkOn ? '#FDE047' : isChampion ? '#1E3A8A' : '#DBEAFE'}
            stroke={isChampion ? '#93C5FD' : BLUE_1F}
            strokeWidth="2.2"
          />
          <text
            x="0"
            y="5.5"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="18"
            fill={blinkTenMinusTwo && blinkOn ? '#B45309' : isChampion ? '#FFFFFF' : '#1D4ED8'}
          >
            -
          </text>
        </g>
      )}

      {/* Carried / Settled '2' Beside '10' */}
      {(carryingTwo || settledTwoAt10) && (
        <g
          transform={`translate(${twoPosX}, ${twoPosY}) scale(${
            settledTwoAt10 && blinkTenMinusTwo ? subPulseScale : 1
          })`}
        >
          {settledTwoAt10 && blinkTenMinusTwo && (
            <circle cx="0" cy="-7" r="18" fill="#FEF08A" opacity={blinkOn ? 0.85 : 0.35} />
          )}
          <rect
            x="-15"
            y="-19"
            width="30"
            height="25"
            rx="11"
            fill={
              settledTwoAt10 && blinkTenMinusTwo && blinkOn
                ? '#FDE047'
                : isChampion
                ? '#1E3A8A'
                : '#DBEAFE'
            }
            stroke={isChampion ? '#93C5FD' : BLUE_1F}
            strokeWidth="2.2"
          />
          <text
            x="0"
            y="-1"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="18"
            fill={
              settledTwoAt10 && blinkTenMinusTwo && blinkOn
                ? '#B45309'
                : isChampion
                ? '#FFFFFF'
                : '#1D4ED8'
            }
          >
            2
          </text>
        </g>
      )}

      {/* Gold '8' Badge (10 - 2 = 8) Carried by J-man Into Answer Slot */}
      {showFloatingEight && (
        <g transform={`translate(${eightPosX}, ${eightPosY})`}>
          <circle cx="0" cy="-8" r="20" fill="#FEF08A" stroke="#D97706" strokeWidth="2.2" />
          <text
            x="0"
            y="0"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="24"
            fill="#B45309"
          >
            8
          </text>
        </g>
      )}

      {/* Stretchy 꿀밤 Arm Punching Wrong '2' */}
      {step === 1 && bonkExt > 0.02 && (
        <g>
          <path
            d={`M ${bonkCurve.p0x} ${bonkCurve.p0y} Q ${bonkCurve.cpx} ${bonkCurve.cpy} ${bonkCurve.endX} ${bonkCurve.endY}`}
            fill="none"
            stroke={INK}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle
            cx={bonkCurve.endX}
            cy={bonkCurve.endY}
            r="7"
            fill="#FDE047"
            stroke={INK}
            strokeWidth="2.2"
          />
        </g>
      )}

      {/* Champion Sparkles */}
      {isChampion && (
        <g>
          {[
            { x: 56, y: 120 },
            { x: 102, y: 242 },
            { x: 312, y: 112 },
            { x: 266, y: 242 },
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
        sweat: jSweat,
        hideLeftArm: step === 1 && bonkExt > 0.02,
      })}
    </g>
  );
}

// ============================================================================
// VERTICAL BORROW PUNCH SUBTRACTION RENDERER (1-2-6-09: 23 - 7 = 16)
// ============================================================================
function renderBorrowSub2Scene(
  step: number,
  p: number,
  isChampion: boolean,
  blinkOn: boolean
) {
  const BX_TENS = 154;
  const BX_ONES = 202;
  const BX_MINUS = 110;
  const TOP_Y = 168;
  const BOT_Y = 224;
  const BAR_Y = 238;
  const ANS_Y = 288;
  const TEN_Y = 114;

  // --------------------------------------------------------------------------
  // 1. J-man Acting & Punching [십] '2' -> '1'
  // --------------------------------------------------------------------------
  let jx = 286;
  let jy = 336;
  let jrot = 0;
  const jScaleX = 0.74;
  const jScaleY = 0.74;
  let jArmsUp = false;
  let jHoldingSign = false;
  let jPunchProgress: number | null = null;
  let jSweat = false;
  let bonkExt = 0;

  let droppedSign: { x: number; y: number; rot: number; opacity: number } | null = null;

  if (step === 0) {
    jx = 286;
    jy = 336 + Math.sin(p * Math.PI * 2) * 1.5;
  } else if (step === 1) {
    if (p < 0.24) {
      jx = 286;
      jy = 336;
      jSweat = p >= 0.08;
    } else if (p < 0.62) {
      jx = 286;
      jy = 336;
      jSweat = p < 0.44;
      if (p < 0.42) {
        bonkExt = easeOutCubic(clamp01((p - 0.28) / 0.14));
      } else if (p < 0.58) {
        bonkExt = 1 - easeInOutCubic(clamp01((p - 0.44) / 0.14));
      }
      jArmsUp = p >= 0.58;
    } else {
      const liftT = clamp01((p - 0.62) / 0.14);
      jx = 286;
      jy = 336 - Math.sin(liftT * Math.PI) * 10;
      jHoldingSign = true;
    }
  } else if (step === 2) {
    // Toss signboard -> jump left of [십] '2' -> punch! -> 2 turns to 1 & 10 moves to [일]
    if (p < 0.1) {
      const t = easeOutCubic(p / 0.1);
      jx = 286;
      jy = 336;
      jrot = lerp(4, -6, Math.sin(t * Math.PI));
      droppedSign = {
        x: lerp(272, 180, t),
        y: lerp(344, 384, t) - Math.sin(t * Math.PI) * 18,
        rot: lerp(-10, -76, t),
        opacity: 1,
      };
    } else if (p < 0.26) {
      const t = easeOutCubic((p - 0.1) / 0.16);
      jx = lerp(286, 108, t);
      jy = lerp(336, 150, t) - Math.sin(t * Math.PI) * 20;
      jrot = lerp(0, -8, t);
      jPunchProgress = 0;
      droppedSign = {
        x: 180,
        y: 384,
        rot: -76,
        opacity: clamp01(1 - (p - 0.14) / 0.12),
      };
    } else if (p < 0.48) {
      const t = (p - 0.26) / 0.22;
      jx = 108;
      jy = 150;
      jrot = t < 0.4 ? lerp(-8, 12, t / 0.4) : lerp(12, 0, (t - 0.4) / 0.6);
      jPunchProgress = t < 0.4 ? easeOutCubic(t / 0.4) : 1 - easeInOutCubic((t - 0.4) / 0.6);
    } else if (p < 0.78) {
      const t = easeInOutCubic((p - 0.48) / 0.3);
      jx = lerp(108, 286, t);
      jy = lerp(150, 336, t);
      jrot = 0;
      jArmsUp = t >= 0.65;
    } else {
      jx = 286;
      jy = 336;
      jArmsUp = true;
    }
  } else if (step === 3) {
    jx = 286;
    jy = 336;
  } else if (step === 4) {
    if (p < 0.78) {
      jx = 286;
      jy = 336;
      jArmsUp = p >= 0.28;
    } else {
      const jumpLoop = Math.sin(((p - 0.78) / 0.22) * Math.PI * 2);
      jx = 286;
      jy = 334 - Math.abs(jumpLoop) * 14;
      jArmsUp = true;
    }
  }

  // --------------------------------------------------------------------------
  // 2. Beat Visual Flags
  // --------------------------------------------------------------------------
  // Wrong '4' (7 - 3 = 4) pops in [일] answer -> knocked flying away!
  const showWrongFour = step === 1 && p >= 0.06 && p < 0.58;
  const wrongFourFlyT = step === 1 && p >= 0.4 ? clamp01((p - 0.4) / 0.18) : 0;
  const wrongFourX = BX_ONES - easeInOutCubic(wrongFourFlyT) * 260;
  const wrongFourY = ANS_Y - Math.sin(wrongFourFlyT * Math.PI) * 90 - wrongFourFlyT * 45;
  const wrongFourRot = -wrongFourFlyT * 540;
  const showBonkStar = step === 1 && p >= 0.38 && p < 0.49;

  const sX = jx - 10;
  const sY = jy + 14;
  const bonkCurve = (() => {
    const t = bonkExt;
    const cpx = 266;
    const cpy = 294;
    const endTx = BX_ONES + 12;
    const endTy = ANS_Y - 14;
    const q0x = lerp(sX, cpx, t);
    const q0y = lerp(sY, cpy, t);
    const q1x = lerp(cpx, endTx, t);
    const q1y = lerp(cpy, endTy, t);
    return {
      p0x: sX,
      p0y: sY,
      cpx: q0x,
      cpy: q0y,
      endX: lerp(q0x, q1x, t),
      endY: lerp(q0y, q1y, t),
    };
  })();

  // Punch hits '2' -> slashed + red '1' above -> 10 slides to [일] above 3
  const showTensHitStar = step === 2 && p >= 0.3 && p < 0.44;
  const tensSlashed = (step === 2 && p >= 0.34) || step >= 3;
  const showBorrowTen = (step === 2 && p >= 0.48) || step >= 3;
  const borrowSlideT = step === 2 ? easeInOutCubic(clamp01((p - 0.48) / 0.24)) : 1;
  const tenCurX = lerp(BX_TENS, BX_ONES, borrowSlideT);
  const tenCurY = lerp(126, TEN_Y, borrowSlideT) - Math.sin(borrowSlideT * Math.PI) * 14;

  // Blue downward parabolic arrow (10 -> 7) + '-' badge
  const blueArrowDrawT = step === 3 ? clamp01((p - 0.04) / 0.24) : step === 4 ? 1 : 0;
  const showBlueMinusBadge = (step === 3 && p >= 0.2) || step === 4;

  // Red '3' (10 - 7 = 3)
  const showResultThree = (step === 3 && p >= 0.34) || step === 4;
  const resultThreePopT = step === 3 ? easeOutCubic(clamp01((p - 0.34) / 0.12)) : 1;

  // Red upward parabolic arrow (red 3 -> top 3) + '+' badge
  const redArrowDrawT = step === 3 ? clamp01((p - 0.6) / 0.24) : step === 4 ? 1 : 0;
  const showRedPlusBadge = (step === 3 && p >= 0.76) || step === 4;

  // Red 3, +, top 3 blink together -> emerald '6' lands in [일], then '1' drops into [십] -> '16'!
  const blinkAddGroup = step === 4 && p < 0.44;
  const groupPulseScale = blinkAddGroup ? (blinkOn ? 1.15 : 1.0) : 1;
  const onesSettled = step === 4 && p >= 0.26;
  const onesBurst = step === 4 && p >= 0.26 && p < 0.42;

  const tensDropT = step === 4 ? easeInOutCubic(clamp01((p - 0.46) / 0.18)) : 0;
  const tensSettled = step === 4 && p >= 0.64;
  const tensBurst = step === 4 && p >= 0.64 && p < 0.76;

  return (
    <g>
      {/* Discarded "못 빼면 10 빌려!" signboard dropped to middle ground */}
      {droppedSign && droppedSign.opacity > 0.02 && (
        <g opacity={droppedSign.opacity}>
          {renderBigNumberSignboard(
            droppedSign.x,
            droppedSign.y,
            droppedSign.rot,
            0.78,
            '못 빼면 10 빌려!'
          )}
        </g>
      )}

      {/* Top Tens Digit: 2 (slashed after punch -> red 1 above) */}
      <text
        x={BX_TENS}
        y={TOP_Y}
        textAnchor="middle"
        className="font-mono-num font-bold"
        fontSize="44"
        fill={tensSlashed ? (isChampion ? '#64748B' : '#94A3B8') : isChampion ? '#FFFFFF' : INK}
        stroke={isChampion ? INK : '#FFFFFF'}
        strokeWidth="6"
        paintOrder="stroke"
      >
        2
      </text>
      {tensSlashed && (
        <g>
          <line
            x1={BX_TENS - 15}
            y1={TOP_Y - 4}
            x2={BX_TENS + 15}
            y2={TOP_Y - 30}
            stroke="#EF4444"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
          <text
            x={BX_TENS}
            y="122"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="18"
            fill={isChampion ? '#FCA5A5' : '#DC2626'}
            stroke={isChampion ? INK : '#FFFFFF'}
            strokeWidth="3.5"
            paintOrder="stroke"
          >
            1
          </text>
        </g>
      )}

      {/* Top Ones Digit: 3 */}
      <g transform={`translate(${BX_ONES}, ${TOP_Y}) scale(${blinkAddGroup ? groupPulseScale : 1})`}>
        {blinkAddGroup && (
          <circle
            cx="0"
            cy="-15"
            r="24"
            fill="#FEF08A"
            opacity={blinkOn ? 0.85 : 0.35}
          />
        )}
        <text
          x="0"
          y="0"
          textAnchor="middle"
          className="font-mono-num font-bold"
          fontSize="44"
          fill={
            blinkAddGroup && blinkOn
              ? '#D97706'
              : isChampion
              ? '#FFFFFF'
              : INK
          }
          stroke={isChampion ? INK : '#FFFFFF'}
          strokeWidth="6"
          paintOrder="stroke"
        >
          3
        </text>
      </g>

      {/* Minus Operator: '-' */}
      <text
        x={BX_MINUS}
        y={BOT_Y - 4}
        textAnchor="middle"
        className="font-mono-num font-bold"
        fontSize="32"
        fill={isChampion ? '#CBD5E1' : INK}
        stroke={isChampion ? INK : '#FFFFFF'}
        strokeWidth="5"
        paintOrder="stroke"
      >
        -
      </text>

      {/* Bottom Ones Digit: 7 */}
      <text
        x={BX_ONES}
        y={BOT_Y}
        textAnchor="middle"
        className="font-mono-num font-bold"
        fontSize="44"
        fill={isChampion ? '#93C5FD' : BLUE_1F}
        stroke={isChampion ? INK : '#FFFFFF'}
        strokeWidth="6"
        paintOrder="stroke"
      >
        7
      </text>

      {/* Punch POW Burst on [십] '2' */}
      {showTensHitStar && (
        <g transform={`translate(${BX_TENS - 8}, 150)`}>
          <polygon
            points="0,-16 5,-5 17,-8 8,1 16,10 4,6 0,16 -5,6 -17,10 -8,1 -16,-8 -5,-5"
            fill="#FEF08A"
            stroke="#EF4444"
            strokeWidth="2.2"
          />
        </g>
      )}

      {/* Borrowed '10' Moving Into [일] Above '3' */}
      {showBorrowTen && (
        <g transform={`translate(${tenCurX}, ${tenCurY})`}>
          <rect
            x="-20"
            y="-14"
            width="40"
            height="25"
            rx="11"
            fill={isChampion ? '#1E293B' : '#FEF08A'}
            stroke={isChampion ? GOLD_SUM : '#D97706'}
            strokeWidth="2.2"
          />
          <text
            x="0"
            y="4.5"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="16.5"
            fill={isChampion ? GOLD_SUM : '#B45309'}
          >
            10
          </text>
        </g>
      )}

      {/* Blue Downward Parabolic Arrow From 10 Down to 7 (pathLength=100) */}
      {blueArrowDrawT > 0 && (
        <g>
          <path
            d="M 226 108 C 344 114, 344 210, 226 214"
            fill="none"
            stroke={isChampion ? '#93C5FD' : BLUE_1F}
            strokeWidth="3.2"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray={blueArrowDrawT < 1 ? 100 : undefined}
            strokeDashoffset={blueArrowDrawT < 1 ? 100 * (1 - blueArrowDrawT) : undefined}
          />
          {blueArrowDrawT >= 0.92 && (
            <polygon
              points="219,214 231,208 230,220"
              fill={isChampion ? '#93C5FD' : BLUE_1F}
            />
          )}
        </g>
      )}
      {showBlueMinusBadge && (
        <g transform="translate(314, 152)">
          <circle
            cx="0"
            cy="0"
            r="11.5"
            fill={isChampion ? '#1E3A8A' : '#DBEAFE'}
            stroke={isChampion ? '#93C5FD' : BLUE_1F}
            strokeWidth="2.2"
          />
          <text
            x="0"
            y="5.5"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="18"
            fill={isChampion ? '#FFFFFF' : '#1D4ED8'}
          >
            -
          </text>
        </g>
      )}

      {/* Result '3' (10 - 7 = 3) in RED! */}
      {showResultThree && (
        <g
          transform={`translate(266, 198) scale(${
            (0.6 + resultThreePopT * 0.4) * (blinkAddGroup ? groupPulseScale : 1)
          })`}
        >
          {blinkAddGroup && (
            <circle cx="0" cy="-8" r="18" fill="#FEF08A" opacity={blinkOn ? 0.85 : 0.35} />
          )}
          <text
            x="0"
            y="0"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="24"
            fill={
              blinkAddGroup && blinkOn
                ? '#D97706'
                : isChampion
                ? '#FCA5A5'
                : '#DC2626'
            }
            stroke={isChampion ? INK : '#FFFFFF'}
            strokeWidth="4.5"
            paintOrder="stroke"
          >
            3
          </text>
        </g>
      )}

      {/* Red Upward Parabolic Arrow From Result 3 Up to Top 3 */}
      {redArrowDrawT > 0 && (
        <g>
          <path
            d="M 264 176 Q 256 142 226 156"
            fill="none"
            stroke={isChampion ? '#FCA5A5' : '#DC2626'}
            strokeWidth="3"
            strokeLinecap="round"
            pathLength={100}
            strokeDasharray={redArrowDrawT < 1 ? 100 : undefined}
            strokeDashoffset={redArrowDrawT < 1 ? 100 * (1 - redArrowDrawT) : undefined}
          />
          {redArrowDrawT >= 0.9 && (
            <polygon
              points="219,158 228,149 231,161"
              fill={isChampion ? '#FCA5A5' : '#DC2626'}
            />
          )}
        </g>
      )}
      {showRedPlusBadge && (
        <g transform={`translate(252, 145) scale(${blinkAddGroup ? groupPulseScale : 1})`}>
          {blinkAddGroup && (
            <circle cx="0" cy="0" r="15" fill="#FEF08A" opacity={blinkOn ? 0.85 : 0.35} />
          )}
          <circle
            cx="0"
            cy="0"
            r="10.5"
            fill={blinkAddGroup && blinkOn ? '#FEF08A' : isChampion ? '#7F1D1D' : '#FEE2E2'}
            stroke={blinkAddGroup && blinkOn ? '#D97706' : isChampion ? '#FCA5A5' : '#DC2626'}
            strokeWidth="2.2"
          />
          <text
            x="0"
            y="5"
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="16"
            fill={blinkAddGroup && blinkOn ? '#B45309' : isChampion ? '#FFFFFF' : '#DC2626'}
          >
            +
          </text>
        </g>
      )}

      {/* Horizontal Subtraction Bar */}
      <line
        x1="92"
        y1={BAR_Y}
        x2="244"
        y2={BAR_Y}
        stroke={isChampion ? INK : '#FFFFFF'}
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <line
        x1="92"
        y1={BAR_Y}
        x2="244"
        y2={BAR_Y}
        stroke={isChampion ? GOLD_SUM : INK}
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Deliberate Student Trap Wrong '4' (7 - 3 = 4) -> Knocked Flying Away! */}
      {showWrongFour && (
        <g transform={`translate(${wrongFourX}, ${wrongFourY}) rotate(${wrongFourRot})`}>
          {step === 1 && p >= 0.24 && wrongFourFlyT < 0.25 && (
            <rect
              x="-24"
              y="-38"
              width="48"
              height="44"
              rx="8"
              fill={blinkOn ? 'rgba(239, 68, 68, 0.24)' : 'rgba(239, 68, 68, 0.1)'}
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
            fontSize="46"
            fill="#DC2626"
            stroke="#FFFFFF"
            strokeWidth="6"
            paintOrder="stroke"
          >
            4
          </text>
        </g>
      )}

      {/* 꿀밤 Impact Star When Punching Wrong '4' */}
      {showBonkStar && (
        <g transform={`translate(${BX_ONES + 4}, ${ANS_Y - 14})`}>
          <polygon
            points="0,-18 6,-6 19,-9 9,1 18,11 5,7 0,18 -6,7 -19,11 -9,1 -18,-9 -6,-6"
            fill="#FEF08A"
            stroke="#EF4444"
            strokeWidth="2.2"
          />
        </g>
      )}

      {/* Dropping Tens '1' Into [십] Answer Box */}
      {step === 4 && p >= 0.46 && p < 0.64 && (
        <text
          x={BX_TENS}
          y={lerp(122, ANS_Y, tensDropT)}
          textAnchor="middle"
          className="font-mono-num font-bold"
          fontSize={lerp(22, 46, tensDropT)}
          fill="#DC2626"
          stroke="#FFFFFF"
          strokeWidth="5"
          paintOrder="stroke"
        >
          1
        </text>
      )}

      {/* Settled Answer Digits: '1' at [십] and '6' at [일] */}
      {tensSettled && (
        <g>
          {tensBurst && (
            <circle cx={BX_TENS} cy={ANS_Y - 16} r="26" fill="#FEF08A" opacity="0.55" />
          )}
          <text
            x={BX_TENS}
            y={ANS_Y}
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
      {onesSettled && (
        <g>
          {onesBurst && (
            <circle cx={BX_ONES} cy={ANS_Y - 16} r="28" fill="#FEF08A" opacity="0.55" />
          )}
          <text
            x={BX_ONES}
            y={ANS_Y}
            textAnchor="middle"
            className="font-mono-num font-bold"
            fontSize="46"
            fill={isChampion ? GOLD_SUM : EMERALD}
            stroke={isChampion ? INK : '#FFFFFF'}
            strokeWidth="6"
            paintOrder="stroke"
          >
            6
          </text>
        </g>
      )}

      {/* Stretchy 꿀밤 Arm Punching Wrong '4' */}
      {step === 1 && bonkExt > 0.02 && (
        <g>
          <path
            d={`M ${bonkCurve.p0x} ${bonkCurve.p0y} Q ${bonkCurve.cpx} ${bonkCurve.cpy} ${bonkCurve.endX} ${bonkCurve.endY}`}
            fill="none"
            stroke={INK}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle
            cx={bonkCurve.endX}
            cy={bonkCurve.endY}
            r="7"
            fill="#FDE047"
            stroke={INK}
            strokeWidth="2.2"
          />
        </g>
      )}

      {/* Champion Sparkles */}
      {isChampion && (
        <g>
          {[
            { x: 64, y: 158 },
            { x: 96, y: 242 },
            { x: 304, y: 118 },
            { x: 268, y: 262 },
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
        holdingSignPose: jHoldingSign,
        signLabel: '못 빼면 10 빌려!',
        punchProgress: jPunchProgress,
        sweat: jSweat,
        hideLeftArm: step === 1 && bonkExt > 0.02,
      })}
    </g>
  );
}

// ============================================================================
// 1-2-3-05: 23 + 4 = 27 (세로셈 자리 맞춤 함정 — 1-2-6-05 바이블 스타일)
// ============================================================================
function renderAlign23Plus4Scene(
  step: number,
  p: number,
  isChampion: boolean,
  blinkOn: boolean
) {
  let jx = 286;
  let jy = 336;
  let jrot = 0;
  const jScaleX = 0.74;
  const jScaleY = 0.74;
  let jArmsUp = false;
  let jHoldingSign = false;
  let jCarryPadlock = false;
  let jSweat = false;
  let droppedSign: { x: number; y: number; rot: number; opacity: number } | null = null;
  let lockPos: { x: number; y: number; scale: number; rotate: number } | null = null;
  let bonkExt = 0;

  // Trap digit '4' under [십] (x = 174) causing 63 ❌
  const showWrongTrap = step === 1 && p >= 0.14 && p < 0.72;
  const wrongFlyT = step === 1 && p >= 0.56 ? easeOutCubic((p - 0.56) / 0.16) : 0;

  // Digit '4' x position: starts misaligned at [십] during step 0/1, then J-man moves it to [일] in step 2
  let fourX = COL_TENS_X;
  let fourY = 222;
  let showFour = true;
  if (step === 0) {
    fourX = COL_ONES_X;
    jx = 286;
    jy = 336 + Math.sin(p * Math.PI * 2) * 1.5;
    jHoldingSign = true;
    lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
  } else if (step === 1) {
    if (p < 0.12) {
      const t = easeOutCubic(p / 0.12);
      droppedSign = {
        x: lerp(272, 180, t),
        y: lerp(344, 384, t) - Math.sin(t * Math.PI) * 18,
        rot: lerp(-10, -76, t),
        opacity: 1,
      };
    } else {
      droppedSign = {
        x: 180,
        y: 384,
        rot: -76,
        opacity: p < 0.7 ? 1 : clamp01(1 - (p - 0.7) / 0.2),
      };
    }
    lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
    fourX = p < 0.58 ? COL_TENS_X : lerp(COL_TENS_X, 340, easeOutCubic((p - 0.58) / 0.18));
    fourY = p < 0.58 ? 222 : lerp(222, 130, easeOutCubic((p - 0.58) / 0.18));
    showFour = p < 0.74;
    jSweat = p >= 0.28 && p < 0.68;
    if (p >= 0.44 && p < 0.68) {
      const bt = (p - 0.44) / 0.24;
      bonkExt = bt < 0.5 ? easeOutCubic(bt / 0.5) : easeInOutCubic(1 - (bt - 0.5) / 0.5);
    }
    if (p >= 0.74) {
      showFour = true;
      fourX = 304;
      fourY = 304;
    }
  } else if (step === 2) {
    if (p < 0.14) {
      const t = easeInOutCubic(p / 0.14);
      jx = lerp(286, 232, t);
      jy = 336 - Math.sin(t * Math.PI) * 14;
      lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
      fourX = 304;
      fourY = 304;
    } else if (p < 0.34) {
      const t = easeOutCubic((p - 0.14) / 0.2);
      jx = lerp(232, 260, t);
      jy = lerp(336, 166, t) - Math.sin(t * Math.PI) * 18;
      jCarryPadlock = true;
      lockPos = {
        x: lerp(jx - 14, COL_ONES_X + 20, t),
        y: lerp(jy + 4, 134, t),
        scale: lerp(0.95, 1.02, t),
        rotate: 0,
      };
      fourX = 304;
      fourY = 304;
    } else if (p < 0.68) {
      const t = easeInOutCubic((p - 0.34) / 0.34);
      jx = lerp(260, 294, t);
      jy = lerp(166, 234, t) - Math.sin(t * Math.PI) * 10;
      fourX = lerp(304, COL_ONES_X, t);
      fourY = lerp(304, 222, t) - Math.sin(t * Math.PI) * 24;
      lockPos = { x: COL_ONES_X + 20, y: 134, scale: 1, rotate: 0 };
    } else {
      const t = easeInOutCubic((p - 0.68) / 0.32);
      jx = lerp(294, 286, t);
      jy = lerp(234, 336, t);
      jArmsUp = t > 0.6;
      fourX = COL_ONES_X;
      fourY = 222;
      lockPos = { x: COL_ONES_X + 20, y: 134, scale: 1, rotate: 0 };
    }
  } else if (step === 3) {
    fourX = COL_ONES_X;
    fourY = 222;
    lockPos = p < 0.6 ? { x: COL_ONES_X + 20, y: 134, scale: 0.94, rotate: 0 } : null;
    if (p < 0.4) {
      jx = 286;
      jy = 336;
      jArmsUp = p > 0.16;
    } else if (p < 0.72) {
      const t = Math.sin(((p - 0.4) / 0.32) * Math.PI);
      jx = 286;
      jy = 336 - t * 14;
      jArmsUp = true;
    }
  } else {
    fourX = COL_ONES_X;
    fourY = 222;
    const jumpLoop = Math.sin(p * Math.PI * 3);
    jx = 286;
    jy = 334 - Math.abs(jumpLoop) * 14;
    jArmsUp = true;
  }

  const showSquares = (step === 2 && p >= 0.74) || (step === 3 && p < 0.42);
  const onesSettled = (step === 3 && p >= 0.2) || step === 4;
  const tensSettled = (step === 3 && p >= 0.58) || step === 4;
  const showBonkStar = step === 1 && p >= 0.54 && p < 0.68;
  const bonkCurve = {
    p0x: jx - 10,
    p0y: jy + 12,
    cpx: lerp(jx - 10, COL_TENS_X + 16, bonkExt),
    cpy: lerp(jy + 12, 232, bonkExt) - 34 * bonkExt,
    endX: lerp(jx - 10, COL_TENS_X + 14, bonkExt),
    endY: lerp(jy + 12, 268, bonkExt),
  };

  return (
    <g>
      {droppedSign && droppedSign.opacity > 0.02 && (
        <g opacity={droppedSign.opacity}>
          {renderBigNumberSignboard(droppedSign.x, droppedSign.y, droppedSign.rot, 0.72, '오른쪽 끝 맞춤!')}
        </g>
      )}

      {/* Top Number: 23 */}
      <text x={COL_TENS_X} y="166" textAnchor="middle" className="font-mono-num font-bold" fontSize="44" fill={isChampion ? '#FFFFFF' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
        2
      </text>
      <text x={COL_ONES_X} y="166" textAnchor="middle" className="font-mono-num font-bold" fontSize="44" fill={isChampion ? '#FFFFFF' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
        3
      </text>

      {/* Plus Sign */}
      <text x="128" y="220" textAnchor="middle" className="font-mono-num font-bold" fontSize="30" fill={isChampion ? '#CBD5E1' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">
        +
      </text>

      {/* Bottom Digit: 4 */}
      {showFour && (
        <g transform={step === 1 && wrongFlyT > 0 ? `translate(${fourX}, ${fourY}) rotate(${wrongFlyT * 42})` : `translate(${fourX}, ${fourY})`}>
          {step === 1 && p >= 0.32 && p < 0.58 && (
            <rect x="-24" y="-38" width="48" height="44" rx="8" fill={blinkOn ? 'rgba(239, 68, 68, 0.22)' : 'rgba(239, 68, 68, 0.08)'} stroke="#EF4444" strokeWidth="2.4" strokeDasharray="4 3" />
          )}
          <text x="0" y="0" textAnchor="middle" className="font-mono-num font-bold" fontSize="44" fill={step === 1 && p < 0.72 ? '#DC2626' : isChampion ? '#93C5FD' : BLUE_1F} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
            4
          </text>
        </g>
      )}

      {/* Unit Squares (3 green beside 3, 4 blue beside 4) */}
      {showSquares && (
        <g>
          {[0, 1, 2].map((k) => (
            <rect key={`a3-${k}`} x={COL_ONES_X + 24 + k * 10} y={148} width="8" height="8" rx="1.6" fill="#D1FAE5" stroke={EMERALD} strokeWidth="1.5" />
          ))}
          {[0, 1, 2, 3].map((k) => (
            <rect key={`a4-${k}`} x={COL_ONES_X + 24 + k * 10} y={204} width="8" height="8" rx="1.6" fill="#DBEAFE" stroke={BLUE_1F} strokeWidth="1.5" />
          ))}
        </g>
      )}

      {/* Horizontal Bar */}
      <line x1="110" y1="236" x2="268" y2="236" stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6.5" strokeLinecap="round" />
      <line x1="110" y1="236" x2="268" y2="236" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="3.5" strokeLinecap="round" />

      {/* Wrong Trap Answer: 63 ❌ */}
      {showWrongTrap && (
        <g transform={`translate(${wrongFlyT * 90}, ${-wrongFlyT * 85}) rotate(${wrongFlyT * 32})`} opacity={1 - wrongFlyT}>
          <rect x={COL_TENS_X - 24} y="250" width="98" height="44" rx="8" fill={blinkOn ? 'rgba(239,68,68,0.22)' : 'rgba(239,68,68,0.08)'} stroke="#EF4444" strokeWidth="2.4" strokeDasharray="4 3" />
          <text x={COL_TENS_X} y="288" textAnchor="middle" className="font-mono-num font-bold" fontSize="44" fill="#DC2626" stroke="#FFFFFF" strokeWidth="6" paintOrder="stroke">
            6
          </text>
          <text x={COL_ONES_X} y="288" textAnchor="middle" className="font-mono-num font-bold" fontSize="44" fill="#DC2626" stroke="#FFFFFF" strokeWidth="6" paintOrder="stroke">
            3
          </text>
        </g>
      )}

      {showBonkStar && (
        <g transform={`translate(${COL_TENS_X + 12}, 268)`}>
          <polygon points="0,-18 6,-6 19,-9 9,1 18,11 5,7 0,18 -6,7 -19,11 -9,1 -18,-9 -6,-6" fill="#FEF08A" stroke="#EF4444" strokeWidth="2.2" />
        </g>
      )}

      {/* Correct Answer: 27 */}
      {onesSettled && (
        <text x={COL_ONES_X} y="288" textAnchor="middle" className="font-mono-num font-bold" fontSize="46" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
          7
        </text>
      )}
      {tensSettled && (
        <text x={COL_TENS_X} y="288" textAnchor="middle" className="font-mono-num font-bold" fontSize="46" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
          2
        </text>
      )}

      {step === 1 && bonkExt > 0.02 && (
        <g>
          <path d={`M ${bonkCurve.p0x} ${bonkCurve.p0y} Q ${bonkCurve.cpx} ${bonkCurve.cpy} ${bonkCurve.endX} ${bonkCurve.endY}`} fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx={bonkCurve.endX} cy={bonkCurve.endY} r="7" fill="#FDE047" stroke={INK} strokeWidth="2.2" />
        </g>
      )}

      {isChampion && (
        <g>
          {[{ x: 68, y: 158 }, { x: 102, y: 242 }, { x: 298, y: 146 }, { x: 262, y: 262 }].map((sp, i) => (
            <polygon key={i} transform={`translate(${sp.x}, ${sp.y})`} points="0,-10 2.5,-2.5 10,0 2.5,2.5 0,10 -2.5,2.5 -10,0 -2.5,-2.5" fill={GOLD_SUM} />
          ))}
        </g>
      )}

      {renderAddJman({
        x: jx,
        y: jy,
        rotate: jrot,
        scaleX: jScaleX,
        scaleY: jScaleY,
        isChampion,
        armsUp: jArmsUp,
        holdingSignPose: jHoldingSign,
        signLabel: '오른쪽 끝 맞춤!',
        carryPadlockPose: jCarryPadlock,
        sweat: jSweat,
        hideLeftArm: step === 1 && bonkExt > 0.02,
      })}
      {lockPos && renderGoldenPadlock(lockPos.x, lockPos.y, lockPos.scale, lockPos.rotate)}
    </g>
  );
}

// ============================================================================
// 1-2-3-08: 32 + 45 = 77 (두 자리 수 덧셈 세로셈 — 1-2-6-05 바이블 스타일)
// ============================================================================
function renderVert32Plus45Scene(
  step: number,
  p: number,
  isChampion: boolean,
  _blinkOn: boolean
) {
  let jx = 286;
  let jy = 336;
  let jrot = 0;
  let jArmsUp = false;
  let jHoldingSign = false;
  let jCarryPadlock = false;
  let droppedSign: { x: number; y: number; rot: number; opacity: number } | null = null;
  let lockPos: { x: number; y: number; scale: number; rotate: number } | null = null;

  if (step === 0) {
    jy = 336 + Math.sin(p * Math.PI * 2) * 1.5;
    jHoldingSign = true;
    lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
  } else if (step === 1) {
    if (p < 0.12) {
      const t = easeOutCubic(p / 0.12);
      droppedSign = {
        x: lerp(272, 180, t),
        y: lerp(344, 384, t) - Math.sin(t * Math.PI) * 18,
        rot: lerp(-10, -76, t),
        opacity: 1,
      };
      lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
    } else if (p < 0.34) {
      const t = easeInOutCubic((p - 0.12) / 0.22);
      const hopT = clamp01(t / 0.52);
      jx = lerp(286, 232, hopT);
      jy = 336 - Math.sin(hopT * Math.PI) * 15;
      droppedSign = { x: 180, y: 384, rot: -76, opacity: 1 };
      if (t < 0.52) {
        lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
      } else {
        jCarryPadlock = true;
        lockPos = { x: jx - 14, y: jy + 4, scale: 0.95, rotate: 0 };
      }
    } else if (p < 0.62) {
      const t = easeOutCubic((p - 0.34) / 0.28);
      droppedSign = { x: 180, y: 384, rot: -76, opacity: clamp01(1 - t * 1.5) };
      jx = lerp(232, 266, t);
      jy = lerp(336, 168, t) - Math.sin(t * Math.PI) * 20;
      jCarryPadlock = t < 0.85;
      lockPos = {
        x: lerp(jx - 14, COL_ONES_X + 20, t),
        y: lerp(jy + 4, 132, t),
        scale: lerp(0.95, 1.04, t),
        rotate: 0,
      };
    } else {
      const t = easeInOutCubic((p - 0.62) / 0.38);
      jx = lerp(266, 286, t);
      jy = lerp(168, 336, t);
      jArmsUp = t > 0.6;
      lockPos = { x: COL_ONES_X + 20, y: 132, scale: 1, rotate: 0 };
    }
  } else if (step === 2) {
    lockPos = p < 0.82 ? { x: COL_ONES_X + 20, y: 132, scale: 0.95, rotate: 0 } : null;
    if (p < 0.45) {
      const t = Math.sin((p / 0.45) * Math.PI);
      jx = 286;
      jy = 336 - t * 18;
      jArmsUp = true;
    } else {
      jx = lerp(286, 114, easeInOutCubic((p - 0.45) / 0.55));
      jy = 336;
    }
  } else if (step === 3) {
    jx = lerp(114, 286, easeInOutCubic(p));
    jy = 336 - Math.sin(p * Math.PI) * 16;
    jArmsUp = p > 0.55;
  } else {
    const jumpLoop = Math.sin(p * Math.PI * 3);
    jx = 286;
    jy = 334 - Math.abs(jumpLoop) * 14;
    jArmsUp = true;
  }

  const showBlocks = (step === 1 && p >= 0.74) || (step === 2 && p < 0.58);
  const onesSettled = (step === 2 && p >= 0.58) || step >= 3;
  const tensActive = step === 3 && p < 0.6;
  const tensSettled = (step === 3 && p >= 0.6) || step === 4;

  return (
    <g>
      {droppedSign && droppedSign.opacity > 0.02 && (
        <g opacity={droppedSign.opacity}>
          {renderBigNumberSignboard(droppedSign.x, droppedSign.y, droppedSign.rot, 0.72, '일의 자리부터!')}
        </g>
      )}

      {tensActive && (
        <rect x={COL_TENS_X - 24} y="126" width="48" height="104" rx="10" fill="rgba(5, 150, 105, 0.14)" stroke={EMERALD} strokeWidth="2.2" strokeDasharray="4 3" />
      )}

      {/* Top Row: 32 */}
      <text x={COL_TENS_X} y="166" textAnchor="middle" className="font-mono-num font-bold" fontSize="44" fill={isChampion ? '#FFFFFF' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
        3
      </text>
      <text x={COL_ONES_X} y="166" textAnchor="middle" className="font-mono-num font-bold" fontSize="44" fill={isChampion ? '#FFFFFF' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
        2
      </text>

      {/* Operator & Bottom Row: + 45 */}
      <text x="128" y="220" textAnchor="middle" className="font-mono-num font-bold" fontSize="30" fill={isChampion ? '#CBD5E1' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">
        +
      </text>
      <text x={COL_TENS_X} y="222" textAnchor="middle" className="font-mono-num font-bold" fontSize="44" fill={isChampion ? '#93C5FD' : BLUE_1F} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
        4
      </text>
      <text x={COL_ONES_X} y="222" textAnchor="middle" className="font-mono-num font-bold" fontSize="44" fill={isChampion ? '#93C5FD' : BLUE_1F} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
        5
      </text>

      {/* Unit Squares Beside 2 and 5 */}
      {showBlocks && (
        <g>
          {[0, 1].map((k) => (
            <rect key={`v2-${k}`} x={COL_ONES_X + 24 + k * 10} y={148} width="8.5" height="8.5" rx="1.6" fill="#D1FAE5" stroke={EMERALD} strokeWidth="1.5" />
          ))}
          {[0, 1, 2, 3, 4].map((k) => (
            <rect key={`v5-${k}`} x={COL_ONES_X + 24 + (k % 3) * 10} y={k < 3 ? 200 : 211} width="8.5" height="8.5" rx="1.6" fill="#DBEAFE" stroke={BLUE_1F} strokeWidth="1.5" />
          ))}
        </g>
      )}

      {/* Horizontal Bar */}
      <line x1="110" y1="236" x2="268" y2="236" stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6.5" strokeLinecap="round" />
      <line x1="110" y1="236" x2="268" y2="236" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="3.5" strokeLinecap="round" />

      {/* Settled Answer: 77 */}
      {onesSettled && (
        <text x={COL_ONES_X} y="288" textAnchor="middle" className="font-mono-num font-bold" fontSize="46" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
          7
        </text>
      )}
      {tensSettled && (
        <text x={COL_TENS_X} y="288" textAnchor="middle" className="font-mono-num font-bold" fontSize="46" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
          7
        </text>
      )}

      {isChampion && (
        <g>
          {[{ x: 68, y: 158 }, { x: 102, y: 242 }, { x: 298, y: 146 }, { x: 262, y: 262 }].map((sp, i) => (
            <polygon key={i} transform={`translate(${sp.x}, ${sp.y})`} points="0,-10 2.5,-2.5 10,0 2.5,2.5 0,10 -2.5,2.5 -10,0 -2.5,-2.5" fill={GOLD_SUM} />
          ))}
        </g>
      )}

      {renderAddJman({
        x: jx,
        y: jy,
        rotate: jrot,
        scaleX: 0.74,
        scaleY: 0.74,
        isChampion,
        armsUp: jArmsUp,
        holdingSignPose: jHoldingSign,
        signLabel: '일의 자리부터!',
        carryPadlockPose: jCarryPadlock,
      })}
      {lockPos && renderGoldenPadlock(lockPos.x, lockPos.y, lockPos.scale, lockPos.rotate)}
    </g>
  );
}

// ============================================================================
// 1-2-6-06: 27 + 5 = 32 (받아올림 까먹음 주의 — 1-2-6-05 바이블 + 꿀밤)
// ============================================================================
function renderCarry27Plus5Scene(
  step: number,
  p: number,
  isChampion: boolean,
  blinkOn: boolean
) {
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
  let droppedSign: { x: number; y: number; rot: number; opacity: number } | null = null;
  let lockPos: { x: number; y: number; scale: number; rotate: number } | null = null;

  if (step === 0) {
    jy = 336 + Math.sin(p * Math.PI * 2) * 1.5;
    jHoldingSign = true;
    lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
  } else if (step === 1) {
    if (p < 0.1) {
      const t = easeOutCubic(p / 0.1);
      droppedSign = {
        x: lerp(272, 180, t),
        y: lerp(344, 384, t) - Math.sin(t * Math.PI) * 18,
        rot: lerp(-10, -76, t),
        opacity: 1,
      };
      lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
    } else if (p < 0.22) {
      const t = easeInOutCubic((p - 0.1) / 0.12);
      const hopT = clamp01(t / 0.52);
      jx = lerp(286, 232, hopT);
      jy = 336 - Math.sin(hopT * Math.PI) * 15;
      droppedSign = { x: 180, y: 384, rot: -76, opacity: 1 };
      if (t < 0.52) {
        lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
      } else {
        const scoopT = (t - 0.52) / 0.48;
        jCarryPadlock = true;
        lockPos = { x: lerp(232, jx - 14, scoopT), y: lerp(382, jy + 4, scoopT), scale: 0.95, rotate: lerp(12, 0, scoopT) };
      }
    } else if (p < 0.58) {
      droppedSign = { x: 180, y: 384, rot: -76, opacity: clamp01(1 - (p - 0.28) / 0.14) };
      if (p < 0.43) {
        const t = easeOutCubic((p - 0.22) / 0.21);
        jx = lerp(232, 266, t);
        jy = lerp(336, 156, t) - Math.sin(t * Math.PI) * 20;
        jCarryPadlock = true;
        lockPos = { x: jx - 14, y: jy + 2, scale: 0.96, rotate: 0 };
      } else {
        const t = easeInOutCubic((p - 0.43) / 0.15);
        jx = lerp(266, 114, t);
        jy = lerp(156, 338, t);
        lockPos = { x: COL_ONES_X + 18, y: 132, scale: 1, rotate: 0 };
      }
    } else {
      jx = 114;
      jy = 338;
      jArmsUp = p >= 0.86;
      lockPos = { x: COL_ONES_X + 18, y: 132, scale: 1, rotate: 0 };
    }
  } else if (step === 2) {
    lockPos = p < 0.86 ? { x: COL_ONES_X + 18, y: 132, scale: 0.94, rotate: 0 } : null;
    if (p < 0.36) {
      jx = 114;
      jy = 334;
      jPointLeft = p >= 0.12;
    } else if (p < 0.72) {
      const t = easeInOutCubic((p - 0.36) / 0.36);
      jx = lerp(114, 294, t);
      jy = lerp(334, 158, t) - Math.sin(t * Math.PI) * 18;
      jCarryBlocks = true;
    } else {
      const t = easeInOutCubic((p - 0.72) / 0.28);
      jx = lerp(294, 286, t);
      jy = lerp(158, 336, t);
      jArmsUp = true;
    }
  } else if (step === 3) {
    if (p < 0.06) {
      jx = 286;
      jy = 336;
      jScaleX = -0.74;
      jHammerAngle = -20;
    } else if (p < 0.2) {
      // Smoothly leap up beside [십] carried '10' at (226, 128)
      const t = easeOutCubic((p - 0.06) / 0.14);
      jx = lerp(286, 226, t);
      jy = lerp(336, 128, t) - Math.sin(t * Math.PI) * 18;
      jScaleX = -0.74;
      jrot = lerp(0, -10, t);
      jHammerAngle = lerp(-20, -54, t);
    } else if (p < 0.34) {
      // Hammer strikes the '10' above '2' right on target!
      const t = (p - 0.2) / 0.14;
      jx = 226;
      jy = 128;
      jScaleX = -0.74;
      jrot = t < 0.38 ? lerp(-10, 12, t / 0.38) : lerp(12, 0, (t - 0.38) / 0.62);
      jHammerAngle = t < 0.38 ? lerp(-54, 62, t / 0.38) : lerp(62, 16, (t - 0.38) / 0.62);
    } else if (p < 0.54) {
      const t = easeInOutCubic((p - 0.34) / 0.2);
      jx = lerp(226, 286, t);
      jy = lerp(128, 336, t);
      jScaleX = t < 0.5 ? -0.74 : 0.74;
    } else {
      jx = 286;
      jy = 336;
      jSweat = p < 0.86;
    }
  } else {
    if (p < 0.34) {
      const t = easeInOutCubic(p / 0.34);
      jx = lerp(286, 178, t);
      jy = lerp(336, 150, t) - Math.sin(t * Math.PI) * 18;
      jArmsUp = true;
    } else if (p < 0.58) {
      const t = easeInOutCubic((p - 0.34) / 0.24);
      jx = lerp(178, 286, t);
      jy = lerp(150, 336, t);
      jArmsUp = true;
    } else {
      const jumpLoop = Math.sin(((p - 0.58) / 0.42) * Math.PI * 3);
      jx = 286;
      jy = 334 - Math.abs(jumpLoop) * 14;
      jArmsUp = true;
    }
  }

  let cardStandT = 0;
  let cardHighlight = false;
  if (step === 2) {
    cardStandT = p < 0.1 ? 0 : p < 0.24 ? easeOutCubic((p - 0.1) / 0.14) : 1;
    cardHighlight = p >= 0.24;
  }

  const showBlocks = (step === 1 && p >= 0.78) || step === 2;
  const blocksRevealT = step === 1 ? clamp01((p - 0.78) / 0.18) : 1;
  const threeMoveT = step === 2 ? easeInOutCubic(clamp01((p - 0.48) / 0.24)) : 0;
  const loopDrawT = step === 2 ? clamp01((p - 0.7) / 0.16) : 0;
  const showMergedTen = (step === 2 && p >= 0.86) || (step === 3 && p < 0.28);
  const tenMoveT = step === 3 ? easeInOutCubic(clamp01(p / 0.2)) : 0;
  const mergedTenX = step === 3 ? lerp(239, COL_TENS_X, tenMoveT) : 239;
  const mergedTenY = step === 3 ? lerp(112, 104, tenMoveT) - Math.sin(tenMoveT * Math.PI) * 10 : 112;
  const onesSettled = step >= 3;

  // Carry '1' badge floats above '2' at [십] (x = 174, y = 104) after hammer strike at step 3 p >= 0.28
  const showCarryOne = (step === 3 && p >= 0.28) || (step === 4 && p < 0.34);
  const carryOneY = step === 4 && p < 0.34 ? lerp(104, 268, easeInOutCubic(p / 0.34)) : 104;
  const carryOneAlertPulse = step === 3 && p >= 0.44 && p < 0.88;

  // Trap wrong '2' in [십] answer (writing 22 ❌ by forgetting carry 1)
  const showWrongTwo = step === 3 && p >= 0.44 && p < 0.88;
  const wrongTwoFlyT = step === 3 && p >= 0.76 ? easeOutCubic((p - 0.76) / 0.12) : 0;
  const showBonkStar = step === 3 && p >= 0.72 && p < 0.84;
  let bonkExt = 0;
  if (step === 3 && p >= 0.64 && p < 0.86) {
    const bt = (p - 0.64) / 0.22;
    bonkExt = bt < 0.5 ? easeOutCubic(bt / 0.5) : easeInOutCubic(1 - (bt - 0.5) / 0.5);
  }
  const bonkCurve = {
    p0x: jx - 10,
    p0y: jy + 12,
    cpx: lerp(jx - 10, COL_TENS_X + 16, bonkExt),
    cpy: lerp(jy + 12, 236, bonkExt) - 34 * bonkExt,
    endX: lerp(jx - 10, COL_TENS_X + 12, bonkExt),
    endY: lerp(jy + 12, 274, bonkExt),
  };

  const tensSettled = step === 4 && p >= 0.34;

  return (
    <g>
      {step <= 2 && renderPartnerCardProp(cardStandT, cardHighlight ? 3 : null, blinkOn)}

      {droppedSign && droppedSign.opacity > 0.02 && (
        <g opacity={droppedSign.opacity}>
          {renderBigNumberSignboard(droppedSign.x, droppedSign.y, droppedSign.rot, 0.72)}
        </g>
      )}

      {loopDrawT > 0 && (
        <ellipse
          cx="239"
          cy="151"
          rx="28"
          ry="29"
          fill={loopDrawT >= 0.95 ? 'rgba(16, 185, 129, 0.14)' : 'none'}
          stroke="#EF4444"
          strokeWidth="2.8"
          strokeDasharray={180}
          strokeDashoffset={180 * (1 - loopDrawT)}
          strokeLinecap="round"
        />
      )}

      {/* Carry '1' Badge Above 2 */}
      {showCarryOne && (
        <g transform={`translate(${COL_TENS_X}, ${carryOneY}) scale(${carryOneAlertPulse && blinkOn ? 1.16 : 1})`}>
          {carryOneAlertPulse && (
            <circle cx="0" cy="0" r="19" fill="#FEE2E2" opacity={blinkOn ? 0.85 : 0.3} />
          )}
          <circle
            cx="0"
            cy="0"
            r="14"
            fill={carryOneAlertPulse && blinkOn ? '#FCA5A5' : '#FEF08A'}
            stroke={carryOneAlertPulse ? '#DC2626' : '#D97706'}
            strokeWidth="2.4"
          />
          <text x="0" y="6" textAnchor="middle" className="font-mono-num font-bold" fontSize="19" fill="#DC2626">
            1
          </text>
        </g>
      )}

      {/* Top Row: 27 */}
      <text x={COL_TENS_X} y="166" textAnchor="middle" className="font-mono-num font-bold" fontSize="44" fill={isChampion ? '#FFFFFF' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
        2
      </text>
      <text x={COL_ONES_X} y="166" textAnchor="middle" className="font-mono-num font-bold" fontSize="44" fill={isChampion ? '#FFFFFF' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
        7
      </text>

      {/* Plus & Bottom Digit: 5 */}
      <text x="128" y="220" textAnchor="middle" className="font-mono-num font-bold" fontSize="30" fill={isChampion ? '#CBD5E1' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">
        +
      </text>
      <text x={COL_ONES_X} y="222" textAnchor="middle" className="font-mono-num font-bold" fontSize="44" fill={isChampion ? '#93C5FD' : BLUE_1F} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
        5
      </text>

      {/* 5 Squares: Top 3 climb beside 7 -> 10, Bottom 2 stay */}
      {showBlocks &&
        [0, 1, 2, 3, 4].map((idx) => {
          const itemT = step === 1 ? easeOutCubic(clamp01((blocksRevealT - idx * 0.12) / 0.5)) : 1;
          const isTop3 = idx < 3;
          const startY = SQ5_YS[idx];
          const targetY = isTop3 ? 137 + idx * 12 : startY;
          const sqX = isTop3 ? SQ_X + Math.sin(threeMoveT * Math.PI) * 12 : SQ_X;
          const sqY = isTop3 ? lerp(startY, targetY, threeMoveT) : startY;
          const inGroup = isTop3 && step === 2 && p >= 0.72;
          return (
            <g key={idx} transform={`translate(${sqX}, ${sqY}) scale(${0.5 + itemT * 0.5})`} opacity={itemT}>
              <rect x="-4.75" y="-4.75" width="9.5" height="9.5" rx="2" fill={inGroup ? '#D1FAE5' : '#DBEAFE'} stroke={inGroup ? EMERALD : BLUE_1F} strokeWidth="1.8" />
            </g>
          );
        })}

      {showMergedTen && (
        <g transform={`translate(${mergedTenX}, ${mergedTenY})`}>
          <rect x="-21" y="-14" width="42" height="26" rx="12" fill="#FEF08A" stroke="#D97706" strokeWidth="2.4" />
          <text x="0" y="5" textAnchor="middle" className="font-mono-num font-bold" fontSize="17" fill="#B45309">
            10
          </text>
        </g>
      )}

      {/* Hammer Impact Star on [십] '10' */}
      {step === 3 && p >= 0.22 && p < 0.34 && (
        <g transform={`translate(${COL_TENS_X}, 104)`}>
          <polygon points="0,-18 6,-6 20,-10 9,1 19,11 5,7 0,19 -6,7 -20,11 -9,1 -19,-10 -6,-6" fill="#FEF08A" stroke="#EF4444" strokeWidth="2.2" />
        </g>
      )}

      {/* Horizontal Bar */}
      <line x1="110" y1="236" x2="268" y2="236" stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6.5" strokeLinecap="round" />
      <line x1="110" y1="236" x2="268" y2="236" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="3.5" strokeLinecap="round" />

      {/* Ones Answer '2' */}
      {onesSettled && (
        <text x={COL_ONES_X} y="288" textAnchor="middle" className="font-mono-num font-bold" fontSize="46" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
          2
        </text>
      )}

      {/* Trap Wrong Tens '2' (22 ❌) */}
      {showWrongTwo && (
        <g transform={`translate(${COL_TENS_X - wrongTwoFlyT * 90}, ${288 - wrongTwoFlyT * 85}) rotate(${-wrongTwoFlyT * 42})`} opacity={1 - wrongTwoFlyT}>
          {wrongTwoFlyT < 0.1 && (
            <rect x="-24" y="-38" width="48" height="44" rx="8" fill={blinkOn ? 'rgba(239,68,68,0.22)' : 'rgba(239,68,68,0.08)'} stroke="#EF4444" strokeWidth="2.4" strokeDasharray="4 3" />
          )}
          <text x="0" y="0" textAnchor="middle" className="font-mono-num font-bold" fontSize="46" fill="#DC2626" stroke="#FFFFFF" strokeWidth="6" paintOrder="stroke">
            2
          </text>
        </g>
      )}

      {/* 꿀밤 Impact Star When Punching Wrong '2' */}
      {showBonkStar && (
        <g transform={`translate(${COL_TENS_X + 4}, 274)`}>
          <polygon points="0,-18 6,-6 19,-9 9,1 18,11 5,7 0,18 -6,7 -19,11 -9,1 -18,-9 -6,-6" fill="#FEF08A" stroke="#EF4444" strokeWidth="2.2" />
        </g>
      )}

      {/* Correct Tens Answer '3' */}
      {tensSettled && (
        <text x={COL_TENS_X} y="288" textAnchor="middle" className="font-mono-num font-bold" fontSize="46" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
          3
        </text>
      )}

      {step === 3 && bonkExt > 0.02 && (
        <g>
          <path d={`M ${bonkCurve.p0x} ${bonkCurve.p0y} Q ${bonkCurve.cpx} ${bonkCurve.cpy} ${bonkCurve.endX} ${bonkCurve.endY}`} fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx={bonkCurve.endX} cy={bonkCurve.endY} r="7" fill="#FDE047" stroke={INK} strokeWidth="2.2" />
        </g>
      )}

      {isChampion && (
        <g>
          {[{ x: 68, y: 158 }, { x: 102, y: 242 }, { x: 298, y: 146 }, { x: 262, y: 262 }].map((sp, i) => (
            <polygon key={i} transform={`translate(${sp.x}, ${sp.y})`} points="0,-10 2.5,-2.5 10,0 2.5,2.5 0,10 -2.5,2.5 -10,0 -2.5,-2.5" fill={GOLD_SUM} />
          ))}
        </g>
      )}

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
        hideLeftArm: step === 3 && bonkExt > 0.02,
      })}
      {lockPos && renderGoldenPadlock(lockPos.x, lockPos.y, lockPos.scale, lockPos.rotate)}
    </g>
  );
}

// ============================================================================
// 1-2-3-10: 47 - 3 = 44 (뺄셈 세로셈 자리 맞춤 함정 — 1-2-6-08 바이블 스타일)
// ============================================================================
function renderAlign47Minus3Scene(
  step: number,
  p: number,
  isChampion: boolean,
  blinkOn: boolean
) {
  let jx = 286;
  let jy = 336;
  const jrot = 0;
  let jArmsUp = false;
  let jHoldingSign = false;
  let jCarryPadlock = false;
  let jSweat = false;
  let droppedSign: { x: number; y: number; rot: number; opacity: number } | null = null;
  let lockPos: { x: number; y: number; scale: number; rotate: number } | null = null;
  let bonkExt = 0;

  let threeX = COL_ONES_X;
  let threeY = 222;
  let showThree = true;

  const showWrongTrap = step === 1 && p >= 0.08 && p < 0.58;
  const wrongFlyT = step === 1 && p >= 0.44 ? easeOutCubic((p - 0.44) / 0.14) : 0;

  if (step === 0) {
    jy = 336 + Math.sin(p * Math.PI * 2) * 1.5;
    lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
  } else if (step === 1) {
    lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
    threeX = p < 0.44 ? COL_TENS_X : lerp(COL_TENS_X, 312, easeOutCubic((p - 0.44) / 0.16));
    threeY = p < 0.44 ? 222 : lerp(222, 134, easeOutCubic((p - 0.44) / 0.16));
    showThree = p < 0.6;
    jSweat = p >= 0.12 && p < 0.54;
    if (p >= 0.3 && p < 0.56) {
      const bt = (p - 0.3) / 0.26;
      bonkExt = bt < 0.5 ? easeOutCubic(bt / 0.5) : easeInOutCubic(1 - (bt - 0.5) / 0.5);
    }
    if (p >= 0.62) {
      const liftT = clamp01((p - 0.62) / 0.14);
      jy = 336 - Math.sin(liftT * Math.PI) * 10;
      jHoldingSign = true;
      showThree = true;
      threeX = 304;
      threeY = 302;
    }
  } else if (step === 2) {
    if (p < 0.12) {
      const t = easeOutCubic(p / 0.12);
      droppedSign = {
        x: lerp(272, 180, t),
        y: lerp(344, 384, t) - Math.sin(t * Math.PI) * 18,
        rot: lerp(-10, -76, t),
        opacity: 1,
      };
      lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
      threeX = 304;
      threeY = 302;
    } else if (p < 0.36) {
      const t = easeInOutCubic((p - 0.12) / 0.24);
      const hopT = clamp01(t / 0.45);
      jx = lerp(286, 232, hopT);
      jy = 336 - Math.sin(hopT * Math.PI) * 14;
      droppedSign = { x: 180, y: 384, rot: -76, opacity: clamp01(1 - (p - 0.22) / 0.14) };
      if (t < 0.45) {
        lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
      } else {
        const upT = (t - 0.45) / 0.55;
        jx = lerp(232, 260, upT);
        jy = lerp(336, 166, upT) - Math.sin(upT * Math.PI) * 18;
        jCarryPadlock = true;
        lockPos = { x: lerp(jx - 14, COL_ONES_X + 20, upT), y: lerp(jy + 4, 134, upT), scale: 1, rotate: 0 };
      }
      threeX = 304;
      threeY = 302;
    } else if (p < 0.72) {
      const t = easeInOutCubic((p - 0.36) / 0.36);
      jx = lerp(260, 294, t);
      jy = lerp(166, 234, t) - Math.sin(t * Math.PI) * 10;
      threeX = lerp(304, COL_ONES_X, t);
      threeY = lerp(302, 222, t) - Math.sin(t * Math.PI) * 24;
      lockPos = { x: COL_ONES_X + 20, y: 134, scale: 1, rotate: 0 };
    } else {
      const t = easeInOutCubic((p - 0.72) / 0.28);
      jx = lerp(294, 286, t);
      jy = lerp(234, 336, t);
      jArmsUp = t > 0.6;
      threeX = COL_ONES_X;
      threeY = 222;
      lockPos = { x: COL_ONES_X + 20, y: 134, scale: 1, rotate: 0 };
    }
  } else if (step === 3) {
    threeX = COL_ONES_X;
    threeY = 222;
    lockPos = p < 0.6 ? { x: COL_ONES_X + 20, y: 134, scale: 0.95, rotate: 0 } : null;
    jy = 336 - Math.sin(clamp01((p - 0.2) / 0.45) * Math.PI) * 14;
    jArmsUp = p >= 0.22;
  } else {
    const jumpLoop = Math.sin(p * Math.PI * 3);
    jy = 334 - Math.abs(jumpLoop) * 14;
    jArmsUp = true;
  }

  const onesSettled = (step === 3 && p >= 0.22) || step === 4;
  const tensSettled = (step === 3 && p >= 0.58) || step === 4;
  const showBonkStar = step === 1 && p >= 0.41 && p < 0.54;
  const bonkCurve = {
    p0x: jx - 10,
    p0y: jy + 12,
    cpx: lerp(jx - 10, COL_TENS_X + 16, bonkExt),
    cpy: lerp(jy + 12, 232, bonkExt) - 34 * bonkExt,
    endX: lerp(jx - 10, COL_TENS_X + 14, bonkExt),
    endY: lerp(jy + 12, 268, bonkExt),
  };

  return (
    <g>
      {droppedSign && droppedSign.opacity > 0.02 && (
        <g opacity={droppedSign.opacity}>
          {renderBigNumberSignboard(droppedSign.x, droppedSign.y, droppedSign.rot, 0.72, '오른쪽 끝 맞춤!')}
        </g>
      )}

      {/* Top Number: 47 */}
      <text x={COL_TENS_X} y="166" textAnchor="middle" className="font-mono-num font-bold" fontSize="44" fill={isChampion ? '#FFFFFF' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
        4
      </text>
      <text x={COL_ONES_X} y="166" textAnchor="middle" className="font-mono-num font-bold" fontSize="44" fill={isChampion ? '#FFFFFF' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
        7
      </text>

      {/* Minus Sign */}
      <text x="128" y="220" textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? '#CBD5E1' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">
        -
      </text>

      {/* Bottom Digit: 3 */}
      {showThree && (
        <g transform={step === 1 && wrongFlyT > 0 ? `translate(${threeX}, ${threeY}) rotate(${wrongFlyT * 42})` : `translate(${threeX}, ${threeY})`}>
          {step === 1 && p >= 0.2 && p < 0.46 && (
            <rect x="-24" y="-38" width="48" height="44" rx="8" fill={blinkOn ? 'rgba(239,68,68,0.22)' : 'rgba(239,68,68,0.08)'} stroke="#EF4444" strokeWidth="2.4" strokeDasharray="4 3" />
          )}
          <text x="0" y="0" textAnchor="middle" className="font-mono-num font-bold" fontSize="44" fill={step === 1 && p < 0.62 ? '#DC2626' : isChampion ? '#93C5FD' : BLUE_1F} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
            3
          </text>
        </g>
      )}

      {/* Ones Subtraction Guide Arc on Step 3 */}
      {step === 3 && p < 0.55 && (
        <g>
          <path d="M 250 158 Q 272 184 250 210" fill="none" stroke={BLUE_1F} strokeWidth="2.8" strokeLinecap="round" />
          <polygon points="244,212 254,204 256,216" fill={BLUE_1F} />
          <circle cx="268" cy="184" r="10.5" fill="#DBEAFE" stroke={BLUE_1F} strokeWidth="2" />
          <text x="268" y="189" textAnchor="middle" className="font-mono-num font-bold" fontSize="16" fill="#1D4ED8">
            -
          </text>
        </g>
      )}

      {/* Horizontal Bar */}
      <line x1="110" y1="236" x2="268" y2="236" stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6.5" strokeLinecap="round" />
      <line x1="110" y1="236" x2="268" y2="236" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="3.5" strokeLinecap="round" />

      {/* Wrong Trap Answer: 17 ❌ */}
      {showWrongTrap && (
        <g transform={`translate(${wrongFlyT * 95}, ${-wrongFlyT * 90}) rotate(${wrongFlyT * 36})`} opacity={1 - wrongFlyT}>
          <rect x={COL_TENS_X - 24} y="250" width="98" height="44" rx="8" fill={blinkOn ? 'rgba(239,68,68,0.22)' : 'rgba(239,68,68,0.08)'} stroke="#EF4444" strokeWidth="2.4" strokeDasharray="4 3" />
          <text x={COL_TENS_X} y="288" textAnchor="middle" className="font-mono-num font-bold" fontSize="44" fill="#DC2626" stroke="#FFFFFF" strokeWidth="6" paintOrder="stroke">
            1
          </text>
          <text x={COL_ONES_X} y="288" textAnchor="middle" className="font-mono-num font-bold" fontSize="44" fill="#DC2626" stroke="#FFFFFF" strokeWidth="6" paintOrder="stroke">
            7
          </text>
        </g>
      )}

      {showBonkStar && (
        <g transform={`translate(${COL_TENS_X + 12}, 268)`}>
          <polygon points="0,-18 6,-6 19,-9 9,1 18,11 5,7 0,18 -6,7 -19,11 -9,1 -18,-9 -6,-6" fill="#FEF08A" stroke="#EF4444" strokeWidth="2.2" />
        </g>
      )}

      {/* Correct Answer: 44 */}
      {onesSettled && (
        <text x={COL_ONES_X} y="288" textAnchor="middle" className="font-mono-num font-bold" fontSize="46" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
          4
        </text>
      )}
      {tensSettled && (
        <text x={COL_TENS_X} y="288" textAnchor="middle" className="font-mono-num font-bold" fontSize="46" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
          4
        </text>
      )}

      {step === 1 && bonkExt > 0.02 && (
        <g>
          <path d={`M ${bonkCurve.p0x} ${bonkCurve.p0y} Q ${bonkCurve.cpx} ${bonkCurve.cpy} ${bonkCurve.endX} ${bonkCurve.endY}`} fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx={bonkCurve.endX} cy={bonkCurve.endY} r="7" fill="#FDE047" stroke={INK} strokeWidth="2.2" />
        </g>
      )}

      {isChampion && (
        <g>
          {[{ x: 68, y: 158 }, { x: 102, y: 242 }, { x: 298, y: 146 }, { x: 262, y: 262 }].map((sp, i) => (
            <polygon key={i} transform={`translate(${sp.x}, ${sp.y})`} points="0,-10 2.5,-2.5 10,0 2.5,2.5 0,10 -2.5,2.5 -10,0 -2.5,-2.5" fill={GOLD_SUM} />
          ))}
        </g>
      )}

      {renderAddJman({
        x: jx,
        y: jy,
        rotate: jrot,
        scaleX: 0.74,
        scaleY: 0.74,
        isChampion,
        armsUp: jArmsUp,
        holdingSignPose: jHoldingSign,
        signLabel: '오른쪽 끝 맞춤!',
        carryPadlockPose: jCarryPadlock,
        sweat: jSweat,
        hideLeftArm: step === 1 && bonkExt > 0.02,
      })}
      {lockPos && renderGoldenPadlock(lockPos.x, lockPos.y, lockPos.scale, lockPos.rotate)}
    </g>
  );
}

// ============================================================================
// 1-2-3-12: 69 - 24 = 45 (두 자리 수 뺄셈 세로셈 — 1-2-6-08 바이블 스타일)
// ============================================================================
function renderVert69Minus24Scene(
  step: number,
  p: number,
  isChampion: boolean,
  blinkOn: boolean
) {
  let jx = 286;
  let jy = 336;
  let jArmsUp = false;
  let jHoldingSign = false;
  let jCarryPadlock = false;
  let jSweat = false;
  let droppedSign: { x: number; y: number; rot: number; opacity: number } | null = null;
  let lockPos: { x: number; y: number; scale: number; rotate: number } | null = null;
  let bonkExt = 0;

  // Step 1 deliberate mistake: writing tens column (6-2=4) FIRST before ones!
  const showWrongTensFirst = step === 1 && p >= 0.08 && p < 0.58;
  const wrongFlyT = step === 1 && p >= 0.44 ? easeOutCubic((p - 0.44) / 0.14) : 0;

  if (step === 0) {
    jy = 336 + Math.sin(p * Math.PI * 2) * 1.5;
    lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
  } else if (step === 1) {
    lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
    jSweat = p >= 0.12 && p < 0.54;
    if (p >= 0.3 && p < 0.56) {
      const bt = (p - 0.3) / 0.26;
      bonkExt = bt < 0.5 ? easeOutCubic(bt / 0.5) : easeInOutCubic(1 - (bt - 0.5) / 0.5);
    }
    if (p >= 0.62) {
      const liftT = clamp01((p - 0.62) / 0.14);
      jy = 336 - Math.sin(liftT * Math.PI) * 10;
      jHoldingSign = true;
    }
  } else if (step === 2) {
    if (p < 0.12) {
      const t = easeOutCubic(p / 0.12);
      droppedSign = {
        x: lerp(272, 180, t),
        y: lerp(344, 384, t) - Math.sin(t * Math.PI) * 18,
        rot: lerp(-10, -76, t),
        opacity: 1,
      };
      lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
    } else if (p < 0.52) {
      const t = easeInOutCubic((p - 0.12) / 0.4);
      const hopT = clamp01(t / 0.42);
      droppedSign = { x: 180, y: 384, rot: -76, opacity: clamp01(1 - (p - 0.26) / 0.14) };
      if (t < 0.42) {
        jx = lerp(286, 232, hopT);
        jy = 336 - Math.sin(hopT * Math.PI) * 14;
        lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
      } else {
        const upT = (t - 0.42) / 0.58;
        jx = lerp(232, 266, upT);
        jy = lerp(336, 168, upT) - Math.sin(upT * Math.PI) * 18;
        jCarryPadlock = true;
        lockPos = { x: lerp(jx - 14, COL_ONES_X + 20, upT), y: lerp(jy + 4, 132, upT), scale: 1, rotate: 0 };
      }
    } else {
      const t = easeInOutCubic((p - 0.52) / 0.48);
      jx = lerp(266, 286, t);
      jy = lerp(168, 336, t);
      jArmsUp = t > 0.5;
      lockPos = { x: COL_ONES_X + 20, y: 132, scale: 1, rotate: 0 };
    }
  } else if (step === 3) {
    lockPos = p < 0.35 ? { x: COL_ONES_X + 20, y: 132, scale: 0.94, rotate: 0 } : null;
    jy = 336 - Math.sin(p * Math.PI) * 14;
    jArmsUp = p >= 0.52;
  } else {
    const jumpLoop = Math.sin(p * Math.PI * 3);
    jy = 334 - Math.abs(jumpLoop) * 14;
    jArmsUp = true;
  }

  const onesActive = step === 2 && p >= 0.52;
  const onesSettled = (step === 2 && p >= 0.68) || step >= 3;
  const tensActive = step === 3 && p < 0.56;
  const tensSettled = (step === 3 && p >= 0.56) || step === 4;
  const showBonkStar = step === 1 && p >= 0.41 && p < 0.54;
  const bonkCurve = {
    p0x: jx - 10,
    p0y: jy + 12,
    cpx: lerp(jx - 10, COL_TENS_X + 16, bonkExt),
    cpy: lerp(jy + 12, 232, bonkExt) - 34 * bonkExt,
    endX: lerp(jx - 10, COL_TENS_X + 10, bonkExt),
    endY: lerp(jy + 12, 272, bonkExt),
  };

  return (
    <g>
      {droppedSign && droppedSign.opacity > 0.02 && (
        <g opacity={droppedSign.opacity}>
          {renderBigNumberSignboard(droppedSign.x, droppedSign.y, droppedSign.rot, 0.72, '일의 자리부터!')}
        </g>
      )}

      {onesActive && (
        <rect x={COL_ONES_X - 24} y="126" width="48" height="104" rx="10" fill="rgba(37, 99, 235, 0.12)" stroke={BLUE_1F} strokeWidth="2.2" strokeDasharray="4 3" />
      )}
      {tensActive && (
        <rect x={COL_TENS_X - 24} y="126" width="48" height="104" rx="10" fill="rgba(5, 150, 105, 0.14)" stroke={EMERALD} strokeWidth="2.2" strokeDasharray="4 3" />
      )}

      {/* Top Row: 69 */}
      <text x={COL_TENS_X} y="166" textAnchor="middle" className="font-mono-num font-bold" fontSize="44" fill={isChampion ? '#FFFFFF' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
        6
      </text>
      <text x={COL_ONES_X} y="166" textAnchor="middle" className="font-mono-num font-bold" fontSize="44" fill={isChampion ? '#FFFFFF' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
        9
      </text>

      {/* Minus & Bottom Row: 24 */}
      <text x="128" y="220" textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? '#CBD5E1' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">
        -
      </text>
      <text x={COL_TENS_X} y="222" textAnchor="middle" className="font-mono-num font-bold" fontSize="44" fill={isChampion ? '#93C5FD' : BLUE_1F} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
        2
      </text>
      <text x={COL_ONES_X} y="222" textAnchor="middle" className="font-mono-num font-bold" fontSize="44" fill={isChampion ? '#93C5FD' : BLUE_1F} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
        4
      </text>

      {/* Horizontal Bar */}
      <line x1="110" y1="236" x2="268" y2="236" stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6.5" strokeLinecap="round" />
      <line x1="110" y1="236" x2="268" y2="236" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="3.5" strokeLinecap="round" />

      {/* Wrong Trap: Solving [십] First before [일]! */}
      {showWrongTensFirst && (
        <g transform={`translate(${COL_TENS_X - wrongFlyT * 90}, ${288 - wrongFlyT * 85}) rotate(${-wrongFlyT * 42})`} opacity={1 - wrongFlyT}>
          <rect x="-24" y="-38" width="48" height="44" rx="8" fill={blinkOn ? 'rgba(239,68,68,0.22)' : 'rgba(239,68,68,0.08)'} stroke="#EF4444" strokeWidth="2.4" strokeDasharray="4 3" />
          <text x="0" y="0" textAnchor="middle" className="font-mono-num font-bold" fontSize="46" fill="#DC2626" stroke="#FFFFFF" strokeWidth="6" paintOrder="stroke">
            4
          </text>
        </g>
      )}

      {showBonkStar && (
        <g transform={`translate(${COL_TENS_X + 6}, 270)`}>
          <polygon points="0,-18 6,-6 19,-9 9,1 18,11 5,7 0,18 -6,7 -19,11 -9,1 -18,-9 -6,-6" fill="#FEF08A" stroke="#EF4444" strokeWidth="2.2" />
        </g>
      )}

      {/* Correct Answer: 45 */}
      {onesSettled && (
        <text x={COL_ONES_X} y="288" textAnchor="middle" className="font-mono-num font-bold" fontSize="46" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
          5
        </text>
      )}
      {tensSettled && (
        <text x={COL_TENS_X} y="288" textAnchor="middle" className="font-mono-num font-bold" fontSize="46" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
          4
        </text>
      )}

      {step === 1 && bonkExt > 0.02 && (
        <g>
          <path d={`M ${bonkCurve.p0x} ${bonkCurve.p0y} Q ${bonkCurve.cpx} ${bonkCurve.cpy} ${bonkCurve.endX} ${bonkCurve.endY}`} fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx={bonkCurve.endX} cy={bonkCurve.endY} r="7" fill="#FDE047" stroke={INK} strokeWidth="2.2" />
        </g>
      )}

      {isChampion && (
        <g>
          {[{ x: 68, y: 158 }, { x: 102, y: 242 }, { x: 298, y: 146 }, { x: 262, y: 262 }].map((sp, i) => (
            <polygon key={i} transform={`translate(${sp.x}, ${sp.y})`} points="0,-10 2.5,-2.5 10,0 2.5,2.5 0,10 -2.5,2.5 -10,0 -2.5,-2.5" fill={GOLD_SUM} />
          ))}
        </g>
      )}

      {renderAddJman({
        x: jx,
        y: jy,
        rotate: 0,
        scaleX: 0.74,
        scaleY: 0.74,
        isChampion,
        armsUp: jArmsUp,
        holdingSignPose: jHoldingSign,
        signLabel: '일의 자리부터!',
        carryPadlockPose: jCarryPadlock,
        sweat: jSweat,
        hideLeftArm: step === 1 && bonkExt > 0.02,
      })}
      {lockPos && renderGoldenPadlock(lockPos.x, lockPos.y, lockPos.scale, lockPos.rotate)}
    </g>
  );
}

// ============================================================================
// 1-2-3-13: 46 - 42 = 4 (맨 앞 0 투명인간 함정 — 1-2-6-08 바이블 스타일)
// ============================================================================
function renderZero46Minus42Scene(
  step: number,
  p: number,
  isChampion: boolean,
  blinkOn: boolean
) {
  let jx = 286;
  let jy = 336;
  let jArmsUp = false;
  let jHoldingSign = false;
  let jCarryPadlock = false;
  let jSweat = false;
  let droppedSign: { x: number; y: number; rot: number; opacity: number } | null = null;
  let lockPos: { x: number; y: number; scale: number; rotate: number } | null = null;
  let bonkExt = 0;

  const showWrongZero = step === 1 && p >= 0.08 && p < 0.58;
  const wrongFlyT = step === 1 && p >= 0.44 ? easeOutCubic((p - 0.44) / 0.14) : 0;

  if (step === 0) {
    jy = 336 + Math.sin(p * Math.PI * 2) * 1.5;
    lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
  } else if (step === 1) {
    lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
    jSweat = p >= 0.12 && p < 0.54;
    if (p >= 0.3 && p < 0.56) {
      const bt = (p - 0.3) / 0.26;
      bonkExt = bt < 0.5 ? easeOutCubic(bt / 0.5) : easeInOutCubic(1 - (bt - 0.5) / 0.5);
    }
    if (p >= 0.62) {
      const liftT = clamp01((p - 0.62) / 0.14);
      jy = 336 - Math.sin(liftT * Math.PI) * 10;
      jHoldingSign = true;
    }
  } else if (step === 2) {
    if (p < 0.12) {
      const t = easeOutCubic(p / 0.12);
      droppedSign = {
        x: lerp(272, 180, t),
        y: lerp(344, 384, t) - Math.sin(t * Math.PI) * 18,
        rot: lerp(-10, -76, t),
        opacity: 1,
      };
      lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
    } else if (p < 0.55) {
      const t = easeInOutCubic((p - 0.12) / 0.43);
      const hopT = clamp01(t / 0.42);
      droppedSign = { x: 180, y: 384, rot: -76, opacity: clamp01(1 - (p - 0.25) / 0.14) };
      if (t < 0.42) {
        jx = lerp(286, 232, hopT);
        jy = 336 - Math.sin(hopT * Math.PI) * 14;
        lockPos = { x: 232, y: 382, scale: 0.92, rotate: 12 };
      } else {
        const upT = (t - 0.42) / 0.58;
        jx = lerp(232, 264, upT);
        jy = lerp(336, 174, upT) - Math.sin(upT * Math.PI) * 18;
        jCarryPadlock = true;
        lockPos = { x: lerp(jx - 14, COL_ONES_X + 20, upT), y: lerp(jy + 4, 248, upT), scale: 1, rotate: 0 };
      }
    } else {
      const t = easeInOutCubic((p - 0.55) / 0.45);
      jx = lerp(264, 286, t);
      jy = lerp(174, 336, t);
      jArmsUp = t > 0.55;
      lockPos = { x: COL_ONES_X + 20, y: 248, scale: 1, rotate: 0 };
    }
  } else if (step === 3) {
    lockPos = p < 0.72 ? { x: COL_ONES_X + 20, y: 248, scale: 0.94, rotate: 0 } : null;
    jy = 336 - Math.sin(p * Math.PI) * 12;
    jArmsUp = true;
  } else {
    const jumpLoop = Math.sin(p * Math.PI * 3);
    jy = 334 - Math.abs(jumpLoop) * 14;
    jArmsUp = true;
  }

  const onesSettled = step >= 1;
  const showGhostSlashedZero = step === 2 && p >= 0.4;
  const showBonkStar = step === 1 && p >= 0.41 && p < 0.54;
  const bonkCurve = {
    p0x: jx - 10,
    p0y: jy + 12,
    cpx: lerp(jx - 10, COL_TENS_X + 16, bonkExt),
    cpy: lerp(jy + 12, 232, bonkExt) - 34 * bonkExt,
    endX: lerp(jx - 10, COL_TENS_X + 10, bonkExt),
    endY: lerp(jy + 12, 272, bonkExt),
  };

  return (
    <g>
      {droppedSign && droppedSign.opacity > 0.02 && (
        <g opacity={droppedSign.opacity}>
          {renderBigNumberSignboard(droppedSign.x, droppedSign.y, droppedSign.rot, 0.72, '앞자리 0 지워!')}
        </g>
      )}

      {/* Top Row: 46 */}
      <text x={COL_TENS_X} y="166" textAnchor="middle" className="font-mono-num font-bold" fontSize="44" fill={isChampion ? '#FFFFFF' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
        4
      </text>
      <text x={COL_ONES_X} y="166" textAnchor="middle" className="font-mono-num font-bold" fontSize="44" fill={isChampion ? '#FFFFFF' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
        6
      </text>

      {/* Minus & Bottom Row: 42 */}
      <text x="128" y="220" textAnchor="middle" className="font-mono-num font-bold" fontSize="32" fill={isChampion ? '#CBD5E1' : INK} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="5" paintOrder="stroke">
        -
      </text>
      <text x={COL_TENS_X} y="222" textAnchor="middle" className="font-mono-num font-bold" fontSize="44" fill={isChampion ? '#93C5FD' : BLUE_1F} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
        4
      </text>
      <text x={COL_ONES_X} y="222" textAnchor="middle" className="font-mono-num font-bold" fontSize="44" fill={isChampion ? '#93C5FD' : BLUE_1F} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
        2
      </text>

      {/* Horizontal Bar */}
      <line x1="110" y1="236" x2="268" y2="236" stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6.5" strokeLinecap="round" />
      <line x1="110" y1="236" x2="268" y2="236" stroke={isChampion ? GOLD_SUM : INK} strokeWidth="3.5" strokeLinecap="round" />

      {/* Wrong Front Zero '0' Making 04 ❌ */}
      {showWrongZero && (
        <g transform={`translate(${COL_TENS_X - wrongFlyT * 95}, ${288 - wrongFlyT * 88}) rotate(${-wrongFlyT * 42})`} opacity={1 - wrongFlyT}>
          <rect x="-24" y="-38" width="48" height="44" rx="8" fill={blinkOn ? 'rgba(239,68,68,0.22)' : 'rgba(239,68,68,0.08)'} stroke="#EF4444" strokeWidth="2.4" strokeDasharray="4 3" />
          <text x="0" y="0" textAnchor="middle" className="font-mono-num font-bold" fontSize="46" fill="#DC2626" stroke="#FFFFFF" strokeWidth="6" paintOrder="stroke">
            0
          </text>
        </g>
      )}

      {/* Ghost Slashed '0' Showing Leading Zero Is Invisible */}
      {showGhostSlashedZero && (
        <g opacity={clamp01(1 - (p - 0.65) * 2.5)}>
          <text x={COL_TENS_X} y="288" textAnchor="middle" className="font-mono-num font-bold" fontSize="44" fill="#94A3B8" stroke="#FFFFFF" strokeWidth="5" paintOrder="stroke">
            0
          </text>
          <line x1={COL_TENS_X - 14} y1="286" x2={COL_TENS_X + 14} y2="256" stroke="#EF4444" strokeWidth="3.4" strokeLinecap="round" />
        </g>
      )}

      {showBonkStar && (
        <g transform={`translate(${COL_TENS_X + 6}, 270)`}>
          <polygon points="0,-18 6,-6 19,-9 9,1 18,11 5,7 0,18 -6,7 -19,11 -9,1 -18,-9 -6,-6" fill="#FEF08A" stroke="#EF4444" strokeWidth="2.2" />
        </g>
      )}

      {/* Clean Single-Digit Answer: 4 */}
      {onesSettled && (
        <text x={COL_ONES_X} y="288" textAnchor="middle" className="font-mono-num font-bold" fontSize="46" fill={isChampion ? GOLD_SUM : EMERALD} stroke={isChampion ? INK : '#FFFFFF'} strokeWidth="6" paintOrder="stroke">
          4
        </text>
      )}

      {/* Bonus Reminder Pill on Step 3/Champion: 46 - 40 = 6 */}
      {(step === 3 || isChampion) && (
        <g transform="translate(180, 342)">
          <rect x="-78" y="-15" width="156" height="30" rx="8" fill={isChampion ? '#1E293B' : '#EFF6FF'} stroke={isChampion ? GOLD_SUM : BLUE_1F} strokeWidth="2" />
          <text x="0" y="5" textAnchor="middle" className="font-game" fontSize="12.5" fill={isChampion ? GOLD_SUM : '#1D4ED8'}>
            46 - 40 = 6 (끝 0은 그대로!)
          </text>
        </g>
      )}

      {step === 1 && bonkExt > 0.02 && (
        <g>
          <path d={`M ${bonkCurve.p0x} ${bonkCurve.p0y} Q ${bonkCurve.cpx} ${bonkCurve.cpy} ${bonkCurve.endX} ${bonkCurve.endY}`} fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx={bonkCurve.endX} cy={bonkCurve.endY} r="7" fill="#FDE047" stroke={INK} strokeWidth="2.2" />
        </g>
      )}

      {isChampion && (
        <g>
          {[{ x: 68, y: 158 }, { x: 102, y: 242 }, { x: 298, y: 146 }, { x: 262, y: 262 }].map((sp, i) => (
            <polygon key={i} transform={`translate(${sp.x}, ${sp.y})`} points="0,-10 2.5,-2.5 10,0 2.5,2.5 0,10 -2.5,2.5 -10,0 -2.5,-2.5" fill={GOLD_SUM} />
          ))}
        </g>
      )}

      {renderAddJman({
        x: jx,
        y: jy,
        rotate: 0,
        scaleX: 0.74,
        scaleY: 0.74,
        isChampion,
        armsUp: jArmsUp,
        holdingSignPose: jHoldingSign,
        signLabel: '앞자리 0 지워!',
        carryPadlockPose: jCarryPadlock,
        sweat: jSweat,
        hideLeftArm: step === 1 && bonkExt > 0.02,
      })}
      {lockPos && renderGoldenPadlock(lockPos.x, lockPos.y, lockPos.scale, lockPos.rotate)}
    </g>
  );
}


